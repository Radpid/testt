function jouer(cv,f,poster=false){
  const c=cv.getContext('2d',{alpha:false,willReadFrequently:true})
  const t=f/24;window.couv=poster
  c.reset();c.scale(cv.width/540,cv.width/540);c.lineCap=c.lineJoin='round'
  const A=toolkit(c,t),{G,P,C,T,L,R,S,Q,e,rand,seq}=A
  const i=seuils.findLastIndex(d=>d<=t)
  const scene=j=>{
    c.save()
    const u=e(seuils[j],seuils[j+1])
    const z=({0:1+.045*e(1.37,2.7)+1.08*e(2.7,3.61),1:1+.39*e(4.99,6),2:1,3:1.09-.06*u,4:1.03+.048*u,
      6:1+.126*u,7:1.1,8:1.02+.037*u,10:1+.093*u,11:1.02+.06*u,12:1.08,13:1+.114*u,
      14:1.01+.055*u,16:1.1+.115*u,17:1.04-.026*u,18:1.05+.24*u,19:1+.19*e(73.34,74.55)-.14*e(74.83,75.63),21:1.041,22:1})[j]||1
    const px=({0:343,2:204,3:223,8:224,10:356,18:284,19:302,22:343})[j]||270
    const py=({0:442,1:276,18:333,22:442})[j]||419
    c.translate(px,py);c.scale(z,z);c.translate(-px,-py)
    theatre(c,t,j)
    c.restore()
  }
  const radius=j=>j===20?.46:[11,15].includes(j)?.246:[1,2,7,9,10,14,16,19,22].includes(j)?.405:.306
  const cross=seuils.findIndex((a,k)=>k>0&&k<23&&Math.abs(t-a)<radius(k))
  if(poster||cross<0)scene(i)
  else {
    const j=cross,at=seuils[j],r=radius(j),u=e(at-r,at+r)
    scene(j-1);passage(c,A,t,j,u,scene)
  }
  if(poster){afficheEncre(c,A);return}
  signature(c,A,t)
  compteur(c,A,t)
  parole(c,A,t)
}
