// Subjective camera. The knot stays registered to the tongue throughout the cut.
function optionB(c,t,A){
  const {R,C,E,L,P,G,Q,S,seq,rand,e,pop,clamp,wave,m}=A
  const ink='#222122',charcoal='#444341',ash='#93908B',linen='#F1F0EA',milk='#FFFEFA',gold='#F8CE4E'
  const slip=e(1.77,2.13),fall=e(1.76,3.21),cut=t>=3.27,reveal=e(3.43,4.92),quiet=e(5.88,7.99)
  const clip=(d,fn)=>{c.save();c.clip(new Path2D(d));fn();c.restore()}
  const pen=(d,w=2,col=ink)=>P(d,null,col,w)
  const hatch=(d,x,y,n,h,width,slant=44,color='#4c484438')=>clip(d,()=>{
    c.beginPath()
    seq(n,i=>{
      const v=x+width*i/n
      c.moveTo(v,y);c.lineTo(v+slant,y+h)
    })
    c.strokeStyle=color;c.lineWidth=.96;c.stroke()
  })
  function train(d,col,w){
    pen(d,w+2.35,ink);pen(d,w,col)
    pen(d,1.1,'#FFFFFF73')
  }
  function shoe(left,x,y,r,k,leg){
    const lace=left?gold:'#F1F0EA',s=left?1:-1
    G(x+9,y+13,r,k,()=>E(0,-16,83,166,'#18171948'))
    G(x,y,r,[s*k,k],()=>{
      const sole='M-47 41 C-50 -7 -76 -68 -64 -130 C-56 -178 9 -209 42 -178 C90 -131 51 -68 54 28 Q53 89 6 94 Q-45 95 -47 41Z'
      // Rubber toe and two concentric rows of stitches
      G(1,9,0,1,()=>P(sole,'#C6C3B9',ink,3))
      seq(14,i=>L([-60+rand(i)*5,-93+i*9,-47,-94+i*9],ink,1))
      P(sole,milk,ink,3.5)
      G(.5,-2,0,.933,()=>P(sole,Q(-56,-12,58,-26,'#B3B1A9','#f2f1e9','#FDFCF7','#ddd9d2'),ink,1.65))
      const toe='M-53 -131C-39 -173 0 -185 30 -166Q59 -145 51 -119Q-21 -146 -53 -108Z'
      P(toe,milk,ink,1.6)
      hatch(toe,-80,-176,30,91,67,44)
      for(let j=0;j<3;j++)for(let i=-3;i<=3;i++)C(i*10+j%2*4,-143+7*j+.009*i*i*91,1.28,'#797771')
      const vamp='M-51 -103Q-44 -139 -14 -129L28 -129Q46 -124 41 -96L37 1L-30 7Z'
      P(vamp,Q(-26,-94,32,-96,'#3b3b37','#68665f','#333330'),ink,2.5)
      hatch(vamp,-80,-130,46,153,140,51,'#ffffff3b')
      for(const z of [-1,1])G(0,0,0,[z,1],()=>{
        P('M27 -97Q27 -122 42 -111L55 -96L42 18L32 20Q19 -28 27 -97Z',milk,ink,2)
        pen('M43 -105Q56 -96 39 15',1,ash)
        seq(6,i=>{
          C(32,-96+16*i,5.1,ink);C(32,-96+16*i,3.6,'#85827A')
        })
      })
      // Feet and calves in separate hinge space
      E(0,31,44,55,'#484743',-.04,ink,2)
      G(0,27,leg,1,()=>{
        P('M-34 -12Q-44 20 -29 113L43 110L35 -11Q5 -32 -34 -12',linen,ink,2)
        if(left&&cut){
          seq(5,i=>G(1,8+i*14,(i%2?.13:-.11),1,()=>{
            R(-39,-11,78,25,milk,7,ink,1.5)
            seq(12,j=>L([-30+2*j,8,-23+2*j,-8],ash,.7))
          }))
        }else seq(11,i=>L([-27+i*5,-4,-27+i*5,61],'#66645f8f',1.2))
        const cuff=left&&cut?75:33
        G(0,cuff,0,1,()=>{
          const trouser='M-48 12L-66 29L-56 58Q-90 197 -133 366L-216 761H220L114 320L80 139L53 64L61 42L47 4Q5 -7 -48 12Z'
          P(trouser,Q(-82,30,72,17,'#383738','#73716b','#5b5956','#3d3c3b','#737169'),ink,3)
          hatch(trouser,-224,-13,120,661,480,172,'#f8f8ed39')
          P('M-61 36L31 20L-18 46L55 52L11 77L37 124L-47 54Z','#2e2c2d98')
          P('M-48 12L-54 32Q-9 12 55 27L47 4Q5 -7 -48 12Z','#8C8981',ink,1.8)
          pen('M-33 40L14 25M-43 54L18 67M-35 77Q-70 206 -117 366M31 122L57 146L28 134L49 207',2,'#efece766')
        })
      })
      // Lacing is tied to the rigid eyelets, only the bow has inertia.
      seq(5,i=>{
        const v=-96+16*i
        train('M-33 '+v+'q28 4 65 16',lace,6.6)
        train('M31 '+v+'q-14 3 -63 16',lace,6.6)
      })
      train('M-32 -17Q1 2 32 -17',lace,7.5)
      G(1,-11,.045*wave(.84)+(left&&!cut?.32*wave(1.9)*slip:0),1,()=>{
        const kick=left?(!cut?e(1.72,2.11)*wave(1.49)*29:7*wave(.83)*reveal):3*wave(.9)
        train('M0 0C-84 -62 -104 53 -4 3',lace,7.4)
        train('M0 0C77 -48 91 45 4 2',lace,7.4)
        train('M0 0Q-39 12 -51 34T'+(-84-kick)+' '+(55+kick),lace,6.7)
        train('M0 0Q31 44 59 34T'+(78+kick)+' '+(64-kick),lace,6.7)
        E(0,3,14,9,lace,-.44,ink,2.5);L([-3,-4,-6,9],ink,1.6)
      })
    })
  }
  function sheet(x,y,r,k,turn){
    G(x,y,r,[k,k*(.17+.83*Math.abs(Math.cos(turn)))],()=>{
      P('M-112 -137Q14 -108 103 -146L124 114Q87 146 -93 156Z','#221f1c34')
      const d='M-118 -155Q14 -127 100 -157L113 110Q18 148 -108 139Z'
      P(d,Q(-110,0,110,-12,linen,white,linen,white),ink,2)
      pen('M-86 -111Q-4 -99 77 -112',5)
      seq(11,i=>pen('M-84 '+(i*15-69)+'q68 6 '+(97+65*rand(i))+' -1',1.2,ash))
      P('M40 131Q120 97 91 67L71 79Z',linen,ink,1.1)
    })
  }
  const white='#FFFFFF'
  R(-270,-400,1210,1840,linen)
  if(!cut){
    const travel=t*1.23+fall*4.85
    const bob=wave(1.19)*14*(1-slip)
    const rot=-.067+.04*wave(.6)+.76*e(1.8,2.57)-1.12*e(2.48,3.31)
    G(270+21*wave(.59)-51*fall,485+bob,rot,1.04+.26*fall,()=>{
      c.translate(-270,-480)
      const depth=i=>3750/Math.max(1.1,5.6+i-travel)
      const step=i=>depth(i)-184
      const x=(s,i)=>270+s*depth(i)*.56
      R(-900,-500,2600,2500,'#e1dfd7')
      for(const s of [-1,1]){
        // High side wall, lower well and reflections
        G(270,-184,0,[s,1],()=>{
          P('M0 0L490 1545H1300V-847Z',Q(105,0,497,-43,linen,'#a6a39c',milk))
          seq(8,i=>L([0,0,1390,380+i*76],'#FFFDF5',i%3?16:37))
          L([0,0,1340,1130],ink,4)
        })
      }
      // A landing viewed far below the stairs. The diagonal seam and the
      // return rail descend at a different speed from the steps underfoot.
      const last=11
      G(270,step(last),0,depth(last)/280,()=>{
        P('M-159 1L-122 -367H122L159 1Z',Q(0,-95,0,9,'#a5a39a',milk),ink,1.2)
        seq(7,j=>L([-154+j*49,-2,-120+j*38,-345],ash,.82))
        seq(5,j=>L([-154+3*j,-2-j*31,154-3*j,-2-j*31],ash,.82))
        P('M-85 -106H110L121 -24H-98Z','#78766e',ink,2)
        seq(22,i=>L([-82+8*i,-99,-91+i*9,-29],'#B2B0A8',2))
        P('M-154 -93L63 -23H123L-144 -124Z','#fffffc55')
        L([-115,-241,121,-241,130,-164],ink,7)
      })
      for(let i=last-1;i>=-4;i--){
        const v=step(i),u=step(i+1),h=v-u,w=depth(i)*.56
        if(h<=2||u>1440)continue
        const rect='M'+x(-1,i)+' '+v+'L'+x(-1,i+1)+' '+u+'H'+x(1,i+1)+'L'+x(1,i)+' '+v+'Z'
        P(rect,Q(0,u,0,v,'#a7a49c','#e7e5df','#ffffff'),ink,1.4)
        const d=h*.22
        R(270-w,v-d,2*w,d,Q(0,v-d,0,v,'#a19f96','#6f6d69'),1,ink,1.1)
        seq(2,j=>L([270-w+7,v-d-j*3,270+w-7,v-d-j*3],j?ink:white,j?.83:1.55))
        seq(31,j=>{
          const k=rand(j+i*31)
          E(270+(k-.5)*w*1.79,u+h*(.12+.55*rand(j+i)),.6+rand(j)*1.7,.76,'#27242040')
        })
        clip(rect,()=>{
          P('M'+(270-w*.84)+' '+v+'l'+w*.38+' '+(-h)+'h'+w*.27+'l'+(-w*.38)+' '+h+'Z','#24232021')
          seq(16,j=>L([270-w+3*j,v,270-w+h*.72+3*j,u],'#38332f59',.9))
        })
      }
      for(const s of [-1,1]){
        // Cast-iron balusters and the polished rail
        const top=i=>[270+s*depth(i)*.483,-184+depth(i)*.62]
        for(let i=last;i>=-4;i--){
          if(step(i)>2150)continue
          const a=top(i),b=[x(s,i),step(i)],w=depth(i)*.014
          L([...a,...b],ink,w+2);L([...a,...b],milk,w)
          E(...b,w*1.4,w*.66,ash,0,ink,1)
        }
        G(270,-184,-s*.662,1,()=>{
          c.beginPath();c.rect(-144,depth(last)*.778,288,1975);c.clip()
          P('M0 0L47 1820L-49 1820Z',charcoal,ink,4)
          P('M0 0L37 1820L-13 1820Z',linen)
          L([0,0,15,1683],white,4)
        })
      }
    })
    const stepR=e(.04,.77),stepL=e(.82,1.59),kick=e(1.77,2.4),roll=e(2.24,3.22)
    const footR=[386+104*slip+191*roll,896-402*stepR+238*stepL+156*slip,.12+.17*stepR-.13*stepL+.2*slip,1.1-.18*stepR+.22*stepL,-.11]
    const footL=[156-36*stepL+125*kick-40*roll,582+255*stepR-293*stepL-247*kick+282*roll,-.09-.12*stepL+.61*kick-.63*roll,.98+.21*stepR-.22*stepL+.32*kick-.12*roll,.1-.22*kick+.14*roll]
    shoe(false,...footR);shoe(true,...footL)
    seq(7,i=>{
      const u=clamp((t-1.83-i*.084)/1.29)
      if(!u)return
      sheet(232+(i%2?1:-1)*(258+326*rand(i))*u,1094-(1250+328*rand(i+8))*Math.sin(u*1.9),i+u*5,1.2-u*.77,4*u+i)
    })
    G(120,474,-1.7,1,()=>seq(5,i=>G(0,0,i*.22-.31,1,()=>L([0,-102,0,-133-rand(51+i)*29],ink,3))),e(1.75,1.84)*(1-e(1.85,2.12)))
  }
  if(cut){
    // Waiting room. First the eye draws back, then settles on the injured ankle.
    const nod=.018*wave(.35),cross=e(4.24,6.39),pulse=e(6.39,6.98)
    G(270,432,-.07+.12*reveal-.09*quiet+nod,1.08-.15*reveal+.31*quiet,()=>{
      c.translate(-270,-428)
      R(-160,-320,910,1700,Q(-15,0,490,293,'#c7c5be','#edede8','#d7d6cf'))
      const floor=31*reveal-56*quiet
      G(0,floor,0,1,()=>{
        seq(13,i=>L([264+(i-6)*105,-220,314+(i-6)*284,1175],'#a2a19a',1.4))
        seq(10,i=>L([-146,51+i*50+i*i*10,786,15+i*49+i*i*10],ash,1.4))
        P('M-100 755L580 246V498L-124 976Z M-95 634L588 168V204L-95 684Z','#fffefbad')
        P('M-199 17H779L651 278L-111 397Z','#47433933')
        // Bent steel frames of the waiting bench
        for(const x of [-39,213,465]){
          G(x,58,-.06,1,()=>{
            E(34,220,112,17,'#1714122f',-.08)
            for(const z of [-1,1]){
              const d='M'+(76*z)+' 60L'+(97*z)+' 191Q'+(96*z)+' 211 '+(73*z)+' 213'
              train(d,'#d7d6ce',15)
              R(z*77-13,205,29,18,ink,6)
            }
            R(-108,76,216,51,ash,19,ink,3)
            P('M-82 -51Q-112 14 -108 92Q-45 128 110 88Q119 26 86 -62Z',linen,ink,3)
            pen('M-97 77Q2 104 102 73',1.45)
            const d='M-119 -193H96L108 -10Q88 41 -96 23Z'
            P(d,Q(-75,-96,63,18,milk,linen,'#cdcbc4'),ink,3)
            seq(15,j=>C(-83+j%5*35,-46+Math.floor(j/5)*17,3.8,ash))
            if(x===213)G(4,-64,0,1,()=>{
              P('M-9 -29H9V-9H29V9H9V29H-9V9H-29V-9H-9Z',gold,ink,2)
            })
          })
        }
        // A passing instrument cart occludes a moving band of daylight.
        G(-535+1610*cross,282+31*wave(.21),-.074,1,()=>{
          P('M-173 -56L118 -53L681 344L395 391Z','#39362721')
          E(54,48,212,59,'#30292235')
          for(const j of [-1,1])G(j*118,66,0,1,()=>{
            E(5,18,37,8,'#392c284d')
            C(0,0,21,ink);C(0,0,14,milk)
            G(0,0,cross*74,1,()=>{
              L([-14,0,14,0],ink,3);L([0,-14,0,14],ink,3)
            })
            R(-6,-76,12,76,ash,4,ink,2)
            C(0,0,4,milk,ink,1.5)
          })
          R(-157,-121,323,152,'#bfbbb4',18,ink,3)
          R(-157,-139,323,150,milk,18,ink,3)
          R(-147,-130,303,133,linen,12,ink,2)
          seq(3,i=>G(10+55*i,-55-i*6,.21,1,()=>{
            E(9,8,25,26,'#24232529')
            C(0,0,24,milk,ink,2)
            C(0,0,19,i===1?gold:ash,ink,1.4)
            L([-11,-6,9,-6],white,2)
          }))
          G(-75,-59,.035*wave(1.7),1,()=>{
            R(-51,-56,102,108,white,8,ink,2)
            seq(6,i=>L([-39,-37+13*i,35,-37+13*i],ash,1))
            R(-21,-55,42,12,ash,3,ink,2)
          })
          train('M-139 -115V-16',ash,12)
        })
      })
      // A crutch leans against the end seat
      G(476+58*quiet,610,.14-.032*reveal,1,()=>{
        E(5,13,44,12,'#00000023')
        R(-12,-374,24,374,Q(-11,0,13,0,ash,white,'#8c8a83'),6,ink,2)
        R(-16,-602,32,390,Q(-17,0,14,0,ash,white,'#8b8983'),6,ink,2)
        seq(7,i=>C(2,-65-i*20,3.5,ink))
        R(-21,-226,42,26,charcoal,5,ink,2)
        R(-20,-24,40,44,charcoal,7,ink,2)
        R(-23,-380,128,39,charcoal,14,ink,3)
        R(-20,-379,14,39,gold,5)
        L([-16,11,14,11],ash,2)
      })
      shoe(false,447-46*reveal,903-136*reveal+8*wave(1.71),.22+.04*wave(1.71),1.05,-.13)
      shoe(true,211-56*reveal+36*quiet,576+55*reveal-18*quiet,-.18-.05*reveal+.065*pulse,1.16,.025)

    })
  }
  // An airborne page fills the frame and becomes the cut.
  if(t>2.91&&t<3.82){
    const u=e(2.84,3.70)
    sheet(1387-2250*u,140+704*u,-1.23+2*u,1.36+3.55*Math.sin(Math.PI*u),0)
  }
  R(-10,-10,560,980,S(222,430,726,'#00000000','#29272500','#19161143'))
}
