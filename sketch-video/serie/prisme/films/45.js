export default {
 name:'Dans la roue des heures',
 art:'Perspectives mécaniques à la plume',
 pitch:'Une ambulance surgit de l’horloge et le secouriste redresse son volant quand le compteur hebdomadaire bascule de 48 à 49 heures.',
 colors:['#FFFFFF','#1C1A1C','#F8CE4E','#9A9A94'],
 cues:[.17,.71,1.3,1.91,2.38,2.86,3.14,3.84,4.35],
 draw(c,t,A){
 const {R,C,E,P,L,T,G,Q,S,e,m,clamp,rand,seq,pop,wave}=A
 const w='#FFFFFF',paper='#F7F7F1',ink='#1C1A1C',y='#F8CE4E',faint='#D9D9D1',graphite='#9A9A94',pi=Math.PI
 const dash=e(.08,1.85),approach=e(2.07,3.9),swerve=e(1.84,2.68)-e(2.85,3.41),snap=e(2.84,3.02)-e(3.02,3.46),flip=e(2.78,3.12)
 const flash=wave(1.4),steer=.117*wave(.53)+.13*swerve-.076*snap
 R(0,0,540,960,paper)
 // Perspective burst through nested wheels
 G(270+52*wave(.27),423-48*approach,0,1,()=>{
 seq(47,i=>G(0,0,rand(i)*2*pi,1,()=>{
 let r=131+(rand(i+9)*500+t*256)%464
 L([0,r,0,r+rand(i)*189],i%6?faint:ink,i%3?2:4)
 }))
 seq(3,j=>G(0,0,(-.84*t+swerve*.38)*(j===1?-1:1),.31+.52*j+.41*dash+.16*approach,()=>{
 C(0,0,285,null,ink,3)
 C(0,0,238,null,ink,3)
 seq(48,i=>G(0,0,i*pi/24,1,()=>{
 R(-7,-279,14,32,i%4?w:y,1,ink,2)
 if(i%4===0){
 P('M-25 -234 L-4 -87 L5 -87 L25 -234Z',paper,graphite,2)
 L([0,-105,0,-184],faint,3)
 T(i/4||12,0,-197,36,ink,'Kalam')
 }
 }))
 }))
 })
 // drawn asphalt
 P('M-211 985 L248 473 H292 L774 985 Z',w,ink,4)
 for(let s of [-1,1])G(270,475,0,[s,1],()=>{
 seq(9,i=>{
 let d=((t*.76+i/9)%1)**2*613
 L([d*.44,d,d*.48,d*1.1],graphite,2+d*.033)
 })
 })
 // Ambulance approaches head on
 let k=.59+.53*dash+.34*approach+.031*snap
 G(269-45*wave(.44)*(1-approach)+33*swerve,507+39*(1-dash)+3*wave(2.94)-34*approach,-.07*wave(.44)*(1-approach)+.056*swerve-.016*snap,k,()=>{
 E(0,309,244,34,'#1C1A1C28')
 for(let s of [-1,1])G(0,0,0,[s,1],()=>{
 R(133,146,69,166,ink,14)
 seq(9,i=>L([143,231+8*i,191,238+8*i],graphite,2))
 L([188,20,236,-3,241,-49],ink,11)
 R(222,-103,43,87,paper,12,ink,5)
 R(229,-94,8,66,ink,4)
 G(124,-259,0,1,()=>{
 const beam=.5+.5*flash*s
 G(0,-11,0,1,()=>{
 P('M-4 -1 L-100 -235 L-36 -268Z',y)
 P('M14 4 L130 -216 L216 -133Z',y)
 },beam*.56)
 R(-59,-39,118,45,w,13,ink,4)
 R(-48,-34,96,33,y,9)
 R(-43+62*beam,-34,24,31,w,8)
 L([-42,-29,-10,-29],ink,2)
 })
 })
 P('M-208 201 L-200 -17 L-183 -221 Q-182 -253 -144 -255 H144 Q182 -253 183 -221 L200 -17 L208 201Z',w,ink,5)
 P('M-178 -173 Q0 -186 178 -173 L188 74 H-188 Z',ink)
 G(0,0,0,1,()=>{
 const pane='M-163 -157 H163 L176 64 H-176Z'
 P(pane,paper)
 c.clip(new Path2D(pane))
 seq(16,i=>L([-181,54+i*12,105+i*12,-162],faint,1.4))
 // cab, driver and linked steering
 R(-102,-90,182,242,w,32,ink,3)
 R(-76,-137,127,81,faint,21,ink,3)
 let spin=.55*steer-approach*.032,wx=5,wy=108
 const grip=s=>[wx+102*Math.cos(spin+s),wy+102*Math.sin(spin+s)]
 const driver=(opts)=>A.actor(0,5,-63+snap*5,1.12,1,t<2.77?'listen':t<3.36?'shock':'think',{
 view:'front',torsoLean:-steer*5,headTilt:-23*steer+snap*4,expr:t<2.77?'focused':t<3.36?'shock':'worried',p:t<2.77?e(0,2.77):t<3.36?e(2.77,3.33):e(3.36,4.62),
 look2:[.4*wave(.5)-.27*swerve,-.16+.97*e(2.66,3.26)-.88*e(4.09,4.78)],
 targetR:grip(-.72),targetL:grip(pi+.72),wristR:-8,wristL:15,gestureR:'hold',gestureL:'hold',...opts})
 driver({})
 G(wx,wy,spin,1,()=>{
 C(0,0,104,null,ink,13);C(0,0,104,null,graphite,3)
 seq(3,i=>G(0,0,i*pi*2/3,1,()=>P('M-22 0 L-8 -103 H8 L22 0Z',ink)))
 C(0,0,27,w,ink,5);C(0,0,13,y)
 })
 driver({only:'handL'});driver({only:'handR'})
 G(-220+565*e(.7,1.44)+565*e(3.87,4.44)-565*(t>2?1:0),-175,.43,1,()=>{
 R(-34,0,53,338,'#FFFFFF70')
 R(36,0,11,338,'#FFFFFF70')
 })
 })
 R(-158,-230,316,31,y,8)
 R(-32,-244,65,58,w,9,ink,3);R(-7,-237,14,43,ink);R(-21,-223,42,14,ink)
 // paired windscreen wipers
 for(let s of [-1,1])G(0,0,0,[s,1],()=>{
 G(136,65,1.09*(e(.19,.62)-e(.63,1.05)+e(2.35,2.77)-e(2.79,3.18)),1,()=>{
 L([0,0,-73,-12],ink,6)
 L([-32,-11,-143,-14],ink,7)
 C(0,0,5,w,ink,2)
 })
 P('M112 108 L200 97 L201 173 L115 154Z',w,ink,4)
 seq(9,i=>L([128+i*7,115,128+i*7,149],graphite,1.6))
 C(153,133,19,y,ink,3)
 C(153,133,10,w)
 P('M139 135 L164 135 L217 517 L-91 514Z','#F8CE4E32')
 })
 R(-211,197,422,56,faint,14,ink,4)
 R(-172,213,344,22,ink,8)
 // mechanical time register
 G(0,151+snap*9,0,1+.11*approach,()=>{
 R(-105,-68,210,166,w,14,ink,5)
 R(-95,-58,190,103,ink,9)
 T('4',-58,30,91,w,'Kalam')
 G(1,-5,0,[1,Math.max(.018,Math.abs(1-2*flip))],()=>T(flip<.5?'8':'9',0,35,91,flip<.5?w:y,'Kalam'))
 T('h',63,22,57,w,'Kalam')
 R(-84,56,169,26,y)
 T('Ø pro Woche',0,83,29,ink,'Kalam')
 })
 G(130,113,-.23,pop(3.12,3.66),()=>{
 P('M-15 58 Q-43 35 -40 -4 A43 43 0 1 1 5 35Z',y,ink,3)
 T('?',1,19,64,ink,'Kalam')
 },e(3.12,3.52))
 })
 }
}
