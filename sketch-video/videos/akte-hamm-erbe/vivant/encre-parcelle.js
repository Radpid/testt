// Le plan se soulève au bord du pli. Les façades, la moisson et le chemin
// sont dessinés dans le même espace que les tranches du carton.
function parcelleDessin(c,t,A){
  const {C,R,L,P,G,e,m,seq,rand,clamp}=A
  const {sin,cos,PI}=Math
  const I='#1C1A1C',W='#FFFFFF',Y='#F8CE4E',gris='#85857D',pale='#D9D9D1',papier='#F8F8F3'
  R(-120,-200,780,1400,papier)
  if(!parcelleDessin.points){
    const motif=document.createElement('canvas')
    motif.width=motif.height=24
    const a=motif.getContext('2d')
    a.fillStyle='#deded7';a.beginPath();a.arc(12,12,1.4,0,PI*2);a.fill()
    parcelleDessin.points=c.createPattern(motif,'repeat')
    parcelleDessin.points.setTransform(new DOMMatrix().scale(.5))
  }
  R(-120,-200,780,1400,parcelleDessin.points)
  const q=clamp(t/3.9),spin=.919-.67*(1-(1-q)**1.64),ca=cos(spin),sa=sin(spin)
  const elevation=.99-.51*e(.12,3.55,t),ct=cos(elevation),st=sin(elevation)
  const lift=e(.03,.93,t),scale=.755+.273*lift+.134*q
  function map(x,y,z=0){
    const u=x*ca+y*sa,v=y*ca-x*sa,k=scale*1540/(1540+v*ct-z*st)
    return [264+u*k,354-16*(1-e(1.86,2.77,t))+(1-lift)*47-(v*st+z*ct)*k,k]
  }
  const pt=(...v)=>map(...v).slice(0,2)
  const line=(a,b,color=I,width=1.6)=>L([...pt(...a),...pt(...b)],color,width)
  function poly(pts,color,edge=I,width=1.92){
    const shape=new Path2D()
    for(const a of pts)shape.lineTo(...pt(...a))
    shape.closePath()
    if(color){c.fillStyle=color;c.fill(shape)}
    if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke(shape)}
    return shape
  }
  const hatch=(shape,spacing=5,color=gris,w=.79)=>{
    c.save();c.clip(shape);c.beginPath()
    for(let i=100;i<1200;i+=spacing){c.moveTo(i,0);c.lineTo(i-800,800)}
    c.strokeStyle=color;c.lineWidth=w;c.stroke();c.restore()
  }
  const pop=(a,d)=>{
    const x=e(a,a+d,t)
    return x+.111*sin(PI*x)*x+.072*(e(a+.67*d,a+.95*d,t)-e(a+.95*d,a+1.29*d,t))
  }
  const X=176,H=112,Z=-34*lift
  function cote(a,b){
    const p=poly([[...a,0],[...b,0],[...b,Z],[...a,Z]],pale)
    hatch(p,5.1,I,.96)
    for(const f of [.8,.23])line([...a,Z*f],[...b,Z*f],I,.88)
  }
  cote([X,H],[X,-H]);cote([X,-H],[-X,-H])
  const dessus=poly([[-X,-H],[X,-H],[X,H],[-X,H]],W)
  const peinture=e(.23,1.51,t)
  if(peinture>0){
    const limite=m(-175,175,peinture)
    poly([[-175,-111],[limite,-111],[limite,111],[-175,111]],Y,null)
    if(peinture<.98)line([limite,-109],[limite,110],W,3)
  }
  // Rang des semis et bande de chemin réservée à l'entrée de la ferme.
  seq(12,i=>{
    const f=i*14+1,h=e(.4+i*.066,1.01+i*.066,t)
    if(h>0)line([f,102],[f,m(102,-103,h)],I,1.22)
  })
  const a=e(.65,1.48,t)
  if(a>.003){
    const w=17*a
    poly([[-73-w,45],[-73+w,45],[-60+w,-43],[-29+w,-110],[-29-w,-110],[-60-w,-43]],W,I,1.46)
    seq(14,i=>{
      const y=-94+rand(i+108)*127
      const x=-60+(y< -43?(-43-y)*.453:-(y+43)*.145)+rand(i+76)*15-9
      line([x,y],[x+5,y+2],gris,.83)
    })
  }
  const corners=[[-172,108],[172,108],[172,-108],[-172,-108],[-172,108]]
  const encre=e(.065,1.22,t)*4
  seq(4,i=>{
    const a=corners[i],b=corners[i+1],u=clamp(encre-i)
    if(!u)return
    const p=[m(a[0],b[0],u),m(a[1],b[1],u)]
    line(a,p,I,2.4)
    if(u<1)C(...pt(...p),5.5,Y,I,1.8)
    C(...pt(...a),2.6,W,I,1.35)
  })
  c.strokeStyle=I;c.lineWidth=2;c.stroke(dessus)
  // Les jeunes peupliers déplient leur couronne à tour de rôle.
  function peuplier(x,y,h,start,i){
    const v=pop(start,.31);if(v<.002)return
    const [xx,yy,k]=map(x,y)
    G(xx,yy,.046*sin(t*3+i),[k*h*.92,k*v*h*ct],()=>{
      const forme='M-2 -10C-22 -13 -14 -52 -7 -63Q1 -79 8 -61Q24 -7 -2 -10Z'
      P(forme,W,I,1.94)
      const ombre='M-3 -11Q-21 -23 -6 -61Q-5 -33 -3 -11Z'
      P(ombre,pale);P('M0 0L-1 -52M0 -21L7 -34M-1 -31L-8 -43',null,I,1.76)
    })
  }
  function grange(){
    const b=pop(.66,.62)
    if(b<.001)return
    const fx=(x,y,z)=>[x-76,y+20,z*b]
    const forme=(ps,col,w=1.93)=>poly(ps.map(v=>fx(...v)),col,I,w)
    const trace=(x1,y1,h1,x2,y2,h2,w=1.71,g=I)=>line(fx(x1,y1,h1),fx(x2,y2,h2),g,w)
    // Murs de colombage et croix de la grande porte.
    forme([[43,0,0],[43,72,0],[43,72,54],[43,0,54]],papier)
    forme([[-43,0,0],[43,0,0],[43,0,54],[0,0,96],[-43,0,54]],W)
    trace(-43,0,54,43,0,54,2.19)
    trace(-43,0,33,43,0,33,2.34)
    trace(43,0,33,43,72,33,2.1)
    trace(-21,0,75,21,0,75,1.69)
    trace(0,0,96,0,0,54,2.18)
    trace(-42,0,0,-42,0,54,2.65)
    trace(42,0,0,42,0,54,2.89)
    trace(43,36,0,43,36,54,1.8)
    seq(4,i=>trace(-42+21*i,0,i%2?34:53,-21+21*i,0,i%2?53:34,2.15))
    forme([[-22,0,0],[-22,0,32],[22,0,32],[22,0,0]],Y)
    trace(0,0,32,0,0,0,2.16)
    trace(-22,0,28,0,0,6);trace(0,0,6,22,0,28)
    const [px,py]=map(...fx(0,0,65))
    C(px,py,5*b,Y,I,1.56)
    for(const y of [10,46]){
      forme([[43,y,7],[43,y+16,7],[43,y+16,26],[43,y,26]],W,1.2)
      trace(43,y+8,7,43,y+8,26,1);trace(43,y,16,43,y+16,16,1)
    }
    const toit=forme([[0,-5,98],[0,77,98],[48,77,52],[48,-5,52]],pale)
    hatch(toit,5.4,I,.86)
    trace(-49,-4,50,0,-4,98,3.51)
    trace(0,-4,98,49,-4,50,3.51)
    if(t>1.17){
      const zz=83+27*pop(1.17,.23)
      forme([[12,49,82],[24,49,71],[24,49,zz],[12,49,zz]],W,1.61)
      forme([[24,49,71],[24,59,71],[24,59,zz],[24,49,zz]],pale,1.52)
      forme([[10,47,zz],[26,47,zz],[26,61,zz],[10,61,zz]],pale,1.46)
      seq(3,i=>{
        const u=(t*1.03+i/3)%1
        const [px,py]=map(...fx(18+u*24,53,zz+7+u*47))
        G(px,py,0,.54+u,()=>{
          C(0,0,7,W)
          P('M-6 4Q-9 -4 -4 -4Q3 -9 6 -1',null,gris,1.28)
        },sin(PI*u)*e(1.31,1.6,t))
      })
    }
  }
  const elements=[]
  const inserer=(x,y,f)=>elements.push([y*ca-x*sa,f])
  for(const [i,x,y,h,s] of [[0,-148,78,1.2,.34],[1,-143,32,.88,.52],[2,-138,-16,1,.75],[3,-145,-65,.72,.92],[4,-9,89,.98,1.11],[5,158,91,1.15,1.4],[6,140,75,.82,1.62]]){
    inserer(x,y,()=>peuplier(x,y,h,s,i))
  }
  inserer(-76,48,grange)
  for(let i=0;i<6;i++)for(let j=0;j<7;j++){
    const x=8+i*28,y=88-j*28
    const v=pop(1.19+i*.116+j*.123,.292)
    if(v<=0)continue
    inserer(x,y,()=>{
      const [u,p,k]=map(x,y)
      G(u,p,.115*sin(3.2*t+.45*i+.3*j)+.06,[k*.56,k*.57*v],()=>{
        P('M0 0Q-2 -13 0 -41M-1 -6Q-8 -21 -15 -15M-1 -12Q7 -26 15 -22',null,I,2.35)
        seq(5,l=>G(0,-16-l*5,l%2?.54:-.52,1,()=>{
          P('M0 0Q-9 -7 0 -14Q8 -9 0 0Z',l%3?Y:W,I,1.66)
        }))
      })
    })
  }
  elements.sort((a,b)=>b[0]-a[0]).forEach(([,fn])=>fn())
  seq(4,i=>{
    const x=405-52*t+i*35,y=167+sin(2*t+i)*8-11*cos(i*4)
    const dy=-3-5*sin(t*8+i)
    G(x,y,.13*sin(i+t),.75,()=>{
      P('M-13 '+dy+' Q-5 -5 0 3Q6 -4 13 '+dy,null,I,2.2)
    },e(.63,1.33,t))
  })
}
