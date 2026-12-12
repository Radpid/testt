// Cadre logique 540 × 960. Les exports se dessinent directement à la résolution finale.
const clamp=u=>Math.max(0,Math.min(1,u));
const mix=(a,b,u)=>a+(b-a)*u;
function rand(i){
  let x=(Number(i)*1009+1777)|0;
  x=Math.imul(x^(x>>>16),0x7feb352d);x=Math.imul(x^(x>>>15),0x846ca68b);
  return ((x^(x>>>16))>>>0)/4294967296;
}
const seq=(n,fn)=>{for(let i=0;i<n;i++)fn(i)};
function toolkit(c,t){
  const step=(a,b,x=t)=>a===b?+(x>=a):clamp((x-a)/(b-a));
  function paint(fill,stroke,sw,obj){
    if(fill!=null){c.fillStyle=fill;obj?c.fill(obj):c.fill()}
    if(stroke!=null&&sw>0){c.strokeStyle=stroke;c.lineWidth=sw;obj?c.stroke(obj):c.stroke()}
  }
  function gradient(grad,colors){
    colors.forEach((v,i)=>grad.addColorStop(i/Math.max(1,colors.length-1),v));return grad;
  }
  return {
    clamp,rand,seq,m:mix,
    e(a,b,x=t){const u=step(a,b,x);return u*u*(3-2*u)},
    pop(a,b,x=t){const u=step(a,b,x)-1;return 1+2.70158*u*u*u+1.70158*u*u},
    wave:(hz,phase=0)=>Math.sin(Math.PI*2*t*hz+phase),
    R(x,y,w,h,fill,r=0,stroke=null,sw=2){
      c.beginPath();if(r)c.roundRect(x,y,w,h,Math.max(0,r));else c.rect(x,y,w,h);paint(fill,stroke,sw)
    },
    E(x,y,rx,ry,color,rot=0,stroke=null,sw=2){
      c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,Math.PI*2);paint(color,stroke,sw)
    },
    C(x,y,r,color,stroke=null,sw=2){
      c.beginPath();c.arc(x,y,Math.max(0,r),0,Math.PI*2);paint(color,stroke,sw)
    },
    P(path,fill,stroke=null,sw=2){paint(fill,stroke,sw,new Path2D(path))},
    L(v,color,sw=2){
      c.beginPath();c.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)c.lineTo(v[i],v[i+1]);
      paint(null,color,sw)
    },
    T(txt,x,y,size,color,font='sans-serif',weight=800,align='center'){
      c.save();c.font=weight+' '+size+'px '+font;c.textAlign=align;c.textBaseline='alphabetic';c.fillStyle=color;c.fillText(String(txt),x,y);c.restore();
    },
    G(x,y,a,k,fn,opacity=1){
      c.save();c.translate(x,y);c.rotate(a);Array.isArray(k)?c.scale(k[0],k[1]):c.scale(k,k);
      c.globalAlpha*=clamp(opacity);fn();c.restore();
    },
    Q:(x,y,xx,yy,...colors)=>gradient(c.createLinearGradient(x,y,xx,yy),colors),
    S:(x,y,r,...colors)=>gradient(c.createRadialGradient(x,y,0,x,y,Math.max(.001,r)),colors)
  };
}
const grain=document.createElement('canvas');
grain.width=grain.height=233;
const gc=grain.getContext('2d'),noise=gc.createImageData(233,233);
for(let i=0;i<noise.data.length;i+=4){
  const v=rand(i);
  noise.data[i]=noise.data[i+1]=noise.data[i+2]=v>.5?255:0;
  noise.data[i+3]=Math.floor(Math.abs(v-.5)*17);
}
gc.putImageData(noise,0,0);
function paintFilm(canvas,id,t,grainy=true){
  const c=canvas.getContext('2d',{alpha:false});
  c.reset();c.scale(canvas.width/540,canvas.height/960);c.lineJoin=c.lineCap='round';
  c.save();
  const film=films[id];
  const api=toolkit(c,t);api.key=(key,raw)=>smoothJoints(id,t,key,raw);api.actor=(...args)=>persona2(c,t,api,id,...args);
  film.draw(c,t,api);
  c.restore();
  if(grainy){
    c.resetTransform();c.globalAlpha=.26;c.globalCompositeOperation='source-over';
    c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,canvas.width,canvas.height);
  }
  return canvas;
}
async function readyFonts(){
  await Promise.all(['Plex','Lalezar','Kalam'].map(name=>document.fonts.load('700 52px '+name)));
}
