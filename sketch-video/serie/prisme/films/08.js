export default {
 name:'L’envol du cliché',art:'Pliage au feutre noir',
 pitch:'Des photos anonymes jaillissent du téléphone en cigognes de papier avant de disparaître sous la lettre de licenciement.',
 colors:['#1C1A1C','#F7F7F1','#F8CE4E','#B9B9B4'],
 cues:[.12,.54,1.08,1.61,2.13,2.88,3.2,3.82,4.27],
 draw(c,t,{G,C,L,T,E,R,P,rand,seq,pop,e,wave,actor,clamp}){
 const k='#1c1a1c',g='#b9b9b4',y='#f8ce4e',w='#fffffd',paper='#f7f7f1'
 const share=e(.33,1.14),shock=e(2.07,2.55),del=e(2.59,3.18),notice=pop(3.43,4.26)
 R(0,0,540,960,paper)
 // Échos d’un réseau
 G(367,548,0,1,()=>{
 seq(9,i=>{
 let r=86+((t*.53+i/9)%1)*574
 C(0,0,r,null,g,i%2?1:1.75)
 G(0,0,i*1.77+t*.29,1,()=>C(0,-r,6+3*wave(.63,i),w,k,1.5))
 })
 },.36+.5*share-.61*del)
 const x=370+9*share-20*del+5*wave(.63),z=669-55*share+99*del+4*wave(.42)
 const a=-.14+.27*share-.36*del,scale=.78+.12*share
 const grip=79+68*share*(1-del)
 const targetR=[x-(111*Math.cos(a)+grip*Math.sin(a))*scale,z-51+(grip*Math.cos(a)-111*Math.sin(a))*scale]
 const nurse=only=>actor(0,143-27*shock,467+36*del,1.97,1,t<2.1?'read':t<3.19?'shock':'sad',{only,targetR,expr:t<2.11?'smile':t<3.18?'shock':'sad',item:null,p:shock,armR:[24+8*share-12*del,78+12*share+6*shock-16*del],gestureR:'hold',headTilt:12-25*share+28*del,look2:[1,.8-1.6*share+1.31*del]})
 nurse()
 G(x,z-51,a,scale,()=>{
 R(-124,-209,248,430,k,39,k,5);R(-123,-217,241,426,w,34,k,5)
 R(-104,-181,204,348,paper,14,k,3)
 R(-35,-204,64,10,k,8);C(45,-199,5,k)
 C(-1,187,13,w,k,3)
 if(del<1){
 seq(3,i=>G(148*del,61*del-4*i,-.058*i+del,1-del,()=>{
 R(-83,-144,166,196,w,2,k,3)
 R(-69,-129,138,135,paper,0,g,2)
 // Deux chaussons, sans portrait
 seq(2,j=>G(j?24:-25,-62,j?.3:-.2,.92,()=>{
 P('M-21 -48 L19 -48 L20 6 C51 2 60 41 25 43 H-5 Q-26 42 -21 19Z',y,k,3.5)
 R(-25,-55,49,21,w,6,k,3)
 L([-19,-10,17,-9],k,2)
 }))
 }))
 }
 G(0,108+9*wave(1.7),0,.86+.18*shock,()=>{
 if(t<2.2){
 P('M-16 29 V-4 H-44 L0 -47 L44 -4 H16 V29Z',y,k,4)
 } else {
 P('M-31 -26 H31 L25 39 H-25Z',y,k,4)
 L([-41,-36,41,-36],k,6);L([-11,-47,11,-47],k,5)
 seq(3,i=>L([-14+i*14,-12,-12+i*12,24],k,3))
 }
 })
 })
 nurse('handR')
 // Décollage et repli des images dans le téléphone
 seq(3,i=>{
 let u=e(.34+i*.42,1.57+i*.39)*(1-e(2.44+i*.08,3.04+i*.07))
 if(!u)return
 let track=Math.sin(u*Math.PI)
 let bx=x+u*(362-x-i*128)+33*track+14*wave(.6,i)*u,bz=z-108-u*(z-255-i*88)-21*track
 G(bx,bz,-1.23+.98*u+.11*wave(1,i),u*(.96-.13*i),()=>{
 G(0,0,.15,[1,.65+.43*wave(1.9,i)],()=>P('M-47 -7 L-85 -100 L42 -20Z',paper,k,3))
 P('M-133 -53 L-51 -19 L45 -24 L76 -94 L109 -77 L140 -44 L95 -63 L70 -5 L8 33 L-49 14Z',w,k,4)
 P('M45 -24 L-49 15 L8 33 L70 -5Z',y,k,2.5)
 L([47,-24,67,-6,96,-65],k,1.5)
 L([-80,-24,-27,-12],k,1.5)
 G(-33,4,.09,[1,.39+.54*wave(1.9,i+.51)],()=>{
 P('M0 0 L-45 125 L88 -20Z',y,k,4)
 L([0,0,-33,110,24,0],k,2)
 })
 })
 })
 if(notice>.01)G(383,-284+852*notice,-.46+.39*notice+.03*wave(1),1,()=>{
 R(-128,-190,256,376,w,2,k,5)
 T('Kündigung',0,-110,42,k,'Kalam',700)
 seq(7,i=>L([-98,-73+28*i,44+55*rand(i),-72+28*i],g,3))
 G(0,37,.29,pop(4.09,4.57),()=>{
 C(0,0,83,y,k,5);C(1,-2,72,null,k,1.5)
 L([-36,-36,37,33],k,15);L([-33,33,33,-34],k,12)
 })
 })
 }
}
