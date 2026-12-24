-- Riga vangstkaart: database for Supabase. Run once in the SQL editor of a new project.
-- Also needed: Authentication > Sign In / Providers > Allow anonymous sign-ins = on.
--
-- Every device signs in anonymously and then joins with the group code.
-- Only devices that joined can read or write marks, photos and live cursors.

create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table private.invite (code text primary key check (code ~ '^[A-Z0-9]{8,32}$'));
create table private.members (
  user_id uuid primary key references auth.users on delete cascade,
  joined_at timestamptz not null default now()
);
alter table private.invite enable row level security;
alter table private.members enable row level security;

-- a random 10-character group code, without look-alike characters
insert into private.invite
select string_agg(substr('ABCDEFGHJKMNPQRSTUVWXYZ23456789', 1 + get_byte(extensions.gen_random_bytes(1), 0) % 31, 1), '')
from generate_series(1, 10);

create function private.is_member() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from private.members where user_id = (select auth.uid())) $$;
revoke all on function private.is_member() from public, anon;
grant execute on function private.is_member() to authenticated;

create function public.join_group(code text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then return false; end if;
  if exists (select 1 from private.members where user_id = auth.uid()) then return true; end if;
  if not exists (select 1 from private.invite i
                 where i.code = upper(regexp_replace(coalesce(join_group.code, ''), '[^A-Za-z0-9]', '', 'g'))) then
    return false;
  end if;
  insert into private.members (user_id) values (auth.uid()) on conflict do nothing;
  return true;
end $$;
revoke all on function public.join_group(text) from public, anon;
grant execute on function public.join_group(text) to authenticated;

-- catches and underwater structures
create table public.marks (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('catch', 'structure')),
  type text not null,
  lng double precision not null check (lng between 23 and 25.5),
  lat double precision not null check (lat between 56 and 58),
  shape text not null default 'point' check (shape in ('point', 'line', 'area')),
  path jsonb check (path is null or (jsonb_typeof(path) = 'array' and jsonb_array_length(path) between 2 and 200)),
  len numeric check (len > 0 and len <= 400),
  kg numeric check (kg > 0 and kg <= 400),
  depth numeric check (depth > 0 and depth <= 200),
  depth_to numeric check (depth_to > 0 and depth_to <= 200),
  lure text not null default '' check (length(lure) <= 120),
  who text not null default '' check (length(who) <= 60),
  descr text not null default '' check (length(descr) <= 2000),
  photo text not null default '' check (photo ~ '^([0-9a-f-]{36}\.jpg)?$'),
  at timestamptz not null default now(),
  created_by uuid default auth.uid() references auth.users on delete set null,
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  check ((kind = 'catch' and type in ('pike', 'zander', 'perch', 'catfish', 'asp', 'chub', 'goby'))
      or (kind = 'structure' and type in ('rocks', 'pillar', 'wreck', 'wood', 'hole', 'drop', 'bar', 'weed', 'other'))),
  check ((shape = 'point') = (path is null))
);

create function private.touch() returns trigger language plpgsql set search_path = '' as
$$ begin new.updated_at = now(); new.created_by = old.created_by; return new; end $$;
create trigger marks_touch before update on public.marks for each row execute function private.touch();

alter table public.marks enable row level security;
revoke all on public.marks from anon, authenticated;
-- no delete grant: the app hides a mark by filling deleted_at, so nothing is ever lost
grant select, insert, update on public.marks to authenticated;
create policy "members read" on public.marks for select to authenticated using ((select private.is_member()));
create policy "members add" on public.marks for insert to authenticated with check ((select private.is_member()));
create policy "members edit" on public.marks for update to authenticated using ((select private.is_member())) with check ((select private.is_member()));
alter publication supabase_realtime add table public.marks;

-- photos: private bucket, JPEG only, 3 MB at most
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', false, 3145728, array['image/jpeg']);
create policy "members see photos" on storage.objects for select to authenticated using (bucket_id = 'photos' and (select private.is_member()));
create policy "members add photos" on storage.objects for insert to authenticated with check (bucket_id = 'photos' and (select private.is_member()));

-- live cursors and the list of people online
create policy "members listen" on realtime.messages for select to authenticated using (realtime.topic() = 'riga' and (select private.is_member()));
create policy "members send" on realtime.messages for insert to authenticated with check (realtime.topic() = 'riga' and (select private.is_member()));
