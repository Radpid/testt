export default {
 name:"Un fil jusqu’à l’aube",
 art:"Rotatif à la mine de plomb",
 pitch:"Le cadran d’un téléphone compte quinze minutes avant que son fil nous mène aux deux signatures du matin.",
 colors:['#1C1A1C','#F7F7F1','#F8CE4E','#FFFFFF'],
 cues:[.18,.79,1.51,2.13,2.82,3.55,4.27],
 draw(c,t,A){
 const {R,C,E,P,L,G,T,e,seq,rand,wave,pop}=A
 const ink='#1c1a1c',gold='#F8CE4E',white='#ffffff',sheet='#f7f7f1',lead='#9a9a94',dawn=e(1.86,3.29),hang=pop(1.52,2.05)
 R(0,0,540,960,sheet)
 seq(92,i=>L([i*12-500,975-327*dawn,i*12-140,570-327*dawn],'#D5D5D2',1))
 G(37,-38-768*dawn,0,.84,()=>{
 G(260,484,-.085,1,()=>{
 E(17,167,240,74,'#1c1a1c25')
 P('M-159 -158 Q-193 -159 -195 -109 L-242 154 Q-255 219 -191 224 H198 Q251 224 238 162 L198 -111 Q194 -158 157 -158Z',white,ink,5)
 P('M-235 171 Q-227 199 -187 199 L195 198 Q231 198 238 169',null,ink,3)
 seq(57,i=>L([-192+7*i,220,-174+7*i,201],ink,1))
 for(let i of [-1,1])G(i*134,-152,0,1,()=>{R(-34,-37,68,58,white,5,ink,4);L([-27,-14,27,-14],ink,3)})
 C(0,33,152,gold,ink,4)
 C(0,33,141,white,ink,3)
 seq(60,i=>G(0,33,i*Math.PI/30,1,()=>L([0,-136,0,i%5?-130:-121],ink,i%5?2:4)))
 let a=e(.14,1.78)*Math.PI/2
 c.beginPath();c.moveTo(0,33);c.arc(0,33,114,-Math.PI/2,a-Math.PI/2);c.fillStyle=gold;c.fill()
 G(0,33,a,1,()=>L([0,5,0,-117],ink,5)); C(0,33,7,ink)
 R(-86,53,172,54,sheet,4,ink,2)
 T(Math.round(a*30/Math.PI)+' min',0,96,46,ink,'Kalam')
 })
 G(261-11*hang,149+117*hang,-.09+(1-hang)*(.09+.033*wave(4)),1,()=>{
 P('M-226 46 C-219 -104 215 -104 226 46 L162 51 C133 -19 -136 -19 -160 51Z',gold,ink,5)
 P('M-173 -14 Q-99 -65 95 -42',null,white,6)
 for(let s of [-1,1])G(169*s,44,s*.12,1,()=>{
 R(-61,-21,122,77,gold,19,ink,5)
 R(-66,35,132,23,white,9,ink,4)
 seq(11,i=>L([-51+i*9,53,-43+i*9,41],ink,1.4))
 seq(3,i=>P('M'+(-34-i*18)+' '+(78+i*17)+' q'+(34+i*18)+' 21 '+(68+i*36)+' 0',null,ink,2.3+1.6*wave(3,i)))
 })
 })
 let y=212+122*hang
 let wire=[]
 seq(340,i=>{let u=i/339;wire.push(28+22*Math.cos(u*119)+31*(1-u),y+(661-y)*u+17*Math.sin(u*119))})
 L(wire,ink,3)
 P('M49 666 C44 912 467 635 452 1140',null,ink,4)
 })
 G(0,-864*dawn,0,1,()=>{
 c.beginPath();c.rect(-5,555,550,408);c.clip();
 R(-5,561,550,420,sheet);L([-3,561,547,561],ink,2);L([270,562,270,967],lead,1.7)
 A.actor(0,161,748+5*wave(.33),1.41,-1,t<1.87?'phone':'listen',{p:e(.01,2.01),expr:'focused',look2:[.48,.23],talk:.56*e(1.23,1.72)})
 A.actor(1,375,718+8*wave(.47),1.46,1,t<1.98?'phone':'listen',{p:e(0,1.96),headTilt:-3+wave(.8)*4,look2:[.62,.35]})
 })
 G(0,991*(1-dawn),0,1,()=>{
 R(-5,-28,555,996,sheet,3,ink,3)
 A.actor(0,131,176,1.59,1,'write',{p:e(2.95,3.82),look2:[.8,.91],item:null})
 A.actor(2,405,181,1.59,-1,'write',{p:e(3.52,4.37),look2:[.82,.91],item:null})
 R(-5,375,552,602,sheet,0,ink,3);seq(43,j=>L([j*13-4,398,j*13+15,377],lead,1));L([0,399,540,399],ink,2)
 })
 G(270,618+991*(1-dawn),-.08,.84,()=>{
 R(-222,-344,456,770,gold,10,ink,4)
 R(-232,-362,450,766,white,8,ink,4)
 seq(5,i=>R(-165,-243+32*i,292-65*rand(i),8,lead,4))
 P('M-16 -324 H16 V-308 H32 V-276 H16 V-260 H-16 V-276 H-32 V-308 H-16Z',gold,ink,3)
 seq(2,i=>{
 let h=e(2.94+.65*i,3.79+.65*i),y=i*200+59
 L([-167,y,151,y],ink,2)
 const path=u=>[-155+258*u+16*Math.sin(u*29),y-13-68*Math.sin(u*24+i)*Math.exp(-u*2)-19*u]
 let a=[];seq(160,j=>a.push(...path(j/159*h)))
 L(a,ink,4)
 let [x,b]=path(h)
 G(x+474*(1-e(2.52+i*.51,3.06+i*.56))+453*e(3.83+i*.67,4.18+i*.67),b-46*e(0,.01,1-h)*(1-e(2.7+i*.62,3.03+i*.62)),-2.14+.09*wave(4,i),1,()=>{
 P('M0 0 L-24 48 L-15 75 H15 L24 48Z',gold,ink,3);L([0,0,0,45],ink,3);C(0,45,5,ink)
 R(-23,69,46,367,i?gold:white,17,ink,4)
 seq(4,j=>R(-23,76+9*j,46,4,ink))
 })
 })
 })
 }
}
