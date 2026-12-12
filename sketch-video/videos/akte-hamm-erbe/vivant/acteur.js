// Les acteurs reçoivent leurs prises dans le repère du décor, et non dans
// le repère de la caméra. Le papier et les doigts partagent les mêmes points.
function impulsion(t,a,b){const x=clamp((t-a)/(b-a));return x*x*(3-2*x)}
function jeu(t,...ks){
  let x=ks[1]
  for(let i=2;i<ks.length;i+=2)x+=(ks[i+1]-ks[i-1])*impulsion(t,ks[i-2],ks[i])
  return x
}
function acteur(c,A,role,t,x,y,k,dir,pose={}){
  const {G,R,P,Q,C,E,L,T,seq,e,m}=A
  const {cos,sin,abs,atan2,acos,hypot,max,min}=Math
  const phase={fermier:.03,medecin:1.13,amie:2.6,juge:2.1,mandataire:.77,infirmiere:.54,aide:1.58}[role]
  const respiration=sin(t*2.88+phase),vie=sin(4.09*t+phase)
  const sursaut=(pose.swing||0)
  const souple=(a,b)=>a==null?b:a
  const lean=(pose.lean||0)+.0065*respiration
  const tilt=(pose.tilt||0)+.013*vie+.01*respiration
  const regard=pose.eye||[.93,0]
  const bat=(pose.blinks||[]).reduce((v,z)=>max(v,impulsion(t,z-.084,z)*(1-impulsion(t,z,z+.13))),0)
  const parle=pose.parle||0
  const state={headScale:.86,brow:0,tension:0,smile:0,squint:0,turn:.52,...pose,tilt,lean,
    drag:clamp(.5+.5*sursaut)*2-1,blink:max(bat,pose.closed||0),lookX:regard[0],lookY:regard[1],
    talk:(pose.talk||0)+parle*(.12+.64*(.5+.5*sin(t*24+phase))+.23*(.5+.5*sin(37*t)))}
  const moveX=-261*sin(lean),moveY=261*(1-cos(lean))-2.3*respiration
  const shifter=(p,q)=>[p*cos(lean)-q*sin(lean)+moveX,p*sin(lean)+q*cos(lean)+moveY]
  const map=([X,Y])=>[x+dir*k*X,y+k*Y]
  const world=(fn)=>G(x,y,0,[k*dir,k],fn)
  const near=shifter(-66+5*sursaut,144+2*vie-6*max(0,sursaut))
  const far=shifter(60,137-2*vie)
  const hx=7*state.turn+58*sin(tilt)+sursaut*3,hy=23+3*sin(tilt)+.92*respiration+9*(1-cos(tilt))
  const cranien=(u,v)=>map(shifter(hx+.86*(u*cos(tilt)-v*sin(tilt)),hy+.86*(u*sin(tilt)+v*cos(tilt))))
  const iris=cranien(10+23*state.turn,0)
  const arm=(s,h,other)=>{
    const target=h||{x:x+k*dir*(other?75:-43),y:y+k*419,a:1.41,pose:'repos',flex:.6}
    const mode=target.pose||'repos',flex=souple(target.flex,.42),g=souple(target.size,1.095)
    const fp=target.grip||({pince:[55,-4],index:[85,-15],paume:[56,-12],poing:[46,0],repos:[45,0]}[mode])
    const a=target.a??0
    const px=dir*(target.x-x)/k-g*(fp[0]*cos(a)-fp[1]*sin(a))
    const py=(target.y-y)/k-g*(fp[0]*sin(a)+fp[1]*cos(a))
    const D=hypot(px-s[0],py-s[1]),d=atan2(py-s[1],px-s[0])
    // Une légère avancée de l’omoplate prolonge le geste.
    if(D>230){const delta=min(14,(D-230)*.8);s=[s[0]+delta*cos(d),s[1]+delta*sin(d)]}
    const len=hypot(px-s[0],py-s[1])
    const foreshorten=max(.59,min(1,.43+len/228))
    const hi=max(126*foreshorten,len*.532),lo=max(111*foreshorten,len*.481)
    const cosine=(hi*hi+len*len-lo*lo)/(2*hi*max(1,len))
    const beta=acos(max(-1,min(1,cosine)))
    const ang=d+(target.bend??(other?-1:1))*beta
    const elbow=target.coude?[(target.coude[0]-x)*dir/k,(target.coude[1]-y)/k]:[s[0]+hi*cos(ang),s[1]+hi*sin(ang)]
    const wrist=[px,py]
    if(window.mesure)window.mesure.push({t,role,len,other,k,elbow:map(elbow),wrist:map(wrist),s:map(s),a,mode})
    const hand=z=>G(px,py,a,g,()=>doigts(c,A,role,mode,flex,z))
    const sleeve=()=>manche(c,A,role,t,s,elbow,wrist,other)
    return {hand,sleeve}
  }
  const main=arm(near,pose.main,false),second=arm(far,pose.autre,true)
  const base=()=>{
    world(()=>{
      second.sleeve();second.hand(0);second.hand(1)
      G(moveX,moveY,lean,1,()=>{
        cou(c,A,role,t,hx,hy,state)
        costume(c,A,role,t,state)
        G(hx,hy,tilt,state.headScale,()=>portrait(c,A,role,t,state))
      })
    })
  }
  const avant=()=>world(()=>{main.sleeve();main.hand(0)})
  const pouce=()=>world(()=>main.hand(1))
  const complet=()=>{base();avant();pouce()}
  return {base,avant,pouce,complet,iris,oreille:cranien(-43-10*state.turn,10)}
}
