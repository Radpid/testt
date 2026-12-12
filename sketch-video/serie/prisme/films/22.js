export default {
  name:'Le distributeur de paraphes',
  art:'Téléphone mécanique au feutre fin',
  pitch:'Un usager appuie sur le prix et son téléphone débite des arrêts maladie qui portent tous le même paraphe.',
  colors:['#1C1A1C','#F8CE4E','#BDBDB6','#F7F7F1'],
  cues:[.47,.89,1.43,1.81,2.1,2.41,2.73,3.01,3.29,3.69],
  draw(c,t,{R,P,L,C,E,G,Q,T,e,wave,seq,rand,pop,actor}){
    const b='#1C1A1C',y='#F8CE4E',f='#F7F7F1',g='#BDBDB6',w='#FFFFFF',
      push=e(.13,.96)-e(1.02,1.85), click=e(.73,.97)-e(1.03,1.32),
      motor=e(.85,1.23)-e(3.24,3.54),zoom=e(1.52,2.42)-e(4.14,4.95),
      jig=wave(8)*motor
    R(0,0,540,960,f)
    seq(45,i=>seq(26,j=>C(22*j,22*i,.9,g)))
    G(0,747,-.12,1,()=>{
      R(-60,0,727,562,w,1,b,4)
      seq(25,i=>L([-92+24*i,12,-134+24*i,62],g,1))
    })
    G(409-49*zoom,381-33*zoom+2*jig,.042*wave(.4),1.04+.08*zoom,()=>{
      R(-132,-283,258,556,g,55,b,5)
      seq(43,i=>L([-128,10*i-208,-105,10*i-220],b,1))
      R(-117,-287,249,551,w,46,b,4)
      R(-99,-269,212,511,f,37,b,3)
      R(-39,-257,101,15,b,7)
      C(-46,-250,5,g)
      L([-66,-205,88,-205],g,1.75)
      L([-66,-221,5,-221],b,4)
      seq(3,i=>C(61+11*i,-221,3,b))
      G(8,-116,0,1.04,()=>{
        G(0,0,0,1,()=>{
          seq(7,i=>G(0,0,Math.PI*2*i/7+t*.85,1,()=>L([0,-61,0,-71],b,2)))
        },motor)
        C(0,0,54,w,b,3)
        P('M-28 -27L-7 -32L0 -16L-7 -6Q-3 6 8 9L18 2L33 13L31 28Q0 41 -25 6Q-37 -11 -28 -27Z',g,b,3)
        L([-37,34,38,-36],y,14);L([-37,34,38,-36],b,3)
      })
      G(4,21,0,1-.16*click,()=>{
        R(-89,-46,183,99,b,20)
        R(-93,-56+9*click,184,100,y,18,b,3)
        T('14 €',0,16+9*click,63,b,'Kalam')
      })
      G(0,151,0,1,()=>{
        const a=t*3.1*e(.85,1.25)-Math.max(0,t-3.54)*3.1
        for(const s of [-1,1])G(10+s*35,-24,s*a,1,()=>{
          seq(10,i=>G(0,0,Math.PI*i/5,1,()=>R(-6,-40,12,16,g,2,b,2)))
          C(0,0,31,f,b,3)
          C(0,0,12,y,b,3)
          L([-22,0,-14,0],b,3)
        })
        R(-113,19,243,46,g,13,b,4)
        R(-98,31,211,24,b,7)
      })
      seq(8,i=>L([-87+i*7,-240,-95+i*7,-227],g,1.7))
      seq(4,i=>G(0,-29,-.88+i*.34,1,()=>{
        L([11,-263,17,-306],b,4);L([24,-288,31,-314],g,3)
      },Math.sin(Math.PI*click)))
    })
    G(-27*zoom,0,0,1,()=>{
      const a=actor(1,106+push*23,211-11*push,1.49,1,push>.18?'point':motor>.2?'shock':'idle',{
        expr:motor>.35?'shock':zoom>.1?'worried':'focused',armR:[16+29*push,16+26*push],gestureR:push>.25?'point':'loose',
        look2:[.84,.61],headTilt:7+11*zoom-6*click,p:push})
      G(...a.handR,0,1,()=>{
        seq(6,i=>G(0,0,Math.PI*i/3,1,()=>L([30,0,55,0],b,3)))
      },click)
    })
    function certificate(i){
      R(-105,0,210,257,w,4,b,3)
      R(-91,16,182,43,y,2)
      T('AU',-50,51,39,b,'Kalam')
      L([2,31,73,31],b,5);L([2,45,57,45],b,3)
      seq(5,j=>{
        L([-78,82+j*17,54+19*rand(j+i),82+j*17],g,2)
        R(-91,78+j*17,7,7,null,1,b,1)
      })
      G(-28,200,-.19,1,()=>{
        L([-53,16,108,16],g,2)
        P('M-48 18Q38 -62 -9 12Q-15 32 21 9C-36 45 67 -76 24 -4Q-7 54 62 -3L36 24L89 -4L70 19L110 0M-23 23L81 23',null,b,3.5)
      })
    }
    seq(10,j=>{
      const i=9-j,t0=1.09+i*.257, lead=e(t0,t0+.38),fall=e(t0+.29,t0+.87),clear=e(4.15+.04*i,4.6+.04*i)
      if(!lead||clear===1)return
      G(403-45*zoom-fall*(123+185*rand(i)),583-19*zoom+fall*(74-9*i)+clear*516,
        fall*(rand(i+11)-.37)*1.6+.04*wave(.4),[1+.13*zoom,lead*(1+.18*zoom)],()=>certificate(i))
    })
  }
}
