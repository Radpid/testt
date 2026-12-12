// Le pavillon suit d'abord la main, puis la cage thoracique. Les olives
// restent sur la tête, même pendant le hochement qui précède la réponse.
function consultation(c,A,t){
  const {C,E,P,G,L,m,e}=A
  const s=t-21.04
  const a=(x,y)=>e(x,y,s),curve=(...k)=>jeu(s,...k)
  const ink='#1c1a1c',gold='#f8ce4e',grey='#cfcfca'
  const reach=a(.25,1.35)-a(2.94,3.98)
  const grip=a(.43,1.31)-a(2.98,3.98)
  const breath=curve(1.13,0,1.87,1,2.52,.12,2.83,.56,3.38,0)
  const speak=a(3.14,3.42)-a(4.01,4.35)
  const nod=speak*Math.sin((s-3.1)*9)
  const man=acteur(c,A,'fermier',t,115,278-13*breath,1.055,1,{
    tilt:.08+.13*reach-.23*a(3.16,4.04),turn:.74-.23*reach,lean:.012-.029*breath,
    eye:[1,-.28+reach*1.14],brow:.28-.31*reach,parle:.71*(a(-.2,.06)-a(.49,.86)),
    closed:.93*(a(1.41,1.82)-a(2.37,2.8)),talk:.17*breath,blinks:[21.59,24.25],
    main:{x:105+12*breath,y:601+35*reach,a:.75+.11*reach,pose:'repos',flex:.91}
  })
  const x=m(338-19*Math.sin(2.7*s),170+9*breath,grip)
  const y=m(526+15*speak,455-13*breath,grip)-42*Math.sin(Math.PI*grip)
  const tilt=.066+.18*reach+.076*nod
  const reachBody=.023-.135*reach
  const dr=acteur(c,A,'medecin',t,397+11*reach,217+47*reach+4*nod,1.035,-1,{
    turn:.7-.15*reach,tilt,lean:reachBody,eye:[.92,.17+.67*reach],
    parle:.92*speak,blinks:[21.61,23.31,24.15],tension:.37*reach,
    brow:.21-.64*reach+.23*speak,smile:.49*speak,swing:reach,
    main:{x,y,a:-.23-.13*reach,grip:[61,-6],pose:'pince',flex:.87+.1*grip,size:.98}
  })
  const ear=dr.oreille.map((p,i)=>m(dr.iris[i],p,1.57))
  const [ex,ey]=ear
  const forkX=ex-69-17*reach, forkY=ey+176-13*reach
  const side=dr.iris[0]-57,low=dr.iris[1]+6
  function tube(d,w=7){
    P(d,null,ink,w);P(d,null,'#ffffff',w*.27)
  }
  c.save();c.lineJoin=c.lineCap='round'
  man.complet()
  dr.base()
  // L'arc postérieur émerge de derrière la mâchoire. La lyre et le
  // tuyau devant la blouse passent ensuite sous l'avant-bras.
  tube('M'+[forkX,forkY]+' C'+[forkX-62,forkY-16,side-4,low+118,side+20,low+78],5.9)
  tube('M'+[ex,ey]+' C'+[ex+39,ey+8,ex+20,forkY-8,forkX,forkY],6.9)
  E(ex+3,ey,10.7,6.8,ink,.12)
  C(ex+5,ey-1,2.2,grey)
  const sag=curve(-.4,86,.56,93,1.46,105,3.1,112,3.75,119,4.5,83)
  const botX=.53*forkX+.47*x+16*Math.sin(Math.PI*reach)
  const botY=y+sag+32, radius=27+.38*(forkX-x)
  const cable='M'+[forkX,forkY]+' C'+[forkX-12,forkY+107,botX+radius,botY,botX,botY]+
    ' C'+[botX-radius,botY,x+8,y+59,x+10,y+13]
  P(cable,null,ink,8.5)
  C(forkX,forkY,7.3,ink)
  G(x,y,-.28+.18*grip,1,()=>{
    E(-12,1,21,24,grey,.1,ink,3.7)
    E(-9,0,17,19,'#fff',.1,ink,2.15)
    E(-6,0,9,11,grey,.1,ink,2.28)
  })
  dr.avant()
  G(x,y,-.28+.18*grip,1,()=>{
    P('M-8 -7 Q-16 0 -7 8 L5 9 L9 23 L18 21 L13 1 Q10 -8 -8 -7Z',grey,ink,2.9)
    L([11,20,19,17],ink,3.1)
  })
  dr.pouce()
  for(const beat of [1.43,2.24]){
    const p=(s-beat)/.47
    if(p<0||p>=1)continue
    G(x-13,y,0,1,()=>{
      c.beginPath();c.arc(0,0,27+p*29,1.33,4.95)
      c.strokeStyle=gold;c.lineWidth=5*(1-p)+.5;c.stroke()
    },Math.sin(p*Math.PI))
  }
  c.restore()
}
