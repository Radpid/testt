// Les trois plans gardent l'aplat ivoire, les pointillés et les traits de Persona.
function interieur(c,A,lieu,t,u=0){
  const {G,R,P,L,E,C,seq,rand}=A
  const {PI,sin,cos}=Math
  const papier='#F8F8F3',blanc='#fff',encre='#1C1A1C',gris='#D9D9D1',acier='#999992',clair='#ebebe5',or='#f8ce4e'
  const nuit=lieu==='nuit',cour=lieu==='tribunal',soins=lieu==='hopital'
  const g=Math.max(-1.35,Math.min(1.35,u))
  function motif(nom,taille,dessiner){
    const trames=interieur.trames||={}
    if(!trames[nom]){
      const cv=document.createElement('canvas')
      cv.width=cv.height=taille*2
      const k=cv.getContext('2d')
      k.scale(2,2);dessiner(k)
      trames[nom]=cv
    }
    const p=c.createPattern(trames[nom],'repeat')
    p.setTransform(new DOMMatrix().scale(.5))
    return p
  }
  const points=motif('points',12,k=>{
    k.fillStyle='#deded7'
    k.beginPath();k.arc(6,6,.675,0,2*PI);k.fill()
  })
  const hachures=motif('taille',6,k=>{
    k.strokeStyle='#a7a7a2';k.lineWidth=.68;k.beginPath()
    for(const n of [-6,0,6]){k.moveTo(n,6);k.lineTo(n+6,0)}
    k.stroke()
  })
  function boite(x,y,w,h,f=blanc,r=1.5,l=1.45){
    R(x,y,w,h,f,r,encre,l)
  }
  function bois(x,y,w,h){
    boite(x,y,w,h,clair,1,1.05)
    R(x+1,y+1,w-2,h-2,hachures)
  }
  function croix(x,y,k){
    G(x,y,0,k,()=>P('M-8 -22H8V-8H22V8H8V22H-8V8H-22V-8H-8Z',or,encre,1.6))
  }
  function feuilles(x,y,z,long=false){
    G(x,y,0,z,()=>{
      for(let j=0;j<5;j++)G(0,0,(j-2)*.49+.067*sin(1.51*t+j*.59),1-.26*rand(35+j),()=>{
        P('M0 0Q-2 -26 0 -49',null,encre,1.3)
        P('M0 -25Q-14 -43 1 -76Q14 -46 0 -25Z',j===3?or:blanc,encre,1.35)
        P('M0 -24Q-2 -42 1 -64M0 -39L4 -48',null,acier,1)
      })
      P(long?'M-21 -1H21L14 64H-14Z':'M-21 -1H21L15 34H-15Z',blanc,encre,1.45)
      boite(-24,-3,48,8,or,1.2)
      L([-12,9,-9,long?54:28],acier,1)
    })
  }
  function pendule(x,y,k){
    G(x,y,0,k,()=>{
      C(0,0,43,blanc,encre,1.65)
      C(0,0,39,null,acier,.84)
      seq(12,j=>G(0,0,j*PI/6,1,()=>L([0,-35,0,-31],acier,1.5)))
      G(0,0,nuit?.36:0,1,()=>L([-12,-14,0,0,23,-14],encre,2.1))
      G(0,0,Math.floor(t)*PI/30,1,()=>L([0,-34,0,7],encre,.92))
      C(0,0,3.8,or,encre,1.2)
    })
  }
  function verre(x,y,w,h){
    boite(x,y,w,h,blanc,1,1.25)
    c.save();c.beginPath();c.rect(x+3,y+3,w-6,h-6);c.clip()
    G(x+w*.6+6*sin(.64*t),y+9,-.01,1,()=>{
      for(const d of [0,16,85]){
        L([d+80,-100,d-240,325],clair,d===0?12:5)
      }
    })
    if(nuit){
      const sx=x+w*.752-5*g,sy=y+48
      P('M'+sx+' '+(sy-23)+'a23 23 0 1 0 20 34q-34 2 -20 -34Z',or,encre,1.2)
      seq(9,i=>{
        const j=x+w*rand(i+30),k=y+h*rand(i+32)
        G(j,k,0,1+.31*sin(i+t*2.7),()=>{
          L([-3,0,3,0],acier,.96);L([0,-3,0,3],acier,.96)
        })
      })
      G(x-8*g,y+h,0,1,()=>{
        seq(7,i=>{
          const top=30+52*rand(i+2)
          R(i*30-12,-top,29,100,papier,0,acier,1)
          seq(3,j=>R(i*30-7+j*7,6-top,3.5,8,j===i%3?or:gris))
        })
      })
    }
    c.restore()
    boite(x+w*.5-3,y,6,h,papier,0,1)
    boite(x,y+h*.45,w,6,papier,0,1)
    boite(x-9,y+h,w+18,10,blanc,1,1.4)
  }
  function armoire(x,y,w){
    G(x,y,0,1,()=>{
      boite(0,0,w,288,clair,2,1.43)
      for(let i=0;i<3;i++){
        const f=8+i*91
        boite(7,f,w-14,84,papier,2,1.06)
        boite(w/2-20,f+13,40,5,blanc,2,1.13)
      }
    })
  }
  function reliures(x,y){
    G(x,y,0,1,()=>{
      boite(0,0,169,344,papier,2)
      bois(-4,344,177,7)
      for(let j=0;j<3;j++){
        const k=11+j*108
        boite(9,k,151,98,blanc,0,1.08)
        seq(6,i=>{
          const last=i===5
          G(11+22*i,k+97,last?.099:0,1,()=>{
            const h=77+rand(j*7+i)*16
            boite(0,-h,21,h,i%2?papier:clair,1,1.1)
            boite(3,-h+6,15,32,blanc,1,.83)
            R(4,-h+29,13,7,(j*4+i)%5===0?or:gris)
            C(10.5,-13,4,blanc,encre,1)
          })
        })
        bois(5,k+98,158,8)
      }
    })
  }
  function flacons(x,y){
    G(x,y,0,1,()=>{
      seq(3,i=>{
        const h=[38,46,26][i]
        boite(i*33,-h,26,h,blanc,5,1.36)
        boite(i*33+2,-h-5,22,8,clair,1,1.17)
        R(i*33+1,6-h,24,h*.4,i===1?or:gris)
        L([i*33+5,9-h,i*33+18,9-h],acier,.8)
      })
    })
  }
  function facade(){
    boite(-31,221,602,24,blanc)
    bois(-32,244,604,13)
    for(const x of [6,108,375,476]){
      G(x,258,0,1,()=>{
        boite(0,0,55,348,blanc,0,1.06)
        for(let i=0;i<6;i++)R(6+i*7.7,30,3,300,clair,1,acier,.68)
        boite(-14,0,83,10,papier,1)
        P('M-10 10Q-4 14 0 24H55Q59 14 65 10Z',clair,encre,1)
        boite(-4,22,63,6,blanc,1)
        boite(-6,330,67,8,papier)
        bois(-12,338,79,14)
      })
    }
    G(269,372,0,1,()=>{
      C(0,0,76,blanc,acier,1.7)
      C(0,0,69,clair,acier,1)
      L([0,-38,0,40],acier,3.2)
      P('M-19 42L-12 36H12L19 42Z',or,acier,1.2)
      const sw=.13*sin(2.6*t)
      G(0,-22,sw,1,()=>{
        P('M-44 8Q0 -13 44 8Q0 -3 -44 8Z',or,acier,1.2)
        for(const x of [-43,43])G(x,8,-sw,1,()=>{
          L([-15,28,0,0,15,28],acier,1.3)
          P('M-16 28H16Q0 50 -16 28Z',or,acier,1.2)
        })
      })
      C(0,-22,4,blanc,encre,1)
    })
  }
  // 1. Le mur et le sol. La réserve claire au-dessus du décor reçoit le titre.
  R(-52,-42,644,1050,papier)
  R(-52,-42,644,1050,points)
  G(4*g,0,0,1,()=>{
    if(!cour){
      seq(9,i=>L([i*81-52,213,i*81-52,691],gris,.83))
      boite(-44,211,630,9,blanc,0,1)
    }
    R(-48,659,640,374,papier)
    seq(14,i=>{
      const x=-126+64*i
      L([x,662,x+.94*(x-265),1000],gris,.9)
    })
    for(const y of [688,742,812,902])L([-44,y,615,y],gris,.85)
    bois(-46,646,652,15)
    if(cour)facade()
    else if(nuit)verre(182,253,195,211)
    else if(soins){
      for(const x of [-59,365]){
        boite(x,251,235,396,blanc,4,1.43)
        for(const k of [x+8,x+119]){
          boite(k,260,107,383,papier,1,1.04)
          verre(k+12,287,82,130)
          boite(k+11,491,85,6,blanc,2,1.1)
        }
      }
      boite(224,296,93,91,blanc,5,1.23)
      croix(270,341,1.33)
    }else{
      verre(-55,238,176,213)
      boite(401,263,112,151,blanc,1.2)
      boite(407,269,100,139,papier,1,.84)
      croix(457,328,1.22)
      seq(3,i=>L([423,377+i*8,490-i*7,377+i*8],acier,.93))
      pendule(205,351,.81)
    }
  })
  // 2. Le mobilier reste en retrait par rapport au plan des comédiens.
  G(12*g,0,0,1,()=>{
    if(nuit){
      reliures(-26,265);reliures(414,261)
      pendule(329,534,.87)
    }else if(cour){
      bois(-50,512,640,16)
      seq(7,i=>boite(i*100-33,528,96,98,papier,1,1.03))
      boite(-50,624,640,14,blanc)
    }else if(soins){
      bois(-48,521,636,12)
      R(-48,534,636,10,or,0,encre,1)

    }else{
      armoire(375,493,167)
      flacons(423,492)
      feuilles(49-8*g,415,1)
      armoire(-78,523,181)
    }
  })
  // 3. Lampe oscillante, battants et accessoires de premier plan.
  G(23*g,0,0,1,()=>{
    if(cour){
      bois(-53,584,652,16)
      R(-53,600,652,102,papier,0,encre,1)
      seq(7,i=>boite(i*103-47,609,93,81,blanc,2,1))
    }else if(nuit){
      armoire(-148,554,246);armoire(442,554,246)
      for(const sign of [-1,1])G(278+sign*267,547,0,[sign,1],()=>{
        seq(4,i=>boite(-26-i*2,-i*14-7,148,14,i===2?or:blanc,2,1.14))
        seq(4,i=>L([-21,-i*14-2,107,-i*14-2],acier,.7))
      })
    }else{
      const swing=.032*sin(1.94*t)
      G(270,-3,swing,1,()=>{
        L([0,-12,0,242],encre,1.38)
        boite(-17,236,34,19,clair,4)
        C(0,276,12,or,encre,1.35)
        P('M-54 275Q-44 246 0 246Q44 246 54 275Z',blanc,encre,1.4)
        boite(-58,273,116,7,papier,2,1.34)
        P('M-40 268Q-25 252 -10 252',null,gris,2)
      })
      if(soins)for(const d of [-1,1])G(270+250*d,631,0,1,()=>{
        feuilles(0,-37,1.52,true)
      })
    }
  })
}
