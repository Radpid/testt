export default {
  name:'Le tour de l’alliance',
  art:'Gravure architecturale et orfèvrerie',
  pitch:'Une alliance roule du portail de l’hôpital au fronton de la cour et vient entourer le badge du médecin, dix ans plus tard.',
  colors:['#FCFCF7','#F8CE4E','#1C1A1C','#a8a8a1'],
  cues:[.19,.54,1.22,1.76,2.1,2.48,2.88,3.37,3.86,4.55],
  draw(c,t,A){
    const {R,C,E,P,L,T,G,Q,e,rand,seq,pop,wave,m}=A
    const paper='#FCFCF7',sun='#F8CE4E',ink='#1C1A1C',sage='#a8a8a1',milk='#e6e5df'
    const reset=e(4.32,4.93),read=pop(.12,1.18)-e(3.29,4.26),travel=e(1.47,3.34)-reset,place=pop(3.21,4.25)-reset
    const etch=(x,y,n,gap,l,a,k=1)=>G(x,y,a,k,()=>seq(n,i=>L([i*gap,0,i*gap+6,l-4*rand(i)],sage,.96)))
    function column(x,y){
      G(x,y,0,1,()=>{
        R(-41,-10,82,749,paper,27,ink,3)
        seq(6,i=>R(i*12-33,49,7,623,null,5,sage,1.5))
        seq(3,i=>{
          let w=140-i*15
          R(-w/2,-19+i*17,w,18,i%2?milk:paper,4,ink,2)
          R(-w/2,702-i*12,w,13,i%2?milk:paper,2,ink,2)
        })
        for(let i of [-1,1])G(41*i,25,0,[i,1],()=>{
          P('M-28 1C-11 -29 34 -15 26 7C15 32 -14 24 -7 5Q-4 -1 8 6',null,ink,3)
          C(6,7,4,sun,ink)
        })
      })
    }
    function rose(x,y,k){
      G(x,y,.04*wave(.4),k,()=>{
        C(0,0,139,paper,ink,4)
        C(0,0,129,null,ink,2)
        seq(12,i=>G(0,0,i*Math.PI/6,1,()=>{
          P('M0 0Q-48 -92 -4 -122Q40 -105 0 0',i%3===0?sun:milk,ink,2)
          E(-2,-93,9,16,paper,0,ink)
          L([0,-19,-2,-66],ink,2)
        }))
        C(0,0,32,paper,ink,2);C(0,0,21,sun,ink,3)
      })
    }
    R(0,0,540,960,paper)
    G(270-740*travel,0,0,1,()=>{
      seq(65,i=>{
        let x=i*28-340
        L([x,792,x,30+rand(i)*140],milk,1.6)
      })
      // Two nested pointed arches.
      for(let i of [-1,1])G(0,0,0,[i,1],()=>{
        P('M0 28Q235 153 240 379L244 815L278 815V-15H0Z',milk,ink,5)
        P('M0 70Q200 190 207 379L207 767',null,ink,2.4)
        P('M0 55Q213 176 219 367',null,ink,5)
        column(268,259)
        rose(149,299,.28)
        etch(254,152,11,4,66,.4)
      })
      rose(0,239,.87)
      C(0,239,35,paper,ink,3)
      R(-23,232,46,14,ink);R(-7,216,14,46,ink)
      G(0,0,0,1,()=>{
        c.clip(new Path2D('M-250 296H257V822H-250Z'))
        A.actor(0,-24,465+9*read,1.56,1,'read',{p:read,expr:read>.5?'worried':'calm',headTilt:13*read,look2:[.4,.74*read],item:null,armR:[18+10*read,35+15*read],armL:[-4,9]})
        G(3,1101-379*read,-.12+wave(1)*.025,1,()=>{
          R(-158,-122,316,280,paper,1,ink,4)
          R(-139,-79,274,19,sun)
          T('Kündigung',0,-56,42,ink,'serif')
          seq(8,i=>R(-133,-27+i*15,(i%3===2?118:204)+rand(i)*32,4,sage))
          P('M14 109Q68 48 30 111Q13 127 70 99L53 110L120 101',null,ink,3)
        })
      })
      R(307,388,126,409,paper,4,ink,2)
      seq(3,i=>rose(368,445+i*134,.37))
      G(740,0,0,1,()=>{
        R(-315,196,630,631,paper,2,ink,4)
        P('M-335 189L0 33L335 189Z',milk,ink,5)
        P('M-268 176L0 57L268 176Z',paper,ink,2)
        L([-332,213,330,213],ink,5)
        seq(39,i=>R(i*16-309,195,9,13,milk,0,ink,1))
        G(0,135,.13*wave(.8),1,()=>{
          L([-74,-17,74,-17],ink,4)
          for(let side of [-1,1])G(side*69,-17,-.13*wave(.8),1,()=>{
            P('M-27 31L0 0L27 31Z',null,ink,2)
            P('M-29 31H29Q0 68 -29 31',sun,ink,2)
          })
        })
        L([0,91,0,162,-26,162,28,162],ink,5)
        C(0,90,6,sun,ink,2)
        for(let side of [-1,1]){
          column(249*side,247)
          etch(126*side,283,14,5,442,.02)
        }
        A.actor(0,-19,448-29*place,1.82,-1,'nod',{p:place,expr:place>.38?'smile':'focused',look2:[.4,.51-.55*place],armR:[26,92*place],armL:[-19,126*place],item:null})
        G(19,695-68*place,-.1+.12*place,.02+place*.97,()=>{
          R(-61,-39,122,87,paper,8,ink,3)
          R(-21,-47,42,14,milk,3,ink,2)
          R(-48,-2,32,12,sun);R(-38,-12,12,32,sun)
          T('Dr.',21,15,34,ink,'serif')
        })
      })
      R(-366,802,1453,218,paper,0,ink,4)
      R(-371,815,1450,9,milk,0,ink,2)
      seq(11,i=>G(i*74,848,0,1,()=>{
        let major=i===0||i===10
        R(-2,-22,4,major?37:16,ink)
        if(major)T(2009+i,0,77,64,ink,'serif')
        else C(0,37,8,i/10<=travel?sun:milk,ink,2)
      }))
      L([-307,946,1098,946],ink,3)
    })
    // The band rolls exactly half a turn as it crosses the decade.
    let x=269+21*place+7*wave(.6),y=578+53*place-37*Math.sin(travel*3.14)
    G(x,y,travel*Math.PI,.99-.62*place,()=>{
      C(0,0,213,null,ink,31)
      C(0,0,213,null,sun,24)
      C(0,0,205,null,paper,5)
      seq(70,i=>G(0,0,i*Math.PI/35,1,()=>L([1,-219,-2,-214],ink,1.6)))
      G(0,0,2.6*wave(.2),1,()=>P('M-15 -210L54 -221L74 -210L24 -206Z',paper))
    })
    G(x+163,y+139,.12*wave(.6),.5+place*.6,()=>{
      P('M-99 -84L-92 -113L-85 -84L-58 -77L-85 -71L-92 -48L-99 -71L-127 -77Z',sun,ink,2)
    },place)
  }
}
