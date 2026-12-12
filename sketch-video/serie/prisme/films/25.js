export default {
  name:'Le trait d’octobre',
  art:'Radiographie au graphite sur verre',
  pitch:'La loupe de l’expert retrouve sur le cliché du 8 octobre la fine ligne qui séparera les fragments en novembre.',
  colors:['#FFFFFF','#1C1A1C','#F8CE4E','#9C9C97'],
  cues:[.17,.54,1.08,1.48,1.75,2.38,2.96,3.54,4.24,4.82],
  draw(c,t,A){
    const {R,C,E,P,L,T,G,Q,S,e,m,rand,seq,pop,wave}=A
    const paper='#FFFFFF',ink='#1C1A1C',yolk='#F8CE4E',frost='#e7e7e2',lead='#9C9C97'
    const move=e(.61,1.31)-e(3.43,4.38)
    const close=e(2.15,3.09)-e(3.57,4.36)
    const october=e(1.19,1.66)-e(4.63,4.93)
    const arm=e(1.32,2.64)-e(4.03,4.92)
    const focus=e(2.13,2.91)-e(4.07,4.5)
    const line=e(2.72,3.42)-e(4.09,4.58)
    const tilt=e(.08,.72)-e(1.51,2.02)+.71*e(2.39,3.13)-.71*e(3.69,4.61)
    const light=e(.09,.26)-e(.33,.56)+e(1.11,1.27)-e(1.56,1.82)
    const x=269+60*move+25*close,y=469-71*move+11*close,k=.98+.465*move+.49*close
    const fracture='M51 -13L35 -7L30 5L18 10L13 23L6 25L2 40'
    const edge='M2 40Q29 40 56 48Q62 20 51 -13'
    const fibula='M80 -220L104 -220C102 -146 91 -48 102 9Q121 69 92 94Q84 102 74 84Q66 60 74 19Q86 -66 80 -220Z'
    const talus='M-53 72Q-51 49 -38 48Q4 44 44 54Q59 58 61 85L46 112Q6 128 -32 111L-66 109Q-72 92 -53 72Z'
    // Cortical rim and cancellous struts. Plate coordinates stay fixed between exposures.
    function cortex(d,core,w=4){
      P(d,core,paper,w)
      P(d,null,'#fefefa',.8)
    }
    function rays(dx,dy,n,angle,width,height,opacity=.39){
      G(dx,dy,angle,1,()=>{
        seq(n,i=>{
          let x=width*(rand(333+i)-.5),y=height*rand(521+i)
          L([x,y,x+8*(rand(61+i)-.5),y+9+14*rand(i+889)],i%4?paper:'#575754',.6)
        })
      },opacity)
    }
    function bones(nov,underGlass){
      const offset=nov?8:0
      // Slight graphite profile around the soft tissue.
      P('M-80 -230Q-66 -65 -113 31Q-141 113 -116 247L133 249Q142 113 127 40Q119 -8 120 -237Z','#ffffff19','#ffffff4d',1.2)
      G(0,0,0,1,()=>{
        cortex(fibula,Q(73,0,108,0,'#eaeae5','#9a9a96','#d5d5d2'),3.1)
        c.clip(new Path2D(fibula))
        rays(89,-220,61,0,22,294)
        P('M85 -194Q97 -39 82 44M99 -52L102 57',null,'#ffffff8e',2.2)
        P('M81 47L89 85L105 61',null,paper,1.5)
      })
      // Calcaneus and other tarsals beneath the trochlea of the talus.
      G(0,offset*.74,.011*offset,1,()=>{
        cortex('M-41 101Q8 71 61 92Q92 107 66 147Q54 181 -3 197Q-33 194 -50 156Z','#898985',3)
        cortex('M-20 142Q-49 124 -79 129L-119 182Q-124 198 -105 221L-33 225L-19 191Z','#adada7',3)
        cortex('M-11 184Q14 171 46 167L64 197L54 229L-19 229Z','#888884',3)
        cortex('M-64 110Q-85 112 -88 139Q-75 159 -29 160Q-9 152 -1 129L-15 115Z','#c6c6bf',3)
        P('M-65 128Q-41 145 -22 127M-17 163Q6 149 44 145M-24 154Q-4 148 28 116',null,'#ffffff88',1.9)
        cortex(talus,Q(-56,42,38,124,'#efefed','#b8b8b4','#8e8e87'))
        P('M-50 71Q-39 49 -18 54Q12 51 48 62M-19 104Q18 89 47 99',null,paper,2)
        rays(-8,66,100,.42,110,104)
      })
      // Distal tibia and medial malleolus.
      const distal='M-62 -229L29 -229Q26 -82 51 -13L35 -7L30 5L18 10L13 23L6 25L2 40Q-31 38 -51 44Q-64 82 -82 78Q-95 77 -91 35C-90 3 -60 -26 -62 -229Z'
      const lightBone=Q(-80,-55,62,-55,'#cececa','#f4f4f0','#c3c3bd','#ddddda','#f9f9f5')
      const grain=()=>{
        P('M-43 -192C-36 -60 -56 -22 -74 40M16 -192Q13 -67 34 -30M-47 -135Q-43 -11 -52 28',null,'#a8a8a6',2.6)
        rays(-8,-219,105,.015,68,228)
        rays(-7,-57,194,.39,141,104,.45)
        rays(-11,-15,163,-.32,130,86,.49)
        P('M-79 70Q-69 27 3 35M17 33L52 40',null,'#88888499',1.8)
      }
      // Use one continuous cortex on the aligned image. The faint
      // internal trace itself stays at the same coordinates on both plates.
      const fused=distal.replace('L35 -7L30 5L18 10L13 23L6 25L2 40','Q62 20 56 48Q29 40 2 40')
      const hull=nov?distal:fused
      G(0,0,0,1,()=>{
        cortex(hull,lightBone,4)
        c.clip(new Path2D(hull))
        grain()
      })
      if(nov)G(offset,offset*.76,.035,1,()=>{
        const piece=edge+'L35 -7L30 5L18 10L13 23L6 25L2 40Z'
        cortex(piece,lightBone,3)
        c.clip(new Path2D(piece))
        grain()
      })
      if(nov)P(fracture,null,'#373734',2.5)
      else{
        P(fracture,null,underGlass?'#545451':'#9e9e9c',underGlass?1.18:.85)
        if(underGlass){
          c.setLineDash([76,122]);c.lineDashOffset=76*(1-line)
          G(-3,-3,0,1,()=>P(fracture,null,yolk,4))
          c.setLineDash([])
        }
      }
    }
    function image(nov,lens=false){
      c.save()
      c.clip(new Path2D('M-131 -212H131V201H-131Z'))
      R(-131,-212,262,413,Q(-130,-11,126,56,'#42423f','#676763','#353535'))
      seq(36,i=>L([-129,-225+i*14,139,-269+i*14],'#ffffff13',1.1))
      bones(nov,lens)
      R(-131,-212,262,32,'#252523')
      T(nov?'25.11.':'08.10.',-62,-187,25,paper,'monospace')
      R(96,-206,23,23,paper,2)
      T('L',107,-188,19,ink,'sans-serif')
      c.restore()
    }
    function room(lens=false){
      R(-130,-110,890,1250,'#fbfbf8')
      // Frosted glass wall and slim venetian blinds.
      R(-32,-42,207,734,paper,4,ink,3)
      R(-20,-31,180,704,frost,3,lead,2)
      seq(22,i=>G(102,7+29*i,-.09,1,()=>{
        R(-136,-11,210,12+6*move,paper,3,lead,1.5)
      }))
      L([47,-8,47,554],lead,1.3)
      R(-28,679,214,11,paper,3,ink,2)
      // Radiograph lightbox with spring clips and sliding date tabs.
      G(353,408,0,1,()=>{
        R(-161,-268,346,538,frost,20,ink,3)
        R(-170,-275,345,536,paper,22,ink,4)
        R(-156,-250,317,488,frost,9,ink,2)
        R(-149,-242,302,473,paper,6)
        seq(7,i=>C(25+17*i,249,3,i===Math.round(6*october)?yolk:lead,ink,1))
        seq(15,i=>R(-126+i*7,245,3,9,lead,2))
        seq(4,i=>G((i%2?1:-1)*145,i>1?218:-231,.45*i,1,()=>{
          C(0,0,5,paper,ink,1.2);L([-3,0,3,0],ink,1)
        }))
        R(-135,-215,270,420,paper,3,ink,4)
        if(october<1)image(true,lens)
        if(october>0)G(0,0,0,1,()=>image(false,lens),october)
        G(0,0,0,1,()=>R(-131,-212,262,413,'#ffffff',1),.17*light)
        // The narrow reading light runs down the plate at the match cut.
        let s=e(1.07,1.77)
        G(0,-201+390*s,0,1,()=>{
          R(-131,-36,262,72,Q(0,-36,0,36,'#ffffff00','#ffffff7f','#ffffff00'))
          L([-134,0,134,0],paper,2.8)
        },Math.sin(s*Math.PI))
        for(let i of [-1,1])G(68*i,-240-7*light,.025*i,1,()=>{
          R(-23,0,46,29,frost,3,ink,2);R(-19,0,38,17,lead,2,ink)
          seq(5,j=>L([6*j-12,5,6*j-12,13],paper,1))
        })
      })
      R(-87,751,785,225,frost,10,ink,4)
      R(-87,741,785,27,paper,6,ink,3)
      seq(4,i=>R(45+145*i,797,135,203,paper,12,ink,2))
      seq(4,i=>R(76+145*i,811,68,9,lead,2,ink,2))
      G(403,719,-.07,1,()=>{
        seq(4,i=>R(-94+i*4,-5*i,191,24,paper,4,ink,2))
        R(-104,-28,206,23,frost,2,ink,3)
        R(-54,-24,104,10,paper,1,lead,1)
      })
    }
    G(270-k*x,480-k*y,0,k,()=>{
      room()
      E(90,946,109,14,'#55555229')
      // A brass-rimmed loupe follows the actual grip of the expert.
      const hand=[213+50*arm+7*focus,664-98*arm-15*focus+3*wave(.6)]
      const expert=only=>A.actor(2,101+3*arm,386-4*tilt,1.53,1,'reach',{
        p:arm,expr:(t>.31&&t<1.6)||(t>2.75&&t<4.83)?'worried':'focused',torsoLean:1+5*arm,headTilt:-6+13*tilt,look2:[.84,.12-.23*tilt+.24*focus],
        armL:[-6-3*tilt,9+16*arm],gestureR:'hold',targetR:hand,wristR:9-13*arm,only
      })
      const grip=expert().handR
      const axis=-.03-.78*arm-.083*focus+.02*wave(.6)
      const length=173
      const cx=grip[0]+Math.cos(axis)*length,cy=grip[1]+Math.sin(axis)*length
      G(...grip,axis,1,()=>{
        R(-35,-11,131,22,ink,10)
        R(-31,-7,109,14,frost,7)
        seq(10,i=>L([32+i*4,-6,32+i*4,6],lead,1))
        R(66,-13,25,26,yolk,4,ink,3)
      })
      G(cx,cy,0,1,()=>{
        C(0,0,83,paper,ink,5)
        C(0,0,78,yolk,ink,2)
        C(0,0,71,'#ffffff',ink,3)
        G(0,0,0,1,()=>{
          c.beginPath();c.arc(0,0,69,0,Math.PI*2);c.clip()
          const mag=1.3+.46*focus
          G(-cx*mag,-cy*mag,0,mag,()=>room(true))
          P('M-76 25L23 -77H53L-70 55Z M-51 66L61 -66H68L-39 74Z','#ffffff34')
        })
        P('M-54 -24Q-43 -50 -17 -56',null,'#ffffffdd',5)
        P('M51 31Q47 42 38 47',null,paper,3)
        G(0,0,2.6*focus,1,()=>L([0,-80,23,-77],paper,3))
      })
      expert('armR')
    })
  }
}
