function coldStart(){
 const gauge=oval('#0d1d2b',0,0,168)+oval('#2c4556',0,0,153)+oval('#132738',0,0,143)
  +many(25,i=>at(0,0,rect(i>20?red:pearl,-3,-132,6,i%4?12:26),1,-120+i*10))
  +anim('ignition',p('#ff734f','M-8 22L0 -119L8 22Z'))+oval(gold,0,0,13)
 return town()+ground('#15212d',276)+at(262,418,gauge+label('AURIS',0,86,22,pearl))
  +at(730,400,shade(rect(pearl,-154,-82,308,164,18)+rect(pearl,151,-33,20,66,5)+rect(ink,-143,-71,286,142,8)
  +many(5,i=>at(i*53-105,0,anim('charge c'+i,rect(i?mint:gold,-21,-58,42,116,3))))))
}
function invoices(){
 const sheet=rect(pearl,-200,-235,400,470,4)+label('INVOICE',-68,-151,40)+rect(red,88,-192,72,48,4)
  +many(3,i=>at(-153,-78+i*67,rect('#a5b1a6',0,0,124,10)+rect('#5d7b79',166,0,139,10)))+line(ink,4,'M-156 112H150')+label('€',115,183,43)
 return wood()+at(308,299,shade(sheet),1,-8)+at(359,294,shade(sheet+anim('scan',rect('#47cca9',-197,-7,394,14))),1,3)
  +at(756,304,shade(rect(ink,-182,-201,364,402,26)+many(3,i=>at(0,-120+i*119,rect('#294954',-156,-44,312,88,9)+label(['Invoice date','Delivery date','Due date'][i],-21,8,25,pearl)+at(120,1,anim('pulse',label('?',0,9,36,gold)))))))
}
function islands(){
 const coast=p('#8ba98a','M-60 210L114 160L247 231L351 214L415 317L314 390L163 357L88 471L-50 463ZM550 51L686 104L680 198L739 242L659 336L535 318L484 220ZM789 215L860 264L1030 279V623H469L533 443L729 388Z')
 const route='M845 454Q774 390 670 420T496 369Q441 279 325 297T193 259'
 return rect('#34798a',0,0,1000,600)+many(60,i=>line('#81baba',2,'M'+(i*137%1000)+' '+(i*97%600)+'q23 -7 49 0t45 0'))
  +shade(coast)+many(9,i=>at([82,126,185,531,598,652,866,907,959][i],i<3?352:i<6?202:354,p('#456963','M-51 0L0 -82L54 0Z')+p(pearl,'M-24 -43L0 -82L23 -46L3 -55L-5 -39Z')))
  +anim('route',line('#ffdf8a',10,route))+oval(red,845,454,16)+label('Tromsø',832,511,32)
  +at(193,259,anim('stamp',oval(red,0,0,28)+oval(pearl,0,0,12)))+label(ui().islands,182,115,38,pearl)
}
function midnight(){
 const rays=many(25,i=>at(0,0,p('#ffe29d55','M-6 -100L-23 -620L13 -620L6 -100Z'),1,i*14.4))
 return rect('url(#peach)',0,0,1000,600)+at(520,305,anim('lowSun',anim('orbit',rays)+oval('#fff4bc',0,0,89)))+ground('#76505c',345)+rect('#a76864',0,359,1000,260)
  +anim('tide',many(40,i=>rect(i%3?'#ffc981':'#fff0ab',484+Math.sin(i*37)*i*3,367+i*6,65+i*2,3)))
  +many(12,i=>tree(i<6?i*45:538+i*44,565,1.3+(i%4)*.43,ink))+ground(ink,554)
  +at(505,99,shade(rect(ink,-112,-38,224,76,15)+label('00',-52,16,46,pearl)+anim('lights',label('∶',0,15,44,gold))+label('00',52,16,46,pearl)))
}
function picnic(){
 const pizza=oval('#69322a',0,0,132)+oval('#cd7035',0,0,125)+oval('#ffcc6d',0,0,107)+many(8,i=>at(0,0,oval('#ae4330',0,-71,17)+line('#a96b38',3,'M0 0L46 -111'),1,i*45))
 const cup=rect(red,-48,-84,96,90,9)+oval(pearl,0,-84,48,10)+oval('#592c23',0,-84,42,8)+line(red,12,'M43 -70Q109 -58 47 -18')
 return rect('url(#cold)',0,0,1000,600)+oval('#ffedc5',765,74,39)+ground('#21384a',183)+rect('#355c72',0,208,1000,392)+anim('tide',many(32,i=>rect('#91b3ad',i*139%1000,213+i*4,24+i%5*20,3)))+tree(90,350,2)+tree(953,355,1.45)+p('#663637','M77 349H918L1062 605H-60Z')+many(10,i=>rect('#e4aa7455',112*i,352,34,258))+many(5,i=>rect('#e4aa7455',0,356+i*58,1000,14))
  +at(328,469,g(pizza,'scale(1.34 .78)'))+at(743,501,shade(cup))+at(873,448,shade(cup),.84)
  +at(560,398,rect(pearl,-30,-112,60,112,4)+anim('flickerFire',oval('#ffd76733',0,-136,93)+oval(gold,0,-136,13,31)+oval(pearl,0,-128,7,19)))
  +many(3,i=>at(681+47*i,270-i*27,anim('melody',label('♪',0,0,40,pearl)),1,i*9))
}
function offline(){
 const tile=rect('#df644c',-51,-51,102,102,24)+rect(peach,-36,-36,72,72,19)+oval(ink,0,0,24)+oval(pearl,25,-24,5)
 return rect('#84afad',0,0,1000,600)+at(500,299,shade(rect(ink,-171,-268,342,536,42)+rect('#284354',-155,-249,310,498,36)+rect(ink,-47,-240,94,12,6)
  +many(6,i=>at(-82+i%2*164,-146+Math.floor(i/2)*139,i===2?anim('removeApp',tile):rect(['#368981','#bb5442',ink,gold,'#5478a1','#806988'][i],-50,-50,100,100,25)+label(['♫','✉','','☀','⌂','✓'][i],0,18,53,pearl)))+rect(pearl,-58,218,116,7,4)),1,-5)
  +at(740,375,anim('stamp',rect(red,-150,-37,300,74,5)+label('DELETED',0,11,32,pearl)),1,-8)
}
function walk(){
 const trail='M118 527L302 433L258 344L635 128L717 222L563 312L742 420L927 311'
 return rect('#284e63',0,0,1000,600)+many(7,i=>many(5,j=>at(i*189-113+j*58,130*j-31,rect('#527689',-84,-54,168,109,9),1,-27)))
  +anim('route',line(gold,12,trail))+many(3,i=>at([288,628,807][i],[409,124,386][i],anim('bob',p(red,'M0 0Q-97 -118 0 -118Q97 -118 0 0Z')+oval(pearl,0,-73,21))))
  +at(126,337,person(0,0,.81,false,'open','phone',0,true))+ground('#c1dcda',557)
}
function settlement(){
 const mill=rect('#dbb785',-58,-164,116,164)+p('#77343a','M-82 -158L0 -247L82 -158Z')+rect(ink,-16,-62,32,62,7)
  +at(0,-143,anim('windmill',many(4,i=>at(0,0,rect('#5b3632',-6,-137,12,138)+rect(pearl,5,-134,30,100),1,i*90)))+oval(gold,0,0,15))
 return rect('url(#peach)',0,0,1000,600)+peaks()+ground('#769070',303)+many(16,i=>tree(i*70,385,1+i%3*.26))+ground('#b3b76d',409)
  +p('#edcf87','M460 393L535 393L815 620H354Z')+at(487,401,shade(mill))+many(6,i=>at([101,284,732,917,194,814][i],i<4?462:607,anim('settle c'+i,cabin(0,0,1,i%2?'#b45336':'#d18a48')),i<4?.9:1.22))
}
function casting(){
 const tv=rect(ink,-283,-171,566,342,16)+tag('svg','x="-264" y="-151" width="528" height="302" viewBox="0 0 1000 600" overflow="hidden"',world())+oval(mint,243,161,4)
 return room()+rect('#773a2d',0,500,1000,100)+at(682,305,shade(tv))+at(161,382,shade(rect(ink,-101,-91,202,210,18)+many(2,i=>line(ink,10,'M'+(i?75:-75)+' -79v-119'))+many(5,i=>anim('lights',oval(mint,-62+i*31,71,6)))+label('ATLAS',0,9,29,pearl)))
  +at(251,218,many(3,i=>anim('wifi c'+i,line('#fff5b2',11,'M'+(30+i*32)+' -58q40 58 0 116'))))
}
function acrossTheDistance(){
 const lights=many(56,i=>oval(pearl,29+i*143%960,34+i*47%310,1+i%3))
 const mail=shade(rect(pearl,-65,-43,130,86,5)+p('#eab780','M-65 -43L0 19L65 -43Z')+p('#fff5d5','M-65 -43L0 6L65 -43Z')+oval(red,0,9,13)+at(0,9,gleam(),.46))
 return rect('#15253f',0,0,1000,600)+lights+oval('#ffe0a2',842,105,64)
  +ground('#2e5168',333)+ground('#396b70',415)+ground('#c2d5ce',502)
  +many(8,i=>tree(i<4?i*108-36:i*94+256,521,1.3+(i%3)*.52))
  +cabin(184,516,1.17,'#b65545')+cabin(816,516,1.17,'#bb7047')
  +tag('path','d="M192 273 Q500 -12 814 273" fill="none" stroke="#ffcd84" stroke-width="5" stroke-dasharray="9 16"')
  +at(500,132,anim('delivery',mail))
  +many(3,i=>at(425+73*i,386,anim('signalDot c'+i,oval(gold,0,0,13))))
}
function quietCompany(){
 const mug=(x,y,k,c,flip)=>at(x,y,shade(oval('#503038',0,33,136,127)+oval('#f6d7a4',0,24,135,125)
  +rect(c,flip?-159:78,-19,84,53,18)+oval(c,0,0,106)+oval(pearl,0,0,94)+oval('#734032',0,0,88)
  +line('#b57042',9,'M-63 7Q-65 -56 -3 -66')+at(3,3,anim('orbit',line('#f9d09b',7,'M-41 -11Q-26 -45 15 -37Q60 -26 38 14Q13 51 -17 23Q-42 -8 -2 -12Q19 -14 11 4')))),k,flip?24:-19)
 const bun=shade(oval('#934328',0,0,70,62)+oval('#df863f',0,-8,64,59)+line('#a04b27',9,'M-44 23C-91 -47 39 -92 48 -15S-41 41 -25 -5Q-16 -32 10 -16T4 4')+many(19,i=>oval(pearl,Math.sin(i*7)*45,Math.cos(i*2)*38-6,3)))
 return wood()+at(674,298,rect('#365d66',-236,-400,472,800)+many(10,i=>rect('#ffffff30',-226+i*50,-390,7,790)),1,14)
  +mug(253,298,1.32,'#b7422f',true)+mug(750,272,1.24,'#387e84',false)
  +at(516,467,anim('ping',bun),1.04,-13)+at(465,134,anim('ping2',bun),.88,27)
}
function tinyDog(){
 const fur='#bf6638',cream='#ffe4b2',brown='#703938'
 const tail=at(82,-35,anim('wag',p(fur,'M-8 -5Q54 -7 49 -65Q89 -37 59 0Q40 20 0 14Z')+p(cream,'M49 -65Q76 -43 68 -19L47 -29Z')))
 const pup=tail+oval(fur,36,-42,60,46)+p(cream,'M-27 -77Q-47 -40 -18 -8H6L24 -69Z')
  +oval(brown,64,-19,30,18)+many(2,i=>oval(cream,i*52-18,-7,22,10))
  +rect('#287372',-32,-82,70,17,6)+oval(gold,-17,-62,9)
  +at(0,-81,anim('pupTilt',p(fur,'M-53 -38L-29 -75L19 -78L49 -48L45 -8L13 12H-33L-65 -13Z')
   +p(brown,'M15 -72L52 -64L73 -17L46 4L26 -12Z')
   +p(cream,'M-47 -37L-88 -42L-78 -17L-46 -5L-17 -21Z')
   +oval(ink,-83,-41,10,8)+anim('blink',oval(ink,-25,-47,9,10)+oval(pearl,-28,-51,3))
   +line(brown,3,'M-77 -25Q-64 -19 -57 -28')),1,14)
 return outside(true)+tree(92,523,2.52)+tree(921,529,2.8)+ground('#e3f0e5',460)
  +person(318,259,1.67,false,'open','hold',24,true)+ground('#c0dbd9',526)
  +oval('#97bdc0',653,529,144,16)+at(611,529,shade(pup),1.23)
  +at(540,249,anim('thought',anim('pulse',heart(red))),1.45,-8)
}
function walkingTalk(){
 const trail=many(9,i=>{
  const k=.3+i*.118,x=516+64*Math.sin(i*.68)
  return many(2,j=>at(x+(j?87:-87)*k+(i%2?14:-14)*k,271+19*i+2.55*i*i+j*14,
   tag('g','class="footfall" style="animation-delay:'+(.15*i+.08*j)+'s"',rect('#628999',-11,-23,22,32,9)+rect('#628999',-10,13,20,12,4)),k,(i%2?11:-11)+Math.cos(i*.68)*21))
 })
 const bubble=(x,y,c,reverse)=>at(x,y,anim(reverse?'ping2':'ping',shade(rect(c,-91,-51,182,102,45)
  +p(c,reverse?'M40 43L68 76L69 32Z':'M-40 43L-68 76L-69 32Z')
  +many(3,i=>at(37*i-37,0,anim('signalDot c'+i,oval(ink,0,0,10)))))),1,reverse?7:-6)
 return rect('url(#cold)',0,0,1000,600)+oval('#ffdda3',737,85,47)+many(10,i=>tree(i*115,304,.72+i%4*.19,'#38596b'))
  +ground('#dbe9de',267)+many(6,i=>tree(i<3?i*133:477+i*128,588-i%3*89,2.9-i%3*.65,'#143542'))
  +trail+bubble(387,107,pearl,false)+bubble(611,156,gold,true)
}
function farewellTable(){
 const photo=tag('svg','x="-173" y="-116" width="346" height="208" viewBox="0 0 1000 600" overflow="hidden"',laavu())
 return goodbye()+at(248,202,anim('ping',shade(rect(pearl,-186,-129,372,258)+photo)),.96,-6)
}
