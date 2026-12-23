const $=s=>document.querySelector(s),c=$('canvas'),g=c.getContext('2d'),bots=document.querySelectorAll('section div')
let speaking=false,thinking=false,listen=false,spoken=false
function draw(t){
 const w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio,2)
 if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
 g.setTransform(d,0,0,d,w*d/2,h*d/2);g.clearRect(-w/2,-h/2,w,h)
 g.scale(h/300,h/300)
 const a=Math.sin(t*.00065)*.22
 for(let i=0;i<180;i++){
 let k=i*Math.PI/90,r=i%5?144:139
 g.strokeStyle=i%15?'#247091':'#79fcff';g.beginPath();g.moveTo(r*Math.cos(k),r*Math.sin(k));g.lineTo(146*Math.cos(k),146*Math.sin(k));g.stroke()
 }
 for(let i=0;i<6;i++){g.beginPath();g.strokeStyle=['#347693','#9270ff','#63ffff'][i%3];let k=t*(thinking?.002:.00023)*(i%2?1:-1)+i*2;g.arc(0,0,126+i*2,k,k+.64);g.stroke()}
 for(let y=-111;y<113;y+=2.6){
 let v=y/113,r=82*Math.sqrt(1-v*v)*(1-.32*Math.max(v,0))
 for(let j=-42;j<=42;j++){
 let u=j*.037,x=r*Math.sin(u),z=r*Math.cos(u)
 const bump=(X,Y,A,B)=>Math.exp(-(((Math.abs(x)-X)/A)**2+((y-Y)/B)**2))
 z+=26*bump(0,19,10,14)+15*bump(0,0,9,38)+9*bump(34,-26,25,9)-14*bump(34,-10,21,10)+11*bump(0,54,28,12)+9*bump(42,19,22,17)
 let eye=bump(32,-10-Math.abs(x)*.15,16,3),lip=bump(0,54-x*x*.008,19,speaking?4+3*Math.sin(t*.025):1.6)
 let X=x*Math.cos(a)+z*Math.sin(a),Y=y+z*.035
 g.fillStyle=eye>.22||lip>.3?'#edffff':'hsla('+(181+Math.abs(j)*1.6)+',100%,'+(42+z*.31)+'%,'+(.45+z*.006)+')'
 let s=eye>.22?3.5:1.45;g.fillRect(X,Y,s,s)
 }}
 for(let side of [-1,1])for(let i=0;i<16;i++){let b=(speaking||listen?32:6)*(1+Math.sin(t*.01+i*.8));g.fillStyle='#57ebff99';g.fillRect(side*(153+i*4),-b/2,2,b+1)}
}
let last=-100
function frame(t){if(t-last>48){draw(t);last=t}if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(frame)}frame(0)
function bot(i,status,active=false){
 bots[i].classList.toggle('live',active);bots[i].querySelector('small').textContent=status
 $('#state').textContent='TRINITY • '+(listen?'ÉCOUTE':speaking?'PAROLE':thinking?'RÉFLEXION':'VEILLE')
}
function add(text,user=false){
 const el=document.createElement('article'),label=document.createElement('small')
 label.textContent=user?'TOI':'◬ FAST TRINITY'
 if(user)el.className='user'
 el.append(label,text);$('main').append(el)
 if($('main').children.length>1)window.scrollTo(0,document.body.scrollHeight)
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
async function audit(report){
 $('#audit').disabled=true;bot(0,'Vérification',true)
 try{
 const r=await fetch('/catalog.json'),arr=await r.json()
 if(arr.length!==75||new Set(arr.map(x=>x[0])).size!==75||arr.some(([id,name,note])=>!Number.isInteger(id)||id<1||id>75||!name.trim()||typeof note!=='string'))throw Error()
 data=arr;filter();bot(0,'75 fiches');$('#catalog').textContent='Catalogue · 75 ↗'
 if(report)add('75 fiches vérifiées. Identifiants de 1 à 75, sans doublon. Ce contrôle porte uniquement sur l’inventaire.')
 }catch{bot(0,'Erreur');add('Inventaire absent ou invalide.')}
 finally{$('#audit').disabled=false}
}
$('#audit').onclick=()=>audit(true);$('#catalog').onclick=()=>$('#list').showModal();$('#closeList').onclick=()=>$('#list').close();$('#search').oninput=filter
$('#pair').onclick=()=>$('#link').showModal();$('#closeLink').onclick=()=>$('#link').close()
if(/^#[a-f0-9]{48}$/.test(location.hash)){sessionStorage.keyFT=location.hash.slice(1);history.replaceState(null,'','/')}
async function api(path,body){
 if(!sessionStorage.keyFT)throw Error('Associe ton Mac avec le bouton Liaison pour discuter avec Qwen.')
 const r=await fetch(path,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+sessionStorage.keyFT,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(110000)})
 const obj=await r.json()
 if(!r.ok)throw Error(obj.error||'Erreur du serveur')
 return obj
}
async function status(){
 try{const r=await api('/status');bot(1,'Disponible');$('#info').textContent=r.model;$('#pair').textContent='● CONNECTÉ';return true}
 catch(e){bot(1,'Hors ligne');$('#info').textContent=e.message;$('#pair').textContent='◌ LIAISON';return false}
}
$('#save').onclick=async()=>{sessionStorage.keyFT=$('#code').value.trim().replace(/^#/,'');$('#code').value='';if(await status())$('#link').close()}
$('#forget').onclick=()=>{sessionStorage.removeItem('keyFT');location.reload()}
$('form').onsubmit=async e=>{
 e.preventDefault();const box=$('#msg'),txt=box.value.trim()
 if(!txt||thinking)return
 box.value='';add(txt,true);thinking=true;bot(1,'Réflexion',true);$('form button:last-child').disabled=true
 const message={role:'user',content:txt}
 try{
 const {answer}=await api('/chat',[...historyChat.slice(-8),message])
 historyChat.push(message,{role:'assistant',content:answer.slice(0,4000)});add(answer)
 }catch(e){add(e.message)}
 finally{thinking=false;$('form button:last-child').disabled=false;await status()}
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
add('Ouvre le catalogue ou connecte ton Mac pour discuter avec Qwen.')
audit(false);status()
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>add('Cache hors ligne indisponible.'))
