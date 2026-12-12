// Les trois rafales sont calées sur les froissements de papier du mix.
// Un feuillet est une surface cintrée, projetée avec son encre et son ombre.
function deflation(c,A,s){
  if(s<1.38)return
  const {G,Q,L,rand,e,clamp,m,seq}=A
  const {sin,cos,PI,max,exp}=Math
  const I='#19181a',or='#f8ce4e',lait='#fffdf1',tau=PI*2
  const dates=[2.227,2.354,2.48]
  const titres=['Rechnung','Forderung','Mahnung']
  const defs=[
    // abscisse et ordonnée d'arrivée, roulis, bascule, taille, source, durée
    [115,763,-.39,.78,1.08,-201,145,.79],
    [427,750,.36,.83,1.16,706,105,.748],
    [263,812,-.093,.74,1.47,-287,390,.693]
  ]
  function shape(v){
    const p=new Path2D()
    for(const [x,y] of v)p.lineTo(x,y)
    p.closePath();return p
  }
  function bill(group,layer){
    const when=dates[group],impact=s-when
    const [ex,ey,roll,pitch,scale,ox,oy,duration]=defs[group]
    const sign=group===1?-1:1,under=layer<0
    const dt=impact-layer*.027
    const p=clamp(1+dt/duration)
    if(p===0)return
    const j=20*(group+1)+layer,seed=rand(j)
    const skim=1-p
    const drift=e(.03,.93,p)
    const fan=e(.72,1,p)
    const delay=max(0,dt)
    const spring=exp(-19*delay)*sin(44*delay)
    const wobble=sin(tau*p*1.4+j)*skim
    const slide=1-exp(-18*delay)
    const px=m(ox,ex,drift*.7+p*p*.3)+sign*((group===2?18:32)*slide+ondulation(p)*8)+layer*15*sign*(1.9-fan)
    const py=m(oy,ey,p*p*.85+p*.15)+21*skim*sin(p*tau+seed*tau)-10*spring-layer*5
    const phi=roll+sign*(1.24*skim-.38*sin(p*PI)+.37*wobble+.04*spring)+layer*.145*sign*fan
    const theta=pitch+.51*sin(tau*p*1.35+j)*sin(PI*p)+.14*spring
    const yaw=sign*(.7*skim+.28*sin(p*2.7*PI)*sin(p*PI)+.065*layer)
    const cp=cos(phi),sp=sin(phi),ca=cos(theta),sa=sin(theta),cy=cos(yaw),sy=sin(yaw)
    const k=scale*(.48+.52*drift+.176*sin(PI*p)+.034*spring)
    const wind=skim*47+sin(p*PI)*37+spring*8
    const kink=4+3*sin(j)+spring*7
    const phase=tau*p*1.7+seed*3
    function project(x,y){
      const curl=(y/136)**2*kink+wind*(.92*sin(phase+y*.012)*(.28+.7*(y/136)**2)+.32*sin(x*.02+phase))
      const qx=x*cy-curl*sy
      const d=curl*cy+x*sy
      const qy=y*ca-d*sa
      const depth=d*ca+y*sa
      const f=1100*k/(1100-depth*k)
      return [px+(qx*cp-qy*sp)*f,py+(qx*sp+qy*cp)*f]
    }
    function ondulation(t){return sin(PI*t)*sin(tau*t+j)}
    function line(x1,y1,x2,y2,col,w=1){
      const points=[]
      const N=under?2:6
      for(let i=0;i<=N;i++)points.push(...project(m(x1,x2,i/N),m(y1,y2,i/N)))
      L(points,col,k*w)
    }
    function rect(x,y,x1,y1,fill,edge,width=1){
      const v=[]
      const N=under?4:9
      for(let n=0;n<N;n++)v.push(project(m(x,x1,n/N),y))
      for(let n=0;n<N;n++)v.push(project(x1,m(y,y1,n/N)))
      for(let n=0;n<N;n++)v.push(project(m(x1,x,n/N),y1))
      for(let n=0;n<N;n++)v.push(project(x,m(y1,y,n/N)))
      const path=shape(v)
      c.fillStyle=fill;c.fill(path)
      if(edge){c.lineWidth=width*k;c.strokeStyle=edge;c.stroke(path)}
      return path
    }
    function plane(x,y,paint){
      const a=project(x,y),b=project(x+1,y),d=project(x,y+1)
      c.save()
      c.transform(b[0]-a[0],b[1]-a[1],d[0]-a[0],d[1]-a[1],a[0],a[1])
      paint()
      c.restore()
    }
    function word(x,y,text,size,serif=false,col=I){
      plane(x,y,()=>{
        c.direction='ltr';c.textAlign='left';c.textBaseline='alphabetic'
        c.font='700 '+size+'px '+(serif?'serif':'Plex')
        c.fillStyle=col;c.fillText(text,0,0)
      })
    }
    // Ombre qui se resserre au contact, filet des tranches superposées.
    G(-6-18*skim,5+skim*37,0,1,()=>rect(-104,-132,104,132,'#0e0b115e'))
    const left=project(-104,-22),right=project(104,38)
    const paper=under?Q(...left,...right,'#9b9686','#ddd7c8','#fffff8','#b8b2a1'):
       Q(...left,...right,'#d7cfbf','#fffcf4','#f2eee2','#e1daca','#fffcf4')
    const edge=rect(-104,-132,104,132,paper,I,1.39)
    c.save();c.clip(edge)
    line(-96,-126,-96,126,'#6c6860',.67)
    line(-92,-126,-92,126,'#b7b0a1',.58)
    if(under){
      line(-80,-105,85,-105,I,1.3)
      rect(-80,-118,-43,-109,or)
      line(-61,-85,-61,120,'#3f393b',1.18)
      line(66,-81,66,120,'#605e58',.88)
      seq(14,i=>line(-79,-80+14*i,84,-80+14*i,'#8e8a7f',.73))
      c.restore();return
    }
    word(-81,-98,titres[group],22,true)
    rect(45,-119,85,-96,or)
    word(51,-104,'−  €',13.5,false)
    line(-81,-89,84,-89,I,1.66)
    line(-81,-85,84,-85,I,.8)
    // Sur la liasse la plus proche le solde passe au-dessus du tableau.
    const montant=group===2?-141:0
    const lignes=group===2?60:0
    word(-79,-67+lignes,'Posten',9.4)
    word(1,-67+lignes,'Soll',9.4)
    word(48,-67+lignes,'Haben',9.4)
    line(-81,-61+lignes,84,-61+lignes,I,1.07)
    for(const x of [-81,-11,32,84])line(x,-63+lignes,x,48+lignes,'#655f56',.73)
    seq(7,i=>{
      const y=-54+14*i+lignes
      line(-81,y+7,84,y+7,'#706c61',.57)
      line(-76,y,-71+48*rand(j+i+33),y,'#403d39',1.95)
      line(-77,y+3,-53+29*rand(j+i+77),y+3,'#77746b',.87)
      if(i===2||i===5)line(50,y,77,y,'#675f53',1.42)
      else {
        const amount=6+14*rand(j-i)
        line(1,y,1+amount,y,'#4e493e',2.08)
        line(-7,y,-3,y,'#171619',1.28)
      }
    })
    line(-81,48+lignes,84,48+lignes,I,1.17)
    rect(-81,54+montant,84,107+montant,I)
    word(-75,72+montant,'SALDO',9,false,lait)
    line(-75,84+montant,77,84+montant,'#fff9d459',.74)
    const points=[[-74,78],[-61,76],[-52,83],[-31,77],[-19,91],[4,87],[15,96],[34,89],[55,101]]
    const step=e(-.245,.017,dt)
    seq(points.length-1,i=>{
      const a=points[i],b=points[i+1],h=clamp(step*(points.length-1)-i)
      if(h>0)line(a[0],a[1]+montant,m(a[0],b[0],h),m(a[1],b[1],h)+montant,or,3.54)
    })
    if(step>.95){
      line(54,101+montant,46,101+montant,or,3.2)
      line(54,101+montant,51,94+montant,or,3.2)
    }
    word(42,72+montant,'− €',14,false,or)
    line(-77,118,84,118,'#403c37',.61)
    // Reflet mobile du papier couché et pli du coin supérieur.
    const a=project(-99,-119),b=project(99,119)
    c.fillStyle=Q(...a,...b,'#fffae095','#fbf3d905','#16100d04','#231a1230','#fffde600')
    c.fill(edge)
    const lift=20+17*skim+8*spring+8*sin(phase)*sin(PI*p)
    const A0=project(104-lift,-132),A1=project(104,-132+lift*1.15),A2=project(103,-132)
    c.fillStyle='#252118b8';c.fill(shape([A0,A1,A2]))
    const corner=shape([A0,A1,project(104-lift,-132+lift)])
    c.fillStyle=Q(...A0,...A1,'#faf5e3','#c3bcab','#fbfaf5')
    c.fill(corner);c.lineWidth=.85*k;c.strokeStyle=I;c.stroke(corner)
    c.restore()
  }
  // Trois paquets, trois impacts. La liasse la plus proche ferme l'éventail.
  for(let group=0;group<3;group++){
    for(let layer=-2;layer<=0;layer++)bill(group,layer)
  }
}
