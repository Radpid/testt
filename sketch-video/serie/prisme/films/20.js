export default {
  name:'La gorge de la nuit',
  art:'Ondes et hachures de graphite',
  pitch:'Un doigt enfonce le bouton d’alarme et les murs se mettent à vibrer au rythme du souffle brisé d’un homme.',
  colors:['#1C1A1C','#F7F7F1','#F8CE4E','#BDBDB6'],
  cues:[.71,1.08,1.52,2.38,2.79,3.54,4.14],
  draw(c,t,{R,P,L,C,E,actor,G,Q,S,T,e,wave,seq,rand,pop}){
    const dark='#1C1A1C',v='#F7F7F1', signal='#F8CE4E', ash='#F7F7F1',
      press=e(.43,.75)-e(1.13,1.85),pulse=e(.73,.88)-e(3.35,4.55),
      quake=pulse*(.35+.65*Math.pow(wave(.77,.85),2)),deep=e(.9,3.18)-e(3.45,5),
      tremor=wave(9)*quake, breath=wave(.6)
    R(0,0,540,960,ash)
    G(0,-deep*71,-.046*deep,1+.11*deep,()=>{
      P('M-25 -50H580V633L283 486L104 593Z','#FFFFFF')
      P('M284 -14L253 493L624 697L627 -9Z',v)
      seq(29,i=>{
        const x=21*i,y=507+Math.abs(x-255)*.45
        L([x,-21,x-98+quake*39*wave(1.6,i*.54),y],'#C4C4BE',1+2*rand(i))
      })
      G(357,81,-.19+.037*tremor,1,()=>{
        P('M0 0L216 -41L169 340L-20 290Z',dark)
        P('M10 15L189 -17L157 312L-3 285Z',Q(25,2,130,320,ash,v,'#BDBDB6'))
        L([96,4,73,308],dark,6);L([-3,106,181,98],dark,6)
        seq(30,i=>{
          const x=32+125*rand(i), y=((t*.8+rand(i+61))%1)*265
          L([x,y,x-13,y+37],'#93938E',1.7)
        })
      })
      G(160,115,-.01+.02*breath,[1,.89],()=>{
        C(0,0,89,dark);C(0,0,76,ash);C(2,2,68,null,dark,1.8)
        seq(12,i=>G(0,0,i*Math.PI/6,1,()=>P('M-3 -72L0 -56L5 -70Z',dark)))
        P('M-7 4L10 -43L6 -7L57 34L0 8Z',dark)
        C(0,0,7,signal)
      })
      P('M0 812L546 489L600 955L-110 1116Z','#E6E6E1')
      seq(16,i=>L([535,521+32*i,89,802+32*i],dark,7))
      seq(4,i=>{
        const a=(t*1.6+i*.25)%1
        G(388,694,0,[1,.83],()=>C(0,0,60+533*a,null,signal,9*(1-a)),pulse*(1-a))
      })
    })
    actor(0,155+14*press,395+30*deep+3*tremor,2.05,1,'sigh',{expr:pulse>.5?'pain':'worried',headTilt:9+8*deep+3*breath,look2:[.72,.69],p:deep,armR:[4,13]})
    G(0,0,0,1,()=>{
      seq(3,j=>{
        const pts=[]
        seq(75,i=>{
          const d=i*4.5,u=wave(1.4,-d*.044+j*.48)
          pts.push(216+d,458+30*deep+9*j+d*.095+quake*(u*68+32*wave(4,d*.24)+rand(i)*18)*Math.sin(i*.041))
        })
        L(pts,[signal,dark,'#AAAAA4'][j],j===2?3:j===0?10:4)
      })
    },pulse)
    P('M-56 1048L314 648L601 711V1040Z',v,dark,7)
    G(360,775,.19,1,()=>{
      P('M-165 -52L80 -108L175 21L176 71L-65 147L-166 14Z',dark)
      P('M-165 -52L80 -108L175 21L-92 94Z',ash)
      E(0,5,111,69,dark,-.2)
      G(0,-28+23*press,-.2,[1,.62],()=>{
        C(0,14,92,'#232321');C(0,0,92,signal)
        C(0,0,76,null,dark,4)
        L([-36,0,36,0],dark,16);L([0,-36,0,36],dark,16)
      })
      R(-120,-183,311,316,S(0,-12,158,'#F8CE4E22','#F8CE4E00'))
    })
    G(309+22*press,658+87*press-16*deep+3*breath,.16*press,1,()=>{
      P('M-464 34L-214 -32Q-180 -79 -149 -76L-86 -69Q-67 -68 -53 -58L7 -18Q22 -7 8 4Q1 12 -14 7L-85 -19L-98 5L-56 24Q-43 50 -59 92Q-80 126 -99 103Q-115 148 -140 146L-195 135L-258 97L-491 197Z',ash,dark,5)
      P('M-258 75L-164 63L-107 21L-66 37L-131 117L-198 118L-263 93ZM-146 -26L-80 -49L-5 -3L-83 -28Z',v)
      P('M-422 14L-219 -27L-255 106L-225 161L-420 248Z','#BDBDB6',dark,4)
      seq(13,i=>L([-258+i*2,-6+i*7,-290+i*2,36+i*7],dark,1.6))
      L([-66,-53,-22,-25,-14,-13],dark,2)
      seq(20,i=>L([-222+i*5,10+i*2,-254+i*5,52+i*2],'#93938E',2))
      L([-150,100,-129,60,-86,39],dark,7);L([-116,104,-96,77,-66,72],dark,7)
    })
  }
}
