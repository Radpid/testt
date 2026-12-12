export default {
 name:'Le huit liquide',art:'Croquis de laboratoire à l’encre',
 pitch:'Une bille de potassium éclate sur une conduite coupée et renaît dans le souffle de la patiente.',
 colors:['#F7F7F1','#1C1A1C','#F8CE4E','#B9B9B4'],
 cues:[.17,.92,1.26,1.95,2.38,2.78,3.55,4.14],
 draw(c,t,{actor,R,P,C,E,L,T,G,e,m,wave,seq,rand,pop}){
 const k='#1c1a1c',g='#b9b9b4',y='#f8ce4e',w='#fffffd',paper='#f7f7f1'
 R(0,0,540,960,paper)
 const drop=(x,z,r,a=0,marked=false)=>G(x,z,a,r,()=>{
 C(0,0,1,y,k,.066)
 P('M-.85 .31 C-.61 1.08 .47 1.19 .89 .3',null,k,.027)
 E(-.48,-.59,.29,.12,w,-.62)
 C(-.72,-.31,.074,w)
 if(marked)T('K⁺',0,.38,1.1,k,'Kalam',700)
 })
 const gasp=e(.99,1.34)-e(1.48,1.9),say=pop(2.31,2.99),fall=e(0,1.14)
 // Courbe interrompue en arrière-plan
 G(-324*t,361,0,1,()=>seq(9,i=>G(324*i,0,0,1,()=>{
 P('M0 0 H51 Q74 -34 91 0 H122 L134 22 L157 -145 L173 78 L190 0 H220 Q244 -67 272 0 H324',null,g,2)
 })))
 G(272+85*say,302-166*say,-.8+.46*fall+.99*say+.06*gasp,1+.11*gasp,()=>{
 seq(2,i=>G(0,-29+65*i+(i?1:-1)*(57*gasp+165*say),0,[1,i?-1:1],()=>{
 R(-79,-840,158,831,w,1,k,5)
 seq(14,j=>L([j%4===0?36:53,-86-j*41,77,-86-j*41],k,2))
 seq(64,j=>L([-79,-82-j*9,-62,-99-j*9],g,1.4))
 L([-71,-815,-71,-34],k,1.4)
 R(-98,-52,196,54,w,13,k,5)
 seq(19,j=>L([-91+10*j,-38,-92+10*j,-6],k,2))
 E(0,-6,96,17,w,0,k,5)
 E(0,-6,69,11,i?y:k,0,k,2)
 if(i)seq(2,j=>R(-42+j*62,1,23,39,w,4,k,4))
 if(!i&&t<1.17)drop(0,-238+217*fall*fall,54,.74-.45*fall,true)
 }))
 seq(27,i=>{
 const d=e(1.04,1.94+rand(i)*.95),a=rand(i+40)*5-4
 if(d>0&&d<1)drop(343*Math.sin(a)*d,-774*d*(1.22-d)+284*d*Math.cos(a),m(7,31,rand(i+31))*(1-d),d)
 })
 },1-say*.67)
 G(262,303,.57*gasp,.75+.35*gasp,()=>{
 seq(2,j=>G(0,0,j*Math.PI,1,()=>{
 P('M95 -73 L137 -40 L124 2 L174 5 L121 61 L117 25 L80 25Z',y,k,4)
 L([178,-65,221,-83],k,4);L([189,27,246,36],k,3)
 }))
 },e(1.01,1.23)-e(2.18,2.55))
 if(say>0)G(253,515,0,say,()=>{
 seq(8,i=>{let u=(t*.61+i/8)%1;drop(44+u*188,-161-u*346+24*wave(.6,i),19*(1-u))})
 G(14,-198+7*wave(1.4),-.094+.023*wave(1.2),[1+.02*wave(2.6),1-.05*wave(2.6)],()=>{
 const shape='M-86 115 C-337 4 -169 -246 91 -139 Q302 -58 172 71 Q104 133 6 127 L-82 204 L-42 122Z'
 G(6,7,0,1,()=>P(shape,w,k,2))
 P(shape,w,k,6)
 P('M-174 -43 Q-131 -158 41 -139',null,k,2)
 P('M-144 -55 L141 -68 L154 13 L-143 22 Z',y)
 T('8,11',0,22,141,k,'Kalam',700)
 T('mmol/L',0,77,39,k,'Kalam',700)
 })
 })
 const arrive=e(1.38,2.52)
 G(128-8*gasp,653+12*wave(.4),-.14+.08*say,1.67,()=>{
 R(-134,-97,174,491,w,72,k,5)
 R(-129,-88,143,450,null,64,g,2)
 actor(1,0,0,1,1,t<1.09?'idle':t<2.31?'shock':'speak',{p:e(2.2,3.8),expr:t>1.09?'worried':'focused',talk:t<2.1?0:.46+.37*wave(2.82),look2:[1,-1.3+arrive],headTilt:6-11*gasp})
 })
 actor(2,740-309*arrive,619+6*wave(1.2),1.46,-1,t<2.45?'walk':t<3.12?'listen':'think',{expr:'focused',look2:[1,.34-.47*e(3.21,3.85)],p:e(2.99,4.35)})
 }
}