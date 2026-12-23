import {spawn} from 'node:child_process'
import {once} from 'node:events'
import assert from 'node:assert/strict'
const child=spawn(process.execPath,['server.mjs'],{stdio:['ignore','pipe','inherit']})
try{
const [line]=await Promise.race([once(child.stdout,'data'),once(child,'exit')])
const token=String(line).match(/#([a-f0-9]{48})/)[1]
const get=(p,opt)=>fetch('http://127.0.0.1:3875'+p,opt)
for(const p of ['/','/app.js','/hq.jpg','/tools.js','/scene.js','/manifest.webmanifest','/icon.png','/sw.js'])assert.equal((await get(p)).status,200)
const rows=await(await get('/catalog.json')).json()
assert.deepEqual(rows.map(x=>x[0]),Array.from({length:75},(_,i)=>i+1))
assert(rows.every(x=>x[1]&&typeof x[2]==='string'))
for(const p of ['/status','/chat'])assert.equal((await get(p)).status,401)
assert.equal((await get('/server.mjs')).status,404)
const r=await get('/status',{headers:{authorization:'Bearer '+token}})
assert([200,503].includes(r.status))
console.log('OK • fichiers, inventaire 75, accès privé, statut du modèle',r.status,await r.json())
}finally{child.kill()}
import HQ from './public/tools.js'
import {readFileSync} from 'node:fs'
const catalog=JSON.parse(readFileSync(new URL('./public/catalog.json',import.meta.url)))
assert.match(HQ.code('{}'),/valide/)
assert.throws(()=>HQ.code('{'))
assert.match(HQ.data('"GET / HTTP/1.1" 403 4\n{"status":403}'),/403 × 2/)
assert.throws(()=>HQ.data('xxx'))
assert.equal(HQ.search(catalog,'cairn')[0][0],2)
for(let id=1;id<=75;id++)assert(HQ.search(catalog,String(id)).some(r=>r[0]===id))
assert.match(HQ.test(catalog),/75/)
assert.throws(()=>HQ.test([catalog[1],...catalog.slice(1)]))
assert.equal(await HQ.hash(new TextEncoder().encode('abc')),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')
let mem={getItem(){return this.value},setItem(k,v){this.value=v}}
for(let i=0;i<60;i++)HQ.log(mem,'op'+i)
assert.equal(HQ.log(mem).split('\n').length,50)
console.log('OK • six fonctions locales et recherche par identifiant sur 75 fiches')
