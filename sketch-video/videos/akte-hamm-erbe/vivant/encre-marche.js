// Les appuis sont définis sur la route. Seule la jambe libre change de place.
// Le bassin ralentit avant le dernier pas, le regard repart vers la maison.
function marche(c,A,t){
 const {G,P,R,E,L,m,e}=A,{PI,sin,cos,sqrt,max,min}=Math
 const p=max(0,min(6,(t-5.22)/.555)),pas=62,k=.866
 const avance=pas*(min(4,p)+(p>4?1-(6-p)**2/4:0))
 const halte=e(7.98,8.75),assis=e(8.69,9.42),poids=1-halte
 const X=29+k*avance
 const bob=(5.1*sin(2*PI*p+.74)-2*cos(PI*p))*poids+5*assis
 const Y=790-k*(633-bob),osc=cos(PI*p)*poids
 const noir='#1a191b',papier='#fffef9'
 const jambe=(proche)=>{
   const i=proche?0:1,h=2*Math.floor((p-i)/2)+i,r=p-h
   // La chaussure pivote sur la pointe au départ et sur le talon à l'arrivée.
   const pose=j=>pas*(j+.49-(j>=5?.49:0)-(j===6?1:0))
   const u=clamp((r-1.08)/.92),levier=sin(PI*u)
   const poidsPied=proche?1:-1
   const x=m(pose(h),pose(h+2),e(.02,.94,u))-avance-36*poidsPied
   const angle=(.26*e(.86,1.31,r)*(1-e(1.31,1.72,r))-.16*(e(1.52,1.9,r)+1-e(0,.27,r)))*poids
   const sol=633+7*poidsPied-bob
   const y=sol-22*levier-28*max(0,-angle)-66*max(0,angle)
   const hanche=-36*poidsPied
   const genou=hanche*.48+x*.52+16+31*levier+1.6*bob
   const mi=(y+313)/2-12*levier
   function ombre(){E(x+18,sol,55-11*levier,5,levier>.5?'#16171a26':'#17171963')}
   function dessin(){
     G(x,y,angle,1,()=>{
       P('M-25 -45L16 -45 Q22 -27 43 -23 Q68 -22 69 -8 Q70 -1 46 0 H19 L10 -5 L8 0 H-28 Q-31 -26 -25 -45Z',noir,noir,3)
       P('M-24 -9 L5 -9 Q17 -13 26 -8 Q45 -5 64 -11 M25 -22L30 -26 M32 -19L37 -23',null,papier,1.8)
       P('M48 -18Q59 -19 61 -14L47 -16Z',papier)
     })
     G(genou,mi,0,1,()=>{
       const h=hanche-genou,a=x-genou,b=y-mi-31,v=321-mi
       const coupe=`M${h-36} ${v} Q${h-44} -65 -35 -10 L-30 0 Q-38 8 -35 20 L${a-30} ${b-7} L${a-31} ${b} Q${a} ${b+6} ${a+31} ${b} L${a+27} ${b-10} Q31 41 35 13 Q40 -5 29 -21 L${h+37} ${v}Z`
       P(coupe,proche?'#d9d8d2':'#a9a9a6',noir,3.8)
       c.save();c.clip(new Path2D(coupe))
       for(let j=-210;j<240;j+=9)L([j+124,-200,j-124,200],'#22222391',1.45)
       P(`M${h-46} ${v}L-35 22L${a-30} ${b}L${a-18} ${b}L-23 22L-6 10L-27 9L-17 1L-26 -5L${h-18} ${v}Z`,'#16161746')
       c.restore()
       P(`M-28 0L-5 4 M-28 12L2 7 M19 15L${a+12} ${b-17} M${a-25} ${b-7}Q${a} ${b-2} ${a+25} ${b-7}`,null,noir,1.9)
     })
   }
   return {ombre,dessin}
 }
 const avant=jambe(true),derriere=jambe(false)
 G(X,Y,0,k,()=>{
   E(1,633-bob,159,13,'#16151724')
   derriere.ombre();avant.ombre()
   derriere.dessin();avant.dessin()
 })
 // La canne accompagne le pied opposé. Le manche reste dans la paume
 // et l'embout pivote autour d'un point fixe jusqu'à la reprise.
 const cycle=min(3,2*Math.floor((p-1)/2)+1)
 const d=e(cycle+1.18,cycle+2,p),lift=25*4*d*(1-d)
 const tip=154+pas*(cycle+2*d)-avance
 const hand=112+15*osc+8*assis
 const haut=633-bob+8-lift-sqrt(305**2-(tip-hand-16)**2)
 const lean=-.036-.012*osc+.026*halte-.032*assis
 const dr=acteur(c,A,'fermier',t,X+594*k*sin(lean+.0065*sin(2.88*t+.03)),Y,k,1,{
   lean,tilt:.16+.032*osc-.26*e(7.2,7.99)+.39*assis,
   turn:.83-.47*e(7.82,8.83),swing:-.58*osc,blinks:[6.24,7.73,8.99],
   brow:.58*halte-1.2*assis,tension:.66*assis,
   eye:[.94-.98*e(8.05,8.43),.67-1.32*e(7.13,7.32)+1.57*e(8.62,8.79)],
   main:{x:X+hand*k,y:Y+haut*k,a:.16,pose:'poing',flex:1},
   autre:{x:X+(72+44*osc)*k,y:Y+(310-21*osc**2)*k,a:.91-.22*osc,pose:'poing',bend:1,flex:.74}
 })
 dr.base()
 G(X,Y,0,k,()=>{
   E(tip,641-bob,14,4,'#19191a55')
   G(hand+16,haut,-Math.asin((tip-hand-16)/305),1,()=>{
     P('M-44 -9 H-9 Q6 -10 6 8 L5 299 H-5 L-6 13 Q-6 5 -15 5 H-44 Q-55 -2 -44 -9Z',noir,noir,2)
     L([2,10,2,286],papier,1.6)
     R(-8,290,16,15,noir,3);R(-7,28,14,10,'#f8ce4e',1,noir,2)
   })
 })
 dr.avant();dr.pouce()
}
