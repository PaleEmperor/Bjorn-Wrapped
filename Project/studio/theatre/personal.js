function trout(){
 const body=p('#273f41','M-165 -9L-233 -64L-221 1L-235 64L-165 15Q-57 83 105 48L179 22L211 -5L162 -36Q48 -88 -165 -9Z')
 +p('#caac69','M-168 -3L-222 -42L-217 39L-162 9Q-41 77 103 43L201 -4Q77 -83 -168 -3Z')
 +p('#fff0c8','M-139 15Q-19 78 110 40L194 3Q40 35 -139 15Z')
 +p('#ae5332','M-59 -43L-28 -93L10 -91L17 -57ZM26 24L-7 79L54 46ZM-105 27L-133 51L-80 39Z')
 +many(37,i=>{let x=-127+(i*83%240),y=-8+Math.sin(i*18)*22+(x< -65?7:0);return oval(pearl,x,y,5)+oval(i%3?'#443234':red,x,y,3.8)})
 +line('#765338',5,'M130 -34Q99 12 141 26M175 4L205 -4')+oval(gold,160,-13,13)+oval(ink,162,-14,8)+oval(pearl,165,-17,3)
 return shade(body)
}
function river(){
 return rect('#518e90',0,0,1000,600)+many(6,i=>ground(['#437f81','#357278','#20646e','#194c5b','#163846','#10283c'][i],35+i*104,i+2))
 +anim('tide',many(55,i=>line('#b9f4dc44',3,'M'+(i*137%1000)+' '+(i*47%600)+'q30 -10 70 0t81 0')))
 +many(24,i=>at(i*173%1000,i*93%600,anim('bubble2',oval('#efffe977',0,0,3+i%7))))
}
function troutPool(two){
 const one=at(two?364:503,two?190:300,anim('drift',trout()),two?1.32:1.75,-9)
 return river()+one+(two?at(645,417,anim('arrive',anim('drift',trout())),1.44,-12)+many(9,i=>at(395+i*65,498-i*23,anim('pulse',gleam()),.4+i%3*.21)):line(pearl,2,'M785 0Q758 171 872 210')+at(872,211,lure(0),.48))
}
function lure(i){
 return shade(line(pearl,5,'M0 -98V103q-44 34 -36 -11M0 103q44 34 36 -11')+oval(ink,0,-94,13)+oval(gold,0,-94,7)+p([red,gold,mint,'#d27a41'][i],'M0 -84Q-70 -55 -13 67L0 83L21 48Q60 -49 0 -84Z')+p('#ffffff72','M0 -84L0 83Q59 -39 0 -84Z')+many(3,j=>line(ink,8,'M-24 '+(j*26-28)+'l42 19')))
}
function tackle(){return wood()+at(500,295,shade(rect(ink,-419,-193,838,386,27)+rect('#5d8581',-396,-171,792,342,17)+many(4,i=>at(i*194-291,0,rect('#294955',-90,-158,180,316,10)+anim('swing',lure(i)),1,i%2?2:-2))),1,-4)}
function nearMiss(){
 return outside(true)+ground('#296678',306)+many(10,i=>at(100*i,349+i%3*53,anim('tide',p('#bfead8','M-105 0L-13 -21L52 -10L124 -32L70 6Z'))))+at(504,266,anim('escape',fish().replaceAll('#254d48','#9c5028').replaceAll('#9ea253','#dc983b')),1.13,-24)+ground('#3a858a',446)+ground('#17485b',526)
}
function auris(){
 return outside(true)+ground('#183646',479)+at(465,388,shade(p(pearl,'M-362 69L-330 -122L-245 -199H51L206 -71L344 -41L368 69Z')+p('#295367','M-311 -89L-228 -175H45L167 -70H-309Z')+rect(pearl,-115,-184,17,121)+rect(red,-353,-29,66,34,8)+many(2,i=>at(-217+i*425,63,oval(ink,0,0,78)+oval(sky,0,0,47)+oval('#406279',0,0,22)))+line(ink,5,'M-105 -68V26')))+at(463,124,anim('thought',shade(oval('#f5a733',0,0,309,62)+oval('#e6722d',0,0,266,40)+oval(ink,0,0,113,34)+oval('#789d94',0,0,89,22)+label('?',365,25,83))),1,-6)
}
function photos(){
 let print=rect(pearl,-156,-228,312,456)+tag('svg','x="-144" y="-216" width="288" height="418" viewBox="255 0 414 600" overflow="hidden"',outside(true)+tree(348,579,1.9))
 return rect(ink,0,0,1000,600)+many(2,i=>g(anim('spread',many(7,j=>at(120+j*34,70+j*77,rect([sky,gold,'#47747a',peach][j%4],-118,-63,238,126),1,j*17-19))),i?'translate(1000 0) scale(-1 1)':''))+at(500,300,shade(print),1.16)
}
function forest(){
 const cap=(x,y,k,c)=>at(x,y,shade(p(pearl,'M-34 0L-9 -143H21L43 0Z')+oval('#efce93',0,-131,124,24)+p(c,'M-126 -135Q-42 -296 58 -222L129 -134Q21 -110 -126 -135Z')+many(12,i=>oval(pearl,Math.sin(i*7)*(35+i*5),-193+i%4*16,6+i%3,4))),k)
 return rect('#99b09b',0,0,1000,600)+many(19,i=>tree(i*67-84,491,1+i%4*.55,i%2?'#325747':'#213f3c'))+ground('#6b8647',405)+cap(323,518,1.26,'#c67534')+cap(636,523,1.81,red)+cap(808,542,.76,'#dd953b')+ground('#264b3c',537)+many(22,i=>at(46*i,640,anim('rustle',oval(i%2?'#97a83e':'#54764d',0,-72,17,76)),.54+i%3*.3,i%2?33:-22))
}
function dungeon(){
 return rect('#191b30',0,0,1000,600)+many(42,i=>rect(i%3?'#39334e':'#453b56',i%7*173-130+Math.floor(i/7)%2*86,Math.floor(i/7)*104,167,98,8))+at(500,316,shade(rect(ink,-163,-254,326,510,152)+many(4,i=>rect('#634d72',-109+i*68,-201,18,417))+anim('lights',label('✧',0,47,146,mint))))+many(2,i=>at(226+i*548,-17,anim('swing',many(5,j=>rect(gold,-25,j*65,50,86,24)+rect(ink,-13,j*65+12,26,62,12))+oval('#b77840',0,414,111)+oval(ink,0,414,82)+oval('#493647',0,414,66)+rect(gold,-31,477,62,50,5)),1,i?-8:8))
}
function ice(){return outside()+ground('#93bec4',320)+ground('#d1e4dc',415)+tree(41,572,2.4)+tree(951,564,2.6)+person(461,296,1.58,false,'closed','rest',8,true)+ground('#ecf2df',565)+at(717,167,anim('thought',oval(pearl,0,0,169,102)+oval(pearl,-127,83,27)+oval(pearl,-166,119,14)+at(0,0,trout(),.61)))}
function world(){
 const castle=rect('#172437',-147,-97,294,173)+many(5,i=>at(i*75-150,0,rect('#1a2339',-38,-196,76,254)+p('#562f49','M-52 -195L0 -319L52 -195Z')+anim('lights',many(3,j=>rect(gold,-6,-164+j*51,12,24,5))),i===2?1.24:i%2?.63:.94))
 return rect('#392e51',0,0,1000,600)+anim('sun',oval('#f7b478',650,169,131))+anim('cloud',ground('#79516a',284))+at(472,410,shade(castle),.94)+ground('#142739',442)+p('#955765','M482 417Q220 506 583 600H800Q313 501 482 417Z')+many(10,i=>tree(i<5?i*56:515+i*50,572,1.68+i%3*.72,'#0b192c'))
}
function mail(){
 return rect('#152a42',0,0,1000,600)+many(3,i=>line('#4b8687',8,'M0 300H500L830 '+(120+i*180)+'H1000')+at(852,i*180+118,rect([red,gold,mint][i],-103,-55,206,110,12)+label(['NOW','LATER','ARCHIVE'][i],0,10,26)))+many(3,i=>at(0,300,anim('post'+i,shade(rect(pearl,-70,-46,140,92,5)+p('#db9b74','M-70 -46L0 19L70 -46Z')+p('#ffeac4','M-70 -46L0 5L70 -46Z')))))+at(473,300,anim('orbit',many(12,i=>at(0,0,rect(mint,-12,-138,24,38),1,i*30)))+oval(mint,0,0,117)+oval(ink,0,0,91)+label('AI',0,21,65,pearl))
}
function laavu(){
 const fire=many(7,i=>at(i*33-94,0,anim(i%2?'flickerFire':'swing',p([red,'#f48236',gold][i%3],'M-24 0Q-48 -69 -5 -124Q-13 -87 21 -56L29 0Z')),.7+i%3*.35,(i-3)*9))
 const bread=line('#dba372',12,'M0 0H427')+many(8,i=>at(252+i*19,0,rect(i%2?'#da8035':'#ffd788',-13,-30,29,60,14),1,18))
 return evening()+at(251,383,shade(many(7,i=>rect('#713638',-190,-142+24*i,365,22,10))+rect('#351f29',-124,-114,240,135)+p('#aa5935','M-242 -129L0 -246L221 -129Z')+line('#ffc586',12,'M-239 -127L0 -245L221 -130')))+ground('#302838',413)+at(521,497,anim('lights',oval('#f9852a88',0,-15,222,48))+fire+many(2,i=>at(0,0,rect('#783631',-177,-20,354,43,20)+oval(peach,158,1,16,19),1,i?9:-9)))+at(-23,171,anim('swing',bread),1.2,22)+at(800,473,oval(ink,0,0,118,62)+line(ink,23,'M0 0L212 48')+oval(gold,0,-13,94,43)+oval('#cf7d3e',0,-20,82,33))+many(22,i=>at(432+i*37%202,310+i*91%131,anim('bubble2',oval(gold,0,0,2+i%4))))
}
function letter(){
 return wood()+coffee(89,487)+at(453,302,shade(rect(pearl,-302,-232,604,464)+label('Liebe Oma, liebe Mama,',-49,-154,32)+many(6,i=>rect('#78847b',-234,-111+i*39,314+(i*83)%153,5,2))+label('Björn',-186,174,27)),1,-6)+at(722,354,anim('thought',shade(rect('#fff8dc',-189,-151,378,327)+rect('#41787d',-173,-133,346,230)+at(0,-14,fish(),.61,-12)+label('Vaattunkiköngäs',0,145,27))),1,10)
}
function healer(){
 return world()+at(37,34,shade(rect('#122237',0,0,321,353,15)+label('PARTY',155,51,28,pearl)+many(5,i=>at(29,88+i*54,oval(i===4?mint:gold,18,0,17)+rect('#0a1521',56,-12,193,25,4)+anim('restore',rect(i===4?mint:'#cf6549',56,-12,188-i*14,25,4))))))+at(659,299,anim('pulse',oval('#16483a',0,0,84)+rect(mint,-15,-54,30,108)+rect(mint,-54,-15,108,30)))
}
function shelf(){
 const pot=(i)=>at(i*206-202,0,shade(many(5,j=>at(0,-31,anim('rustle',oval(['#619444','#31734f','#9b4b55'][i],0,-41,i===1?10:21,46)+line('#c9cf78',2,'M0 -80V0')+(i===2?many(4,k=>oval(pearl,6*(k%2?1:-1),-26-k*12,2)):'')),.82+j%2*.25,(j-2)*(i===1?13:32)))+p('#bb543a','M-44 -39H44L35 0H-35Z')+rect(pearl,-49,-46,98,11)))
 return rect('#15253a',0,0,1000,600)+many(28,i=>oval(pearl,i*117%1000,i*71%599,2))+at(500,0,rect('#243e47',-345,24,690,555)+many(3,j=>at(0,185+180*j,rect('#734737',-352,0,704,19)+anim('lights',p('#ffd77b29','M-259 -137H259L318 0H-318Z')+rect('#fff4af',-260,-145,520,11))+many(3,pot)))+many(2,i=>rect('#ad7043',-350+i*676,19,24,561)))
}
function table(){
 const plate=oval('#633731',0,0,106)+oval(pearl,0,-6,105)+oval('#e2bd82',0,-6,88)+many(3,i=>at(-38+i*42,0,oval('#ae4c30',0,-6,21,65)+many(5,j=>oval(j%2?'#628447':'#f5c46e',2,-47+j*20,12,10)),1,i*5))
 return wood()+many(4,i=>at(i%2?808:185,i<2?151:467,anim('bob',plate),1.15,i*53))+many(3,i=>at(500,101+i*199,shade(oval(ink,0,0,92)+oval(pearl,0,0,83)+many(20,j=>at(Math.cos(j*2.7)*j*3,Math.sin(j*2.7)*j*3,rect(['#ce5932','#598344',gold][i],-15,-16,34,32,8),1,j*68)))))
}
function hotpots(){
 return wood()+many(4,i=>at(i%2?699:303,i<2?149:450,shade(oval(ink,0,0,146)+oval(pearl,0,0,136)+oval('#aa3c27',0,0,124)+p('#ffc674','M0 -124A124 124 0 0 1 0 124Q85 69 0 0T0 -124')+many(21,j=>at(Math.cos(j*2.1)*90,Math.sin(j*1.52)*81,anim('bob',oval([pearl,'#75a05f','#db7039'][j%3],0,0,17,10)),1,j*28))+many(12,j=>at(Math.cos(j*1.9)*63,Math.sin(j)*68,anim('bubble1',oval(pearl,0,0,4)))))+at(i%2?321:-320,-113,anim('pick',line(gold,9,i%2?'M0 0L-285 135M0 44L-287 151':'M0 0L285 135M0 44L287 151')))))
}
function review(){
 return wood()+at(471,301,shade(rect(pearl,-351,-178,702,356)+label('POLAR FUN',0,-100,33,red)+label('“It feels more like someone',0,-16,35)+label('invited you over for dinner.”',0,35,35)+at(0,115,anim('pulse',heart()))),1,-5)+coffee(878,469)
}
function wishes(){
 return wood()+at(500,295,shade(rect(pearl,-274,-247,548,494)+label('My ideal RPG',0,-173,42)+['Dark fantasy','Freedom to explore','A good story','Meaningful progression','Let me play a healer'].map((v,i)=>at(0,-98+i*64,label(v,20,7,27)+rect(ink,-237,-19,32,32)+rect(pearl,-234,-16,26,26)+at(-221,-5,anim('thought',line('#379065',8,'M-11 0L-2 9L18 -16'))))).join('')),1,-4)+coffee(918,115)
}
function party(){
 return wood()+many(4,i=>at(200+i*197,280+(i%2)*64,anim('thought',shade(rect(pearl,-97,-163,194,326,8)+rect([red,ink,'#446752','#73486d'][i],-86,-152,172,304)+at(0,0,anim('pulse',i%2?gleam():heart(gold)),2)+label(['I','II','III','IV'][i],0,-87,27,pearl))),1,i*9-14))+coffee(895,76)
}
function goodbye(){
 return room()+rect('#713625',0,388,1000,212)+many(4,i=>at(142+i*216,439+i%2*77,shade(oval(pearl,0,0,98,35)+oval('#c28143',0,-14,69,32)+oval('#ebb755',0,-29,66,21)+many(5,j=>oval('#fff9dc',j*19-35,-28+j%2*6,4,2))),1,i*3-5))+at(529,366,rect(pearl,-24,-87,48,87)+anim('flickerFire',oval(gold,0,-109,13,22)))
}
