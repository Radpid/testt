// node vivant/rendre.mjs [début inclus] [fin exclue] [nom dans out/]
// Les tranches sont indexées en images. La bande son suit la même horloge.
import fs from 'node:fs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {randomUUID} from 'node:crypto'
import {createServer} from 'node:http'
import {ouvrir,dir,root,out} from './voir.mjs'

const fps=24,total=2147
const [a='0',b=String(total),nom='AKTE10-Motion']=process.argv.slice(2)
const first=Number(a),end=Number(b),w=Number(process.env.WIDTH||1080)
if (![first,end].every(Number.isInteger)||first<0||end>total||end<=first)
  throw Error('Bornes en images attendues, de 0 à '+total)
if(!Number.isInteger(w)||w<=0||w%18)throw Error('Largeur attendue en multiple de 18')
if(!nom||/[\\/]/.test(nom))throw Error('Nom du fichier sans répertoire attendu')
const film=out+nom.replace(/\.mp4$/i,'')+'.mp4'
const son=dir+'../out/cinema/mix.wav'
fs.accessSync(son,fs.constants.R_OK)
fs.mkdirSync(root,{recursive:true})
const key='/'+randomUUID()+'/',tmp=root+key.slice(1,-1)+'.mp4'
const {page,browser,errors}=await ouvrir(w)
let atelier=null
let count=first,ff,pipeError

// Un transfert binaire borné remplace la copie des JPEG en base64 via CDP.
// Seuls des lots numérotés et strictement ordonnés entrent dans le tube.
async function envoyer(chunk){
  if(pipeError)throw pipeError
  if(!ff.stdin.write(chunk))await once(ff.stdin,'drain')
}
const server=createServer(async(req,res)=>{
  res.setHeader('Access-Control-Allow-Origin','*')
  res.setHeader('Access-Control-Allow-Private-Network','true')
  res.setHeader('Access-Control-Allow-Methods','POST, GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers','Content-Type')
  if(!req.url.startsWith(key)){res.writeHead(404).end();return}
  if(req.method==='OPTIONS'||(req.method==='GET'&&req.url===key)){res.writeHead(204).end();return}
  const [offset,size]=req.url.slice(key.length).split('-').map(Number)
  if(req.method!=='POST'||offset!==count||!Number.isInteger(size)||size<1||size>4||count+size>end){
    res.writeHead(409).end();return
  }
  try{
    for await(const chunk of req)await envoyer(chunk)
    count+=size
    res.writeHead(204).end()
  }catch(error){pipeError=error;res.writeHead(500).end()}
})
try{
  let url=null
  if(!process.env.SANS_HTTP){
    const from=errors.length
    try{
      server.listen(0,'127.0.0.1')
      await once(server,'listening')
      const local='http://127.0.0.1:'+server.address().port+key
      const ok=await page.evaluate(async p=>(await fetch(p)).ok,local)
      if(ok)url=local
    }catch{errors.splice(from)}
  }
  if(url&&process.env.PARALLEL==='2'){
    atelier=await ouvrir(w)
    if(!await atelier.page.evaluate(async p=>(await fetch(p)).ok,url))throw Error('Second lecteur JPEG')
  }
  console.log(w+' × '+w*16/9+' · '+fps+' i/s · '+(url?'JPEG binaire':'JPEG via Playwright')+(atelier?' × 2':''))
  ff=spawn('ffmpeg',['-hide_banner','-v','error','-y','-threads','1',
    '-framerate',String(fps),'-f','image2pipe','-c:v','mjpeg','-i','pipe:0',
    '-ss',String(first/fps),'-t',String((end-first)/fps),'-i',son,
    '-map','0:v:0','-map','1:a:0','-c:a','aac','-b:a','192k',
    '-c:v','libx264','-preset','veryfast','-threads','2','-crf','17',
    '-maxrate','7750k','-bufsize','8400k','-pix_fmt','yuv420p',
    '-vf','scale=out_color_matrix=bt709:out_range=tv',
    '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
    '-movflags','+faststart',tmp],{stdio:['pipe','inherit','inherit']})
  ff.stdin.on('error',err=>{pipeError=err})
  const done=once(ff,'close').catch(err=>{pipeError=err;return [-1]})
  const start=performance.now()
  // En mode parallèle les deux pages dessinent simultanément. Une seule
  // chaîne d'envois attend les JPEG dans l'ordre de la chronologie.
  async function duo(from,to){
    let previous=Promise.resolve()
    const pages=[page,atelier.page],free=[Promise.resolve(),Promise.resolve()]
    for(let i=from,n=0;i<to;i+=4,n++){
      const lane=n%2,p=pages[lane],size=Math.min(4,to-i)
      const ready=free[lane].then(()=>p.evaluate(async([offset,n])=>{
        const cv=document.getElementById('screen'),images=[]
        for(let j=offset;j<offset+n;j++){
          jouer(cv,j,false)
          images.push(new Promise((resolve,reject)=>cv.toBlob(
            blob=>blob?resolve(blob):reject(Error('JPEG '+j)),'image/jpeg',.937)))
        }
        window.lotVideo=new Blob(await Promise.all(images))
      },[i,size]))
      previous=free[lane]=Promise.all([previous,ready]).then(()=>p.evaluate(async target=>{
        const result=await fetch(target,{method:'POST',body:window.lotVideo})
        window.lotVideo=null
        if(!result.ok)throw Error('Envoi JPEG '+result.status)
      },url+i+'-'+size))
    }
    await previous
    if(atelier.errors.length)throw Error(atelier.errors.join('\n'))
  }
  for(let f=first;f<end;){
    const last=Math.min(end,f+(url?24:4))
    const data=atelier?await duo(f,last):await page.evaluate(async({f,last,url})=>{
      const cv=document.getElementById('screen'),quality=.937
      if(!url){
        const jpeg=[]
        for(let i=f;i<last;i++){
          jouer(cv,i,false)
          jpeg.push(cv.toDataURL('image/jpeg',quality).split(',')[1])
        }
        return jpeg
      }
      // toBlob saisit le canvas immédiatement. Les encodages peuvent se
      // terminer dans le désordre, Promise.all rétablit l'ordre des images.
      let pending
      for(let j=f;j<last;j+=4){
        const frames=[]
        for(let i=j;i<Math.min(last,j+4);i++){
          jouer(cv,i,false)
          frames.push(new Promise((resolve,reject)=>cv.toBlob(
            blob=>blob?resolve(blob):reject(Error('JPEG '+i)),'image/jpeg',quality)))
        }
        const body=new Blob(await Promise.all(frames))
        if(pending&&!(await pending).ok)throw Error('Lot JPEG précédent')
        pending=fetch(url+j+'-'+frames.length,{method:'POST',body})
      }
      if(!(await pending).ok)throw Error('Dernier lot JPEG')
    },{f,last,url})
    if(data)for(const str of data){await envoyer(Buffer.from(str,'base64'));count++}
    if(pipeError)throw pipeError
    if(errors.length)throw Error(errors.join('\n'))
    if(count!==last)throw Error('Lot incomplet à '+count)
    f=last
    if(f===end||(f-first)%120===0||f-first===24){
      const seconds=(performance.now()-start)/1000
      console.log('image '+f+'/'+end+' · '+seconds.toFixed(2)+' s · '+((f-first)/seconds).toFixed(2)+' i/s')
    }
  }
  ff.stdin.end()
  const [code]=await done
  if(pipeError||code!==0)throw pipeError||Error('FFmpeg '+code)
  fs.renameSync(tmp,film)
  console.log(film+' · '+((performance.now()-start)/1000).toFixed(2)+' s')
}finally{
  server.close()
  if(ff&&ff.exitCode===null)ff.kill()
  await Promise.all([browser.close(),atelier?.browser.close()])
}
