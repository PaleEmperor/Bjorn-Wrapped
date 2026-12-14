const ink='#152636', pearl='#ffefce',coal='#2c2025',gold='#fdc15f',red='#c64230',sky='#81bac3',peach='#ffc79a'
const tag=(name,a,b='')=>'<'+name+' '+a+'>'+b+'</'+name+'>'
const g=(content,tf='',cl='')=>tag('g','transform="'+tf+'" class="'+cl+'"',content)
const at=(x,y,b,scale=1,r=0,cl='')=>g(b,'translate('+x+' '+y+') rotate('+r+') scale('+scale+')',cl)
const anim=(c,b)=>g(b,'',c)
const p=(fill,d)=>tag('path','fill="'+fill+'" d="'+d+'"')
const line=(color,w,d)=>tag('path','stroke="'+color+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" d="'+d+'"')
const rect=(c,x,y,w,h,r=0)=>tag('rect','x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"')
const oval=(c,x,y,r,s=r)=>tag('ellipse','fill="'+c+'" cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'"')
const label=(s,x,y,size,c=ink)=>tag('text','font-size="'+size+'" fill="'+c+'" text-anchor="middle" x="'+x+'" y="'+y+'" font-family="DejaVu Sans,sans-serif" font-weight="bold"',s)
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const shade=(b)=>anim('shadow',b)
const heart=(c=red)=>p(c,'M0 25 L-22 2 L-22 -10 L-14 -18 L-6 -17 L0 -10 L7 -18 L18 -16 L23 -7 L21 3Z')+p('#ffffff36','M0 25L0 -10L7 -18L18 -16L23 -7L21 3Z')
const gleam=()=>p(pearl,'M0 -20L4 -4L13 0L4 4L0 20L-4 4L-13 0L-4 -4Z')
function head(s,expression,hat){
 const skin=s?'#ffcdab':'#eca173',shadow=s?'#dd876d':'#bb654c'
 const e=expression
 let b=''
 if(!s)b+=at(-89,-64,shade(p('#33232a','M-31 -5L-18 -35L11 -40L35 -23L35 11L13 31L-17 26Z')+p('#543233','M-27 -12L-14 -30L9 -35L27 -23L-2 -26Z')+p('#1c1c25','M-28 4L22 -7L36 -19L34 16L9 32L-14 26Z')))
 b+=p(s?'#c88043':'#38212a','M-61 47L-85 -12L-72 -72L-19 -100L38 -88L66 -58L52 7Z')
 b+=p(skin,'M-49 -62L5 -85L53 -66L65 -41L64 -7L83 11L65 14L61 43L36 65L-4 63L-49 28Z')
 b+=p(shadow,'M-48 -57L-11 -64L-18 17L4 61L-33 47L-58 17Z')
 b+=p(s?'#eea38a':'#d57c56','M59 -11L83 11L57 16Z')
 b+=p('#fff4d540','M59 -11L64 -7L83 11L75 10Z')
 if(!s)b+=p('#48292a','M-68 -6L-74 -48L-55 -77L-11 -96L27 -89L64 -75L72 -51L42 -59L16 -69L-21 -48L-32 1Z')+p('#241d29','M-67 -6L-52 -47L-9 -75L34 -72L-17 -49L-30 6Z')+p('#754237','M-68 -46L-40 -76L-5 -89L37 -80L-8 -83L-45 -65Z')
 else b+=p('#ffce74','M-68 -9L-61 -65L-7 -94L48 -78L63 -62L64 -42L46 -53L47 -37L28 -55L25 -40L8 -54L-4 -36L-24 -20L-29 1Z')+p('#db914a','M-49 -42L-12 -67L-23 -29L-36 3L-55 -1Z')+p('#ffe3a3','M15 -76L27 -57L24 -41L9 -54L-4 -37Z')
 if(hat||s){
 b+=p(ink,'M-82 15L-105 -23L-92 -78L-63 -105L-8 -115L31 -101L54 -79L-23 -39L-55 22Z')+p('#284351','M-94 -54L-65 -95L-7 -110L26 -99L-24 -90Z')
 b+=shade(p('#142635','M-89 -35L-45 -64L15 -83L59 -84L61 -65L22 -63L-28 -44L-65 -6L-79 9Z')+many(15,i=>line('#34515a',2,'M'+(-80+i*9)+' '+(-30-i*5.9+i*i*.15)+'l6 13')))
 }
 b+=oval(shadow,-41,6,17,20)+oval(skin,-37,4,14,17)
 if(s)b+=oval('#a85e49',-39,15,12)+oval('#192632',-39,15,10)+oval('#f4b886',-39,15,4)
 b+=oval(s?'#ee7965':'#db7355',18,12,16,9)
 if(!s)b+=shade(p('#40252a','M-28 -6L-13 15L21 33L49 37L62 32L72 57L50 83L7 78L-23 56L-37 26Z')+p('#291f27','M-33 16L4 56L50 78L24 83L-12 69L-34 40Z')+p('#5b3330','M20 33L51 41L45 66Z')+p('#291d25','M27 27L48 16L69 19L73 29L56 25Z'))
 b+=p(ink,e==='smirk'?'M9 -33L23 -44L46 -40L47 -35L24 -37Z':s?'M10 -22L27 -30L44 -26L42 -23L26 -25Z':'M6 -23L26 -33L47 -30L44 -22L24 -24Z')
 b+=e==='closed'||e==='laugh'?line(ink,3.8,'M15 -9 Q28 2 43 -11')+(s?line(ink,2.4,'M18 -6L10 -9M22 -4L15 -4'):''):at(33,-8,anim('blink',oval(ink,0,0,4.7,7)+oval(pearl,1,-2,1.4)))
 if(s)b+=line('#835333',3,'M62 12Q58 22 66 22Q72 22 70 14')+line('#fff0bc',1.8,'M61 17Q63 23 68 20')+oval(ink,37,29,3)+oval('#fff7e2',36.5,28,1.3)
 b+=e==='laugh'?p('#742d2c','M42 25L62 26L56 39L48 37Z'):e==='wow'?oval('#852f2b',54,31,5,7):line(s?'#9b3b32':'#ed976b',3,s?'M46 24Q52 32 61 27':'M46 29Q54 35 64 29')
 return b
}
function person(x,y,z,s=false,e='open',pose='rest',r=0,hat=false){
 const coat=s?'#c94730':'#234759',lighter=s?'#ed6540':'#386478',dark=s?'#863338':'#122d42',scarf=s?'#e59238':'#122534'
 let a=p(coat,'M-108 255L-91 104L-65 70L-7 54L56 90L79 250Z')+p(lighter,'M-10 73L56 90L78 248L15 245Z')+p(dark,'M-80 95L-44 155L-26 250L-107 253Z')
 a+=p('#9d5644','M-31 16L29 37L25 90L-35 77Z')
 a+=at(0,0,g(anim(e==='laugh'?'laughing':s?'tilt':'nod',shade(head(s,e,hat))),'rotate('+r+')'))
 a+=shade(p(scarf,'M-88 53L3 77L62 61L71 92L19 114L-87 87Z')+p(s?'#ffbd50':'#365366','M-82 54L0 73L60 60L60 73L-4 90Z'))
 if(s)a+=at(-75,80,anim('ribbon',p('#df8c30','M0 0L-75 22L-87 43L-118 50L-102 78L-72 70L-52 45L9 26Z')+p('#ffbf56','M-75 22L-87 43L-118 50L-78 49L-45 21Z')))
 a+=many(3,i=>oval(gold,39,132+i*38,4))
 const angle=({rest:72,hug:4,hold:15,reach:-17,phone:-16,raise:-58})[pose]
 const arm=p(coat,'M-24 8Q-29 -32 8 -34L80 -25L148 -30L152 16L73 26L20 30Z')+p(dark,'M-23 6L68 12L152 3L152 17L68 30L-8 22Z')+rect(s?gold:ink,123,-30,18,51,2)+oval(s?'#ffd3ad':'#eaa075',161,-9,24,17)+oval(s?'#ffd3ad':'#eaa075',158,-22,13,7)+(pose==='phone'?at(162,-27,rect(ink,-10,-40,32,63,5)+oval('#64808c',14,-31,3),1,-16):'')
 a+=at(-60,125,g(anim(pose==='rest'?'idle':'reach',shade(arm)),'rotate('+angle+')'))
 return g(anim(pose==='phone'?'walk':'',a),'translate('+x+' '+y+') scale('+(s?-z:z)+' '+z+')')
}
function duo(x=520,y=277,k=1,distance=165,expression='closed'){
 return at(x,y,person(-distance/2,0,1,false,expression,'hug',14)+person(distance/2,40,.91,true,expression,'hug',-7),k)
}
function tree(x,y,k,c='#123640'){
 return at(x,y,shade(p(c,'M0 -210L46 -114L30 -119L66 -44L43 -54L79 0L-75 0L-43 -60L-63 -51L-28 -126L-43 -119Z')+p('#ffffff17','M0 -210L0 0L-75 0L-43 -60L-63 -51L-28 -126L-43 -119Z')),k)
}
function flower(x,y,k,c=red){
 return at(x,y,anim('rustle',line('#376353',4,'M0 0Q-5 -37 0 -89')+p('#467766','M0 -22Q-42 -26 -37 -55Q-11 -58 0 -22M-2 -40Q4 -72 26 -68Q27 -43 -2 -40')+at(0,-82,anim('petal',many(6,i=>at(0,0,oval(i%2?c:'#f9a678',0,-14,9,15),1,60*i))+oval(gold,0,0,10)))),k)
}
function peaks(){
 return shade(p('#43637a','M-50 355L98 139L151 211L282 89L470 307L593 168L684 259L796 130L874 224L960 152L1060 310V480H-50Z')+p('#eadfc9','M40 225L98 139L151 211L91 184L75 215L71 193ZM182 182L282 89L396 222L314 171L309 191L263 133L259 168L237 155ZM694 247L796 130L874 224L785 175L771 206L752 194Z')+p('#28465e','M98 140L91 184L24 331L-15 306ZM282 89L205 317L118 248L190 180L237 155L259 168L263 133Z'))
}
function ground(c,y,seed=1){
 return shade(p(c,'M-70 '+y+many(40,i=>'L'+(i*30-60)+' '+(y+Math.sin(i*.22+seed)*28+Math.sin(i*18)*3))+'V680H-70Z'))
}
function outside(warm=false){
 return rect(warm?'url(#peach)':'url(#cold)',-60,-50,1180,720)+at(795,129,anim('sun',oval('#ffce70',0,0,78)+p('#ffedac','M-69 -20L64 -37L72 -20Z')))+anim('cloud',p('#fff2d6','M100 89L230 73L287 84L363 86L410 96L290 99L220 94Z M573 144L713 127L864 144L761 147Z'))+peaks()+ground('#265569',291)+rect('#5fa2a8',-50,345,1100,300)+anim('tide',many(29,i=>rect(i%3?'#a9d2c9':'#f9d387',(i*137)%992-30,351+i*7,30+(i*29)%117,3)))+ground('#194556',539)
}
function room(desk=false){
 const wallpaper=rect('#d99567',0,0,1000,600)+many(35,i=>rect('#eaaf78',i*30,0,2,520))
 const window=at(85,62,shade(rect('#6d4032',-12,-12,408,338)+rect('#294764',0,0,384,312)+oval(gold,264,95,48)+tree(92,310,1.14)+tree(172,318,.7)+p('#adcfce','M0 278L114 267L265 290L384 237V312H0Z')+rect(pearl,180,0,13,310)+rect(pearl,0,135,384,11)+rect(pearl,-22,311,428,19)))
 const lamp=at(783,0,line(ink,4,'M0 0V104')+anim('swing',p('#983c33','M-40 98H40L95 185H-95Z')+oval('#ffe69b',0,185,94,15)+oval('#fffbd5',0,190,20,13)))
 const table=at(560,374,shade(rect('#fff8dc',0,0,360,29)+rect(pearl,4,25,24,189)+rect('#cf7666',216,28,137,156)+many(3,i=>rect('#fac1a5',219,33+i*50,132,46)+oval('#a8554a',287,53+i*50,5))+rect('#8d453d',249,-40,42,40)+flower(270,-38,.8)+rect('#2e5660',16,-14,105,14)+rect('#fff4cf',33,-29,113,15)))
 return wallpaper+rect('#90513e',0,516,1000,84)+window+lamp+(desk?table:'')
}
const box=(x,y,k=1)=>at(x,y,shade(rect('#b47442',0,0,155,100)+rect('#d99e5d',0,0,118,100)+rect('#f1c585',49,0,26,34)+p('#f4ba73','M0 0L-25 -37H97L118 0Z')+p('#844931','M119 0L130 -29H170L155 0Z')),k)
function bag(){
 return shade(rect('#202c36',-58,-139,116,75,15)+rect('#685342',-43,-128,86,20)+rect('#252c34',-155,-106,310,191,14)+rect('#334a53',-148,-101,282,181,9)+many(2,i=>rect('#995531',i*208-121,-106,28,191)+rect(gold,i*208-122,-21,31,33,3))+at(35,-7,rect(pearl,-40,-25,80,50)+rect('#2a527b',-16,-25,14,50)+rect('#2a527b',-40,-7,80,14),1,-12))
}
const blossoms=()=>many(18,i=>flower(i*61-28,637-(i%3)*15,1+(i*3%7)*.14,i%3?red:'#fff0df'))
function garden(){return outside(true)+ground('#24726b',392)+many(20,i=>flower(i*53,481,1-(i%3)*.18))}
function fish(){
 return shade(p('#254d48','M-185 0L-251 -62L-240 2L-254 62L-187 26L-107 43L68 42L201 12L249 -15L155 -48L-11 -64L-111 -42Z')+p('#9ea253','M-202 10L-242 -38L-234 24L-179 20L-112 38L58 34L222 -5L146 -35L-16 -46Z')+p('#ffdf9a','M-172 22L83 11L197 -1L73 44L-85 45Z')+p('#c47439','M-116 -40L-127 -96L-42 -62L-14 -53ZM51 9L35 71L100 26Z')+many(11,i=>oval(gold,i*25-138,-13-(i%2)*10,6,3))+oval('#f5c55e',160,-24,14)+oval(ink,164,-23,8))
}
function bird(){
 return shade(oval(pearl,0,0,73,109)+p('#95adbd','M-64 -34Q10 -17 32 91L-49 61Z')+oval('#fffae7',-9,-67,82,63)+many(2,i=>oval('#e6d4bb',-43+62*i,-68,31,27)+oval(gold,-43+62*i,-67,15)+oval(ink,-46+62*i,-67,9))+p(ink,'M-24 -53L1 -53L-11 -28Z'))
}
function food(){
 return rect('#934635',0,0,1000,600)+many(16,i=>rect('#a45839',i*70,0,3,600))+rect('#401f2c',0,438,1000,162)+oval(pearl,504,481,184,39)+oval('#ecc990',504,481,154,26)+p('#fcf5cc','M390 476L457 443L616 460L602 491L412 490Z')+oval(gold,560,461,18)
}
function scene(n){
 switch(n){
 case 2:return outside()+tree(865,600,1.8)+at(480,399,anim('land',bag()),1.66)+at(86,254,anim('fly',p(pearl,'M-80 -13L87 -6L-51 26L-25 5Z')+p('#adbfcd','M-25 5L87 -6L-51 26Z')))
 case 6:return garden()+person(286,301,1.3,false,'open','reach',-8)+person(683,184,1.46,true,'wow','rest',10)+at(430,366,anim('ring',line(gold,9,'M0 28A27 27 0 1 1 1 28')+p(pearl,'M-16 -39L-7 -50L10 -50L17 -39L0 -24Z')+at(14,-46,anim('pulse',gleam()))))+blossoms()
 case 11:return outside(true)+person(476,190,1.51,false,'smirk','hold')+at(493,366,anim('measure',fish()),1.54,-6)+at(500,526,anim('measure',rect('#f8c460',-410,-21,820,44)+many(84,i=>rect(ink,-408+i*9.8,-20,2,i%5?10:21))+label('83 cm',0,15,28)))
 case 17:return room()+anim('carry',person(247,246,1.31,false,'open','hold',10)+person(728,266,1.25,true,'open','hold',9)+at(494,460,shade(rect(pearl,-170,-22,340,38)+rect(pearl,-163,0,36,119)+rect(pearl,125,0,33,119)+oval(peach,-124,-16,28,12)+oval(peach,120,-16,28,12))))
 }
}
