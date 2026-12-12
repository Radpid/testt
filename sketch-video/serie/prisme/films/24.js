export default {
  name:'Le pli de Berlin',
  art:'Papier découpé, trame berlinoise',
  pitch:'Entre deux avis de licenciement, le tract envoyé par fax prend son envol au-dessus de Berlin.',
  colors:['#15171a','#F8CE4E','#fffef7','#d2d2cc'],
  cues:[.43,.83,1.04,1.37,1.79,2.18,2.57,3.13,4.27],
  draw(c,t,A){
    const {R,C,E,P,L,T,G,Q,e,rand,seq,pop,wave}=A
    const ink='#15171a', yellow='#F8CE4E', paper='#fffef7', grey='#d2d2cc'
    const send=e(.3,.56)-e(.66,.93),fly=e(2.35,3.97)-e(4.44,5),lean=e(.05,.87)-e(1.95,2.7),gaze=e(2.21,3.34)-e(4.13,4.98)
    R(0,0,540,960,paper)
    function press(x,y,w,h,n){
      seq(n,i=>{let a=rand(i*3)*w
        R(x+a,y+i*h/n,w-a,h/n*.6,ink)})
    }
    G(-85,40*fly,-.1,1,()=>{
      C(147,154,168,yellow)
      P('M100 388L144 -115L148 -115L157 390Z',ink)
      C(142,191,34,ink)
      L([109,188,176,188],paper,3)
      seq(17,i=>{let x=i*48-52,y=245+108*rand(i+54)
        R(x,y,48,380,paper,0,ink,2)
        seq(30,j=>{if(rand(j+i*56)>.5) R(x+6+13*(j%3),y+9+18*(j/3|0),4,10,grey)})})
    })
    const nurse=detail=>A.actor(0,234+4*lean,170+10*lean,1.65,1,'reach',{
      expr:gaze>.5?'smile':'focused',p:lean,headTilt:-13*gaze+9*lean,look2:[.51,.7-1.5*gaze],
      armL:[-17-14*lean,6+6*lean],armR:[71-30*send-27*gaze,-117+68*send+191*gaze],
      gestureR:gaze>.22?'palm':'point',...detail
    })
    nurse()
    const letter=(x,y,r,k)=>G(x,y,r,k,()=>{
      R(-139,-75,282,168,grey,1)
      R(-145,-83,280,167,paper,3,ink,3)
      L([-144,79,-14,-13,131,82],ink,2)
      P('M-144 -81L-5 20L134 -80Z',paper,ink,3)
      R(-95,-48,177,20,yellow)
      T('Kündigung',-5,-30,29,ink,'serif')
      C(-5,18,16,yellow,ink,3)
    })
    G(229,605+3*wave(14)*lean+14*fly,-.134+.048*fly,1,()=>{
      R(-400,129,960,474,paper)
      seq(105,i=>L([-391+12*i,138,-635+12*i,750],grey,1.5))
      P('M-302 -30L-214 -143L185 -143L288 -5L288 156L-303 156Z',grey,ink,10)
      P('M-302 -30L-214 -143L185 -143L288 -5Z',paper,ink,6)
      G(-206,-112,.008,[.91,.73],()=>{
        R(0,0,148,71,ink,5);T('FAX',74,52,48,lean>.5?yellow:paper,'monospace')
        seq(15,i=>R(160+i%5*35,4+(i/5|0)*23,28,16,ink,3))
        R(351,6,66,59,yellow,4)
        R(351,56,66,12*(1-send),ink,2)
      })
      seq(5,i=>C(222,31+18*i,5.7,wave(4,i)>0&&lean>.45?yellow:ink))
      R(-241,16,417,66,ink,12)
      seq(12,i=>R(-223+i*32,23,21,21,grey,1))
      G(-275,-28,-.29,1,()=>{
        R(-41,-120,84,190,ink,20)
        R(-48,-124,97,51,grey,11,ink,6);R(-48,24,97,66,grey,13,ink,6)
        seq(38,i=>E(12*Math.sin(i/4+t*6),92+i*8,22,10,null,0,ink,3))
      })
      // Feed in three mechanical strokes.
      let h=24+110*e(.48,.81)+102*e(.96,1.31)+128*e(1.41,1.79)
      G(-24,44,.03,1,()=>{
        c.clip(new Path2D('M-205 0H205V470H-205Z'))
        G(0,t>3.1?24*e(3.1,3.55):h+513*e(2.33,2.92),0,1,()=>{
          R(-173,-500,346,502,paper,0,ink,5)
          T('ANZEIGE',0,-282,64,ink,'sans-serif',1000)
          R(-148,-266,296,10,yellow)
          press(-138,-239,116,200,25);press(0,-99,135,62,9)
          P('M-2 -185L101 -239L101 -112L35 -148L54 -115L25 -115Z',yellow)
          seq(3,i=>L([115,-186+i*12,147,-210+i*35],yellow,7))
        })
      })
      G(139,-72,0,1,()=>{
        seq(6,i=>G(0,0,i*1.04,1,()=>L([48,0,70+10*i,0],ink,3),send))
      })
    })
    let clear=e(.31,.97)-e(2.07,2.79),arrive=pop(2.51,3.54)-e(4.44,4.97)
    letter(182-372*clear,844+5*wave(.4),-.19-.31*clear,1.05)
    letter(794-439*arrive,851-27*arrive,.27-.2*arrive,1.06)
    nurse({only:'armR'})
    seq(14,i=>{
      let u=e(2.18+i*.102,3.79+i*.086)
      if(!u||u===1)return
      let flap=Math.cos(u*14+i)
      G(225+135*Math.sin(u*6+i)+u*(i%3-1)*265,784-1040*u,.23*Math.sin(i+u*5),(.18+rand(i+45)*1.3)*Math.sin(3.14*u),()=>{
        P('M-115 -9L42 -19L115 0L42 8L-81 32Z',ink)
        G(4,-11,0,[1,flap],()=>{
          P('M-12 0L-82 -108L-4 -87L41 6Z',paper,ink,2)
          L([-47,-74,-22,-71,-4,-31],yellow,6)
        })
        P('M-147 -13L-18 -24L86 -20L141 1L58 0L-17 26Z',paper,ink,2)
        press(-89,-12,56,15,5)
        G(4,4,0,[1,flap],()=>{
          P('M-13 0L-47 104L34 82L58 -2Z',yellow,ink,2)
          press(-15,26,40,47,10)
        })
        C(78,-10,3.5,ink)
      })
    })
  }
}
