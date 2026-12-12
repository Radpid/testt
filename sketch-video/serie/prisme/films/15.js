export default {
  name:'Le couloir du contrat',art:'Perspective accélérée à la plume',
  pitch:'La médecin avance vers 2028 quand les battants de l’urologie se ferment sur 2025.',
  colors:['#FCFBF8','#292929','#F8CE4E','#BBBBBB'],cues:[.16,.71,1.24,1.78,2.38,2.84,3.04,3.81,4.29],
  draw(c,t,A){
    const {R,C,E,P,L,G,T,Q,S,e,m,clamp,rand,seq,pop,wave}=A
    const paper='#FCFBF8',ink='#292929',gold='#F8CE4E',faint='#BBBBBB'
    const rush=e(0,3.1),slam=e(2.33,2.98),jolt=wave(6,1.7)*e(2.8,3)*(1-e(3,3.57)), recoil=pop(2.86,3.64),after=e(3.35,4.66)
    R(0,0,540,960,paper)
    G(270+18*jolt,386+5*wave(.8)*(1-rush),-.064*(1-rush)+.05*jolt+.031*after,1.024-.012*recoil+.074*after,()=>{
      // The changing vanishing point carries both walls and the lanes on the floor
      const horizon=-58+24*wave(.6)*rush-47*slam
      G(horizon,0,0,1,()=>{
        for(const s of [-1,1])G(0,0,0,[s,1],()=>{
          P('M0 0L751 -878V1270Z','#EFEFEF')
          seq(7,i=>L([0,0,582,(-1.17+i*.081)*582],ink,i%3?1:2.6))
          seq(4,i=>L([0,0,615,(.95+i*.245)*615],ink,i%3?1:2.1))
          seq(21,i=>L([0,0,740,1210+i*94],i%7?faint:ink,i%7?1.1:3.2))
        })
        P('M0 0L-133 851L66 911Z',gold)
        seq(13,j=>{
          const z=.101+((12-j+39-6.37*rush)%13)*.27
          const a=.845/z
          G(0,0,0,a,()=>{
            // Printed beams come forward through the lens
            L([-216,-253,-216,355,216,355,216,-253,-216,-253],ink,2.6)
            L([-216,348,216,348],ink,1.1)
            P('M-100 -292H100L87 -258H-87Z',paper,ink,2.7)
            L([-70,-266,70,-266],ink,1.5)
            for(const s of [-1,1])G(0,0,0,[s,1],()=>{
              P('M217 -149L269 -184L269 435L217 352Z',paper,ink,3.1)
              P('M220 -104L263 -124L263 41L220 32Z','#E7E7E7',ink,2.3)
              L([227,-30,257,-81],paper,7)
              L([229,-8,259,-59],paper,2)
              L([229,98,251,103],ink,6)
              C(231,98,7,gold,ink,2.2)
            })
          })
        })
      })
      // Sign housing and sliding doors
      G(-horizon*.12,-33+24*rush,0,.91+.079*rush+.05*jolt,()=>{
        for(const s of [-1,1])G(s*515*(1-slam),0,0,[s,1],()=>{
          R(0,-201,580,772,paper,4,ink,6)
          R(12,-183,348,708,null,5,ink,2)
          R(24,-164,289,135,'#DFDFDE',8,ink,4)
          seq(8,i=>L([30+i*25,-73,93+i*25,-153],'#FFFFFFA0',7))
          R(23,-154,285,112,gold,3,ink,3)
          seq(34,i=>L([35+i*6,466,52+i*6,440],ink,1.1))
          R(21,51,17,163,'#EBEBEB',5,ink,3.6)
          C(29,66,2.4,ink);C(29,201,2.4,ink)
        })
        for(const x of [-168,168]) L([x,-258,x,-562],ink,5)
        R(-244,-334,488,142,paper,11,ink,5)
        R(-237,-328,474,128,null,7,ink,2)
        T('Urologie',0,-271,57,ink,'Kalam')
        R(-90,-262,180,51,gold,4)
        T('2028',0,-220,47,ink,'monospace')
        if(slam>.18){
          G(0,-82,-.03,.82+slam*.18,()=>{
            R(-131,-65,262,107,gold,5,ink,4)
            T('2025',0,22,82,ink,'Kalam')
            L([-92,34,98,30],ink,3)
          },e(2.67,2.97))
        }
      })
      G(0,0,0,1,()=>{seq(8,i=>G(0,-87,i*.624+(i>3?1.248:0),1,()=>L([0,157,0,219+rand(i)*56],ink,4)))},e(2.96,3.06)*(1-e(3.09,3.44)))
    })
    // The halted stride knocks the contract free
    const x=119+59*rush-10*recoil,y=413+43*rush+15*recoil,k=1.3+.23*rush+.45*after
    const act=t<2.8?'walk':t<3.96?'shock':'sigh',pose={
      armR:[18+16*wave(1)*(1-rush)+17*recoil,69+52*recoil],
      armL:[-14-6*wave(.91)*(1-rush)-3*recoil,-3],gestureR:t<3?'paper':'palm',look2:[.78,-.7+1.6*after],headTilt:-8+14*after,
      torsoLean:5-12*recoil+13*after
    }
    const actor=A.actor(0,x,y,k,1,act,pose)
    const fly=clamp((t-3)/1.13)
    G(actor.handR[0]+63+93*Math.sin(Math.PI*fly)-184*fly*fly,actor.handR[1]-45+108*Math.sin(Math.PI*fly)+671*fly*fly,-.18+.08*wave(1.2)+fly*fly*4.4,1+fly*.32,()=>{
      R(-71,-91,145,194,paper,5,ink,4)
      T('Vertrag',0,-56,26,ink,'Kalam')
      L([-55,-47,53,-47],ink,2)
      seq(6,i=>L([-55,-27+i*12,56-rand(i)*32,-27+i*12],i===3?gold:ink,i===3?7:2))
      P('M-49 61Q-32 19 -38 77Q2 41 -17 71Q18 59 51 64',null,ink,2)
    })
    if(t<3.20||A.preflight)A.actor(0,x,y,k,1,act,{...pose,only:'handR'})
    seq(13,i=>{
      const f=clamp((t-2.85-rand(i)*.27)/1.45)
      G(251+(rand(i)*890-445)*f,247+f*(rand(i+9)*395-455)+780*f*f,f*14+rand(i)*2,Math.sin(Math.PI*f),()=>{
        P('M-2 -12L7 -7L3 15L-6 10Z',i%3?paper:gold,ink,1.4)
      })
    })
  }
}
