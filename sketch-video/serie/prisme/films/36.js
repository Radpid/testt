export default {
 name:"La feuille et le souffle",
 art:"Crayon tendre et feuilles de ginkgo",
 pitch:"Une feuille jaune traverse la chambre du père puis glisse devant son fils, au bord de la case vide des directives anticipées.",
 colors:['#1C1A1C','#F7F7F1','#F8CE4E','#FFFFFF'],
 cues:[.27,1.56,2.4,3.43,4.52],
 draw(c,t,A){
 const {R,C,E,P,L,G,T,e,seq,rand,wave}=A
 const k='#1c1a1c',y='#f8ce4e',w='#ffffff',off='#f7f7f1',g='#999994'
 const push=e(.68,4.42),turn=e(1.82,3.49),breath=wave(.32,.54)
 R(0,0,540,960,off)
 const leaf=(x,b,a,h,col)=>G(x,b,a,h,()=>{
 P('M0 0 Q-8 -25 -33 -30 Q-26 -51 -7 -50 L-3 -41 L-1 -54 Q29 -56 32 -38 Q9 -28 0 0Z',col,k,1.7)
 P('M8 27 L0 0 Q-6 -23 -21 -34 M0 0 Q4 -18 13 -39 M0 0 L-5 -32',null,k,1.3)
 })
 G(17-115*push,0,0,1.04+.08*push,()=>{
 R(29,-9,398,504,w,2,k,3)
 for(let i=0;i<66;i++){
 let a=rand(i)*390,x=38+a,z=306-85*rand(i+27)
 L([x,z+41,x+7,z+5,x+21,z+8,x+22,z+37],'#d7d7d2',2)
 }
 G(0,0,.014*wave(.35),1,()=>{
 P('M-3 -11 Q55 58 195 94 L345 131 Q214 107 130 93 Q192 147 249 222 L171 149 Q127 95 66 86 L-4 61Z',off,g,2)
 P('M76 59 L160 19 M191 154 L138 151 M130 93 L91 149 M197 101 L285 64 M230 207 L294 213 M104 87 L138 51 M52 42 L71 94',null,g,2)
 seq(36,i=>{let a=rand(i+372);leaf(56+276*a,43+87*a+98*(rand(i)-.41),2.36+3.46*rand(i+62)+.12*wave(.6,i),.46+.33*rand(i+13),i%7?off:y)})
 })
 seq(12,i=>L([212+i*17,-18,72+i*17,251],'#dddcd6',1))
 R(26,330,401,21,w,0,g,2)
 R(26,355,401,132,off,1,g,2)
 R(391,0,23,454,w,0,g,2)
 R(261,-25,19,364,off,1,k,2)
 R(41,-17,12,351,off,1,k,2)
 R(11,459,433,26,w,0,k,3)
 seq(27,i=>L([40+i*14,483,55+i*14,467],g,1))
 })
 G(0,0,0,1,()=>{
 P('M466 -12 Q411 127 449 239 L399 538 Q432 555 460 529 Q490 556 553 527 V-18Z',w,k,3)
 seq(5,i=>P('M'+(479+i*18)+' -15 q-40 132 -12 258 l'+(-54+i*10)+' 273',null,g,1.5))
 R(427,224,129,24,y,2,k,3)
 })
 // The son's position stays continuous as the bedside glides out.
 G(0,0,0,1,()=>{
 A.actor(1,360-119*turn,347-51*push,1.42+.51*push,-1,t<2.1?'sad':'sigh',{p:t<2.1?e(0,2.1):e(2.1,4.94),look2:[.78-turn*.55,.74],expr:'sad',headTilt:13-6*turn})
 })
 G(-640*turn,18+109*turn,-.034,1,()=>{
 R(-67,677,700,239,w,36,k,4)
 G(126,586,-.21,1,()=>{
 P('M-158 -121 Q-155 -148 -58 -128 L89 -126 Q129 -120 133 -56 L140 96 Q139 141 72 133 L-118 122 Q-154 118 -154 65Z',off,k,3)
 P('M-134 -108 L-83 -83 M113 -95 L76 -77 M-111 100 L-77 56',null,g,3)
 })
 G(123,588+breath*2,-1.13,1,()=>A.actor(0,0,0,1.34,1,'sleep',{look2:[.45,.64],expr:'sleep',headTilt:6}))
 G(0,-5*breath,0,1,()=>{
 P('M199 668 Q227 518 303 516 Q416 464 594 578 L630 991 H-1 L-4 731 L171 711Z',w,k,4)
 P('M184 703 Q221 578 275 521 L304 510 Q248 614 237 705Z',off,k,3)
 seq(18,i=>L([205+i*3,681-8*i,236+i*3.1,662-8*i],g,1.2))
 P('M283 694 Q300 556 404 533 M381 677 L437 569 M508 578 L470 643 M32 766 L91 811',null,g,2.4)
 })
 R(8,719,549,78,off,28,k,4)
 R(32,742,483,29,w,16,k,2)
 R(53,797,21,210,off,0,k,3)
 R(434,797,21,210,off,0,k,3)
 })
 G(298-20*turn,1401-659*turn,.15-.21*turn,1,()=>{
 R(-238,-211,476,544,off,21,k,4)
 seq(3,i=>R(-217-i*3,-202-i*6,435,518,w,6,k,2))
 R(-114,-227,228,37,off,8,k,3)
 seq(27,i=>L([-106+i*7,-194,-78+i*7,-222],g,1))
 T('Patientenverfügung',0,-110,40,k,'Kalam')
 seq(3,i=>R(-167,-77+i*25,281+rand(231+i)*53,5,'#c1c1b9',3))
 R(-171,24,90,90,null,6,k,4)
 L([-48,108,151,108],k,2.4)
 })
 let a=e(.22,4.72)
 let px=162+77*Math.sin(10*a)+163*a,b=134+a*686
 leaf(px,b,1.2+a*8,1+push*.59+.17*wave(1.1),y)
 }
}
