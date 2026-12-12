// Les doigts du fond précèdent l'objet tenu. Le pouce de la pince passe dessus.
// Coordonnées en repère poignet, le bras est déjà tourné par le rig.
function doigts(c,A,role,mode='repos',flex=0,z=0) {
  const grip=mode==='pince',open=mode==='paume',fist=mode==='poing',point=mode==='index'
  if(z&&!grip)return
  const {P,G,L,m,clamp}=A
  const {atan2,cos,sin}=Math
  const f=clamp(flex),ink='#1c1a1c',skin='#ffffff',gris='#999994'
  const draw=(d,w=3.45)=>P(d,skin,ink,w)
  // Les coordonnées d'arrivée sont distinctes pour le majeur et l'annulaire.
  // Chaque rangée décrit l'articulation intermédiaire puis le centre de la pulpe.
  const neutral=[[60,-13,77,-10],[62,-2,81,1],[58,8,74,12],[50,17,64,22]]
  const wide=[[60,-15,76,-24],[62,-4,81,-11],[58,7,76,3],[50,17,64,16]]
  const relax=[[59,-7,71,5],[58,3,65,17],[53,12,56,25],[45,20,45.6,30]]
  const offer=[[59,-14,73,-25],[61,-4,80,-16],[58,6,74,-3],[50,15,63,9.5]]
  const held=[[57,-11,72,-10],[60,-1,76,0],[56,9,71,9],[48,17,60,17]]
  const closed=[[49,-12,53,-11],[50,-2,55,-1],[49,8,52,9],[43,16,45,17]]
  function gesture(i) {
    const u=f+(i-1.5)*.24*f*(1-f)
    let a=neutral[i],b=relax[i]
    if(open){a=[neutral[i][0],neutral[i][1],neutral[i][2],neutral[i][3]-5];b=offer[i]}
    if(grip){a=wide[i];b=held[i]}
    if(fist){a=neutral[i];b=closed[i]}
    if(point){
      // L’index indique l'objet à [85,-15]. Les autres doigts se referment.
      a=i?[...neutral[i]]:[61,-12,80,-13]
      b=i?closed[i]:[61,-14,81,-15]
    }
    const progress=point&&i ? .52+.48*u : u
    return a.map((v,j)=>m(v,b[j],progress))
  }
  function finger(i){
    const [a,b,x,y]=gesture(i)
    const p=[39,40,38,33][i],q=[-14,-3.5,6.45,15.2][i]
    const r=[5.55,5.75,5.33,4.78][i]
    const angle=atan2(y-b,x-a),j=atan2(y-q,x-p)
    const nx=sin(angle)*r*.9, ny=cos(angle)*r*.9
    const ix=sin(j)*r,iy=cos(j)*r
    // Les arrondis sont perpendiculaires aux phalanges. Même le poing fermé
    // conserve des bouts de doigts lisibles au format d'un écran de téléphone.
    const d='M'+[p-10,q-r+1]+' Q'+[p+1,q-r-1,m(a+ix,p,.3),m(b-iy,q-r,.3)]+
      ' Q'+[a+ix,b-iy,x+nx,y-ny]+
      ' C'+[x+nx+ny*1.35,y-ny+nx*1.35,x-nx+ny*1.35,y+ny+nx*1.35,x-nx,y+ny]+
      ' Q'+[a-ix,b+iy,m(a-ix,p,.32),m(b+iy,q+r,.32)]+
      ' Q'+[p+2,q+r,p-10,q+r-1]+'Z'
    draw(d,3.06)
  }
  function thumb(){
    // Écartement de la base et flexion de la dernière phalange du pouce.
    let angle,bend,h=-9
    if(grip){angle=m(-.74,.034,f);bend=m(.09,.17,f);h=m(-8,-11.9,f)}
    else if(open){angle=m(-.79,-.64,f);bend=m(-.12,-.23,f)}
    else if(fist){angle=m(-.56,-.11,f);bend=m(.17,.76,f);h=-11}
    else if(point){angle=m(-.56,-.415,f);bend=.54}
    else{angle=m(-.65,-.345,f);bend=m(.12,.34,f)}
    G(15,h,angle,[grip?1:fist?.76:.83,1],()=>{
      const end=(x,y)=>[29+cos(bend)*x-sin(bend)*y,sin(bend)*x+cos(bend)*y]
      const outer='M-6 -4 Q8 -11.9 24 -7.3 C'+[...end(1,-8.6),...end(6,-6.8),...end(14,-6.8)]+
        ' C'+[...end(23.6,-7.3),...end(23.5,6),...end(14.55,6)]+
        ' Q'+[...end(4,6.8),24.52,6.12]+' Q16 6.43 7 11'
      P(outer+' Q-6 14 -6 -4Z',skin)
      P(outer,null,ink,3.37)
    })
  }
  c.save()
  c.lineCap=c.lineJoin='round'
  if(!z) {
    if(!grip&&!fist)thumb()
    for(let i=3;i>=0;i--)finger(i)
    const top='M-8 -13.2 C7 -12.9 19 -20.6 39 -19.8'
    const base='M35 19.6 C23.1 22.54 9 14.6 -8 13.3 Q-10 -.3 -8 -13.2'
    P(top+' L44 -15 L40 -8.7 L45 -3 L39 1.8 L43 5.2 L35 10.1 L38 16 L35 19.6 '+base.slice(base.indexOf('C'))+'Z',skin)
    P(top,null,ink,3.54); P(base,null,ink,3.54)
    for(let i=1;i<4;i++){
      const origin=[0,39.7,37.5,33.6][i], y=[0,-8.7,1.58,10.74][i]
      const b=gesture(i)[1],q=[0,-3.5,6.45,15.2][i]
      L([origin,y,origin+5.4,y+.26*(b-q)],ink,2.4)
    }
    if(role==='fermier'||role==='amie'){
      for(let j=0;j<3;j++)L([2+4*j,10,7+4*j,5],gris,1.3)
    }
    if(fist)thumb()
  } else thumb()
  c.restore()
}
