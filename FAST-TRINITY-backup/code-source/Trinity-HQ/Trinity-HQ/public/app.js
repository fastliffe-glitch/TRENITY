const $=s=>document.querySelector(s),c=$('canvas'),g=c.getContext('2d'),bg=new Image()
let speaking=false,thinking=false,listen=false,spoken=false
let selected=-1,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,time=0,last=0,cam={x:0,y:0,z:1}
const active=Array(6).fill(false),pointer=new Map()
function bot(i,s){$('#state').textContent='TRINITY · '+s.toUpperCase()}
function paint(){
 if(!bg.naturalWidth)return
 const w=Math.min(1100,Math.round(c.clientWidth*devicePixelRatio)),h=Math.round(w*c.clientHeight/c.clientWidth)
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 g.setTransform(w/450,0,0,h/784,0,0)
 renderHQ(g,bg,time,cam,selected,active,speaking||listen)
}
function tick(t){
 if(t-last>39){if(!paused){time+=Math.min(.08,(t-last)/1000);paint()}last=t}
 requestAnimationFrame(tick)
}
bg.onload=paint;bg.src='/hq.jpg';requestAnimationFrame(tick);window.addEventListener('resize',paint)
const specs=[
 ['CODE','Vérifier la syntaxe JSON','Colle un document JSON.'],
 ['DATA','Compter les statuts HTTP','Colle des lignes de journal Apache, Nginx ou JSON. Traitement sur cet appareil.'],
 ['RECHERCHE','Chercher une fiche','Saisis un nom ou un numéro. Les 75 outils externes ne sont pas connectés.'],
 ['TESTS','Contrôler le catalogue','Relit les 75 fiches et contrôle les identifiants.'],
 ['SÉCURITÉ','Calculer une empreinte SHA-256','Choisis un fichier de 32 Mo maximum. Il reste sur cet appareil.'],
 ['MÉMOIRE','Consulter le journal','50 dernières actions locales. Les données saisies sont exclues du journal.']
]
function openPanel(s){
 document.querySelectorAll('dialog[open]').forEach(d=>d.close())
 if(s==='#chat')$(s).show();else $(s).showModal()
}
function choose(i){
 selected=i;paint()
 const [n,a,d]=specs[i]
 $('#name').textContent=n;$('#desc').textContent=d;$('#input').hidden=i>=3;$('#input').value=''
 $('#file').hidden=i!==4;$('#file').value='';$('#run').textContent=a;$('#out').textContent=''
 openPanel('#task')
}
$('#task').onclose=()=>{selected=-1;paint()}
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close())
specs.forEach(([n,a],i)=>{let b=document.createElement('button');b.textContent=n+' · '+a;b.onclick=()=>choose(i);$('#actions').append(b)})
$('#team').onclick=()=>openPanel('#menu');$('#talk').onclick=()=>openPanel('#chat')
function pauseLabel(){$('#pause').textContent=paused?'Animer la salle':'Suspendre les animations'}
pauseLabel();$('#pause').onclick=()=>{paused=!paused;pauseLabel();$('#menu').close()}
$('#reset').onclick=()=>{cam={x:0,y:0,z:1};paint();$('#menu').close()}
$('#run').onclick=async()=>{
 const i=selected,v=$('#input').value.trim(),file=$('#file').files[0]
 let result,ok=false
 active[i]=true;$('#run').disabled=true;$('#out').textContent='Traitement…';paint()
 try{
 if(i<3&&!v)throw Error('Saisis une valeur.')
 if(i===0)result=HQ.code(v)
 if(i===1)result=HQ.data(v)
 if(i===2){if(!data.length)await loadRows();result=HQ.search(data,v).map(([id,n,d])=>id+' · '+n+'\n'+d).join('\n\n')||'Aucune fiche trouvée.'}
 if(i===3){await loadRows();result=HQ.test(data)}
 if(i===4){if(!file||file.size>32*1024*1024)throw Error('Choisis un fichier de 32 Mo maximum.');result=file.name+'\n'+await HQ.hash(await file.arrayBuffer())}
 if(i===5)result=HQ.log(localStorage)
 ok=true
 }catch(e){result='Erreur · '+e.message}
 finally{active[i]=false;$('#run').disabled=false;paint()}
 if(i!==5)try{HQ.log(localStorage,new Date().toLocaleString('fr-FR')+' · '+specs[i][0]+(ok?' · OK':' · Erreur'))}catch{result+='\nJournal indisponible.'}
 if(i===selected)$('#out').textContent=result
}
const pos=e=>[e.offsetX*450/c.clientWidth,e.offsetY*784/c.clientHeight]
let origin,moved
function distance(){let [a,b]=pointer.values();return Math.hypot(a[0]-b[0],a[1]-b[1])}
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);origin=pos(e);pointer.set(e.pointerId,origin);moved=pointer.size>1}
c.onpointermove=e=>{
 const a=pointer.get(e.pointerId);if(!a)return
 const b=pos(e),d=pointer.size===2?distance():0
 pointer.set(e.pointerId,b)
 if(Math.hypot(b[0]-origin[0],b[1]-origin[1])>5)moved=true
 if(d)cam.z=Math.max(1,Math.min(2.5,cam.z*distance()/d))
 const clamp=(n,m)=>Math.max(-m,Math.min(m,n))
 cam.x=clamp(cam.x+(b[0]-a[0])/cam.z,225*(1-1/cam.z))
 cam.y=clamp(cam.y+(b[1]-a[1])/cam.z,334*(1-1/cam.z));paint()
}
c.onpointercancel=e=>pointer.delete(e.pointerId)
c.onpointerup=e=>{
 pointer.delete(e.pointerId);if(moved)return
 const x=(origin[0]-225)/cam.z+225-cam.x,y=(origin[1]-450)/cam.z+450-cam.y
 if(y<288){openPanel('#chat');return}
 choose((y<411?0:y<555?2:4)+(x>225?1:0))
}
function add(text,user=false){
 const el=document.createElement('article'),label=document.createElement('small')
 label.textContent=user?'TOI':'◬ FAST TRINITY'
 if(user)el.className='user'
 el.append(label,text);$('main').append(el)
 if(!$('dialog[open]'))$('#chat').show();$('main').scrollTop=$('main').scrollHeight
 if(!user&&spoken){
 speechSynthesis.cancel()
 const u=new SpeechSynthesisUtterance(text);u.lang='fr-FR'
 u.onstart=()=>{speaking=true;bot(2,'Lecture',true)}
 u.onend=u.onerror=()=>{speaking=false;bot(2,'En veille')}
 speechSynthesis.speak(u)
 }
}
let data=[],historyChat=[]
function filter(){
 const rows=$('#rows');rows.replaceChildren()
 for(const [id,name,note] of data){
 if(!(id+' '+name).toLowerCase().includes($('#search').value.toLowerCase()))continue
 const item=document.createElement('details'),s=document.createElement('summary')
 s.textContent=id+' · '+name;item.append(s,note);rows.append(item)
 }
 $('#count').textContent=rows.children.length
}
async function loadRows(){
 const r=await fetch('/catalog.json')
 const rows=await r.json()
 HQ.test(rows);data=rows;filter();$('#catalog').textContent='75 fiches'
}
$('#catalog').onclick=()=>openPanel('#list');$('#closeList').onclick=()=>$('#list').close();$('#search').oninput=filter
$('#pair').onclick=()=>openPanel('#link');$('#closeLink').onclick=()=>$('#link').close()
if(/^#[a-f0-9]{48}$/.test(location.hash)){sessionStorage.keyFT=location.hash.slice(1);history.replaceState(null,'','/')}
async function api(path,body){
 if(!sessionStorage.keyFT)throw Error('Associe ton Mac avec le bouton Liaison pour discuter avec Qwen.')
 const r=await fetch(path,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+sessionStorage.keyFT,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(110000)})
 const obj=await r.json()
 if(!r.ok)throw Error(obj.error||'Erreur du serveur')
 return obj
}
async function checkModel(){
 try{const r=await api('/status');bot(1,'Disponible');$('#info').textContent=r.model;$('#pair').textContent='● CONNECTÉ';return true}
 catch(e){bot(1,'Hors ligne');$('#info').textContent=e.message;$('#pair').textContent='◌ LIAISON';return false}
}
$('#save').onclick=async()=>{sessionStorage.keyFT=$('#code').value.trim().replace(/^#/,'');$('#code').value='';if(await checkModel())$('#link').close()}
$('#forget').onclick=()=>{sessionStorage.removeItem('keyFT');location.reload()}
$('form').onsubmit=async e=>{
 e.preventDefault();const box=$('#msg'),txt=box.value.trim()
 if(!txt||thinking)return
 openPanel('#chat');box.value='';add(txt,true);thinking=true;bot(1,'Réflexion',true);$('form button:last-child').disabled=true
 const message={role:'user',content:txt}
 try{
 const {answer}=await api('/chat',[...historyChat.slice(-8),message])
 historyChat.push(message,{role:'assistant',content:answer.slice(0,4000)});add(answer)
 }catch(e){add(e.message)}
 finally{thinking=false;$('form button:last-child').disabled=false;await checkModel()}
}
$('#voice').onclick=()=>{if(!window.speechSynthesis)return add('Synthèse vocale indisponible.')
 spoken=!spoken;$('#voice').textContent=spoken?'Voix activée':'Voix désactivée'
 if(!spoken){speechSynthesis.cancel();speaking=false;bot(2,'En veille')}else add('Voix activée.')}
const Rec=window.SpeechRecognition||window.webkitSpeechRecognition
let rec
$('#mic').onclick=()=>{
 if(!Rec){add('Utilise le micro du clavier iPhone pour dicter ton message.');$('#msg').focus();return}
 if(listen)return rec.stop()
 try{rec=new Rec();rec.lang='fr-FR';rec.onstart=()=>{listen=true;bot(2,'Écoute',true)}
 rec.onresult=e=>{$('#msg').value=e.results[0][0].transcript.slice(0,3000)}
 rec.onend=()=>{listen=false;bot(2,'En veille')}
 rec.onerror=()=>add('Dictée indisponible. Essaie le micro du clavier iPhone.');rec.start()}catch{add('Micro indisponible.')}
}
loadRows().catch(()=>$('#catalog').textContent='Erreur fiches');checkModel()
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>add('Cache indisponible.'))
