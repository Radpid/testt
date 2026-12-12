export default {
 name:'Les trois coups',
 art:'Bureau baroque gravé au trait',
 pitch:'Un timbre en bois rebondit de lettre en lettre sous les yeux du chirurgien, puis le programme universitaire se déploie à côté des trois refus.',
 colors:['#FFFFFF','#1C1A1C','#F8CE4E','#9A9A94'],
 cues:[.31,.8,1.29,1.73,2.2,2.71,3.54,4.27],
 draw(c,t,A){
 const {R,C,E,P,L,T,G,Q,S,e,m,clamp,rand,seq,pop,wave}=A
 const w='#FFFFFF',ink='#1C1A1C',y='#F8CE4E',faint='#D9D9D1',bg='#F7F7F1',hatch='#9A9A94'
 let times=[.8,1.73,2.71],stack=times.map(h=>e(h-.42,h-.03)),recoil=0,stamp=0
 times.forEach((h,i)=>{
 let drop=e(h-.38,h)-e(h+.055,h+.32)
 stamp=Math.max(stamp,drop)
 recoil+=e(h-.05,h)-e(h,h+.3)
 })
 let diploma=pop(3.21,4.16)
 R(0,0,540,960,bg)
 seq(38,i=>L([i*15,0,i*15,777],faint,1.5))
 // cabinet of certificates
 for(let j=0;j<2;j++) G(140+j*244,235+j*50,(j?1:-1)*recoil*.045,.89,()=>{
 R(-113,-185,235,389,faint,12,ink,3)
 R(-120,-194,231,386,w,8,ink,4)
 R(-113,-187,217,373,null,8,hatch,2)
 R(-92,-165,176,327,bg,1,ink,2)
 seq(34,i=>L([-111,-170+i*10,-94,-183+i*10],hatch,1.45))
 E(-4,-88,36,51,null,0,hatch,2)
 seq(9,i=>R(-65,-14+15*i,125-rand(i)*32,4,faint))
 for(let a of [-1,1])for(let b of [-1,1])G(-3+98*a,169*b,0,[a,b],()=>{
 P('M-16 7 C-108 -31 -73 30 -47 17 C-41 12 -52 5 -57 10 M5 -19 C-27 -82 31 -68 18 -43 C11 -33 7 -45 11 -50',null,ink,2.4)
 P('M-10 5 Q-40 -58 -4 -21 Q-15 -39 7 -42 Q16 -30 11 -18 Q34 -32 18 2 Q-2 19 -10 5Z',w,ink,2)
 })
 })
 G(0,9*recoil,-.008*recoil,1,()=>{
 let act=t<.78?'listen':t<1.53?'shock':t<2.66?'think':t<3.45?'sigh':'read'
 A.actor(0,166-21*recoil+41*diploma,288+21*recoil+22*diploma,1.96,1,act,{expr:t<.78?'focused':t>3.48?'focused':'worried',headTilt:-5*recoil+10*diploma,look2:[.78-diploma,.75],p:act==='read'?e(3.46,4.66):act==='shock'?e(.78,1.06):act==='think'?e(1.53,2.2):act==='sigh'?e(2.66,3.19):e(0,.66)})
 P('M-60 570 Q182 580 604 565 L676 995 H-118 Z',bg,ink,6)
 seq(30,i=>{
 let d=586+i*13
 P(`M-12 ${d} q201 ${-6+rand(i)*12} 494 -2 t106 0`,null,faint,2)
 })
 P('M-38 910 H581 V977 H-40Z',w,ink,6)
 seq(80,i=>L([i*7,955,i*7+27,916],hatch,1.6))
 // examination notices
 seq(3,i=>{
 let h=times[i],swipe=e(h+.05,h+.48)
 G(389+342*(1-stack[i])-swipe*(294-i*165),729-61*(1-stack[i])+swipe*(i===1?31:1)+44*diploma,.58*(1-stack[i])+(i-1)*swipe*.24,.91-.26*diploma,()=>{
 R(-117,-125,253,283,faint,3,ink,2)
 R(-126,-135,252,282,w,4,ink,4)
 seq(4,j=>R(-103,-103+j*14,183-rand(j)*74,5,hatch,1))
 T(''+(i+1),-67,104,75,ink,'Kalam')
 if(t>=h) G(25,27,.21*i-.26,pop(h-.14,h+.26),()=>{
 C(0,0,69,y,ink,5);C(0,0,57,null,ink,2)
 P('M-28 -29 L29 31 M30 -34 L-28 33',null,ink,13)
 })
 })
 })
 // engraved handle
 G(426+83*e(2.88,3.44)-40*stamp,240+493*stamp-691*e(2.98,3.6),.21*(1-stamp)*wave(.6),[1+.077*recoil,1-.142*recoil],()=>{
 R(-119,-56,238,58,ink,11)
 R(-131,-85,262,68,w,8,ink,5)
 R(-117,-69,234,37,y,6,ink,3)
 P('M-97 -87 C-100 -147 -20 -99 -25 -189 C-26 -239 -97 -222 -87 -309 C-78 -417 80 -417 90 -306 C98 -215 27 -231 27 -189 C23 -103 100 -143 96 -87Z',w,ink,6)
 seq(13,i=>P(`M${7+i*2} -370 Q${89+i*3} -302 ${37+i} -239`,null,hatch,1.9))
 R(-41,-229,82,19,y,7,ink,4)
 R(-39,-159,78,18,ink,7)
 seq(20,i=>L([-70+7*i,-39,-56+7*i,-62],ink,1.25))
 E(-44,-319,13,31,y,.56)
 })
 // paper roll opens
 G(105-359*(1-diploma),459+139*(1-diploma),-.15+.03*wave(.6),.71,()=>{
 let u=e(3.47,4.4)
 R(-121,-12-58*u,242,14+291*u,w,2,ink,4)
 G(0,-29*u,0,[1,u||.01],()=>{
 T('Studium',0,35,48,ink,'Kalam')
 seq(7,i=>R(-89,64+22*i,162-rand(i)*52,6,hatch,2))
 C(66,178,38,y,ink,3)
 P('M40 172 L65 156 L94 172 L65 186 Z M49 181 L49 190 L65 197 L81 190 L81 181 L65 190Z',ink)
 })
 for(let dy of [-57*u,227*u]){
 R(-135,dy-23,264,46,bg,20,ink,4)
 E(121,dy,13,22,faint,0,ink,3)
 }
 })
 })
 }
}
