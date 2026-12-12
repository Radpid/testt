// La distribution historique de l'épisode 10. Les modèles et les traits sont
// ceux de Persona. Le SVG en mémoire sert uniquement de liste de tracés.
const distributionAkte={
 medecin:['man','shortcurly','grey','short',true,1001],
 fermier:['oldman','crown','blond','none',false,1002],
 amie:['oldwoman','longwave','brown','none',true,1003],
 mandataire:['man','bald','blond','none',true,1005],
 juge:['oldwoman','bun','brown','none',false,1008],
 infirmiere:['woman','longwave','dark','none',false,1009],
 aide:['man','short','dark','none',false,1015]
}
const teteAkte=document.createElementNS('http://www.w3.org/2000/svg','svg')
function portrait(c,A,role,t,s){
 const [look,hair,hairTone,beard,glasses,seed]=distributionAkte[role]
 const tour=Math.max(0,Math.min(1,s.turn)),peur=s.tension||0,accent=s.brow||0,parle=Math.min(.91,s.talk)
 const mouth=s.smile>.26?'smile':accent>.86&&peur>.29&&parle<.17?'o':peur>.72?'frown':accent<-.32?'tight':s.smile>.1?'smallsmile':'soft'
 Persona.head(teteAkte,{look,hair,hairTone,beard,glasses,seed,neck:false,
    view:'three-quarter',facing:1,blush:false,expr:'neutral',mouth,talk:parle,blink:s.blink,
    jeu:{tour,peur,accent,squint:s.squint||0},look2:[s.lookX*.9,s.lookY*.85]})
 // L'orientation est déjà appliquée dans acteur. Les traits animés de Persona
 // sont directement convertis en courbes de Bézier à la résolution de sortie.
 c.save();c.scale(1.71,1.71)
 for(const node of teteAkte.querySelectorAll('path,line,ellipse,circle,rect')){
   const a=k=>node.getAttribute(k)
   const f=a('fill'),v=a('stroke')
   let path
   if(node.localName==='path')path=new Path2D(a('d'))
   else{
     path=new Path2D()
     if(node.localName==='line'){path.moveTo(+a('x1'),+a('y1'));path.lineTo(+a('x2'),+a('y2'))}
     if(node.localName==='ellipse')path.ellipse(+a('cx'),+a('cy'),+a('rx'),+a('ry'),0,0,tau)
     if(node.localName==='circle')path.arc(+a('cx'),+a('cy'),+a('r'),0,tau)
     if(node.localName==='rect')path.rect(+a('x'),+a('y'),+a('width'),+a('height'))
   }
   if(a('opacity')){c.save();c.globalAlpha*=+a('opacity')}
   if(f&&f!=='none'){c.fillStyle=f;c.fill(path)}
   if(v&&v!=='none'){c.strokeStyle=v;c.lineWidth=+a('stroke-width')||1;c.stroke(path)}
   if(a('opacity'))c.restore()
 }
 c.restore()
}
