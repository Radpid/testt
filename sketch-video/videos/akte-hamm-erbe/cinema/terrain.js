// Cour de ferme et parcellaire. Les coordonnées sont celles d'un décor imaginaire.
// Tous les volumes, jusqu'aux tuiles des toits, partagent la projection de la caméra.
function terrain(c,t,A){
  const {C,E,R,L,P,G,Q,S,seq,rand,e,clamp,wave,m}=A
  const {cos,sin,PI,hypot}=Math
  const I='#292825',slate='#56534E',chalk='#FFFEF9',paper='#F6F4EA',gold='#F8CE4E'
  const u=clamp(t/4.5),pan=1-(1-u)**2.1,dive=.5*pan+.5*e(0,3.8)
  const theta=.44-.54*pan-.058*u,ct=cos(theta),st=sin(theta)
  const angle=1.27-.37*dive,ca=cos(angle),sa=sin(angle),range=1210-477*dive
  const cursor=e(.30,1.5),wash=e(.77,1.88)
  function project(x,y,z=0){
    const dx=x+70*(1-pan),dy=y-68*(1-dive)
    const v=dy*ct+dx*st,k=705/Math.max(145,range+v*ca-sa*z)
    return [270+(dx*ct-dy*st)*k,390-(v*sa+z*ca)*k]
  }
  function line(a,b,col,w){L([...project(...a),...project(...b)],col,w)}
  function between(a,b,k){return [m(a[0],b[0],k),m(a[1],b[1],k),m(a[2]||0,b[2]||0,k)]}
  function hull(points){
    const path=new Path2D()
    for(const p of points)path.lineTo(...project(...p))
    path.closePath()
    return path
  }
  function face(points,fill,edge=I,width=.95){
    const path=hull(points)
    if(fill){c.fillStyle=fill;c.fill(path)}
    if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke(path)}
    return path
  }
  // Rangées qui suivent la pente du terrain, sillons plus sombres au passage des roues.
  function field(a,b,d,f,style,seed,n){
    const colors=['#f1efe4','#deddd3','#fcfbf7','#cfcec4','#f4f2e7','#f9f8ee']
    const path=face([a,b,d,f],colors[style],'#79776e',.86)
    c.save();c.clip(path)
    if(style===0||style===2||style===5)[a,b,d,f]=[b,d,f,a]
    for(let i=0;i<n;i++){
      const s=(i+rand(seed+i)*.22)/n,track=i%15<2
      const p=between(a,b,s),q=between(f,d,s),j=between(p,q,.5)
      const [x,y]=project(...p),[xx,yy]=project(...q),[mx,my]=project(...j)
      c.beginPath();c.moveTo(x,y)
      c.quadraticCurveTo(mx+12*sin(seed)+2*rand(i),my+16*cos(seed)+rand(seed+i)*1.5,xx,yy)
      c.strokeStyle=track?'#25241f5a':style===2?'#75746d3b':style===3?'#3c3a366e':'#534f4850'
      c.lineWidth=track?1.56:style===3?1.15:.72;c.stroke()
      if(i%3===0){
        c.lineWidth=.85;c.strokeStyle='#fffffcce';c.save();c.translate(1,-1.2);c.stroke();c.restore()
      }
    }
    // Individual cuts of the burin
    c.beginPath()
    seq(n*4,i=>{
      const v=rand(seed*37+i)
      const p=between(between(a,b,v),between(f,d,v),rand(seed*112+i))
      let [x,y]=project(...p)
      c.moveTo(x,y);c.lineTo(x+1.6+rand(i)*2,y-2.1)
    })
    c.strokeStyle='#4b4a415e';c.lineWidth=.65;c.stroke()
    c.restore()
    return path
  }
  // Tiled barn, limewashed walls, carved roof timbers
  function farm(x,y,w,b,h,rot,barn=false){
    const q=(a,d,z=0)=>[x+a*cos(rot)-d*sin(rot),y+a*sin(rot)+d*cos(rot),z]
    const tile=(a,f,edge=I,k=1)=>face(a.map(i=>q(...i)),f,edge,k)
    const bar=(a,d,col=I,k=1)=>line(q(...a),q(...d),col,k)
    const peak=h+b*.79
    face([q(-w,-b),q(w,b),[x+w+82,y-19],[x+w+57,y-b-44],q(w,-b)],'#30302c46',null)
    tile([[-w,-b],[-w,b],[-w,b,h],[-w,0,peak],[-w,-b,h]],chalk)
    tile([[w,-b],[w,b],[w,b,h],[w,0,peak],[w,-b,h]],'#b2b1a9')
    tile([[-w,-b],[w,-b],[w,-b,h],[-w,-b,h]],paper)
    bar([-w,-b,3],[w,-b,3],slate,2.1)
    bar([-w,-b,h-6],[w,-b,h-6],I,1.2)
    for(let i=-w+3;i<w-3;i+=4)bar([i,-b,h-3],[i+3,-b,h-10],slate,.68)
    for(const s of [-1,1]){
      bar([s*(w-3),-b,0],[s*(w-3),-b,h],I,1.8)
      for(let j=0;j<2;j++)bar([w,s*b-1,6+j*4],[w,s*b*.61,6+j*4],slate,.7)
    }
    if(!barn){
      for(const j of [-2,-1,1,2]){
        const v=w*.377*j
        tile([[v-6,-b,8],[v+6,-b,8],[v+6,-b,h-11],[v-6,-b,h-11]],slate)
        bar([v,-b,8],[v,-b,h-11],chalk,.8)
        bar([v-5,-b,16],[v+5,-b,16],chalk,.8)
        for(const sh of [-1,1]){
          const v1=v+sh*7,v2=v+sh*12
          tile([[v1,-b,8],[v2,-b,8],[v2,-b,h-11],[v1,-b,h-11]],'#a59f8b',I,.78)
          bar([v1,-b,9],[v2,-b,h-12],I,.65)
        }
        bar([v-8,-b,7],[v+8,-b,7],I,1.5)
      }
    }
    const a=barn?w*.72:7
    tile([[-a,-b,1],[a,-b,1],[a,-b,h-9],[-a,-b,h-9]],'#464641')
    bar([0,-b,0],[0,-b,h-9],paper,1)
    if(!barn){
      tile([[-11,-b-7,1],[11,-b-7,1],[11,-b,1],[-11,-b,1]],chalk,slate,.85)
      tile([[-11,-b-7,h-13],[11,-b-7,h-13],[11,-b,h-8],[-11,-b,h-8]],slate,I,.9)
    }
    if(barn)for(const s of [-1,1]){
      bar([s*a,-b,2],[0,-b,h-10],chalk,.8)
      bar([0,-b,2],[s*a,-b,h-10],chalk,.8)
    }
    for(const s of [1,-1]){
      tile([[-w-4,0,peak],[w+4,0,peak],[w+4,s*(b+5),h-2],[-w-4,s*(b+5),h-2]],s===1?'#e1dfd3':barn?'#96958c':'#5f605a')
      for(let i=-w;i<w;i+=3.8){
        bar([i,0,peak],[i,s*(b+5),h-2],s===1?'#786f644a':'#24221c8b',.85)
        if(i%2<1)bar([i+1,0,peak],[i+1,s*(b+5),h-2],'#ffffff80',.55)
      }
      for(let n=1;n<9;n++){
        const d=n/9
        bar([-w-3,d*s*(b+5),m(peak,h-2,d)],[w+2,d*s*(b+5),m(peak,h-2,d)],'#f5f2e667',.63)
      }
    }
    bar([-w-6,0,peak],[w+6,0,peak],I,2.4)
    bar([-w-6,0,peak+1],[w+6,0,peak+1],paper,.96)
    if(!barn){
      const a=w*.51
      tile([[a,-7,peak-7],[a+10,-7,peak-7],[a+10,-7,peak+18],[a,-7,peak+18]],chalk)
      tile([[a+10,-7,peak-7],[a+10,2,peak-3],[a+10,2,peak+18],[a+10,-7,peak+18]],slate)
      tile([[a-2,-9,peak+18],[a+12,-9,peak+18],[a+12,3,peak+18],[a-2,3,peak+18]],I)
      seq(3,i=>{
        const f=(t*.29+i/3)%1
        const p=project(...q(a+5+70*f*f,-3,peak+19+f*72))
        E(...p,2+f*12,6+f*24,'rgba(255,255,255,'+.59*(1-f)+')',.33+.36*f)
      })
    }
  }
  function tree(x,y,h,n,spire=true){
    const sway=.05*wave(.63,n)+.024*wave(.93,n*.3)
    const foot=project(x,y),top=project(x+h*sway,y,h),stem=project(x,y,h*.36)
    const s=705/Math.max(305,range+(y*ct+x*st)*ca-.45*h*sa)
    const r=h*s*(spire?.148:.37)
    const shadow=project(x+h*(1.15+sway),y-h*.71)
    const dx=shadow[0]-foot[0],dy=shadow[1]-foot[1]
    // Shadow silhouette of trunk, small branches and windswept crown.
    G(foot[0],foot[1],Math.atan2(dy,dx),1,()=>{
      const v=hypot(dx,dy)
      L([0,0,.59*v,0],'#18181164',2*s)
      c.beginPath()
      for(let i=0;i<57;i++){
        const a=i/57*PI*2,j=.79+rand(i+27*n)*.39
        c.lineTo(v*(.58+.434*cos(a)*j),r*(1-(spire?.5:.2)*cos(a))*sin(a)*j)
      }
      c.closePath()
      c.fillStyle=Q(0,0,v,0,'#1b1b115c','#20201845','#302e212a')
      c.fill()
      c.clip()
      c.beginPath()
      for(let i=1;i<=16;i++){
        c.moveTo(v*i/16,-r);c.lineTo(v*i/16-1.6*r,r)
      }
      c.lineWidth=.67;c.strokeStyle='#19191249';c.stroke()
    })
    L([...foot,...top],I,s*2.35)
    const d=Math.atan2(top[1]-stem[1],top[0]-stem[0])+PI/2
    G(...stem,d,1,()=>{
      const v=Math.max(r*1.1,hypot(top[0]-stem[0],top[1]-stem[1]))
      c.beginPath()
      for(let i=0;i<36;i++){
        const a=i/36*PI*2,j=.85+rand(i+93*n)*.31
        c.lineTo(r*cos(a)*(1+(spire?.33:0)*sin(a))*j,-v*.39+Math.max(r,v*.74)*sin(a)*j)
      }
      c.closePath()
      c.fillStyle=Q(-r,0,r*.8,-v*.3,'#e5e3d3',spire?'#484943':'#797a6f','#171713')
      c.fill();c.strokeStyle=I;c.lineWidth=.84;c.stroke()
      c.save();c.clip();c.beginPath()
      seq(31,i=>{
        const x=(rand(i+n*123)-.68)*2*r,y=-v*1.18+v*1.83*rand(n*79+i)
        c.moveTo(x,y);c.lineTo(x+r*.36,y-r*.52)
      })
      c.strokeStyle='#fffef4a1';c.lineWidth=.75;c.stroke();c.restore()
    })
  }
  c.save()
  c.lineCap=c.lineJoin='round'
  R(-120,-120,820,1280,paper)
  // Surrounding quilt. Each crop is bounded by the neighbouring farm tracks.
  const a=[-198,129],b=[151,176],d=[222,-120],f=[-142,-207]
  const p=[-475,87],r=[475,212],z=[529,-56],l=[-558,-316]
  const v=[-345,409],w=[51,479],j=[401,560]
  field([-1850,-1100],[1700,-1100],[1790,1800],[-1820,1800],2,10,170)
  field(p,a,f,l,3,8,62)
  field(b,r,z,d,1,5,55)
  field(f,d,[268,-538],[-61,-565],3,6,56)
  field(l,f,[-61,-565],[-591,-632],0,18,57)
  field(d,z,[588,-564],[268,-538],4,33,45)
  field(p,v,w,b,0,33,54)
  field(b,w,j,r,3,19,64)
  field(v,[-783,1293],[-122,983],w,3,9,83)
  field(w,[-122,983],[792,1086],j,4,36,81)
  field(l,p,[-1254,580],[-978,-432],2,12,53)
  field(p,v,[-783,1293],[-1254,580],4,38,100)
  field(z,r,[1120,382],[1100,-252],2,93,76)
  field(r,j,[732,1092],[1120,382],0,4,81)
  field([-61,-565],[588,-564],[634,-1100],[-204,-1100],0,5,69)
  const parcel=field(a,b,d,f,1,17,68)
  G(0,0,0,1,()=>{
    c.clip(parcel)
    const beam=project(-210+458*wash,175-426*wash)
    R(-100,-100,800,1020,Q(beam[0]-270,beam[1]-190,beam[0]+142,beam[1]+53,'#F8CE4EAD','#F8CE4EB3','#F8CE4E80','#F8CE4E00'))
    seq(330,i=>{
      const x=477*rand(i+40)-235,y=402*rand(i+4)-227
      line([x,y],[x+2+rand(i)*2,y+7],'#4b403743',.75)
    })
  },wash)
  function track(points,width){
    const nodes=points.map(p=>project(...p)).flat()
    L(nodes,'#585750',width+2.7);L(nodes,paper,width+1)
    L(nodes,'#a29f93',width*.55);L(nodes,chalk,width*.41)
  }
  // Tree belt, paths and a fork in the cart track.
  track([[-861,0],[-412,108],[-208,144],[163,193],[408,219],[661,407]],9)
  track([[302,-812],[258,-334],[240,-132],[163,193],[87,403],[99,528],[2,939]],8.1)
  track([[-13,168],[-26,215],[-59,241],[-118,250]],6.5)
  track([[-60,241],[25,262]],6.5)
  track([[-853,-372],[-510,-324],[-139,-222],[236,-139],[651,-33]],5)
  function fence(a,b,n){
    for(let i=0;i<n;i++){
      const p=between(a,b,i/n),q=between(a,b,(i+1)/n)
      line(p,[p[0]+15,p[1]-9],'#12120e45',1.45)
      for(const h of [4,9])line([p[0],p[1],h],[q[0],q[1],h],'#4b453bae',.89)
      line(p,[p[0],p[1],12],I,2)
      line([p[0]-1,p[1],9],[p[0]-1,p[1],12],chalk,1)
    }
  }
  fence([-211,182],[-255,368],10)
  fence([-255,368],[-401,340],9)
  fence([177,210],[111,413],11)
  fence([-134,-241],[243,-158],20)
  // L'herbe au pied de la haie
  seq(340,i=>{
    const v=rand(i+102),p=between([-295,-284],[285,-154],v)
    const x=p[0],y=p[1]+rand(i+304)*29
    line([x,y],[x+rand(i+76)*3,y,2+rand(i+913)*4],'#49473e95',.77)
  })
  // Petite pâture au couchant
  seq(13,i=>{
    const x=-330+rand(i+349)*87,y=196+rand(i+833)*134
    const [px,py]=project(x,y,5),s=472/range*(1+rand(31+i)*.15)
    G(px,py,-theta,.95*s,()=>{
      E(9,8,14,6,'#27261e69',.48)
      G(0,0,rand(i+56)*4,1,()=>{
        E(0,0,9,5.6,chalk,0,I,1.3)
        E(3,3,5,2,'#aca99f')
        E(10,0,3.8,3.3,I)
        L([9,-4,9,4],I,2)
      })
    })
  })
  seq(36,i=>tree(-633+i*37,564+149*rand(20+i),34+44*rand(i),i+42,i%4===0))
  seq(12,i=>tree(-311+i*29,366+i*5+19*rand(i),28+39*rand(i+33),i+6,i%5===0))
  seq(12,i=>tree(240+i%4*51,304+Math.floor(i/4)*51,40+11*rand(i),i+13,false))
  seq(14,i=>tree(-407+i*17,110+i*3,45+27*rand(i),i))
  seq(6,i=>tree(95+9*i,350-27*i,54+23*rand(i),i+2))
  farm(199,501,40,23,27,.21,true)
  farm(-125,292,74,37,42,.16)
  farm(32,297,44,28,32,-.24,true)
  seq(4,i=>tree(-204+i*27,182+i*5,37+15*rand(i+1),31+i,false))
  seq(15,i=>tree(194+i*9,121-i*33,43+18*rand(i),11+i,i%3!==0))
  seq(14,i=>tree(-286+i*43,-284+9*i+rand(i)*9,43+21*rand(i+73),i+6,i%3!==1))
  R(0,0,540,960,Q(0,-29,0,354,'#FFFDF2CA','#fffdf434','#fffef300'))
  // Morning mist crossing the valley under the path
  R(0,0,540,960,Q(98,601,123,979,'#faf8ed00','#f7f5eb73','#f8f6ecd1'))
  // Survey line is timed by distance along the projected boundary.
  const vs=[a,b,d,f,a].map(p=>project(...p)),dist=[]
  let total=0
  for(let i=0;i<4;i++){dist[i]=hypot(vs[i][0]-vs[i+1][0],vs[i][1]-vs[i+1][1]);total+=dist[i]}
  let length=cursor*total
  const linework=[...vs[0]]
  for(let i=0;i<4;i++){
    const [x,y]=vs[i],k=clamp(length/dist[i])
    if(length>=0)linework.push(...between(vs[i],vs[i+1],k).slice(0,2))
    length-=dist[i]
  }
  if(cursor>0){
    L(linework,'#352D1B89',10.4);L(linework,gold,7.8);L(linework,'#fff6b8',1.25)
    let side=0
    seq(4,i=>{
      const [x,y]=vs[i]
      G(x,y,i*PI/2-.16,clamp((total*cursor-side+3)/25),()=>{
        for(const z of [-1,1]){
          L([z*10,0,z*22,0],I,1.1)
          L([0,z*10,0,z*22],I,1.1)
        }
        C(0,0,7,paper,I,1.6);C(0,0,4,gold,I,1.2)
      })
      side+=dist[i]
    })
    const [x,y]=linework.slice(-2)
    if(cursor<1){C(x,y,11,chalk,I,1.25);C(x,y,6,gold)}
  }
  // Three swifts cross at different heights, close to the camera.
  seq(3,i=>{
    const v=(t-1.42-.29*i)/2.37
    if(v<-.18||v>1.17)return
    const x=-126+798*v,y=462+39*i-213*v+31*sin(PI*v)
    const scale=.59+i*.16,bank=-.32+.12*wave(.6,i)
    const flap=wave(2.16,-.6*i)
    function swift(color){
      P('M9 0Q7 -3 3 -2L-3 -1L-14 -4L-9 0L-14 4L-3 1L4 2Q7 2 9 0Z',color)
      for(const wing of [-1,1])G(1,0,.1*flap, [1,wing*(.77+.22*flap*wing)],()=>{
        P('M3 0 Q7 9 -15 30 Q-5 16 -3 0Z',color)
      })
    }
    G(x+74,y+86,bank,.72*scale,()=>swift('#251f1536'))
    G(x,y,bank,scale,()=>swift(I))
  })
  R(0,0,540,960,S(190,353,731,'#24211900','#29272000','#29272027'))
  c.restore()
}
