export default {
 name:'L’aiguille d’alarme',
 art:'Croquis en perspective accélérée',
 pitch:'Une aiguille noire découpe une demi-heure sur le cadran de l’exercice, puis le fond du couloir s’ouvre sur un soignant.',
 colors:['#F7F7F1','#1C1A1C','#F8CE4E','#9A9A94'],
 cues:[.17,.48,1.05,1.6,2.1,2.7,3.21,3.57,3.96,4.4],
 draw(c,t,A){
 const {R,C,E,P,L,T,G,Q,S,e,m,clamp,rand,seq,pop,wave}=A
 const red='#F8CE4E',ink='#1C1A1C',white='#F7F7F1',y='#FFFFFF',pi=Math.PI
 const rush=e(.18,3.22),hit=e(3.12,3.2)-e(3.2,3.46),entry=e(3.3,3.72),dash=e(3.52,4.88),alarm=wave(2.4)
 R(0,0,540,960,white)
 G(270,460,-.094*(1-entry)+.035*hit,1.16+.04*hit+.12*dash,()=>{
 // registration rays
 seq(24,i=>G(0,-95,i*pi/12+.16*rush,1,()=>P('M0 0 L-45 -750 L65 -750 Z',i%3===0?'#D9D9D1':'#1C1A1C15')))
 // corridor
 P('M-145 83 H145 L490 392 V750 H-490 V392 Z',ink)
 for(let s of [-1,1]) G(0,0,0,[s,1],()=>{
 P('M83 146 L375 -100 V650 L83 315Z',white)
 P('M83 207 L385 35 V78 L83 219Z',red)
 P('M83 290 L375 443 V464 L83 298Z',red)
 seq(4,i=>{
 let d=118+i*53
 L([d,146-(d-83)*.83,d,315+(d-83)*1.13],ink,5)
 })
 P('M133 174 L205 130 V405 L133 346 Z',white,ink,4)
 seq(15,i=>L([136,339-i*5,198,287-i*5],'#9A9A94',1.2))
 P('M140 183 L190 155 V256 L140 244 Z',red)
 })
 R(-83,144,166,180,red)
 P('M-79 312 L-303 633 H303 L79 312 Z',y)
 G(0,0,0,1,()=>P('M-75 310 L-210 642 H210 L75 310 Z',white),entry)
 seq(4,i=>L([-350,328+i*i*22,350,328+i*i*22],ink,5))
 for(let s of [-1,1])G(0,0,0,[s,1],()=>{
 R(2+entry*80,144,81,170,white,1,ink,4)
 seq(10,i=>L([5+entry*80,304-6*i,45+entry*80,264-6*i],'#9A9A94',1))
 R(23+entry*80,193,35,45,ink)
 R(9+entry*80,242,6,16,ink)
 })
 G(0,169,0,1,()=>{
 R(-18,-16,36,32,ink)
 R(-11,-3,22,6,white);R(-3,-11,6,22,white)
 })
 // light through the doors
 G(0,0,0,1,()=>{
 P('M-80 311 L-240 611 H240 L80 311Z',red)
 seq(31,i=>L([i*16-249,600,i*8-114,502],white,3))
 },entry*.75)
  if(t>3.47)G(0,0,0,1,()=>{
 A.actor(1,88*dash,202+27*dash+2*wave(3),.295+1.12*dash,-1,'walk',{expr:'focused',p:e(3.47,4.99)})
 },e(3.47,3.55))
 // stop watch
 G(0,-68-38*entry,.094*(1-entry)+hit*.04,1-.085*entry,()=>{
 G(0,-228+e(.04,.12)*15-e(.12,.29)*15+hit*13,0,1,()=>{
 C(0,-22,35,null,ink,12)
 R(-19,-20,38,47,ink)
 R(-36,-25,72,23,y,2,ink,6)
 seq(9,i=>R(-29+7*i,-21,3,14,ink))
 })
 C(11,14,214,'#D9D9D1',ink,3)
 C(0,0,212,y,ink,5)
 C(0,0,194,white,ink,4)
 let a=pi*(rush+.04*hit)
 seq(173,i=>G(0,0,i*pi*2/173,1,()=>L([0,197,6,208],'#9A9A94',1.4)))
 if(a>0){
 c.beginPath();c.arc(0,0,183,-pi/2,a-pi/2);c.strokeStyle=red;c.lineWidth=15;c.stroke()
 }
 seq(60,i=>G(0,0,i*pi/30,1,()=>{
 L([0,-189,0,i%5?-177:-163],ink,i%5?2.8:6)
 if(!(i%5)) G(0,-143,-i*pi/30,1,()=>T(''+i,0,11,32,ink,'Arial',900))
 }))
 G(0,0,a,1,()=>{
 P('M-10 26 L-6 -97 L-13 -97 L0 -121 L14 -97 L7 -97 L10 26Z',ink,ink,2)
 C(0,0,18,ink);C(0,0,9,y)
 })
 R(-88,-100,176,59,ink,6)
 T(String(Math.floor(rush*30)).padStart(2,'0'),-29,-51,53,white,'Kalam')
 T('MIN',36,-55,22,red,'Kalam')
 G(-52,62,0,.7,()=>{
 R(-78,-24,156,48,red,0,ink,4)
 T('ÜBUNG',0,13,37,ink,'Kalam',1000)
 })
 })
 // distress lines
 seq(10,i=>G(0,-78,2*pi*i/10,.99+.035*alarm,()=>P('M-20 -233 L-12 -267 L-3 -254 L19 -290 L5 -245 L-2 -253Z',red,ink,2),(.6+.4*alarm)*(1-entry)))
 })
 A.actor(0,122-46*entry,691+7*wave(.5)-26*entry,1.87,1,t<2.64?'think':t<3.51?'shock':'explain',{armR:t>3.51?[28-22*dash,69-64*dash]:undefined,p:t<2.64?e(0,2.4):t<3.51?e(2.64,3.51):e(3.51,4.83),expr:t>2.65?'worried':'focused',look2:[.55,-.9+.9*dash]})
 }
}
