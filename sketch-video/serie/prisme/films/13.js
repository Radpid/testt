export default {
  name:'Dans la trame',art:'Théâtre textile en plongée',
  pitch:'Autour d’une compresse qui se déplie, deux blocs pivotent et une case reste sans couture.',
  colors:['#2A2A2A','#EDEDED','#F8CE4E','#FCFBF8'],cues:[.31,.84,1.36,2.24,2.73,3.54,4.35],
  draw(c,t,A){
    const {R,C,E,P,L,G,T,Q,S,e,m,clamp,rand,seq,pop,wave}=A
    const navy='#2A2A2A',pine='#EDEDED',coral='#F8CE4E',pearl='#DCDCDC',ice='#FFFFFF',sea='#888888'
    const spin=e(1.37,3.47),focus=e(.02,.91)-e(1.15,1.81)+e(3.21,4.05),shear=wave(.4)
    function stitch(d,col,w=2){c.save();c.setLineDash([6,7]);P(d,null,col,w);c.restore()}
    R(0,0,540,960,navy)
    G(270,480,Math.PI*spin+.045*wave(.4),1.01+.12*focus+.2*Math.sin(spin*Math.PI),()=>{
      R(-890,-890,1780,1780,'#FCFBF8')
      // Circular table, woven cords
      for(const r of [506,391,285,264]){
        C(0,0,r,null,'#10101050',12);C(0,-5,r,null,'#D6D6D6',5)
      }
      G(0,0,.24*shear,1,()=>{
        seq(30,i=>G(0,0,i*.21,1,()=>{
          L([3,271,0,295],pearl,4);C(2,309,3,pearl)
          P('M-34 397Q-74 450 6 528L68 557Q-50 422 -34 397','#3030301D')
        }))
      })
      // Two theatres on a single revolving stage
      for(const side of [0,1])G(0,0,side*Math.PI,1,()=>{
        const lit=side?spin:1-spin,look=wave(.8,side)
        G(0,-345+34*lit+8*look,.1*look+.19*lit,1,()=>{
          C(0,0,157,ice,navy,5)
          G(0,0,0,1,()=>{
            c.beginPath();c.arc(0,0,151,0,Math.PI*2);c.clip()
            A.actor(1+side,0,-13,1.51,-1,side?'think':'explain',{look2:[1,.8],headTilt:3*look})
          })
          G(-162,99,-.47+look*.085,1.11,()=>{
            R(-61,-78,119,164,navy,12)
            R(-54,-70,105,147,ice,7)
            R(-26,-83,51,24,sea,4)
            seq(3,i=>L([-37,-44+12*i,33,-44+12*i],sea,4))
            R(-30,-5,60,60,null,3,navy,4)
            if(!side)G(0,14,0,pop(.19,.77),()=>L([-23,5,-4,26,34,-23],navy,14))
            else R(-22,3,44,44,'rgba(248,206,78,'+(.45+.34*wave(1.6))+')',4)
          })
        })
        G(226,-148+wave(.6)*24,-.14+.24*shear,1,()=>{
          C(0,0,86,navy,pearl,5)
          seq(7,i=>G(0,0,i*.898,1,()=>C(0,-49,19,ice)))
          C(0,0,22,sea)
          C(0,0,195,S(0,0,193,'#FFFEEEDB','#F8CE4E33','#FFFFFF00'))
        })
      })
      G(0,0,.12*shear,1,()=>{
        E(0,0,202,166,pine,0,navy,5)
        const d='M-121 94Q-177 80 -155 -10Q-128 -149 41 -117Q171 -121 161 36Q148 139 24 118L-52 120Q-133 121 -109 7Q-95 -62 -40 -65L54 -64Q125 -59 103 20Q89 71 -16 65Q-72 60 -49 9Q-41 -8 18 -5'
        P(d,null,'#343434',41);P(d,null,coral,35)
        c.save();c.lineDashOffset=90*t;stitch(d,'#292929',3);c.restore()
      })
      // Gauze unfolds in three translucent layers
      const size=.26+.36*e(.46,1.39)+.63*pop(2.07,2.83)-.42*e(3.13,4.18)
      seq(3,j=>G(13*wave(.8,j),10*wave(.6,j),j*.24-1.42*spin+shear*.18,size*(.85+j*.08),()=>{
        R(-94,-91,188,183,'#FFFFFFDE',5,navy,3)
        seq(22,i=>{
          const x=i*9-94
          L([x,-96,x+2,97],'#29292959',2)
          L([-99,x,97,x],'#29292944',2)
        })
        L([-89,-68,90,-68],'#252525',6)
        P('M94 69Q146 54 142 122Q136 148 110 133',null,ice,2)
      }))
      // Passage du faisceau de lecture sur la trame du tissu
      const scan=e(1.85,3.45)
      G(355-710*scan,0,0,1,()=>{
        R(-58,-177,116,354,Q(-58,0,58,0,'#FFFFFF00','#F8CE4ED9','#FFFFFF00'))
        R(-3,-157,6,314,ice,3)
        C(0,-173,9,ice,navy,3);C(0,173,9,ice,navy,3)
      },Math.sin(Math.PI*scan))
    })
    for(const s of [-1,1])G(270+s*(321+106*wave(.2,4.1)),0,0,[s,1],()=>{
      seq(4,i=>G(i*37,0,0,1,()=>{
        P('M-59 -42Q129 245 -38 557L-111 1001L284 1006L336 -92Z',Q(-68,0,58,8,'#D6D6D6',ice,pine),navy,2)
        stitch('M-53 -42Q142 255 -29 557L-104 1001',sea)
      }))
    })
  }
}
