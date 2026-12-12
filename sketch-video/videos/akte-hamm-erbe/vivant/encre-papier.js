function signature(c,A,t){
 const {R,G,C,L,T}=A
 G(40,54,0,1,()=>{
   R(-1,-3,302,7,'#fffffa',3,chine,1.9)
   R(1,-1.7,t/duree*298,4.4,beurre,2)
   C(2+297*t/duree,.6,5.1,beurre,chine,1.7)
   R(323,-16,112,31,'#fffffa',15,chine,1.8)
   C(339,0,11,beurre,chine,1.5)
   L([334,0,344,0],chine,3.3);L([339,-5,339,5],chine,3.3)
   T('@dr.aguilo',389,5.6,15,chine,'Kalam',700)
 })
}
function questionFerme(c,A,t){
 const {G,R,T,L,pop,e}=A
 if(t>1.91||window.couv)return
 const b=e(1.48,1.89)
 G(262,123-69*b,-.046+.061*b,.92+.08*pop(0,.27)-.21*b,()=>{
   R(-176,-31,360,68,chine,4)
   R(-181,-37,360,68,beurre,4,chine,3)
   c.direction='rtl'
   T('أرض للطبيب؟',0,13,51,chine,'Lalezar')
 },1-b)
}
function afficheEncre(c,A){
 const {G,R,T,L,P,seq}=A
 const bord=new Path2D()
 bord.moveTo(-2,603)
 for(let i=0;i<55;i++)bord.lineTo(i*11-6,600-13*A.rand(i))
 bord.lineTo(580,997);bord.lineTo(-2,997);bord.closePath()
 c.fillStyle=chine;c.fill(bord);c.strokeStyle=beurre;c.lineWidth=7;c.stroke(bord)
 G(267,694,-.045,1,()=>{
   c.direction='rtl';T('أرض للطبيب؟',0,20,76,'#fff','Lalezar')
   L([-188,40,177,40],beurre,5)
 })
 G(270,127,-.043,1,()=>{
   R(-189,-45,378,91,beurre,3,chine,3)
   T('250 000 €',0,23,70,chine,'Plex')
 })
 G(270,585,.015,1,()=>{
   R(-98,-22,196,44,beurre,3,chine,2.4)
   T('A K T E   /   1 0',0,9,24,chine,'Plex')
 })
}
function ancreEncre(c,A,label,at,end,j){
 const {G,R,T,L,Q,e}=A
 const a=e(at-.15,at+.24),p=a*(1-e(end-.24,end))
 if(p<.002)return
 c.save()
 const ratio=c.canvas.width/540
 c.setTransform(ratio,0,0,ratio,0,0)
 c.font='700 18px Plex'
 const w=c.measureText(label).width+33
 G(j===11?451-w:43-61*(1-p),103,-.022,1,()=>{
   R(-3,-22,w,35,chine,1.2)
   R(-3,-22,4,35,beurre)
   T(label,13,2,18,'#fff','Plex',700,'left')
   L([0,13,(w-5)*a,13],beurre,1.2)
 },p)
 c.restore()
}
