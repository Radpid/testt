// Le téléphone du bureau. Repère local au pied du socle, le combiné et le
// cadran sont sur des plans distincts pour le déplacement de la caméra.
function telephone(c,t,A){
  const {G,R,C,P,E,L,Q,S,e,m,clamp,wave,rand,seq}=A
  const {sin,cos,PI}=Math
  const ink='#0e0e10',gold='#F8CE4E',white='#fffbec'
  const inView=1-(1-clamp(t/1.14))**2.48,drift=e(.05,3.8)
  const descent=650*(1-inView),size=.793+.207*inView+.058*drift
  const burst=(x,y)=>(e(x,x+.048)-e(y,y+.07))
  const ring=burst(1.35,1.67)+burst(1.77,2.1)+burst(2.55,2.87)+burst(2.97,3.32)
  const hum=wave(10.15,.54),shake=ring*(2.5+.72*wave(4.23))
  const bob=shake*(.84+.78*hum),lean=shake*.008*wave(7.21,1)
  const lamp=.11+.89*ring*(.93+.07*hum)
  const X=244+2*drift+33*(1-inView),Y=626+descent+8*drift
  const thread=(d,col,w=1)=>P(d,null,col,w)
  const brass=(x,y,X,Y)=>Q(x,y,X,Y,'#48351c','#cdb27c','#fff4c6','#b28e56','#816238','#f3d9a1','#645235')
  const ebony=(x,y,X,Y)=>Q(x,y,X,Y,'#0f1013','#464648','#242425','#141416','#0a090b','#363334','#0e0d0e')
  function etch(path,x0,y0,w,h,n,seed,shade='#f6eee32d'){
    c.save();c.clip(new Path2D(path));c.beginPath()
    seq(n,i=>{
      const a=i*3+seed,x=x0+w*rand(a),y=y0+h*rand(a+1),d=2+rand(a+2)*12
      c.moveTo(x,y);c.lineTo(x+d*.57,y-d)
    })
    c.strokeStyle=shade;c.lineWidth=.42;c.stroke();c.restore()
  }
  function sill(){
    // Rebord de la fenêtre usé, parcouru par un reflet du jour.
    const level=558+descent+drift*4
    G(-54-54*drift,level,.029+.014*drift,1,()=>{
      R(-90,-24,910,52,Q(0,-24,0,20,'#363434','#18181a','#776e61','#ece4d3','#afa18e'))
      R(-90,-21,910,1,'#eee7d9')
      R(-90,-6,910,2,'#141311')
      R(-90,0,910,450,Q(0,0,231,347,'#ece8dc','#b5ada0','#a19a8e','#675f58'))
      P('M-100 -1H249L409 161H-100Z','#fffcf1a4')
      P('M285 0H319L495 156H451Z','#fffcf177')
      seq(163,i=>{
        const y=5+rand(i+303)*138,x=rand(i+2)*808-50
        thread('M'+x+' '+y+'q'+rand(i)*32+' -2 '+(12+rand(i+777)*178)+' -1',i%3?'#3e302914':'#fffdf863',.38+rand(i)*.67)
      })
      R(-90,153,910,36,Q(0,153,0,189,'#fff8e9','#bfb8aa','#72685c','#25201e','#141313'))
      R(-90,188,910,351,Q(0,188,0,383,'#100f11','#302d2a','#171618'))
    })
    G(X-5,Y-15,.066,size,()=>{
      G(29,-22,0,[1.34,.27],()=>C(0,0,238,S(0,0,238,'#130f0be6','#1c1915cb','#1c191562','#1c191500')))
      G(-16,-7,0,[1.09,.21],()=>C(0,0,196,S(0,0,196,'#090809','#131012f7','#1d191698','#1d191600')))
      P('M-201 -30L124 -46L240 -79L381 -28L120 5Q94 11 -193 -7Z','#18161943')
    })
  }
  function desk(){
    // Semelle, rainure et filet en laiton
    const base='M-194 -17Q-198 -34 -186 -46L-119 -128Q-108 -139 -77 -139L159 -139Q185 -137 185 -115L185 -89Q184 -78 175 -68L112 -8Q103 1 77 2L-167 2Q-191 2 -194 -17Z'
    P(base,ebony(-198,0,193,-8),ink,2.6)
    thread('M-191 -15Q-187 -3 -166 -4L71 -4Q97 -4 108 -13L178 -80','#7e7870',1.45)
    thread('M-187 -21Q-181 -8 -162 -9L71 -9Q91 -9 104 -17L178 -82',brass(-190,0,155,0),2.3)
    const shell='M-192 -36Q-192 -52 -172 -76L-137 -142Q-128 -160 -127 -184L-122 -223Q-117 -239 -97 -239L140 -239Q155 -238 159 -218L181 -114Q186 -93 166 -77L112 -24Q101 -14 77 -14H-166Q-191 -14 -192 -36Z'
    P(shell,Q(-180,-104,171,-99,'#171819','#545351','#262529','#1a191b','#141315','#242223','#09090c'),ink,2)
    const slope='M-188 -39Q-185 -59 -163 -86L-118 -185Q-112 -211 -77 -214L82 -214Q114 -212 113 -187L110 -49Q108 -22 84 -22L-165 -22Q-189 -24 -188 -39Z'
    P(slope,Q(-9,-220,-44,-16,'#101013','#4e4b47','#232224','#111013','#0c0b0c','#292627'))
    const side='M101 -21Q116 -34 116 -61L119 -179Q117 -199 138 -214L151 -221Q156 -216 160 -191L181 -108Q183 -98 173 -86L118 -34Z'
    P(side,Q(121,-88,187,-96,'#141417','#09090b','#292624','#0c0b0d'))
    etch(side,105,-214,82,191,440,121,'#e6d9ce17')
    thread('M114 -45Q118 -130 116 -184Q117 -198 136 -213','#6b635b',1.5)
    thread('M122 -55L121 -170Q124 -195 145 -206','#ded3c6',.72)
    P('M-188 -53Q-142 -133 -127 -172L-122 -207Q-114 -221 -87 -217L-95 -194Q-127 -170 -154 -98L-185 -42Z',Q(-155,-189,-156,-58,'#ffffecc7','#eee4ce7e','#faf4e100'))
    thread('M-185 -51Q-148 -112 -121 -178','#f5eede',1.8)
    thread('M-188 -34Q-187 -21 -160 -21L-114 -21','#fef1d994',2)
    thread('M-159 -18H74Q96 -17 104 -27','#d6c5a94f',1)
    etch(slope,-182,-201,305,189,820,977)
    // Fentes de la cloche sur le flanc droit
    for(let i=0;i<6;i++){
      const d='M133 '+(-82+6*i)+'l29 -25'
      thread(d,'#625c54',3.3);thread(d,ink,2.5)
    }
    E(12,-213,141,24,'#050507bb')
    P('M-97 -211L-75 -195L-107 -155L-153 -127Z',Q(-155,-189,-91,-174,'#fff6e32b','#fff7ed0b','#fcf9e400'))
    thread('M-49 -216Q-22 -209 44 -211','#ebe5dc52',1.31)
    G(26,-65,0,1,()=>{
      thread('M80 34L129 -12','#ffffff1a',2.2)
      thread('M81 36L137 -17','#050505bd',1)
    })
  }
  function wheel(){
    const ring=(r,k)=>Q(-r,-k,r,k,'#4e4a42','#efe5cc','#ae9a77','#6b604c','#e9d8b8','#544834')
    const rim=(r,k)=>Q(0,-r,0,r,...k)
    E(2,7,115,113,'#09080acc')
    C(0,1,112,rim(112,['#d0cbc1','#1d1b19','#0e0d0f','#4a443e']),ink,2)
    C(0,-1,108,brass(-91,-70,67,81),ink,1)
    C(0,-1,105,'#201e1e',ink,2)
    C(0,-2,101,Q(-78,-83,67,71,'#b09a75','#f2e6c6','#fef5da','#c7b38f','#9f8563'),ink,1.7)
    C(0,-2,96,null,'#7c643ddd',.68)
    seq(10,i=>{
      const a=(-29-i*30)*PI/180
      G(0,-2,a,1,()=>{
        G(89,0,-a,1,()=>{
          c.fillStyle='#211d1a';c.font='bold 14px Georgia, serif';c.textAlign='center';c.textBaseline='middle'
          c.fillText(String((i+1)%10),0,.3)
        })
        seq(4,k=>{G(0,0,(k+1)*PI/30,1,()=>L([95,0,97,0],'#645339',.64))})
      })
    })
    // Couronne du disque percé, les puits et l'ombre intérieure de chaque trou.
    C(0,0,82,'#322b23',ink,1.2)
    C(0,-4,81,ring(73,51),ink,1.6)
    C(0,-4,78.5,Q(-26,-74,26,74,'#6b6762','#262425','#3b3836','#151516','#423c39'),ink,1.35)
    C(0,-4,76,null,'#f7f1df72',.8)
    seq(10,i=>{
      const a=(-29-i*30)*PI/180,x=62.5*cos(a),y=62.5*sin(a)-4
      C(x,y,13.4,Q(x-8,y-9,x+5,y+9,'#060508','#494238','#ffefc2'),ink,.7)
      C(x,y,11.8,Q(x,y-9,x,y+10,'#131114','#5c503d','#ab9170','#e5d6b7'))
      C(x,y+2,9.3,S(x+4,y+12,21,'#eee1c6','#bba887','#584936'))
      E(x-3,y-10,4,.9,'#fff4d481',-.28)
    })
    C(0,-4,46,brass(-39,-28,28,37),ink,1.4)
    C(0,-4,42,'#171515',ink,1)
    C(0,-4,39,ring(29,36))
    C(0,-4,36,S(-13,-22,56,'#fffbe9','#e2d5b9','#b19a75'),'#302a25',1.4)
    C(0,-4,31,null,'#82704c',1)
    C(0,-4,29.3,null,'#b4a07d',.5)
    seq(70,i=>{
      const x=29*cos(i*313)*rand(i),y=-4+29*sin(i*313)*rand(i)
      C(x,y,.23+.23*rand(22+i),'#6b563d69')
    })
    E(-13,-20,16,5,'#fffdf369',-.62)
    const stop='M57 25L75 43Q87 44 91 54L104 50L94 35Q89 30 82 31L65 14Q58 13 57 25Z'
    G(0,6,0,1,()=>P(stop,'#080609a6'))
    P(stop,brass(64,22,78,46),'#3f2a13',1.4)
    thread('M59 19L77 36L88 36L98 48',white,1.35)
    C(86,40,4.2,ring(6,5),ink,.9)
    L([84,42,88,38],ink,1.1)
  }
  function indicator(){
    C(0,0,15.2,brass(-12,-12,11,10),ink,1.7)
    C(0,0,12.6,'#25160e',ink,1.6)
    C(0,-1,10.6,S(-4,-7,17,'#f5da99','#b7852e','#5a3310'))
    C(0,-1,10.1,'rgba(255,215,69,'+lamp+')')
    C(0,-1,8.2,'rgba(255,248,184,'+lamp+')')
    E(-4,-6,4,1.6,white,-.69)
  }
  function glow(){
    G(0,0,0,1,()=>{
      C(0,0,67,S(0,0,67,'#fff5b4ce','#ffce4662','#ffc4371b','#ffc23b00'))
      E(0,0,29,1.15,Q(-28,0,28,0,'#ffec8700','#ffffe6','#ffec8500'))
      C(0,0,6.7,'#fffce7')
    },lamp)
  }
  function cradle(x){
    G(x,-231,0,1,()=>{
      R(-14,-18,28,40,ebony(-14,0,14,0),4,ink,1.4)
      E(0,-18,14,4,'#0c0b0c')
      R(-10,-23,20,31,brass(-10,0,10,0),3,ink,1)
      E(0,8,12,4,'#282425',0,ink,1)
      P('M-22 25Q-21 17 -16 13L-16 8Q0 6 16 8L16 13Q21 17 22 25Z',ebony(-20,0,20,0),ink,1.5)
      thread('M-15 9Q-4 8 7 9','#e9e3ce',1.15)
      thread('M-19 18Q-4 16 18 18','#8b7964',1.15)
    })
  }
  function receiver(){
    const bridge='M-203 58Q-206 30 -183 11Q-161 -8 -117 -9Q-14 -14 101 -12Q160 -12 181 7Q208 29 207 54L151 75Q132 35 88 34L-91 35Q-129 34 -146 70Z'
    P(bridge,Q(0,-14,0,43,'#080a0b','#52534e','#26262a','#1a191b','#0e0e10','#050505'),ink,2.7)
    P('M-176 13Q-138 -14 17 -8L116 -8Q151 -7 166 4Q132 -1 90 1L-101 3Q-149 3 -176 13Z',Q(-165,2,130,0,'#dad8cd','#f7f4e3','#999998','#504e4a','#c8c0ab'))
    thread('M-126 -6Q-44 -13 110 -9','#f9f6e8',1.7)
    thread('M-126 11Q-72 7 110 6','#fff6db57',1.6)
    thread('M-118 26L114 25','#555352',.94)
    etch(bridge,-180,-10,370,56,460,457)
    // Pavillons de bakélite, moletage et jonction vissée.
    function cup(x,a,k){
      G(x,60,a,k,()=>{
        const form='M-52 8Q-51 -23 -40 -37Q-26 -51 -4 -52Q27 -53 39 -36Q50 -17 52 7Q47 27 0 29Q-47 27 -52 8Z'
        const cap='M-57 8Q-55 23 -4 25Q48 26 57 8L56 25Q55 40 4 42Q-52 41 -56 27Z'
        P(form,Q(-51,-15,51,-19,'#101014','#383839','#585653','#1e1e20','#131315','#0b0a0c','#262529','#0c0c0e'),ink,1.6)
        E(0,10,57,18,ebony(-55,-7,57,5),0,ink,1.5)
        P(form,Q(-51,-15,51,-19,'#101014','#383839','#585653','#1e1e20','#131315','#0b0a0c','#262529','#0c0c0e'))
        P('M-49 -2Q-48 -36 -27 -44Q-6 -54 18 -44Q-19 -47 -30 -27L-39 6Z',Q(-48,-24,-27,1,'#f2f1e7','#f1eee791','#f1eee700'))
        thread('M-49 -2Q-44 -43 -21 -46','#fcf8ea',1.9)
        thread('M-29 -31L-34 -12','#d7d4ca',1)
        thread('M40 -30Q47 -16 47 2','#bdb8ae',1.34)
        etch(form,-56,-46,112,71,222,371)
        thread('M-52 -1Q-32 19 13 13Q46 10 51 3','#2c292b',1.6)
        thread('M-49 2Q-34 12 -11 12','#ded4bf',1.18)
        thread('M-52 7Q-39 18 -6 18','#08070a',1.38)
        thread('M-51 -6L-48 5','#ffffffc2',1.38)
        P(cap,ebony(-57,0,54,4),ink,1.8)
        seq(36,i=>{
          const a=(i+.5)*PI/36,x=56*cos(a),y=10+16*sin(a)
          L([x,y+1,x*.99,y+11],'#000000b8',1.22)
          L([x+1,y+1,x*.99+1,y+10],'#e9dfc562',.55)
        })
        thread('M-56 7C-49 32 48 32 56 7',brass(-54,0,57,0),2.45)
        thread('M-52 25Q-50 37 -9 38','#b7b4ab',1.32)
        thread('M-55 9Q-53 18 -27 22','#fffceb',1.6)
      })
    }
    cup(158,-.23,.97)
    cup(-160,.228,1.045)
  }
  function cord(xx,yy){
    // Le fil suit la prise mobile à une extrémité et la fenêtre à l'autre.
    const wire='M'+xx+' '+yy+'q27 -7 33 7'
    thread(wire,ink,9.5);thread(wire,'#b8831c',7);thread(wire,gold,5.7)
    G(xx,yy,-.069,1,()=>{
      R(-6,-8,24,16,ebony(0,-8,0,8),3,ink,1)
      seq(5,i=>L([i*3,-7,i*3,7],'#616058',1))
    })
    let last
    seq(26,i=>{
      const pts=[]
      if(last)pts.push(...last)
      for(let j=0;j<=22;j++){
        const s=(i+j/22)/26,a=j*2*PI/22,b=1-s
        const x=xx+33+127*s*s-11*sin(PI*s)+12*sin(6*s+t*5)*ring*s*b
        const y=yy+7+195*sin(s*1.86)+16*s+ring*13*wave(4,4*s)*s*b
        const dx=254*s,dy=362*cos(1.86*s)+16,len=Math.hypot(dx,dy)
        const r=9.6+1.6*s
        pts.push(x+(-dy*sin(a)-dx*cos(a)*.38)*r/len,y+(dx*sin(a)-dy*cos(a)*.38)*r/len)
      }
      last=pts.slice(-2)
      L(pts,ink,6.6);L(pts,'#b68322',5.2)
      L(pts.slice(0,26),gold,4.35)
      L(pts.slice(4,14),'#fff7c0',1.14)
      L(pts.slice(26),'#e2af2f',3.3)
    })
  }
  c.save();c.lineJoin=c.lineCap='round'
  sill()
  G(X,Y,.091-.027*drift,size,()=>{
    desk()
    c.save()
    c.transform(1,0,-.214,.767+.082*drift,-34,-111-3*drift)
    wheel()
    c.restore()
    G(87,-164,0,[1,.86],indicator)
    const rise=-276-3*drift-21*(1-inView)-bob
    const left=-13+13*drift+shake*wave(9.4,.4)
    const tilt=-.029+lean
    cradle(-84);cradle(78)
    G(left,rise,tilt,1,receiver)
    G(left,rise,tilt,1,()=>{
      G(0,0,0,1,()=>{
        thread('M108 87Q111 96 128 99','#ffd672',2.52)
        thread('M129 99Q140 102 149 101','#ffedaa',1.62)
        thread('M109 73Q112 84 127 89','#f9ca57',1.74)
        thread('M8 32Q48 32 89 32','#ffce6182',1.93)
      },lamp)
    })
    cord(left+209*cos(tilt)-59*sin(tilt),rise+209*sin(tilt)+59*cos(tilt))
    G(0,0,0,1,()=>{
      thread('M50 -179Q69 -165 74 -142','#ffde79',2)
      thread('M116 -183L114 -146','#ffdc6b99',1.8)
      G(85,-213,0,[1.22,.47],()=>C(0,0,33,S(0,0,33,'#f9d88073','#f7b93700')))
    },lamp)
    G(87,-164,0,1,glow)
  })
  c.restore()
}
