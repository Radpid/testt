export default {
 name:'Le train de juillet',
 art:'Locomotive postale à la plume',
 pitch:'Sur la locomotive de 2021, l’enveloppe du 22 juillet arrive dans les mains de l’assistante avant que le train ne dépasse la borne des six mois et atteigne le 31 août.',
 colors:['#FFFFFF','#1C1A1C','#F8CE4E','#9A9A94'],
 cues:[.18,.63,1.04,1.47,1.88,2.29,2.86,3.54,4.14],
 draw(c,t,A){
 const {R,C,E,P,L,T,G,Q,S,e,m,clamp,rand,seq,pop,wave}=A
 const w='#FFFFFF',paper='#F7F7F1',ink='#1C1A1C',y='#F8CE4E',faint='#D9D9D1',graphite='#9A9A94'
 let dec=e(2.07,2.76),launch=e(2.31,3.16)
 let track=465*t-351*Math.max(0,t-2.28)+98*Math.max(0,t-3.59)
 let sway=wave(.6)*13
 R(0,0,540,960,paper)
 seq(31,i=>{
 let r=rand(i),x=712-(r*867+track*(.13+r*.7))%871
 L([x,rand(i+112)*490,x+27+r*105,rand(i+112)*490],faint,1.2)
 })
 // travelling hills
 seq(12,i=>G(700-((i*175+track*.3)%1225),482+81*rand(i),0,1,()=>{
 P('M-159 234 L-44 -110 L-15 -131 L0 -179 L140 168 V272Z',w,graphite,2)
 P('M-49 -99 L-14 -131 L0 -179 L36 -86 L9 -109 L-6 -73 L-20 -115Z',faint,graphite,2)
 seq(13,j=>L([36+j*3,-62+j*8,19+j*3,-47+j*8],graphite,1))
 }))
 seq(9,i=>G(870-((197*i+track)%1430),546,0,1,()=>{
 R(-6,-340,12,621,w,2,ink,3)
 R(-58,-315,116,8,faint,1,ink,2)
 P('M-53 -301 Q39 -245 144 -301 M-53 -287 Q36 -225 145 -287',null,graphite,1.6)
 }))
 // rail bed
 R(0,811,540,149,w,0,ink,3)
 seq(22,i=>G(591-(i*44+track*1.6)%669,833,-.08,1,()=>{
 P('M-16 0 H10 L-22 115 H-60Z',paper,graphite,2)
 L([-48,99,-25,92],graphite,1)
 }))
 R(-6,795,561,29,paper,3,ink,5)
 R(-6,804,561,8,ink)
 // calendar mounted on the roof
 let arrival=[0,.63,1.04,1.47,1.88,2.29,4.14]
 let names=['1. FEB','MÄRZ','APR','MAI','JUNI','22. JULI','31. AUG']
 G(195+sway,147+3*wave(1.63),-.051+.018*wave(1.7),1,()=>{
 R(-133,15,12,163,faint,2,ink,3);R(118,11,12,163,faint,2,ink,3)
 R(-166,-81,336,165,ink,19,ink,4)
 for(let i=6;i>=0;i--){
 let a=i===6?0:e(arrival[i+1]-.31,arrival[i+1])
 if(a===1)continue
 G(-304*a,-200*a,-.6*a,1,()=>{
 R(-174,-91,337,166,w,14,ink,4)
 R(-169,-77,326,25,i===5?y:faint)
 if(i===5)R(-134,-2,253,47,y)
 T(names[i],-4,38,72,ink,'Kalam')
 })
 }
 seq(6,i=>R(i*50-139,-112,17,51,w,8,ink,4))
 })
 // wheel rods
 G(48+sway,728,0,1,()=>{
 seq(3,i=>G(163*i,0,track/68,1,()=>{
 C(0,0,69,ink,w,3)
 C(0,0,58,w,ink,4)
 seq(9,k=>G(0,0,k*.698,1,()=>R(-4,7,8,51,ink)))
 C(0,0,21,y,ink,3)
 }))
 G(34*Math.cos(track/68),34*Math.sin(track/68),0,1,()=>{
 R(-12,-11,353,22,w,11,ink,4)
 seq(3,i=>C(i*163,0,8,ink))
 })
 })
 G(0+sway,3*wave(2.6),.007*wave(2),1,()=>{
 // carriage, assistant and steam
 R(-57,270,381,344,w,10,ink,5)
 R(-15,301,302,299,paper,19,ink,4)
 seq(24,i=>L([114+i*7,397,190+i*4,316],faint,2))
 c.save();c.beginPath();c.rect(-27,266,529,345);c.clip()
 let extend=e(2.57,3.04),read=e(3.04,3.46)
 let drawDriver=(opts)=>A.actor(0,127+dec*32,417,1.49,1,t<2.58?'listen':t<3.12?'reach':'read',{expr:t>2.86?'worried':'focused',item:null,armR:[12+56*extend-42*read,-5+27*extend+65*read+wave(.8)],look2:[.78,-.62+1.24*launch],p:t<2.58?e(0,2.42):t<3.12?e(2.58,3.12):e(3.12,3.81),...opts})
 let actor=drawDriver({gestureR:t<3.08?'palm':'loose'})
 c.restore()
 R(-67,250,416,46,y,15,ink,5)
 seq(25,i=>L([i*13-4,283,i*13+13,259],ink,1))
 seq(5,i=>{
 let u=(t*.99+i/5)%1
 G(420-19*u+26*wave(.35,i),396-290*u,.34*u,.46+u,()=>{
 P('M-32 31 C-65 30 -69 -14 -40 -18 C-40 -58 8 -69 27 -43 C65 -58 91 -6 56 13 Q65 58 -32 31Z',w,ink,2.4)
 },1-u)
 })
 P('M384 530 L379 428 L354 389 H466 L445 428 L437 530Z',ink)
 R(348,376,121,26,y,9,ink,4)
 R(379,443,65,21,w,1,ink,3)
 R(255,482,237,157,w,32,ink,5)
 seq(19,i=>L([321+i*8,610,361+i*6,566],graphite,1.7))
 R(372,496,38,125,y,1,ink,4)
 R(-23,586,520,84,y,11,ink,5)
 R(33,600,202,56,w,6,ink,3)
 T('2021',136,648,58,ink,'Kalam')
 seq(4,i=>C(303+i*51,628,9,w,ink,3))
 // express letter arcs to hand
 G(0,0,0,1,()=>drawDriver({only:'armR',gestureR:t<3.08?'palm':'loose'}),e(2.65,2.98))
 let [hx,hy]=actor.handR
 if(t>2.29)G(m(418,hx+79,launch),m(393,hy-11,launch)-190*Math.sin(Math.PI*launch),-2.7*(1-launch)-.15,.8+.08*launch,()=>{
 R(-92,-52,184,105,w,5,ink,4)
 P('M-91 -49 L0 10 L91 -49Z',y,ink,4)
 L([-88,49,-29,-6],ink,2);L([90,49,32,-6],ink,2)
 C(0,8,12,ink)
 },e(2.29,2.5))
 // Fingers behind the paper, thumb folding over the edge.
 const angle=Math.atan2(hy-actor.wristR[1],hx-actor.wristR[0])
 G(0,0,0,1,()=>{
 c.clip(new Path2D(`M${hx-26} ${hy-20}h20l5 36h-23Z`))
 drawDriver({only:'handR',gestureR:'loose'})
 },e(3.08,3.15))
 G(hx,hy,angle-.21*(1-e(3.08,3.2)),1,()=>{
 P('M-16 -9 Q-12 -13 -3 -12 L13 -14 Q21 -14 19 -8 Q18 -5 11 -3 L3 1 Q1 4 -3 5 L-12 5',w)
 P('M-16 -9 Q-12 -13 -3 -12 L13 -14 Q21 -14 19 -8 Q18 -5 11 -3 L3 1 Q1 4 -3 5',null,ink,3)
 P('M8 -10 Q10 -7 15 -8 M-1 -8 L1 -7',null,graphite,1.3)
 },Number(t>=3.08))
 })
 // elapsed threshold marker
 G(704-431*e(3.14,3.62)-487*e(3.98,4.39),785,0,1,()=>{
 R(-15,-74,30,276,w,2,ink,4)
 R(-114,-70,228,86,w,15,ink,5)
 R(-91,-41,183,27,y)
 T('6 Monate',0,-2,47,ink,'Kalam')
 })
 }
}
