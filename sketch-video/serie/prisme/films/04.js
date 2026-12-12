export default {
 name:'Monnaie rendue',art:'Mécanique burlesque au feutre',
 pitch:'Un automate avale la lettre de démission et déroule une pénalité après quatre tours de compteur.',
 colors:['#1C1A1C','#F7F7F1','#F8CE4E','#B9B9B4'],
 cues:[.25,.78,1.14,1.62,1.94,2.24,2.61,2.94,3.8,4.23],
 draw(c,t,{G,C,L,T,E,R,P,rand,seq,pop,e,wave,actor}){
 const k='#1c1a1c',g='#b9b9b4',y='#f8ce4e',w='#fffffd',paper='#f7f7f1'
 const eat=e(.49,1.15),chomp=(e(1.09,1.24)-e(1.46,1.57)+e(1.56,1.66)-e(1.77,1.94)),spit=pop(2.51,3.52),quake=e(1.7,2.1)-e(2.4,2.64)
 R(0,0,540,960,paper)
 G(365,214,.19,1,()=>seq(35,j=>G(0,0,.17952*j,1,()=>L([0,105+37*rand(j)-40*spit,0,230+235*rand(45+j)+64*quake],g,1+2*rand(98+j)))))
 G(368+wave(8)*quake*15,245+12*chomp,-.06+.09*chomp,[1+.12*chomp-.08*quake,1-.16*chomp+.055*quake],()=>{
 R(-148,-144,294,339,w,20,k,6)
 R(-163,-159,294,339,paper,20,k,5)
 R(-146,-139,257,203,w,11,k,4)
 seq(36,i=>L([134,161-i*8,146,147-i*8],k,1.3))
 seq(13,i=>L([-129+i*18,56,-124+i*18,56],k,2))
 seq(2,j=>G(-84+137*j,-47,0,1,()=>{
 R(-52,-66,104,118,w,4,k,4)
 R(-41,-74,82,16,k,1)
 L([-52,3,52,3],g,1.6)
 const day=Math.floor(Math.min(4,Math.max(0,(t-1.11)*3)))
 const u=(t-1.11)*3-day
 G(0,0,0,[1,j===0||u<0||day>3?1:1-.63*Math.max(0,1-u*5)],()=>T(j?String(day):'+',0,41,95,k,'Kalam',700))
 }))
 R(-60,16,96,44,y,4,k,2)
 T('Tage',-11,49,32,k,'Kalam',700)
 R(-144,82,254,68,y,12,k,4)
 R(-123,101,214,24,k,9)
 seq(8,i=>R(-92+i*23,101,20,7,w,3))
 })
 const release=e(.745,1.121)
 const pose=only=>actor(0,123+5*spit,472+47*eat,1.69+.14*spit,1,t<1.46?'reach':t<2.6?'idle':'shock',{only,gestureR:t<.77?'hold':t<1.46?'palm':undefined,targetR:t<1.17?[252+97*eat+16*release*(1-release),694-154*eat+31*release]:undefined,p:e(.11,.76),armR:[48+32*eat-44*spit,40+29*eat-40*spit],armL:[-11,6+67*spit],look2:[1,-1.2+.65*spit],headTilt:-18+14*spit})
 const human=pose()
 const fly=e(.67,1.14)
 if(t<1.23)G((human.handR[0]+108-59*eat)*(1-fly)+365*fly,(human.handR[1]-58)*(1-fly)+347*fly,-.38*(1-eat),[.78-.24*eat,.74-.71*eat],()=>{
 R(-175,-105,350,207,w,11,k,7)
 P('M-174 92 L-18 -23 Q0 -42 18 -23 L171 92',null,k,4)
 P('M-167 -98 L-30 10 Q0 37 26 11 L165 -98',w,k,6)
 C(0,12,34,y,k,5)
 L([-14,12,-4,23,17,0],k,7)
 L([-141,51,-99,51],k,4);L([-141,70,-71,70],k,4)
 })
 if(t<1.19)pose('handR')
 if(spit>.01){
 seq(15,j=>{let u=e(2.51,3.54+.057*j),x=349+u*890*(rand(j)-.5)
 G(x,345-u*(1244-488*rand(20+j))+1233*u*u,u*j,1-u*.6,()=>P('M-6 -23 L8 -18 L11 22 L-12 20Z',j%3===0?w:y,k,2))})
 G(363+4*wave(1),354+2*wave(1),-.061+.036*wave(2),[.79,1.15*spit],()=>{
 P('M-112 0 Q-221 73 -196 256 L-187 337 l26 -19 l22 20 l27 -21 l22 20 l24 -21 l24 20 l25 -19 l28 22 l25 -17 l26 18 l22 -19 l25 20 l26 -22 l25 22 l31 -19 Q233 128 112 0Z',w,k,6)
 L([-135,87,136,87],k,4)
 P('M-175 129 L166 109 L179 196 L-160 210 Z',y)
 T('1.852 €',2,194,88,k,'Kalam',700)
 seq(27,i=>R(-124+i*9,226,2+rand(i)*6,48,k))
 })
 }
 }
}
