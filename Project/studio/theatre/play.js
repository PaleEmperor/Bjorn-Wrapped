const $=s=>document.querySelector(s),music=$('#music'),sound=$('#sound'),less=matchMedia('(prefers-reduced-motion: reduce)').matches
const fx={turn:new Audio('paper.wav'),chime:new Audio('spark.wav'),bop:new Audio('bop.wav')}
music.volume=.47
fx.turn.volume=.3;fx.chime.volume=.48;fx.bop.volume=.38
let enabled=true,index=0,timer,cue,frame
const play=a=>{if(enabled&&!document.hidden)a.play().catch(()=>{})}
sound.onclick=()=>{
 enabled=!enabled;sound.textContent='♫ '+(enabled?ui().on:ui().off)
 if(enabled)play(music)
 else [music,...Object.values(fx)].forEach(a=>a.pause())
}
const defs='<defs><linearGradient id="peach" x2="0%" y2="100%"><stop stop-color="#df8067"/><stop offset=".54" stop-color="#ffe6aa"/></linearGradient><linearGradient id="cold" x2="0%" y2="100%"><stop stop-color="#254461"/><stop offset=".59" stop-color="#c1dfd7"/></linearGradient></defs>'
MOBILE_CODE
function languageButtons(){
 return '<div class="languages" role="group" aria-label="'+ui().choose+'">'+locales.map(code=>
  '<button type="button" lang="'+code+'" data-lang="'+code+'" aria-pressed="'+(code===lang)+'">'+languages[code]+'</button>'
 ).join('')+'</div><button class=start>'+ui().start+'　→</button>'
}
function show(){
 cancelAnimationFrame(frame);clearTimeout(cue)
 const n=order[index],[date,title,words]=copyAt(index),end=index===order.length-1
 const wordsUI=ui()
 if(root)root.lang=lang
 document.title='Björn 2026 · '+wordsUI.title
 sound.textContent='♫ '+(enabled?wordsUI.on:wordsUI.off)
 fullButton.textContent=document.fullscreenElement?wordsUI.exit:wordsUI.full
 $('#back').textContent='← '+wordsUI.back
 $('#book').className=n===0?'cover':end?'finish':'s'+n+([30,6,65,44,25,55,68,61,72].includes(n)?' flip':'')+([6,25,35,44,61,71,74].includes(n)?' dark':'')
 $('main').innerHTML='<div class="stage s'+n+'"><svg viewBox="0 0 1000 600" role="img" aria-label="'+date+'">'+defs+(scenes[n]?scenes[n]():scene(n))+decorate(n)+'</svg><canvas></canvas></div><article><small>'+date+'</small><h1>'+title+'</h1><p></p>'+(!n?languageButtons():'')+'</article>'
 $('p').textContent=words
 $('#bar').style.width=index/(order.length-1)*100+'%'
 $('.count').textContent=String(index).padStart(2,'0')+' / '+(order.length-1)
 $('#next').textContent=end?wordsUI.end:wordsUI.next+'　→'
 $('#next').disabled=end
 $('footer').inert=!n
 if(!less&&n===11)$("h1").textContent="0 cm"
 if(!less)atmosphere(n)
 const delay={64:1880,67:1810,69:620,73:730,35:640,44:1250,6:930,7:420,9:650,11:1150,16:1260,38:520,31:1050,34:1840,24:930,26:1100}[n]
 if(delay)cue=setTimeout(()=>play([35,6,44,38,31,24].includes(n)?fx.chime:fx.bop),delay)
 fit();scrollTo(0,0)
}
function step(d){
 const next=index+d
 if(next<0||next>=order.length)return
 if(index===0)play(music)
 stayAwake()
 const flip=[2,32,6,65,11,24,25,55,68,17,71,38].includes(order[Math.max(index,next)])
 index=next;clearTimeout(timer);clearTimeout(cue)
 if(flip)play(fx.turn)
 $('#turn').innerHTML=flip&&!less?'<b></b>':''
 if(flip&&!less)timer=setTimeout(show,433)
 else show()
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-lang]')
 if(button){
  lang=button.dataset.lang
  show()
  document.querySelector('[data-lang="'+lang+'"]')?.focus({preventScroll:true})
  return
 }
 if(e.target.closest('#sound,#screen,.languages'))return
 step(e.target.closest('#back')?-1:1)
})
document.addEventListener('keydown',e=>{
 if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='ArrowRight')step(1)
 if(e.key==='ArrowLeft')step(-1)
 if((e.key===' '||e.key==='Enter')&&e.target.tagName!=='BUTTON'){e.preventDefault();step(1)}
})
function atmosphere(n){
 const c=$('canvas'),ctx=c.getContext('2d'),start=performance.now()
 const resolution=Math.min(1.5,(c.clientWidth||750)*(globalThis.devicePixelRatio||1)/1000)
 c.width=Math.round(1000*resolution);c.height=Math.round(600*resolution);ctx.scale(resolution,resolution)
 const dots=Array.from({length:115},()=>[Math.random(),Math.random(),Math.random()])
 let prev=-100
 function loop(now){
  if(!c.isConnected)return
  if(now-prev<31){frame=requestAnimationFrame(loop);return}
  prev=now
  const t=(now-start)/1000
  ctx.clearRect(0,0,1000,600)
  dots.forEach(([a,b,z],i)=>{
   if(n===25||n===48||n===71){
    if(i>51)return
    ctx.fillStyle='rgba(167,240,217,'+(.35+.35*Math.sin(2*t+i))+')'
    ctx.fillRect(a*1000,b*305,1.4+z*2,1.4+z*2)
    return
   }
   const x=(a*1000+Math.sin(t+b*7)*23+1000)%1000
   let y=(b*600+t*(z*60+17))%600
   if(n===4||n===5){
    y=(b*600+t*480)%600;ctx.strokeStyle='#e2f5ff77';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-6,y+14*z);ctx.stroke();return
   }
   if(n===12){
    const u=((t%4.7)-1.9-b*.6)/1.9
    if(u<0||u>1)return
    ctx.fillStyle='#edfffed9';ctx.beginPath();ctx.arc(582+(a-.5)*1400*u,491-1420*z*u+1250*u*u,1+z*6,0,7);ctx.fill();return
   }
   const petal=[6,7].includes(n),snow=[2,30,47,38,62,68,73,74].includes(n)
   if(!snow&&i>(n===7?85:24))return
   if(petal){ctx.fillStyle=['#ffd596','#ffae8b','#fff5d6'][i%3]}
   else ctx.fillStyle=snow?'#fff9e6d9':'#ffe6c052'
   ctx.beginPath();ctx.ellipse(x,y,1+z*(petal?3:1.6),1+z*(petal?7:1.6),t+i,0,7);ctx.fill()
  })
  if(n===56){
   const [cx,cy]=[303,150]
   for(let j=0;j<4;j++){
    ctx.beginPath()
    for(let k=0;k<64;k++){
     const f=k/64
     ctx.lineTo(cx+(j%2)*396+Math.sin(f*7-t*1.6+j)*f*16,cy+Math.floor(j/2)*300-f*132)
    }
    ctx.lineWidth=3
    ctx.strokeStyle='rgba(255,244,218,'+(.19+.11*Math.sin(t*2+j))+')'
    ctx.stroke()
   }
  }
  if(n===11&&$('h1').textContent!=='83 cm')$('h1').textContent=Math.floor(83*Math.min(1,t/1.26))+' cm'
  frame=requestAnimationFrame(loop)
 }
 frame=requestAnimationFrame(loop)
}
show()
