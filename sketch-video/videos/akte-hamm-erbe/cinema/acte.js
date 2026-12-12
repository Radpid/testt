// Plan de la signature. L’axe z monte depuis le papier vers la fenêtre.
function acte(c,t,A) {
  const {C,P,L,T,E,G,R,Q,S,e,m,clamp,rand,seq,wave}=A
  const ink='#1c1a1c',gold='#F8CE4E',white='#fffcf2',pi=Math.PI
  // Le paraphe reste abstrait, sans initiales. Les nœuds sont des courbes
  // de Bézier cubiques successives, parcourues à la longueur d’arc.
  const stroke=[
    [-157,118],
    [-181,89,-85,74,-104,102],
    [-115,119,-169,163,-152,125],
    [-133,80,-103,51,-117,110],
    [-124,144,-97,98,-84,101],
    [-75,102,-121,148,-91,129],
    [-63,113,-32,67,-49,63],
    [-68,58,-103,155,-67,127],
    [-46,110,-63,143,-40,122],
    [-17,101,-38,130,-30,129],
    [-17,129,-11,110,-5,115],
    [0,119,-24,133,-11,132],
    [6,131,12,84,21,92],
    [37,105,-39,165,-14,163],
    [10,159,9,125,34,120],
    [57,115,31,134,25,130],
    [21,128,64,122,61,131],
    [55,148,-99,135,-144,160],
    [-174,176,-65,135,80,144]
  ]
  if(!acte.nodes){
    let prev=stroke[0],distance=0
    const list=[[...prev,0,0]]
    stroke.slice(1).forEach(([a,b,d,f,x,y],i)=>{
      const [x0,y0]=prev
      for(let j=1;j<=52;j++){
        const s=j/52,r=1-s
        const u=r*r*r*x0+3*r*r*s*a+3*r*s*s*d+s*s*s*x
        const v=r*r*r*y0+3*r*r*s*b+3*r*s*s*f+s*s*s*y
        const du=u-prev[0],dv=v-prev[1],dl=Math.hypot(du,dv)
        distance+=dl
        const pressure=clamp(.27+.67*dv/(dl+.03)-.23*du/(dl+.03)+.14*Math.sin(i*1.3+s))
        list.push([u,v,distance,.76+pressure*2.85])
        prev=[u,v]
      }
    })
    for(const n of list)n[2]/=distance
    acte.nodes=list
  }
  const curve=acte.nodes
  const approach=e(.37,1.67),write=e(1.63,4.14),off=e(4.09,4.65)
  const u=clamp(write+.009*Math.sin(13*pi*write))
  const idx=Math.max(1,curve.findIndex(a=>a[2]>=u))
  const [a,b,p]=curve[idx-1], [d,f,q]=curve[idx]
  const at=(u-p)/(q-p)
  const px=m(a,d,at), py=m(b,f,at)
  // Recul au changement d’axe, puis travelling vers la fente de la plume.
  const close=e(.78,2.38),end=e(2.78,4.16),glide=e(1.86,3.11)
  const distance=1750
  const size=1.09+.085*e(0,.95)+2.18*close-1.77*e(2.67,3.72)+.08*off
  const tilt=.49+.35*close-.38*end
  const camX=(-137+135*glide)*close-58*e(2.96,3.56)+34*e(3.64,4.65)
  const camY=-17+114*close+14*glide-5*end
  const roll=-.225+.33*close-.205*end
  const {sin,cos}=Math,sy=sin(tilt),cy=cos(tilt)
  const projection=(x,y,z=0)=>{
    const den=distance-size*((y-camY)*sy+z*cy)
    const s=size*distance/Math.max(300,den)
    return [(x-camX)*s,((y-camY)*cy-z*sy)*s,s]
  }
  const xy=(x,y,z=0)=>projection(x,y,z).slice(0,2)
  const local=(x,y,z,fn)=>{
    const [X,Y,s]=projection(x,y,z)
    const [r,j]=xy(x,y+.01,z)
    c.save();c.transform(s,0,(r-X)*100,(j-Y)*100,X,Y)
    fn()
    c.restore()
  }
  function quad(x,y,x1,y1,h,col,edge,sw=1){
    const pts=[xy(x,y,h),xy(x1,y,h),xy(x1,y1,h),xy(x,y1,h)]
    P('M'+pts.join('L')+'Z',col,edge,sw)
  }
  // Plaque gravée de la parcelle, titres au plomb et fibres du papier.
  function paper(){
    if(acte.parchment)return acte.parchment
    const page=document.createElement('canvas')
    page.width=1368;page.height=1908
    const a=page.getContext('2d',{alpha:false})
    a.scale(3,3);a.translate(228,318)
    a.lineCap='round';a.lineJoin='round'
    const {R,P,L,C,E,G,Q,S,T}=toolkit(a,0)
    R(-228,-318,456,636,Q(-228,-34,228,27,'#c7bfad','#f4f0e2','#fdfbf1','#f7f3e7','#f2efe3'))
    for(let i=0;i<3;i++){
      a.beginPath()
      for(let j=0;j<6200;j++){
        const r=i*30e3+4*j
        const x=456*rand(r)-228,y=636*rand(r+1)-318
        a.moveTo(x,y)
        a.lineTo(x+.34+(i+1)*rand(r+2),y+.87-rand(r+3)*1.6)
      }
      a.lineWidth=[.22,.31,.43][i];a.strokeStyle=['#18181033','#5b503525','#ffffff8d'][i];a.stroke()
    }
    const cut=(s,x,y,sz,font='Georgia,serif',weight=700)=>{
      T(s,x+.69,y+.76,sz,'#fff',font,weight)
      T(s,x-.24,y-.39,sz,'#aaa38d',font,weight)
      T(s,x,y,sz,ink,font,weight)
    }
    R(-210,-300,420,600,null,1,'#615f55',1.22)
    R(-205,-295,410,590,null,1,'#777366',.47)
    seq(4,i=>G(i%2?-205:205,i>1?-295:295,0,[i%2?1:-1,i>1?1:-1],()=>{
      P('M0 0 H27 Q8 3 6 18 Q2 9 0 29Z',ink)
      C(13,13,2.3,null,ink,.74)
    }))
    cut('N O T A R',0,-258,14)
    seq(2,i=>G(0,-263,0,[i?1:-1,1],()=>{
      L([58,0,166,0],ink,.52)
      P('M62 0 Q91 -8 104 0 Q84 4 62 0',ink)
      P('M68 1 Q86 18 105 0 Q120 -16 140 -1',null,ink,.78)
    }))
    cut('Betreuungs-, Versorgungs- und',0,-216,16)
    cut('Erbvertrag',0,-161,57)
    cut('22.01.2016',0,-122,24,'Georgia,serif')
    G(-89,-17,-.08,1,()=>{
      a.save()
      a.beginPath();a.ellipse(0,0,84,62,0,0,2*pi);a.clip()
      // Chemin rural et labours en taille douce.
      seq(32,i=>L([-85,-60+i*2,85,-69+i*2],i%4?'#86837c':'#48483f',.33))
      P('M-87 -9 Q-39 -24 0 -12 Q44 -25 94 -5 L81 70 L-88 70Z','#e7e4da',ink,1)
      seq(39,i=>{
        const x=i*7-143
        L([-52+x*.35,-6,x,65],ink,i%3?.64:1.75)
      })
      P('M-17 68 C49 23 -6 21 35 -7 C16 25 77 30 9 73',white,ink,1.2)
      P('M-99 -2 L-42 -9 L3 1 L-64 36 L-94 36 Z',gold,ink,1.7)
      seq(11,i=>L([-87+i*3,26-i*2.3,-59+i*3,29-i*2.3],ink,.72))
      P('M-31 -6 V-29 L-20 -44 L10 -40 L23 -25 V-4Z',white,ink,1.5)
      P('M-36 -27 L-22 -45 L11 -41 L-3 -25Z',ink)
      seq(9,i=>L([-31+i*3.1,-28,-20+i*3.1,-42],white,.53))
      R(4,-17,9,12,ink);R(-25,-20,4,6,ink);R(-14,-20,4,6,ink)
      seq(3,i=>{
        const x=40+i*10
        L([x,-26,x,-5],ink,1.4);E(x,-27,5,14-i*2,ink,.04)
        seq(6,j=>L([x-3,-32+j*2,x+2,-34+j*2],white,.48))
      })
      a.restore()
      E(0,0,84,62,null,0,ink,1.3);E(0,0,87,65,null,0,ink,.45)
    })
    cut('2,3 ha',93,-46,26)
    seq(9,i=>{
      let x=22
      for(let j=0;j<7&&x<151;j++){
        const width=5+23*rand(28*i+j+3)
        R(x,-28+i*8,width,2.35,'#79766c',.4)
        x+=width+3
      }
    })
    T('U N T E R S C H R I F T',-175,182,8.5,ink,'Georgia,serif',600,'left')
    T('UR-Nr. 20/2016',-175,274,10,ink,'monospace',700,'left')
    acte.parchment=page
    return page
  }
  R(0,0,540,960,Q(0,0,0,960,'#484741','#282927'))
  G(270,385+42*close,roll,1,()=>{
    // Veinage en perspective du plateau de chêne.
    seq(193,i=>{
      const v=-580+6*i+rand(i+9)*7
      const l=xy(v,-1100,-38),r=xy(v+58,820,-38)
      const n=xy(v+19*rand(i+5),-220+rand(i+4)*200,-38)
      const b=xy(v+94*rand(94+i)-15,180+rand(i+44)*175,-38)
      P('M'+l+' C'+n+' '+b+' '+r,null,i%3?'#ffffff13':'#18171391',.57+rand(39+i)*2.12)
    })
    local(115,410,-38,()=>{
      seq(18,i=>E(0,0,i*1.7+1,i*3.4+5,null,.02*i,i%3?'#ffffff16':'#1817157f',.73))
    })
    seq(9,i=>quad(-266-2*i,-360-i,266+i*1.9,360+i*2.4,-37,'#08080619'))
    quad(-256,-348,256,351,-34,'#1c1e1d','#101010')
    quad(-248,-340,248,343,-33,'#292929','#79796e',.73)
    seq(30,i=>quad(-229+2*rand(i),-319,228+rand(i)*2,318+rand(37+i)*3,i-30,i%3?'#ddd7c8':'#96907e'))
    // Homographie de la feuille par bandes de profondeur constante.
    const texture=paper()
    c.imageSmoothingQuality='medium'
    for(let i=0;i<318;i++){
      const n=-318+i*2
      const [x,y]=xy(-228,n),[u]=xy(228,n),[,v]=xy(228,n+2)
      if(y>820||v< -780)continue
      c.drawImage(texture,0,i*6-1.5,1368,9,x,y-(v-y)*.25,u-x,(v-y)*1.5)
    }
    // Les filets passent directement par la projection, sans pixellisation.
    const rule=(x,y,r,w,color=ink)=>L([...xy(x,y),...xy(r,y)],color,w*projection(x,y)[2])
    rule(-174,-100,174,.71)
    rule(-174,-97,174,.32)
    rule(-172,54,170,.68)
    rule(-175,148,80,.72)
    seq(6,i=>rule(-175,203+i*8,82-rand(i)*49,.68,'#655f53'))
    // Ruban, gaufrage du sceau et relief des deux épis.
    local(143,131,0,()=>{
      E(-8,12,63,59,'#24211224')
      E(-5,9,59,57,'#28221b41')
      seq(2,i=>G(0,0,i?-.096:.41,1,()=>{
        P('M-14 3 L-16 154 L0 140 L16 154 L14 4Z',gold,ink,1.15)
        L([-11,36,-13,148,0,136,12,148,11,35],'#695724',.76)
        seq(17,j=>L([-11,50+j*5.2,12,54+j*5.2],'#69572458',.53))
      }))
    })
    seq(8,i=>local(143,131,i,()=>C(0,0,54,i===7?gold:'#514622',ink,.8)))
    local(143,131,8,()=>{
      C(0,0,52,Q(-26,-39,23,48,'#fff3bd',gold,'#e1ba48',gold),'#fff4c0',1.2)
      C(0,0,44,null,'#655429',1.6)
      C(.16,1.2,43,null,'#fff2b6',1.5)
      seq(84,i=>G(0,0,i*pi/42,1,()=>L([0,-45,0,-51],i%2?'#735c26':'#fffacd',1.12)))
      seq(2,i=>G(0,0,.2,[i?-1:1,1],()=>{
        P('M-9 37 Q36 17 26 -20',null,'#624f27',1.3)
        seq(12,j=>G(0,0,.4-.175*j,1,()=>{
          E(33,5,5.6,1.95,'#806834',-.57);E(32,4,5.2,1.3,'#fff2b2',-.57)
        }))
      }))
      T('§',0,17,48,'#fff4c8','Georgia,serif',700)
      T('§',-.5,15,48,'#504122','Georgia,serif',700)
      G(0,0,-.7,1,()=>{
        const x=-120+t*52
        C(0,0,52,Q(x-31,0,x+28,0,'#fff0','#fffffd7f','#fff0'))
      })
    })
    // L’encre se dépose avec une pression accrue sur les pleins.
    if(write>0){
      for(let i=1;i<=idx;i++){
        const [x,y0,,r]=curve[i-1]
        const [l,h,,s]=curve[i]
        const end=i===idx?xy(px,py):xy(l,h)
        const [x0,y1,scale]=projection(x,y0)
        const thick=(r+s)*.5*scale*Math.min(1,i*.096,(curve.length-i)*.084)
        L([x0,y1,...end],'#38332a33',thick+.62)
        L([x0,y1,...end],'#13141a',thick)
        if(i>idx-46&&r>2.6&&!off)L([x0,y1-.22*scale,end[0],end[1]-.22*scale],'#fff9e943',.44*scale)
      }
    }
    const lift=63*(1-approach)+76*off
    const nibX=px+445*(1-approach)+84*off, nibY=py-70*(1-approach)-61*off
    const [x0,y0,scale]=projection(nibX,nibY,lift)
    // La lumière rase projette la silhouette du bec et du corps sur l’acte.
    const [sx,sy0,ss]=projection(nibX-lift*.79,nibY+lift*.43)
    G(sx,sy0,1.27+.11*wave(.47),ss,()=>{
      seq(30,i=>{
        const j=(i-15)*.009,blur=lift*.021*(i-15)
        G(blur,blur*.38,j,1,()=>P('M0 2L-15 -51L-10 -69L-21 -81L-38 -404H33L20 -81L11 -66L17 -53Z','#15141104'))
      })
    })
    G(x0,y0,.728+.043*wave(.47)-.1*close+.13*off+.007*wave(6),scale,()=>{
      // Bec fendu, évent et gravure en réserve.
      const steel=Q(-18,0,18,0,'#1e211e','#9a9b91','#fff','#caccc2','#73766f','#e2e3dd','#363936')
      const body=Q(-21,0,21,0,'#242222','#070808','#393a38','#151617','#090907','#383b38','#090909')
      P('M-1 0Q-5 -18 -17 -49L-11 -79H13L18 -48Q4 -16 1 0Z','#292926',ink,1.4)
      P('M0 0Q-5 -26 -18 -49L-12 -76H11L17 -49Q4 -24 0 0Z',steel,ink,.93)
      P('M-3 -11Q-8 -34 -15 -48L-11 -68 M3 -12Q6 -29 14 -48L10 -68',null,ink,.77)
      P('M-2 -12Q-5 -30 -13 -47M12 -49L3 -21',null,white,.66)
      L([0,0,0,-36],ink,.95)
      C(0,-36,2.86,ink);C(.4,-35.6,1.33,'#303130')
      seq(2,i=>G(0,0,0,[i?1:-1,1],()=>{
        P('M1 -40C12 -41 11 -58 5 -51C2 -46 13 -46 9 -58 M1 -59Q4 -51 1 -47',null,ink,.61)
        seq(6,j=>L([6+j*.99,-39-j*1.6,3+j*1.23,-40-j*1.7],ink,.51))
      }))
      E(0,-67,14,4,ink)
      P('M-16 -67Q-11 -102 -21 -128L-26 -435H26L21 -128Q12 -94 16 -67Q0 -61 -16 -67Z',body,ink,.9)
      P('M-7 -74Q-5 -101 -11 -125L-13 -246Q-9 -291 -8 -121L-5 -84Z','#ffffff97')
      seq(3,i=>G(0,-72-i*5,0,1,()=>P('M-16 0Q0 6 16 0V-2Q0 4 -16 -2Z',steel)))
      P('M-22 -126Q0 -118 22 -126V-139Q0 -132 -22 -139Z',steel,ink,.77)
      seq(11,i=>L([-19+3.8*i,-135,-21+3.8*i,-128],ink,.58))
      C(0,0,1.39,ink)
      G(-7,-50,.2,.17+.75*e(1.7,2.2)-.7*e(2.4,2.69)+.6*e(3.21,3.54)-.39*e(3.78,4.03),()=>{
        C(0,0,17,S(0,0,17,'#fffffec6','#fff0'))
        P('M-8 0 Q0 0 0 -12 Q0 0 8 0 Q0 0 0 12 Q0 0 -8 0',white)
      })
    })
  })
  // Reflets mobiles des traverses de fenêtre.
  G(275-83*close+45*end,445,.41+.025*t,1,()=>{
    seq(3,i=>{
      const y=-600+451*i+87*t
      R(-1200,y,2400,111,Q(0,y,0,y+111,'#13151200','#15171220','#16171126','#191a1500'))
    })
    R(-1162,-1555,2324,3110,Q(-421,0,416,0,'#13151263','#171b1810','#fff0','#fff0','#12161160'))
  })
  R(0,0,540,960,S(277,362,706,'#18191700','#18191700','#17191282'))
}
