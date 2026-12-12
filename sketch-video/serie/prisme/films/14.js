export default {
  name:'Les deux veilles',art:'Double exposition et papier découpé',
  pitch:'La nuit fait ployer le reflet de l’infirmière, puis le soleil reprend sa place sur le planning.',
  colors:['#FCFBF8','#252525','#F8CE4E','#DFDEDD'],cues:[.32,.89,1.39,1.99,2.51,3.33,3.67,4.18],
  draw(c,t,A){
    const {R,C,E,P,L,G,T,Q,S,e,m,clamp,rand,seq,pop,wave}=A
    const paper='#FCFBF8',ink='#252525',gold='#F8CE4E',faint='#DFDEDD'
    const night=e(.12,1.98)-e(2.5,4.27),erase=e(1.34,2.26)-e(3.41,4.16),lift=pop(3.4,4.46),gesture=e(3.67,4.42)
    const curve=132*wave(.4),x=726-978*night
    function star(x,y,r,fill=ink){
      G(x,y,.23,r,()=>P('M0 -1Q.05 -.12 .68 0Q.06 .18 0 1Q-.07 .1 -.65 0Q-.05 -.07 0 -1Z',fill))
    }
    function moon(x,y,r){
      G(x,y,-.47,r/91,()=>{
        P('M37 -85A92 92 0 1 0 91 8Q46 57 9 10Q-29 -44 37 -85Z',gold,ink,4)
        P('M-16 -75Q-75 -48 -76 9',null,paper,5)
        star(47,-28,24);star(96,-61,13)
      })
    }
    function sun(x,y,r){
      G(x,y,t*.24,r/89,()=>{
        seq(30,i=>G(0,0,i*Math.PI/15,1,()=>{
          L([0,105,0,124+(i%2)*37+13*wave(.8,i)],ink,i%2?3:1.75)
        }))
        C(0,0,89,gold,ink,5);E(2,1,80,84,null,.4,paper,3)
      })
    }
    function cloud(x,y,size){
      G(x,y,0,size,()=>{
        P('M-124 0Q-121 -17 -83 -16C-84 -62 -40 -57 -22 -50C-1 -124 76 -72 67 -37Q120 -38 132 0Z',paper,ink,2.8)
        seq(18,i=>L([-107+i*8,-3,-98+i*8,-12],ink,1))
        L([-143,13,51,13],ink,1.6);L([70,13,116,13],ink,1.6)
      })
    }
    G(270,480,.018*wave(.4),1.01+.103*night,()=>{
      c.translate(-270,-480)
      for(const nocturne of [false,true])G(0,0,0,1,()=>{
        if(nocturne){
          const d='M'+x+' -110 C'+(x+curve)+' 290 '+(x-curve)+' 601 '+x+' 1070 H980V-110Z'
          c.clip(new Path2D(d))
        }
        R(-100,-100,740,1220,nocturne?'#EEEEED':paper)
        G(270,459,.07*wave(.2),1,()=>{
          for(const r of [308,315,351,387,451])C(0,0,r,null,ink,r===315?3:1.2)
          seq(120,i=>G(0,0,i*Math.PI/60,1,()=>L([0,-316,0,i%5?-326:-347],ink,i%5?1:3)))
        })
        if(nocturne){
          seq(98,i=>star(605*rand(i)-40,723*rand(6*i+1)-36+wave(.6,i)*18,(5+wave(1,i)*3)*(i%4?1:2),i%3?ink:gold))
          moon(449-138*night,136+32*night,94)
          cloud(585-75*night,266,.71);cloud(-65+91*night,189,.86)
        }else{
          sun(190-183*night+104*lift,171+66*night,81)
          cloud(483-63*wave(.2),220,.94);cloud(24+97*wave(.4),307,.64)
          seq(6,i=>G(80*i+44,46+(i%3)*29,.02,.7+.3*wave(.8,i),()=>P('M-16 -6Q-2 -12 0 0Q7 -16 21 -10',null,ink,3)))
        }
        // Identical uniform, distinct posture on either side of the passing terminator
        G(270,742,-.13*night+.04*(1-lift),1,()=>{
          A.actor(0,-27+22*night-12*lift,-303+33*night-13*lift,2.14,1,nocturne?'sleep':t<1.6?'point':'explain',{
            expr:nocturne?'sleep':lift>.6?'smile':'focused',view:'three-quarter',look2:[.68,.22],
            headTilt:4+16*night,armR:[1+9*gesture,6+141*gesture]
          })
        })
      })
      // Torn edge of the moving sheet
      P('M'+x+' -110 C'+(x+curve)+' 290 '+(x-curve)+' 601 '+x+' 1070',null,gold,15)
      P('M'+x+' -110 C'+(x+curve)+' 290 '+(x-curve)+' 601 '+x+' 1070',null,ink,2)
      G(270,795-18*wave(.4),-.105+.14*night,1,()=>{
        E(0,98,460,43,'#0000001a')
        R(-418,-55,836,190,paper,4,ink,4)
        seq(9,i=>{
          const col=i-4,j=col*89
          G(j,55,0,1,()=>{
            R(-43,-61,86,127,paper,0,ink,2)
            T(['Mo','Di','Mi','Do','Fr','Sa','So'][(i+5)%7],0,-74,24,ink,'Kalam')
            if(i===2||i===5){
              const d=pop(1.23+(i%2)*.34,2.12+(i%2)*.23)
              G(0,-11-62*d+399*d*d,d*3.3,1,()=>moon(0,0,27))
            }else G(0,0,erase*1.6,1-erase,()=>sun(0,-11,19))
            L([-28,44,28,44],ink,1.4)
          })
        })
        seq(25,i=>G(-357+i*30,-47,0,1,()=>{
          C(0,1,4,ink);P('M0 0Q15 -41 19 -3',null,ink,3)
        }))
      })
    })
  }
}
