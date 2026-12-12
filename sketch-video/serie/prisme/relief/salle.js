// The wall heights are measured at the far corner. Each bay projects to the
// horizon at eye level. Near planes slide further as the camera travels left.
function salle25(c,t,A,travel){
  const {R,C,E,L,P,G,S,Q,seq,wave,rand}=A
  const ink='#373631',stone='#787974',ivory='#FAF9F4',white='#FFFFFF',gold='#F8CE4E'
  const shift=travel-1,H=411,corner=172+102*shift
  const proj=(x,y)=>H+(y-H)*(1+x/(x<0?-1190:1480))
  function panel(x,y,u,v,fill,edge,w=1){
    const d='M'+x+' '+proj(x,y)+'L'+u+' '+proj(u,y)+'V'+proj(u,v)+'L'+x+' '+proj(x,v)+'Z'
    P(d,fill,edge,w)
    return d
  }
  function rule(x,u,y,col=stone,w=1){L([x,proj(x,y),u,proj(u,y)],col,w)}
  function hatch(d,x,y,width,height,spacing=4,tilt=.46,col='#43453951'){
    c.save();c.clip(new Path2D(d));c.beginPath()
    for(let i=-height*tilt;i<width+spacing;i+=spacing){
      c.moveTo(x+i,y+height)
      c.lineTo(x+i+height*tilt+.8*rand(i),y)
    }
    c.lineWidth=.68;c.strokeStyle=col;c.stroke();c.restore()
  }
  R(-600,-420,1650,1840,Q(54,-80,430,480,white,'#efeee7','#deded7'))
  G(corner,0,0,1,()=>{
    panel(-737,82,0,1100,Q(-434,0,0,0,'#e1e1dc',ivory,'#d0d0ca'),ink)
    panel(0,82,1010,1100,Q(0,0,660,490,'#deddd6','#eeede6','#d4d4cd'),stone)
    // Plaster cornice. Two directions meet just over the edge of the window.
    for(const s of [-1,1]){
      const x=901*s
      panel(0,82,x,96,'#ffffff',stone,1.3)
      panel(0,96,x,104,'#93948d')
      rule(0,x,108,stone,.68)
      rule(0,x,114,'#FFFFFFAA',5)
      rule(0,x,13,'#8d8d85',.75)
    }
    L([0,105,0,739],'#77766d',1.45)
    L([5,109,5,716],'#ffffff7d',6)
    seq(20,i=>L([8+4*i,106-i*.85,3+i*3,127-i*.86+8*rand(i)],'#55534B55',.7))
    // Recessed window. Soft silhouettes of roofs seen through frosted glass.
    const inset=panel(-678,139,-43,598,'#E7E6E0',ink,2)
    hatch(inset,-139,79,100,650,3)
    const glass=panel(-654,150,-66,581,Q(-69,100,-136,626,'#d4d7d4','#fffffe','#eceee9'),ink,1.35)
    G(0,0,0,1,()=>{
      c.clip(new Path2D(glass))
      G(-53*shift,0,0,1,()=>{
        seq(6,i=>{
          const x=-671+121*i,y=496-rand(i+49)*87
          G(x,y,0,1,()=>{
            R(-43,0,111,268,'#f3f3ef',0,'#cdcec8',1)
            P('M-51 0L-26 -45H43L77 0Z','#e7e8e4','#CDCEC9',1)
            R(28,-61,12,31,'#e7e8e4',0,'#CDCEC9',1)
            seq(9,j=>R(-26+j%3*31,12+Math.floor(j/3)*36,16,25,'#DBDDD8',2,'#FFFFFF',2))
          })
        })
      })
      R(-690,98,718,659,S(-113,418,328,'#ffffffe6','#FFFFFF97','#ffffff28'))
      for(let x=-543;x<-85;x+=186){
        R(x,12,13,735,white,1,stone,1.1);L([x+3,18,x+3,732],'#ceccc7',4)
      }
      P('M-295 605L-112 257H-91L-257 628Z M-218 577L-56 302H-45L-179 602Z','#ffffff9f')
    })
    for(const x of [-65,-59,-48])L([x,proj(x,151),x,proj(x,582)],x===-59?white:stone,x===-59?6:1)
    panel(-690,581,-42,594,white,ink,1.5)
    rule(-700,-42,590,'#b1b1aa',3)
    // Thin metal slats, drawn with separate returns and pull cord
    G(9*shift,0,0,1,()=>{
      const lift=2*wave(.21)
      seq(10,i=>{
        const y=141+i*19+lift*i/10
        panel(-662,y+5,-52,y+13,'#a2a19a91')
        panel(-662,y,-52,y+7,'#fffffc','#706f69',1)
        rule(-635,-55,y+6,'#a4a59e',.86)
      })
      for(const x of [-211,-85]){
        L([x,proj(x,148),x-1,proj(x,322+lift)],'#7e7c73',.95)
        L([x+3,proj(x,148),x+2,proj(x,322+lift)],'#ffffff',1.55)
      }
      G(-60,297,.012*wave(.45),1,()=>{
        P('M3 0L4 84Q6 103 12 86L13 0',null,stone,1.2)
        R(4,86,8,14,gold,2,ink,.9)
      })
    })
    panel(-695,596,-23,607,'#fffffe',ink,1.4)
    hatch(panel(-695,607,-23,628,'#302d2315'),-650,606,651,126,4,.85)
    // Grazing light coming through the blinds
    G(0,0,0,1,()=>{
      c.clip(new Path2D('M0 113L973 -69V713H0Z'))
      const fade=Q(0,121,540,299,'#FFFDF4FE','#FFFFF9B8','#FFFFFC05')
      seq(12,i=>{
        const y=127+i*27+3*wave(.21)
        const band='M-1 '+y+'l660 '+(181+i*6)+'v23L-1 '+(y+17)+'Z'
        G(0,-3.3,0,1,()=>P(band,fade),.19)
        G(0,2.4,0,1,()=>P(band,fade),.22)
        P(band,fade)
      })
      P('M0 463L729 738V984H0Z','#fffffb9b')
    })
    // Quiet run of cabinetry, recessed sliding glazed doors
    G(21*shift,0,0,1,()=>{
      P('M214 135L824 -3V644L276 542L212 504Z',Q(214,485,210,567,'#2928223F','#4F4F4A09'))
      hatch('M223 505L813 544V586L252 526Z',224,499,660,101,4,.78,'#50504444')
      const x=222
      P('M222 104L204 114V503L222 518Z','#cccac4',ink,1.3)
      hatch('M222 104L204 114V503L222 518Z',201,100,42,430)
      panel(x,144,865,499,white,ink,1.7)
      const doors=panel(234,155,862,485,Q(260,315,610,356,'#c8c9c4','#efefe9','#d6d7ce'),stone,1.4)
      G(0,0,0,1,()=>{
        c.clip(new Path2D(doors))
        seq(2,n=>{
          const shelf=311+n*158
          let b=246+31*n
          seq(7,i=>{
            const w=10+Math.floor(rand(i*4+n)*21),h=71+rand(i*3+n)*52
            panel(b,shelf-h,b+w,shelf,i===3&&n===0?gold:[ivory,'#b5b5af','#dbdbd1'][i%3],stone,1)
            rule(b+1,b+w-1,shelf-11)
            rule(b+1,b+w-1,shelf-15,white,2)
            panel(b+3,shelf-h+13,b+w-3,shelf-h+32,white,'#a4a299',.7)
            C(b+w/2,proj(b+w/2,shelf-31),2.6,stone)
            b+=w+2
          })
          // A few sealed glass containers leave space between the rows.
          seq(3,i=>{
            const x=451+49*i+24*n
            G(x,proj(x,shelf)-4,0,1+.32*n,()=>{
              E(0,0,23,3,'#45433d38')
              const h=57+rand(23+4*i+n)*38
              R(-17,-h,34,h,Q(-17,0,17,0,'#a8a8a090','#F6F5EDAC','#9D9F9C99'),8,stone,1.3)
              R(-12,-h-12,24,13,ivory,2,ink,.9)
              R(-16,-h-16,32,12,i===1&&n?gold:'#B1B0A8',2,ink,1)
              seq(7,j=>L([-12+j*4,-h-14,-12+j*4,-h-8],ink,.85))
              R(-15,-h*.69,30,h*.41,white,2,stone,.95)
              L([-12,-h+6,-12,-12],white,2.8)
            })
          })
          panel(231,shelf,854,shelf+8,white,stone,1)
          rule(235,862,shelf+12,'#66696037',7)
        })
        R(220,28,655,553,'#FFFFFF63')
        P('M175 473L396 52H451L234 474Z M239 515L473 44H482L252 515Z M398 544L606 23H715L457 562Z','#ffffff70')
      })
      for(const x of [387,400,582]){
        R(x,proj(x,155),8,proj(x,485)-proj(x,155),white,0,stone,1.1)
        R(x+2,302,4,50,stone,2)
      }
      rule(226,811,495,stone,1)
    })
    // Low worktop, receding drawers
    G(40*shift,0,0,1,()=>{
      // Metal backsplash and a satin work surface.
      for(const x of [-600,920]){
        panel(x,570,0,631,Q(0,571,0,661,'#EEEDE8','#FEFFFF','#babab2'),stone,.9)
        rule(x,0,578,white,6)
        rule(x,0,582,ink,.84)
        rule(x,0,588,'#9b9b93',4)
      }
      P('M-531 679L0 588L836 689V901H-610Z',Q(0,593,0,696,'#fdfdfa','#deded6'))
      P('M-383 647L-15 590L305 670H154L-106 614Z','#ffffff9c')
      panel(-552,634,0,1128,ivory,stone,1)
      panel(0,634,940,1128,ivory,stone,1)
      for(const x of [-600,920]){
        panel(x,624,0,640,white,ink,1.7)
        panel(x,640,0,658,'#35352F26')
      }
      for(const x of [-204,4,191,378,565]){
        const end=x<0?Math.min(x+180,-4):x+180
        for(const y of [655,746,837]){
          panel(x,y,end,y+85,Q(x,proj(x,y),x,proj(x,y+85),'#e1e1dc','#fcfcf8','#fcfcf8','#ffffff'),stone,1.05)
          rule(x+2,end-2,y+2,white,1.5)
          if(end-x<60)continue
          panel(x+59,y+18,end-44,y+25,'#4A4A4433')
          rule(x+54,end-47,y+22,'#39382F38',1)
          panel(x+52,y+13,end-52,y+18,'#d9d8d2',ink,1.4)
        }
      }
    })
    // Leaf studies on the windowsill
    G(-134+46*shift,615,-.026,1.06,()=>{
      E(4,1,61,8,'#20211b26')
      seq(10,i=>{
        const angle=(i-4.5)*.24+.022*wave(.31,i)
        G(0,-42,angle,.59+rand(91+i)*.57,()=>{
          P('M0 0Q-12 -50 2 -104',null,ink,1.8)
          P('M-4 -57C-30 -79 -12 -107 14 -129Q19 -74 -4 -57Z',i%3?'#acafa2':'#dadad1',ink,1.3)
          P('M-5 -54Q0 -92 11 -118',null,ink,1.2)
          P('M-9 -61L-12 -83M-6 -76L-14 -92M1 -95L-6 -108M-3 -69L9 -87',null,ivory,1)
        })
      })
      P('M-42 -53L-32 0Q0 8 34 1L41 -53Z',Q(-38,0,45,0,white,'#f5f4ed','#a9a99f'),ink,1.5)
      R(-44,-58,88,11,white,3,ink,1.2)
      P('M-38 -40Q-11 -35 38 -39L35 -28Q3 -26 -36 -30Z',gold)
      seq(10,i=>L([20+i,-23,27+i,-36],stone,.6))
    })
    C(-148,282,563,S(-148,282,564,'#fffdee4d','#fffefb29','#ffffff00'))
    // Tiny scattered highlights along the path of the window light.
    P('M-246 80L-63 203L697 571L742 713Z',Q(0,170,525,434,'#FFFFFF31','#ffffff05'))
    seq(77,i=>C(719*rand(i)-205+6*wave(.36,i)+69*shift,150+513*rand(512+i)+5*wave(.24,i),.55+1.6*rand(803+i),'#FFFFFFA1'))
  })
}
