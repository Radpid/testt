export default {
  name:'Le fil de la voix',art:'Calligraphie et ondes sonores',
  pitch:'Une onde passe du médecin à l’épouse, s’emmêle et trace un point d’interrogation.',
  colors:['#FCFBF8','#282828','#F8CE4E','#EAE9E6'],cues:[.16,.54,.88,1.35,1.85,2.38,2.94,3.54,4.27],
  draw(c,t,A){
    const {R,C,E,P,L,G,S,e,m,clamp,rand,seq,pop,wave}=A
    const paper='#FCFBF8',sun='#F8CE4E',ink='#282828',ghost='#EAE9E6'
    R(0,0,540,960,paper)
    const breath=e(.18,.84)-e(1.11,1.76),turn=e(1.11,1.84)-e(2.78,3.64),ask=pop(2.8,3.78)-e(4.44,5)
    const first=1-e(.21,1.54),second=e(.34,1.71)-e(2.16,3.54)
    G(270,480,.027*wave(.2),1.02+.14*first+.073*second+.12*ask,()=>{
      c.translate(-270+45*first-32*second+15*ask,-480+95*first+42*second-99*ask)
      // Behind the mouthpieces, a ruled notebook
      seq(25,i=>L([-92,i*45-55,612,i*45-78],ghost,2))
      L([74,-80,98,1120],ghost,4)
      seq(7,i=>C(35,i*157+30,9,ghost))
      // Portraits cut out along the torn edge of the notebook
      function vignette(x,y,k,i,f,act,move) {
        G(x,y,.05*wave(.4,i)-f*.07*move,k+.09*move,()=>{
          c.beginPath();c.rect(-135,-148,270,300);c.clip()
          A.actor(i,0,0,1.08,f,act,{headTilt:7*f*move,look2:[.85,i===2?.8:-.6+move],view:'side'})
          P('M-177 116L-133 121L-116 117L-76 122L-48 114L-8 119L30 115L43 123L83 116L106 119L152 112V183H-175Z',paper)
          P('M-128 120L-116 117L-76 122L-48 114L-8 119L30 115L43 123L83 116L106 119',null,ink,1.3)
        })
      }
      vignette(106,187,1.59,2,1,t<1.38?'speak':'listen',breath)
      vignette(435,425,1.58,1,-1,t>1.3&&t<2.77?'speak':'listen',turn)
      vignette(135,775,1.84,0,1,t<2.71?'listen':'shock',ask)
      function cord(d,a,b){
        if(b<=a)return
        const path=new Path2D(d)
        c.save();c.setLineDash([b-a,2400]);c.lineDashOffset=-a
        for(const [color,w] of [[ink,12],[sun,6]]){c.lineWidth=w;c.strokeStyle=color;c.stroke(path)}
        c.restore()
      }
      cord('M192 245C316 297 146 99 322 124S278 342 278 199C278 123 206 351 324 355',733*e(1.05,1.8),733*e(-.16,1.29))
      cord('M343 482C295 392 227 559 172 401S357 458 239 539L212 684',604*e(2.59,3.18),604*e(1.32,2.78))
      const q=pop(2.48,3.53)-e(4.28,5)
      G(252+12*q,492+65*q,-.17+.1*wave(1),Math.max(0,1.23*q),()=>{
        P('M-57 -62C-67 -163 101 -140 71 -47C57 -6 15 -14 11 41L-17 42Q-36 -16 21 -56C45 -87 -12 -109 -19 -57Z',sun,ink,4)
        P('M-44 -79Q-23 -131 43 -111',null,paper,4)
        C(-2,83+6*wave(2),22,sun,ink,4)
        seq(6,i=>G(0,-31,i*.79-.94,1,()=>L([0,-112,0,-126-15*wave(1,i)],ink,3)))
      })
      // Loose ink, carried by the sound
      seq(31,i=>{
        const f=(t*1.6+rand(i))%1
        G(196+f*176,210+f*105+(rand(i*3)-.5)*220,rand(i)*6,breath,()=>{
          E(0,0,1+rand(23*i)*4,8,ink)
        },1-f)
      })
    })
  }
}
