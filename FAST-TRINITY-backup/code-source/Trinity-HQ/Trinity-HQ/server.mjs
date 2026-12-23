import http from 'node:http'
import {readFile} from 'node:fs/promises'
import {randomBytes} from 'node:crypto'
const key=randomBytes(24).toString('hex'), base='http://127.0.0.1:3875'
const files={'/scene.js':'text/javascript','/hq.jpg':'image/jpeg','/tools.js':'text/javascript','/':'text/html','/app.js':'text/javascript','/catalog.json':'application/json','/icon.png':'image/png','/manifest.webmanifest':'application/manifest+json','/sw.js':'text/javascript'}
async function ollama(path,data){
 const r=await fetch('http://127.0.0.1:11434/api/'+path,{method:data?'POST':'GET',body:data&&JSON.stringify(data),headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(data?105000:3000)})
 if(!r.ok)throw Error()
 return r.json()
}
let busy=false
http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store')
 res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'")
 const send=(status,value)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(value))}
 const path=req.url
 try{
 if(Object.hasOwn(files,path)&&req.method==='GET'){
 const bytes=await readFile(new URL('public'+(path==='/'?'/index.html':path),import.meta.url))
 res.writeHead(200,{'Content-Type':files[path]+'; charset=utf-8'});return res.end(bytes)
 }
 if(!['/status','/chat'].includes(path))return send(404,{})
 if(req.headers.authorization!=='Bearer '+key)return send(401,{error:'Ouvre le lien privé affiché par le Mac.'})
 const model=(await ollama('tags')).models.map(m=>m.name).find(n=>/^qwen/i.test(n)&&!n.includes('embed')&&!n.includes(':cloud')&&(!process.env.MODEL||n===process.env.MODEL))
 if(!model)return send(503,{error:'Qwen local introuvable. Vérifie ollama list sur le Mac.'})
 if(path==='/status')return send(200,{model})
 if(req.method!=='POST')return send(405,{})
 if(busy)return send(429,{error:'Qwen est occupé.'})
 let body=''
 for await(const b of req){body+=b.toString('latin1');if(body.length>48000)return send(413,{error:'Message trop long.'})}
 let messages
 try{messages=JSON.parse(Buffer.from(body,'latin1').toString())}catch{}
 if(!Array.isArray(messages)||!messages.length||messages.length>10||messages.some(m=>!['user','assistant'].includes(m?.role)||typeof m.content!=='string'||m.content.length>4000))return send(400,{error:'Conversation invalide.'})
 if(busy)return send(429,{error:'Qwen est occupé.'})
 busy=true
 try{
 const result=await ollama('chat',{model,stream:false,options:{num_predict:600,num_ctx:4096},messages:[{role:'system',content:'Tu es Fast Trinity. Réponds en français. Aide à apprendre la cybersécurité défensive. Tu ne peux effectuer aucune action sur la machine. Ne prétends jamais avoir lancé un outil.'},...messages.map(({role,content})=>({role,content}))]})
 if(!result.message?.content)throw Error()
 send(200,{answer:result.message.content})
 }finally{busy=false}
 }catch{send(503,{error:'Ollama indisponible ou délai dépassé. Vérifie le Mac.'})}
}).listen(3875,'127.0.0.1',()=>console.log('Lien privé Mac (ne pas partager) '+base+'/#'+key+'\nSur iPhone, ajoute le même # et la clé après le / du lien HTTPS privé.'))
