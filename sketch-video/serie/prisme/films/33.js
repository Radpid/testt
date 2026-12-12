const path=[[0,380,745],[.41,468,555],[.68,410,456],[1.13,236,635],[1.44,123,540],[1.79,185,688],[2.18,365,460],[2.57,225,387],[2.98,353,688],[3.57,269,342],[4.29,270,817],[4.58,270,1054],[5,312,1155]]
export default {
 name:"La bille et demie",art:"Flipper au feutre et graphite",
 pitch:"La bille d’un calcul hypothétique frôle la cible des 34 points et retombe entre les leviers de l’élève infirmière.",
 colors:['#1C1A1C','#F7F7F1','#F8CE4E','#FFFFFF'],
 cues:[.27,.68,1.44,1.8,2.18,2.57,2.98,3.57,4.29],
 draw(c,t,A){
 const {R,C,E,P,L,G,T,Q,S,seq,wave,e}=A
 const navy='#1c1a1c',mint='#ffffff',pink='#F8CE4E',acid='#F8CE4E',ice='#ffffff',paper='#f7f7f1'
 const hit=d=>Math.exp(-14*Math.abs(d-t)),gasp=e(3.43,3.86)
 const pos=u=>{
 let k=path.findIndex(v=>v[0]>=u);if(k<1)return path[0].slice(1)
 let [a,x,y]=path[k-1],[b,x1,y1]=path[k],p=(u-a)/(b-a)
 return [x+(x1-x)*p,y+(y1-y)*(k===10?p*p:k===9?p*(2-p):p)]
 }
 let [x,y]=pos(t)
 let kick=path.reduce((z,p)=>z+hit(p[0]),0)
 R(0,0,540,960,navy)
 G(270+kick*wave(16)*7,459+kick*wave(20)*6,.021*wave(.35),1.04,()=>{
 G(-270,-459,0,1,()=>{
 R(0,0,540,960,paper)
 seq(72,i=>L([i*12-160,196,i*12+63,-18],'#cccccb',1.2))
 A.actor(0,270+(x-270)*.12,149-9*gasp,1.54,1,t<3.45?'listen':'shock',{view:'front',p:e(3.4,4.71),look2:[(x-270)/200,.89],headTilt:1+4*wave(.6)-gasp*6})
 G(0,119,0,[1,.879],()=>{
 R(0,231,540,718,paper)
 for(let s of [-1,1])G(270,0,0,[s,1],()=>{
 P('M95 324 Q218 540 225 785 L126 864 H257 V250Z',ice,navy,4)
 P('M197 344 L151 376 L216 443 L214 649 L136 726 L192 606 L178 474 L121 403Z',ice,navy,3)
 P('M179 616 L113 690 L165 678 L120 748 L211 643 L166 652Z',acid,navy,3)
 seq(17,i=>C(236,302+i*34,8,Math.floor(t*13+i)%5?ice:pink,navy,2))
 })
 R(53,187,434,125,pink,22,navy,4)
 R(63,195,414,109,ice,16,navy,3)
 T('WENN …',147,235,30,navy,'Kalam')
 let val=t<.68?'?':t<1.44?'17':t<1.93?'17,5':(Math.min(32.5,17.5+Math.floor((t-1.93)*19)/2)).toFixed(1).replace('.',',')
 G(159,283,0,1,()=>T(val,0,5,57,navy,'monospace'))
 L([260,218,260,280],pink,5)
 T('ZIEL',375,234,30,navy,'Kalam')
 T('34',373,291,62,navy,'monospace')
 seq(18,i=>R(78,206+5*i,383,1,'#1c1a1c21'))
 G(271,570,.15*wave(.23),1,()=>{
 seq(17,i=>G(0,0,i*Math.PI*2/17,1,()=>P('M-8 65 L-10 176 L8 214 L4 65Z','#cccac7')))
 C(0,0,72,ice,navy,4)
 G(0,0,-t*3,1,()=>seq(9,i=>G(0,0,i*Math.PI*2/9,1,()=>R(-6,41,12,22,navy,4))))
 L([-19,0,19,0],pink,18);L([0,-19,0,19],pink,18)
 })
 ;[[140,443,1.44,'17,5'],[381,361,.68,'17']].forEach(([a,b,time,v],i)=>{
 G(a,b,0,1+.18*hit(time),()=>{
 C(0,17,75,navy);C(0,0,72,i?mint:pink,navy,3)
 C(0,-8,59,ice,navy,3)
 G(0,-8,t*(i?-2:2),1,()=>seq(16,j=>G(0,0,j*Math.PI/8,1,()=>C(0,48,4,navy))))
 T(v,0,5,32,navy,'monospace')
 C(0,-5,74,'rgba(248,206,78,'+hit(time)+')')
 })
 })
 for(let i of [1,-1])G(270+174*i,761,0,[-i,1],()=>{
 G(0,0,.51-.91*(hit(i===1?2.98:1.79)**.45),1,()=>{
 P('M0 -34 L129 -17 Q154 0 129 17 L0 34 A34 34 0 0 1 0 -34',ice,navy,4)
 L([39,0,111,0],acid,9)
 C(0,0,18,navy,pink,4)
 })
 seq(4,k=>G(14+k*38,879-761,0,1,()=>P('M0 0 L23 19 L0 38 L8 19Z',wave(4,k)>0?navy:pink)))
 })
 seq(12,i=>{
 let [a,b]=pos(t-.012*(12-i))
 C(a,b,3+i*1.6,'#f8ce4e98')
 })
 C(x+5,y+13,26,'#1c1a1c55')
 C(x,y,27,S(x-11,y-15,44,ice,paper,'#9b9b9b',navy,ice),navy,2)
 E(x-7,y-12,11,6,ice,-.52)
 path.forEach(([s,a,b])=>{
 let f=(t-s)*3.3;if(f<=0||f>1)return
 G(a,b,f,1,()=>seq(9,j=>G(0,0,j*.698,1,()=>P('M0 '+(37+64*f)+' l-5 -23 10 0Z',acid))),1-f)
 })
 })
 })
 })
 }
}
