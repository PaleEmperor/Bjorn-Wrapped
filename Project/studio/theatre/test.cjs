const assert=require('node:assert')
const html=require('node:fs').readFileSync('../START HERE.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
const handlers={},nodes={},timers=new Map()
const context=new Proxy({},{get:()=>()=>{}})
class Audio {play(){return Promise.resolve()}pause(){}}
const make=()=>Object.assign(new Audio(),{style:{},focus(){},getContext:()=>context,isConnected:true})
const document={querySelector:q=>nodes[q]??=make(),addEventListener:(k,fn)=>handlers[k]=fn}
const scrollTo=()=>{},matchMedia=()=>({matches:false})
let animate
const requestAnimationFrame=f=>animate=f,cancelAnimationFrame=()=>{},setTimeout=(f,t)=>{timers.set(f,t);return f},clearTimeout=id=>timers.delete(id)
function settle(){for(const f of timers.keys()){timers.delete(f);f()}animate(performance.now()+2300)}
eval(script+`
const click=id=>handlers.click({target:{closest:s=>s===id}})
assert.equal(order.length,22)
assert.equal(new Set(order).size,22)
assert.ok(!html.toLowerCase().includes("parking"))
for(const f of ['fibre.png','music.mp3','paper.wav','spark.wav','bop.wav'])assert.ok(html.includes(require('fs').readFileSync(f).toString('base64')))
for(const code of ['de','fi','en']){
 assert.equal(index,0)
 handlers.click({target:{closest:s=>s==='[data-lang]'?{dataset:{lang:code}}:null}})
 assert.equal(lang,code)
 for(const [id,name,other] of [[72,'Essi','Eetu'],[73,'Eetu','Essi']]){
  const note=copyAt(order.indexOf(id))
  assert.equal(note[1],name)
  assert.ok(!note.join(' ').includes(other))
 }
 assert.equal(copyAt(order.indexOf(74))[1],"Kenkku")
 for(const name of ["Topi","Reetta"])assert.ok(copyAt(order.indexOf(61))[1].includes(name))
 const narration=order.map((_,i)=>copyAt(i).join(' ')).join(' ')
 for(const name of ['Fabi','Essi','Sini','Eetu','Lauri','Topi','Reetta','Kenkku','D&D','Xen','Manuel'])assert.ok(narration.includes(name),name)
 assert.equal($('p').textContent,copyAt(0)[2])
 assert.ok($('main').innerHTML.includes(ui().start))
 for(const marker of [".v.","q-q",":3"])assert.ok(!pages.flat(2).filter(x=>typeof x==="string").join(" ").includes(marker))
for(let i=1;i<order.length;i++){
 click('#next');settle()
 assert.equal(index,i)
 assert.ok($('main').innerHTML.includes('<svg'))
 assert.ok(!/undefined|NaN/.test($('main').innerHTML))
 assert.equal($('p').textContent,copyAt(i)[2])
 assert.ok(copyAt(i).every(Boolean))
 if(order[i]===30)assert.ok($('main').innerHTML.includes(ui().phone))
 if(order[i]===64)assert.ok($('main').innerHTML.includes(ui().islands))
 if(order[i]===11)assert.equal($('h1').textContent,'83 cm')
}
click('#next');assert.equal(index,order.length-1)
for(let i=order.length-2;i>=0;i--){click('#back');settle();assert.equal(index,i)}
}
click('#next');click('#next');click('#back');settle();assert.equal(index,1)
handlers.keydown({key:'ArrowRight'});settle();assert.equal(index,2)
assert.ok(enabled);sound.onclick();assert.ok(!enabled);sound.onclick();assert.ok(enabled)
console.log('All 22 scenes in three languages, cues and navigation logic passed')
`)
