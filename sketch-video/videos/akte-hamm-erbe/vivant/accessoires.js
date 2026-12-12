function accessoire(c,A){
 const {G,R,P,Q,C,E,L,T,seq,rand,S,e}=A
 const or=beurre,w='#fffdf3',n='#211f20'
 const angle=(x,y,a,u,v)=>[x+Math.cos(a)*u-Math.sin(a)*v,y+Math.sin(a)*u+Math.cos(a)*v]
 function feuille(x,y,a,k=1,type='plan',courbe=0){
   if(!arguments[6]){ const take=(side,amount=1,twist=0)=>{ const [X,Y]=angle(x,y,a,-side*(92*k-14),12*k);return {x:X,y:Y,pose:"pince",a:side*a+twist,flex:amount} };return {draw:()=>feuille(x,y,a,k,type,courbe,true),take} }
   const ombre='M-92 -79L92 -79 L92 67 Q0 '+(71+courbe)+' -92 67Z'
   G(x,y,a,k,()=>{
     G(-2,6,.01,1,()=>P(ombre,'#0e0e0e6f'))
     G(3,-4,.022,1,()=>P(ombre,'#dcd5c6',n,1.3))
     P(ombre,Q(-92,0,92,3,'#ccc6b8','#fffcf2','#f4f0e2','#fffef6','#dbd6c7'),n,1.6)
     L([-85,-72,84,-72,84,59,-85,59,-85,-72],'#504d4799',.7)
     if(type==='plan'){
       G(0,-10,0,1,()=>{
         R(-76,-50,152,90,'#d6d3c6',0,'#4e4b46',1)
         const parcelle='M-67 -2L-15 -28 L50 -7 L-3 32Z'
         c.save();c.beginPath();c.rect(-76,-50,152,90);c.clip()
         seq(55,i=>L([-135+i*4,-50,9+i*4,50],i%7===0?'#544f47':'#867e71',i%7===0?1.1:.48))
         P('M-80 -1L-14 -34L80 0M-13 43L63 -11L77 -32',null,w,5)
         P(parcelle,or,n,1.2)
         c.save();c.clip(new Path2D(parcelle))
         seq(40,i=>L([-116+i*6,-40,-10+i*6,33],'#b1872e',.6))
         c.restore()
         G(16,-19,-.04,.7,()=>{
           P('M-23 2L-23 -20L-9 -32L9 -21V10Z',w,n,1)
           P('M-9 -32L36 -39L54 -23L9 -21Z',n,n,1.6)
           P('M9 -21L54 -23V-3L9 10Z','#aaa398',n,1)
           R(-12,-13,10,19,n);R(22,-12,8,7,n);R(37,-15,6,6,n)
         })
         c.restore()
       })
       R(-71,41,44,3,n)
       seq(14,i=>R(-71+i*4,47,1.3,i%4?4:7,n))
       T('2,3 ha',30,53,18,n,'serif')
     }else{
       const titre=({refus:'Pflegeheim',dette:'Mahnung',demande:'Forderung',volonte:'Testament',jugement:'Urteil'})[type]
       T(titre,0,-38,22,n,'serif');L([-71,-30,71,-30],n,1)
       if(type==='refus'){
         P('M-32 31 V0 L0 -20 L32 0 V31Z',w,n,2)
         P('M-43 5L0 -23 L43 5 Z',n)
         R(-7,12,14,19,n);R(-25,10,9,10,or,0,n,1);R(16,10,9,10,or,0,n,1)
       }else{
         seq(8,i=>R(-67,-19+7*i,89+40*rand(i+8),1.5,'#4a4640'))
         R(-66,42,37,5,or)
       }
       G(45,28,-.26,1,()=>{
         C(0,0,19,or,n,1);C(0,0,15,null,n,.91);T(type==='dette'?'€':'§',0,8,23,n,'serif')
       })
     }
     L([0,-73,0,60],'#635a4c55',.67)
     L([1,-73,1,60],'#ffffff80',1)
     P('M70 68l22 -24v23Z','#ddd7c8',n,.7)
   })
 }
 function table(y=597){
   G(0,y,0,1,()=>{
     R(-100,0,742,612,'#f3f3ec')
     L([-100,-1,610,-1],n,3)
     seq(68,i=>{
       const Y=rand(i)*140,x=rand(912+i)*698-130
       P('M'+x+' '+Y+'q80 -3 190 1t170 -2',null,i%4?'#3c362f6d':'#fffad97d',.5+i%2*.5)
     })
     for(const i of [12,48,103]){L([-120,i,711,i],'#4b443c',1);L([-120,i+2,711,i+2],'#fff4d295',1)}
     R(-156,125,863,28,'#deded7',0,n,3)
     R(-110,155,710,440,'#f8f8f3')
     for(let i=0;i<5;i++){
       R(30+i*125,155,88,234,'#eeeee8',0,n,1.7)
       R(39+i*125,166,70,211,'#fafaf5',0,'#999990',1.4)
       L([82+125*i,170,43+i*125,212,43+i*125,224,91+i*125,170],'#d0d0c8',1.5)
     }
   })
 }
 function cafe(x,y,k=1,steam=true){
   G(x,y,0,k,()=>{
     E(8,3,68,11,'#271d1757')
     E(0,0,55,7,'#eee8df',0,n,1.5)
     P('M30 -54Q71 -65 56 -32Q51 -19 33 -20L32 -27Q49 -29 51 -43Q53 -51 34 -46Z',or,n,2)
     P('M-39 -60Q-38 -9 -24 -4Q0 3 26 -6Q37 -14 39 -60Z',or,n,2)
     E(0,-60,39,8,'#fffada',0,n,1.6);E(0,-59,34,5,'#432f23')
     P('M-31 -51Q-30 -30 -25 -21',null,'#fff7c0',2.4)
     if(steam)vapeur(c,A,A.time,x*0,-60)
   })
 }
 function present(x,y){
   G(x,y,0,1,()=>{
     E(7,4,125,16,'#2b241f66')
     P('M-82 -109L52 -104L52 7L-82 0Z',w,n,2)
     P('M52 -104L83 -114V-6L52 7Z','#aaa094',n,2)
     P('M-90 -124L54 -119L88 -132L-48 -138Z',w,n,1.6)
     P('M-90 -124L54 -119L54 -94L-90 -100Z',w,n,2)
     P('M54 -119L88 -132L88 -108L54 -94Z','#978b74',n,2)
     P('M-27 -121L-6 -121L-6 4L-27 3Z',or,n,1.4)
     for(const f of [-1,1])G(-3,-126,0,[f,1],()=>{
       P('M0 0C11 -26 38 -53 49 -29Q59 -8 0 0Z',or,n,1.76)
       P('M8 -5Q55 -39 45 -19Q38 -9 8 -5Z','#927026')
       P('M1 -5Q13 -16 47 5L68 0Q41 20 1 4Z',or,n,1.3)
     })
     E(-2,-128,13,9,or,0,n,1.6)
   })
 }
 function telephoneMain(x,y,a,k=1){
   G(x,y,a,k,()=>{
     R(-23,-78,46,124,'#292929',8,'#0f1011',2)
     R(-20,-76,39,118,Q(-20,-76,19,45,'#6c6862','#17171a','#3b3b3d'),7,'#8a857a',1)
     R(-16,-70,18,26,'#101013',4);C(-8,-63,4,'#959493');C(-8,-53,4,'#959493');R(19,-41,2,48,or)
   })
 }
 return {feuille,table,cafe,present,telephoneMain}
}
