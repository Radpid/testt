// Les matières reprennent les gris et les hachures de serie/lib/persona.js.
// Les membres sont encrés autour des mêmes repères que les prises de main.
function matierePersona(c,A,role) {
  const {G,P,C,rand}=A
  const dr=role==='medecin',pull=role==='fermier'||role==='amie',av=role==='mandataire',robe=role==='juge',soin=role==='infirmiere'||role==='aide'
  const ink='#1c1a1c',Y='#f8ce4e',teinte=dr?0:pull?2:av||robe?3:role==='infirmiere'?1:2
  const tons=[['#ffffff'],['#e1e1dc','#a1a19b',10.6,2.1],['#cfcfca','#77776f',10.1,2.35],['#4a4a46',ink,9.3,2.45]]
  function trait(d,w=3,col=ink){
    const path=typeof d==='string'?new Path2D(d):d
    c.strokeStyle=col;c.lineWidth=w;c.stroke(path)
    c.save();c.transform(1.002,.003,-.002,1.003,1.2,-1.7)
    c.lineWidth=.85;c.globalAlpha*=.68;c.stroke(path);c.restore()
  }
  function toile(d,mat=teinte,linewidth=3.8,h=510,w=130){
    const [base,hatch,step,weight]=tons[mat]
    const path=typeof d==='string'?new Path2D(d):d
    c.fillStyle=base;c.fill(path)
    if(hatch){
      c.save();c.clip(path)
      c.beginPath()
      for(let j=0;j<(h+2*w+120)/step;j++) {
        const y=(j-Math.ceil((w+65)/step))*step
        c.moveTo(-w,y+w+rand(j)*1.8)
        c.quadraticCurveTo(-w*.1,y+w*.11+rand(j+1)*4,w,y-w+rand(j+2)*2)
      }
      c.lineWidth=weight;c.strokeStyle=hatch;c.stroke();c.restore()
    }
    if(linewidth)trait(path,linewidth)
  }
  return {ink,Y,dr,pull,av,robe,soin,teinte,trait,toile}
}

function cou(c,A,role,t,hx,hy,state){
  const {trait,toile}=matierePersona(c,A,role)
  const {cos,sin}=Math,u=state.tilt||0,k=state.headScale||1
  const p=(x,y)=>[hx+k*(x*cos(u)-y*sin(u)),hy+k*(x*sin(u)+y*cos(u))]
  c.save();c.lineJoin=c.lineCap='round'
  const gauche=p(-29,14),droite=p(15,24)
  toile('M'+gauche+' Q-23 89 -36 119 L15 175 L44 115 Q27 94 '+droite+'Z',0,3.8)
  c.restore()
}

function costume(c,A,role,t,state){
  const {G,C,P,E,R,L}=A
  const {ink,Y,dr,pull,av,robe,soin,teinte,trait,toile}=matierePersona(c,A,role)
  const {sin,cos}=Math
  c.save();c.lineJoin=c.lineCap='round'
  const lean=state.lean||0,slip=state.swing||0
  const pendule=.012*sin(4.1*t)+.07*slip-.7*lean
  const marche=role==='fermier'&&t>=5.25&&t<=9.81
  // Inverse de la rotation du tronc pour maintenir les pieds en place.
  if(!marche){
    const pantalon=dr||soin?1:3
    const a=sin(lean),b=cos(lean)
    const phase={fermier:.03,medecin:1.13,amie:2.6,juge:2.1,mandataire:.77,infirmiere:.54,aide:1.58}[role]
    const levage=261*(1-b)-2.3*sin(t*2.88+phase)
    for(const dir of [1,-1]){
      const x=dir*43,px=dir*62+261*a,py=883-levage
      G(x,385,0,1,()=>{
        const tx=b*px+a*py-x,ty=-a*px+b*py-385
        // Une légère flexion accompagne le transfert du poids sur la jambe proche.
        const coude=dir*3+9.5+17*slip*slip+1.6*sin(t*2.88+phase)
        const genou=tx*.52+coude
        const membre='M-39 4 Q-58 57 '+(genou-39)+' 221 Q'+(genou-39)+' 244 '+(genou-36)+' 262 L'+(tx-31)+' '+ty+
          ' q30 5 64 0 L'+(genou+36)+' 263 Q'+(genou+41)+' 245 '+(genou+40)+' 222 Q43 64 41 7Z'
        toile(membre,pantalon,4,557,Math.max(138,Math.abs(tx)+59))
        G(tx,ty,-lean,1,()=>{
          P('M-29 -2 L-32 19 Q-36 37 -23 38 L65 38 Q85 30 63 13 Q56 7 28 3 L28 -2Z',ink,ink,3.4)
          trait('M-24 30 Q31 34 63 29',1.8,'#cfcfca')
          trait('M36 8L29 16 M47 10 L42 19',2,'#f7f7f1')
        })
      })
    }
  }
  const hem=marche?366:robe?674:dr?502:av?447:415
  const b=role==='amie'||role==='infirmiere'?87:92
  const w=robe?137:dr?104:av?98:94
  const body='M-42 105 Q-98 109 -96 163 Q-92 240 -'+b+' 303 Q-'+b+' 354 -'+w+' '+hem+
    ' Q-38 '+(hem+7)+' 12 '+(hem+6)+' Q52 '+(hem+5)+' '+w+' '+hem+
    ' Q'+b+' 341 '+b+' 287 Q101 247 93 164 Q90 118 36 105 Q10 129 -42 105 Z'
  toile(body,teinte,4.1,hem+20,w+13)
  if(pull){
    toile('M-39 91 Q8 101 36 92 Q49 101 43 122 Q16 139 -43 119 Q-49 99 -39 91Z',teinte,3.4,140)
    trait('M-22 98 L-26 122 M-4 98L-6 125 M11 101L10 125 M27 98L29 121',2.2,'#55554f')
    trait('M-93 '+(hem-18)+' Q0 '+(hem-8)+' 93 '+(hem-19),2.9,'#55554f')
  }
  if(dr||av){
    toile('M-30 106 Q5 119 35 108 L23 242Z',dr?1:0,3.5,258)
    if(av)toile('M-3 116 L24 114 L20 134 L28 193 L18 225 L6 196 L8 136Z',2,2.86,226)
    else toile('M-18 113 L14 154 L31 110 Q13 118 -18 113Z',0,3.3)
    const col=av?'#171619':ink
    toile('M-30 101 L-57 167 L20 242 Z',teinte,3.7,258)
    toile('M37 105 L70 168 L23 242 Z',teinte,3.7,258)
    trait('M21 242 Q25 326 23 '+(hem+4),3.7,col)
    C(45,309,6.1,ink)
    if(dr){
      C(46,386,5.9,ink)
      trait('M-65 387 L-15 389',3.3)
      if(t>=20.73&&t<=25.7){c.restore();return}
      // Le pavillon pend au tube souple, avec un léger retard au recul.
      const x=-15-97*sin(pendule),y=248-9*pendule*pendule
      trait('M-29 102 Q-31 147 -20 180 Q-13 212 '+x+' '+y,6.5,'#3a3a37')
      trait('M37 109 Q64 137 47 191',6.2,'#3a3a37')
      E(x,y,16,16.3,'#cfcfca',.05,ink,4)
      E(x-.65,y+.3,15.2,16.4,null,-.12,ink,1.5)
    }
  }
  if(soin){
    toile('M-19 108 L17 178 L40 107 Q15 123 -19 108Z',0,3.4)
    trait('M-47 217 L-44 256 Q-26 260 4 257 L3 216',3.1)
    G(-24,214,pendule,1,()=>{
      R(-23,0,46,26,Y,3.5,ink,3.3)
      trait('M-3 5 V20 M-11 13 H5',4.4)
    })
  }
  if(robe){
    toile('M-29 105 L17 154 L44 106 Q15 120 -29 105Z',0,3.5)
    G(17,151,pendule*.52,1,()=>toile('M-14 -6 L15 -5 L21 77 L0 96 L-22 77Z',0,3.4))
  }
  c.restore()
}

// Le trait de contour est commun aux deux parties de chaque manche,
// y compris au moment où le coude se replie complètement.
function manche(c,A,role,t,s,elbow,wrist,other){
  const {G}=A
  const {ink,teinte,trait,toile,soin,robe,dr,pull,av}=matierePersona(c,A,role)
  const {hypot,atan2,cos,sin}=Math
  const x=elbow[0]-s[0],y=elbow[1]-s[1]
  const angle=atan2(y,x),h=hypot(x,y)
  const dx=wrist[0]-elbow[0],dy=wrist[1]-elbow[1]
  const phi=atan2(dy,dx),r=hypot(dx,dy)
  const delta=atan2(sin(phi-angle),cos(phi-angle))
  c.save();c.lineJoin=c.lineCap='round'
  G(s[0],s[1],0,1,()=>{
    function piece(d,x,y,theta){
      const shape=new Path2D()
      shape.addPath(new Path2D(d),new DOMMatrix([cos(theta),sin(theta),-sin(theta),cos(theta),x,y]))
      return shape
    }
    const l=soin?h*.64:h
    const forme=soin?
      'M0 -32 C-42 -34 -44 34 0 34 L'+l+' 33 Q'+(l+5)+' 13 '+(l+1)+' -33Z':
      'M1 -32 C-42 -34 -45 34 1 34 Q'+(.4*l)+' 35 '+l+' 27 C'+(l+36)+' 25 '+(l+34)+' -28 '+l+' -28 Q'+(l*.35)+' -30 1 -32Z'
    const haut=piece(forme,0,0,angle)
    const large=robe?36:soin?18:22
    const bas=piece('M1 -26 C-36 -27 -36 27 1 27 Q'+(.46*r)+' '+(.5*(27+large))+' '+r+' '+large+
      ' Q'+(r+2)+' 0 '+r+' '+(-large)+' Q'+(.4*r)+' '+(-.54*(26+large))+' 1 -26Z',x,y,phi)
    const peau=soin?piece('M0 22 L'+h+' 22 Q'+(h+44)+' 0 '+h+' -23 L0 -22Z',0,0,angle):null
    // Le même masque contient les deux os : aucune pastille au milieu de l'articulation.
    const bord=new Path2D()
    bord.addPath(peau||haut);bord.addPath(bas)
    trait(bord,7.3)
    toile(bord,soin?0:teinte,0,310,310)
    if(soin)toile(haut,teinte,3.7,139,145)
    else{
      if(Math.abs(delta)>.75)G(x,y,phi,1,()=>{
        const side=delta>0?1:-1
        trait('M7 '+(side*16)+' Q15 '+(side*12)+' 20 '+(side*5),2.1,robe||av?'#9a9a94':'#55554f')
      })
      G(x,y,phi,1,()=>{
        if(dr||pull||av)trait('M'+(r-17)+' -22 Q'+(r-13)+' 0 '+(r-17)+' 22',2.8,ink)
        if(av)toile('M'+(r-14)+' -22 L'+r+' -22 L'+r+' 22 L'+(r-14)+' 22Z',0,2.8)
      })
    }
  })
  c.restore()
}
