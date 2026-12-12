// Le contour d'une même parcelle change d'échelle. Son bord est repris par
// la plume puis par le dernier passage qui ramène à la main du fermier.
function passage(c,A,t,j,u,show){
 const {G,R,E,C,L,P,S,Q,T,seq,rand,e,m}=A
 const p=1-u,w='#fffbea',k='#181619',y=beurre
 function clip(d){
   c.save();c.clip(d);show(j);c.restore()
 }
 function bord(path,color,weight){
   c.strokeStyle=color;c.lineWidth=weight;c.stroke(path)
 }
 if(j===1||j===7||j===22){
   const X=j===1?352:j===7?309:268,Y=j===1?434:j===7?511:580
   const x=m(X,270,u),v=m(Y,455,u),d=49+u*u*799
   const a=j===22?.19*p:-.11*p
   const path=new Path2D()
   for(const [i,[ox,oy]] of [[-1,-.03],[-.07,-.63],[1,.04],[.08,.54]].entries()){
     let xx=m(ox,i===0||i===3?-1:1,u)*d,yy=m(oy,i<2?-1:1,u)*d
     const f=x+xx*Math.cos(a)-yy*Math.sin(a),g=v+xx*Math.sin(a)+yy*Math.cos(a)
     if(!i)path.moveTo(f,g);else path.lineTo(f,g)
   }
   path.closePath()
   // Le premier quart n'est encore qu'un tracé sur le papier.
   c.save();c.globalAlpha=e(.01,.29,u)
   clip(path);bord(path,k,10);bord(path,y,5);bord(path,w,.89)
   c.restore()
   return
 }
 if(j===2||j===4||j===10||j===16||j===18){
   // La trace d'une plume traverse l'écran, modelée comme une courbe de niveau.
   const up=j===2||j===10||j===16
   const wide=j===4?155:93,b=up?1220-1520*u:803-1064*u
   const curve=new Path2D()
   const ridge=n=>b+(Math.sin(n*5+u*3)+.55*Math.cos(n*7-u))*wide
   for(let i=0;i<88;i++){
     const x=-62+i*14,a=ridge(i/(up?48:78))
     curve.lineTo(up?x:a,up?a:x)
   }
   const d=new Path2D(curve)
   if(up){d.lineTo(1156,1150);d.lineTo(-64,1150)}
   else {d.lineTo(900,1156);d.lineTo(900,-63)}
   d.closePath()
   clip(d)
   bord(curve,'#11101855',29);bord(curve,k,13);bord(curve,y,7);bord(curve,w,1.4)
   if(j===2){
     seq(10,i=>{
       const x=65*i-34,v=ridge((x+62)/672)
       epi(A,x,v-94-1056*e(.59,1,u)+176*e(.38,0,u),-.36+.5*u+rand(i)*.08,1.35+.73*rand(81+i),false)
     })
   }
   return
 }
 if(j===20){
   // La tranche du ruban se déroule vers la gauche. Sa face se plisse en
   // changeant d'orientation, puis découvre la feuille du diplôme.
   const line=new Path2D(),edge=new Path2D(),glint=new Path2D()
   const x=805-1103*u,bend=28+84*Math.sin(Math.PI*u)
   for(let i=0;i<120;i++){
     const a=i/119,v=1120*a-70,phase=a*7.4-u*5
     const f=x+bend*Math.sin(phase),g=f+18+38*(1+Math.cos(phase+.58))
     line.lineTo(f,v);edge.lineTo(g,v);glint.lineTo(f+5,v)
   }
   const d=new Path2D(line)
   d.lineTo(1200,1100);d.lineTo(1200,-130);d.closePath()
   clip(d)
   const silk=new Path2D(line)
   for(let i=119;i>=0;i--){
     const a=i/119,phase=a*7.4-u*5
     silk.lineTo(x+bend*Math.sin(phase)+18+38*(1+Math.cos(phase+.58)),1120*a-70)
   }
   silk.closePath();c.fillStyle=y;c.fill(silk)
   bord(line,k,3.8);bord(edge,k,3.8);bord(glint,w,2.1)
   c.save();c.clip(silk)
   seq(130,i=>L([x-250,12*i-260,x+236,12*i+72],'#2217165c',1.2))
   c.restore()
   return
 }
 if(j===5||j===8||j===9||j===15){
   const [X,Y]=({5:[204,564],8:[282,515],9:[159,301],15:[385,554]})[j]
   const x=m(X,270,u),v=m(Y,435,u)
   const d=new Path2D(),r=765*u**1.65
   d.arc(x,v,r,0,tau)
   clip(d)
   G(x,v,u*.8,1,()=>{
     C(0,0,r,null,k,15);C(0,0,r,null,y,7.3);C(0,0,r+8,null,porcelaine,2)
     if(j===15||j===5||j===9)seq(48,i=>G(0,0,i*tau/48,1,()=>{
       L([r+8,0,r+12+8*(i%6===0),0],w,1.7)
     }))
   },e(0,.15,u))
   return
 }
 const x=270,v=1260-u*1570
 const ang=(j===11?.28:-.26)*(1-2*u)
 const flip=[6,11,13,17].includes(j)
 const y0=flip?960-v:v
 G(x,y0,ang,1,()=>{
   c.beginPath();c.rect(-1300,flip?-1800:0,2600,1800);c.clip();c.rotate(-ang);c.translate(-x,-y0);show(j)
 })
 G(x,y0,ang,[1,flip?-1:1],()=>{
   R(-1000,-161,2000,161,Q(0,-161,0,0,'#0000','#11111716','#0d0b10bf'))
   R(-1000,-43,2000,53,Q(0,-43,0,12,k,'#d7cdb5',w,'#978a71',w))
   L([-1048,10,1048,10],y,6)
   if(j===11||j===12||j===14||j===17)seq(29,i=>R(i*34-515,-27,rand(14+i)*22+5,4,'#27222088'))
 })
}
// Rouleaux à caractères mobiles. Les signes se verrouillent à quelques
// images d'intervalle. La surface prend la place du prix au mot « hectare ».
function compteur(c,A,t){
 const {G,T,R,L,e,Q,m,seq}=A
 if(t<1.705||t>=5.64)return
 const intro=e(1.71,2.4),swap=e(4.01,4.32),out=e(5.05,5.63)
 const a=e(2.84,3.55)
 const X=254,Y=m(124,550,a)-27*(1-intro)+46*out
 G(X,Y,-.023+.047*swap,.69+.145*intro+.13*a+.052*Math.sin(Math.PI*a),()=>{
   const half=197-76*swap
   const z=e(1.705,2.07)
   R(-half*z-1,-47,half*2*z+6,91,'#10101375',3)
   R(-half*z,-55,half*2*z,93,chine,2)
   R(-half*z,-55,half*2*z,6,beurre)
   c.beginPath();c.rect(-half*z,-44,2*half*z,80);c.clip()
   G(0,-94*swap,0,1,()=>{
     T('≈',-161,11,36,porcelaine,'Plex')
     ;[2,5,0,0,0,0].forEach((value,i)=>{
       const f=e(1.735+i*.037,2.22+i*.048),h=(1-f)*(2+((7*i)%4))
       const n=Math.floor(h),o=h-n
       const x=-115+i*39+(i>2?14:0)
       for(let r=f===1?0:-1;r<=(f===1?0:1);r++){
         T((value+n-r+10)%10,x,13+(r+o)*78,68,beurre,'Plex')
       }
     })
     T('€',142,13,56,porcelaine,'Plex')
   })
   G(0,94*(1-swap),0,1,()=>{
     T('2,3',-40,13,63,beurre,'Plex');T('ha',60,10,46,porcelaine,'Plex')
   })
 },e(1.705,1.98)*(1-out))
}
function parole(c,A,t){
 if(window.sansTexte)return
 const row=lignes.find(q=>q.start<=t&&t<q.end)
 if(!row)return
 const {G,R,Q,L,e}=A
 const t0=row.start,p=(t-t0)/(row.end-t0)
 const words=row.text.split(' '),offset=e(t0,t0+.15)
 // Le bloc arabe est toujours composé d'un seul tenant. Les mots composés
 // restent liés et les nombres gardent le sens de lecture du navigateur.
 G(255,(t0>=5.655&&t0<9.3?117:703)+9*(1-offset),0,.973+.027*offset,()=>{
   c.direction='rtl';c.textAlign='center';c.textBaseline='alphabetic'
   c.font='700 51px Lalezar'
   const sz=Math.min(51,51*423/c.measureText(row.text).width)
   c.font='700 '+sz+'px Lalezar'
   const M=c.measureText(row.text),r=M.width/2
   const base=(M.actualBoundingBoxAscent-M.actualBoundingBoxDescent)*.5
   const emph=[2.526,4.194,7.558,12.316,18.281,22.187,29.097,35.645,40.73,46.507,54.203,60.019,62.48,71.461,78.93,81.641,82.621,86.875,87.723].includes(t0)
   R(-r-17,-30,2*r+38,72,chine,5)
   R(-r-20,-36,2*r+38,74,'#fffef9',5,chine,2.8)
   if(emph)R(-r-9,-14,2*r+18,36,beurre,1.2)
   c.fillStyle=chine;c.fillText(row.text,0,base)
   // Un trait de crayon souligne l'accent. Il ne révèle pas les lettres une à une.
   const k=e(0,.51,p),departure=e(.76,1,p)
   const end=r-r*1.93*k, start=r-1.6*r*departure
   if(emph){
     c.beginPath();c.moveTo(start,33);c.quadraticCurveTo(0,29,end,34)
     c.lineWidth=2.6;c.strokeStyle=chine;c.stroke()
   }else if(words.length>1){
     let focus=words.findIndex(z=>/الطبيب|الفلّاح|الطّب|المريض|الأرض|فلّس|الوصية|العائلة|الوريثة|تسلّم|هدايا|يورث|القواعد|الدستور|غرامة|الرأي/.test(z))
     if(focus<0||/[0-9]/.test(row.text))return
     const full=c.measureText(words.slice(0,focus+1).join(' ')).width
     const width=c.measureText(words[focus]).width
     const x=r-full
     const q=e(.01,.15,p)
     c.beginPath();c.rect(x-.5,-45,width+1,90);c.clip()
     c.globalAlpha=q;R(x,-17,width,38,beurre);c.fillStyle=chine;c.fillText(row.text,0,base)
   }
 },.83+.17*offset)
}
