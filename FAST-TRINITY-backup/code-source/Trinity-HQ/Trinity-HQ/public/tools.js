const HQ={
 code(text){
  let obj=JSON.parse(text)
  return 'JSON valide · '+(Array.isArray(obj)?obj.length+' éléments':obj&&typeof obj==='object'?Object.keys(obj).length+' clés':typeof obj)
 },
 data(text){
  const codes={},lines=text.split(/\r?\n/).filter(s=>s.trim())
  for(const l of lines){
   const code=l.match(/"\s+([1-5]\d\d)\s+/)?.[1]||l.match(/"status"\s*:\s*"?(\d{3})/)?.[1]
   if(code)codes[code]=(codes[code]||0)+1
  }
  const total=Object.values(codes).reduce((a,b)=>a+b,0)
  if(!total)throw Error('Aucun statut HTTP reconnu. Utilise des lignes Apache, Nginx ou JSON avec le champ status.')
  return total+' lignes reconnues sur '+lines.length+'\n'+Object.entries(codes).map(([k,v])=>'HTTP '+k+' × '+v).join('\n')
 },
 search(rows,text){
  return rows.filter(([id,name,note])=>String(id)===text||[name,note].join(' ').toLowerCase().includes(text.toLowerCase()))
 },
 test(rows){
  if(!Array.isArray(rows)||rows.length!==75||new Set(rows.map(r=>r[0])).size!==75||rows.some(([n,s,d])=>!Number.isInteger(n)||n<1||n>75||typeof s!=='string'||!s.trim()||typeof d!=='string'))throw Error('Inventaire invalide')
  return '75 fiches lisibles, identifiants 1 à 75 uniques. Aucun logiciel tiers exécuté.'
 },
 async hash(bytes){
  if(!globalThis.crypto?.subtle)throw Error('Calcul indisponible. Utilise HTTPS ou localhost.')
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('')
 },
 log(storage,line){
  const arr=JSON.parse(storage.getItem('hq-log')||'[]')
  if(line){arr.unshift(line);arr.length=Math.min(50,arr.length);storage.setItem('hq-log',JSON.stringify(arr))}
  return arr.join('\n')||'Aucune action enregistrée.'
 }
}
if(typeof module!=='undefined')module.exports=HQ
