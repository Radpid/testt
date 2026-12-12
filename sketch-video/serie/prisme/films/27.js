export default {
  name:'Sourire en double',
  art:'Pop art en trame fine',
  pitch:'Le dossier dentaire se dédouble sous les yeux du patient et la première copie renvoie la pièce dans les airs.',
  colors:['#F8CE4E','#232323','#ffffff','#ccccc6'],
  cues:[.38,.88,1.53,1.82,2.38,2.69,3.54,4.52],
  draw(c,t,A){
    const {R,C,E,P,L,T,G,Q,e,rand,seq,pop,wave,m}=A
    const ink='#232323',pink='#F8CE4E',lime='#F8CE4E',cyan='#ebebe6',snow='#ffffff',gold='#F8CE4E'
    const scan=e(.24,1.61),coin=e(.67,2.37),bounce=e(2.37,3.54),sing=pop(2.32,2.8)-e(4.09,4.64),drop=e(4.05,4.76)
    const wham=e(2.26,2.4)-e(2.42,2.88)
    R(0,0,540,960,snow)
    G(272,380,Math.PI*t/60+.16*wham,1,()=>{
      seq(24,i=>G(0,0,i*Math.PI/12,1,()=>P('M-3 -18L-29 -730L49 -730Z','#ecece5')))
    })
    seq(30,i=>seq(17,j=>C(32*j+16*(i%2),32*i,4+2*wave(.6,.32*i),'#b2b2ab')))
    function tooth(x,y,s,a){
      G(x,y,a,s,()=>{
        let d='M-11 -122C-82 -164 -159 -130 -138 -48Q-119 19 -117 58C-105 218 -69 160 -38 95Q-4 18 27 91C52 153 85 202 108 90Q105 28 136 -44C171 -131 99 -169 23 -132Q3 -117 -11 -122Z'
        P(d,cyan,ink,8)
        G(-5,-6,0,.94,()=>P(d,snow))
        P('M-108 -103Q-66 -136 0 -107T85 -114',null,ink,5)
        P('M-77 122Q-69 -20 -86 -44Q-60 -29 -16 -37Q21 -43 73 -48L75 112Q48 -8 3 -8Q-52 -2 -77 122',pink,ink,4)
        seq(12,i=>L([-114+i*2,-54+i*8,-103+i*2,-60+i*8],ink,2))
      })
    }
    G(270-17*wham,477+12*wham,-.085-.12*wham+.07*sing,1+.11*wham,()=>{
      // A slanted glass plate with reflected halftone shine.
      R(-221,-383,451,722,ink,46,ink,9)
      R(-236,-403,451,715,cyan,46,ink,9)
      R(-212,-380,403,652,snow,31,ink,8)
      G(0,0,0,1,()=>{
        c.clip(new Path2D('M-209 -353H189V255H-209Z'))
        seq(6,i=>P('M-256 '+(i*244-580)+'l530 -294v91l-530 294Z','#ecece5'))
        R(-210,-377,403,628*scan,'#F8CE4E35')
      })
      let z=e(1.45,2.26)-e(4.35,5)
      G(0,0,0,1,()=>{
        c.clip(new Path2D('M-206 -373H184V255H-206Z'))
        A.actor(0,-68-4*z,-168-67*z,1.55-.25*z,1,'idle',{p:z,expr:sing>.5?'smile':coin>.6&&bounce<.4?'shock':'focused',look2:[.43,.68*scan-1.36*coin+1.35*bounce-.67*drop],gestureR:'palm',item:null,armR:[23+14*sing,41+29*coin-29*e(4.09,4.76)]})
      })
      G(11,145+125*z,.09,1,()=>{
        R(-144,-139,285,233,snow,0,ink,6)
        tooth(-51,-19,.51,-.1)
        seq(5,i=>R(36,-81+i*30,91-35*rand(i),10,ink))
      },1-z)
      G(-10,-367+616*scan,0,1,()=>{
        R(-211,-78,424,154,Q(0,-78,0,76,'#F8CE4E00',lime,'#F8CE4E00'))
        R(-219,-6,438,12,snow,7,ink,3)
        seq(8,i=>C(i*55-192,-23-19*wave(4,i),4,lime))
      },e(.08,.31)-e(1.5,1.79))
      seq(5,i=>C(15+i*35,290,9,i%2?pink:snow,ink,4))
      R(-181,281,149,17,ink,8)
      // One copy rises to catch the falling coin.
      let lift=pop(1.61,2.46)-e(4.12,4.83)
      G(15+lift*17,826-lift*671+35*wham,.33-.13*lift,1,()=>{
        G(8,21,0,1,()=>R(-185,-206,371,450,ink,2))
        R(-185,-206,371,450,snow,3,ink,10)
        T('1. KOPIE',0,-136,60,ink,'sans-serif',1000)
        R(-157,-117,317,7,ink)
        tooth(-75,-18,.45,.22,true)
        seq(5,i=>R(28,-86+i*29,105-rand(i)*32,10,i%2?pink:ink,3))
        G(12,132,-.13,Math.max(0,sing),()=>{
          let d='M0 -88'
          seq(36,i=>{let u=i*Math.PI/18,r=(i%2?1:.8);d+='L'+168*r*Math.sin(u)+' '+(-105*r*Math.cos(u))})
          P(d+'Z',lime,ink,9)
          T('0 €',-7,37,110,ink,'sans-serif',1000)
        })
      })
      G(118+16*(coin-1)+207*bounce,-599+506*coin-624*bounce,-1.7+1.94*coin+6*bounce,[.41+.59*Math.abs(Math.cos((t-2.37)*6.6)),1],()=>{
        C(14,3,74,ink,ink,9);C(0,0,74,gold,ink,7);C(0,0,61,null,snow,4)
        T('€',0,30,87,ink)
      })
      seq(11,i=>G(85,-56,Math.PI*2*i/11,1,()=>{
        R(-6,88+88*bounce,12,52,lime,3,ink,4)
      },wham))
    })
  }
}
