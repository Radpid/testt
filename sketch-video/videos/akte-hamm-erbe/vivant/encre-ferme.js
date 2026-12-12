// Les colombages et la porte jaune reprennent le dessin de v7-ferme.
// Planches sur papier ponctué. Les objets sont retracés à la cadence du film.
function maison(c,A,lieu,t=0,pan=0){
  const {R,P,L,C,E,G,seq,rand}=A
  const {PI,sin,cos}=Math
  const I='#1C1A1C',W='#FFFFFF',Y='#F8CE4E',gris='#999992',pale='#D9D9D1',papier='#F8F8F3'
  const marche=t>=5.25&&t<=9.81,averse=lieu==='pluie'
  const trait=(d,w=1.6,col=I)=>P(d,null,col,w)
  const boite=(x,y,w,h,fill=W,r=1.6,sw=1.7)=>R(x,y,w,h,fill,r,I,sw)
  const hachures=(d,pas=4.5,teinte='#88887F',e=.78)=>{
    c.save();c.clip(new Path2D(d));c.beginPath()
    for(let i=-450;i<1100;i+=pas){c.moveTo(i-340,340);c.lineTo(i+340,-340)}
    c.strokeStyle=teinte;c.lineWidth=e;c.stroke();c.restore()
  }
  R(-60,-32,660,1040,papier)
  if(!maison.trame){
    const motif=document.createElement('canvas')
    motif.width=motif.height=24
    const a=motif.getContext('2d')
    a.fillStyle='#deded7';a.beginPath();a.arc(12,12,1.35,0,PI*2);a.fill()
    maison.trame=c.createPattern(motif,'repeat')
    maison.trame.setTransform(new DOMMatrix().scale(.5))
  }
  R(-60,-32,660,1040,maison.trame)
  function ferme(x,y,k){
    G(x,y,0,k,()=>{
      trait('M-196 0 Q0 -4 200 1 M-159 9 l164 1',3)
      seq(3,i=>{
        const u=(t*.49+i/3+8)%1
        G(94+u*46,-191-u*68,.1*sin(t+i),.5+u,()=>{
          C(0,0,14,W)
          trait('M-12 9Q-24 -6 -5 -12Q9 -21 14 -5',2,gris)
        },1-u)
      })
      boite(78,-190,30,67,W,2,4);boite(74,-198,39,12,pale,2,4)
      P('M-154 -2L-154 -142L-75 -210L-2 -142L149 -129L149 0Z',W,I,4)
      const toit='M-73 -217L104 -211L170 -128L-2 -133Z'
      P(toit,pale,I,4);hachures(toit,7.2,'#696960',1.55)
      trait('M-172 -128L-75 -218L4 -125M-152 -130L-1 -129M-150 -82L145 -78M-148 -129L-98 -82L-48 -127L-4 -80M-76 -206L-77 -132M-115 -170L-35 -170M-146 -67L-148 -5M-20 -123L-21 -10M-1 -122L-2 -8',6)
      boite(-124,-77,83,74,Y,1,4)
      trait('M-83 -73V-2M-122 -70L-86 -27L-44 -71M-120 -11L-45 -8',4)
      seq(2,i=>G(23+i*64,-64,0,1,()=>{
        boite(0,0,38,43,averse?Y:papier,2,4)
        const x=14-17*cos(t*1.52+i*.15)
        c.save();c.beginPath();c.rect(1,1,36,41);c.clip()
        L([x-12,44,x+17,-2],W,5);c.restore()
        trait('M19 1V43M0 20H38',3)
      }))
      C(-75,-154,12,Y,I,3)
      seq(8,i=>trait('M'+(-172+i*50)+' 7l-2 -13 8 10 5 -10',3,gris))
    })
  }
  const arbre=(x,y,k)=>G(x,y,.031*sin(2.4*t+x),k,()=>{
    P('M-8 -15Q-39 -24 -34 -69Q-39 -119 -18 -164Q-3 -203 14 -166Q35 -128 29 -94Q45 -12 -8 -15Z',papier,I,3)
    hachures('M-8 -17Q-33 -23 -31 -84Q-17 -111 -15 -157Q-4 -80 -8 -17Z',6)
    trait('M0 0L-4 -123M-4 -50L17 -80M-4 -82L-17 -114M-2 -99L7 -122',3)
  })
  const nuage=(x,y,k)=>G(x,y,0,k,()=>{
    P('M-100 0 Q-96 -27 -59 -22Q-28 -73 15 -34Q53 -50 72 -16Q102 -19 106 -2Z',averse?pale:W,gris,2)
    trait('M-53 10h95M29 -17q-31 -28 -55 -8',2,gris)
  })
  const oiseau=(x,y,k,i)=>G(x,y+5.5*cos(t*4+i),.12*sin(t+i),k,()=>{
    const dy=-10-11*sin(t*8+i)
    trait('M-24 '+dy+' Q-7 -12 0 4 Q10 -12 23 '+dy,3.8)
  })
  if(lieu==='cuisine'){
    G(8*pan,0,0,1,()=>{
      seq(19,i=>L([-48+i*37,106,-49+i*37,659],pale,.86))
      for(const y of [92,493,642]){
        boite(-56,y,665,14,W,1.2,1.3);L([-56,y+8,610,y+8],gris,.83)
      }
      seq(17,i=>boite(-77+i*42,508,41.1,133,papier,1.7,1.08))
      seq(15,i=>L([i*55-112,656,i*115-574,973],gris,1.07))
      seq(6,i=>L([-43,680+23*i+6*i*i,610,682+23*i+6*i*i],gris,1.12))
      // Bois de la fenêtre. La ferme derrière le carreau reste dans un plan éloigné.
      G(270,218,0,1,()=>{
        boite(-115,-72,227,289,W,3,2)
        boite(-105,-62,207,54,papier)
        trait('M-5 -62V-10M-87 -24L-59 -52M-61 -24L-44 -41M15 -24l31 -29',1.82,pale)
        boite(-105,-3,207,208,papier,3,2.1)
        boite(-95,8,186,181,W,2,1.55)
        c.save();c.beginPath();c.rect(-94,9,184,179);c.clip()
        G(-5*pan,0,0,1,()=>{
          C(42,72,17,Y);nuage(8+sin(t*.38)*7,67,.37)
          trait('M-117 124Q-35 104 -12 111T114 116',1.3,gris)
          arbre(80,151,.37);ferme(3,154,.407)
          seq(5,i=>trait('M'+(-102+24*i)+' 185q33 -25 110 -16',1.18,gris))
        })
        c.restore()
        trait('M-95 45H91M-3 9V45M-86 52L-49 23M-68 61L-33 25',1.78,pale)
        boite(-128,198,256,17,W,2,2.3)
        L([-115,207,113,207],gris,1)
        // Le tissu varie de courbure à la sortie du lien.
        for(const d of [1,-1])G(-106*d,0,0,[d,1],()=>{
          const wind=sin(2.6*t+.7*d)*4+cos(t*3)*2
          const plis='M-5 -3H'+(46+wind)+' Q44 67 18 105Q'+(39+wind)+' 160 '+(30+wind)+' 190L-9 195Z'
          P(plis,papier,I,1.6);hachures(plis,5.3,gris,.81)
          trait('M26 2Q21 61 11 96M5 176Q4 145 10 125',1.29)
          boite(-7,100,30,13,Y,2,1.74)
        })
      })
      // Horloge comtoise à mouvement apparent.
      G(462,260,0,.59,()=>{
        boite(-50,-6,100,161,papier,23,3)
        boite(-36,3,72,136,W,22,3)
        G(0,0,.19*sin(t*PI/.486),1,()=>{
          L([0,0,0,108],I,4.4);C(0,109,20,Y,I,3)
        })
        C(0,0,79,papier,I,4);C(0,0,67,W,I,3)
        seq(12,i=>G(0,0,i*PI/6,1,()=>L([0,-49,0,-58],I,3)))
        L([-29,-18,0,0,10,-39],I,4.4)
        G(0,0,Math.floor(t)*PI/30-.42,1,()=>L([0,14,0,-42],gris,2.6))
        C(0,0,5,I)
      })
      G(76,106,.043*sin(t*2.7),.55,()=>{
        trait('M0 0V150M-6 69Q-39 100 -36 187M4 68Q48 127 36 179',3.3)
        seq(7,i=>G(0,77,-.56+i*.177,1,()=>{
          P('M0 0Q-34 61 1 124Q28 70 0 0Z',W,I,3)
          L([0,0,0,109],gris,2)
        }))
        boite(-17,62,34,24,Y,5,3)
      })
      // Un service à thé sur l'étagère, derrière les personnages.
      G(63,398,0,1,()=>{
        boite(-119,12,197,13,W,1.8)
        L([-49,24,-49,62,-8,24,16,24,49,60,49,24],I,2)
        for(const x of [-43,17]){
          G(x,0,0,1,()=>{
            E(19,-6,11,9,W,0,I,1.86);E(19,-6,6,5,papier,0,I,1.27)
            P('M-18 -21Q-17 8 -6 10H8Q19 6 19 -21Z',x<0?W:Y,I,2)
            E(0,-21,18.7,4,W,0,I,1.78)
            E(0,-19.5,14,2.18,I)
            seq(2,i=>{
              const z=(t*.77+i*.49)%1
              G(i*12-7,-26-z*33,0,1,()=>{
                trait('M0 0q'+(-9+sin(t*5+i)*4)+' -9 0 -18t1 -15',1.62,gris)
              },sin(PI*z))
            })
          })
        }
      })
    })
    for(const x of [133,400])G(x+13*pan,475,0,.58,()=>{
      for(const f of [-1,1])boite(-11+80*f,235,22,209,papier,4,4)
      boite(-115,229,228,27,W,4,4)
      P('M-107 225L-121 13Q-122 -41 2 -43Q110 -43 119 -7L106 226Z',papier,I,4)
      seq(5,i=>boite(-93+i*41,23,21,195,W,4,3))
      trait('M-118 6Q0 -15 118 4M-112 13Q-29 1 43 7',3)
    })
    return
  }
  // Rang de collines, lisière et barrière sur trois vitesses de travelling.
  const h=marche?416:361
  G(pan*6,0,0,1,()=>{
    const ox=marche?306:246
    if(!averse){
      C(ox,h-166,35,Y)
      trait('M'+(ox-26)+' '+(h-166)+'q5 -27 29 -25',2.12,W)
    }
    nuage(86+sin(t*.36)*19,h-146,.63)
    nuage(389+cos(t*.41)*21,h-185,.76)
    P('M-80 '+(h-26)+'q180 -102 341 -10q167 -78 378 -12V572H-80Z',papier,gris,1.52)
    seq(7,i=>trait('M'+(-15+27*i)+' '+(h+14)+'Q96 '+(h-43+i*3)+' -55 '+(h-44+i*4),1.09,gris))
    if(!averse)seq(4,i=>oiseau(124+34*i+43*sin(t*.4)+pan*19,h-194-11*sin(i*1.42),.34+.09*rand(i),i))
  })
  G(pan*15,0,0,1,()=>{
    const xs=marche?[35,69,117,232,485,532]:[39,82,141,406,440,528]
    seq(6,i=>arbre(xs[i],h+7*cos(i),[.55,.47,.71,.56,.52,.79][i]))
    P('M-78 '+(h+9)+'Q91 '+(h-18)+' 282 '+(h-2)+'Q420 '+(h-17)+' 631 '+(h+16)+'V659H-78Z',papier,I,1.49)
    ferme(marche?379:278,h+3,marche?.72:.541)
    trait('M-42 '+(h+17)+'q176 -29 359 32M331 '+(h+15)+'q131 -11 240 19M-53 '+(h+64)+'q209 -47 424 18',1.76,gris)
    seq(12,i=>trait('M'+(126+i*30)+' '+(h+98)+'q64 '+(-10-i*1.4)+' 197 -43',1.18,gris))
    P('M-56 '+(h+89)+'Q106 '+(h+53)+' 294 '+(h+104)+'T626 '+(h+84)+'V670H-56Z',papier,gris,1.61)
    seq(24,i=>trait('M'+(i*28-64)+' '+(h+87+13*sin(i*.43-3))+'l-3 -8 6 5 4 -8',1.27,gris))
  })
  G(33*pan,0,0,1,()=>{
    seq(36,i=>trait('M'+(rand(i+484)*632-53)+' '+(h+127+rand(i+515)*157)+'q17 -2 31 0',1,pale))
    const y=marche?575:629
    // Les poteaux ne mordent jamais sur le plan de marche.
    G(0,y,-.012,1,()=>{
      seq(7,i=>G(-106+i*132,0,.008*cos(i),1,()=>{
        const d='M-11 104L-10 -36L0 -47L11 -36L10 105Z'
        P(d,papier,I,1.95);hachures('M-11 104V-34L-4 -41V103Z')
        trait('M-10 -34H10M-4 -24Q-6 4 -2 42',1.1,gris)
      }))
      for(const yp of [-21,48])G(0,yp,.003,1,()=>{
        P('M-92 0L646 -3L641 23L-85 25Z',W,I,2)
        seq(5,i=>{
          const x=26+i*132
          C(x,10,2.2,I);L([x+8,15,x+62,14,x+89,15],pale,1.37)
          L([x+54,6,x+111,5],gris,.89)
        })
      })
    })
    if(marche){
      P('M-94 697Q270 689 645 697V865Q341 867 -94 872Z',W,gris,1.61)
      seq(31,i=>trait('M'+(rand(i+606)*682-76)+' '+(709+rand(i+301)*139)+'q13 -2 21 0',1.04,pale))
      trait('M-80 790Q160 787 311 790T640 790M117 796H237',1.79,I)
      seq(23,i=>trait('M'+(i*30-61)+' '+(880+8*cos(i*7))+'l-5 -12 10 9 4 -9',1.52,gris))
    }else{
      seq(28,i=>trait('M'+(rand(i+87)*664-60)+' '+(804+rand(i+733)*134)+'l-5 -10 8 7 4 -8',1.42,gris))
    }
  })
  if(averse){
    seq(79,i=>{
      const y=(rand(i+132)*1041+t*(586+rand(434+i)*424))%1041-52
      const x=(rand(i+21)*729-y*.23+873)%682-42
      L([x,y,x-5,y+21],gris,1.16)
    })
  }
}

function avantChamp(c,A,t=0,pan=0){
  const {G,P,R,seq,rand}=A
  const {sin}=Math,marche=t>=5.25&&t<=9.81
  const I='#1C1A1C',Y='#F8CE4E'
  for(const d of [-1,1])G(d<0?540:0,962,0,[d,1],()=>{
    const n=marche?6:11
    seq(n,i=>{
      const seed=i+56*d
      const angle=.087+.118*sin(3*t+seed*.7)+.033*sin(t+seed)
      const k=(marche?.77:1.04)+rand(seed)*.55
      const x=rand(seed+104)*85-27+18*pan*d
      const y=46-rand(seed+183)*(marche?104:138)
      G(x,y,angle,k,()=>{
        P('M0 170Q6 21 0 0Q-10 -66 -2 -141M-3 -39Q-26 -80 -47 -68M-4 -51Q17 -101 31 -88',null,I,2.06)
        seq(6,j=>G(-4,-77-j*11,j%2?.593:-.558,1,()=>{
          P('M0 0Q-13 -13 -1 -26Q11 -16 0 0Z',Y,I,1.42)
        }))
      })
    })
  })
}
