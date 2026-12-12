export default {
 name:'L’autre ciel',
 art:'Optique argentique et constellations',
 pitch:'Un iris métallique sépare deux ciels de fibres, celui de mars classé BI-RADS 1 et celui de juin classé 5, traversé par un éclat stellaire.',
 colors:['#F7F7F1','#1C1A1C','#F8CE4E','#9A9A94'],
 cues:[.27,1.31,1.91,2.29,2.86,3.54,4.55],
 draw(c,t,A){
 const {R,C,E,P,L,T,G,Q,S,e,m,clamp,rand,seq,pop,wave}=A
 const black='#F7F7F1',mist='#1C1A1C',snow='#1C1A1C',pi=Math.PI
 const shut=e(1.47,2.26)-e(2.42,3.24),june=t>2.34,focus=e(2.94,4.19),drift=wave(.2)
 R(0,0,540,960,black)
 G(270,333,0,.99-.19*e(.12,1.62)+.145*e(2.37,3.96),()=>{
 G(0,0,0,1,()=>{
 c.beginPath();c.arc(0,0,254,0,Math.PI*2);c.clip()
 // celestial plate
 C(0,0,285,S(-110,-18,380,'#D9D9D1','#FFFFFF','#F7F7F1'))
 G(-78+drift*20,-8-19*wave(.3),.19*drift-.07,1+.12*focus,()=>{
 // density contours
 G(0,0,0,1,()=>{
 c.globalCompositeOperation='source-over'
 seq(95,i=>{
 let r=rand(i),x=rand(i+47),k=rand(i+300),d=i*.78
 P(`M-156 -277 C${-110+d*2} ${-246+r*85} ${117+x*85} ${-218+r*112} ${212-d*1.35} ${-40+d} Q${228-d} ${194-k*200} -98 ${214-k*99}`,null,i%5?'#1C1A1C15':'#1C1A1C0c',.45+4*r)
 })
 for(let side of [-1,1])G(209,-16,0,[1,side],()=>{
 seq(45,i=>{
 let off=rand(i+78)*27
 P(`M0 0 C${2-off} 70 ${-88+off} 213 -391 ${228-off}`,null,'#1C1A1C14',.44+rand(812+i))
 })
 })
 // radial mesh, cold light
 seq(125,i=>G(148+rand(i)*65,-26+rand(i+13)*55,rand(14*i)*1.3-.67+wave(.35,i)*.043,.53+.75*rand(28*i),()=>{
 let z=97*rand(i)-43,w=rand(i*19)
 P(`M0 0 Q-89 ${z} -149 ${z*.2} T-335 ${z*1.47}`,null,'#1C1A1C4F',.9*w+.31)
 P(`M-100 ${z*.45} q-53 ${z*.32} -97 ${z*1.2} t-108 4`,null,'#1C1A1C3C',.74)
 C(-146,z*.21,.65+2.6*w,'#1C1A1C6C')
 }))
 seq(27,i=>{
 const x=rand(i*99)*200-111,y=rand(45*i)*230-115,r=35+rand(i)*61
 C(x,y,r,S(x,y,r,'#1C1A1C2E','#1C1A1C14','#1C1A1C00'))
 })
 })
 if(june)G(62,-59,0,focus*.39+.86,()=>{
 c.globalCompositeOperation='source-over'
 C(0,0,124,S(0,0,124,'#F8CE4E','#F8CE4E54','#F8CE4E18','#F7F7F100'))
 seq(104,i=>G(0,0,i*2.39+drift*.27,.21+rand(i+94),()=>{
 P(`M-7 0 Q${rand(i)*28} -24 0 ${-41-rand(i+3)*87} Q10 -15 7 0Z`,'#F8CE4ED0')
 }))
 E(0,0,207,2,'#1C1A1C6F',-.12)
 E(0,0,1,126,'#1C1A1C67',-.12)
 },.5+.5*focus)
 })
 seq(420,i=>{
 let a=i*2.39996+.065*drift,r=255*Math.sqrt(rand(1882+i))
 C(Math.cos(a)*r,Math.sin(a)*r,.4+rand(i)*1.26,'#1C1A1C95')
 })
 })
 // front diaphragm
 G(0,0,-.66*shut,1,()=>{
 c.beginPath();c.arc(0,0,282,0,2*pi);c.clip()
 const open=249*(1-shut)-1
 for(let i=0;i<12;i++){
 let a=i*pi/6,b=a+pi/6
 let pt=(ang,r)=>[Math.cos(ang)*r,Math.sin(ang)*r].join(' ')
 let edge=pt(a,open),edge2=pt(b,open)
 P(`M${edge} L${edge2} Q${pt(b+.45,135+open*.62)} ${pt(b+1,489)} L${pt(a+1,489)} Q${pt(a+.45,135+open*.62)} ${edge}Z`,Q(0,-195,45,272,'#F7F7F1','#D9D9D1','#FFFFFF'),mist,1.4)
 }
 })
 // focusing rings
 seq(13,i=>C(0,0,250+4*i,null,i%3?'#D9D9D1':mist,i%3?3:1))
 C(0,0,246,null,black,12)
 C(0,0,242,null,'#1C1A1C',2)
 G(0,0,.25*drift+1.57*shut,1,()=>{
 seq(120,i=>G(0,0,i*pi/60,1,()=>{
 L([0,254,0,i%5?264:279],i%5?'#9A9A94':snow,2)
 if(!(i%15))T(i*3,0,-282,13,snow,'monospace')
 }))
 })
 })
 // the patient with her report
 R(0,0,540,95,Q(0,0,0,95,black,black,'#F7F7F100'))
 R(175,26,190,41,'#F8CE4E')
 T(june?'JUNI':'MÄRZ',270,60,44,snow,'Kalam',700)
 A.actor(0,151+18*drift,716-55*shut,1.62,1,t<1.68?'think':t<2.95?'sigh':'read',{expr:'worried',look2:[.56,-.52+1.12*focus],item:null,p:t<1.68?e(.04,1.67):t<2.95?e(1.68,2.94):e(2.95,4.51)})
 G(390,751+337*shut,-.06+.1*wave(.5),1,()=>{
 R(-113,-97,241,383,black,3,mist,4)
 R(-91,-57,194,44,'#F8CE4E')
 T('BI-RADS',6,-20,47,snow,'Kalam')
 T(june?'5':'1',6,95,130,snow,'Kalam')
 seq(7,i=>R(-81,122+i*19,171-rand(i)*60,5,'#D9D9D1'))
 })
 G(270,333,.26*wave(.4),1.2+.22*shut,()=>{
 T('?',0,70,194,snow,'Georgia',400)
 },e(1.74,2.22)-e(2.49,2.83))
 }
}
