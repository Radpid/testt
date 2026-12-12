export default {
 name:"Un reflet sans nom",art:"Polar dentaire au stylo technique",
 pitch:"Le miroir du dentiste agrandit les trois mauvaises notes puis remonte jusqu’au cadenas du compte anonyme.",
 colors:['#1C1A1C','#F7F7F1','#F8CE4E','#FFFFFF'],
 cues:[.17,.54,1.04,1.89,2.52,3.04,3.89,4.52],
 draw(c,t,A){
 const {R,C,E,P,L,G,T,seq,wave,e,pop}=A
 const k='#1c1a1c',y='#f8ce4e',w='#ffffff',off='#f7f7f1',g='#999994'
 const pull=e(1.11,1.9),reveal=e(3.21,4.3),shake=Math.exp(-100*(t-1.11)**2)
 R(0,0,540,960,off)
 G(0,-38*pull,0,1,()=>{
 seq(18,i=>{
 let b=29*i+8*wave(.24)
 P('M-3 '+b+' l570 -38 v12 l-570 38Z',w,g,1.3)
 })
 L([41,-10,41,430,449,417,449,-14],k,4)
 G(27,11,.17+.05*wave(.56),1,()=>{
 L([0,18,98,156],k,27);L([0,18,98,156],w,21)
 L([32,23,134,157],k,3)
 C(0,18,22,w,k,4)
 R(35,128,134,83,off,24,k,4)
 E(102,202,68,31,w,0,k,3)
 E(102,205,44,21,y,0,k,3)
 seq(8,i=>L([60+i*10,155,68+i*10,143],g,1.4))
 })
 })
 G(119,231,.15,1,()=>{
 P('M-6 26 H8 L224 680 H-351Z','#f8ce4e30')
 })
 A.actor(0,346-51*pull+43*reveal,218+6*shake-23*pull,2.14-.21*pull,-1,t<1.17?'shock':t<3.12?'think':'sigh',{p:t<1.17?e(0,1.17):t<3.12?e(1.17,3.12):reveal,look2:[.78-.63*pull+.65*reveal,.85],headTilt:6+5*wave(.3),expr:t<1.45?'shock':'focused'})
 G(269,688-66*pull,-.048+.073*reveal+.018*shake,1+.07*pull,()=>{
 // The same artwork is rendered twice across the edge of the mirror.
 function screen(){
 R(-242,-246,484,496,w,14,k,4)
 R(-242,-246,484,55,off,12,k,3)
 seq(3,i=>C(-211+23*i,-218,6,i===0?y:w,k,2))
 R(-107,-230,249,21,w,8,g,2)
 L([169,-220,190,-220,181,-230,190,-220,183,-211],k,3)
 C(-146,-114,59,y,k,3)
 G(-147,-113,-.16,.77,()=>{
 P('M-4 -40 C-56 -73 -63 -12 -41 7 Q-36 56 -18 50 Q-6 12 0 15 Q9 12 19 50 Q35 57 42 3 C64 -37 36 -67 -4 -40Z',w,k,4)
 P('M-27 -25 Q-25 -37 -14 -29 M-13 -44 L11 -33',null,k,2)
 })
 R(-52,-159,125,17,k,3)
 seq(2,i=>R(-52,-126+23*i,110-23*i,6,g,3))
 G(119,-114,0,1,()=>{
 R(-21,-37,42,52,null,20,k,8)
 R(-34,-11,68,53,y,7,k,4)
 C(0,10,7,k);L([0,12,0,24],k,6)
 })
 seq(3,i=>{
 let v=pop(-.1+.57*i,.22+.57*i)
 let b=17+i*80
 L([-201,b-39,199,b-39],g,1.5)
 G(-149,b,0,.92,()=>{
 if(!i){L([-21,0,21,0],k,14);L([0,-21,0,21],k,14)}
 if(i===1){P('M-22 8 Q-31 -26 0 -21 Q28 -23 23 0 Q23 19 6 18 L-9 27 L-7 16Q-20 15 -22 8Z',w,k,3);L([-9,-6,9,-6,-9,-6],k,3)}
 if(i===2){C(0,0,23,w,k,3);L([0,-15,0,1,12,6],k,4)}
 })
 seq(5,j=>T(j+1,-72+39*j,b+10,25,g,'Kalam'))
 G(146,b,-.12*(1-v),v,()=>{
 C(0,0,32,y,k,2)
 T('6',0,20,53,k,'Kalam')
 })
 })
 }
 R(-253,-259,506,524,off,23,k,5)
 R(-295,254,590,230,w,18,k,4)
 seq(4,i=>seq(10,j=>R(-264+54*j,281+i*40,44,29,off,4,k,2)))
 screen()
 let inLens=pop(1.17,1.98)
 let px=-185+328*inLens+4*wave(.73)-28*reveal,py=419-404*inLens+84*e(1.94,2.33)+79*e(2.51,2.96)-291*reveal
 let z=1.77+.28*reveal,r=88+21*reveal
 G(px,py,0,1,()=>{
 G(0,0,.49+.22*wave(.38),1,()=>{
 R(-11,r-20,22,131,off,7,k,3)
 R(-22,r+80,44,430,w,15,k,4)
 seq(42,j=>L([-18,r+103+8*j,18,r+89+8*j],g,1.2))
 R(-23,r+111,46,22,y,6,k,3)
 })
 C(2,8,r+9,off,k,5)
 C(0,0,r+6,w,k,3)
 c.save()
 c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.clip()
 G(-px*z,-py*z,0,z,screen)
 P('M-140 34 L34 -142 L53 -126 L-123 51Z','#ffffffaa')
 P('M-117 66 L65 -118 L71 -112 L-111 73Z','#ffffffaa')
 c.restore()
 C(0,0,r,null,k,3)
 })
 })
 }
}
