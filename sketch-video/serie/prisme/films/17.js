export default {
  name:'Hors registre',
  art:'Diptyque de badges au crayon',
  pitch:'Au passage du masque, le chef de service cède sa place à un autre chirurgien et son badge se retourne.',
  colors:['#1C1A1C','#F8CE4E','#AAAAA3','#F7F7F1'],
  cues:[.3,.96,1.56,2,2.52,3.12,3.83,4.52],
  draw(c,t,{R,P,L,C,E,actor,G,Q,T,e,wave,seq,rand,pop}){
    const b='#1C1A1C',a='#F8CE4E',r='#AAAAA3',y='#F7F7F1',
      q=e(1.48,2.72)-e(4.21,5), bre=wave(.6),
      rise=e(.2,1.3)-e(3.74,4.8)
    R(0,0,540,960,y)
    seq(44,i=>seq(24,j=>C(j*24+(i%2)*12,i*24,1,r)))
    G(260+25*bre,112-59*rise,.08*bre,1+.18*q,()=>{
      P('M-153 -257L-127 -96H128L150 -233H59L45 -142H-55L-53 -271Z',y,b,4)
      E(0,9,220,141,y,0,b,5)
      E(-4,34,217,129,y,.01,b,4)
      E(-6,35,201,117,null,.02,b,2)
      G(0,33,t*Math.PI*.4,[1,.86],()=>{
        C(0,0,57,a,b,4)
        C(-2,3,44,y,b,3)
        seq(13,i=>L([-23+i*3,-17,-4+i*3,14],b,1))
      })
      G(0,36,0,[1,.56],()=>{
        seq(10,i=>G(0,0,i*Math.PI/5+q*.5,1,()=>{
          C(0,-141,42,y,b,4);C(-2,-142,34,i%2===0?a:y,b,2)
          P('M-22 -140Q-22 -163 0 -163',null,b,2)
        }))
      })
    })
    G(270,120,0,1,()=>seq(11,i=>G(0,0,(i-5)*.083,1,()=>{
      P('M-4 129L-26 999H20L4 129Z',a)
    })),.08+.16*rise)
    G(277-16*bre,613-50*rise,-.06*bre,1,()=>{
      const sn=Math.sin(q*Math.PI), swap=e(.15,.85,q)
      for(const who of [0,1])if(Math.abs(who-swap)<.9)actor(who?2:1,12*bre+590*(who-swap),-264+24*rise,2.4,who?-1:1,who?'listen':'nod',{view:'front',expr:who?'focused':'calm',p:rise,look2:[.78*bre,.4],headTilt:3*bre,armR:[22+5*sn,-65+32*sn],armL:[-22-5*sn,65-32*sn],gestureR:'loose'})
      G(0,0,0,1,()=>{
      P('M-120 -88L-36 35H18L127 -90H94L-10 -1L-84 -88Z',y,b,4)
      seq(11,i=>L([-115+i*7,-84+i*10,-85+i*6,-75+i*9],b,1.1))
      },1-sn**5)
      G(-13,10,.12*wave(.6)-.16,[Math.cos(q*Math.PI),1],()=>{
        R(-197,0,394,239,'#E6E6E1',21,b,5)
        R(-182,12,365,210,y,15,b,2)
        R(-53,-23,106,46,'#DDDDD8',11,b,4)
        seq(11,i=>L([-43+i*7,-18,-27+i*7,16],b,1.3))
        G(0,0,0,[q>.5?-1:1,1],()=>{
          if(q<.5)P('M-50 54L-20 72L0 38L22 73L53 53L38 102H-35Z',a,b,4)
          else P('M-48 54H-16V26H14V54H47V85H14V114H-16V85H-48Z',a,b,4)
          const txt=q<.5?'CHEFARZT':'ARZT'
          P('M-167 150L162 138L165 188L-155 199Z',a)
          T(txt,0,184,60,b,'Kalam',700)
        })
      })
      G(12*bre-8*q,-166+24*rise-80*sn,.055*bre+.19*sn,.79+.69*sn,()=>{
        for(let s of [-1,1])G(0,0,0,[s,1],()=>{
          const cordon=`M124 -28C${160+30*sn} ${-184-31*sn} ${174+42*sn} ${-58+49*sn} 115 56`
          P(cordon,null,b,9)
          P(cordon,null,y,4.5)
        })
        P('M-153 -73Q-4 -99 152 -70L145 68Q22 154 -147 78Z',y,b,5)
        P('M-125 -20Q-19 -47 126 -20L-17 -32ZM-113 15Q-11 0 114 14L-39 22ZM-113 49L20 66L113 42L24 87Z',b)
        P('M-131 -54Q-18 -81 125 -50L124 -40Q-11 -64 -131 -43Z',a)
        seq(19,i=>{
          L([132,-63+i*7,132,-59+i*7],b,2);L([-132,-63+i*7,-132,-59+i*7],b,2)
          L([i*9-83,94-rand(i)*4,i*9-76,84-rand(i)*5],b,1)
        })
      })
    })
  }
}
