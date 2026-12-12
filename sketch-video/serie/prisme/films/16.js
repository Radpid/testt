export default {
  name:'Le revers du titre',art:'Gravure de scène vénitienne',
  pitch:'La carte professionnelle tourne sur son fil, la fausse autorisation apparaît et le décor devient tribunal.',
  colors:['#FCFBF8','#252525','#F8CE4E','#DBDAD7'],cues:[.18,.74,1.3,1.64,2.25,2.7,3.54,4.11,4.68],
  draw(c,t,A){
    const {R,C,E,P,L,G,T,Q,S,e,m,clamp,rand,seq,pop,wave}=A
    const paper='#FCFBF8',ink='#252525',gold='#F8CE4E',faint='#DBDAD7'
    R(0,0,540,960,paper)
    const pull=e(.13,1.28),flip=e(1.02,1.96),mark=pop(2.07,2.55),fall=e(2.87,3.83),judgement=pop(3.62,4.46)
    // An etched proscenium, at first a hospital colonnade
    G(270,419,.023*wave(.4),1.01+.23*pull-.17*fall,()=>{
      seq(9,i=>G(0,29,.17*i-.68,1,()=>{
        P('M-16 -385L-7 -245H7L16 -385Z',faint,ink,1)
      }))
      for(const s of [-1,1])G(0,0,0,[s,1],()=>{
        P('M0 -325Q154 -325 195 -156V612H420V-511H0Z',paper,ink,3)
        seq(6,i=>G(0,0,0,1+.019*i,()=>{
          P('M0 -325Q154 -325 195 -156V612',null,ink,i%3?1:3)
        }))
        G(190,-184,0,1,()=>{
          R(-15,31,96,755,paper,3,ink,4)
          seq(7,i=>R(i*12-7,37,8,701,faint,4,ink,1))
          R(-27,5,118,36,gold,5,ink,3);R(-30,7,124,12,paper,4,ink,3)
          seq(2,i=>C(1+i*64,27,15,paper,ink,3))
        })
        G(102,-328,0,1,()=>{
          seq(4,i=>G(0,0,.4*i-.7,1,()=>P('M0 0Q-25 -53 0 -81Q19 -59 0 0',i%3?paper:gold,ink,2)))
          C(0,0,12,ink)
        })
      })
      // Scales of justice unfold from the lintel
      G(0,-242,0,1,()=>{
        C(0,0,77,paper,ink,4);C(0,0,68,null,ink,2)
        G(0,0,Math.PI*fall,1-fall,()=>{
          P('M-16 -46H16V-16H46V16H16V46H-16V16H-46V-16H-16Z',gold,ink,3)
        })
        G(0,0,0,fall,()=>{
          L([0,44,0,-41],ink,5);L([-27,44,27,44],ink,5)
          G(0,-22,.17*wave(1.2)*(1-judgement),1,()=>{
            L([-44,0,44,0],ink,4)
            for(const x of [-36,36]){
              L([x-15,37,x,0,x+15,37],ink,2)
              G(x,37,0,1,()=>P('M-19 0H19Q0 33 -19 0Z',gold,ink,3))
            }
          })
        })
      })
      seq(76,i=>C(rand(i)*630-315,(i*133+55*t)%990-475,1+rand(3*i)*2,i%5?faint:gold))
    })
    // The appointment and its reverse travel down the same line
    if(fall>.03){
      A.actor(1,270,656-264*fall,2.03,-1,judgement>.43?'speak':'read',{view:'front',item:null,expr:'focused',armR:[14,94]})
      G(270,789-106*fall,0,1,()=>{
        R(-316,-79,632,420,paper,11,ink,6)
        R(-319,-75,638,32,faint,4,ink,3)
        seq(26,i=>L([-312+i*25,-39,-312+i*25,400],ink,1))
        G(0,65,0,judgement,()=>{
          R(-156,-82,312,166,gold,8,ink,5)
          R(-147,-73,294,148,null,4,ink,2)
          T('15',-69,39,106,ink,'Kalam')
          T('Jahre',49,24,52,ink,'Kalam')
        })
      })
    }
    const a=flip*Math.PI,h=260+133*pull+1120*fall,scale=1.03+.16*pull
    G(270+32*wave(.6)*(1-pull)+228*fall,h,.088*wave(.8)*(1-.9*pull)+.34*fall,scale,()=>{
      for(const x of [-77,77]){
        const end=x*Math.cos(a)
        L([x*2.7,-1421,end,-92],ink,8)
        L([x*2.7,-1421,end,-92],gold,4)
      }
      G(0,0,0,[.01+.99*Math.abs(Math.cos(a)),1],()=>{
        R(-193,-103,398,600,faint,26,ink,5)
        R(-198,-111,396,598,paper,22,ink,5)
        R(-180,-93,360,560,null,14,ink,2)
        R(-61,-80,122,21,faint,9,ink,4)
        if(flip<.5){
          R(-159,-36,318,344,faint,7,ink,3)
          G(0,0,0,1,()=>{
            c.beginPath();c.rect(-158,-34,316,341);c.clip()
            seq(45,i=>L([-178,-72+i*9,188,11+i*9],paper,3))
            A.actor(0,0,127,1.75,1,'turn',{view:'front',outfit:'coat',expr:'focused'})
          })
          T('Anästhesie',0,386,56,ink,'Kalam')
          seq(49,i=>R(-136+i*5.6,410,rand(i)*4+1,32,ink))
        }else{
          T('Approbation',0,-2,49,ink,'Kalam')
          L([-141,12,141,12],ink,3)
          seq(11,i=>G(0,39+22*i,0,1,()=>{
            seq(4,j=>L([-143+j*72,0,-143+j*72+36+28*rand(i*4+j),0],ink,2.9))
          }))
          C(0,344,61,paper,ink,3)
          C(0,344,53,faint,ink,2)
          seq(11,i=>G(0,344,.57*i,1,()=>L([0,-31,0,-47],ink,3)))
          P('M-150 361Q-81 298 -134 383Q-122 360 -64 360M66 364Q114 321 79 370Q126 344 151 358',null,ink,2)
          G(0,170,-.29,mark,()=>{
            R(-189,-71,378,142,gold,6,ink,6)
            R(-176,-59,352,118,null,4,ink,3)
            T('FALSCH',0,37,96,ink,'Kalam')
          })
        }
      })
    })
  }
}
