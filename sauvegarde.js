// Où la partie est gardée : le navigateur (tout de suite), le compte Claude de la personne (si la page y a droit), et un code à recopier.
const SAUVEGARDE=(CLE,{etat,charge,change,arrive})=>{
const attend=ms=>new Promise(r=>setTimeout(r,ms));
let local=false,compte='cherche',doc=null,lu=false,occupe=false,encore=false,jouee=false,trouvee=null;
// compression, pour tenir dans un document et dans un code court
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)};
const passe=async(u,f)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(f)).arrayBuffer());
const serre=async o=>{const u=new TextEncoder().encode(JSON.stringify(o));return self.CompressionStream?'G'+b64(await passe(u,new CompressionStream('gzip'))):'J'+b64(u)};
const ouvre=async z=>{const u=Uint8Array.from(atob(z.slice(1)),c=>c.charCodeAt(0));return JSON.parse(new TextDecoder().decode(z[0]=='G'?await passe(u,new DecompressionStream('gzip')):u))};
const bonne=d=>!!(d&&typeof d=='object'&&d.o&&d.vu&&d.snaps&&(!d.cur||d.snaps[d.cur]));
const ecritLocal=()=>{try{localStorage.setItem(CLE,JSON.stringify(etat()));local=true}catch{local=false}};
// une seule écriture à la fois sur le compte ; la dernière version gagne
async function ecritCompte(){
 if(!doc||!lu||!etat().cur)return;if(occupe){encore=true;return}
 occupe=true;
 do{encore=false;const t=etat().t||0;let ok=false;
  for(let n=0;n<3&&!ok;n++)try{const z=await serre(etat());await doc.set({z,t});ok=true}catch(e){if(e?.code=='invalid_argument'||e?.code=='quota_exceeded')break;await attend(1500*(n+1))}
  compte=ok?'oui':'non'}while(encore);
 occupe=false;change()}
// première réponse sûre du compte (pas une copie gardée en mémoire)
const lit=d=>new Promise((oui,non)=>{let fin=null;const s=d.onSnapshot(x=>{if(!x.metadata.fromCache){oui(x);if(fin)fin();else queueMicrotask(()=>fin?.())}},non);fin=s});
async function ouvreCompte(){
 try{const [db,user]=await Promise.all([self.claude?.use?.('db'),self.claude?.use?.('user')]),id=await user?.id();
  if(!db||!id){compte='non';return change()}
  doc=db.doc('data/users/'+id+'/partie');
  const x=await lit(doc);
  if(x.exists){const v=x.data(),d=await ouvre(v.z).catch(()=>null);
   if(bonne(d)&&d.cur&&(d.t||0)>depart){if(jouee)trouvee=d;else{charge(d);ecritLocal();compte='oui';arrive()}}}
  lu=true;compte='oui';change();
  if(!trouvee&&(etat().t||0)>(x.exists?x.data().t||0:-1))ecritCompte()
 }catch{compte='non';change()}}
let depart=0;
return{
 sauve(){const s=etat();s.t=Date.now();if(s.cur)jouee=true;ecritLocal();if(!trouvee)ecritCompte()},
 debut(){depart=etat().t||0;try{localStorage.setItem(CLE+'-essai','1');local=true}catch{}if(self.claude?.use){change();ouvreCompte();setTimeout(()=>{if(compte=='cherche'){compte='lent';change()}},10000)}else{compte='non';change()}},
 lieu:()=>occupe?'ecrit':compte,local:()=>local,
 // partie du compte arrivée après le début d'une autre : on ne l'écrase pas, la personne choisit
 trouvee:()=>trouvee,
 choisit(garde){const d=trouvee;trouvee=null;if(garde){charge(d);ecritLocal()}else ecritCompte();change()},
 code:()=>serre(etat()),
 async lireCode(c){c=c.replace(/\s+/g,'');if(!/^[GJ][\w+/=]{20,}$/.test(c))return false;const d=await ouvre(c).catch(()=>null);if(!bonne(d)||!d.cur)return false;d.t=Date.now();charge(d);jouee=true;trouvee=null;ecritLocal();ecritCompte();return true}}};
