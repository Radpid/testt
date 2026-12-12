export default {
  name:'Le palier qui manque',
  art:'Architecture impossible à la mine',
  pitch:'Trois bulletins se déploient au-dessus de la marche qui sépare l’élève infirmière de la porte de l’examen.',
  colors:['#1C1A1C','#F8CE4E','#BDBDB6','#F7F7F1'],
  cues:[.3,.83,1.31,1.81,2.14,2.59,2.91,3.54,4.14],
  draw(c,t,{R,P,L,C,E,G,Q,T,e,wave,seq,rand,pop,actor}){
    const b='#1C1A1C',y='#F8CE4E',f='#F7F7F1',g='#BDBDB6',w='#FFFFFF',
      climb=e(.03,1.83)-e(4.23,5), shut=e(1.34,1.83)-e(4.43,4.95),
      zoom=e(1.86,3.26)-e(4.12,4.95),stumble=Math.sin(Math.PI*e(1.8,2.44)),
      gait=Math.sin(6*Math.PI*climb)
    R(0,0,540,960,f)
    const stair=(length,off=0)=>{
      seq(length,i=>G(72*i, -51*i+off*(1+i*i*.17),0,1,()=>{
        P('M0 0L45 -30L118 -31L74 0Z',w,b,3)
        P('M0 0H74V86H0Z',f,b,3)
        P('M74 0L118 -31V56L74 86Z',g,b,3)
        seq(7,j=>L([77,9+j*10,112,-15+j*10],b,1.2))
        L([5,7,67,7],b,1.3)
      }))
    }
    G(28-25*climb, -64+65*climb,.03*stumble,1+.07*zoom,()=>{
      G(270,71,.07*wave(.2)+.18*zoom,1,()=>{
        G(190,-158,Math.PI,[.83,.83],()=>stair(9),.48)
        G(-198,350,-1.57,[1,-1],()=>stair(7),.38)
      })
      G(305,127-14*zoom,-.021*wave(.4),1,()=>{
        P('M-25 454V10L195 -27L212 -9V459Z',f,b,5)
        seq(34,i=>L([-23,24+i*12,-6,5+i*12],b,1.6))
        P('M-3 450V21L193 -7V453Z',w,b,4)
        seq(12,i=>G(110,228,i*Math.PI/6,1,()=>P('M-4 0L-18 83L25 84Z',y)))
        G(192,2,0,[.18+.82*shut,1],()=>{
          c.transform(1,.7*(shut-1),0,1,0,0)
          P('M0 -7L-193 18L-192 445H0Z',f,b,4)
          P('M-15 28L-175 48L-174 183L-16 171Z',w,b,3)
          seq(8,i=>L([-49+i*4,51,-85+i*4,101],g,2))
          C(-164,256,11,b);R(-168,247,69,13,y,6,b,3)
          C(-163,286,6,b)
          seq(8,i=>L([-170+i*9,422,-149+i*9,387],g,1))
        })
        R(-15,81,210,63,y,3,b,3)
        T('PRÜFUNG',90,127,42,b,'Kalam')
        if(stumble>.02)G(-17,263,0,stumble,()=>seq(5,i=>G(0,0,i*.37-.74,1,()=>{
          L([-53,0,-13,0],b,3.5)
        })))
      })
      G(272,566-14*zoom,0,1,()=>{
        P('M0 0L66 -34H335V340H0Z',w,b,4)
        P('M0 0H350V344H0Z',f,b,4)
        L([0,24,290,24],b,2)
        seq(22,i=>L([15+i*11,324,78+i*11,239],g,2))
      })
      G(230,645+501*shut,.91*shut,.85,()=>stair(2))
      G(-124,932,0,.98,()=>stair(6))
      G(460,983,-1.04-.23*zoom,[-.72,.72],()=>stair(6))
      const mode=climb<.99?'walk':stumble>.2?'shock':'sad'
      const x=70+80*climb-22*stumble-18*zoom,
       py=351-92*climb+11*gait,
       k=1.36
      G(x,py+k*363,0,1,()=>{
        P('M-104 0L-69 -20L131 -20L102 0Z',w,b,3)
        R(-104,0,207,18,f,3,b,3)
        seq(19,i=>L([-102+i*10,13,-95+i*10,4],g,1))
        E(0,-3,79,6,'#1C1A1C27')
      })
      const pose={legL:[-5-3*gait,-4],legR:[6+3*gait,-4],expr:zoom>.3?'worried':stumble>.1?'shock':'focused',headTilt:-9*climb+25*zoom,look2:[.73,zoom-.2],view:'side',
        armL:[-14-6*gait,8+4*gait],armR:[17+14*climb,43+12*climb+4*wave(.8)],gestureR:'paper'}
      const a=actor(0,x,py,k,1,mode,pose)
      seq(3,i=>{
        const tf=pop(1.84+i*.16,2.75+i*.17)-e(3.96+i*.09,4.85),
          u=(i-1)*tf, dx=(i-1)*94,ang=-.14+(i-1)*.07+u*.36
        G(a.handR[0]+40+(dx-118)*tf,a.handR[1]-11+171*tf+.22*dx*tf,ang,.47+.73*tf,()=>{
          R(-91,-132,186,273,g,3,b,2)
          R(-96,-138,185,273,w,3,b,3)
          L([-76,-105,43,-105],b,7)
          seq(8,j=>L([-75,-78+j*23,48+23*rand(i*19+j),-78+j*23],g,1.6))
          seq(4,j=>L([22+j*15,-78,22+j*15,83],g,1.4))
          if(i===2){
            const grade=e(2.94,3.35)-e(4,4.51)
            G(-67,-1,-.38,1.39,()=>{
              P('M-84 -62L69 -52L80 49L-89 55Z',y)
              T('Ø Theorie',-1,-11,29,b,'Kalam')
              T('5,0',0,45,62,b,'Kalam')
              E(1,21,55,33,null,.04,b,2)
            },grade)
          }
        })
      })
      if(t<1.85||t>4.8)actor(0,x,py,k,1,mode,{...pose,only:'handR'})
    })
  }
}
