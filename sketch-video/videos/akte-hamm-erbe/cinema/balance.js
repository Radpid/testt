// La bascule passe à l'horizontale au mot « قلبات ». Axe Y descendant,
// profondeur Z vers la caméra. Chaque plateau garde son propre pendule.
function balance(c,t,A){
  const {C,P,L,R,E,G,Q,S,seq,rand}=A
  const e=(a,b,u=t)=>A.e(a,b,u)
  const {sin,cos,hypot,PI,exp,atan2}=Math
  const noir='#0d0d0d',gold='#F8CE4E',white='#ffffff',silver='#a5a5a5'
  const travel=e(-.6,4.35),flash=e(.8,1.27)-e(1.27,1.93)
  const az=.32-.64*e(-.6,2.968),al=.142+.057*travel
  const zoom=.948+.089*travel+.033*flash
  function balanceAngle(u){
    const pre=.031*sin(4.5*u-1.6)*(1-e(.24,.93,u))
    const d=Math.max(0,u-1.33)
    const ring=.103*sin(7.85*d)*exp(-1.85*d)*e(0,.19,d)
    return .273*(1-2*e(.725,1.643,u))+pre-ring
  }
  const beam=balanceAngle(t),span=157,hang=193
  const view=(x,y,z=0)=>{
    const a=cos(az)*x-sin(az)*z,b=sin(az)*x+cos(az)*z
    const scale=zoom*1060/(1060-b*cos(al)+y*sin(al))
    return [270+a*scale,290+(y*cos(al)+b*sin(al))*scale,scale]
  }
  const xy=(x,y,z)=>view(x,y,z).slice(0,2)
  function pane(project,fn){
    const [x,y]=project(0,0),[a,b]=project(1,0),[d,f]=project(0,1)
    c.save();c.transform(a-x,b-y,d-x,f-y,x,y);fn();c.restore()
  }
  const silverRamp=(a,b,d,f)=>Q(a,b,d,f,'#1c1c1c','#b9b9b9',white,'#717171','#282828','#0f0f0f','#4b4b4b','#dfdfdf','#464646')
  const goldRamp=(a,b,d,f)=>Q(a,b,d,f,'#303030',gold,white,gold,'#535353','#262626',gold,'#484848')
  const clip=(d,fn)=>{c.save();c.clip(new Path2D(d));fn();c.restore()}
  function glint(x,y,r,alpha,turn=0){
    if(alpha<=0)return
    G(x,y,turn,r,()=>{
      C(0,0,1.7,S(0,0,1.7,'#ffffffaa','#ffffff1e','#ffffff00'))
      P('M-1 0Q-.08 -.03 0 -.72Q.06 -.05 1 0Q.06 .03 0 .71Q-.07 .04 -1 0',white)
      C(0,0,.086,white)
    },alpha)
  }
  function lathe(y,r,h,gilt=false){
    G(0,y,0,[r,h],()=>{
      R(-1,-.38,2,.75,gilt?goldRamp(-1,0,1,0):silverRamp(-1,0,1,0))
      E(0,.365,1,.41,gilt?goldRamp(-1,0,1,0):silverRamp(-1,0,1,0))
      E(0,-.36,1,.41,Q(-.91,0,.93,0,'#2f2f2f','#adadad','#434343','#181818'))
    })
    E(0,y-h*.36,r,h*.41,null,0,gilt?gold:'#bcbcbc',.74)
    P('M'+(-r*.96)+' '+(y+h*.49)+'Q0 '+(y+h*1.04)+' '+(r*.96)+' '+(y+h*.49),null,noir,.87)
  }
  function stud(x,y,r){
    C(x,y,r+1,noir)
    C(x,y,r,S(x-r*.33,y-r*.48,r*1.42,white,gold,'#373737','#151515'),white,.67)
    C(x+.4*r,y+.4*r,r*.18,'#ffffff69')
  }
  // Lumière de cintres. Les particules restent dans le faisceau en tournant.
  c.save()
  c.lineCap=c.lineJoin='round'
  R(0,0,540,960,'#090909')
  R(0,0,540,670,S(289-44*travel,309,400,'#494949','#252525','#0a0a0a'))
  G(33+48*travel,-64,-.38-.12*travel,1,()=>{
    R(-289,-32,632,855,Q(-280,0,335,0,'#ffffff00','#ffffff06','#ffffff18','#ffffff30','#ffffff0e','#ffffff00'))
    seq(17,i=>{
      const x=rand(351+i)*312-167
      R(x,-30,1+rand(524+i)*37,768,Q(0,-32,0,705,'#ffffff10','#ffffff00'))
    })
  })
  // Socle en ardoise et reflets du métal.
  R(0,564,540,396,Q(0,562,0,712,'#111111','#292929','#0b0b0b','#090909'))
  E(260,598,320,49,S(280,582,310,'#eeeeee34','#ffffff00'))
  seq(138,i=>{
    const v=rand(i+236)*91,x=rand(i+199)*593-27
    L([x,562+v,x+2+rand(i+513)*37,562+v+.64*rand(i)],'#dcdcdc1f',.36)
  })
  E(281,603,167,20,'#0000009e')
  seq(173,i=>{
    const x=(rand(i+88)*710+t*(4+17*rand(i+78))+35)%673-52
    const y=rand(i+825)*611+24-7.5*t+19*sin(.58*t+i)
    const value=(.07+.35*rand(i+632))*(.64+.35*sin(t*2.7+7*i))
    G(x,y,0,1,()=>C(0,0,.21+1.05*rand(918+i),white),value)
  })
  // Colonne cannelée, pied à ressauts et index gradué fixe.
  const [ox,oy,magnification]=view(0,0,0)
  G(ox,oy,0,magnification,()=>{
    lathe(316,108,23);lathe(307,104,14,true)
    lathe(299,96,19);lathe(290,85,11)
    const stem='M-81 289C-38 282 -25 267 -22 250L-16 216L-11 71Q-13 48 -34 26H34Q14 53 12 71L17 216L22 250Q25 267 81 289Q0 303 -81 289Z'
    P(stem,silverRamp(-27,0,31,0),noir,2)
    clip(stem,()=>{
      seq(13,i=>{
        const d=(i-6)*.17
        const line='M'+(d*24)+' 28Q'+(d*9)+' 66 '+(d*15)+' 212Q'+(d*17)+' 267 '+(d*69)+' 298'
        P(line,null,'#090909c6',1.52)
        G(.72,0,0,1,()=>P(line,null,'#ffffff85',.56))
      })
      R(-98,51,196,226,Q(0,52,0,270,'#000000ca','#00000000','#00000000','#151515aa'))
    })
    lathe(275,34,11)
    lathe(258,24,7,true)
    lathe(250,28,8)
    E(0,235,21,22,silverRamp(-22,0,22,0))
    lathe(218,21,7)
    lathe(213,20,5,true)
    lathe(70,18,8);lathe(63,21,6,true)
    P('M-22 60L-30 30L0 9L29 32L20 60Q0 66 -22 60Z',silverRamp(-24,4,22,3),noir,1.5)
    lathe(47,29,7)
    lathe(42,33,5,true)
    P('M-13 13L-12 -54L0 -86L12 -54L13 13',silverRamp(-14,0,14,0),noir,1)
    E(0,-75,19,21,null,0,noir,9)
    E(0,-75,19,21,null,0,silverRamp(-19,-91,20,-68),5.5)
    E(0,-75,15,17,null,0,'#f1f1f1',.84)
    lathe(-52,17,6,true)
    // Graduation incurvée laissant passer la flèche du fléau.
    P('M-45 60Q0 95 45 60',null,noir,13)
    P('M-45 60Q0 95 45 60',null,silverRamp(-45,0,45,0),10)
    seq(17,i=>G(0,0,(i-8)*.076,1,()=>L([0,72,0,i%4?76:81],i===8?gold:noir,i%4?1:1.9)))
  })
  // Bras ajourés à volutes, faces et tranches projetées séparément.
  function beamPoint(a,b,z=0){
    return [a*cos(beam)-b*sin(beam),a*sin(beam)+b*cos(beam),z]
  }
  const root=(a,b,z=0)=>xy(...beamPoint(a,b,z))
  function mapPath(d,side,z){
    return d.replace(/(-?[0-9.]+) (-?[0-9.]+)/g,(_,a,b)=>root(side*+a,+b,z).join(','))
  }
  const update=flash*.5+.5*travel
  for(const s of [-1,1]){
    const rib='M8 -24C53 -33 84 14 146 -7Q156 -18 165 -6Q172 5 158 12L143 7C101 28 49 27 9 23Z'
    const hole='M31 -9C67 -4 73 9 121 6C97 14 55 15 35 6Z'
    const [u,v]=root(s*81,-20,6),[w,h]=root(s*81,20,6)
    for(let i=0;i<5;i++){
      const d=mapPath(rib,s,i*3-6)+' '+mapPath(hole,s,i*3-6)
      const path=new Path2D(d)
      c.fillStyle=i===4?Q(u,v,w,h,'#4c4c4c',white,'#808080','#282828','#a5a5a5'):['#0b0b0b','#565656','#292929','#151515'][i]
      c.fill(path,'evenodd')
      if(i===4){
        c.strokeStyle='#c2c2c2';c.lineWidth=.85;c.stroke(path)
        c.save();c.clip(path,'evenodd')
        seq(114,j=>{
          const a=j*1.48
          L([...root(s*a,-24,6),...root(s*(a+19),28,6)],'#10101078',.61)
        })
        const [p,q]=root(s*(142-106*update),0,6)
        C(p,q,58,S(p,q,58,'#ffffffbe','#ffffff00'))
        c.restore()
      }
    }
    const edge='M18 -21C65 -24 86 13 145 -5'
    P(mapPath(edge,s,7),null,noir,4)
    P(mapPath(edge,s,8),null,gold,1.6)
    P(mapPath('M27 16Q91 29 144 6',s,7),null,'#ffffffd6',1.26)
    const curl='M27 -23C69 -39 78 -5 109 -8C124 -9 126 -21 116 -23C106 -24 105 -15 113 -15'
    P(mapPath(curl,s,2),null,noir,6.1)
    P(mapPath(curl,s,4),null,silverRamp(u,v-19,w,h-12),3.7)
    P(mapPath(curl,s,6),null,'#ffffffae',.84)
    const [a,b]=root(s*span,0,8)
    stud(a,b,8)
  }
  G(ox,oy,beam,magnification,()=>{
    P('M-5 12L-2 70L0 83L3 68L5 12Z',gold,noir,1.2)
    C(0,0,31,silverRamp(-26,-13,28,13),noir,2)
    C(0,0,25,'#1c1c1c',gold,1.5)
    seq(32,i=>G(0,0,i*PI/16,1,()=>L([0,-19,0,-23],i%4?'#a1a1a1':white,1.27)))
    C(0,0,16,goldRamp(-14,-10,11,11),noir,2)
    stud(0,0,9)
    L([-4,3,4,-3],noir,1.56)
  })
  function coin(face,s,n){
    const doctor=s===1
    const lit=doctor?(e(1.75,2.1)-e(2.46,2.95)):(e(2.77,3.14)-e(3.85,4.2))
    const streak=doctor?-122+262*e(1.58,2.86):125-254*e(2.45,3.85)
    pane(face,()=>{
      // Tranche de la médaille, grènetis et laurier au burin.
      C(4*s,3,56.5,silverRamp(-24,-56,24,56),noir,2.7)
      C(0,0,57,goldRamp(-58,-31,47,38),noir,1.8)
      C(0,0,53,'#242424',white,.8)
      C(0,0,49,Q(-24,-44,23,41,'#282828','#4e4e4e','#171717'),gold,.9)
      seq(80,i=>G(0,0,i*PI/40,1,()=>C(51,0,.85,i%4?white:gold)))
      seq(31,i=>L([-23+i*1.5,36,-8+i*1.54,16],'#11111175',.73))
      for(const j of [-1,1])G(0,0,0,[j,1],()=>{
        P('M6 42Q37 39 43 2Q44 -29 14 -40',null,gold,1.3)
        seq(7,i=>G(0,0,-1.34+.218*i,1,()=>P('M43 1Q36 -1 37 -9Q44 -4 43 1M43 -2Q43 -6 46 -9Q48 -4 43 -2',gold)))
      })
      const metal=Q(-22,-45,15,30,white,'#aaa',white,'#bdbdbd')
      // Deux profils se regardent. Le praticien porte le stéthoscope,
      // le fermier une casquette à visière courte.
      G(0,-1,-.02,[doctor?-1:1,1],()=>{
        const bust=doctor?
          'M-29 27Q-22 16 -12 14L-11 4Q-25 -5 -21 -25Q-16 -40 3 -38Q19 -37 18 -22L17 -14L23 -6L17 -4L17 5Q17 10 5 10L6 15Q22 18 28 28Q-2 44 -29 27Z':
          'M-28 27Q-23 21 -10 14L-10 5Q-16 4 -19 -9L-19 -22Q-6 -38 16 -24L16 -11L22 -3L17 -2L16 4Q18 11 4 11L4 14L27 27Q0 44 -28 27Z'
        G(1.6,1.7,0,1,()=>P(bust,noir,noir,2))
        P(bust,metal,white,.84)
        P('M-7 -9Q-14 -16 -12 -6Q-10 -1 -7 -1M8 -16L14 -17M12 2L17 1',null,noir,1.6)
        C(12,-12,1.4,noir)
        P('M-7 11L3 17L9 12L0 31Z',noir)
        P('M-17 18L-6 28L-7 21L0 34M14 17L11 25L6 24L3 35',null,noir,1.25)
        if(doctor){
          P('M-19 -8Q-28 -31 -7 -36Q14 -42 18 -26Q5 -30 -4 -21L-7 -11Z',noir)
          P('M-18 -26Q-11 -38 8 -33M-17 -20Q-11 -30 -2 -29',null,silver,1.4)
          L([-5,-13,8,-11],noir,1.8);E(12,-11,6,5,null,0,noir,1.8)
          P('M-12 13Q-25 16 -21 25Q-18 33 -13 26L-13 22M8 16Q20 18 17 26',null,noir,2.35)
          C(17,26,3.63,noir);C(17,26,1.61,gold)
        }else{
          P('M-24 -19Q-20 -37 0 -36Q13 -34 25 -24L29 -20Q7 -21 -3 -17L-20 -12Z',metal,noir,1.5)
          P('M-20 -16Q4 -25 27 -21M-15 -18Q-12 -34 -3 -35M6 -8L14 -6M10 -4L9 1',null,noir,1.32)
          P('M5 0Q10 -4 17 0Q12 -1 8 4Z',noir)
          L([-18,-11,-16,1,-10,6],noir,1.4)
        }
      })
      G(0,0,0,1,()=>{
        c.beginPath();c.arc(0,0,56,0,PI*2);c.clip()
        R(-58,-58,116,116,Q(streak-23,-13,streak+17,3,'#ffffff00','#ffffff74','#ffffff00'))
      },lit)
    })
    const [x,y]=face(-38*s,-39)
    glint(x,y,18,lit*(.64+.29*sin(n*6)),.2)
  }
  function pan(s){
    // Accélération du point d'attache et rappel gravitaire amorti.
    const dt=1/96,omega=4150/hang
    let theta=.043*s,omegaP=.15
    const pin=u=>{const a=balanceAngle(u);return [s*span*cos(a),s*span*sin(a)]}
    for(let u=-.88;u<t;u+=dt){
      const p=pin(u),a=pin(u-dt),b=pin(u+dt)
      const acc=i=>(b[i]+a[i]-p[i]*2)/(dt*dt)
      const h=Math.min(t-u,dt)
      omegaP+=h*((acc(1)/hang-omega)*sin(theta)-acc(0)*cos(theta)/hang-2.85*omegaP)
      theta+=h*omegaP
    }
    const [px,py]=pin(t)
    const ct=cos(theta),st=sin(theta)
    const point=(x,y,z)=>view(px+ct*x+st*y,py+ct*y-st*x,z)
    const foot=(x,y,z)=>point(x,y+hang,z)
    const [ax,ay,sz]=point(0,0,0)
    const [x,y,k]=foot(0,0,0)
    const [tx,ty]=foot(10,0,0)
    const roll=atan2(ty-y,tx-x)
    const ry=Math.max(8,78*(sin(al)+.16))
    const r=84
    // Les maillons alternent de face et de chant.
    function chain(a,b,front){
      const [x1,y1]=foot(a,-4,b)
      const dx=x1-ax,dy=y1-ay-12*sz,n=24,l=hypot(dx,dy)/n
      G(ax,ay+12*sz,atan2(-dx,dy),1,()=>{
        L([0,0,0,l*n],noir,3.5*sz)
        seq(n,i=>{
          const v=i/n,d=(i+.5)*l,r0=sz+v*(k-sz),w=(i%2?.94:2.33)*r0
          E(0,d,w,l*.69,null,0,noir,2.1)
          E(0,d,w,l*.68,null,0,front?'#bababa':'#737373',1.16)
          L([-w,d-1.26,-w,d+1.5],i%4===0?gold:front?white:'#c7c7c7',.96)
        })
      })
      stud(x1,y1,3.1)
    }
    E(ax,ay+9*sz,6*sz,10*sz,null,0,noir,5)
    E(ax,ay+9*sz,6*sz,10*sz,null,0,gold,2)
    chain(0,-77,false)
    const light=Q(-73,2,68,9,'#292929','#626262','#161616','#333333','#151515')
    G(x,y,roll,k,()=>{
      E(0,0,r,ry,light,0,noir,3.4)
      E(0,-1,r,ry,null,0,silverRamp(-r,0,r,0),2.6)
      E(0,2,76,ry*.86,null,0,'#8e8e8e',1)
      E(-4,6,64,ry*.55,'#0b0b0bbb')
    })
    const yaw=.18*s*exp(-.65*(t+.5))*sin(4.7*t)+.06*s
    coin((u,v)=>foot(u*cos(yaw),v-47,5+u*sin(yaw)),s,t)
    chain(-76,33,true);chain(76,33,true)
    G(x,y,roll,k,()=>{
      const bowl='M-84 0C-77 '+(ry*1.34)+' 77 '+(ry*1.34)+' 84 0Q66 39 22 44L0 49L-22 44Q-66 39 -84 0Z'
      const sheen=-35-22*travel-12*s*sin(beam*3)
      P(bowl,Q(-84,4,80,6,'#282828','#a1a1a1','#515151','#0c0c0c','#292929','#121212','#797979','#171717'),noir,2.4)
      clip(bowl,()=>{
        R(-87,0,175,53,Q(sheen-26,-9,sheen+31,8,'#ffffff00','#c6c6c65e','#ffffffe1','#ffffff61','#ffffff00'))
        seq(56,i=>{
          const j=i*3-84
          P('M'+j+' 0Q'+j+' 36 '+j*.29+' 46',null,i%2?'#ffffff64':'#1c1c1c9a',i%2?.65:1.25)
        })
      })
      const rim='M-84 0C-77 '+(ry*1.34)+' 77 '+(ry*1.34)+' 84 0'
      P(rim,null,noir,8)
      P(rim,null,goldRamp(-80,0,79,0),5.4)
      G(0,-2,0,1,()=>P(rim,null,white,.9))
      E(0,45,19,4,goldRamp(-17,41,18,47),0,noir,1)
      stud(0,49,5)
      glint(sheen*.78,ry-5,13,.4+.39*sin(4*t+s),.14*s)
    })
  }
  pan(1);pan(-1)
  glint(ox-14,oy-17,26,.1+.85*flash,.34)
  const [sx,sy]=root(134-272*e(.94,1.62),-7,1)
  glint(sx,sy,19,flash,-beam)
  seq(22,i=>{
    const a=2*PI*rand(i+97),u=e(1.06,2.14+rand(656+i)*1.67),radius=33+u*(56+rand(515+i)*115)
    C(ox+radius*cos(a),oy+radius*sin(a)+u*u*71,1.25*rand(i+139)*sin(u*PI),'#ffffffbc')
  })
  R(0,0,540,204,Q(0,0,0,204,'#060606cd','#0b0b0b9e','#0b0b0b00'))
  R(0,592,540,368,Q(0,592,0,684,'#09090900','#090909c9','#090909'))
  c.restore()
}
