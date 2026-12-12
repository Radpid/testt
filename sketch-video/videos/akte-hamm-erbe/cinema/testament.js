// Passage du sceau fermé au dernier pli. Chaque volet conserve son axe
// et emporte une moitié du cachet. Le trait noir est la fêlure commune.
function testament(c,t,A){
  const {P,L,G,E,T,Q,S,R,C,rand,e,seq,clamp,wave}=A
  const w='#fffdf2',gold='#F8CE4E',k='#1d1c1a',grey='#837e73'
  const {sin,cos,PI}=Math
  const part=e(.19,.43),pull=e(.03,1.42),turn=e(.39,1.42),drop=e(.65,1.65),enter=e(1.33,3.54)
  const writing=e(1.34,2.38)
  const twist=-.307+.541*pull-.334*enter
  const slope=.44-.34*pull+.182*enter
  const depth=1.09-.93*pull+.26*enter
  const magnify=2.87-1.795*pull+.52*enter+.78*(1-e(0,.84))
  const tilt=.79+.182*pull-.077*enter
  const split='M-81 0L-58 -6L-48 -2L-46 -7L-29 1L-14 -3L-9 2L5 0L12 -4L14 -1L28 -1L43 5L48 3L60 5L72 2'
  function fibers(seed,x,y,width,height,count){
    c.beginPath()
    seq(count,j=>{
      const i=seed+4*j,m=x+rand(i)*width,n=y+rand(i+1)*height
      c.moveTo(m,n)
      c.lineTo(m+rand(i+2)*3.25,n+rand(i+3)*1.69-.61)
    })
    c.strokeStyle='#5e554031';c.lineWidth=.25;c.stroke()
  }
  function dentelle(radius,strokes,n,waveSize,col,sw){
    c.beginPath()
    seq(485,i=>{
      const a=i/484*2*PI
      const x=radius*cos(a),y=radius*sin(a)
      c.lineTo(x+waveSize*cos(a*n+strokes),y+waveSize*sin(a*n+strokes))
    })
    c.strokeStyle=col;c.lineWidth=sw;c.stroke()
  }
  // Motif de clé ancienne à trois lobes. Sa lumière se déplace sur la cire.
  function key(shade,offset){
    G(offset,offset,-.69,1,()=>{
      const b='M-3 -10L-3 28L-15 28L-15 20L-12 20L-12 24L-7 24L-7 16L-15 16L-15 12L-3 12'
      P(b,shade,shade,1)
      L([-.2,-12,-.2,29],shade,4.4)
      seq(3,i=>C((i-1)*8,i===1?-24:-17,i===1?6.9:6,null,shade,3))
      L([-6,-9,6,-9],shade,3.2)
      L([-4,-5,4,-5],shade,1.4)
    })
  }
  // Moule irrégulier et double lèvre circulaire.
  function wax(top){
    c.save()
    if(top!=null)c.clip(new Path2D(split+(top?'V-85H-81Z':'V85H-81Z')))
    c.beginPath()
    seq(242,i=>{
      const a=2*PI*i/241
      const r=57+2.7*sin(a*6)+1.4*sin(14*a+.2)+.9*cos(23*a)+.46*sin(47*a)
      c.lineTo(r*cos(a),r*sin(a))
    })
    c.closePath()
    c.fillStyle=S(-14,-18,82,'#fff2bf',gold,'#c69c2a',gold)
    c.fill()
    c.strokeStyle='#513e1b';c.lineWidth=1.15;c.stroke()
    c.clip()
    C(0,0,50,null,'#fff4af',3.3)
    C(0,.61,48,gold,'#594714',1.8)
    C(0,0,41,Q(0,-38,0,43,'#deb334',gold,gold,'#fff1ae'),'#756028',1.4)
    C(.3,.3,39,null,'#fffae3',1)
    C(0,0,35,null,'#594714',.58)
    dentelle(44,.17,31,2.5,'#624d14',.74)
    dentelle(44,.95,31,2.5,'#fff6bb',.75)
    seq(2,j=>G(0,0,0,[j?-1:1,1],()=>{
      G(0,0,-.43,1,()=>seq(8,i=>G(0,0,.165*i,1,()=>{
        E(30,0,1.52,2.8,'#977425',.99)
        E(29,-.5,1.24,2.42,'#fff0a3',.99)
      })))
    }))
    key('#ffefad',1.21);key('#60491f',0)
    seq(85,j=>C(118*rand(j*7)-59,118*rand(j*7+1)-59,.27+rand(j*7+2)*.82,j%3?'#76531e43':'#fff9ce88'))
    const glint=-57+154*t
    R(-74,-76,148,152,Q(glint-18,-11,glint+17,19,'#fff0','#fffde06b','#fff0'))
    if(top==null){
      c.setLineDash([.001+170*e(.125,.299),200])
      P(split,null,'#3b2e14',.19+1.2*part)
    }else P(split,null,'#3b2e14',.19+1.23*part)
    c.restore()
  }
  function relief(text,x,y,size,face='Georgia,serif',weight=700){
    T(text,x+.72,y+1.2,size,'#ffffff',face,weight)
    T(text,x-.22,y-.4,size,'#998e78',face,weight)
    T(text,x,y,size,k,face,weight)
  }
  // Parchemin central, rosettes gravées et clause mise en lumière.
  function contents(){
    R(-224,-157,448,314,Q(-224,0,224,0,'#c6bfac','#f5f1e7',w,'#f9f6e9','#e8e4d7'),1,'#615843',.9)
    R(-214,-155,428,310,null,0,'#948975',.45)
    seq(4,i=>G(i%2?-194:194,i>1?-129:129,.41,1,()=>{
      seq(3,j=>dentelle(10,j,11,3.9,'#817765',.47))
      C(0,0,4,w,grey,.65)
    }))
    seq(2,i=>G(0,0,0,[i?-1:1,1],()=>{
      L([168,-130,36,-130],k,.73)
      L([168,-127,116,-127],k,.39)
      L([172,128,56,128],k,.72)
      L([202,-103,202,105],grey,.75)
    }))
    G(0,-129,.68,1,()=>{
      seq(3,j=>dentelle(13,j,9,6.6,grey,.51));C(0,0,5,w,k,1)
    })
    G(0,-55,0,1,()=>{
      c.transform(1,0,-.13,1,0,0)
      relief('Testament',0,0,53)
    })
    relief('11.03.2016',0,-25,17,'Georgia,serif',500)
    seq(2,j=>G(0,-31,0,[j?1:-1,1],()=>{
      P('M62 0Q82 -14 110 -1Q130 12 140 0Q138 -11 125 -3',null,k,.83)
      C(125,-3,1.45,k)
      P('M69 0Q83 -6 106 0 Q91 8 69 0',k)
    }))
    seq(2,i=>{
      let x=-151
      for(let j=0;j<21;j++){
        const units=3+Math.floor(10*rand(90*i+j*29))
        for(let l=0;l<units;l++){
          if(x>151)break
          const seed=101*j+32*l+i*79
          const width=1.44+rand(seed+23)*2.09
          const cap=rand(seed+26)*1.8
          R(x,2+i*8-cap,width,3.8+cap,j%3?grey:'#706b60',.48)
          x+=width+.71
        }
        x+=5.12
        if(x>145)break
      }
    })
    if(writing>0){
      c.save();c.beginPath();c.rect(-154,22,307*writing,61);c.clip()
      P('M-145 34L149 27L146 67L-139 75L-147 69Z',gold)
      P('M-147 31L129 26M-124 78L141 70',null,gold,1.5)
      seq(9,i=>L([-134,36+i*4,144,31+i*4],'#ffeea055',.85))
      c.restore()
    }
    relief('Alleinerbin',0,64,43)
    L([-140,88,140,88],k,.51)
    L([-109,91,109,91],k,.4)
    relief('UR-Nr. 83/2016',0,132,10,'Georgia,serif',500)
    fibers(149, -223,-154,444,311,4800)
    R(-224,-156,448,312,Q(-100,-156,-100,156,'#35270d26','#fffded00','#fffef000','#fffded00','#4436171b'))
  }
  // Le pli passe au-dessus de son ombre. La face cachée ne porte pas de cachet.
  function flap(top,phase){
    const phi=phase*PI
    const s=sin(phi),b=cos(phi)
    const z=top?-156:156,len=top?168:144
    const yy=b+(top?-1:1)*s*depth
    const xx=s*slope*(top?1:-1)
    const edge=top?'M-224 -156H224V-81Q224 -65 196 -56L12 12Q0 17 -13 12L-201 -59Q-224 -66 -224 -84Z':'M-224 156H224V-80L166 -76L3 -21L-168 -73L-224 -80Z'
    const shadow=Math.max(0,Math.min(1,1-phase*1.78))
    if(shadow>.005){
      G(-s*len*.26,top?z+6:z+4,0,[1,shadow],()=>G(0,-z,0,1,()=>{
        P(edge,'#332b20b0')
        E(0,12,65,56,'#332b2088')
      }),.65*shadow)
    }
    if(Math.abs(yy)<.001)return
    c.save()
    c.translate(0,z);c.transform(1,0,xx,yy,0,0);c.translate(0,-z)
    const front=yy>0
    const stock=Q(-224,z,224,z,'#dcd7c7','#f2efde',w,'#e1ddcf')
    P(edge,stock,'#635949',1.21)
    c.save()
    c.clip(new Path2D(edge))
    P(edge,Q(0,z,0,top?22:-60,'#51442f3f','#fffceb00','#fdfbe900','#261a0f26'))
    if(!front){
      seq(13,i=>{
        const start=top?-128+i*10:122-i*10
        L([-169,start,149-rand(i)*102,start+.2],'#695e4543',.9)
      })
    }else{
      seq(6,i=>G(0,(top?-1:1)*i,0,1,()=>P(edge,null,i===5?k:'#fffbe7aa',.47)))
      if(!top){
        seq(2,j=>G(0,0,0,[j?-1:1,1],()=>{
          P('M0 10L225 151L225 -171H-5Z','#1d1a1514')
          L([2,10,224,152],k,.68);L([5,15,222,154],w,1)
        }))
      }
    }
    fibers(top?7503:15191,-220,-155,440,311,4600)
    if(s>0)G(0,0,0,1,()=>P(edge,'#2c271d'),s*(front?.26:.17))
    c.restore()
    if(front){
      const crack=part*(top?-3.2:3.2)
      G(0,12+crack,0,1,()=>{
        c.save();c.clip(new Path2D(split+(top?'V-92H-81Z':'V92H-81Z')))
        seq(10,i=>E(-7-i*.78,5+i,58+i*.2,57+i*.14,'#29180612'))
        c.restore()
        seq(7,j=>G(.27*j,-.46*j,0,1,()=>{
          c.clip(new Path2D(split+(top?'V-88H-81Z':'V88H-81Z')))
          C(0,0,56,j%2?'#a58734':'#735d26')
        }))
        G(1.9,-3.22,0,1,()=>wax(top))
      })
    }
    c.restore()
  }
  R(0,0,540,960,S(257,389,797,'#85837b','#3e3d3b','#191918'))
  G(270-23*pull+24*enter,390-28*pull+6*enter,twist,[magnify,magnify*tilt],()=>{
    // Sous-main de toile anthracite, liseré intact sous les plis.
    G(45+36*pull,9,.16,1,()=>{
      R(-427,-637,854,1274,Q(-404,0,403,0,'#232323','#514f49','#252421'),14,k,3)
      seq(172,i=>L([-425+i*5,-635,-425+i*5,635],'#f4f1de0a',.67))
      seq(300,i=>L([-426,-606+i*4,426,-606+i*4],'#fff9db0b',.72))
      R(-411,-623,822,1246,null,7,'#ede1be57',.8)
      c.setLineDash([6,3]);R(-403,-617,806,1234,null,6,'#efebdf6b',.89);c.setLineDash([])
    })
    seq(15,i=>R(-230-i*.7,-147+i,462+i,319,'#15131011',8))
    seq(8,j=>G(-1*j,4+j,-.0017*j,1,()=>R(-224,-156,448,314,j%3?'#c5bfac':w,2,k,.52)))
    contents()
    flap(false,drop)
    flap(true,turn)
    if(t<.34)G(1.9,8.78,0,1,()=>wax(null),1-e(.26,.34))
    // Quelques éclats restent sur le sous-main après la rupture.
    seq(20,i=>{
      const u=e(.28+.1*rand(i),1.1+.44*rand(i+44))
      if(!u)return
      const jump=sin(u*PI),x=(i%2?-1:1)*(41+u*(183+119*rand(i+5))),y=6+u*(rand(i+21)-.5)*230
      E(x-3,y+3,2.1,1.07,'#19170c32')
      G(x+12*jump,y-108*jump,rand(i+321)*u*14,.35+.8*rand(i+79),()=>{
        P('M-4 -1 L-1 -5 L3 -3 L4 3 L-1 2 Z',gold,'#544522',.7)
        L([-3,-1,0,-4,3,-2],w,.72)
      })
    })
  })
  G(-218+64*t,116,.69-.08*t,1,()=>{
    seq(4,i=>{
      const x=i*364
      R(x,-1174,121,2400,Q(x,0,x+121,0,'#19191100','#1919111f','#1919112c','#19191100'))
    })
  })
  R(0,0,540,960,S(282,374,629,'#26251c00','#26251c00','#16161389'))
}
