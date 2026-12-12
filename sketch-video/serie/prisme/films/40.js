export default {
 name:'Les heures de veille',
 art:'Horlogerie alpine au trait',
 pitch:'Au cœur du coucou, l’aide-soignante se réveille tandis que deux pétales tombent et que le balancier affiche vingt-deux heures.',
 colors:['#F7F7F1','#1C1A1C','#F8CE4E','#9A9A94'],
 cues:[.3,.83,1.34,2,2.38,2.93,3.55,4.24,4.72],
 draw(c,t,A){
 const {R,C,E,P,L,T,G,Q,S,e,m,clamp,rand,seq,pop,wave}=A
 const navy='#1C1A1C',aqua='#FFFFFF',pink='#D9D9D1',honey='#F8CE4E',ice='#F7F7F1',berry='#1C1A1C',lug=e(.25,.91)-e(4.44,4.96),phase=wave(.6)
 R(0,0,540,960,Q(0,0,0,920,'#F7F7F1','#FFFFFF',pink))
 G(395-145*t/5,158-42*wave(.1),0,1,()=>{
 C(0,0,228,S(0,0,228,'#F8CE4E40','#F8CE4E00'))
 C(0,0,90,honey,navy,3)
 C(22,-13,70,'#F7F7F1')
 })
 seq(59,i=>G(540*rand(i),480*rand(i+97),.2,1.4+wave(.8,i),()=>P('M0 -5 L.8 -1 L3 0 L1 1 L0 5 L-1 1 L-3 0 L-1 -1Z',navy)))
 seq(3,j=>seq(10,i=>G(60*i-20+wave(.2)*8*j,540+j*135+55*wave(.2,i*3),wave(.2,i)*.02,.65+rand(177*i+j),()=>{
 P('M0 -94 L-23 -20 L-11 -24 L-39 38 L-25 34 L-55 107 L-36 104 L-73 198 L-35 190 L-85 269 L-80 530 H80 L85 269 L35 190 L73 198 L36 104 L55 107 L25 34 L39 38 L11 -24 L23 -20Z',['#EEEEEA','#D9D9D1','#FFFFFF'][j], '#9A9A94',1.5)
 })))
 G(270,330+8*wave(.2)+106*(1-e(.86,1.94)),.016*phase,1+.49*(1-e(.86,1.94))+.03*lug,()=>{
 // pine cone weights & filigree chains
 for(let s of [-1,1])G(141*s,219+24*s*phase,.04*s*wave(.6),1,()=>{
 seq(15,i=>E(0,i*12,6,9,null,0,honey,2))
 P('M0 162 Q-66 223 0 285 Q66 223 0 162Z',berry,navy,6)
 seq(6,i=>P(`M-23 ${196+i*12}l23 13 23 -13`,null,pink,4))
 })
 G(0,110,.262*phase,1,()=>{
 R(-10,30,20,325,honey,4,navy,5);R(-5,40,5,308,ice)
 G(0,354,0,1+.08*wave(.6),()=>{
 C(0,7,90,berry,navy,4)
 C(0,0,89,honey,navy,4)
 C(0,0,75,ice,berry,2)
 T(''+(24-(t>2?1:0)-(t>2.93?1:0)),0,15,76,navy,'Georgia')
 T('h',0,52,39,berry,'Georgia')
 })
 })
 // painted housing
 P('M-196 -102 L0 -264 L196 -102 V200 Q176 288 74 298 L0 349 L-74 298 Q-176 288 -196 200Z',ice,navy,4)
 P('M-176 -99 L0 -238 L176 -99 V176 Q151 287 0 317 Q-151 287 -176 176Z',aqua,navy,2)
 seq(18,i=>L([-130+i*12,232,-72+i*12,174],'#9A9A94',1.5))
 for(let s of [-1,1])G(0,0,0,[s,1],()=>{
 P('M0 -299 L240 -116 Q224 -45 181 -90 Q178 -44 133 -78 Q116 -50 84 -106 L0 -176Z',aqua,navy,4)
 L([0,-270,213,-105],navy,15);L([0,-270,213,-105],honey,9)
 seq(6,i=>G(22+34*i,-223+i*26,.59,1,()=>E(0,0,9,13,ice,0,navy,2)))
 seq(6,i=>G(151,6+i*45,.17*wave(.6,i),1,()=>{
 P('M0 10 C-28 -18 -3 -20 0 -7 C4 -19 25 -15 0 10Z',i%2?pink:honey)
 }))
 })
 C(0,-242,24,berry,navy,4)
 P('M0 -261 L6 -249 L19 -242 L6 -236 L0 -223 L-6 -236 L-19 -242 L-6 -249Z',ice)
 // doors & the call bell
 const arch='M-89 28 V-77 A89 89 0 0 1 89 -77 V28 Z'
 P(arch,navy,honey,10)
 G(0,14,0,1,()=>{
 c.clip(new Path2D('M-89 14 V-91 A89 89 0 0 1 89 -91 V14 Z'))
 let wobble=.2*wave(.6)*e(1.3,1.87)*(1-e(2.1,2.9))
 G(0,-81+161*(1-lug),wobble,1,()=>{
 A.actor(0,-7,0,1.01,1,t<1.98?'sleep':t<2.95?'shock':'sigh',{p:t<1.98?e(.11,1.81):t<2.95?e(2,2.34):e(2.94,4.19),look2:[.22,.72]})
 })
 })
 for(let s of [-1,1])G(89*s,0,0,[s*(1-1.6*lug)||.001,1],()=>{
 P('M-90 25 V-165 A88 88 0 0 1 0 -77 V25Z',aqua,navy,6)
 P('M-44 -95 L-25 -50 L-44 -4 L-63 -50Z',honey,navy,4)
 })
 R(-112,23,224,16,honey,8,navy,5)
 G(0,167,0,1,()=>{
 C(0,0,126,ice,navy,4)
 C(0,0,79,aqua,navy,3)
 seq(24,i=>{
 const turn=i*Math.PI/12,fall=i===15?e(2,2.84):i===8?e(2.93,3.85):0
 G(fall*(i===15?-178:162),fall*351,turn+fall*4,1,()=>{
 E(0,-100,9,17,fall>0?pink:honey,0,navy,2.4)
 },1-fall)
 })
 G(0,0,t*2.514,1,()=>P('M0 22 L-11 -22 L0 -73 L11 -22Z',ice,navy,4))
 G(0,0,t*.628,1,()=>P('M0 17 L-9 -31 L0 -57 L9 -31Z',berry,navy,4))
 C(0,0,11,honey,navy,3)
 })
 })
 }
}
