{
/* Public project address and publishable key. These are meant to be visible: the
   database only answers devices that joined with the group code (see schema.sql). */
const SB_URL='https://bgbhaqlrjctdsewyuctl.supabase.co',SB_KEY='sb_publishable_qdrEdJukcZTGZQebIBMhvQ_nO_PMK5j';

/* ---------- words ---------- */
const T={
nl:{title:'Riga vangstkaart',loading:'De kaart van Riga wordt geladen',loadErr:'De kaart kon niet laden. Herlaad de pagina.',noGl:'Deze browser kan geen 3D-kaart tonen. Zet hardwareversnelling aan of probeer een andere browser.',
 add:'Vangst toevoegen',addS:'Structuur markeren',cancel:'Annuleren',place:'Tik op de plek waar de vis gevangen is',moveTo:'Tik op de nieuwe plek',draw0:'Tik op de plek van de structuur',draw1:'Kies Klaar, of tik verder om een lijn of vlak te tekenen',drawN:n=>n+' punten. Tik verder of kies Klaar',done:'Klaar',undoPt:'Punt terug',
 catches:'Vangsten',structures:'Structuren',all:'Alles tonen',newest:'Nieuwste eerst',longest:'Langste eerst',heaviest:'Zwaarste eerst',search:'Zoek op naam, kunstaas of tekst',searchS:'Zoek op naam of tekst',none:'Nog geen vangsten op de kaart. Voeg de eerste toe!',noneS:'Nog geen onderwaterstructuren gemarkeerd. Markeer de eerste!',noHit:'Niets gevonden met deze filters.',back:'Terug naar de lijst',
 species:'Vissoort',len:'Lengte (cm)',kg:'Gewicht (kg)',lure:'Kunstaas of aas',depth:'Diepte (m)',depthA:'Diepte van (m)',depthB:'Diepte tot (m)',when:'Datum en tijd',who:'Gevangen door',whoS:'Gemarkeerd door',desc:'Beschrijving',descPh:'Techniek, stroming, weer, structuur op de bodem…',descPhS:'Hoe ligt het, hoe vis je het af, waar zit je vast…',shape:'Vorm',point:'Punt',line:'Lijn',area:'Vlak',redraw:'Opnieuw tekenen',
 photo:'Foto',pick:'Foto kiezen',photoBusy:'Foto wordt voorbereid…',swap:'Andere foto',drop:'Foto weghalen',save:'Opslaan',saving:'Opslaan…',edit:'Bewerken',move:'Verplaatsen',del:'Verwijderen',newC:'Nieuwe vangst',editC:'Vangst bewerken',newS:'Nieuwe structuur',editS:'Structuur bewerken',pickSp:'Kies eerst een vissoort.',pickSt:'Kies eerst een soort structuur.',
 saved:'Opgeslagen. Iedereen ziet het nu.',moved:'Verplaatst',deleted:'Verwijderd',undo:'Ongedaan maken',gone:'Iemand anders heeft dit net verwijderd.',fail:'Dat is niet gelukt. Probeer het opnieuw.',noNet:'Geen verbinding. Probeer het opnieuw zodra je bereik hebt.',offline:'Geen verbinding. Je ziet de laatst bewaarde gegevens.',offShort:'Offline',connecting:'Verbinden…',alone:'Live, alleen jij',people:n=>'Live, '+n+' mensen',badPhoto:'Deze foto kan niet gelezen worden. Kies een JPG of PNG.',
 coords:'Coördinaten',copy:'Kopiëren',copied:'Gekopieerd',gmaps:'Google Maps',goTo:'Ga naar…',zin:'Inzoomen',zout:'Uitzoomen',tilt:'Wissel tussen 2D en 3D',rl:'Draai naar links',rr:'Draai naar rechts',north:'Noorden boven',lay:'Kaartlagen',build:'Gebouwen in 3D',ramp:'Trailerhellingen',marina:'Jachthavens',shop:'Hengelsportwinkels',names:'Plaatsnamen',ramp1:'Trailerhelling',marina1:'Jachthaven',shop1:'Hengelsport',you:'jij',unknown:'Onbekende visser',busy:'voegt iets toe',
 joinT:'Doe mee met je groep',joinP:'Vul de groepscode in die je gekregen hebt. Alleen jullie groep ziet de vangsten en structuren.',code:'Groepscode',name:'Je naam',join:'Meedoen',badCode:'Deze code klopt niet. Kijk hem nog eens na.',welcome:'Je doet mee!',
 invite:'Uitnodigen',inviteP:'Stuur deze link naar je vrienden. Wie de link of de code heeft, kan alles zien en aanpassen.',copyLink:'Link kopiëren',share:'Delen',shareMsg:'Doe mee op onze vangstkaart van Riga:',close:'Sluiten',
 install:'Installeren',installT:'Installeer de app',installIos:['Open deze pagina in Safari.','Tik op Deel en kies ‘Zet op beginscherm’.','Open de app en vul de groepscode in.'],installAny:['Open deze pagina in Chrome of Edge.','Open het browsermenu.','Kies ‘App installeren’ of ‘Toevoegen aan startscherm’.'],
 go:['Hele rivier','Oude stad','Zaķusala en Lucavsala','Monding bij de zee','Ķīšezers','Juglas ezers','Stuwdam van Riga']},
fr:{title:'Prises de Riga',loading:'La carte de Riga se charge',loadErr:'La carte n’a pas pu se charger. Rechargez la page.',noGl:'Ce navigateur ne peut pas afficher la carte 3D. Activez l’accélération matérielle ou essayez un autre navigateur.',
 add:'Ajouter une prise',addS:'Marquer une structure',cancel:'Annuler',place:'Touchez l’endroit où le poisson a été pris',moveTo:'Touchez le nouvel endroit',draw0:'Touchez l’endroit de la structure',draw1:'Choisissez Terminé, ou continuez pour tracer une ligne ou une zone',drawN:n=>n+' points. Continuez ou choisissez Terminé',done:'Terminé',undoPt:'Reculer',
 catches:'Prises',structures:'Structures',all:'Tout afficher',newest:'Plus récentes',longest:'Plus longues',heaviest:'Plus lourdes',search:'Chercher un nom, un leurre ou un texte',searchS:'Chercher un nom ou un texte',none:'Aucune prise sur la carte. Ajoutez la première !',noneS:'Aucune structure sous l’eau marquée. Marquez la première !',noHit:'Aucun résultat avec ces filtres.',back:'Retour à la liste',
 species:'Espèce',len:'Longueur (cm)',kg:'Poids (kg)',lure:'Leurre ou appât',depth:'Profondeur (m)',depthA:'Profondeur de (m)',depthB:'Profondeur à (m)',when:'Date et heure',who:'Pris par',whoS:'Marqué par',desc:'Description',descPh:'Technique, courant, météo, structure du fond…',descPhS:'Position, façon de pêcher, risques d’accrocs…',shape:'Forme',point:'Point',line:'Ligne',area:'Zone',redraw:'Redessiner',
 photo:'Photo',pick:'Choisir une photo',photoBusy:'Préparation de la photo…',swap:'Changer la photo',drop:'Retirer la photo',save:'Enregistrer',saving:'Enregistrement…',edit:'Modifier',move:'Déplacer',del:'Supprimer',newC:'Nouvelle prise',editC:'Modifier la prise',newS:'Nouvelle structure',editS:'Modifier la structure',pickSp:'Choisissez d’abord une espèce.',pickSt:'Choisissez d’abord un type de structure.',
 saved:'Enregistré. Tout le monde le voit.',moved:'Déplacé',deleted:'Supprimé',undo:'Annuler',gone:'Quelqu’un vient de supprimer cet élément.',fail:'Cela n’a pas fonctionné. Réessayez.',noNet:'Pas de connexion. Réessayez dès que vous avez du réseau.',offline:'Pas de connexion. Vous voyez les dernières données enregistrées.',offShort:'Hors ligne',connecting:'Connexion…',alone:'En direct, vous seul',people:n=>'En direct, '+n+' personnes',badPhoto:'Cette photo est illisible. Choisissez un JPG ou un PNG.',
 coords:'Coordonnées',copy:'Copier',copied:'Copié',gmaps:'Google Maps',goTo:'Aller à…',zin:'Zoomer',zout:'Dézoomer',tilt:'Passer de la 2D à la 3D',rl:'Tourner à gauche',rr:'Tourner à droite',north:'Nord en haut',lay:'Couches de la carte',build:'Bâtiments en 3D',ramp:'Mises à l’eau',marina:'Ports de plaisance',shop:'Magasins de pêche',names:'Noms de lieux',ramp1:'Mise à l’eau',marina1:'Port de plaisance',shop1:'Magasin de pêche',you:'vous',unknown:'Pêcheur inconnu',busy:'ajoute quelque chose',
 joinT:'Rejoignez votre groupe',joinP:'Entrez le code de groupe que vous avez reçu. Seul votre groupe voit les prises et les structures.',code:'Code du groupe',name:'Votre nom',join:'Rejoindre',badCode:'Ce code n’est pas correct. Vérifiez-le.',welcome:'Vous êtes dans le groupe !',
 invite:'Inviter',inviteP:'Envoyez ce lien à vos amis. Toute personne qui a le lien ou le code peut tout voir et modifier.',copyLink:'Copier le lien',share:'Partager',shareMsg:'Rejoignez notre carte des prises de Riga :',close:'Fermer',
 install:'Installer',installT:'Installer l’application',installIos:['Ouvrez cette page dans Safari.','Touchez Partager, puis « Sur l’écran d’accueil ».','Ouvrez l’application et entrez le code du groupe.'],installAny:['Ouvrez cette page dans Chrome ou Edge.','Ouvrez le menu du navigateur.','Choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ».'],
 go:['Tout le fleuve','Vieille ville','Zaķusala et Lucavsala','Embouchure vers la mer','Ķīšezers','Juglas ezers','Barrage de Riga']}};
const NAMES={'Rīgas līcis':['Golf van Riga','Golfe de Riga'],'Vecrīga':['Oude stad (Vecrīga)','Vieille ville (Vecrīga)'],'Pilsētas kanāls':['Stadsgracht','Canal de la ville']};
const VIEWS=[[24.085,56.965,10.9,45,-20],[24.098,56.9495,14.6,64,35],[24.118,56.929,13.9,60,-25],[24.03,57.052,13.2,58,-10],[24.17,57.02,12.7,52,0],[24.285,56.985,13,52,0],[24.272,56.852,13.6,60,-40]];
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
let lang=ls('rk-lang')||((navigator.language||'').startsWith('fr')?'fr':'nl');
const t=k=>T[lang][k], $=s=>document.querySelector(s);
const el=(tag,p={},...kids)=>{const e=document.createElement(tag);for(const k in p){if(k=='style')e.style.cssText=p[k];else if(k in e&&k!='list')e[k]=p[k];else e.setAttribute(k,p[k])}e.append(...kids.filter(x=>x!=null&&x!==false));return e};

/* ---------- fish: [Dutch, French, colour, drawing] ---------- */
const fin='fill="#0005"';
const eye=(x,y,r=2.600)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="#111"/>`;
const F={
pike:['Snoek','Brochet','#4f7f2a',`<g fill="#c5dd8e"><path d="M79 20C82 7 94 7 96 23zM79 39c3 12 13 11 16-3zM44 39l5 11 9-10z"/><path d="M3 29C13 25 22 24 32 20C50 14 80 17 98 25L117 12C112 23 112 35 117 46L98 34C80 42 50 43 32 38C22 36 12 36 3 34L14 32z"/></g><g fill="#fff"><ellipse cx="44" cy="25" rx="4" ry="1.800"/><ellipse cx="57" cy="31" rx="4" ry="1.800"/><ellipse cx="70" cy="25" rx="4" ry="1.800"/><ellipse cx="82" cy="31" rx="4" ry="1.800"/><ellipse cx="44" cy="34" rx="3" ry="1.500"/></g>${eye(27,26)}`],
zander:['Snoekbaars','Sandre','#a37a12',`<g fill="#f3dc92"><path d="M34 19L38 4l5 5 5-4 5 5 6 1 3 8zM66 19l4-12 15 7 4 9zM68 39l5 10 10-12zM36 39l4 10 9-9z"/><path d="M4 30C16 20 34 16 52 17C74 18 88 23 99 27L116 13C111 24 111 34 116 46L99 33C86 39 66 41 48 40C30 40 14 38 4 30z"/></g><g ${fin}><path d="M44 17h5l-2 14zM57 17h5l-2 14zM70 18l5 1-3 12zM83 21l4 1-2 10z"/></g>${eye(18,26,3)}`],
perch:['Baars','Perche','#2f7d4f',`<g fill="#ff7a3c"><path d="M66 43l8 10 8-14zM38 45l4 9 10-8zM97 28L115 14C110 26 110 36 115 48L97 35z"/></g><g fill="#d8e39a"><path d="M28 16L34 2l7 5 7-4 7 6 8 2 3 7zM69 18l5-10 12 8 3 9z"/><path d="M5 32C14 18 32 10 48 11C70 12 88 22 99 28V35C84 43 62 48 44 46C26 45 12 41 5 32z"/></g><g fill="#1b3a22"><path d="M33 14h5l-2 22zM46 11h6l-3 27zM59 13h6l-3 26zM72 17l5 2-3 20zM85 22l4 2-2 13z"/></g>${eye(18,27,3)}`],
catfish:['Meerval','Silure','#4b4a63',`<g fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round"><path d="M12 24C4 18 2 10 5 3M12 37C5 41 6 47 2 52M20 41c-1 6 3 8 1 13"/></g><g fill="#c9c6dd"><path d="M52 41C70 53 100 47 111 37zM40 18l3-9 7 11zM30 41l4 10 9-9z"/><path d="M5 29C8 17 24 13 38 16C62 21 92 25 113 20C119 27 118 37 112 40C92 36 66 43 40 44C20 45 4 40 5 29z"/></g><path d="M7 33c8 3 14 2 19-1" fill="none" stroke="#0007" stroke-width="2"/>${eye(22,24,2.200)}`],
asp:['Roofblei','Aspe','#1f7593',`<g fill="#d9eef5"><path d="M53 17L60 2 73 20zM69 39l12 13 5-16zM42 41l4 9 9-9z"/><path d="M4 24C18 17 40 14 60 17C78 19 90 24 99 28L119 8C112 23 112 35 119 50L99 33C84 40 60 43 40 41C22 39 10 35 4 24z"/></g><path d="M5 25c4 3 8 4 12 3M30 28C52 31 76 32 97 30" fill="none" stroke="#0006" stroke-width="1.600"/>${eye(20,24)}`],
chub:['Kopvoorn','Chevesne','#b2432f',`<g fill="#ffb49b"><path d="M50 14l6-10 14 13zM68 43l9 9 7-14zM38 45l5 9 9-9zM97 26L114 14C110 25 110 37 114 48L97 35z"/></g><g fill="#f4e6c8"><path d="M5 28C12 16 30 11 50 13C72 14 88 21 99 26V35C86 42 66 47 46 46C26 45 9 40 5 28z"/></g><g fill="none" stroke="#0004" stroke-width="1.500"><path d="M36 20q5 4 0 8q5 4 0 8M46 18q5 4 0 8q5 4 0 8q4 3 0 6M56 18q5 4 0 8q5 4 0 8q4 3 0 6M66 19q5 4 0 8q5 4 0 8M76 22q5 4 0 8q4 3 0 6M86 24q4 3 0 6"/></g>${eye(18,25,3)}`],
goby:['Grondel','Gobie','#7a5230',`<g fill="#e0c39c"><path d="M36 18l4-13 9 3 6 12zM60 21l5-11 22 8 4 8zM60 42l6 8 22-6 3-7zM32 43l5 9 10-8z"/><path d="M7 31C7 15 26 11 40 17C62 21 84 25 97 27C108 17 118 24 117 32C118 42 107 46 97 36C80 40 60 44 38 45C19 46 7 43 7 31z"/></g><circle cx="48" cy="14" r="3" fill="#1b120a"/><g ${fin}><ellipse cx="50" cy="29" rx="5" ry="4"/><ellipse cx="66" cy="32" rx="5" ry="4"/><ellipse cx="82" cy="31" rx="4" ry="3"/></g>${eye(20,20,4)}`]};

/* ---------- underwater structures: [Dutch, French, colour, drawing] ---------- */
const bed='<path d="M4 50H116" stroke="#fff8" stroke-width="3" stroke-linecap="round"/>';
const ST={
rocks:['Stenen','Rochers','#5a686e',`${bed}<g fill="#dfe6e6"><path d="M14 49l8-19 18-5 12 9 5 15z"/><path d="M62 49l5-13 14-7 17 8 6 12z"/><path d="M44 24l9-13 16-2 11 10-4 9-20 4z"/></g><path d="M22 31l12 5 5 12M81 30l-3 9 8 9M53 12l8 7 18 0" fill="none" stroke="#0004" stroke-width="2"/>`],
pillar:['Pijler, paal','Pile, pieu','#8a6a3c',`${bed}<g fill="#f0dfbd"><path d="M22 6h20v43H22zM56 14h12v35H56zM82 9h16v40H82z"/></g><path d="M8 19q7-6 14 0t14 0 14 0 14 0 14 0 14 0 14 0" fill="none" stroke="#7fd4df" stroke-width="3"/>`],
wreck:['Wrak','Épave','#7d3b26',`${bed}<path d="M10 27L104 38 90 50H28z" fill="#f2cbb2"/><path d="M46 31L53 5M53 9l22 14-26 2" fill="none" stroke="#f2cbb2" stroke-width="4" stroke-linejoin="round"/><g fill="#0006"><circle cx="38" cy="38" r="3.200"/><circle cx="54" cy="40" r="3.200"/><circle cx="70" cy="42" r="3.200"/></g>`],
wood:['Hout, boom','Bois, arbre','#6b4a1d',`${bed}<g fill="none" stroke="#e8c98f" stroke-linecap="round"><path d="M10 44L100 30" stroke-width="9"/><path d="M58 36L74 10M70 17l14-6M82 32l22-18M92 24l16 1M40 39L34 18M34 24l-12-7" stroke-width="4"/></g>`],
hole:['Put','Fosse','#173a75',`<path d="M4 14H30C40 14 42 46 60 46S80 14 90 14H116V52H4z" fill="#a9c4ee"/><path d="M60 8v24M51 24l9 10 9-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`],
drop:['Talud','Cassure','#2f5fa8',`<path d="M4 12H46L70 44H116V53H4z" fill="#c3d8f6"/><path d="M62 10L86 34M86 22v13H73" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`],
bar:['Zandbank','Banc de sable','#9a7415',`<path d="M4 51C24 50 36 24 60 24S96 50 116 51z" fill="#fbe5a6"/><path d="M8 14q7-6 14 0t14 0 14 0 14 0 14 0 14 0 14 0" fill="none" stroke="#9fe3ea" stroke-width="3"/><g fill="#0004"><circle cx="52" cy="35" r="1.800"/><circle cx="64" cy="40" r="1.800"/><circle cx="74" cy="35" r="1.800"/><circle cx="42" cy="43" r="1.800"/></g>`],
weed:['Waterplanten','Herbier','#25713a',`${bed}<g fill="none" stroke="#bfe9a4" stroke-width="5" stroke-linecap="round"><path d="M24 49c-8-12 8-18 0-32M44 49c8-14-8-22 1-40M64 49c-8-12 8-18 0-30M82 49c8-13-7-22 1-38M100 49c-7-10 6-14 0-26"/></g>`],
other:['Iets anders','Autre','#5b4690',`${bed}<path d="M60 4L86 28 60 52 34 28z" fill="#e2d8fa"/><path d="M60 16v15" stroke="#5b4690" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="40" r="3" fill="#5b4690"/>`]};
const LINES=new Set(['drop']); // drawn as a line unless the user says otherwise
const A={...F,...ST},KEYS={catch:Object.keys(F),structure:Object.keys(ST)};
const kindOf=k=>Object.hasOwn(ST,k)?'structure':'catch';
const art=k=>`<svg viewBox="0 0 120 56" aria-hidden="true">${A[k][3]}</svg>`;
const fname=k=>A[k][lang=='nl'?0:1];
$('#loadfish').innerHTML=art('zander');

/* ---------- state ---------- */
const S={marks:new Map(),view:'list',tab:'catch',sel:null,draft:null,placing:null,pts:[],filter:new Set(),sort:'newest',q:'',ready:false,joined:null,on:false,note:'connecting',people:1,show:{catch:1,structure:1,build:1,names:1,ramp:1,marina:0,shop:0}};
let sb,chan,map,photo=null,photoJob=null;
const num=(v,max)=>{const n=parseFloat(String(v??'').replace(',','.'));return isFinite(n)&&n>0&&n<=max?n:null};
const str=(v,n)=>typeof v=='string'?v.slice(0,n):'';
const inBox=p=>Array.isArray(p)&&p.length==2&&p.every(Number.isFinite)&&p[0]>20&&p[0]<30&&p[1]>50&&p[1]<62;
// every row from the database is checked before use
function clean(r){if(!r||!Object.hasOwn(A,r.type)||!inBox([r.lng,r.lat]))return null;
 const path=Array.isArray(r.path)&&r.path.length>1&&r.path.length<=200&&r.path.every(inBox)?r.path:null;
 return{id:String(r.id),sp:r.type,kind:kindOf(r.type),lng:r.lng,lat:r.lat,shape:!path?'point':r.shape=='area'&&path.length>2?'area':'line',path,len:num(r.len,400),kg:num(r.kg,400),depth:num(r.depth,200),depthTo:num(r.depth_to,200),lure:str(r.lure,120),who:str(r.who,60),desc:str(r.descr,2000),when:Date.parse(r.at)||0,photo:/^[0-9a-f-]{36}\.jpg$/.test(r.photo||'')?r.photo:''}}
const COLS={sp:'type',desc:'descr',depthTo:'depth_to',when:'at'};
const row=o=>{const r={};for(const k in o)r[COLS[k]||k]=k=='when'?new Date(o[k]).toISOString():o[k];return r};
const fmtN=n=>n.toLocaleString(lang+'-BE',{maximumFractionDigits:2});
const fmtD=ms=>ms?new Date(ms).toLocaleString(lang+'-BE',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'';
const local=ms=>{const d=new Date(ms),p=n=>String(n).padStart(2,'0');return`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`};
const depthTxt=c=>c.depth&&c.depthTo&&c.depth!=c.depthTo?fmtN(c.depth)+'–'+fmtN(c.depthTo)+' m':c.depth||c.depthTo?fmtN(c.depth||c.depthTo)+' m':'';
const isS=c=>c.kind=='structure';

let toastT;
function toast(msg,btn,fn){const b=$('#toast');b.hidden=false;b.firstChild.textContent=msg;const k=b.lastChild;k.hidden=!btn;k.textContent=btn||'';k.onclick=()=>{b.hidden=true;fn&&fn()};clearTimeout(toastT);toastT=setTimeout(()=>b.hidden=true,btn?9000:4000)}
function fail(e){console.error(e);toast(t(e?.code=='gone'?'gone':!navigator.onLine||/fetch|network/i.test(e?.message||'')?'noNet':'fail'))}

/* ---------- photos: private files, kept on this device after the first view ---------- */
const photos=new Map();
const bin=()=>window.caches?caches.open('rk-photos').catch(()=>null):null;
function getPhoto(id){let p=photos.get(id);if(p)return p;
 p=(async()=>{const c=await bin(),hit=await c?.match('/photo/'+id);let b=hit&&await hit.blob();
  if(!b){const{data,error}=await sb.storage.from('photos').download(id);if(error)throw error;b=data;c?.put('/photo/'+id,new Response(b)).catch(()=>{})}
  return URL.createObjectURL(b)})();
 photos.set(id,p);p.catch(()=>photos.delete(id));return p}
const seen=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){seen.unobserve(e.target);e.target.load()}},{rootMargin:'200px'});
function pic(c,p,lazy){const i=el('img',p);i.load=()=>getPhoto(c.photo).then(u=>i.src=u,()=>{if(i.parentNode)i.parentNode.innerHTML=art(c.sp)});if(lazy)seen.observe(i);else i.load();return i}

/* ---------- side panel ---------- */
const view=$('#view'),panel=$('#panel');
const phone=()=>innerWidth<=640;
const up=v=>panel.classList.toggle('up',v);
function shown(){const q=S.q.trim().toLowerCase();return[...S.marks.values()].filter(c=>c.kind==S.tab&&(!S.filter.size||S.filter.has(c.sp))&&(!q||[c.who,c.lure,c.desc,A[c.sp][0],A[c.sp][1]].join(' ').toLowerCase().includes(q))).sort((a,b)=>S.tab=='structure'||S.sort=='newest'?b.when-a.when:S.sort=='longest'?(b.len||0)-(a.len||0):(b.kg||0)-(a.kg||0))}
function chip(k,on,sub,fn){const b=el('button',{className:'chip',type:'button',style:`--c:${A[k][2]}`});b.innerHTML=art(k);b.setAttribute('aria-pressed',on);b.firstChild.style.cssText=`background:${A[k][2]};border-radius:6px;padding:2px`;b.append(fname(k),el('small',{},sub));b.onclick=fn;return b}
const setTab=k=>{if(S.tab==k)return;S.tab=k;S.filter.clear();S.q=''};
function drawJoin(){S.view='join';grip();
 const f=el('form',{className:'scrolly',noValidate:true}),name=el('input',{id:'j-name',type:'text',maxLength:60,autocomplete:'nickname',value:ls('rk-who')||''}),code=el('input',{id:'j-code',type:'text',maxLength:40,autocomplete:'off',autocapitalize:'characters',spellcheck:false,style:'text-transform:uppercase;letter-spacing:.08em'}),ok=el('button',{className:'btn go',type:'submit',style:'width:100%;margin-top:18px'},t('join')),err=el('p',{role:'alert',className:'err'});
 f.append(el('h2',{style:'font-size:28px'},t('joinT')),el('p',{},t('joinP')),el('label',{htmlFor:'j-name'},t('name')),name,el('label',{htmlFor:'j-code'},t('code')),code,err,ok);
 f.onsubmit=async e=>{e.preventDefault();err.textContent='';if(!code.value.trim())return code.focus();ls('rk-who',name.value.trim());ok.disabled=true;
  try{if(await enter(code.value)){toast(t('welcome'));live0()}else err.textContent=t('badCode')}catch(x){console.error(x);err.textContent=t(/fetch|network/i.test(x?.message||'')?'noNet':'fail')}finally{ok.disabled=false}};
 view.replaceChildren(f)}
function drawList(){if(S.joined===false)return drawJoin();
 const box=el('div',{className:'scrolly'}),tabs=el('div',{className:'tabs',role:'group'}),chips=el('div',{className:'chips filter'}),list=el('div',{id:'list'});
 for(const k of ['catch','structure']){const b=el('button',{type:'button',id:'tab-'+k});b.onclick=()=>{setTab(k);drawList();drawPins();$('#tab-'+k).focus()};tabs.append(b)}
 const q=el('input',{id:'q',type:'search',placeholder:t(S.tab=='catch'?'search':'searchS'),ariaLabel:t('search'),value:S.q});q.oninput=()=>{S.q=q.value;fillList();drawPins()};
 box.append(tabs,chips,el('div',{style:'margin:12px 0 8px'},q));
 if(S.tab=='catch'){const s=el('select',{id:'sort',ariaLabel:t('newest')},...['newest','longest','heaviest'].map(k=>el('option',{value:k,selected:k==S.sort},t(k))));s.onchange=()=>{S.sort=s.value;fillList()};box.append(s)}
 box.append(list);view.replaceChildren(box);fillList()}
const total=k=>{let n=0;S.marks.forEach(c=>n+=c.kind==k);return n};
function grip(){const d=S.draft,c=S.marks.get(S.sel);$('#grip').textContent=S.view=='join'?t('joinT'):S.view=='form'&&d?t((d.base?'edit':'new')+(isS(d)?'S':'C')):S.view=='item'&&c?fname(c.sp)+(c.who?', '+c.who:''):t('catches')+' ('+total('catch')+'), '+t('structures').toLowerCase()+' ('+total('structure')+')'}
function fillList(){grip();const chips=$('.chips.filter');if(!chips)return;const n={},keys=KEYS[S.tab];S.marks.forEach(c=>n[c.sp]=(n[c.sp]||0)+1);
 for(const k of ['catch','structure']){const b=$('#tab-'+k);b.textContent=t(k=='catch'?'catches':'structures')+' ('+total(k)+')';b.setAttribute('aria-pressed',k==S.tab)}
 panel.classList.toggle('filtered',S.filter.size>0);chips.classList.toggle('three',S.tab=='structure');
 chips.replaceChildren(...keys.map(k=>chip(k,S.filter.has(k),n[k]||0,()=>{S.filter.has(k)?S.filter.delete(k):S.filter.add(k);fillList();drawPins();$('.chips.filter').children[keys.indexOf(k)].focus()})));
 if(S.filter.size){const b=el('button',{className:'chip',type:'button',style:'place-content:center'},t('all'));b.onclick=()=>{S.filter.clear();fillList();drawPins()};chips.append(b)}
 const r=shown(),L=$('#list'),any=total(S.tab);
 const note=S.note?[el('p',{className:'empty',style:'padding:8px'},t(S.note))]:[];
 if(!r.length){if(S.note){L.replaceChildren(...note);return}
  const e=el('div',{className:'empty'});e.innerHTML=any?'':'<div style="background:#0b4c57;border-radius:12px;padding:14px 0 4px;margin-bottom:12px">'+art(S.tab=='catch'?'pike':'wreck')+'</div>';e.append(t(any?'noHit':S.tab=='catch'?'none':'noneS'));L.replaceChildren(e);return}
 L.replaceChildren(...note,...r.slice(0,300).map(c=>{
  const th=el('span',{className:'th'});if(c.photo)th.append(pic(c,{alt:''},true));else th.innerHTML=art(c.sp);
  const b=el('button',{className:'item',type:'button',style:`--c:${A[c.sp][2]}`},th,el('span',{},el('h3',{},[fname(c.sp),isS(c)?depthTxt(c):c.len&&fmtN(c.len)+' cm',c.kg&&fmtN(c.kg)+' kg'].filter(Boolean).join(', ')),el('p',{},isS(c)&&c.desc||c.who||t('unknown')),el('p',{},fmtD(c.when))));
  b.onclick=()=>open(c.id,true);return b}))}

function open(id,fly){const c=S.marks.get(id);if(!c)return;S.view='item';S.sel=id;S.draft=null;up(true);drawItem();drawPins();if(fly&&map)map.flyTo({center:[c.lng,c.lat],zoom:Math.max(map.getZoom(),14.8),pitch:Math.max(map.getPitch(),50),offset:shift(),duration:1400});else if(map&&phone())map.easeTo({center:[c.lng,c.lat],offset:shift(),duration:500})}
const shift=()=>phone()?[0,-Math.round(innerHeight*.2)]:[0,30]; // keeps the spot visible above the panel
function drawItem(){gate();const c=S.marks.get(S.sel);if(!c)return toList();grip();
 const back=el('button',{className:'back',type:'button'},'‹ '+t('back'));back.onclick=()=>{setTab(c.kind);toList();drawPins()};
 const hero=el('div',{className:'hero',style:`--c:${A[c.sp][2]}`});if(c.photo)hero.append(pic(c,{alt:fname(c.sp)}));else hero.innerHTML=art(c.sp);
 const dl=el('dl'),add=(k,v)=>v&&dl.append(el('dt',{},t(k)),el('dd',{},v));
 add(isS(c)?'whoS':'who',c.who||t('unknown'));add('when',fmtD(c.when));add('len',c.len&&fmtN(c.len));add('kg',c.kg&&fmtN(c.kg));add('lure',c.lure);add('depth',depthTxt(c).replace(' m',''));if(isS(c))add('shape',t(c.shape));
 const co=c.lat.toFixed(5)+', '+c.lng.toFixed(5);add('coords',co);
 const cp=el('button',{className:'btn',type:'button'},t('copy'));cp.onclick=()=>navigator.clipboard.writeText(co).then(()=>toast(t('copied')),()=>{});
 const gm=el('a',{href:'https://www.google.com/maps?q='+c.lat.toFixed(6)+','+c.lng.toFixed(6),target:'_blank',rel:'noopener',className:'btn',style:'display:grid;place-items:center;text-decoration:none'},t('gmaps'));
 const box=el('div',{className:'scrolly'},back,hero,el('h2',{style:'font-size:30px;margin-top:14px'},A[c.sp][0]+' / '+A[c.sp][1]),c.desc&&el('p',{className:'desc'},c.desc),dl,el('div',{className:'row'},cp,gm));
 const e=el('button',{className:'btn',type:'button'},t('edit')),m=el('button',{className:'btn',type:'button'},t('move')),d=el('button',{className:'btn bad',type:'button'},t('del'));
 e.onclick=()=>form(c);m.onclick=()=>place('move');d.onclick=()=>remove(c.id);
 view.replaceChildren(box,el('div',{className:'foot'},e,m,d))}
function toList(){S.view='list';S.sel=null;S.draft=null;photo=null;drawList();gate()}

async function remove(id){const c=S.marks.get(id);if(!c)return;setTab(c.kind);
 try{await change(id,{deleted_at:new Date().toISOString()});toList();drawPins();toast(t('deleted'),t('undo'),()=>change(id,{deleted_at:null}).catch(fail))}catch(e){fail(e)}}

/* ---------- add / edit form ---------- */
function form(c){if(c)S.draft={...c,base:c};photo=null;S.view='form';up(true);drawForm();drawPins()}
function drawForm(){gate();grip();const d=S.draft,st=isS(d),keys=KEYS[d.kind],box=el('form',{className:'scrolly',id:'f',noValidate:true});
 const sp=el('div',{className:'chips'+(st?' three':''),role:'group'}),fillSp=()=>sp.replaceChildren(...keys.map(k=>chip(k,d.sp==k,A[k][lang=='nl'?1:0],()=>{d.sp=k;if(d.path?.length>2&&!d.shaped)d.shape=LINES.has(k)?'line':'area';fillSp();fillShape();sp.children[keys.indexOf(k)].focus();drawPins()})));
 const shape=el('div');const fillShape=()=>{if(!st)return;const b=el('button',{type:'button',className:'btn'},t('redraw'));b.onclick=()=>place('redraw');
  const opt=(d.path?.length>2?['line','area']:[d.shape]).map(k=>{const o=el('button',{type:'button',className:'btn opt'},t(k));o.setAttribute('aria-pressed',d.shape==k);o.onclick=()=>{d.shape=k;d.shaped=true;fillShape();drawPins()};return o});
  shape.replaceChildren(el('div',{className:'lbl'},t('shape')),el('div',{className:'row'},...opt,b))};fillSp();fillShape();
 const field=(k,type,p={},lb=k)=>{const i=el(type=='area'?'textarea':'input',{id:'f-'+k,...(type=='area'?{}:{type}),...p});i.value=k=='when'?local(d.when):typeof d[k]=='number'?String(d[k]).replace('.',','):d[k]??'';i.oninput=()=>{d[k]=k=='when'?(new Date(i.value).getTime()||d.when):i.value;if(k=='who')ls('rk-who',i.value)};return el('div',{},el('label',{htmlFor:'f-'+k},t(lb)),i)};
 const n={inputMode:'decimal',maxLength:8,autocomplete:'off'},pair=(...x)=>el('div',{className:'row',style:'align-items:end'},...x);
 const ph=el('div',{id:'ph'}),file=el('input',{type:'file',accept:'image/*',id:'f-photo-file',hidden:true});
 const fillPh=()=>{const has=photo||d.photo,b=el('button',{type:'button',className:'btn',style:'width:100%'},t(has?'swap':'pick'));b.onclick=()=>file.click();
  const x=has&&el('button',{type:'button',className:'btn bad',style:'width:100%'},t('drop'));if(x)x.onclick=()=>{photo=null;d.photo='';fillPh()};
  const im={alt:'',style:'width:100%;max-height:230px;object-fit:cover;border-radius:10px;display:block;margin-bottom:8px'};
  ph.replaceChildren(...(photo?[el('img',{src:photo.url,...im})]:d.photo?[pic({photo:d.photo,sp:d.sp},im)]:[]),el('div',{className:'row'},b,x))};
 file.onchange=async()=>{const f=file.files[0];file.value='';if(!f)return;ph.replaceChildren(el('p',{style:'margin:0;color:var(--soft)'},t('photoBusy')));const job=photoJob=shrink(f).then(p=>{if(S.draft===d&&photoJob===job)photo=p},()=>toast(t('badPhoto')));await job;if(photoJob===job)photoJob=null;if(S.draft===d)fillPh()};fillPh();
 box.append(el('h2',{style:'font-size:26px;margin-bottom:12px'},t((d.base?'edit':'new')+(st?'S':'C'))),sp,shape,el('div',{className:'lbl'},t('photo')),ph,file);
 if(st)box.append(pair(field('depth','text',n,'depthA'),field('depthTo','text',n,'depthB')),field('desc','area',{placeholder:t('descPhS'),maxLength:2000}),field('who','text',{maxLength:60,autocomplete:'nickname'},'whoS'));
 else box.append(pair(field('len','text',n),field('kg','text',n)),field('desc','area',{placeholder:t('descPh'),maxLength:2000}),field('lure','text',{maxLength:120}),pair(field('depth','text',n),field('who','text',{maxLength:60,autocomplete:'nickname'})));
 box.append(field('when','datetime-local'));
 const no=el('button',{className:'btn',type:'button'},t('cancel')),ok=el('button',{className:'btn go',type:'submit',id:'ok'},t('save'));ok.setAttribute('form','f');
 no.onclick=()=>{const b=d.base;S.draft=null;photo=null;if(b&&S.marks.has(b.id)){S.view='item';S.sel=b.id;drawItem()}else toList();drawPins();tell()};
 box.onsubmit=e=>{e.preventDefault();save(d,ok)};
 view.replaceChildren(box,el('div',{className:'foot'},no,ok));tell()}
// a new picture is drawn, so location data hidden in the original photo is not sent
async function shrink(f){const url=URL.createObjectURL(f),im=new Image();im.src=url;await im.decode();const k=Math.min(1,1600/Math.max(im.naturalWidth,im.naturalHeight)),c=el('canvas',{width:Math.round(im.naturalWidth*k),height:Math.round(im.naturalHeight*k)});
 c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);const blob=await new Promise((y,n)=>c.toBlob(b=>b?y(b):n(new Error('blob')),'image/jpeg',.8));return{blob,url:URL.createObjectURL(blob)}}
async function save(d,ok){const st=isS(d);if(!d.sp)return toast(t(st?'pickSt':'pickSp'));if(ok.disabled)return;ok.disabled=true;ok.textContent=t('saving');
 try{
  if(photoJob)await photoJob;const ph=photo;
  if(ph&&!ph.id){const id=crypto.randomUUID()+'.jpg',{error}=await sb.storage.from('photos').upload(id,ph.blob,{contentType:'image/jpeg'});if(error)throw error;ph.id=id;photos.set(id,Promise.resolve(ph.url));(await bin())?.put('/photo/'+id,new Response(ph.blob)).catch(()=>{})}
  const b={sp:d.sp,depth:num(d.depth,200),who:str(d.who,60).trim(),desc:str(d.desc,2000).trim(),when:d.when,photo:ph?ph.id:d.photo||''};
  if(st){b.depthTo=num(d.depthTo,200);if(b.depth&&b.depthTo&&b.depth>b.depthTo)[b.depth,b.depthTo]=[b.depthTo,b.depth]}
  else{b.len=num(d.len,400);b.kg=num(d.kg,400);b.lure=str(d.lure,120).trim()}
  const geo={lng:d.lng,lat:d.lat,shape:d.shape,path:d.path},id=d.base?.id||d.id;
  if(d.base){const ch={};for(const k in b)if(b[k]!==d.base[k])ch[k]=b[k]; // only what this person changed, so two people can edit one mark
   if(st&&(d.redrawn||d.shape!=d.base.shape))Object.assign(ch,geo);
   if(Object.keys(ch).length)await change(id,ch)}
  else{const{data,error}=await sb.from('marks').insert(row({id,kind:d.kind,...b,...geo})).select('*');if(error&&error.code!='23505')throw error;if(data)put(data[0]);else await load()}
  toast(t('saved'));if(S.draft===d){photo=null;S.draft=null;setTab(d.kind);if(phone()){document.activeElement?.blur();toList();up(false)}else{S.view='item';S.sel=id;drawItem()}}drawPins();tell();
 }catch(e){fail(e)}finally{ok.disabled=false;ok.textContent=t('save')}}

/* ---------- pick a spot, or draw a structure, on the map ---------- */
const drawing=()=>S.placing=='structure'||S.placing=='redraw';
function place(mode){S.placing=mode;S.pts=[];$('#stage').classList.add('placing');map.doubleClickZoom.disable();tip();gate();up(false);drawPins()}
function tip(){const n=S.pts.length;$('#tip').hidden=!S.placing;$('#tip span').textContent=!S.placing?'':drawing()?(n>1?t('drawN')(n):t('draw'+n)):t(S.placing=='move'?'moveTo':'place');$('#done').hidden=$('#undoPt').hidden=!drawing()||!n}
function stopPlace(){S.placing=null;S.pts=[];$('#stage').classList.remove('placing');setTimeout(()=>{if(!S.placing)map.doubleClickZoom.enable()},400);tip();gate()}
$('#stop').onclick=()=>{const m=S.placing;stopPlace();if(m=='move'||m=='redraw')up(true);drawPins()};
$('#undoPt').onclick=()=>{S.pts.pop();tip();drawShapes()};
$('#done').onclick=()=>{const p=S.pts,m=S.placing;if(!p.length)return;stopPlace();const g=geom(p,S.draft);
 if(m=='redraw'&&S.draft){Object.assign(S.draft,g,{redrawn:true});up(true);drawForm();drawPins();return}
 fresh('structure',g)};
const begin=k=>()=>{setTab(k);toList();place(k)};
$('#add').onclick=begin('catch');$('#addS').onclick=begin('structure');
// the pin stands on the middle point of a line, or in the middle of an area
function geom(p,d){if(p.length<2)return{lng:p[0][0],lat:p[0][1],shape:'point',path:null};
 const shape=p.length>2&&!(d?.shaped?d.shape=='line':LINES.has(d?.sp))?'area':'line',r=x=>+x.toFixed(6);
 const m=shape=='line'?p.length==2?[(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2]:p[p.length>>1]:[0,1].map(i=>p.reduce((s,q)=>s+q[i],0)/p.length);
 return{lng:r(m[0]),lat:r(m[1]),shape,path:p}}
function fresh(kind,g){S.draft={id:crypto.randomUUID(),kind,when:Date.now(),who:ls('rk-who')||'',photo:'',sp:S.filter.size==1?[...S.filter][0]:'',...g};form();map.easeTo({center:[g.lng,g.lat],offset:shift(),duration:600})}
async function spot(ll){const m=S.placing,lng=+ll.lng.toFixed(6),lat=+ll.lat.toFixed(6);
 if(drawing()){const l=S.pts[S.pts.length-1];if(S.pts.length<200&&!(l&&l[0]==lng&&l[1]==lat))S.pts.push([lng,lat]);tip();drawShapes();return}
 stopPlace();if(m=='catch')return fresh('catch',{lng,lat,shape:'point',path:null});
 const id=S.sel,o=S.marks.get(id);if(!o)return toast(t('gone'));up(true);
 const to={lng,lat},was={lng:o.lng,lat:o.lat};if(o.path){to.path=o.path.map(p=>[+(p[0]+lng-o.lng).toFixed(6),+(p[1]+lat-o.lat).toFixed(6)]);was.path=o.path}
 try{await change(id,to);toast(t('moved'),t('undo'),()=>change(id,was).catch(fail))}catch(e){fail(e)}}
addEventListener('keydown',e=>{if(!S.placing||e.target.closest?.('dialog'))return;if(e.key=='Escape')$('#stop').click();if(e.key=='Enter'&&drawing()&&e.target.tagName!='BUTTON')$('#done').click()});
function gate(){$('#adds').hidden=!S.ready||!S.joined||!!S.placing||S.view=='form';$('#invite').hidden=!S.joined||!ls('rk-code')}
// phone: tap the bar, or drag it up and down
{const g=$('#grip');let y0=null,base=0,moved=false,dy=0;
g.onpointerdown=e=>{y0=e.clientY;dy=0;moved=false;base=new DOMMatrix(getComputedStyle(panel).transform).m42;g.setPointerCapture(e.pointerId)};
g.onpointermove=e=>{if(y0==null)return;dy=e.clientY-y0;if(Math.abs(dy)>6)moved=true;if(moved){panel.style.transition='none';panel.style.transform=`translateY(${Math.max(0,Math.min(panel.offsetHeight-52,base+dy))}px)`}};
g.onpointerup=g.onpointercancel=()=>{if(y0==null)return;y0=null;panel.style.transition=panel.style.transform='';if(moved)up(dy<0)};
g.onclick=()=>{if(!moved)up(!panel.classList.contains('up'))}}

/* ---------- pins and drawn shapes ---------- */
const pins=new Map();let ghost;
function drawPins(){if(!map)return;const hit=new Set(shown().map(c=>c.id));
 for(const [id,p] of pins)if(!S.marks.has(id)){p.remove();pins.delete(id)}
 for(const c of S.marks.values()){let p=pins.get(c.id);
  if(!p){const e=el('button',{className:'pin'+(isS(c)?' st':''),type:'button'},el('b'),el('span'),el('i'));e.onclick=ev=>{if(S.placing)return;ev.stopPropagation();if(S.view=='form')return;open(c.id)};p=new maplibregl.Marker({element:e,anchor:'bottom'}).setLngLat([c.lng,c.lat]).addTo(map);pins.set(c.id,p)}
  const e=p.getElement(),lb=isS(c)?depthTxt(c):c.len?fmtN(c.len)+' cm':'',key=c.sp+lb+lang;p.setLngLat([c.lng,c.lat]);
  if(e.dataset.k!=key){e.dataset.k=key;e.style.setProperty('--c',A[c.sp][2]);e.children[0].innerHTML=art(c.sp);e.children[1].textContent=lb;e.children[1].hidden=!lb;e.setAttribute('aria-label',fname(c.sp)+' '+lb)}
  c.vis=!(S.draft?.redrawn&&S.draft.base.id==c.id)&&(c.id==S.sel||!!S.show[c.kind]&&(c.kind!=S.tab||hit.has(c.id)));
  e.classList.toggle('dim',!c.vis);e.classList.toggle('sel',c.id==S.sel)}
 const d=S.draft&&!S.placing&&(!S.draft.base||S.draft.redrawn)?S.draft:null;
 if(d){if(!ghost){const e=el('div',{className:'pin sel'},el('b'),el('i'));ghost=new maplibregl.Marker({element:e,anchor:'bottom',draggable:true}).setLngLat([d.lng,d.lat]).addTo(map);ghost.on('dragend',()=>{const q=ghost.getLngLat(),s=S.draft;if(!s)return;const x=q.lng-s.lng,y=q.lat-s.lat;s.lng=+q.lng.toFixed(6);s.lat=+q.lat.toFixed(6);if(s.path)s.path=s.path.map(p=>[+(p[0]+x).toFixed(6),+(p[1]+y).toFixed(6)]);drawShapes()})}
  ghost.setLngLat([d.lng,d.lat]);const e=ghost.getElement();e.classList.toggle('st',isS(d));e.style.setProperty('--c',d.sp?A[d.sp][2]:'#0b4c57');e.firstChild.innerHTML=d.sp?art(d.sp):''}
 else if(ghost){ghost.remove();ghost=null}
 drawShapes();sizes()}
const shapeFt=(path,area,pr)=>area?ft('Polygon',[[...path,path[0]]],pr):ft('LineString',path,pr);
function drawShapes(){if(!map?.getSource('st'))return;const d=S.draft,editing=d?.base?.id;
 map.getSource('st').setData(FC([...S.marks.values()].filter(c=>c.path&&c.vis&&c.id!=editing).map(c=>shapeFt(c.path,c.shape=='area',{id:c.id,c:A[c.sp][2],a:c.shape=='area',sel:c.id==S.sel}))));
 const p=drawing()?S.pts:d?.path||[],out=drawing()?p.map(q=>ft('Point',q)):[];
 if(p.length>1){const area=drawing()?false:d.shape=='area';out.push(shapeFt(p,area,{a:area}))}
 map.getSource('dr').setData(FC(out))}
function sizes(){const s=Math.max(.55,Math.min(1,(map.getZoom()-9)/5));for(const p of pins.values()){const e=p.getElement();e.style.setProperty('--s',s);e.style.zIndex=Math.max(1,Math.round(map.project(p.getLngLat()).y)+500)}}

/* ---------- who is here ---------- */
const cursors=new Map(),COL=['#c2185b','#6a1b9a','#1565c0','#00695c','#9e5a00','#b71c1c','#37474f'],tabId=crypto.randomUUID().slice(0,8);
let last={},tellT,tabs=1,me='';
// at most one message per second and only when someone else is looking: the free plan counts messages
function tell(p){Object.assign(last,p||{});if(!S.on||tabs<2||tellT)return;tellT=setTimeout(()=>{tellT=0;if(S.on)chan.send({type:'broadcast',event:'cur',payload:{k:me+':'+tabId,lng:last.lng??null,lat:last.lat??null,nick:(ls('rk-who')||'').slice(0,30),busy:S.view=='form'&&!S.draft?.base}}).catch(()=>{})},900)}
function cursor(q){const k=str(q?.k,80);if(!k||!map)return;let m=cursors.get(k);
 if(!inBox([q.lng,q.lat])){m?.remove();cursors.delete(k);return}
 if(!m){let h=0;for(const ch of k)h=h*31+ch.charCodeAt(0)>>>0;m=new maplibregl.Marker({element:el('div',{className:'cur',style:'--c:'+COL[h%COL.length]},el('span')),anchor:'left'}).setLngLat([q.lng,q.lat]).addTo(map);cursors.set(k,m)}
 m.setLngLat([q.lng,q.lat]);const n=str(q.nick,30)+(k.split(':')[0]==me?' ('+t('you')+')':'');m.getElement().firstChild.textContent=q.busy?(n||'…')+' '+t('busy'):n}
function peers(){const ks=Object.keys(chan.presenceState());tabs=ks.length;S.people=Math.max(1,new Set(ks.map(k=>k.split(':')[0])).size);for(const [k,m] of cursors)if(!ks.includes(k)){m.remove();cursors.delete(k)}live();tell()}
function live(){const b=$('#live');b.classList.toggle('on',S.on);const s=S.on?(S.people>1?t('people')(S.people):t('alone')):S.joined===false?'':t(S.note=='offline'||!navigator.onLine?'offShort':'connecting');b.lastChild.textContent=s;b.title=s;b.hidden=!s}

/* ---------- 3D map ---------- */
const PAL={light:{land:'#ece7da',wood:'#a9c98d',park:'#c5dba6',sand:'#f3dfa4',wet:'#c9d6ab',water:'#17798a',shore:'#7cc3c6',r1:'#ffffff',r2:'#ffffff',r3:'#f9f6ee',cas:'#c9bfa9',rail:'#8b8478',b0:'#e6d6c0',b1:'#f2e6d5',b2:'#fbf6ee',deck:'#d9d3c8',pier:'#d8cbb2',sky:'#8fc7d8',hor:'#f4efe2'},
dark:{land:'#13262a',wood:'#1b3b2c',park:'#1e4032',sand:'#4a432c',wet:'#1f3a31',water:'#0b6272',shore:'#2f99a3',r1:'#5b7478',r2:'#456065',r3:'#2c464b',cas:'#0c1a1d',rail:'#5f6f70',b0:'#2c4a50',b1:'#41666c',b2:'#f0c98c',deck:'#8ea3a3',pier:'#5b6f6d',sky:'#07171b',hor:'#1b4850'}};
const isDark=()=>{const a=document.documentElement.dataset.theme;return a?a=='dark':matchMedia('(prefers-color-scheme:dark)').matches};
const bh=p=>['interpolate',['linear'],['get','h'],3,p.b0,16,p.b1,60,p.b2];
const PAINT=p=>[['land','background-color',p.land],['green','fill-color',['match',['get','c'],1,p.wood,2,p.park,3,p.sand,p.wet]],['water','fill-color',p.water],['shore','line-color',p.shore],['r3','line-color',p.r3],['cas','line-color',p.cas],['r2','line-color',p.r2],['r1','line-color',p.r1],['rail','line-color',p.rail],['pierl','line-color',p.pier],['pierf','fill-color',p.pier],['build','fill-extrusion-color',bh(p)],['deck','fill-extrusion-color',p.deck]];
function dec(a,k,ring){const o=[];let x=0,y=0;for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];o.push([x/k,y/k])}if(ring)o.push(o[0]);return o}
const FC=f=>({type:'FeatureCollection',features:f}),ft=(type,coordinates,properties={})=>({type:'Feature',properties,geometry:{type,coordinates}});
// a flat ribbon of the road's width, lifted off the water
function deck(l,w){const kx=60700,ky=111320,L=[],R=[];for(let i=0;i<l.length;i++){const a=l[Math.max(0,i-1)],b=l[Math.min(l.length-1,i+1)],dx=(b[0]-a[0])*kx,dy=(b[1]-a[1])*ky,m=Math.hypot(dx,dy)||1,nx=-dy/m*w/2/kx,ny=dx/m*w/2/ky;L.push([l[i][0]+nx,l[i][1]+ny]);R.unshift([l[i][0]-nx,l[i][1]-ny])}return[...L,...R,L[0]]}
const len=l=>{let s=0;for(let i=1;i<l.length;i++)s+=Math.hypot((l[i][0]-l[i-1][0])*60700,(l[i][1]-l[i-1][1])*111320);return s};

const FILES={water:236e3,lines:582e3,green:401e3,places:9e3,buildings:3157e3},TOTAL=Object.values(FILES).reduce((a,b)=>a+b);let got=0;
async function get(n){const r=await fetch(n+'.json');if(!r.ok)throw new Error(n+' '+r.status);if(!r.body)return r.json();
 const rd=r.body.getReader(),bits=[];for(;;){const {done,value}=await rd.read();if(done)break;bits.push(value);got+=value.length;$('#bar').value=Math.min(99,got/TOTAL*100);$('#loadmsg').textContent=(got/1e6).toFixed(1)+' / '+(TOTAL/1e6).toFixed(1)+' MB'}
 return JSON.parse(await new Blob(bits).text())}

async function start(){
 words();connect();
 let data;try{data=Object.fromEntries(await Promise.all(Object.keys(FILES).map(async n=>[n,await get(n)])))}catch(e){console.error(e);$('#load h2').textContent=t('loadErr');return}
 const p=PAL[isDark()?'dark':'light'],W=(a,b,c)=>['interpolate',['exponential',1.600],['zoom'],10,a,14,b,18,c];
 const roads=[[],[],[],[],[],[]],piers=[],decks=[];
 for(const [c,br,link,a] of data.lines){const l=dec(a,br?1e6:1e5);if(c==6){piers.push(ft('Polygon',[l]));continue}
  if(br){const n=len(l),big=n>60;decks.push(ft('Polygon',[deck(l,link?6:[0,11,9,6,6][c]||6)],{b:big?6:2.500,h:big?8:3.500}))}else roads[c].push(ft('LineString',l,{k:link}))}
 const poly=(r,k,i,pr)=>ft('Polygon',r.slice(i).map(a=>dec(a,k,1)),pr);
 const gj=(f,x={})=>({type:'geojson',data:FC(f),...x}),ln=(id,source,w,x={},filter)=>({id,type:'line',source,...(filter?{filter}:{}),layout:{'line-cap':'round','line-join':'round'},paint:{'line-width':w,...x},...(id=='r3'?{minzoom:12}:{})});
 const v=VIEWS[1],ph=phone(),sel=(a,b)=>['case',['get','sel'],a,b],AREA=['==',['get','a'],true];
 try{map=new maplibregl.Map({container:'map',center:[v[0],v[1]],zoom:v[2],pitch:ph?48:v[3],bearing:v[4],minZoom:10.2,maxZoom:19,maxPitch:ph?65:75,maxBounds:ph?[[23.8,56.78],[24.42,57.15]]:[[23.89,56.832],[24.33,57.1]],canvasContextAttributes:{antialias:!ph},pixelRatio:Math.min(devicePixelRatio||1,2),attributionControl:false,
  style:{version:8,light:{anchor:'map',position:[1.4,215,42],intensity:.38},sky:{'sky-color':p.sky,'horizon-color':p.hor,'fog-color':p.hor,'sky-horizon-blend':.7,'horizon-fog-blend':.6,'fog-ground-blend':.7},
  sources:{green:gj(data.green.map(g=>poly(g,1e5,1,{c:g[0]}))),water:gj(data.water.map(w=>poly(w,1e5,2)),{tolerance:.2}),r1:gj(roads[1]),r2:gj(roads[2]),r3:gj(roads[3]),rail:gj(roads[4]),pierl:gj(roads[5]),pierf:gj(piers),st:gj([],{tolerance:.2}),dr:gj([],{tolerance:0}),deck:gj(decks,{maxzoom:15,tolerance:.1}),build:gj(data.buildings.map(b=>poly(b,1e6,3,{h:b[0],b:b[1]})),{maxzoom:15,tolerance:.2,buffer:32})},
  layers:[{id:'land',type:'background'},{id:'green',type:'fill',source:'green'},{id:'water',type:'fill',source:'water'},ln('shore','water',['interpolate',['linear'],['zoom'],11,.8,16,4],{'line-opacity':.8}),
   {id:'stf',type:'fill',source:'st',filter:AREA,paint:{'fill-color':['get','c'],'fill-opacity':.6}},ln('stc','st',sel(10,6.500),{'line-color':sel('#ff5a1f','#ffffff')}),ln('stl','st',3.500,{'line-color':['get','c']}),
   ln('pierl','pierl',W(.6,2,20)),{id:'pierf',type:'fill',source:'pierf'},
   ln('r3','r3',W(.2,2.200,34)),ln('cas','r1',W(1.600,8,70)),ln('r2','r2',W(.6,4,46)),ln('r1','r1',W(1,6,60)),ln('rail','rail',W(.6,1.800,14),{'line-dasharray':[3,1.500]}),
   {id:'deck',type:'fill-extrusion',source:'deck',paint:{'fill-extrusion-height':['get','h'],'fill-extrusion-base':['get','b']}},
   {id:'build',type:'fill-extrusion',source:'build',minzoom:ph?13.6:12.400,paint:{'fill-extrusion-height':['get','h'],'fill-extrusion-base':['get','b'],'fill-extrusion-vertical-gradient':true}},
   {id:'drf',type:'fill',source:'dr',filter:AREA,paint:{'fill-color':'#ff5a1f','fill-opacity':.35}},ln('drl','dr',4,{'line-color':'#ff5a1f'},['!=',['geometry-type'],'Point']),
   {id:'drp',type:'circle',source:'dr',filter:['==',['geometry-type'],'Point'],paint:{'circle-radius':7,'circle-color':'#ff5a1f','circle-stroke-color':'#fff','circle-stroke-width':2.500}}
  ].map(l=>{l.paint=l.paint||{};for(const [i,k,c] of PAINT(p))if(i==l.id)l.paint[k]=c;return l})}})}
 catch(e){console.error(e);$('#load h2').textContent=t('noGl');$('#bar').hidden=true;return}
 map.addControl(new maplibregl.AttributionControl({compact:false,customAttribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}));
 $('#map').append($('#labels')); // place names under the pins, both under the panel and buttons
 map.touchPitch.enable();map.keyboard.enable();
 const shapeAt=e=>map.getLayer('stf')&&map.queryRenderedFeatures(e.point,{layers:['stl','stc','stf']})[0]?.properties.id;
 map.on('click',e=>{if(S.placing)return spot(e.lngLat);tell({lng:e.lngLat.lng,lat:e.lngLat.lat});if(S.view!='form'){const id=shapeAt(e);if(id)return open(id)}if(phone())up(false)});
 // straight from the finger: the map's own dragstart waits for a drawn frame, too late on a slow phone
 $('#map').addEventListener('touchmove',()=>{if(phone())up(false)},{passive:true});
 map.on('dragstart',()=>{if(phone())up(false)});
 map.on('mousemove',e=>{tell({lng:+e.lngLat.lng.toFixed(6),lat:+e.lngLat.lat.toFixed(6)});map.getCanvas().style.cursor=!S.placing&&S.view!='form'&&shapeAt(e)?'pointer':''});map.getCanvas().addEventListener('mouseleave',()=>tell({lng:null,lat:null}));
 map.on('render',moveLabels);map.on('move',sizes);map.on('moveend',pickLabels);let lt=0;map.on('move',()=>{if(Date.now()-lt>160){lt=Date.now();pickLabels()}});
 map.on('pitchend',()=>$('#tilt').textContent=map.getPitch()>20?'2D':'3D');
 map.once('style.load',drawPins);map.once('idle',()=>$('#load').hidden=true);map.once('load',()=>{drawPins();$('#load').hidden=true});
 labels(data.places,data.water);S.ready=true;layers();gate();drawPins()}

function theme(){if(!map)return;const p=PAL[isDark()?'dark':'light'];for(const [i,k,c] of PAINT(p))if(map.getLayer(i))map.setPaintProperty(i,k,c);map.setSky({'sky-color':p.sky,'horizon-color':p.hor,'fog-color':p.hor,'sky-horizon-blend':.7,'horizon-fog-blend':.6,'fog-ground-blend':.7})}
const themeWatch=new MutationObserver(theme);themeWatch.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',theme);

/* ---------- place names, hidden where they would overlap ---------- */
let LB=[];
const PRI={river:0,ramp:1,shop:2,marina:3,area:4,island:5,bridge:6},ZR={river:[10,19],area:[12,16.5],island:[12.8,17],bridge:[13.6,19],ramp:[11.500,19],marina:[12.5,19],shop:[12,19]};
function labels(places,water){const box=$('#labels');
 const lakes=water.filter(w=>w[0]&&w[1]>4e5).map(w=>{const r=dec(w[2],1e5);let x=0,y=0,a=0;for(let i=0,j=r.length-1;i<r.length;j=i++){const c=(r[j][0]-r[0][0])*(r[i][1]-r[0][1])-(r[i][0]-r[0][0])*(r[j][1]-r[0][1]);a+=c;x+=(r[j][0]+r[i][0]-2*r[0][0])*c;y+=(r[j][1]+r[i][1]-2*r[0][1])*c}return['river',w[0],r[0][0]+x/3/a,r[0][1]+y/3/a]});
 LB=[...lakes,...places].filter(q=>ZR[q[0]]).map(q=>{const e=el('div',{className:'lb '+q[0]});box.append(e);return{k:q[0],n:q[1],ll:[q[2],q[3]],e,on:false,w:0,small:q[0]=='river'&&!/^(Daugava|Lielupe|Buļļupe|Rīgas|Ķīšezers|Juglas ezers|Lielais)/.test(q[1])}}).sort((a,b)=>PRI[a.k]-PRI[b.k]);nameLabels()}
function nameLabels(){for(const l of LB){l.e.textContent=NAMES[l.n]?NAMES[l.n][lang=='nl'?0:1]:l.n||t(l.k+'1')||'';l.w=l.e.offsetWidth+10;l.h=l.e.offsetHeight+6}if(map)pickLabels()}
function pickLabels(){const z=map.getZoom(),W=$('#stage').clientWidth,H=$('#stage').clientHeight,used=[[W-66,0,66,380],[W-190,0,190,64]],seen={};
 for(const l of LB){const r=ZR[l.k];let on=z>=(l.k=='river'&&l.small?12.3:r[0])&&z<=r[1]&&(l.k in S.show?S.show[l.k]:S.show.names);
  if(on){const p=map.project(l.ll),x=p.x-l.w/2,y=p.y-l.h/2;on=x>-40&&y>20&&p.x<W+40&&y<H&&!used.some(u=>x<u[0]+u[2]&&x+l.w>u[0]&&y<u[1]+u[3]&&y+l.h>u[1])&&!(seen[l.n]||[]).some(q=>Math.hypot(q.x-p.x,q.y-p.y)<420);if(on){used.push([x,y,l.w,l.h]);if(l.n)(seen[l.n]??=[]).push(p)}}
  if(on!=l.on){l.on=on;l.e.classList.toggle('show',!!on)}}
 moveLabels()}
function moveLabels(){for(const l of LB)if(l.on){const p=map.project(l.ll);l.e.style.transform=`translate(${(p.x-l.w/2+5).toFixed(1)}px,${(p.y-l.h/2+3).toFixed(1)}px)`}}

/* ---------- controls ---------- */
const by={zin:()=>map.zoomIn(),zout:()=>map.zoomOut(),tilt:()=>map.easeTo({pitch:map.getPitch()>20?0:62}),rl:()=>map.easeTo({bearing:map.getBearing()-45}),rr:()=>map.easeTo({bearing:map.getBearing()+45}),north:()=>map.easeTo({bearing:0})};
for(const k in by)$('#'+k).onclick=()=>map&&by[k]();
$('#lay').onclick=()=>{const b=$('#layers');b.hidden=!b.hidden;$('#lay').setAttribute('aria-expanded',!b.hidden)};
const LAYER={catch:'catches',structure:'structures'};
function layers(){$('#layers').replaceChildren(...['catch','structure','build','names','ramp','marina','shop'].map(k=>{const i=el('input',{type:'checkbox',id:'y-'+k,checked:!!S.show[k]});i.onchange=()=>{S.show[k]=i.checked?1:0;if(k=='build')map.setLayoutProperty('build','visibility',i.checked?'visible':'none');else if(LAYER[k])drawPins();else pickLabels()};return el('label',{htmlFor:'y-'+k},i,t(LAYER[k]||k))}))}
$('#go').onchange=e=>{const v=VIEWS[e.target.value];e.target.value='';if(v&&map)map.flyTo({center:[v[0],v[1]],zoom:v[2],pitch:v[3],bearing:v[4],duration:2200});up(false)};
function words(){document.documentElement.lang=lang;document.title=t('title');for(const e of document.querySelectorAll('[data-t]'))e.textContent=t(e.dataset.t);
 for(const k of ['zin','zout','tilt','rl','rr','north','lay','invite','install']){$('#'+k).title=t(k);$('#'+k).setAttribute('aria-label',t(k))}
 for(const l of ['nl','fr'])$('#l-'+l).setAttribute('aria-pressed',l==lang);
 $('#go').setAttribute('aria-label',t('goTo'));$('#go').replaceChildren(el('option',{value:''},t('goTo')),...t('go').map((n,i)=>el('option',{value:i},n)));
 tip();live()}
for(const l of ['nl','fr'])$('#l-'+l).onclick=()=>{lang=l;ls('rk-lang',l);words();S.view=='form'?drawForm():S.view=='item'?drawItem():drawList();if(map){layers();nameLabels();drawPins()}grip()};

/* ---------- invite and install ---------- */
const dlg=$('#dlg'),nice=c=>c.replace(/(.{5})(?=.)/g,'$1-');
function dialog(title,...kids){const x=el('button',{className:'btn',type:'button',style:'width:100%;margin-top:10px'},t('close'));x.onclick=()=>dlg.close();dlg.replaceChildren(el('h2',{},title),...kids,x);dlg.showModal()}
dlg.onclick=e=>{if(e.target==dlg)dlg.close()};
const codeBox=()=>el('p',{className:'code'},nice(ls('rk-code')||''));
$('#invite').onclick=()=>{const url=location.origin+location.pathname+'#code='+ls('rk-code');
 const a=el('button',{className:'btn go',type:'button'},t('copyLink'));a.onclick=()=>navigator.clipboard.writeText(url).then(()=>a.textContent=t('copied'),fail);
 const b=navigator.share&&el('button',{className:'btn',type:'button'},t('share'));if(b)b.onclick=()=>navigator.share({title:t('title'),text:t('shareMsg'),url}).catch(()=>{});
 dialog(t('invite'),el('p',{},t('inviteP')),el('div',{className:'lbl'},t('code')),codeBox(),el('div',{className:'row'},a,b))};
let ask=null;const app=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
$('#install').hidden=app;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e});addEventListener('appinstalled',()=>{ask=null;$('#install').hidden=true});
$('#install').onclick=async()=>{if(ask){const a=ask;ask=null;a.prompt();return}
 const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1;
 dialog(t('installT'),el('ol',{},...t(ios?'installIos':'installAny').map(x=>el('li',{},x))),...(ios&&ls('rk-code')?[el('div',{className:'lbl'},t('code')),codeBox()]:[]))};

/* ---------- shared data ---------- */
function keep(){ls('rk-cache',JSON.stringify([...S.marks.values()].map(({vis,...c})=>c)))}
function put(r){const c=!r.deleted_at&&clean(r);if(c)S.marks.set(c.id,c);else S.marks.delete(String(r.id));keep();
 if(S.view=='list')fillList();else{grip();if(S.view=='item'&&String(r.id)==S.sel){if(c)drawItem();else{toList();toast(t('gone'))}}}drawPins()}
async function change(id,ch){let q=sb.from('marks').update(row(ch)).eq('id',id);if(!('deleted_at' in ch))q=q.is('deleted_at',null);
 const{data,error}=await q.select('*');if(error)throw error;if(!data.length)throw{code:'gone'};put(data[0])}
let loadedAt=0;
async function load(){const all=[];for(let i=0;;i+=1000){const{data,error}=await sb.from('marks').select('*').is('deleted_at',null).order('id').range(i,i+999);if(error)throw error;all.push(...data);if(data.length<1000)break}
 S.marks=new Map(all.map(clean).filter(Boolean).map(c=>[c.id,c]));loadedAt=Date.now();S.note='';keep();
 if(S.view=='list')fillList();else if(S.view=='item'){if(S.marks.has(S.sel)){if(!S.placing)drawItem()}else toList()}grip();drawPins();live()}
// true: this device is in the group; false: it needs a code; throws when there is no connection
async function enter(code){code=(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'');const{data:{session}}=await sb.auth.getSession();let u=session?.user;
 if(!u){if(!code)return false;const r=await sb.auth.signInAnonymously();if(r.error)throw r.error;u=r.data.user}
 const{data,error}=await sb.rpc('join_group',{code});if(error)throw error;if(!data)return false;
 me=u.id;if(code&&!ls('rk-code'))ls('rk-code',code);ls('rk-in','1');return true}
async function live0(){S.joined=true;S.note=S.marks.size?'':'connecting';if(S.view=='join'){document.activeElement?.blur();toList();up(false)}gate();listen();try{await load()}catch(e){lost(e)}}
function lost(e){console.error(e);S.note='offline';if(S.view=='list')fillList();live();clearTimeout(lost.t);lost.t=setTimeout(()=>S.on||S.joined&&chan?load().catch(lost):boot(),12000)}
async function listen(){if(chan)return;const key=me+':'+tabId;await sb.realtime.setAuth();
 chan=sb.channel('riga',{config:{private:true,presence:{key},broadcast:{self:false}}})
  .on('postgres_changes',{event:'*',schema:'public',table:'marks'},p=>{if(p.new?.id)put(p.new)})
  .on('broadcast',{event:'cur'},m=>cursor(m.payload)).on('presence',{event:'sync'},peers)
  .subscribe(s=>{S.on=s=='SUBSCRIBED';if(S.on){chan.track({at:Date.now()});load().catch(lost)}live()})}
let invite='';
async function boot(){try{const ok=await enter(invite||ls('rk-code'));invite='';if(ok)return live0();
  S.joined=false;S.note='';S.marks.clear();for(const k of ['rk-in','rk-cache','rk-code'])ls(k,'');
  if(S.view!='form')toList();up(true);drawPins();gate();live()}
 catch(e){S.joined=!!ls('rk-in');if(!S.joined&&S.view!='join'){toList();up(true)}gate();lost(e)}}
function connect(){const m=location.hash.match(/code=([\w-]{4,40})/);if(m){invite=m[1];history.replaceState(null,'',location.pathname+location.search)}
 if(ls('rk-in')){try{for(const c of JSON.parse(ls('rk-cache')||'[]'))if(Object.hasOwn(A,c.sp))S.marks.set(c.id,c)}catch(e){}S.joined=true}
 if(S.view=='list')drawList();drawPins();gate();live();
 if(!window.supabase){S.note='offline';fillList();live();return}
 sb=supabase.createClient(SB_URL,SB_KEY);boot()}
addEventListener('online',()=>{live();if(sb)S.joined&&chan?load().catch(lost):boot()});addEventListener('offline',live);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&chan&&Date.now()-loadedAt>20000)load().catch(lost)});

start().finally(()=>{if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(console.error)});
}
