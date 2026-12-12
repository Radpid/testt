// Le mouvement à ancre avance d'un cran aux coups de la bande-son.
// s = 0 à 39,793 s. Le dernier déplacement du balancier finit à 42,120 s.
function passageDuTemps(c,A,s){
  if (s<=.105 || s>=4.72) return
  const {G,R,C,P,Q,S,L,E,T,e,seq}=A
  const {PI,sin,cos}=Math, tau=2*PI
  const ivoire='#fffdf1',nuit='#141316',or='#f8ce4e'
  const u=Math.min(s,2.327), entree=e(.105,.69,s), fin=e(4.13,4.72,s)
  const arrivee=e(2.327,2.96,s), date=e(2.51,3.04,s)
  const pas=.484, premier=39.866-39.793
  let cran=0
  for(let i=0;i<5;i++){
    const d=u-premier-i*pas
    cran+=e(-.039,.028,d)+.16*(e(.018,.051,d)-e(.051,.12,d))
  }
  const swing=.274*cos((u-premier)*PI/pas)
  const laiton=(x,y,r)=>Q(x-.72*r,y-r,x+.58*r,y+r,'#584326','#f9d775','#fcefd1','#957949','#ffde79','#685539','#ead6a4')
  const acier=(x,y,r)=>Q(x-r,y-r,x+r,y+r,'#413e39','#bcb7aa',ivoire,'#656059','#262325','#968e80','#fff9ea','#494238')
  function rouage(x,y,r,z,tour){
    G(x,y,tour,1,()=>{
      const denture=new Path2D()
      for(let k=0;k<z;k++) for(const [a,d] of [[0,.82],[.19,1],[.55,1],[.65,.82]]){
        const p=tau*(k+a)/z
        denture.lineTo(d*r*cos(p),d*r*sin(p))
      }
      denture.closePath()
      c.fillStyle=laiton(0,0,r);c.fill(denture)
      c.strokeStyle=nuit;c.lineWidth=.71;c.stroke(denture)
      C(0,0,r*.68,nuit,'#d7c299',.63)
      seq(6,i=>G(0,0,i*tau/6,1,()=>L([0,r*.18,0,r*.72],'#bda270',1.45)))
      C(0,0,r*.26,acier(0,0,r*.37),nuit,.73)
      L([-1,1,1,-1],nuit,.7)
    })
  }
  const zoom=.69+.31*entree+.02*e(.7,2.327,u)
  G(156,214+26*(1-entree)-5*e(.7,2.327,u),0,zoom,()=>{
    R(-136,-135,268,292,S(0,9,131,'#110f12f0','#17121966','#0c0b0c00'))
    // Châssis ajouré des poids, suspension et lentille du balancier.
    for(const dir of [-1,1])G(0,0,0,[dir,1],()=>{
      P('M45 43Q39 59 42 79Q42 102 29 107Q23 108 25 101Q26 98 29 100Q28 104 31 102Q44 91 30 55Z',acier(27,79,22),nuit,1.34)
      P('M42 54Q40 60 40 77Q43 95 33 103',null,'#f8eabf',.73)
    })
    G(0,48,swing,1,()=>{
      R(-2.2,0,4.4,49,laiton(0,21,6),.5,nuit,1)
      C(0,48,13.2,nuit,ivoire,.47)
      C(0,48,11.9,laiton(0,48,12),nuit,.78)
      C(0,48,9.7,null,nuit,.65)
      C(0,48,8.3,S(-3,44,13,ivoire,or,'#755639'))
      C(-2.8,44.1,1.93,ivoire)
      R(-1.9,61,3.8,3.3,'#c7ab72',.7,nuit,.81)
    })
    C(0,2,73.6,'#171314',nuit,2.42)
    C(0,0,73.1,acier(0,0,73),nuit,1.42)
    C(0,0,69.8,'#2d2927',nuit,1.1)
    seq(120,i=>G(0,0,tau*i/120,1,()=>L([-.33,-69.1,.08,-66.8],i%5?'#ae9b7c':ivoire,.61)))
    C(0,0,66.1,laiton(0,0,66),nuit,1.28)
    C(0,0,63.4,S(8,-16,82,ivoire,'#f0ebdd','#aca18c'),nuit,1.3)
    C(0,0,60.9,null,'#877a68',.72)
    C(0,0,49.8,null,'#948271',.7)
    seq(60,i=>G(0,0,i*tau/60,1,()=>{
      if(i%5)L([0,-58.7,0,-55.1],nuit,.99)
      else{
        P('M0 -59 L2 -53 L0 -47 L-2 -53Z',nuit)
        if(i%15===0){
          C(0,-53.6,1,'#edc856')
          P('M0 -44L3 -40L0 -36L-3 -40Z',nuit)
        }
      }
    }))
    // Fenêtre au bas du cadran, avec les deux pignons démultipliés.
    const guichet='M-26 20Q0 5 26 20Q22 38 0 42Q-22 38 -26 20Z'
    P(guichet,'#18161a','#655746',1.86)
    c.save();c.clip(new Path2D(guichet))
    rouage(-14.6,21,10,12,-cran*tau/12)
    rouage(.1,30,10.6,12,cran*tau/12+.148)
    rouage(13.9,16.3,12,14,-cran*tau/14)
    c.restore()
    P('M-25 20Q0 5 25 20',null,'#fff9e6',.81)
    // Aiguille des heures, des minutes et trotteuse.
    for(const [a,k] of [[-1.009+cran*.00038,.729],[.244+cran*.0023,1]]){
      G(0,0,a,k,()=>{
        P('M-1 10L-2 -22C-7 -26 -4 -33 0 -43C4 -33 7 -26 2 -22L1 10Z',nuit,nuit,.91)
        E(0,-28,1.31,4,'#e1d1b5')
      })
    }
    G(0,0,(cran+33)*tau/60,1,()=>{
      P('M-.8 16L-1.36 -47L0 -55L1.36 -47L.8 16Z',or,'#583b19',.77)
      C(0,13,2.8,'#ebc35c',nuit,.68);C(0,13,1.34,nuit)
    })
    C(0,0,5.3,nuit)
    C(0,0,3.9,laiton(0,0,4))
    L([-1.9,-1.7,1.9,1.7],nuit,1.13)
    // Un dernier rai apparaît sur le verre au moment de l'arrêt.
    const x=-130+239*e(1.48,2.327,u)
    c.save();c.beginPath();c.arc(0,0,64,0,tau);c.clip()
    R(-68,-69,136,138,Q(x-37,-16,x+37,16,'#fff0','#fffbea17','#fffce855','#fff9e000'))
    c.restore()
    if(s>2.327){
      const large=93*arrivee
      G(0,135,0,1,()=>{
        const h=14.9*arrivee
        R(-large,-h,2*large,2*h,'#131214f5',1.17)
        for(const y of [-1,1]){
          L([-large,h*y,large,h*y],or,1.07*arrivee)
          L([-large*.91,(h+2.25)*y,large*.91,(h+2.25)*y],ivoire,.47*arrivee)
        }
        for(const dir of [-1,1])G(large*dir,0,0,[dir*arrivee,arrivee],()=>{
          P('M0 -15Q-11 -15 -10 -21Q-9 -26 -4 -23Q-6 -20 -6 -21 M0 15Q-11 15 -10 21Q-9 26 -4 23Q-6 20 -6 21',null,'#f2cd72',1)
          P('M-2 0L2 -4L6 0L2 4Z',or,nuit,.9)
        })
        c.save();c.beginPath();c.rect(-large,-h,large*2,h*2);c.clip()
        G(0,7.3+6*(1-date),0,1,()=>{
          c.direction='ltr'
          T('15 . 01 . 2018',0,0,21.5,ivoire,'Plex',700)
        },date)
        c.restore()
      })
    }
  },entree*(1-fin))
}
