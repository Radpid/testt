// Grossissement sans rééchantillonnage du dessin de base. On relance le
// dessin vectoriel en haute définition avant d'agrandir la fenêtre du lecteur.
function loupe(canvas,button,redraw) {
  let zoom=1, x=.5, y=.5, drag=null, moved=false;
  const frame=canvas.parentElement;
  const clamp=v=>Math.min(1,Math.max(0,v));
  function place(){
    frame.classList.toggle('zoom',zoom>1);
    canvas.style.transformOrigin=x*100+'% '+y*100+'%';
    canvas.style.transform='scale('+zoom+')';
  }
  function reset(){
    if(zoom===1)return;
    zoom=1;
    canvas.width=720;canvas.height=1280;
    place();button.setAttribute('aria-pressed','false');
    button.title='Agrandir le dessin et déplacer le cadre';
  }
  button.onclick=()=>{
    if(zoom>1)reset();
    else{
      zoom=2.4;x=.5;y=.5;
      canvas.width=1440;canvas.height=2560;
      place();button.setAttribute('aria-pressed','true');
      button.title='Revenir au plan entier';
    }
    redraw();
  };
  canvas.addEventListener('pointerdown',e=>{
    moved=false;
    if(zoom===1)return;
    canvas.setPointerCapture(e.pointerId);
    drag={x,y,px:e.clientX,py:e.clientY,id:e.pointerId};
  });
  canvas.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.px,dy=e.clientY-drag.py;
    if(Math.hypot(dx,dy)>3)moved=true;
    if(!moved)return;
    x=clamp(drag.x-dx/frame.clientWidth/(zoom-1));
    y=clamp(drag.y-dy/frame.clientHeight/(zoom-1));
    place();
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null});
  canvas.addEventListener('click',e=>{if(moved){moved=false;e.stopImmediatePropagation()}},true);
  button.onkeydown=e=>{
    if(zoom===1||!e.key.startsWith('Arrow'))return;
    e.stopPropagation();e.preventDefault();
    x=clamp(x+(e.key==='ArrowRight')*.09-(e.key==='ArrowLeft')*.09);
    y=clamp(y+(e.key==='ArrowDown')*.09-(e.key==='ArrowUp')*.09);
    place();
  };
  return reset;
}
