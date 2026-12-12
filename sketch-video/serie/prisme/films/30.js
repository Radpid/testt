export default {
  name:'Le compteur fantôme',
  art:'Dessin industriel, compteurs à volets',
  pitch:'La pompe de dialyse entraîne un chapelet de minutes vers un deuxième compteur qui révèle la majoration.',
  colors:['#f8f8f5','#F8CE4E','#21211f','#adada7'],
  cues:[.34,.83,1.44,1.82,2.38,2.89,3.38,3.54,3.87,4.36],
  draw(c,t,A){
    const {R,C,E,P,L,T,G,Q,e,rand,seq,pop,wave,m}=A
    const paper='#f8f8f5',gold='#F8CE4E',ink='#21211f',fog='#adada7',nickel='#dfdfda'
    const push=e(.76,1.57)-e(2.07,2.69),engage=e(1.47,1.64)-e(4.44,4.82),open=pop(1.69,2.64)-e(4.35,4.95)
    const zoom=e(2.35,3.89)-e(4.32,4.91),read=e(3.21,3.98)-e(4.39,4.99)
    R(0,0,540,960,paper)
    const inlet=(x,y)=>G(x,y,0,1,()=>{
      C(0,0,12,nickel,ink,2);C(0,0,7,paper,ink,2);C(0,0,3,ink)
    })
    function meter(x,y,w,txt,anim){
      G(x,y,0,1,()=>{
        R(0,0,w,91,ink,8)
        let a=(w-14)/6
        seq(6,i=>G(7+a*i,8,0,1,()=>{
          R(0,0,a-3,75,paper,5)
          const u=anim?e(2.25+i*.186,2.76+i*.186)-e(4.44,4.87):1
          G(0,0,0,1,()=>{
            c.clip(new Path2D('M0 0H'+(a-3)+'V75H0Z'))
            let n=Math.round(3+rand(i)*6),v=+txt[i]
            if(Number.isFinite(v)&&txt[i]!==' '){
              for(let j=0;j<=n;j++){
                if(Math.abs(u*n-j)>1) continue
                T(j===n?v:(10+v+j-n)%10,(a-3)*.5,53+(j-u*n)*75,43,ink,'monospace')
              }
            }else T(txt[i],(a-3)*.5,50,32,ink,'monospace')
          })
          L([1,38,a-3,38],ink,1.2)
          R(2,39,a-7,5,'#30303022')
        }))
      })
    }
    G(-96*zoom,-204*zoom,.013*wave(.4),1+.27*zoom,()=>{
      R(-45,-60,725,746,'#fff',8,fog,2)
      seq(8,i=>L([i*114-90,-10,i*114-90,683],nickel,1.3))
      seq(4,i=>L([-85,151+i*170,637,151+i*170],nickel,1.3))
      seq(49,i=>L([-300+i*20,1068,-90+i*20,714],nickel,1.7))
      E(344,906,225,38,'#d0d0ca99')
      // Tube, fluid bag and suspended dialyser.
      R(95,-94,8,491,paper,4,ink,3)
      P('M34 79Q18 32 71 42H257',null,ink,6)
      G(43,75,.035*wave(.6),1,()=>{
        P('M-16 -5L22 -5L39 26L39 141L13 167H-11L-35 142L-33 20Z',paper,ink,3)
        R(-23,46+8*wave(.2),53,88-8*wave(.2),nickel,8)
        R(-7,161,19,23,paper,3,ink,3)
        seq(6,i=>L([9,39+i*16,22,39+i*16],ink,1.4))
        P('M2 183C-15 283 51 325 133 230',null,ink,3)
      })
      // Cabinet on casters.
      for(let x of [251,474]){
        R(x-10,833,25,48,nickel,4,ink,3)
        C(x,883,24,ink);C(x,883,14,paper,ink,2);C(x,883,5,fog)
      }
      R(170,79,367,775,nickel,44,ink,4)
      R(147,68,367,769,paper,40,ink,4)
      seq(44,i=>L([519,154+i*14,535,140+i*14],fog,1.5))
      seq(8,i=>R(374,777+6*i,87,2,ink))
      R(162,86,336,299,'#fff',34,ink,2)
      G(325,231,0,1,()=>{
        C(0,0,126,paper,ink,4)
        C(0,0,115,nickel,ink,2)
        C(0,0,93,paper,ink,2)
        seq(60,i=>G(0,0,i*Math.PI/30,1,()=>L([0,-114,0,i%5?-109:-100],ink,i%5?1:3)))
        G(0,0,Math.PI*(.4*t+2*e(1.5,3.67)),1,()=>{
          seq(3,i=>G(0,0,i*2.0944,1,()=>{
            P('M-17 0L-21 -61Q0 -114 21 -61L17 0Z',paper,ink,2)
            C(0,-65,18,gold,ink,3);inlet(0,-65)
          }))
          C(0,0,33,paper,ink,2)
          G(0,0,t*8,1,()=>L([-14,0,14,0],ink,3))
        })
      })
      seq(3,i=>inlet(475,135+36*i))
      R(175,396,321,132,paper,10,ink,2)
      meter(185,413,301,'129h24',false)
      G(190,636,0,1,()=>{
        R(-17,-104,324,235,nickel,18,ink,3)
        seq(28,i=>L([-10+i*11,-90,2+i*11,-78],fog,1.5))
        R(-13,-71,129,77,paper,11,ink,2)
        T('40 %',53,-20,35,ink,'monospace')
        G(221,-30,0,[1-push*.12,1-push*.12],()=>{
          C(0,0,46,paper,ink,3);C(0,0,37,engage>.5?gold:paper,ink,2)
          T('+',0,17,58,ink,'monospace')
        })
        R(-7,22,301,96,ink,5)
        G(0,0,0,1,()=>{
          c.clip(new Path2D('M-11 20H303V118H-11Z'))
          meter(-7,132-open*109,301,'+38h49',true)
        })
        G(0,20,0,[1,Math.max(0,1-open)],()=>{
          R(-9,0,306,96,paper,7,ink,2)
          seq(2,i=>R(99,40+i*7,87,4,fog,2))
        })
        G(0,0,0,1,()=>{
          R(121,-50,65,41,gold,7)
          T('30%',154,-20,26,ink,'monospace')
        },engage)
      })
      // Minutes leave the pump and collect at the new counter.
      const hose='M406 272C539 165 449 559 548 523Q590 614 517 652Q496 661 485 691'
      P(hose,null,ink,15);P(hose,null,paper,10)
      c.setLineDash([6,14]);c.lineDashOffset=-t*72-engage*81
      P(hose,null,gold,8);c.setLineDash([])
      G(415,596,0,1,()=>seq(8,i=>G(0,0,i*Math.PI/4,1,()=>L([0,-51,0,-68],ink,3))),e(1.34,1.58)-e(1.65,1.93))
      G(97+72*push,480+13*push,.025-.04*push,1,()=>{
        A.actor(0,0,0,1.23,1,'point',{p:push,expr:read>.5?'smile':'focused',look2:[.7,.1+.7*zoom],headTilt:7*zoom,
          armR:[6+61*push,4+19*push],armL:[-28,42],gestureR:'point',torsoLean:9*push})
      })
    })
  }
}
