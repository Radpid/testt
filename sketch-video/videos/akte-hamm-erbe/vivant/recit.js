const duree=2147/24
const seuils=[0,3.11,5.655,9.49,13.43,17.4,21.04,25.29,30.36,33.58,37.78,44.88,47.59,51.57,56.12,58.81,62.48,66.89,69.91,72.72,76.26,82.62,87.6,duree]
function theatre(c,t,j){
 const h=seuils[j],s=t-h,d=seuils[j+1]-h,part=clamp(s/d)
 const A=toolkit(c,t);A.time=t
 const {C,E,R,P,G,L,Q,S,e,m,T,seq,rand}=A
 const {table,feuille,cafe,present,telephoneMain}=accessoire(c,A)
 const ease=(a,b)=>e(a,b,s), J=(...ks)=>jeu(s,...ks), D=(a,b,d=.13)=>ease(a,a+d)*(1-ease(b-d,b))
 const w='#fffdf3',n='#1a191b',y=beurre
 const pano=(lieu,u=part*2-1)=>['champ','cuisine','pluie'].includes(lieu)?maison(c,A,lieu,j===10?Math.min(t,42.12):t,u):interieur(c,A,lieu,t,u)
 const com=(role,x,y,k,f,o)=>acteur(c,A,role,t,x,y,k,f,{...o,blinks:(o.blinks||[]).map(b=>b+h)})
 const main=(x,y,a,pose='repos',flex=.5)=>({x,y,a,pose,flex})
 const rang=(list,surface,between)=>{
   list.forEach(a=>a.base());if(surface)table(surface)
   list.forEach(a=>a.avant());if(between)between()
   list.forEach(a=>a.pouce())
 }
 const cap=(u,v,label)=>ancreEncre(c,A,label,u+h,v+h,j)
 const payer=(u,v,price='≈ 250 000 €')=>{
   const arrive=ease(u-.17,u+.19),arrivee=arrive*(1-ease(v-.3,v))
   G(250,110+36*(1-arrive),-.014,.66+.15*A.pop(u-.16,u+.2,s),()=>{
     R(-168,-41,338,70,n,1.8);T(price,0,10,46,y,'Plex',700);L([-150,28,-150+302*ease(u,u+.47),28],y,3)
   },arrivee)
 }
 switch(j){
 case 0:case 22:{
   // Les deux mains se rejoignent sur la feuille. La tête du médecin
   // suit d'abord le geste, puis le regard du fermier.
   const q=j===22?t-duree:s
   const a=(...ks)=>jeu(q,...ks),z=(l,r)=>impulsion(q,l,r)
   const take=z(.74,1.35),release=z(1.41,1.94),read=z(1.55,2.52)
   const ask=a(-1.9,0,-.8,1,0,.2,.77,1,1.86,.44,2.38,0)
   const off=a(-2,-30,-.3,0,.3,14,1.37,5,2.15,0)
   pano('champ',a(-2,-1,0,-.58,1.6,.47,3.8,.93))
   const X=a(-2,171,0,183,.27,165,1.18,271,1.53,270,2.33,341,3.6,322)
   const Y=a(-2,509,-.45,486,0,501,.22,533,1.08,443,1.52,463,2.34,420,2.92,461,3.5,434)
   const angle=a(-2,-.14,.14,-.09,.83,.03,1.31,-.07,2.23,.12,3.3,.04)
   const doc=feuille(X,Y,angle,.986,'plan',8*ask)
   const hand=doc.take(1,1-release,-.07)
   hand.x-=release*118;hand.y+=release*137;hand.a+=release*.53+a(-1.9,.15,0,-.08,.24,.21,.6,0)
   const answer=doc.take(-1,take,-.02-.244*D(.86,1.42,.19))
   answer.x+=49*(1-take);answer.y+=a(-2,5,-.35,81,.16,99,1.13,0);answer.a+=a(-2,.35,-.3,.52,.7,.53)*(1-take)
   if(q<.7){answer.x=400+42*z(-2,.33);answer.y=553+28*z(-2,.46)}
   else if(q<1.17){answer.x=m(442,doc.take(-1,1).x,z(.7,1.17));answer.y=m(581,doc.take(-1,1).y,z(.7,1.17))}
   const man=com('fermier',103+off,279+12*ask,1,1,{turn:.58+.27*ask,lean:-.089*ask+.024*release,tilt:a(-1.7,-.12,-.36,.1,.33,.15,.93,-.083,1.5,.1,2.27,-.11,3.55,-.03),
     brow:a(-1,0,.15,.31,1,.71,2,.07),eye:[1,a(-2,-.4,-.23,-.19,.12,.87,.79,-.23,1.62,.39,1.94,-.22)],parle:.87*ask,blinks:[.28,1.93],smile:.2,swing:ask,main:hand})
   const dr=com('medecin',424,278+4*read,1.03,-1,{turn:.44+.36*take-.45*read,lean:-.113*take+.196*read-.031*ask,tilt:a(-1.9,-.08,-.43,.04,.5,.005,.99,.25,1.89,.32,2.24,.24,2.54,-.068,3,.12,3.48,.21),
     brow:a(-1.4,0,-.16,.31,.78,0,1.49,-.25,2.15,.22,2.56,.99,3.2,.12),tension:.62*read,talk:.52*(z(2.28,2.56)-z(2.78,3.11)),
     eye:[1,a(-1.4,.1,.49,.15,.71,.99,2.09,.76,2.35,.2,2.94,.04,3.19,.9)],blinks:[.84,2.34],swing:take-read,main:answer})
   rang([man,dr],0,doc.draw)
   avantChamp(c,A,t,a(-2,-.89,0,-.4,3.8,.54))
   if(j===0)questionFerme(c,A,t)
   break
 }
 case 1:{
   const r=.35+Math.max(-.26,s)*1.17
   parcelleDessin(c,r,toolkit(c,r));break
 }
 case 2:{
   pano('champ',1-2*ease(.08,2.4))
   marche(c,A,t)
   avantChamp(c,A,t,ease(.08,2.4))
   break
 }
 case 3:{
   pano('cuisine')
   const read=ease(.06,.68),no=ease(.83,1.95),out=ease(1.39,2.21),home=ease(2.38,3.47)
   const form=feuille(J(-.5,412,.78,331,1.39,297,2.16,469,2.78,629),J(0,531,.77,473,1.51,465,2.35,604),-.18+.32*out,1.18,'refus')
   const pin=form.take(1,1-ease(1.72,2.09))
   const old=com('fermier',149+42*out,256,1.36,1,{turn:.5+.25*Math.sin((s-.7)*10.25)*D(.52,1.89,.34)+.41*home,
     eye:[1,J(0,.84,1,.79,1.26,.12,2.1,.37,2.41,-.49)],brow:-.65*no+.89*home,tilt:.23*read-.29*no+.059*Math.cos(13*s)*D(.71,1.99,.23)-.16*home,
     tension:.49*no,parle:.73*D(.91,2.45),lean:-.07*read+.15*no-.154*home,swing:out-home,blinks:[.17,1.45,2.47],
     main:main(m(pin.x,345,ease(1.8,2.39)),m(pin.y,370,home),-.17-1.09*home,'pince',pin.flex)})
   rang([old],609,form.draw)
   break
 }
 case 4:case 10:{
   const memory=j===10,pass=memory?1:ease(.17,1.84),lift=memory?0:D(1.69,3.95,.72)
   const departure=memory?1-ease(.68,2.44):1
   const realise=memory?ease(1.75,3.8):0
   pano('cuisine',memory?.17:pass*.41-.24)
   const x=322-104*pass-24*lift,Y=632-112*lift
   const h=ease(1.86,2.64)
   const old=com('fermier',82,291,1.04,1,{lean:-.1*pass+.16*lift,turn:.8-.51*pass+.33*lift,tilt:.21*pass-.29*h,smile:pass*.68*(1-lift),
     brow:.54*h,eye:[1,J(0,.14,.71,.86,1.7,.72,2.24,0)],blinks:[.9,2.96],parle:.61*D(.03,1.19),
     main:main(120+66*pass-23*lift,601-111*lift,-.21*lift,'paume',.24+.61*lift)})
   const release=memory?ease(1.53,3.06):ease(1.72,2.49)
   const amie=com('amie',420-17*pass,251+31*realise,1.08,-1,{lean:-.132*pass+.171*release-.084*realise,turn:.45+.37*pass-.5*realise,
     tilt:J(0,.03,.64,.138,1.31,.019,1.75,.14,2.52,-.04,3.1,.04)+.33*realise,
     brow:.58*realise,smile:memory?.28*departure:.57*pass,parle:memory?0:D(.17,1.24)+.52*D(2.24,3.19),eye:[1,realise*.97+.77*D(.42,1.57)],
     closed:memory?D(3.47,5.63,.65):0,blinks:[.49,2.09,3.63],tension:.73*realise,swing:pass-release,
     main:main(m(372-104*pass,389,release),m(599-24*D(.09,1.88,.5),memory?429:579,release),.27+(memory?-.99:.33)*release,'paume',.66-.51*release)})
   G(0,0,0,1,old.base,departure);amie.base()
   table(586)
   G(0,0,0,1,old.avant,departure)
   cafe(x,Y,1.08,!memory||s<1.6);amie.avant()
   if(memory){
     // La canne reste contre la table, exactement au bout de la route.
     G(90,559,.127,1,()=>{
       P('M-42 6C-38 -36 38 -34 39 3L39 479H23L22 7C22 -11 -21 -13 -25 6Q-33 21 -42 6Z',n,n,2.1)
       L([29,35,29,455],w,2.1)
       P('M-37 3C-31 -23 29 -21 29 5',null,w,1.8)
       R(21,22,20,17,y,2,n,2)
     },realise)
     G(0,0,0,1,()=>R(0,0,540,960,S(203,454,537,'#110f0d26','#12111155','#111012d9')),realise)
     if(typeof passageDuTemps==='function')passageDuTemps(c,A,s-2.013)
   }else cap(1.37,3.96,'≈ 1985')
   break
 }
 case 5:case 9:case 15:case 20:{
   const r=j===15?s:Math.max(s,0)
   ;(j===5?testament:j===9?acte:j===15?justiceDessin:diplomeDessin)(c,r,toolkit(c,r))
   if(j===15)cap(.01,3.56,'BGH    /    2025')
   break
 }
 case 6:{
   pano('cabinet')
   consultation(c,A,t)
   cap(.16,2.6,'2015');break
 }
 case 7:{
   pano('cabinet')
   const up=ease(.05,1.08),point=ease(.84,1.97)-ease(3.38,4.53),yes=ease(2.79,4.24)
   const x=288+21*up,h=607-87*up+12*yes
   const plan=feuille(x,h,-.086+.19*yes,1.26)
   const man=com('fermier',94,270,1.09,1,{lean:-.14*point,turn:.65-.23*up+.5*yes,tilt:.19*point-.066*yes,
     brow:.45*yes,eye:[1,D(.4,2.28,.19)],parle:.8*D(.1,2.03)+.83*D(2.27,3.04),blinks:[.81,3.06],swing:up-point,
     main:main(142+143*point,586-69*point,-.07,'index',point)})
   const dr=com('medecin',438,260,1.09,-1,{lean:-.057*up+.133*yes,turn:.74-.52*up+.35*yes,tilt:.31*up-.34*yes+.069*Math.sin(10*s)*D(3.23,4.61),
     brow:-.21*up+1.17*yes,eye:[1,D(.28,2.87,.14)],talk:.31*D(3.46,4.25),blinks:[1.14,3.08],main:plan.take(-1,1,.12)})
   man.base();dr.base();table(588);dr.avant();plan.draw();dr.pouce();man.avant()
   payer(3.7,5.12);break
 }
 case 8:{
   pano('nuit')
   const pick=ease(.1,1.32),nod=D(1.59,2.94,.41)
   const x=244+29*Math.sin(s*3.4)*D(0,1.37,.19)-139*pick+6*nod*Math.sin(s*9.38),h=550-165*pick+8*nod
   const dr=com('medecin',226,276,1.21,1,{turn:.29+.37*pick,tilt:.27-.37*pick+.094*Math.sin(s*9.38)*nod,
     eye:[.94,.99-.91*pick],brow:.62*pick-.68*nod,parle:.94*D(1.31,2.14)+.82*D(2.33,3.14),swing:pick-nod,lean:-.03+.086*pick,
     blinks:[.25,1.16,2.83],main:{...main(x,h,-.27-1.24*pick,'poing',1),coude:[66+24*pick,564-4*pick]}})
   dr.base();table(605);telephoneMain(x,h-25,-.28+.18*pick,1.19);dr.avant()
   G(x-19,h-105,.12,1,()=>{for(const z of [0,.28,.56]){
     const p=(((s+z)%1)+1)%1
     c.beginPath();c.arc(0,0,41+36*p,3.77,4.56);c.strokeStyle='rgba(248,206,78,'+(D(.03,1.93,.11)*(1-p))+')';c.lineWidth=3.1;c.stroke()
   }})
   break
 }
 case 11:{
   // Les yeux atteignent le montant avant que les épaules ne cèdent.
   pano('nuit',1-part*1.5)
   const hold=ease(-.15,.59),shock=ease(1.11,1.53),drop=ease(1.71,2.52)
   const bill=feuille(J(-.15,364,.86,325,1.46,351,2.61,329),J(-.2,575,.72,468,1.42,444,2.63,557),
     .12-.23*hold+.21*shock-.36*drop,1.13,'dette')
   const read=bill.take(1,1,-.22+.33*drop)
   const a=com('medecin',174,263+27*drop,1.21,1,{turn:.39-.24*shock+.23*drop,
     lean:-.076*hold+.237*shock-.266*drop,tilt:.28*hold-.31*shock+.38*drop,
     eye:[1,J(0,1,1.01,.71,1.29,.21,1.55,.08,1.88,.97)],
     brow:-.53*hold+1.48*shock-.77*drop,tension:.84*shock,blinks:[.62,1.75],talk:.59*D(1.25,2.02,.16),
     swing:hold-shock+drop,closed:.91*ease(2.13,2.61),main:read})
   a.base();table(592)
   for(let i=0;i<5;i++){
     G(93+i*18,612-4*i,-.041+.029*i,1,()=>{
       R(-110,-18,227,35,i%2?w:'#dddbce',1,n,1.2)
       L([-108,-4,115,-5],'#998f7d',1.33);R(64,-18,18,35,y)
     })
   }
   a.avant();bill.draw();a.pouce()
   if(typeof deflation==='function')deflation(c,A,s)
   cap(.06,2.58,'27 . 12 . 2019')
   break
 }
 case 12:{
   pano('nuit')
   const step=ease(.01,.94),give=ease(.99,2.32),grip=ease(1.48,2.16),take=ease(2.42,3.54)
   const note=feuille(187+79*give+102*take,537-63*give-45*take+9*Math.sin(6*s)*D(.2,2.04),-.14+.16*step+.11*take,1,'demande')
   const hand=note.take(1,1-take,.06)
   hand.x-=189*take;hand.y+=118*take;hand.a+=.26*take
   const other=note.take(-1,grip,.06)
   other.x+=166*(1-grip)+120*(1-step);other.y+=72*(1-grip);other.a+=.33*(1-grip)
   const dr=com('medecin',103,266+22*take,1.02,1,{lean:-.115*give+.112*take,tilt:.22-.23*step+.27*take,
     turn:.31+.39*step-.48*take,eye:[1,.8-.95*step+.83*take],brow:.28,tension:.73,closed:.88*ease(3.21,3.87),blinks:[.66,2.46],main:hand})
   const adm=com('mandataire',580-149*step,238,1.095,-1,{lean:-.098*give+.17*take,tilt:.025+.15*give+.139*take,turn:.89-.54*take,
     parle:.88*D(.74,1.65),tension:.63,squint:.33,eye:[1,.14+.72*give],brow:-.33+.52*take,
     blinks:[1.28,3.37],main:other})
   rang([dr,adm],597,note.draw);break
 }
 case 13:{
   pano('pluie',.6-part)
   const offer=ease(.19,1.68),stop=ease(1.7,2.55),reject=ease(2.41,3.84)
   const wobble=D(2.63,3.68,.22)*Math.sin(11.62*s)
   const sheet=feuille(182+108*offer-146*reject,532-104*offer+117*reject,-.17+.28*offer-.361*reject,1.08)
   const ask=sheet.take(1,1,.28-.79*offer+.99*reject)
   const wrist=main(426-49*stop+24*reject,593-141*stop+72*reject,.31-1.22*stop+.61*reject,'paume',.07+.45*reject)
   const adm=com('mandataire',91,252,1.04,1,{lean:-.13*offer+.225*reject,tilt:-.078+.163*offer-.139*reject,
     turn:.62+.18*offer-.44*reject,parle:.87*D(.17,1.36)+D(1.61,2.24),brow:-.34+.91*reject,tension:.42,blinks:[1.24,2.94],
     eye:[1,.71*D(.66,1.59)],main:ask})
   const woman=com('amie',449,278,1.01,-1,{lean:.079*stop-.123*reject,turn:.62-.27*offer+.39*stop+.17*wobble,
     tilt:.21*offer-.31*stop+.042*wobble,brow:.91*offer-1.27*stop,eye:[1,.17+.74*D(.46,2.14)],blinks:[.71,2.22,3.8],
     tension:.85*reject,swing:-stop+reject,talk:.52*D(1.18,2),parle:.99*D(2.56,3.6),main:wrist})
   adm.base();woman.base();adm.avant();sheet.draw();adm.pouce();woman.avant()
   pluie(A,t,33);cap(3.32,4.52,'2024');break
 }
 case 14:case 17:{
   pano('tribunal',-.54+part*.83)
   const ruling=j===17, raise=ease(.03,.81),announce=ease(.87,1.62),firm=ease(1.82,2.46),hit=D(1.94,2.26,.11)
   const judgment=ruling?feuille(335-31*announce+81*firm,469+49*raise-82*announce+99*firm,.14-.23*raise+.18*firm,1.14,'jugement'):feuille(351-21*raise+54*firm,537-101*raise+119*announce+35*hit,-.08-.13*raise+.19*announce,1.08,'jugement')
   const judge=com('juge',ruling?166:222,ruling?288:274,ruling?1.32:1.26,1,{lean:-.05*raise+.125*announce-.099*hit,
     turn:ruling?.61-.45*raise+.76*firm:.26-.19*raise+.64*announce-.13*firm,tilt:ruling?.07+.19*raise-.29*announce-.06*firm:.27*raise-.36*announce+.15*hit,
     eye:[.94,.76-.92*announce+.38*firm],brow:-.15-.4*announce+.59*firm,
     blinks:[.83,2.31],tension:.69,swing:announce-firm,
     parle:D(1.17,1.89)+.62*D(2.09,2.58),main:judgment.take(1,1,ruling?-.13-.49*(1-raise)-.11*announce:-.13)})
   rang([judge],607,judgment.draw)
   if(ruling)cap(.07,2.88,'OLG HAMM    /    03 . 02 . 2026')
   else cap(.11,2.63,'§ 32    BO-Ä')
   G(ruling?376:390,ruling?582:481,-.31+.095*hit,1.88-.88*ease(1.85,2.05),()=>{
     R(-81,-21,162,43,n,2,y,2)
     T(ruling?'HAMM':'§ 32',0,10,26,y,'Plex')
   },ease(1.85,2.06))
   break
 }
 case 16:{
   pano('cuisine',-.59+part)
   const open=ease(-.06,.87),read=ease(.88,1.34),think=ease(1.47,2.69),fold=ease(2.68,3.89)
   const will=feuille(351-29*open-96*fold,562-108*open+29*think+.9*Math.sin(5.4*s),-.17+.18*open-.32*fold,1.19,'volonte')
   const man=com('fermier',207,244-21*think,1.32,1,{turn:.19+.55*think-.49*fold,lean:-.1*open+.16*think-.04*fold,
     eye:[.86,.89-1.29*think+.71*fold],tilt:.21*read-.42*think+.34*fold,brow:-.06+.48*think-.43*fold,blinks:[.81,1.37],
     closed:.96*D(2.8,4.07,.42),smile:.36*fold,parle:.29*D(1.76,2.75,.24),
     main:will.take(1,1,-.19+.57*fold)})
   rang([man],599,will.draw)
   cap(2.51,4.4,'Art. 14    GG');break
 }
 case 18:{
   pano('tribunal')
   const shock=ease(.06,.68),deny=ease(.84,1.57),accept=ease(1.49,2.64)
   const p=com('amie',299+10*shock,266+37*accept,1.51,-1,{turn:.69-.49*shock+.36*accept,tilt:-.083-.16*shock+.51*accept,lean:.102*shock-.16*accept,
     eye:[.92,-.34+.69*deny+.65*accept],tension:.91*shock,brow:shock-.64*accept,blinks:[.64,1.48],
     closed:.52*ease(2.06,2.69),talk:.51*D(.34,1.13),main:main(229+52*deny,646-151*deny+13*accept,.18-.97*deny,'paume',.36)})
   p.complet()
   // La lumière se retire des bancs à l’annonce du transfert.
   R(0,0,540,960,Q(0,0,511,822,'#1a151300','#15121300','rgba(12,9,10,'+accept*.68+')'))
   break
 }
 case 19:{
   pano('cabinet')
   // Le cadeau entre dans le champ. L'élan du médecin s'interrompt,
   // sa paume s'ouvre avant que la boîte ne reparte vers le patient.
   const slide=ease(-.19,.74),notices=ease(.14,.55),fear=ease(.75,1.2),halt=ease(1.17,1.66)
   const touch=ease(1.77,2.29),push=ease(2.36,2.88),retreat=ease(2.9,3.5)
   const box=558-189*slide+126*push+143*retreat
   const arm=main(J(-.1,181,.83,236,1.36,219,1.68,231,2.27,267,2.92,391,3.51,251),
     J(0,611,.79,566,1.64,412,2.28,557,2.87,560,3.49,592),.08-1.21*halt+.753*touch+.397*retreat+.25*D(1.59,2.38,.22),'paume',.34-.29*halt+.33*retreat)
   const dr=com('medecin',156,242,1.21,1,{turn:.64-.37*notices+.53*halt-.49*touch+.37*retreat,
     lean:-.058*notices+.16*fear-.19*push+.11*retreat,
     tilt:.23*notices-.34*fear+.22*touch-.17*retreat,brow:.81*fear-1.14*halt,
     tension:.64*halt,parle:.97*D(1.33,2.18)+D(2.91,3.48),eye:[1,.82*notices-.76*halt+.79*touch-.88*push],
     blinks:[.66,2.1],swing:halt-touch+push,main:arm})
   dr.base();table(595);present(box,621);dr.avant()
   break
 }
 case 21:{
   pano('hopital')
   const q=ease(.31,1.18),answer=ease(1.3,1.94),last=ease(2.04,2.84),all=ease(2.89,4.08)
   // La question passe du médecin à l’infirmière puis à l’aide-soignant.
   // Le plan de la ferme remonte entre les deux soignants et ouvre la boucle.
   const show=ease(2.64,3.72)
   const doc=feuille(259+13*all,1128-606*show+11*ease(4.07,4.52),-.09+.13*show-.08*ease(4,4.66),1.03)
   function invite(h,x,y,a){
     return {...h,x:m(x,h.x,all),y:m(y,Math.min(573,h.y),all),a:m(a,h.a,all)}
   }
   const a=com('medecin',77,266,.87,1,{turn:.49+.34*q-.35*all,lean:-.061*q+.09*answer,tilt:.1*answer-.16*last+.28*all,
     brow:.69*q-.43*all,eye:[.92,.17+.67*all],parle:D(.09,1.32),blinks:[1.87,4.03],
     main:invite(doc.take(1,all,-.02),141+11*q,553-89*q+85*last,-.12-.33*q+.65*last)})
   const b=com('infirmiere',267,307,.835,-1,{turn:.41+.32*q-.55*last,tilt:-.06+.19*answer-.22*last+.21*all+.043*Math.sin(9*s)*D(1.31,2.15),
     brow:.56*answer,eye:[1-1.6*last+.94*all,-.23+.98*all],lean:-.07*answer+.14*last-.07*all,parle:D(1.31,2.17),blinks:[.67,2.17,4.28],
     main:main(245,548-87*answer+98*all,-.65*answer+.65*all,'paume',.61)})
   const p=com('aide',458,255,.885,-1,{turn:.69-.34*last+.38*all,tilt:.042-.127*last+.37*all,lean:-.086*last+.035*all,
     brow:.62*last-.49*all,eye:[.85,.29+.57*all],parle:.97*D(2.14,3.22),blinks:[.42,1.86,3.43],
     main:invite(doc.take(-1,all,.05),400-11*last,546-62*last,-.29*last)})
   b.complet();a.base();p.base();a.avant();p.avant()
   doc.draw();a.pouce();p.pouce()
   break
 }
 }
}
