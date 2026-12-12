const knots=[[42,510],[105,478,170,306,96,335],[7,371,106,586,201,489],[303,384,74,330,148,487],[210,616,175,450,223,445],[265,440,187,533,293,442],[272,536,328,440,345,434],[320,498,391,447,427,421],[510,361,406,328,385,422],[370,492,472,446,505,398]]
function writing(u){
 let h=Math.min(u*(knots.length-1),knots.length-1.00001),n=Math.floor(h),a=h-n,b=1-a,k=knots[n+1]
 return [0,1].map(j=>knots[n].at(j-2)*b**3+3*k[j]*a*b*b+3*k[j+2]*a*a*b+k[j+4]*a**3)
}
export default {
 name:'L’envol de la signature',
 art:'Encre et origami au trait',
 pitch:'La signature tracée le premier novembre s’échappe en hirondelle et survole les trois jours qui la séparent du bloc.',
 colors:['#F7F7F1','#1C1A1C','#F8CE4E','#9A9A94'],
 cues:[.09,.34,.81,1.39,1.72,2.24,2.96,3.55,4.27],
 draw(c,t,A){
 const {R,C,E,P,L,T,G,Q,S,e,m,clamp,rand,seq,pop,wave}=A
 const blue='#1C1A1C',night='#1C1A1C',ivory='#FFFFFF',flame='#F8CE4E',write=e(.06,1.52),lift=e(1.71,3.28),land=e(4.05,4.85)
 const rise=e(1.35,1.83)
 R(0,0,540,960,ivory)
 // High currents
 G(0,-100+105*lift,0,1,()=>{
 C(317,360,196,flame)
 seq(31,i=>{
 let d=176+i*17
 P(`M-30 ${d} q170 ${-60+30*wave(.4,i*.1)} 312 4 t340 -97`,null,ivory,1+i*.09)
 })
 },lift)
 seq(2,j=>G(-140+j*690,75+lift*130+j*658,.18*wave(.2),1,()=>{
 seq(43,i=>P(`M-345 ${i*7} Q-94 ${-120+i*6} 85 ${i*3} T446 ${-54+i*11}`,null,'#1C1A1C76',1.45))
 },.35+.6*lift))
 // surface of the document
 G(250,443+lift*825,-.16+.19*lift,1.06-.22*lift,()=>{
 G(-250,-445,0,1,()=>{
 R(-130,-210,815,1370,ivory,3,'#9A9A94',3)
 seq(9,i=>R(i%2?-28:10,22+28*i,514-rand(i)*98,6,'#D9D9D1'))
 R(-31,538,606,2,blue)
 R(-31,552,606,1,blue)
 G(332,640,-.12,1,()=>{
 R(-99,-35,198,70,flame,2,night,3)
 T('01 NOV',0,19,45,night,'Kalam')
 })
 seq(12,i=>R(23,746+25*i,534-rand(i+89)*160,6,'#D9D9D1'))
 // broken bristles
 let last=writing(0)
 for(let i=1;i<=360*write;i++){
 let at=writing(i/360),d=at[1]-last[1]
 L([...last,...at],blue,d>0?5+d*1.35:3.3)
 L([last[0]+7,last[1]+4,at[0]+7,at[1]+4],'#1C1A1C91',rand(i)+.4)
 last=at
 }
 G(0,0,0,1,()=>{
 if(t<1.5)return
 let f=e(1.5,1.77)
 P(`M499 398 Q${498-f*216} ${415+f*145} ${490-487*f} ${409+100*f}`,null,night,5)
 })
 let [x,y]=writing(write)
 G(x+238*rise,y-375*rise,.55-.16*wave(1.1),1,()=>{
 P('M0 0 L-45 -91 L-32 -189 H32 L45 -91Z',Q(-44,0,44,0,night,blue,'#9A9A94',blue),night,3)
 P('M0 0 L-15 -124 H0Z',ivory)
 C(0,-86,10,night,ivory,3)
 R(-54,-710,108,556,flame,18,night,4)
 seq(58,i=>L([23,-207-8*i,50,-233-8*i],night,1.2))
 R(-55,-181,110,37,night)
 R(-54,-158,108,11,ivory)
 })
 })
 })
 // date leaves flutter past
 seq(3,i=>{
 let f=e(2.0+.78*i,2.67+.78*i),j=i+2
 G(535-167*f,-268+975*f+14*wave(.8,i),.5*(1-f)+(f-.96)*1.8*wave(.6,i),.59+f*.32,()=>{
 P('M-150 -125 L122 -155 Q132 -43 144 47 L154 127 L-122 153Z','#1C1A1C24')
 P('M-152 -145 L118 -153 Q112 -35 148 140 Q32 114 -129 133Z',ivory,blue,3)
 P('M-152 -145 L118 -153 L120 -104 L-149 -97Z',blue)
 T('NOV',-20,-111,34,ivory,'monospace')
 T('0'+j,-7,44,149,blue,'Georgia')
 if(i===2){R(-19,61,23,55,flame);R(-35,77,55,22,flame)}
 P('M152 139 Q120 123 84 127 Q122 99 133 65Z','#D9D9D1',blue,3)
 },e(0,.35,f)*(i===2?1:1-e(2.94+.78*i,3.13+.78*i)))
 })
 G(0,0,0,1,()=>{
 A.actor(0,145-58*lift+26*land,757-84*lift,1.57,1,t<1.78?'write':'think',{p:t<1.78?e(0,1.69):e(1.8,3.7),armR:t<1.78?[29+4*wave(1.7),74+6*wave(1.4)]:undefined,look2:[.52,.83-1.6*e(1.5,2.4)],headTilt:t<1.78?8:-9})
 })
 // fountain pen ink takes flight
 const emerge=pop(1.72,2.53), flap=wave(1.64)
 let bx=481-196*lift-43*wave(.6)*lift,by=377-63*lift+39*wave(.8)*lift+12*land
 G(bx,by,-.42+.4*lift+.21*flap,.02+1.11*emerge,()=>{
 seq(28,i=>{
 let a=(t*.91+rand(i))%1
 E(-49-302*a,33*a+rand(i+16)*a*92,8*rand(i*82)*(1-a),2.7,blue,-.26)
 })
 for(let s of [1,-1]) G(-9,-5,-.25*s+.12*flap,[s*.76,-.77*flap],()=>{
 P('M-17 10 Q-34 -135 -223 -235 Q-157 -174 -166 -137 L-207 -155 L-160 -108 L-207 -128 L-156 -80 L-200 -90 C-124 -27 -70 11 19 8Z',s===1?blue:night)
 P('M-37 -29 Q-69 -122 -167 -188 Q-99 -114 -37 -29Z',ivory)
 })
 P('M99 -20 Q74 -42 53 -31 C17 -12 -15 -45 -78 19 L-223 51 Q-126 43 -86 43 L-184 98 L-47 41 C46 37 42 13 73 -4Z',night)
 P('M60 -3 Q47 34 -47 41 Q3 30 12 3Z',ivory)
 P('M75 -4 Q56 2 44 14 L39 -14Z',flame)
 C(66,-21,4,ivory)
 },e(1.7,1.89))
 }
}
