export default {
  name:'Dans la trame du contrat',
  art:'Broderie au fil jaune',
  pitch:'Sur le foulard d’une infirmière, une fleur se brode fil à fil tandis que l’or du salaire se dévide en clause de contrat.',
  colors:['#302f2e','#fffef9','#F8CE4E','#71716d'],
  cues:[.27,.68,1.52,2.1,2.83,3.54,4.41],
  draw(c,t,A){
    const {R,C,E,P,L,T,G,Q,S,e,rand,seq,pop,wave}=A
    const navy='#302f2e',sun='#F8CE4E',ivory='#fffef9',deep='#71716d',dark='#292929',mouth='#1c1c1c'
    let bow=e(.2,1.83)-e(2.86,4.69),wind=wave(.4),swap=e(1.05,2.88)-e(4.09,4.97)
    R(0,0,540,960,'#f8f8f4')
    const sew=(p,col,w=2,spd=0)=>{
      c.setLineDash([6,3]);c.lineDashOffset=spd
      P(p,null,col,w);c.setLineDash([])
    }
    const flower=(x,y,r,i)=>G(x,y,i+wave(.2,i)*.25,r,()=>{
      seq(8,j=>G(0,0,j*Math.PI/4,1,()=>{
        P('M0 0Q-25 -14 0 -45Q24 -21 0 0',j%2?ivory:sun,navy,1.8)
        L([0,-10,0,-36],ivory,2);L([5,-15,6,-25],deep,1.4)
      }));C(0,0,12,navy,sun,2);C(0,0,5,ivory)
    })
    seq(13,i=>G(270,352,i*.39-.72+.031*wind,1,()=>{
      P('M-16 -339L0 -500L16 -339L0 -310Z',sun)
      L([0,-353,0,-419],mouth,4);C(0,-510,6,sun)
    }))
    C(270,357,304,ivory,navy,3)
    c.setLineDash([2,5]);C(270,357,292,null,sun,9);c.setLineDash([])
    A.actor(0,259,346,3.55,-1,'listen',{hide:['head'],armR:[-9,24],armL:[-17,11]})
    G(280+21*bow,657,-.044-.173*bow,1,()=>{
      const drape='M-202 -308C-256 -480 -177 -591 -60 -605C127 -627 203 -505 206 -335C206 -99 167 -104 256 0Q199 151 3 202Q-100 230 -204 103Q-115 29 -147 -123Z'
      P(drape,ivory,navy,5)
      sew(drape,sun,2)
      P('M-190 -322Q-199 -535 -96 -540Q106 -548 181 -392Q121 -162 -95 -53Q-209 -91 -190 -322',navy)
      G(-55,-330,.09*bow,1,()=>{
        c.clip(new Path2D('M-137 -45Q-145 -184 -76 -211Q32 -206 122 -106Q156 38 55 124L-76 189Q-161 121 -137 -45'))
        R(-170,-226,344,450,ivory)
        A.actor(0,-5,-22,2.48,-1,'sigh',{only:'head',p:bow,expr:bow>.6?'worried':'calm',look2:[.45,.75*bow],headTilt:-5*bow})
      })
      // Embroidered trim winds around the cheek and into the hanging fold.
      P('M-106 -518C10 -585 195 -460 170 -319Q138 -165 -126 -81Q36 -163 87 -329Q68 -430 -106 -518','#e8e8e1')
      // The folded inner edge follows the temple and cups the chin during the nod.
      const opening='M-163 -337Q-166 -442 -105 -452Q12 -468 8 -324C14 -269 -51 -211 -90 -209Q-146 -221 -163 -337Z'
      const hem='M-95 -157Q66 -195 128 -334Q92 -504 -132 -519Q-210 -450 -186 -309Q-171 -191 -95 -157Z'
      P(hem+opening,ivory,navy,3)
      sew('M-164 -268Q-190 -356 -162 -436Q-140 -476 -83 -469Q29 -463 23 -311C18 -243 -54 -186 -89 -186Q-136 -190 -164 -268',sun,3)
      const trim='M-133 -519Q-21 -524 83 -395Q159 -275 -111 -113Q-174 -62 -153 30'
      P(trim,null,deep,13);P(trim,null,sun,6);sew(trim,ivory,3)
      seq(11,i=>flower(130+28*Math.sin(i*.48)-i*i*2.35,-377+i*34,.14+.39*(pop(.075*i,.72+.075*i)-e(3.4+i*.06,4.33+i*.06)),i))
      seq(9,i=>sew('M-190 '+(81+i*8)+'Q-31 '+(-58+i*43+wind*18)+' 230 '+(-47+i*9),i%3===0?sun:navy,2.4,-45*swap))
      G(-172,20,.07*wind,1,()=>{
        P('M-31 -66Q45 21 148 90L72 349L-37 372Q27 137 -31 -66','#e7e7e1',navy,3)
        seq(6,i=>flower(29+32*(i%2),56+48*i,.56,i+22))
      })
    })
    G(363+5*wind,803+15*bow,-.16+.15*wind,1,()=>{
      L([-3,-93,0,6],sun,5);R(-91,-50,182,124,ivory,10,navy,3)
      R(-82,-40,164,103,null,7,navy,2)
      R(-24,-62,48,18,navy,6,sun,3)
      R(-65,2,37,11,deep);R(-52,-11,11,37,deep)
      G(19,12,0,[Math.max(.02,Math.abs(1-swap*2)),1],()=>{
        if(swap<.5){C(0,0,37,sun,mouth,3);T('€',0,22,61,mouth,'serif')}
        else T('§',0,25,81,navy,'serif')
      })
      seq(8,i=>C(19+(33+74*Math.sin(swap*Math.PI))*Math.cos(swap*3+i*.8),12+35*Math.sin(swap*3+i*.8),3*Math.sin(swap*Math.PI),sun))
    })
    c.globalAlpha=.07
    for(let i=0;i<960;i+=3)L([0,i,540,i+14],ivory,1)
    for(let i=-54;i<555;i+=4)L([i,0,i+50,960],navy,1.5)
    c.globalAlpha=1
  }
}
