// Alternate tabletop, landscape and close-up sets.
function wood(){
 return rect('#934835',0,0,1000,600)+many(8,i=>at(0,i*80,rect(i%2?'#874638':'#a55b3d',0,0,1000,77)+many(5,j=>line('#71312244',2,'M'+((j*193+i*59)%790)+' '+(9+j*14)+'q97 -9 253 2'))))
}
const coffee=(x,y)=>at(x,y,shade(oval('#683631',0,0,115)+oval('#ede1bd',0,-7,112)+rect(red,42,-19,84,38,10)+oval(red,0,-10,86)+oval('#ffbb78',0,-10,76)+oval('#412431',0,-10,70)+line('#94523c',7,'M-49 14Q-58 -35 -16 -58')+anim('pulse',heart('#f5cd9f'))),.87,26)
function gems(){
 const gem=(x,y,k,r)=>at(x,y,shade(p('#5c3c82','M-43 0L-43 -155L-6 -214L43 -169L43 0Z')+p('#996bba','M-43 0L-43 -155L-13 -141L-12 0Z')+p('#c3a0e9','M-43 -155L-6 -214L-13 -141Z')+p('#fce0fb','M-6 -214L43 -169L-13 -141Z')+p('#774693','M-13 -141L14 -155L11 -38L-12 0Z')+at(-11,-150,anim('pulse',gleam()),1.24)),k,r)
 return rect('#201e3c',0,0,1000,600)+many(18,i=>p(i%2?'#42375a':'#38304f','M'+(i*62-75)+' 0l82 '+(95+54*(i%4))+'l44 -278Z'))+at(0,0,anim('crystals',gem(413,559,1.65,-37)+gem(607,550,1.63,31)+gem(472,560,2.1,4)+gem(327,575,.93,-55)+gem(651,577,1.12,47)+gem(584,570,1.18,13)+gem(398,580,.93,-15)))+ground('#191f32',562)+many(20,i=>at(47*i+20,202+i*119%263,anim('pulse',gleam()),.18+i%4*.11))
}
function evening(){
 return rect('#101932',0,0,1000,600)+many(72,i=>oval(pearl,(113*i)%1000,(51*i*i+89)%390,1+i%3*.55))+anim('silk',many(6,i=>p(['#246875','#21877e','#35b697','#66d8ac','#96eac1','#b6efca'][i],'M-100 '+(200+i*15)+' Q135 '+(-26+i*9)+' 370 '+(136+i*13)+'T800 '+(100+i*9)+' T1180 112 L1180 158 Q951 '+(34+i*12)+' 799 '+(126+i*9)+' Q537 '+(295+i*15)+' 370 '+(163+i*13)+' Q129 '+(4+i*9)+' -100 '+(219+i*15)+'Z')))+ground('#23465a',329)+rect('#153745',0,370,1000,230)+anim('tide',many(44,i=>rect(i%3?'#388784':'#6dcfb5',(i*149)%921,384+4*i,28+i%6*20,2.6)))+many(16,i=>tree(i<8?i*41-40:731+(i-8)*47,527,1.75-(i*7%5)*.24,'#091c29'))+ground('#081624',527)
}
function game(){
 const dice=p('#8e2738','M0 -154L135 -78L121 85L0 156L-124 78L-136 -70Z')+p('#e5513a','M0 -154L82 -46L-79 -46ZM-124 78L-79 -46L0 93ZM0 93L82 -46L121 85Z')+p('#ae302e','M-79 -46L82 -46L0 93Z')+line(gold,4,'M0 -154L135 -78L121 85L0 156L-124 78L-136 -70ZM0 -154L82 -46L0 93L-79 -46ZM-136 -70L-79 -46H82L135 -78M-79 -46L-124 78L0 93L121 85L82 -46M0 93V156')+label('20',0,15,51,pearl)
 return wood()+coffee(126,485)+at(283,252,shade(rect('#ffebc1',-176,-176,352,352)+label('VARKESH',0,-112,36)+label('der Turm',0,136,28)+p(ink,'M-65 86H65L41 -27L72 -38V-90H44V-68H14V-90H-14V-68H-44V-90H-72V-38L-41 -27Z')+rect('#ffebc1',-10,32,20,54)),1,-8)+at(691,313,anim('tumble',shade(dice)),1.28,12)
}
function hotpot(){
 const bowl=(x,y,c)=>at(x,y,shade(oval(pearl,0,0,88)+oval('#345e6b',0,0,78)+many(12,i=>at(47*Math.cos(i*2.4),42*Math.sin(i*1.72),rect(i%3?c:'#f1cf94',-17,-14,34,28,8),1,i*35))))
 return wood()+bowl(113,131,'#90b35c')+bowl(864,441,'#e89d82')+bowl(828,106,'#55733f')+bowl(152,496,'#fce5c5')+at(493,302,shade(oval(ink,0,0,241)+oval('#b4b1a1',0,0,225)+oval('#ab3825',0,0,209)+p('#f8c677','M0 -209A209 209 0 0 1 0 209Q140 104 0 0T0 -209')+many(24,i=>at(145*Math.cos(i*1.8),151*Math.sin(i*2.9),anim('bob',oval(['#fff1c1','#7aab58','#e8864c'][i%3],0,0,26,13)),1,i*71))+many(16,i=>at(180*Math.cos(i*1.4),88*Math.sin(i),anim(i%2?'bubble1':'bubble2',oval('#fff1c1',0,0,6))))))+at(103,21,anim('pick',line('#edb766',11,'M0 0L291 226M52 -10L303 206')))+at(932,608,anim('pick',line('#f8d68d',11,'M0 0L-319 -292M-58 0L-334 -280')))
}
function plants(){
 const pot=(x,y,k,c)=>at(x,y,shade(many(6,i=>at(0,-35,anim('rustle',p(i%2?'#28705e':'#559067','M0 0Q-69 -94 0 -163Q64 -65 0 0')+line('#b2bc73',2,'M0 -136L0 0')),.63+i%3*.14,-71+i*28))+p(c,'M-48 -60H48L35 0H-35Z')+rect(pearl,-53,-70,106,17)),k)
 return room()+at(501,517,many(2,i=>rect('#56322a',i*640-318,-429,19,449))+many(2,i=>rect('#683834',-339,-210*i,704,19))+pot(-196,-211,1.2,red)+pot(22,-211,.9,sky)+pot(206,-211,1.13,gold)+pot(-77,0,.98,gold)+pot(160,0,1.06,red))+many(14,i=>at(44+70*i,43+Math.sin(i*.27)*47,anim('lights',oval('#ffcf7e',0,0,12)+oval(pearl,0,-2,7))))
}
function cabin(x,y,k,c){
 return at(x,y,shade(rect(c,-91,-123,182,123)+p('#53283a','M-112 -119L0 -189L111 -119Z')+line('#fff2d6',13,'M-112 -119L0 -189L111 -119')+rect(ink,-18,-66,36,66)+many(2,i=>rect(gold,i*115-75,-78,36,44)+rect('#6f3236',i*115-59,-78,4,44)+rect('#6f3236',i*115-75,-59,36,4))),k)
}
function town(){
 return rect('#355472',0,0,1000,600)+oval('#ffe3a0',774,110,66)+many(6,i=>cabin(i*189,360,.94+(i%3)*.17,i%2?'#a44737':'#d18b50'))+ground('#9cc1cb',334)+tree(488,461,2.1)+many(24,i=>oval(gold,485+Math.sin(i*3)*i*4.8,130+i*12,5))+ground('#f4eed7',518)
}
function decorate(n){
 if(n===7)return many(2,i=>g(at(96,528,anim('applause',rect('#30516b',-35,-9,70,202)+oval(peach,0,-38,33,60)+oval(peach,27,-29,14,30)),1.12,-26)+at(186,524,anim('applause2',rect('#812741',-34,-4,68,181)+oval('#edb18a',0,-45,33,55)),1,12),i?'translate(1000 0) scale(-1 1)':''))
 if(n===8||n===9)return at(109,481,rect('#f9db97',-18,-24,36,67)+anim('lights',oval('#ffed9a',0,-36,9,16)))+at(903,514,rect(pearl,-54,-35,107,65),1,-7)+line(ink,7,'M861 493L942 512')
 return ''
}
const mint='#97e3c9'
function coverArt(){
 return outside(true)+tree(92,575,2.4)+tree(945,575,2.9)+ground('#123847',498)+person(472,284,1.9,false,'smirk','hold',-5,true)+at(506,483,anim('bob',trout()),1.38,-9)+at(162,142,anim('tumble',shade(oval(red,0,0,90)+oval(pearl,0,0,82)+oval(red,0,0,75)+label('66° N',0,10,38,pearl))),1,-13)+many(6,i=>at(671+i*40,331-i*32,anim('pulse',gleam()),.65))
}
function phoneArt(){
 return town()+person(275,261,1.66,false,'wow','phone',-6,true)+at(723,278,anim('buzz',shade(rect(ink,-149,-219,298,438,34)+rect('#2e666f',-133,-202,266,404,24)+rect(ink,-41,-192,82,12,6)+label('+358',0,-44,55,pearl)+label('Suomeksi?',0,9,29,mint)+oval('#4aab86',0,112,49)+line(pearl,16,'M-23 95Q-21 129 21 135M-17 95H-26M21 127V135')+many(2,i=>g(line(gold,10,'M171 -61Q204 -7 171 45M194 -85Q242 -7 194 69'),i?'scale(-1 1)':'')))),1,8)
}
function desk(gameMode){
 let screen=gameMode?many(8,i=>{let k=1-i*.117;return at(0,0,p(i%2?'#314553':'#1a303e','M-310 -160H310V160H-310Z')+line('#678581',4,'M-270 158V-121H270V158')+rect('#b74936',-148,-126,296,10),k)})+anim('lights',rect(gold,-19,-25,38,51))+label('NOISE BELOW',0,111,41,pearl)
 :many(3,i=>at(-182+i*182,0,shade(rect(pearl,-68,-100,136,200,4)+rect(red,-48,-80,62,20)+many(6,j=>rect(ink,-48,-43+16*j,70+(j*17)%30,6))+rect('#40887b',-5,66,54,9)),1,i*6-6))+anim('scan',rect(mint,-297,-3,594,7))
 return rect('#183043',0,0,1000,600)+many(24,i=>rect('#244252',i*44,0,2,500))+rect('#8d4937',0,471,1000,129)+rect(ink,453,368,94,142)+rect(ink,351,496,298,23,8)+at(500,234,shade(rect('#0c1a28',-335,-187,670,384,13)+rect('#234359',-310,-160,620,320)+screen+oval(mint,298,179,4)))+at(129,521,anim('bob',coffee(0,0)),.72)+rect('#1a2c39',295,536,410,58,8)+many(45,i=>rect(i===37?gold:'#537482',306+(i%15)*26,543+Math.floor(i/15)*15,21,11,2))
}
function water(){
 return rect('#94d7cf',0,0,1000,600)+many(6,i=>ground(['#4dabb2','#31899a','#256781','#204c64','#173c53','#112e40'][i],74+i*99,i+2))+many(23,i=>at(i*53,610,anim('rustle',p('#102937','M0 0Q-50 -106 -14 -182Q19 -111 24 0Z')),.4+i%5*.21))+at(570,119,anim('bob',line(pearl,3,'M0 -155V132Q32 179 41 125')+rect(red,-13,48,26,65,13)+oval(gold,0,59,11)))+anim('swim',at(283,360,fish(),.96,-8))+many(16,i=>at(i*97%1000,i*163%392+110,anim('bubble1',oval('#d4fff85a',0,0,4+i%5))))
}
function summer(){
 return outside(true)+tree(39,501,2.5)+person(204,319,1.19,false,'open','hold',5,true)+line(ink,9,'M265 510Q410 82 683 155')+line(pearl,2,'M683 155L733 439')+at(733,438,anim('bob',oval(red,0,0,13,22)+rect(pearl,-13,0,26,9)))+at(740,461,anim('ripples',oval('#fffbd957',0,0,85,7)))+ground('#194556',540)
}
function forms(){
 return wood()+coffee(921,76)+many(5,i=>at(451+i*16,300,shade(rect(i%2?'#d7c8ae':pearl,-197,-227,394,454)+label(i%2?'DE':'FI',-128,-142,55)+many(9,j=>rect(ink,-148,-98+j*30,201+j*79%94,8))),1,i*9-19))+at(538,335,anim('stamp',rect(red,-226,-56,452,112,5)+rect(pearl,-219,-49,438,98)+label('ONE MORE FORM',0,13,41,red)),1,-14)
}
function tower(){
 const half=p('#782338','M0 144L-92 85L-106 9L-173 -73L-81 -45L-62 -99L0 -120Z')+p('#bb4533','M0 118L-68 80L-95 -24L-62 -97L0 -86Z')+p('#ef7842','M-106 -17L-142 -53L-91 -36ZM-77 10L-17 23L-71 54Z')+p('#301f33','M-91 -55L-12 -21L-9 5L-71 -20Z')+anim('blink',p('#ffdf59','M-65 -13L-23 0L-35 9L-55 5Z'))+p(pearl,'M-66 78L-57 43L-39 79Z')+many(7,i=>at(-100-i*3,45+i*20,rect(i===5?gold:ink,-19,-13,38,26,9),1,i%2?25:-25))
 const mask=many(2,i=>g(half,i?'scale(-1 1)':''))+p('#271e31','M-98 -71L-64 -139L-16 -169L62 -147L100 -77L0 -104Z')+p('#db6135','M0 -18L-21 41L18 41Z')+line(ink,6,'M-39 74H39')+line(gold,5,'M0 -111V-50L-16 -69L0 -88L16 -69L0 -50')
 return rect('#171e30',0,0,1000,600)+many(2,i=>at(98+804*i,0,p('#862f31','M-61 0H61V511L0 441L-61 511Z')+line(gold,5,'M0 80V366M-37 135L37 209L-37 283L37 357')))+at(500,295,anim('thought',shade(oval('#986039',0,0,269)+oval(gold,0,0,258)+oval('#492a36',0,0,247)+anim('orbit',many(32,i=>at(0,0,line(i%2?pearl:gold,5,'M-10 -233L0 -212L10 -233M0 -212V-239'),1,i*11.25)))+oval('#ae6537',0,0,207)+oval('#29223a',0,0,199)+mask)))
}
function atlas(){
 const fan=oval('#091c2e',0,0,85)+oval(mint,0,0,78)+oval('#1f405a',0,0,71)+anim('wheel',many(8,i=>at(0,0,p('#568f9c','M0 0Q-50 -31 -20 -60Q16 -69 0 0'),1,i*45)))+oval(ink,0,0,21)
 return rect('#132839',0,0,1000,600)+many(9,i=>line('#27535b',5,'M0 '+i*76+'h112l59 -60H1000'))+at(500,299,shade(rect('#091826',-352,-237,704,474,18)+rect('#295062',-334,-214,423,428)+many(2,i=>at(216,i*194-95,fan))+at(-156,-79,fan,1.27)+rect(ink,-308,49,385,88,6)+label('4070 Ti SUPER',-119,103,34,mint)+many(19,i=>rect('#76b09b',-301+i*20,153,6,37))+anim('lights',label('ATLAS',214,210,27,gold))))
}
function homeArt(){
 return evening()+ground('#adc8ce',492)+cabin(680,481,1.67,'#a64430')+tree(863,512,2.2)+ground('#edf0db',541)+person(284,267,1.63,false,'smirk','rest',-7,true)+at(683,397,anim('pulse',heart(gold)),.64)
}
