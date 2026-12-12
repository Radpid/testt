// Tirage dessiné, cheville gauche de face. Origine sur le trait du pilon tibial.
function radio25(c,t,A,highlight=0,novembre=false){
  const {G,Q,S,R,T,C,P,L,seq,rand,clamp}=A
  const ink='#1c1c1b', white='#fdfdfa', gold='#F8CE4E'
  const bright='#f7f7f3', soft='#ffffff84', shade='#1818175c'
  c.save()
  c.lineCap=c.lineJoin='round'
  R(-160,-220,320,440,'#fff')
  R(-159.1,-219.1,318.2,438.2,null,1,'#a5a59e',.7)
  R(-155,-214,310,422,null,2,ink,.9)
  R(-152,-211,304,416,ink,1)
  function clip(d,f){
    c.save();c.clip(new Path2D(d));f();c.restore()
  }
  // Irradiation diffuse, cortex en réserve et double contour de la plaque.
  function volume(d,fill,r,interior){
    P(d,null,'#ffffff0d',r*4.2)
    P(d,fill,'#ffffff30',r*2.15)
    clip(d,interior)
    P(d,null,'#f9f9f7af',r)
    P(d,null,bright,.72)
  }
  function nib(d,col=soft){
    P(d,col)
  }
  // Trabécules organisées en faisceaux. L'angle courant change avec la position
  // pour que les stries de la diaphyse s'évasent à l'approche du plafond.
  function network(x,y,w,h,ang,splay,count,len,seed,alpha=1){
    G(x,y,ang,1,()=>{
      for(let j=0;j<3;j++){
        c.beginPath()
        for(let i=j;i<count;i+=3){
          const n=i*7+seed
          const a=rand(n)-.5,b=rand(n+1),px=a*w,py=b*h
          const arc=((1-b)*.21+b*a)*splay+(rand(n+2)-.5)*.81
          const l=len*(rand(n+3)*.86+.25)
          const u=l*Math.sin(arc),v=l*Math.cos(arc)
          c.moveTo(px,py)
          c.quadraticCurveTo(px+u*.44+rand(n+4)*1.7-.85,py+v*.45,px+u,py+v)
        }
        c.strokeStyle=['#ffffff4d','#11111035','#ffffff79'][j]
        c.lineWidth=[.54,.6,.26][j]
        c.stroke()
      }
    },alpha)
  }
  clip('M-151 -210H151V204H-151Z',()=>{
    R(-152,-211,304,416,S(-39,14,257,'#434341','#242423','#111110'))
    // Faible modelé du mollet, de la cheville et des parties molles.
    P('M-107 -228C-98 -142 -99 -87 -113 -41C-124 -6 -144 18 -133 71Q-120 115 -151 174L-164 228H99C104 146 99 125 112 78C124 36 95 -29 94 -97L92 -228Z',Q(-135,10,113,-14,'#84847d4a','#c4c4bd29','#8a8a852c','#deded931','#93939032'),'#f7f7f742',.75)
    nib('M-88 -221C-82 -90 -98 -27 -118 33C-103 -1 -82 -60 -80 -221Z','#ffffff21')
    nib('M79 -207Q75 -51 101 35Q82 -67 86 -213Z','#ffffff1a')
    P('M-118 73Q-113 116 -134 154M88 -20Q110 56 94 98',null,'#ffffff2c',1)
    // Arrière-plan du tarse, superpositions du calcanéum et du médio-pied.
    volume('M-80 95Q-70 80 -42 74L22 75C45 70 61 86 59 105C58 140 43 169 4 175Q-51 176 -71 144L-89 127Z',
      S(-3,122,75,'#62625e','#b9b9b3','#787874'),1.8,()=>{
        network(-16,77,145,86,-.11,1.3,273,16,130,.83)
        network(-25,117,129,62,.93,-1.7,148,18,914,.59)
        nib('M-60 153Q5 184 55 124Q8 186 -60 153')
        P('M-16 146Q17 134 42 100M33 95Q-12 139 -58 138',null,shade,1.2)
      })
    volume('M-133 168Q-120 147 -94 140L-69 153L-62 184L-83 218H-149Z',
      Q(-127,156,-69,199,'#adada6','#777773','#b0b0aa'),1.4,()=>{
        network(-107,131,69,87,.43,-1,134,14,773)
      })
    volume('M-67 160Q-34 160 -19 142Q6 148 15 170L-2 226H-89Q-62 182 -67 160Z',
      Q(-48,145,-11,209,'#b1b1aa','#777773','#b6b6af'),1.6,()=>{
        P('M-47 161Q-24 169 -36 195L-48 209M-64 176Q-40 185 -28 180',null,soft,1)
        network(-22,143,90,88,.43,-1.3,182,14,722)
      })
    volume('M15 171Q46 159 50 135Q77 142 78 162Q82 181 62 224H-3Q21 194 15 171Z',
      Q(28,186,73,170,'#8f8f89','#72726d','#969692'),1.3,()=>{
        network(36,132,88,84,-.06,-.83,155,17,496)
      })
    volume('M-119 123C-106 90 -85 88 -67 104Q-51 115 -31 118L-19 136Q-30 161 -62 162Q-105 162 -119 123Z',
      S(-60,125,62,'#cdcdc8','#8e8e89','#aaaaa6'),2,()=>{
        network(-72,98,91,66,.31,.83,168,10,108)
        nib('M-115 116Q-87 168 -23 140Q-86 177 -115 116')
        P('M-98 125Q-59 138 -46 130',null,shade,1.3)
      })
    // Dôme du talus et sillon sous-astragalien.
    const talus='M-81 67Q-78 44 -71 39Q-66 34 -39 35Q-5 34 29 40Q41 44 43 67Q45 74 53 79Q42 95 26 96C11 96 4 93 -10 103Q-35 132 -73 124Q-103 119 -100 100Q-97 81 -81 67Z'
    volume(talus,Q(-32,33,-41,125,'#efefed','#8b8b88','#b1b1ac','#dadad5'),2.3,()=>{
      network(-22,32,144,82,.08,.74,438,11,220)
      network(-20,63,137,64,-.77,1.16,216,12,1200,.65)
      P('M-76 50C-67 33 10 39 30 47C38 53 31 65 34 73L-20 66Q-46 60 -76 66Z','#4a4a4937')
      nib('M-78 61Q-77 35 -66 35Q-2 29 33 40Q-31 34 -65 41Q-74 41 -78 61',bright)
      nib('M-70 42Q-61 36 28 46Q-22 41 -40 44Q-55 43 -70 42')
      nib('M-80 71Q-38 49 22 71Q-36 56 -80 71')
      nib('M-21 118Q-4 85 29 91Q45 91 51 84Q32 91 14 87Q-8 88 -21 118','#fdfdfba8')
      P('M-84 74Q-77 60 -56 66Q-26 77 17 74M-96 106Q-75 127 -46 119',null,'#454543ac',1.25)
      P('M-72 70C-66 82 -40 86 -29 84Q-12 82 20 90',null,'#ffffff84',.89)
    })
    // Fibula, malléole latérale et syndesmose.
    const fibula='M47 -223Q50 -136 43 -78C38 -31 49 -6 39 23Q36 38 44 67Q50 91 61 89C82 85 86 52 79 21Q67 -44 71 -117L74 -223Z'
    volume(fibula,Q(42,-30,76,-30,'#d7d7d0','#72726e','#555550','#a4a49f','#dadad4'),2.3,()=>{
      network(60,-201,24,176,.01,.4,142,24,763,.47)
      network(59,-45,54,124,-.03,.82,297,12,318)
      network(46,8,63,85,-.54,-1.22,159,9,636,.5)
      nib('M49 -213C54 -134 36 -56 44 -36Q47 -112 54 -150L54 -213Z')
      nib('M71 -183Q60 -49 76 37Q64 -13 61 -58Q63 -147 71 -183',soft)
      nib('M39 26Q47 -6 44 -49C57 -18 44 8 44 36Q43 73 60 87Q42 83 39 26',bright)
      P('M76 25Q85 61 62 81Q49 81 50 61M62 43Q47 11 54 -34',null,'#e1e1dcab',1.36)
    })
    // Tibia : la corticale s'épaissit dans la diaphyse et s'amincit au pilon.
    const tibia='M-76 -226C-72 -128 -77 -77 -90 -40C-104 -5 -123 35 -107 60Q-103 68 -94 65C-84 59 -83 31 -68 30Q-18 25 33 35Q39 29 32 -14C19 -79 8 -89 9 -222Z'
    const pilon=()=>volume(tibia,Q(-99,0,30,-4,'#e7e7e1','#adada7','#868682','#737370','#9b9b96','#d4d4d0','#e9e9e4'),2.8,()=>{
      P('M-68 -221C-62 -122 -70 -55 -101 35C-70 -8 -44 -36 -36 -31Q-3 -33 17 2Q-8 -84 -4 -221Z',Q(-60,-181,-40,-10,'#41413f','#595956','#82827c','#b9b9b345'))
      R(-123,-118,184,212,S(-31,21,112,'#f8f8f8ac','#dfdfdf72','#efefee00'))
      network(-27,-227,75,195,.01,.41,381,36,357,.36)
      network(-34,-104,106,144,-.02,1.3,654,18,62,.68)
      network(-26,-55,157,102,.14,1.93,587,12,991,.84)
      network(-41,-24,159,79,.87,-1,484,9,138,.44)
      network(-93,3,41,77,.18,.47,166,9,71,.7)
      nib('M-76 -221Q-68 -105 -87 -45Q-61 -93 -66 -221Z',bright)
      nib('M9 -218C9 -96 25 -60 31 -20Q8 -75 1 -136Q-3 -181 1 -217Z','#fbfbf6d5')
      nib('M-67 -207C-58 -145 -64 -78 -86 -31Q-55 -78 -60 -165Z')
      nib('M-101 53Q-100 -8 -73 -47Q-94 4 -101 53')
      nib('M-98 59Q-81 24 -76 21Q-47 11 26 26Q-49 14 -75 24Q-90 37 -98 59')
      nib('M-84 59Q-79 32 -69 29Q-25 16 32 31L33 38Q-31 27 -67 33Q-78 38 -84 59',bright)
      P('M-94 8Q-89 -6 -69 -52M-60 -202Q-57 -138 -68 -82M-54 -138Q-54 -85 -69 -46M-3 -193Q-9 -115 20 -42',null,'#ffffff65',.86)
      P('M-71 22Q-27 17 28 28M-106 40Q-103 51 -97 55',null,'#3737347d',1.19)
    })
    // Fine irrégularité non déplacée passant par l'origine du tirage.
    const fissure='M29 -28L22 -23L19 -19L11 -17L8 -10L5 -8L4 -3L0 0L-8 6L-8 10L-15 17L-17 23L-21 28'
    if(novembre){
      // Isoler le fragment le long du même trait et déplacer sa trame avec lui.
      // Le reste du tirage garde exactement le repérage du 8 octobre.
      const contour=fissure+'L-21.5 31.5L-24 47H62V-40L32 -33Z'
      c.save()
      c.clip(new Path2D('M-151 -210H151V204H-151Z'+contour),'evenodd')
      pilon()
      P(fissure,null,'#fffef9b0',1.45)
      c.restore()
      G(4.4,1.8,.016,1,()=>{
        clip(contour,()=>{
          pilon()
          P(fissure,null,'#fffef9b8',1.6)
          P('M29 -28Q31 -20 32 -14Q39 29 33 35',null,'#39393868',1.06)
        })
      })
      P(fissure,null,'#292927dd',.91)
    }else{
      pilon()
      G(.91,1.03,0,1,()=>P(fissure,null,'#ffffff8b',.85))
      P(fissure,null,'#313130ac',1.08)
      nib('M8 -10L5 -8L4 -3L0 0L-8 6L2 -3L4 -9Z','#39393899')
      nib('M-9 10L-18 8L-11 9Z','#4545429e')
    }
    // Bords du bain de développement.
    R(-151,-210,302,414,Q(-151,0,151,0,'#0000006c','#00000000','#00000000','#00000000','#00000047'))
    R(-151,-210,302,414,Q(0,-210,0,204,'#1414114d','#14141100','#14141100','#14141100','#1414117f'))
    // Repère de latéralité et cartouche photographique.
    G(-143,-200,-.016,1,()=>{
      P('M0 0L92 1L92 24L3 25L1 22Z',gold,ink,.8)
      T(novembre?'25 NOV.':'08 OCT.',47,18,18,ink,'monospace',800)
      L([4,3,4,8],ink,1)
      P('M7 21Q44 22 86 21',null,'#72613094',.65)
    })
    G(124,-185,.025,1,()=>{
      R(-14,-15,28,30,null,2,'#eeeee8b0',.7)
      T('G',0,9,25,gold,'sans-serif',800)
    })
    seq(24,i=>L([143,i*10-120,143-(i%5?2.3:6),i*10-120],'#f4f4efae',.65))
    seq(6,i=>R(105+6*i,183,5,9,'rgba(255,255,255,'+(.18+i*.149)+')'))
    L([-141,178,-141,194,-125,194],soft,1)
    seq(16,i=>R(-136+i*2.8,184,1+rand(77+i),6,soft))
    // Grain immobile, propre au cliché et non à la caméra.
    for(let layer=0;layer<3;layer++){
      c.beginPath()
      for(let j=0;j<2450;j++){
        const s=(j+2450*layer)*3
        const x=rand(s)*303-151,y=rand(s+1)*416-210
        c.moveTo(x,y)
        c.lineTo(x+.09+rand(s+2)*.18,y-.08)
      }
      c.strokeStyle=['#ffffff29','#ffffff47','#0909063a'][layer]
      c.lineWidth=.46
      c.stroke()
    }
  })
  // Repères de coupe, filet et petite encoche dans la marge du tirage.
  L([-154,212,-83,212],ink,.85)
  seq(12,i=>R(-79+3.1*i,211,1+rand(i+44),4,ink))
  P('M103 214Q117 210 132 213T153 213',null,ink,.71)
  if(highlight>0){
    // Trait d'un seul geste avec pression variable et une reprise sèche en fin de course.
    G(0,0,-.8,1,()=>{
      const u=clamp(highlight)
      function pen(a,r){
        return [r*(53+.77*Math.sin(3*a))*Math.cos(a),r*(26+.88*Math.cos(4*a))*Math.sin(a)]
      }
      const sweep=5.84
      const start=.23
      const steps=96
      c.beginPath()
      for(let sign of [1,-1]){
        for(let i=0;i<=steps;i++){
          const v=(sign===1?i:steps-i)*u/steps
          const a=start+v*sweep
          const pressure=.11+.93*Math.pow(Math.sin(Math.PI*v/u),.28)+.26*Math.sin(3*a-.7)
          const [px,py]=pen(a,1)
          const dx=Math.cos(a)*pressure,dy=Math.sin(a)*pressure
          c.lineTo(px+sign*dx,py+sign*dy)
        }
      }
      c.closePath();c.fillStyle=gold;c.fill()
      if(u>.68){
        c.setLineDash([96*(u-.68),140])
        P('M-38 -19Q-20 -31 17 -26',null,gold,.75)
        c.setLineDash([])
      }
    })
  }
  c.restore()
}
