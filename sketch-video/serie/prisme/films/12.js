export default {
  name:'Deux crans en arrière',art:'Gravure de mécanique de bureau',
  pitch:'Une touche s’enfonce, le grand calendrier bascule du 14 au 12 et la carte professionnelle se décroche.',
  colors:['#292929','#FCFBF8','#F8CE4E','#DBDBDB'],cues:[.38,.93,1.52,1.95,2.24,2.74,3.33,4.14],
  draw(c,t,A){
    const {R,C,E,P,L,G,T,Q,S,e,m,clamp,rand,seq,pop,wave}=A
    const navy='#292929',acid='#FCFBF8',pink='#F8CE4E',plum='#858585',lilac='#E5E5E5',milk='#FFFFFF'
    const ready=e(.18,.93),press=pop(1.05,1.56)-e(1.72,2.06),snap=pop(2.56,3.15),drop=e(3.41,4.13),shock=wave(5)*Math.max(0,1-Math.abs(t-2.37)*2)
    R(0,0,540,960,acid)
    G(262,468,-.07*(1-ready)+.04*snap,1.055+.045*ready-.055*snap,()=>{
      c.translate(-270,-466+shock*8)
      for(let j=0;j<20;j++){
        G(55+310*snap,575,-j*.314,1,()=>{
          seq(5,i=>L([i*9,188+rand(i+j)*220,i*8,866],'#959595',1.3))
        })
      }
      G(270,235-31*snap,0,1,()=>{
        R(-254,-301,508,528,acid,40,navy,6)
        R(-224,-246,448,435,null,20,plum,4)
        L([-264,190,-224,230,224,230,265,190],navy,4)
        for(const x of [-108,108]){
          G(x,-19,0,1,()=>{
            R(-103,-158,206,316,'#C7C7C7',19)
            function tile(n,top,r=1,reflect=false){
              if(r<.005)return
              G(0,0,0,[1,r],()=>{
                c.beginPath();c.rect(-110,top?-160:0,220,160);c.clip()
                R(-99,-153,198,306,x<0||n===4?acid:pink,16)
                G(0,0,0,[.84,1],()=>T(n,0,103,309,navy,'Kalam',700))
                R(-102,-153,204,306,top?'#ffffff17':'#29292921',16)
                if(reflect)R(-100,-154,200,308,'rgba(32,32,32,'+(.82-.82*r)+')',16)
              })
            }
            if(x<0){tile(1,true);tile(1,false)}
            else{
              const z=e(1.5,2.35)*Math.PI
              tile(2,true);tile(4,false)
              if(Math.cos(z)>0)tile(4,true,Math.cos(z),true)
              else tile(2,false,-Math.cos(z),true)
            }
            L([-102,0,102,0],navy,6)
            for(const a of [-99,99])R(a-6,-23,12,46,plum,5,navy,3)
          })
        }
        G(0,170,0,1,()=>{R(-219,-26,438,53,navy,4);T('D E Z E M B E R',0,13,39,lilac,'monospace')})
        seq(6,i=>C((i<3?-1:1)*241,-114+93*(i%3),6,i%3<=t%3?pink:plum))
      })
      // A single immense key
      G(105,950,0,1,()=>{
        R(-149,-14,277,187,acid,17,navy,6)
        G(0,46*press,0,1,()=>{
          R(-83,-165,166,157,plum,12,navy,8)
          R(-105,-206,206,114,pink,16,navy,8)
          R(-105,-206,206,70,'#FCFBF8',16,navy,8)
          P('M48 -192V-168H-18V-157L-49 -176L-18 -192V-183H33V-192Z',navy)
        })
      })
      A.actor(0,381+20*snap-20*press,625-8*ready+12*press,1.86,-1,t<2.4?'point':'shock',{
        p:e(.2,2.4),look2:[.85, .99-1.6*snap],headTilt:4*press-4*snap,
        armR:[65-15*press-48*snap,53+4*press+51*snap], gestureR:t<2.45?'point':'loose'
      })
      G(376,824+325*drop,.11+drop*2.7+.17*wave(1)*snap,1,()=>{
        R(-77,-8,154,100,milk,7,navy,5);R(-11,-17,22,22,navy,4)
        C(-38,32,14,plum);E(-38,62,23,14,plum)
        L([1,35,53,35],pink,8);L([1,53,41,53],navy,6)
      })
    })
  }
}
