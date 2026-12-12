// Un coude par bras. Le repère de la main est celui de Persona, calculé après
// respiration, pivot du tronc et orientation, y compris dans les plans inversés.
function playRole(ep,d,p,t,i,x,y,k=2,facing=1,act='idle',opts={}) {
  const who=ep.cast[i];
  if(!who)throw Error('Rôle '+i+' absent du dossier '+d.n);
  const seed=Number(d.n)*43+i*7, time=t+seed*.461;
  const breath=sin(time*2.7), accent=sin(time*4.8), enter=smooth(p/.24);
  const gesture=sin(PI*smooth((p-.1)/.82))**2;
  const nod=sin(p*PI*4)*gesture, blink=clamp(1-abs((time%3.61)-1.4)/.109);
  const speak=clamp(.24+.53*sin(t*19.4)+.26*sin(t*30))*clamp(6*sin(PI*p));
  const pose={view:'three-quarter',look2:[.78+.1*accent,.04],armL:[-11+breath,8],armR:[11-breath,-8]};
  let item=null;
  switch(act){
    case 'idle': break;
    case 'walk':Object.assign(pose,Persona.Pose.walk(t*.99+i*.1));break;
    case 'speak':case 'explain':
      Object.assign(pose,{talk:speak,headTilt:-1+nod*4,gestureR:'palm',armR:act==='explain'?[23+13*gesture,65+24*gesture+7*accent]:[15+6*gesture,26+35*gesture+4*accent]});break;
    case 'shock':
      Object.assign(pose,{expr:'shock',torsoLean:-6*enter,armL:[-15-7*gesture,-9],armR:[25+12*gesture,30+53*enter],gestureR:'palm',headTilt:-6*enter+3*gesture});break;
    case 'nod':case 'listen':
      Object.assign(pose,{expr:act==='nod'?'calm':'focused',torsoLean:2+2*gesture,headTilt:3+nod*(act==='nod'?8:3)});break;
    case 'think':
      Object.assign(pose,{expr:'focused',headTilt:7*enter,look2:[.5,-.4+.68*enter],armR:[1,-131+3*breath],gestureR:'loose'});break;
    case 'sad':
      Object.assign(pose,{expr:'sad',look2:[.26,.87],torsoLean:4,headTilt:6+6*enter});break;
    case 'phone':
      // Raccourci dans le plan de la joue. La paume reste du côté de l'écouteur.
      Object.assign(pose,{talk:speak,headTilt:-4+3*nod,armR:[87+6*enter,104+11*enter],gestureR:'hold'});item='phone';break;
    case 'stop':
      Object.assign(pose,{expr:'worried',headTilt:-2,armR:[47+10*enter,52+40*enter+3*accent],gestureR:'palm'});break;
    case 'point':case 'reach':
      Object.assign(pose,{expr:'focused',armR:act==='point'?[42+25*enter,35-7*enter+5*accent]:[24+25*enter,36-11*enter+4*breath],gestureR:act==='point'?'point':'palm',torsoLean:2+3*gesture});break;
    case 'read':case 'hold':
      Object.assign(pose,{expr:'focused',armR:[26+5*gesture,act==='read'?99+4*accent:50+5*breath],headTilt:act==='read'?10+3*nod:1,look2:act==='read'?[.68+.21*accent,.94]:[.67,.1]});
      item=act==='read'?'sheet':'folder';break;
    case 'write':
      Object.assign(pose,{expr:'focused',headTilt:13,torsoLean:5,look2:[.58,.89],armR:[19+2*sin(12*t),32+4*sin(13*t)]});item='pen';break;
    default: throw Error('Geste inconnu '+act);
  }
  if(opts.item!==undefined)item=opts.item;
  const a={...who,...pose,blink,...opts,paintHand:window.paintHand8,seed,facing};
  if(item) a.gestureR=item==='pen'||item==='phone'?'hold':'paper';
  a.headTilt=(a.headTilt||0)+1.4*breath;
  a.torsoLean=(a.torsoLean||0)+.59*cos(time*2.8);
  const base=y+363*k-2.6*breath;
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');
  const anchors=Persona.person(g,a);
  const layer=only=>{if(only)Persona.person(g,{...a,only});return group(x,base,k,0,g.innerHTML)};
  const map=([xx,yy])=>[x+k*xx,base+k*yy];
  const r={svg:layer(),layer,handR:map(anchors.handR),handL:map(anchors.handL),head:map(anchors.head)};
  if(item){
    const [hx,hy]=r.handR;
    const sc=k*(opts.itemScale??({pen:.32,phone:.34,folder:.4,bag:.42}[item]||.42));
    const delta=({phone:[-11,-38,7],pen:[-2,-15,-31+5*accent],folder:[49,2,-9],bag:[0,70,1]})[item]||[52,-51,9+accent];
    r.svg+=prop(item,hx+facing*delta[0]*sc,hy+sc*delta[1],sc,facing*delta[2])+layer('handR');
  }
  return r;
}
function atelier(ep,d,p,t){
  const rig=(...args)=>playRole(ep,d,p,t,...args);
  const e=(a=0,b=1)=>smooth((p-a)/(b-a||1));
  return {d,t,scene:(type,v=0)=>decor(type,v,+d.n,t,p),actor:(...args)=>rig(...args).svg,rig,prop,desk,card,word,group,cam,rect,path,line,circle,seq,I,P,Y,W,G,H,e,pulse:(a=0,b=1)=>sin(PI*e(a,b))};
}
