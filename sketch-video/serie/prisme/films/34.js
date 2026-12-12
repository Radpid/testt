export default {
 name:"L’angle mort",art:"Op art au crayon",
 pitch:"Le tourniquet des dossiers opératoires se vide en huit temps et révèle les emplacements des comptes rendus manquants.",
 colors:['#1C1A1C','#F7F7F1','#F8CE4E','#FFFFFF'],
 cues:[.28,.96,1.56,2.18,2.49,2.83,3.21,3.73,4.38],
 draw(c,t,A){
 const {R,C,E,P,L,G,T,seq,wave,e,m,pop}=A
 const black='#1c1a1c',bone='#ffffff',hot='#f8ce4e',lilac='#f7f7f1'
 const open=e(.27,1.71),shock=e(1.97,3.44),close=.19*e(4.37,5)
 R(0,0,540,960,bone)
 G(270,331,0,.975,()=>{
 seq(49,i=>C(0,0,7+i*14+7*wave(.35),null,"#bbbbba",1.3))
 seq(48,i=>C(31*wave(.4),27*wave(.49,1),10+i*14,null,"#9f9f9f",1.1))
 C(0,0,263,bone,black,4)
 G(0,0,t*.085,1,()=>seq(72,i=>G(0,0,i*Math.PI/36,1,()=>P('M0 0 L-5 -258 H5Z',black))))
 C(0,0,236,hot,black,8)
 // The empty report slots remain after the folder covers fly out.
 G(0,0,.08*wave(.52)+open*2.35+shock*.8+close*3.13,1,()=>{
 seq(8,i=>G(0,0,i*Math.PI/4+.395,1,()=>{
 R(-61,-245,122,151,bone,3,black,4)
 c.setLineDash([6,7]);R(-49,-230,98,118,null,1,black,2);c.setLineDash([])
 L([-23,-172,23,-172],black,9)
 },open))
 seq(8,i=>{
 const lag=i*.057,f=e(.16+lag,1.19+lag),vanish=e(2.04+.182*i,2.5+.182*i)
 G(0,0,(i*Math.PI/4+.395)*f-.038*(7-i)*(1-f),1,()=>{
 let s=m(2.07,1,f)
 G(0,m(0,-166,f)-640*vanish,-.65*vanish,[s*(1+.1*Math.sin(vanish*Math.PI)),s],()=>{
 P('M-65 -74 H-37 L-29 -88 H30 L42 -74 H64 V83 H-65Z',i%2?lilac:hot,black,4)
 let hinge=pop(1.26+lag,1.97+lag)
 R(-55,-64,108,137,bone,0,black,2)
 T('OP',-21,-34,23,black,'monospace')
 R(9,-51,31,20,black)
 seq(2,j=>C(-48,3+j*28,3,black))
 c.setLineDash([5,4]);R(-36,-16,75,69,null,1,black,2);c.setLineDash([])
 T('?',0,37,44,hot,'serif')
 G(0,72,0,[1,1-hinge*.96],()=>{
 P('M-64 9 L-64 -133 L-13 -133 L3 -119 H63 V11Z',i%2?hot:lilac,black,4)
 T('OP',0,-44,64,black,'monospace')
 seq(4,j=>L([-37,-30+6*j,37,-30+6*j],black,3))
 })
 })
 })
 })
 })
 G(0,0,0,pop(.88,1.63)*(1+.63*shock)*(1-close),()=>{
 C(0,0,106,bone,black,6)
 C(0,0,98,null,black,2)
 G(0,0,t,1,()=>seq(24,j=>G(0,0,j*Math.PI/12,1,()=>L([0,-88,2,-80],black,2))))
 R(-55,18,110,24,hot)
 T(shock<.5?'?':'8',0,48,128,black,'Kalam')
 })
 })
 G(0,0,0,1,()=>{
 let slide=e(1.43,2.51)
 R(-5,889,555,90,bone,3,black,4)
 A.actor(1,241-115*slide,705+20*slide,1.68-.14*slide,1,t<1.46?'read':t<2.32?'shock':'think',{look2:[slide*.85,-.95+.75*slide],expr:'worried',headTilt:-8+6*wave(.43)})
 A.actor(0,738-325*slide,748-24*slide,1.62,-1,t<3?'walk':'explain',{p:t<3?slide:e(3,5),expr:'focused',look2:[.82,t<3?-.79:-.22],armR:[1+6*wave(.55),21+54*e(3,3.8)]})
 })
 }
}
