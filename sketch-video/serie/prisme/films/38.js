export default {
 name:"Un an en filigrane",art:"Guillochis et dorure sur vélin",
 pitch:"Les rubans du diplôme validé se dénouent et déplient les douze mois blancs de l’année de pratique.",
 colors:['#1C1A1C','#F7F7F1','#F8CE4E','#FFFFFF'],
 cues:[.17,.72,1.34,1.93,2.38,2.9,3.54,4.24],
 draw(c,t,A){
 const {R,C,E,P,L,G,T,seq,wave,e,pop}=A
 const k='#1c1a1c',y='#f8ce4e',w='#ffffff',off='#f7f7f1',g='#999994'
 const rise=e(1.63,3.27),spread=e(2.42,4.4)
 R(0,0,540,960,off)
 // Nested lines on the diploma pass behind the portrait.
 G(270,478,-.048+.073*rise,1.09-.12*rise,()=>{
 R(-254,-476,510,959,w,3,k,2)
 seq(4,i=>R(-247+5*i,-468+5*i,496-i*10,939-i*10,null,2,k,i===2?3:1))
 for(let a of [-1,1])for(let b of [-1,1])G(a*233,b*452,0,[-a,-b],()=>{
 seq(9,i=>P('M0 '+i*4+' Q'+(18+i*5)+' '+(121-i*3)+' 105 0',null,g,1))
 P('M0 0 Q33 16 26 67 Q23 23 0 0 Q40 18 73 9 Q37 6 0 0Z',k)
 C(0,0,6,y,k,2)
 })
 })
 G(270,335-123*rise,0,1.23-.39*rise,()=>{
 G(0,0,.081*t,1,()=>{
 seq(28,i=>{
 let pts=[]
 seq(165,j=>{
 let a=j*Math.PI/82,r=200+19*Math.sin(16*a+i*.219+1.4*wave(.21))
 pts.push(r*Math.cos(a),r*Math.sin(a))
 })
 L(pts,i%3?g:k,.78)
 })
 })
 C(0,0,174,w,k,3)
 C(0,0,166,null,y,7)
 C(0,0,156,off,k,2)
 c.save()
 c.beginPath();c.arc(0,0,155,0,Math.PI*2);c.clip()
 A.actor(0,-8,-21,1.39,1,t<1.53?'nod':t<2.63?'turn':'think',{p:t<1.53?e(0,1.5):e(1.55,3.79),expr:t<1.58?'calm':'focused',look2:[.39-.3*rise,.2+.65*rise]})
 c.restore()
 for(let n of [-1,1])G(0,0,0,[n,1],()=>{
 G(0,0,-.045*wave(.55),1,()=>{
 P('M13 180 Q141 163 174 32',null,k,2.7)
 seq(7,j=>G(0,0,-.19-.192*j,1,()=>{
 P('M0 176 Q27 166 32 137 Q5 146 0 176Z',y,k,2)
 P('M8 177 Q33 175 47 197 Q18 199 8 177Z',w,k,2)
 L([7,167,23,149],k,1.1)
 }))
 })
 })
 })
 G(270,606-221*rise,-.04+.04*rise,1-.08*rise,()=>{
 // A folded calendar unfolds from the lower lip.
 G(0,85,0,1,()=>{
 let hf=94
 seq(4,i=>{
 let h=pop(2.16+.38*i,2.84+.38*i)
 let base=0;seq(i,j=>{base+=hf*pop(2.16+.38*j,2.84+.38*j)})
 G(0,base,0,[1,h],()=>{
 R(-204,0,408,hf,i%2?off:w,0,k,3)
 seq(3,j=>{
 let a=j*136-136
 R(a-68,0,136,94,null,0,k,2)
 R(a-66,2,132,34,y)
 T(['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'][i*3+j],a,30,27,k,'Kalam')
 R(a-16,47,32,32,null,3,g,2)
 })
 })
 })
 G(0,405,0,pop(3.43,4.39),()=>{
 L([-150,8,147,8],y,21)
 T('Praxisjahr ?',0,15,37,k,'Kalam')
 })
 })
 for(let q of [-1,1])G(q*165,41,q*(-.1-.22*rise+.1*wave(.5)),[q,1],()=>{
 P('M-28 0 L28 0 C47 94 78 132 34 266 L14 217 L-38 229 Q6 147 -28 0Z',y,k,2.8)
 P('M13 14 Q54 141 27 230 M-16 14 Q24 141 -17 203',null,k,1.7)
 },1-spread)
 P('M-235 -63 Q-197 -71 -190 -85 Q-15 -57 194 -83 Q207 -67 235 -64 L236 82 Q200 77 179 90 Q-31 80 -175 90 Q-208 77 -235 82Z',w,k,4)
 T('Diplom',0,1,68,k,'serif',700)
 L([-192,12,193,12],g,1.5)
 seq(2,i=>{
 let x=-177+i*180,h=pop(.35+i*.65,.89+i*.65)
 R(x-19,32,39,39,off,5,k,2)
 G(x,47,0,h,()=>{
 L([-12,0,-1,12,23,-22],y,15);L([-12,0,-1,12,23,-22],k,5)
 })
 T(i?'Kenntnisse':'Sprache',x+99,61,24,k,'Kalam')
 })
 })
 }
}
