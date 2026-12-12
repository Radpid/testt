export default {
 name:'L’heure en plus',art:'Nocturne au crayon gras',
 pitch:'Vu du plafond, le lit de garde devient le moyeu d’une horloge dont l’aiguille entame un deuxième tour.',
 colors:['#F8CE4E','#B9B9B4','#F7F7F1','#1C1A1C'],
 cues:[.27,.91,1.66,2.44,3.2,3.91,4.19,4.67],
 draw(c,t,{G,C,L,T,E,R,P,rand,seq,pop,e,wave,actor}){
 const k='#1c1a1c',g='#b9b9b4',y='#f8ce4e',w='#fffffd',paper='#f7f7f1'
 const pi= Math.PI,day=e(.05,3.87),extra=e(3.87,4.73),turn=day*2*pi+extra*pi/12,pulse=pop(3.88,4.47),zoom=e(.16,2.27)
 R(0,0,540,960,paper)
 // Lit vu d’en haut
 G(270,418,-.36+.36*zoom+.02*wave(.4),1.16-.21*zoom,()=>{
 seq(24,i=>G(0,0,i*pi/12-.52*day,1,()=>{
 let h=323+rand(i+9)*229
 G(0,-h,.5*wave(.4,i),.55+.25*wave(.8,i),()=>{
 P('M0 -22 Q0 0 -19 0 Q0 0 0 22 Q0 0 19 0 Q0 0 0 -22Z',i%3===0?y:w,k,2)
 })
 C(-19,-h+55,3,g)
 }))
 // Orbite solaire
 G(0,0,turn,1,()=>G(0,-333,-turn,1,()=>{
 C(0,0,51,y,k,4)
 let night=e(.1,.34,day)-e(.66,.93,day)
 seq(12,i=>G(0,0,pi*i/6+t*.36,1,()=>L([0,-61,0,-88],k,4),1-night))
 if(night>0)G(0,0,0,1,()=>{
 P('M-34 -39 C-51 26 14 54 49 15 Q64 -15 29 -41 Q7 -57 -34 -39',paper,k,4)
 },night)
 }))
 C(0,0,267,w,k,5);E(-2,1,260,261,null,.2,k,1.5)
 c.beginPath();c.arc(0,0,224,pi/2,pi/2+turn)
 c.lineWidth=44;c.strokeStyle=y;c.stroke()
 seq(96,i=>G(0,0,i*pi/48,1,()=>{
 L([0,-250,0,i%4===0?-220:-240],k,i%4===0?3.5:1.55)
 }))
 C(0,0,194,null,g,2)
 // Ventilation de l’oreiller et du drap
 G(0,-1,.014*wave(.4),1,()=>{
 R(-130,-216,260,438,w,43,k,5)
 R(-120,-205,240,415,paper,34,g,3)
 P('M-101 -191 Q-9 -172 100 -193 Q80 -123 106 -38 Q-10 -58 -101 -31 Q-76 -96 -101 -191Z',w,k,3)
 seq(8,i=>L([-84+i*23,-181,-65+i*20,-158],g,1.3))
 c.save();c.beginPath();c.rect(-117,-196,234,395);c.clip()
 actor(0,-5,-89,1.06,1,t<4.8?'sleep':'idle',{view:'front',headTilt:-17+5*wave(.4)+18*extra,armL:[-12,-11],armR:[15,-18],expr:t<4.83?'sleep':'neutral'})
 c.restore()
 G(0,11+5*wave(.4)+10*extra,0,1,()=>{
 P('M-130 -27 Q-48 -6 22 -21 Q72 -31 128 -22 L134 186 Q-31 204 -131 187Z',w,k,5)
 seq(13,i=>L([-109+i*18,37,-110+i*18,177],g,1.1))
 P('M-130 -23 Q-5 -3 129 -25 L136 13 Q53 25 -17 22 Q-88 16 -133 25Z',paper,k,3)
 P('M-85 67 Q-42 40 14 46 M62 156 Q91 153 126 116 M-124 145 Q-80 149 -36 171',null,k,2)
 })
 })
 c.save();c.beginPath();c.rect(-323,-323,646,646);c.ellipse(-5,-94,77,78,0,0,Math.PI*2);c.clip("evenodd")
 G(0,0,turn+pi,1,()=>{
 P('M-7 11 L-8 -182 L-24 -172 L0 -229 L23 -173 L7 -182 L9 11 Z',k,w,2)
 C(0,0,18,y,k,5);C(0,0,6,k)
 })
 c.restore()
 if(extra>.01)G(0,0,pi,1,()=>{
 P('M0 -254 L64 -246 L54 -200 L0 -207 Z',y,k,3)
 seq(6,i=>L([4+i*8,-220,14+i*8,-240],k,2))
 },extra)
 })
 G(270,870,-.087+.021*wave(1),.85+.22*pulse,()=>{
 const time=day<1?Math.floor(day*24):24+(extra>.58?1:0)
 R(-156,-101,312,147,w,27,k,6);R(-134,-84,266,108,y,11,k,3);seq(3,i=>C(99+14*i,35,3,k))
 T(time+' h',0,1,104,k,'Kalam',700)
 L([-118,34,-39,34],k,4)
 })
 }
}
