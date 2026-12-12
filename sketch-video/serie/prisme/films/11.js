export default {
  name:'Le pli migrateur',art:'Encre et perspective en mouvement',
  pitch:'Un courrier ailé descend les rayonnages et s’enfouit sous seize mois de dossiers.',
  colors:['#303030','#CCCCCC','#F8CE4E','#FCFBF8'],cues:[.32,.81,1.31,1.82,2.25,2.76,3.2,3.78,4.14],
  draw(c,t,A){
    const {R,C,E,P,L,G,T,Q,S,e,m,clamp,rand,seq,pop,wave}=A
    const coal='#303030',ivory='#FCFBF8',amber='#F8CE4E',ochre='#303030'
    const travel=e(.08,2.89),close=e(1.86,2.78),rise=pop(2.81,3.96),flap=wave(2.2),land=pop(2.29,2.91)
    R(0,0,540,960,ivory)
    G(270,460,-.16*(1-travel),1.18-.17*travel+.07*e(3.35,5),()=>{
      c.translate(-270,-460-54*close)
      // Moving shaft of filing drawers
      G(47*wave(.2),-117-1480*travel,0,1,()=>{
        seq(19,j=>seq(5,i=>{
          const k=i+j*5,x=-350+253*i+(j%2)*52,y=151*j
          if(y<1480*travel-220||y>1480*travel+1300)return
          G(x,y,0,1,()=>{
            R(1,2,248,147,ivory,5,coal,3)
            R(10,11,228,129,rand(k)>.55?'#EAE9E6':'#FFFFFF',3,'#9b9b9b',2)
            seq(15,z=>L([18+z*6,110+rand(z)*8,10+z*6,130],'#929292',1))
            R(81,35,86,46,'#DDDDDD',4,coal,2)
            R(88,42,72,32,ivory,2)
            T(String(692+k),124,67,22,coal,'Kalam')
            E(124,111,41,20,'#0000001a')
            P('M85 114Q86 75 163 95L166 107Z',ivory,coal,3)
          })
        }))
      })
      R(-160,-200,900,1440,'#FFFFFE45')
      P('M87 -180L218 -180L603 1088H-242Z','#FFFFFF5c')
      seq(65,i=>C(650*rand(i)-41+14*wave(.6,i),((rand(i*6)*2130+2170-1450*travel+t*20)%2130)-65,rand(i+9)*2.8,'#11111130'))
      G(0,380*(1-travel),0,1,()=>{
        const lift=e(3.41,4.24),arm=34+25*lift,bend=78+17*lift
        const person=A.actor(0,365-4*rise,818-477*rise,2.01,-1,t>3.64?'shock':'listen',{
          look2:[.9,.85],headTilt:12*rise,armR:[arm,bend],armL:[-8,-2],gestureR:'palm'
        })
        const wrist=person.wristR,elbow=person.elbowR
        G(...wrist,Math.atan2(elbow[1]-wrist[1],elbow[0]-wrist[0]),[-2.01,2.01],()=>{
          seq(4,i=>G(-21+6*i,0,i%2?.13:-.13,1,()=>{
            R(-6,-11,11,22,ivory,2,coal,1.3)
            seq(3,j=>L([-5+j*3,-1,-2+j*3,-6],'#9A9A9A',.6))
          }))
        })
      })
      G(0,955*(1-travel),0,1,()=>{
        R(-100,619,760,770,'#FCFBF8')
        L([-100,619,654,619],coal,4)
        L([-100,628,654,628],'#979797',1.8)
        seq(30,i=>L([438+i*6,634,426+i*6,647],'#A1A1A1',1.4))
        seq(65,i=>L([-90,688+i*11,651,687+i*11],'#00000018',2+rand(i)*3))
        E(250,811,274,50,'#11111144')
        R(21,621,430,197,'#CCCCCC',8,coal,6)
        R(36,612,398,136,'#454545')
      })
      // Enveloppe folds into its own wings
      const bx=254+95*wave(.4,.1)*(1-close)-16*close,by=412+86*wave(.6,2)*(1-close)+291*land
      G(bx,by,.22*wave(.8)*(1-close)-.08*land,1.09-.26*close,()=>{
        for(const s of [-1,1])G(103*s,-23,0,[s,1],()=>{
          const h=156*flap*(1-close)+44*close
          P('M-14 -36Q47 '+(-h-8)+' 152 '+(-h)+'L92 '+(43-h*.53)+'L131 '+(22-h*.41)+'Q66 95 -3 81Z',ivory,coal,4)
          L([2,55,152,-h,49,56], '#888888',3)
        })
        R(-145,-92,290,184,ivory,6,coal,6)
        P('M-144 87L-7 -26L143 89',null,'#303030',4)
        P('M-144 -87L-8 22L142 -87Z','#F8CE4E','#303030',4)
        C(-5,17,25,amber,ochre,6)
        G(-5,17,0,1,()=>{R(-16,-5,32,10,ivory);R(-5,-16,10,32,ivory)})
        T('09.01.2009',0,77,29,coal,'monospace')
      })
      G(0,955*(1-travel),0,1,()=>{
        seq(16,i=>{
          const d=pop(2.81+i*.065,3.27+i*.065)
          G(-608+835*d,696-10*i-.03*i*24,-.02*wave(.8,i)-.5*(1-d),1,()=>{
            R(-186,-23,382,62,i%4?'#FFFFFF':'#D4D4D4',4,coal,4)
            L([-177,-8,191,-8],'#00000050',3)
          })
        })
        R(21,730,430,90,ivory,6,coal,7)
        R(151,751,161,46,'#F8CE4E',5,'#333333',4)
        T(close<.97?'09.01.2009':'17.05.2010',232,783,24,coal,'monospace')
        seq(4,i=>G(234,671,1+i*.36,1,()=>L([0,256,0,290+rand(i)*63],coal,3),e(3.81,4.24)*(1-e(4.5,4.86))))
      })
    })
  }
}
