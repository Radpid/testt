let plancheCache;
function plaque25(t,highlight){
  if(plancheCache?.highlight===highlight)return plancheCache.texture;
  const texture=document.createElement('canvas');
  texture.width=1600;texture.height=2136;
  const c=texture.getContext('2d',{alpha:false});
  c.scale(4,4);c.translate(200,267);c.lineJoin=c.lineCap='round';
  const A=toolkit(c,t);
  const {Q,P,L,G,R,C,seq}=A;
  const graphite='#242225',ash='#a5a29b',white='#fffffb',gold='#F8CE4E';
  R(-201,-268,402,536,'#65635e');
  R(-199,-266,398,532,Q(-194,-266,77,164,'#afafa9','#f8f6f1','#aeada9'),12,graphite,3);
  R(-193,-260,386,520,white,9,graphite,1);
  R(-188,-255,376,510,Q(-188,86,188,86,'#e3dfd1',white,white,white,'#e3dfd1'),7,'#c7c5c0',1.25);
  R(-164,-219,331,445,'#302f2e54',1);
  radio25(c,t,A,highlight);
  for(const s of [-1,1]){
    G(s*99,-224,-.016,1,()=>{
      R(-16,-11,32,28,'#24232744',5);
      R(-16,-13,32,28,Q(-16,-14,-16,16,'#fcf9f4',ash,white,'#878781'),5,graphite,1.35);
      R(-13,-12,26,12,graphite,3);R(-11,-9,22,6,ash,2);
      C(0,7,3,graphite);L([-2,6,2,8],white,.7);
    });
    seq(2,j=>G(177*s,j?-237:237,.13,1,()=>{
      C(0,0,3.8,ash,graphite,.78);L([-2,1.2,2,-1.2],graphite,1.1)
    }))
  }
  seq(15,j=>R(-42+j*5.8,237,2,8,'#898a83',1));
  R(-150,232,26,9,graphite,3);R(-147,234,11,5,gold,2);C(-118,236,2,ash);
  plancheCache={texture,highlight};
  return texture;
}
let feuille25;
function projeter25(c,texture,mat){
  // Inverse de l'homographie de Blender. Échantillonnage bilinéaire en
  // coordonnées de texture, y compris au bord du plan le plus incliné.
  const k=c.canvas.width/540,large=c.canvas.width,haut=c.canvas.height;
  const [[a,d,g],[b,e,h],,[f,i,j]]=mat;
  const u=[e*j-i*h,f*h-b*j,b*i-f*e],v=[i*g-d*j,a*j-f*g,f*d-a*i],w=[d*h-e*g,b*g-a*h,a*e-b*d];
  if(!feuille25||feuille25.width!==large){
    feuille25=document.createElement('canvas');
    feuille25.width=large;feuille25.height=haut;
  }
  const ctx=feuille25.getContext('2d');
  if(!plancheCache.pixels)plancheCache.pixels=texture.getContext('2d').getImageData(0,0,1600,2136).data;
  const pixels=plancheCache.pixels,out=ctx.createImageData(large,haut),dst=out.data;
  const X=u[0]/k,Y=v[0]/k,W=w[0]/k;
  for(let y=0;y<haut;y++){
    const row=(y+.5)/k;
    let U=u[2]+row*u[1]+X*.5,V=v[2]+row*v[1]+Y*.5,M=w[2]+row*w[1]+W*.5;
    for(let n=(y*large)*4,end=n+4*large;n<end;n+=4,U+=X,V+=Y,M+=W){
      const s=U/M*4+799.5,t=V/M*4+1067.5;
      if(s<0||s>=1599||t<0||t>=2135)continue;
      const x0=s|0,y0=t|0,du=s-x0,dv=t-y0,adr=4*(x0+1600*y0);
      const tl=(1-du)*(1-dv),tr=du*(1-dv),bl=(1-du)*dv,br=du*dv;
      for(let z=0;z<3;z++){
        const a=adr+z;
        dst[n+z]=pixels[a]*tl+pixels[a+4]*tr+pixels[a+6400]*bl+pixels[a+6404]*br;
      }
      dst[n+3]=255;
    }
  }
  ctx.putImageData(out,0,0);
  c.save();c.resetTransform();c.drawImage(feuille25,0,0);c.restore();
}
function plan25(c,t,A,data){
  const {R,P,L,C,G,Q,S,seq,rand,wave,e}=A;
  const q=data.poses[Math.min(data.poses.length-1,Math.round(t*24))];
  const p=project25(q.p),edge=p(-200,0,0);
  const flash=e(.16,.29)-e(.32,.39)+e(.405,.51);
  const macro=e(4.14,5.25);
  const light=flash*(.5+.5*wave(.35));
  salle25(c,t,A,q.travel);
  R(-3,-3,546,966,'#fffdf994');
  // Ombres projetées par le store, sur le mur du fond.
  G(91*q.travel,0,-.27,1,()=>{
    seq(11,i=>R(-800,95*i,1600,38,Q(0,95*i,0,95*i+38,'#453e3600','#453e3610','#453e3611','#453e3600')))
  });
  const rimX=edge[0];
  R(-2,-2,544,964,Q(rimX-236,0,rimX+145,0,'#1b191e00','#3d38332d','#2b26225f'));
  if(q.travel>.001)G(0,0,0,1,()=>medecin25(c,t,A,q,data),e(.01,.24,q.travel));
  if(q.travel>.1){
    const glow=S(rimX-35,398,268,'#fff8c948','#fffce718','#fffffb00');
    R(0,0,540,960,glow);
  }
  const corner=(x,y,z=0)=>p(x,y,z);
  const rect=(x,y,X,Y,z=0)=>'M'+corner(x,y,z)+'L'+corner(X,y,z)+'L'+corner(X,Y,z)+'L'+corner(x,Y,z)+'Z';
  P(rect(-219,-258,220,266,-23),'#39373725');
  P(rect(-212,-266,201,267,-14),'#777571','#1f1f20',2);
  P(rect(-207,-261,200,260,-10),'#c4c0b9','#53514e',1.2);
  seq(19,i=>P(rect(-212,53+7*i,-207,56+7*i,-16),'#474443'));
  projeter25(c,plaque25(t,e(5.1,5.75)),q.p);
  const sheet=rect(-189,-254,189,254);
  if(flash<1)P(sheet,'rgba(39,37,35,'+(.43*(1-flash))+')');
  c.save();c.clip(new Path2D(sheet));
  const streak=760*(1-q.travel)-350+94*macro;
  G(streak,470,.36,1,()=>{
    R(-170,-800,350,1600,Q(-170,0,180,0,'#ffffff00','#fffff512','#ffffff00'));
    R(-115,-800,56,1600,'#ffffff0d');
    R(-54,-800,17,1600,'#ffffff11');
    R(9,-800,2,1600,'#ffffff26')
  });c.restore();
  // Quelques poussières retenues dans le faisceau du négatoscope.
  seq(33,i=>C(625*rand(i+90)-40+104*q.travel+12*wave(.17,i),1020*rand(i+52)-t*9,rand(i+5)*1.5+.36,'#fffde68c'));
  // Le bord d'un classeur passe au premier plan au changement de point.
  const slide=e(.54,1.57)-e(4.1,4.99);
  G(-370+1095*slide,860-135*slide,.12,1,()=>{
    c.filter='blur(9px)';
    R(-144,-954,144,1350,'#393637',6);
    R(-26,-945,24,1280,'#99958a');
    R(-101,-551,65,278,'#f8ce4e');
    R(-38,-950,6,1280,'#fffefa');
  },.94);
  R(-2,-2,544,964,S(270,423,574,'#19161900','#19161900','#241e241c'));
}
