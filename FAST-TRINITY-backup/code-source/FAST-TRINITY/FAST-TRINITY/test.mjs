import {spawn} from 'node:child_process'
import {once} from 'node:events'
import assert from 'node:assert/strict'
const child=spawn(process.execPath,['server.mjs'],{stdio:['ignore','pipe','inherit']})
try{
const [line]=await Promise.race([once(child.stdout,'data'),once(child,'exit')])
const token=String(line).match(/#([a-f0-9]{48})/)[1]
const get=(p,opt)=>fetch('http://127.0.0.1:3875'+p,opt)
for(const p of ['/','/app.js','/manifest.webmanifest','/icon.png','/sw.js'])assert.equal((await get(p)).status,200)
const rows=await(await get('/catalog.json')).json()
assert.deepEqual(rows.map(x=>x[0]),Array.from({length:75},(_,i)=>i+1))
assert(rows.every(x=>x[1]&&typeof x[2]==='string'))
for(const p of ['/status','/chat'])assert.equal((await get(p)).status,401)
assert.equal((await get('/server.mjs')).status,404)
const r=await get('/status',{headers:{authorization:'Bearer '+token}})
assert([200,503].includes(r.status))
console.log('OK • fichiers, inventaire 75, accès privé, statut du modèle',r.status,await r.json())
}finally{child.kill()}
