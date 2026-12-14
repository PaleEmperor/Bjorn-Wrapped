const assert=require('node:assert')
const html=require('node:fs').readFileSync('../START HERE.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
const handlers={},nodes={},timers=new Map()
const context=new Proxy({},{get:()=>()=>{}})
class Audio {play(){return Promise.resolve()}pause(){}}
const make=()=>Object.assign(new Audio(),{style:{},getContext:()=>context,isConnected:true})
const document={querySelector:q=>nodes[q]??=make(),addEventListener:(k,fn)=>handlers[k]=fn}
const scrollTo=()=>{},matchMedia=()=>({matches:false})
let animate
const requestAnimationFrame=f=>animate=f,cancelAnimationFrame=()=>{},setTimeout=(f,t)=>{timers.set(f,t);return f},clearTimeout=id=>timers.delete(id)
function settle(){for(const f of timers.keys()){timers.delete(f);f()}animate(performance.now()+2300)}
eval(script+`
const click=id=>handlers.click({target:{closest:s=>s===id}})
assert.equal(index,0);assert.ok(story[44][2].includes("catch two"));
for(const marker of [".v.","q-q",":3"])assert.ok(!added.flat().filter(x=>typeof x==="string").join(" ").includes(marker));
assert.ok(!order.some(n=>[4,5,7,9,12,13,17].includes(n)))
assert.equal(order.length,44)
for(let id=62;id<=70;id++){
 assert.ok(order.includes(id))
 assert.ok(scenes[id]().length>500)
}
assert.equal(new Set(order).size,44)
assert.ok(!html.toLowerCase().includes("parking"))
for(const f of ['fibre.png','music.mp3','paper.wav','spark.wav','bop.wav'])assert.ok(html.includes(require('fs').readFileSync(f).toString('base64')))
for(let i=1;i<order.length;i++){
 click('#next');settle()
 assert.equal(index,i)
 assert.ok($('main').innerHTML.includes('<svg'))
 assert.ok(!/undefined|NaN/.test($('main').innerHTML))
 assert.equal($('p').textContent,story[order[i]][2])
 if(order[i]===11)assert.equal($('h1').textContent,'83 cm')
}
click('#next');assert.equal(index,order.length-1)
for(let i=order.length-2;i>=0;i--){click('#back');settle();assert.equal(index,i)}
click('#next');click('#next');click('#back');settle();assert.equal(index,1)
handlers.keydown({key:'ArrowRight'});settle();assert.equal(index,2)
assert.ok(enabled);sound.onclick();assert.ok(!enabled);sound.onclick();assert.ok(enabled)
console.log('All 44 scenes, cues and navigation logic passed')
`)
