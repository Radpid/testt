export default {
  name:'Les cernes du don',
  art:'Arbre généalogique et gravure botanique',
  pitch:'Un rein jaune passe de la fille au père, puis cinq cernes poussent autour du greffon qui perd sa couleur.',
  colors:['#1C1A1C','#F8CE4E','#BDBDB6','#F7F7F1'],
  cues:[.27,1.05,1.63,2.1,2.4,2.72,3.04,3.36,3.8,4.24],
  draw(c,t,{R,P,L,C,E,G,Q,T,e,wave,seq,rand,pop,actor}){
    const b='#1C1A1C',y='#F8CE4E',f='#F7F7F1',g='#BDBDB6',white='#FFFFFF',
      pass=e(.64,2.13)-e(4.59,4.77),zoom=e(.16,1.57)-e(3.84,4.97),
      fade=e(3.42,4.12)-e(4.59,4.77),breath=wave(.6),
      touch=Math.sin(Math.PI*pass)
    R(0,0,540,960,f)
    const leaf=(light=true)=>{
      P('M0 0Q-32 -36 2 -79Q34 -32 0 0Z',light?y:white,b,2.4)
      P('M0 0Q6 -27 1 -68',null,b,1.8)
      seq(4,i=>L([-11,-29-i*7,1,-21-i*7,11,-31-i*7],b,1))
    }
    const root=(s)=>{
      G(270,986,0,[s,1],()=>{
        P('M-29 0C-22 -197 165 -178 205 -365Q256 -630 97 -784Q42 -831 10 -995Q96 -847 173 -839Q382 -778 242 -242C189 -121 56 -95 41 0Z',white,b,4)
        seq(13,i=>P(`M${-21+i*4} 0C${16+i*4} -166 ${193+i*4} -149 ${210+i*5} -371Q${286+i*5} -564 ${143+i*8} -767`,null,i%4?g:b,1.4))
        P('M153 -797Q75 -853 1 -855M99 -829Q23 -895 -132 -922M159 -799Q120 -872 112 -993M200 -804Q208 -915 305 -983',null,b,3)
        seq(10,i=>G(10+i*27, i<5?-850-i*7:-802-i*4, .3+i*.7+.21*wave(.4,i),.67+.55*rand(i),()=>leaf(i%3===0)))
        seq(6,i=>G(31+i*30,-67-i*24,-.92+.19*wave(.6,i),.95-.17*fade,()=>leaf(i%2===1)))
      })
    }
    root(-1);root(1)
    G(270,125-15*zoom,0,1,()=>{
      E(0,4,91,67,white,0,b,3)
      E(2,4,84,60,null,.04,b,1.5)
      const n=t<4.68?Math.floor(5*e(1.95,3.5)+.01):0
      P('M-60 -15L63 -24L66 23L-58 34Z',y)
      T(2009+n,0,23,54,b,'Kalam')
    })
    G(270,544,0,1+.066*zoom,()=>{
      const a=actor(0,-146-4*pass,-247-36*zoom,1.55,1,'explain',{
        expr:fade>.4?'worried':'calm',talk:0,armR:[16-14*pass,97-87*pass+2*breath],gestureR:'palm',
        headTilt:5+11*pass+2*breath,look2:[.78,.55],p:pass})
      const d=actor(1,147+6*zoom,-54-43*pass,1.56,-1,'reach',{
        expr:fade>.47?'sad':'focused',armR:[13+12*pass,32+64*pass],gestureR:'palm',
        look2:[.71,pass-.26],headTilt:-5+10*pass+5*fade,p:pass})
      const x=a.handR[0]*(1-pass)+d.handR[0]*pass-20+14*pass+24*touch,
        h=(a.handR[1]-77)*(1-pass)+(d.handR[1]-66)*pass-87*touch
      G(x,h,-.5+.81*pass+.08*breath,.9+.39*touch,()=>{
        seq(5,i=>{
          const u=pop(1.89+i*.31,2.58+i*.31)-e(3.74,4.4)
          if(u<0)return
          G(0,0,i*.16,1,()=>{
            E(0,0,58+14*i,79+15*i,null,.08*breath,i===4?y:b,i===4?10:1.75)
          },u)
        })
        G(0,0,0,1+wave(1.6)*.05*(1-fade),()=>{
          const bean='M-10 -66C33 -87 76 -48 42 -20Q10 1 36 27C66 51 18 90 -18 66C-72 38 -68 -39 -10 -66Z'
          P(bean,white,b,4)
          G(0,0,0,1,()=>P(bean,y,b,4),1-fade)
          P('M-28 -44Q-51 -12 -36 33M-27 44Q-12 57 2 58M17 -46Q-18 -26 -4 23',null,b,2)
          seq(7,i=>L([-24,i*6-28,-17,i*6-36],b,1.3))
          P('M12 -18Q27 4 52 -6M12 -4Q21 19 42 17Q68 15 67 75',null,b,4)
          P('M7 2Q13 24 30 27',null,g,2)
        })
      })
      seq(8,i=>{
        const u=e(3.1+i*.086,4.62+i*.036)
        G(x+u*(260*rand(i)-130),h+460*u-250*u*(1-u),i+u*5,.4+.25*u,()=>leaf(i%3!==0),Math.sin(u*Math.PI))
      })
    })
    for(let s of [-1,1])G(270,973,0,[s,1],()=>{
      P('M-29 0Q16 -74 126 -124L295 -325L280 0Z',f,b,3)
      seq(11,i=>G(34+i*22,-25-i*12,-.93+.47*wave(.4,i*.3),1+.43*rand(i*7),()=>leaf(i%4===0)))
    })
    if(t>4.28)seq(6,i=>{
      const u=e(4.28+i*.026,4.83+i*.026)
      G(-1293+2240*u,1010-i*196-230*u,1.31+u*.44,11,()=>leaf(i===2))
    })
  }
}
