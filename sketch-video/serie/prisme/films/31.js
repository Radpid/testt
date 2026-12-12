export default {
  name:'À portée de main',
  art:'Carnet de soins au trait',
  pitch:'Le trajet entre les fauteuils s’interrompt à mi-chemin et le recul de la caméra révèle le risque déjà consigné sur la fiche.',
  colors:['#FFFFFF','#F8CE4E','#1C1A1C','#d8d8d2'],
  cues:[.27,.85,1.52,1.93,2.38,2.74,3.54,4.14],
  draw(c,t,A){
    const {R,C,E,P,L,T,G,Q,e,rand,seq,pop,wave,m}=A
    const paper='#FFFFFF',ink='#1C1A1C',mark='#F8CE4E',faint='#d8d8d2',dark='#696963'
    const seek=e(.23,1.52)-e(4.09,4.98),back=e(2.06,3.51)-e(4.29,5),pause=e(1.33,1.89)-e(4.35,4.93)
    const snap=e(1.85,2.25)-e(4.34,4.73)
    const x=158+128*seek+39*back,y=440+88*seek-39*back,zoom=1.68-.71*seek-.32*back
    R(0,0,540,960,'#f0f0eb')
    seq(160,i=>L([i*6-114,960,i*6+121,0],'#ddddda',1))
    G(270,480,-.062*back,zoom,()=>G(-x,-y,0,1,()=>{
      R(-39,-109,752,1191,faint,28,ink,4)
      R(-26,-98,725,1165,paper,8,ink,4)
      R(114,-137,373,90,faint,23,ink,4)
      R(130,-118,343,39,paper,13,ink,3)
      C(301,-93,15,faint,ink,2)
      T('Mobilität',249,61,72,ink,'Kalam',700)
      L([103,78,411,70,260,83],ink,2)
      R(480,-5,89,29,mark,3,ink,2)
      seq(4,i=>L([480,39+i*11,583-i*12,39+i*11],dark,3))
      for(let j=0;j<2;j++) {
        C(20,1030-65*j,17,paper,ink,2)
        C(20,36+65*j,17,paper,ink,2)
      }
      G(0,0,0,1,()=>{
        c.clip(new Path2D('M-19 131H687V839H-19Z'))
        seq(13,i=>{
          let d=i*57-35
          L([265+(d-265)*.7,625,d,836],faint,2)
          if(i<6)L([-49,625+8*i*i,765,625+8*i*i],faint,2)
        })
        R(-50,612,822,14,paper,0,ink,2)
        // The helper steps towards the resident before both pause.
        E(357,661,98,19,'#dadad678')
        A.actor(1,418-69*seek,228+29*seek,1.135,-1,'reach',{
          expr:pause>.5?'worried':'focused',look2:[.78,.42],torsoLean:9*seek,headTilt:12*pause,
          armR:[17+33*seek,8+14*seek],armL:[-15+39*seek,5+29*seek],
          legL:[-14*seek,3],legR:[4+4*seek,-5],gestureR:'palm',p:seek
        })
        // A commode chair, slightly angled towards the wheelchair.
        G(523,696,-.035,1,()=>{
          E(4,13,114,17,'#41413d22')
          for(let side of [-1,1]){
            G(side*68,0,0,[side,1],()=>{
              R(-10,-306,17,312,paper,8,ink,3)
              R(-13,-3,24,17,dark,5,ink,2)
              seq(7,i=>C(-2,-24-i*9,2,ink))
            })
          }
          R(-83,-302,156,76,paper,13,ink,4)
          R(-37,-281,65,21,faint,14,ink,2)
          seq(8,i=>L([14+i*6,-233,23+i*6,-242],dark,1.5))
          R(-79,-215,157,24,faint,7,ink,3)
          P('M-55 -157L-42 -62Q-4 -46 41 -65L58 -155Z',paper,ink,4)
          P('M-43 -139L-35 -80Q-9 -74 6 -76',null,faint,8)
          R(-89,-166,177,23,dark,13,ink,3)
          E(-5,-165,84,20,paper,0,ink,4)
          E(-4,-166,49,11,faint,0,ink,3)
          P('M-91 -141V-211Q-91 -225 -75 -225L56 -226Q75 -226 75 -210V-157',null,ink,13)
          P('M-91 -141V-211Q-91 -225 -75 -225L56 -226Q75 -226 75 -210V-157',null,paper,8)
          R(-68,-234,110,17,ink,8)
        })
        // The near wheel and arm rest frame the resident in profile.
        G(127,319,0,1.28,()=>{
          E(29,306,167,18,'#41413d22')
          L([-84,63,-56,63,-32,241,93,241,114,284,136,284],ink,11)
          L([-84,63,-56,63,-32,241,93,241,114,284,136,284],paper,6)
          R(-97,56,39,14,dark,5,ink,3)
          R(-62,73,28,141,dark,8,ink,3)
          R(-51,207,148,18,dark,9,ink,3)
          G(70,291,0,1,()=>{
            C(0,0,20,ink);C(0,0,11,paper);C(0,0,5,dark)
            L([0,0,14,-24,14,-51],ink,7)
          })
          A.actor(0,0,0,1,1,'listen',{expr:pause>.5?'worried':'calm',headTilt:4+10*pause,torsoLean:9*seek,p:seek,
            legR:[89,-86],legL:[91,-93],armR:[4+28*seek,69-32*seek],armL:[25,30],
            gestureR:'loose',look2:[.57,.14+.54*pause]})
          L([-56,211,-56,162,67,162,67,204],ink,8)
          R(-64,155,135,14,paper,4,ink,3)
          G(-12,236,0,1,()=>{
            C(0,0,76,paper,ink,11);C(0,0,65,null,dark,3)
            seq(24,i=>G(0,0,Math.PI*i/12,1,()=>L([-4,0,0,69],dark,1.25)))
            C(0,0,16,paper,ink,3);C(0,0,9,mark,ink)
            L([0,0,67,-36],ink,7)
          })
        })
        // The line stops short of the second seat.
        let u=e(.64,1.85)-e(4.3,4.9)
        G(286,758+snap*8,0,1,()=>{
          c.setLineDash([6,12]);L([0,0,229,0],dark,2);c.setLineDash([])
          L([0,0,94*u,0],mark,11)
          C(94*u,0,14,mark,ink,2)
          G(102,0,.35*snap,snap,()=>{
            L([-8,-30,-7,-13,-17,0,-8,14,-9,34],ink,5)
            seq(3,i=>L([10,14*i-13,24,26*i-26],ink,3))
          })
          L([214,-9,230,0,214,11],ink,3)
        })
      })
      // Pull back to the already checked row on the original sheet.
      R(84,856,502,64,mark,4)
      R(104,869,38,33,paper,3,ink,3)
      L([105,879,120,898,153,851],ink,6)
      T('Sturzrisiko',356,910,60,ink,'Kalam',700)
      seq(3,i=>L([99,949+i*26,482+96*rand(i),945+i*26],dark,2.8))
    }))
  }
}
