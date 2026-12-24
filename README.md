# Riga vangstkaart

Gedeelde 3D-viskaart van Riga (Nederlands en Frans): vangsten met foto, onderwaterstructuren, live samen bewerken. Installeerbaar als app.

- `index.html`, `app.js`: de app, zonder bouwstap
- `sw.js`, `manifest.webmanifest`, `icon-*.png`: installeren en offline openen
- `*.json`: kaartgegevens, © OpenStreetMap-bijdragers, [ODbL](https://www.openstreetmap.org/copyright)
- `schema.sql`: de Supabase-database, met alle toegangsregels

De sleutel in `app.js` is de openbare ("publishable") sleutel van Supabase en mag zichtbaar zijn. Alleen toestellen die met de groepscode meedoen, kunnen gegevens lezen of schrijven. Zet de groepscode zelf nooit in deze repository.

## Beheer (SQL Editor in Supabase)

Groepscode bekijken: `select code from private.invite;`

Nieuwe code, en iedereen moet opnieuw meedoen: `update private.invite set code = 'NIEUWECODE'; delete from private.members;`

Verwijderde punten terugzetten: `update public.marks set deleted_at = null where id = '...';`