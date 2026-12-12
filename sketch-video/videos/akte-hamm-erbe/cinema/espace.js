// Orthographic light-field reprojection. Inverse mapping with a continuous
// displacement gradient, and a bilinear sample in the source illustration.
const atelier = {}, cabinet = {}
function surface(w,h){
  const cv=document.createElement('canvas')
  cv.width=w;cv.height=h
  return cv
}
async function photographie(b64){
  const img=new Image()
  img.src='data:image/jpeg;base64,'+b64
  await img.decode()
  return img
}
async function charger([name,img,raw]){
  const original=await photographie(img)
  const w=original.width,h=original.height
  const depth=Uint8Array.from(atob(raw),s=>s.charCodeAt(0))
  const z=surface(294,518),gc=z.getContext('2d')
  const px=gc.createImageData(294,518)
  for(let n=0;n<depth.length;n++){
    px.data[n*4]=depth[n];px.data[n*4+3]=255
  }
  gc.putImageData(px,0,0)
  const cv=surface(w,h)
  const c=cv.getContext('2d',{alpha:false,willReadFrequently:true})
  c.drawImage(z,0,0,w,h)
  const field=new Float32Array(w*h)
  const q=c.getImageData(0,0,w,h).data
  // Smooth the silhouette as the virtual camera goes around it.
  for(let n=0;n<w*h;n++)field[n]=(q[n*4]-126)/255
  c.drawImage(original,0,0)
  const flat=new Uint32Array(c.getImageData(0,0,w,h).data.buffer)
  const frame=c.createImageData(w,h)
  atelier[name]={cv,c,w,h,field,original,frame,flat,buf:new Uint32Array(frame.data.buffer)}
}
function relief(id,t,travel,lift){
  const {w,h,cv,c,field,original,frame,buf,flat}=atelier[id]
  let source=flat
  const eye={pacte:.94,paysan:1.15,cafe:1.6,dame:1.3,equipe:2.4,amie:.95}[id]
  if(eye && t>eye-.87 && t<eye+.49 && typeof regard==='function'){
    c.drawImage(original,0,0)
    c.save();regard(c,id,t);c.restore()
    source=new Uint32Array(c.getImageData(0,0,w,h).data.buffer)
  }
  const last=w-1.01,low=h-1.01,mask=0xff00ff,green=0xff00
  for(let y=0,p=0;y<h;y++){
    const dy=lift+(y-h*.42)*travel*.00044
    for(let x=0;x<w;x++,p++){
      const d=field[p]
      const a=Math.max(0,Math.min(last,x+d*travel)),b=Math.max(0,Math.min(low,y+d*dy))
      const i=a|0,j=b|0,n=j*w+i
      const u=((a-i)*256)|0,v=((b-j)*256)|0
      const tl=source[n],tr=source[n+1],bl=source[n+w],br=source[n+w+1]
      const rb1=(((tl&mask)*(256-u)+(tr&mask)*u)>>>8)&mask
      const rb2=(((bl&mask)*(256-u)+(br&mask)*u)>>>8)&mask
      const g1=((tl&green)*(256-u)+(tr&green)*u)>>>8
      const g2=((bl&green)*(256-u)+(br&green)*u)>>>8
      buf[p]=0xff000000|(((rb1*(256-v)+rb2*v)>>>8)&mask)|(((g1*(256-v)+g2*v)>>>8)&green)
    }
  }
  c.putImageData(frame,0,0)
  return cv
}
// Each key is [time, magnification, centre of field X,Y, track, roll].
function rail(track,time){
  let j=1
  while(j<track.length-1 && time>track[j][0])j++
  const a=track[j-1],b=track[j],p=track[Math.max(0,j-2)],q=track[Math.min(track.length-1,j+1)]
  const dt=b[0]-a[0],x=clamp((time-a[0])/dt),s=x*x*(3-2*x)
  return a.map((n,k)=>{
    const l=dt*(b[k]-p[k])/(b[0]-p[0]),r=dt*(q[k]-n)/(q[0]-a[0])
    return n+(b[k]-n)*s+l*x*(1-x)**2-r*x*x*(1-x)
  })
}
