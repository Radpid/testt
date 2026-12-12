export default {
 name:'L’air du troisième',
 art:'Intérieur au crayon et lavis',
 pitch:'La caméra quitte doucement le visage de l’épouse et trouve, dans le souffle des rideaux, une chaise vide devant la fenêtre du troisième étage.',
 colors:['#F7F7F1','#1C1A1C','#F8CE4E','#9A9A94'],
 cues:[.47,1.3,1.97,2.77,3.54,4.52],
 draw(c,t,A){
 const {R,C,E,P,L,T,G,Q,S,e,m,clamp,rand,seq,pop,wave}=A
 const w='#FFFFFF',paper='#F7F7F1',ink='#1C1A1C',y='#F8CE4E',faint='#D9D9D1',graphite='#9A9A94'
 let travel=e(.63,4.12),outside=e(.2,4.98),breath=e(.71,2.29)-e(2.4,4.57)
 R(0,0,540,960,paper)
 G(-356*travel,-27*travel,-.017+.017*travel,1.014+.022*travel,()=>{
 // narrow corridor
 R(-41,-20,348,781,w,1,ink,3)
 R(-20,-20,304,777,paper,2,ink,3)
 seq(36,i=>L([272,147+16*i,233,193+16*i],faint,1.3))
 R(36,161,205,64,w,8,ink,3)
 R(48,180,171,23,y)
 T('3. Stock',136,210,47,ink,'Kalam')
 R(-50,684,1202,83,w,0,ink,3);R(-50,760,1202,6,faint)
 seq(12,i=>L([i*89,767,i*133-223,1077],graphite,1.3))
 // light and sill
 G(609,309,0,1,()=>{
 R(-201,-256,400,566,w,5,ink,4)
 R(-189,-247,376,548,paper,1,graphite,2)
 G(0,0,0,1,()=>{
 c.beginPath();c.rect(-172,-229,345,511);c.clip()
 R(-171,-230,344,511,w)
 C(-63+65*outside,-64,83,y)
 G(22*travel,192,0,1,()=>{
 seq(8,i=>G(-227+i*62,rand(1+i)*77,0,1,()=>{
 P('M-42 9 L-3 -38 L16 -17 V-37 H26 V-6 L44 10 H35 V199 H-34 V9 Z',paper,graphite,1.7)
 seq(9,z=>R(-26+19*(z%3),21+Math.floor(z/3)*26,12,17,faint))
 L([-35,9,38,9],graphite,2)
 }))
 })
 // plane tree penwork
 G(190,303,.039*wave(.32),1,()=>{
 P('M-25 16 Q-13 -42 -60 -159 Q-114 -191 -192 -188 Q-153 -197 -75 -174 Q-115 -247 -116 -320 Q-94 -215 -53 -179 Q-76 -261 -9 -364 Q-72 -233 -13 -148 L23 -217 L-1 -122 L28 6Z',paper,ink,2.8)
 seq(25,i=>L([-23,-112+i*5,-1,-150+i*5],graphite,1))
 seq(64,i=>G(-49-rand(i)*86,-191-rand(i+89)*124,.3*wave(.32,i)+i,(rand(i)*.56+.51),()=>{
 P('M0 0 Q31 -1 16 -34 Q-12 -14 0 0 Z',i%5===1?y:w,graphite,1.9)
 L([0,0,13,-24],graphite,1)
 }))
 })
 seq(4,i=>G(-193+93*t-59*i,-107+26*i+5*wave(.4,i),.14,.6,()=>{
 let a=13*wave(1.05,i)-8
 P(`M-23 ${a} Q-10 ${a-4} 0 1 Q13 ${a-6} 23 ${a}`,null,ink,3)
 }))
 })
 R(-173,-230,345,512,null,2,ink,3)
 R(-173,-106,345,20,w,0,ink,3)
 P('M-170 -83 L-87 -62 V315 L-170 280Z','#FFFFFF74',ink,3)
 P('M-159 -64 L-101 -47 V292 L-159 264Z',null,graphite,2)
 L([-86,113,-79,111,-78,134],ink,5)
 R(-224,306,452,23,w,2,ink,3)
 })
 P('M438 640 L791 640 L1011 791 L141 964 L212 765Z','#F8CE4E33')
 // gauze
 L([357,42,872,42],ink,6)
 for(let s of [-1,1])G(613+s*170,52,0,[s,1],()=>{
 seq(5,i=>E(i*20-42,-8,8,13,null,0,ink,1.8))
 for(let i=0;i<5;i++){
 let k=i*20-46,d=breath*(50+17*i)+13*wave(.38,i*.42),u=13*wave(.4,i*.27)
 P(`M${k} 0 q${-22-13*breath} 134 ${-d*.28} 282 Q${k+d*1.6} 442 ${k-d*.53} ${626-u} Q${k+9-d*.36} ${652-u} ${k+26-d*.42} ${626-u} Q${k+d*1.67+8} 409 ${k+21-d*.28} 282 Q${k+8-d*.5} 93 ${k+26} 0 Z`,'#FFFFFFCF',i===0?ink:graphite,i===0?2.3:1.6)
 }
 })
 // chair
 G(608,854,-.047+.017*wave(.37)*breath,1,()=>{
 E(-8,23,199,24,'#1C1A1C18')
 P('M-98 -312 Q-29 -355 88 -315 L94 -52 H-86Z',w,ink,4)
 P('M-81 -293 Q-21 -321 71 -299 L76 -123 H-77Z',paper,ink,3)
 seq(18,i=>L([-73+i*8,-163,-55+i*7,-290],faint,1.6))
 for(let x of [-94,83])P(`M${x} -97 l-11 115 h14 l16 -115`,w,ink,4)
 P('M-94 -122 L77 -133 L118 -89 L112 -69 L-106 -54 L-115 -87 Z',w,ink,4)
 L([-114,-86,117,-91],ink,3)
 // folded cloth
 P('M-104 -111 L-46 -117 Q-8 -111 3 -90 L-7 -26 Q-36 -16 -79 -24 L-88 -75Z',y,ink,3)
 seq(7,i=>L([-78+i*10,-23,-73+i*9,-14],ink,2))
 P('M-97 -105 Q-45 -107 -22 -91 L-27 -25',null,ink,1.7)
 })
 })
 G(0,0,0,1,()=>{
 A.actor(0,166-564*travel,451+24*e(0,1.75),3.14,1,'sad',{headTilt:3+8*e(0,2.07),p:e(0,2.13),look2:[.51,.7],item:null})
 })
 }
}
