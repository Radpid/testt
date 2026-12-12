export default {
 name:'Pièce jointe',art:'Travelling aux crayons graphite',
 pitch:'La copie d’examen s’envole et le travelling suit la fiche agrafée du jury jusqu’au guichet des autorisations.',
 colors:['#B9B9B4','#F8CE4E','#1C1A1C','#F7F7F1'],
 cues:[.13,.53,1.22,1.81,2.24,2.74,3.54,3.98,4.36],
 draw(c,t,{G,C,L,T,E,R,P,rand,seq,pop,e,wave,actor}){
 const k='#1c1a1c',g='#b9b9b4',y='#f8ce4e',w='#fffffd',paper='#f7f7f1'
 const pan=e(1.43,2.86),lift=e(.86,1.6),air=Math.sin(pan*Math.PI),bang=pop(3.21,3.66),hit=e(3.29,3.51)-e(3.57,3.97)
 R(0,0,540,960,paper)
 // Casiers du fond
 G(-787*pan,0,0,1,()=>{
 seq(8,i=>seq(5,j=>{
 const x=i*188-38,z=122*j-31
 R(x,z,185,119,w,1,g,1.5)
 R(x+44,z+18,108,31,paper,3,g,2)
 L([x+58,z+34,x+83+46*rand(i+j),z+33],g,2)
 L([x+66,z+64,x+68,z+82,x+124,z+81,x+126,z+64],g,5)
 seq(16,h=>L([x+8+h*11,z+110,x+17+h*11,z+102],g,1))
 }))
 })
 G(-1070*pan,16*hit,0,1,()=>{
 actor(0,116,279+19*lift,1.68,1,t<.93?'listen':'sad',{look2:[1,1],p:e(.92,1.67),headTilt:1+14*lift})
 actor(1,418,231,1.46,-1,t<.94?'write':'point',{expr:'focused',armR:[22+9*lift,19+7*lift],p:lift,look2:[.9,.86]})
 const press=e(2.5,2.95)-e(3.92,4.41)
 const clerk=only=>actor(2,1188,267,1.83,1,t<3.31?'read':'reach',{only,targetR:[1369+press*(6+28*hit),576-press*(141-64*hit)],item:null,p:hit,look2:[1,.85],armR:[37+31*e(2.56,2.93)-19*hit-42*e(3.82,4.42),21-4*hit],gestureR:'hold',headTilt:8+6*hit})
 clerk()
 actor(0,1503,259+22*bang,1.65,-1,t<3.45?'listen':'sigh',{p:e(3.45,4.77),expr:t<3.45?'worried':'sad',look2:[1,.66],headTilt:1+16*bang})
 R(-41,523,1876,521,w,0,k,5)
 L([-34,534,1662,534],k,1.5)
 seq(3,i=>G(714+i*91,201,0,1,()=>{
 R(0,0,79,321,paper,2,k,3);C(38,276,12,w,k,3)
 R(11,14,55,123,w,0,k,2);seq(6,j=>L([22,31+14*j,49,32+14*j],g,2))
 }))
 seq(3,i=>G(605+177*i,532,0,1,()=>seq(11+Math.floor(rand(i)*19),j=>R(22*rand(j+i),-15*j,153,13,w,2,k,2))))
 // Carte d’autorisation
 G(1438,682,-.13,1+.11*hit,()=>{
 R(-157,-121,314,242,paper,11,k,6)
 R(-149,-112,297,224,w,7,k,2)
 T('Erlaubnis',0,-43,49,k,'Kalam',700)
 L([-117,-29,115,-32],k,3)
 C(-83,30,34,y,k,2)
 L([-103,31,-88,44,-63,14],k,6)
 seq(4,i=>L([-23,10+i*16,100+rand(i)*19,9+i*16],g,3))
 if(t>3.47)G(0,0,-.16,1.32-.32*e(3.47,3.79),()=>{
 L([-93,91,95,-101],k,21);L([-93,-99,91,99],k,17)
 L([-105,101,87,-111],k,2)
 })
 })
 G(245+933*pan,693-254*air,-.1+.44*air+.06*wave(.63),1-.26*pan,()=>{
 R(-144,-145,287,323,y,2,k,4)
 T('Anlage',0,-77,48,k,'Kalam',700)
 seq(6,i=>L([-99,-45+i*25,58+43*rand(i),-46+i*25],k,3))
 P('M-3 100 Q18 66 13 127 Q56 106 75 119',null,k,2)
 G(-557*lift,-205*lift,-1.7*lift,1,()=>{
 R(-151,-167,301,346,w,1,k,4)
 T('Prüfung',0,-98,53,k,'Kalam',700)
 seq(7,j=>L([-116,-64+j*28,-11+78*rand(j),-66+j*28],g,3))
 G(44,59,-.14,pop(.14,.66),()=>{
 C(0,0,74,null,k,6)
 L([-30,-34,31,34],k,14);L([-34,30,28,-33],k,12)
 })
 })
 G(-126,-111-165*lift,-.31+2*lift,1,()=>{
 P('M10 26 V-45 C10 -82 51 -82 51 -45 V22 C51 46 21 46 21 22 V-31',null,k,6)
 },1-lift)
 })
 if(t>2.6)G(1435,682-76*(1-hit),-.21+.18*hit,.87,()=>{
 R(-101,-48,202,48,w,7,k,5)
 R(-112,-14,224,20,k,4)
 P('M-48 -48 Q-9 -111 -43 -169 C-96 -275 91 -278 43 -169 Q14 -103 48 -48Z',y,k,6)
 seq(9,i=>L([-83+19*i,-21,-65+19*i,-38],k,2))
 },e(2.6,3.02)-e(3.8,4.19))
 if(t>2.6&&t<4.2)clerk('handR')
 })
 // Rebord de guichet, au premier plan
 G(-1591*pan,15*hit,0,1,()=>{
 R(-41,895,2267,138,paper,3,k,4);seq(21,i=>L([i*115,906,i*115-63,962],g,2))
 G(1037,0,0,1,()=>{R(-90,-144,199,1039,w,0,k,5);R(-80,-144,162,1039,paper,0,k,2)})
 })
 }
}
