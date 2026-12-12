import fs from 'node:fs'
import {once} from 'node:events'
import {spawn,execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {studio} from '../../../serie/prisme/tools/environment.mjs'
const src=fileURLToPath(new URL('./',import.meta.url)),out=src+'../out/',root=out+'cinema/'
const args=process.argv.slice(2)
const proof=args[0]==='proof',poster=args[0]==='poster'
const fps=24,total=2147,W=+(process.env.WIDTH||(poster?1080:proof?360:1080))
const spoken=JSON.parse(fs.readFileSync(src+'paroles.json'))
const smpte=t=>new Date(t*1000).toISOString().slice(11,23).replace('.',',')
fs.writeFileSync(out+'AKTE10-Darija.srt',spoken.map(({start,end,text},i)=>[i+1,smpte(start)+' --> '+smpte(end),text,''].join('\n')).join('\n'))
if(!fs.existsSync(root+'doc/115.jpg')){
  fs.mkdirSync(root+'doc/',{recursive:true})
  execFileSync('ffmpeg',['-v','error','-y','-i',root+'expert.mp4','-frames:v','115','-q:v','2',root+'doc/%03d.jpg'])
}
const {page,browser,errors}=await studio([],W)
const encode=f=>fs.readFileSync(root+f).toString('base64')
try{
  const files=['espace','regard','terrain','acte','testament','telephone','balance','licence','motifs','film']
  for(const name of files){
    const path=src+name+'.js'
    if(proof&&!fs.existsSync(path)){console.warn('Missing',name);continue}
    await page.addScriptTag({content:fs.readFileSync(path,'utf8')})
  }
  if(errors.length)throw Error(errors.join('\n'))
  await page.evaluate(rows=>window.lignes=rows,spoken)
  for(const depth of fs.readdirSync(root).filter(n=>n.endsWith('.depth'))){
    const id=depth.split('.')[0]
    await page.evaluate(data=>charger(data),[id,encode(id+'.jpg'),encode(depth)])
  }
  async function packet(ids,cover=false){
    const add={}
    for(const i of ids)if(i>=469&&i<=640){
      const k=Math.max(1,Math.min(i-494,115))
      add[k]=encode('doc/'+String(k).padStart(3,'0')+'.jpg')
    }
    const result=await page.evaluate(async({add,ids,cover})=>{
      const cv=document.getElementById('screen')
      const a=[]
      for(const [k,v] of Object.entries(add))cabinet[k]=await photographie(v)
      for(const i of ids){
        dessiner(cv,i,cover)
        a.push(cv.toDataURL('image/jpeg',cover?.982:.947).split(',')[1])
      }
      for(const k in add)delete cabinet[k]
      return a
    },{add,ids,cover})
    if(errors.length)throw Error(errors.join('\n'))
    return result.map(d=>Buffer.from(d,'base64'))
  }
  if(poster)fs.writeFileSync(out+'AKTE10-Affiche.jpg',(await packet([0],true))[0])
  else if(proof){
    fs.mkdirSync(root+'proof/',{recursive:true})
    for(const val of args.slice(1)){
      const i=Math.round(+val*fps)
      fs.writeFileSync(root+'proof/'+String(i).padStart(4,'0')+'.jpg',(await packet([i]))[0])
    }
  }else{
    const beg=+(args[0]||0),end=+(args[1]||total)
    const dest=out+(args[2]||'AKTE10-Cinema')+'.mp4'
    const ff=spawn('ffmpeg',['-v','error','-y','-threads','1','-framerate','24','-f','image2pipe','-c:v','mjpeg','-i','pipe:0','-ss',String(beg/fps),'-t',String((end-beg)/fps),'-i',root+'mix.wav',
      '-c:a','aac','-b:a','192k','-c:v','libx264','-preset','veryfast','-threads','2','-crf','17','-maxrate','7850k','-bufsize','8400k','-pix_fmt','yuv420p',
      '-vf','scale=out_color_matrix=bt709:out_range=tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',dest],{stdio:['pipe','inherit','inherit']})
    const done=once(ff,'exit'),start=performance.now()
    try{
      for(let f=beg;f<end;f+=4){
        const frames=await packet(Array.from({length:Math.min(4,end-f)},(_,i)=>f+i))
        for(const jpg of frames)if(!ff.stdin.write(jpg))await once(ff.stdin,'drain')
        if(!((f-beg)%120))console.log('frame',f,((performance.now()-start)/1000).toFixed(2)+'s')
      }
    }finally{ff.stdin.end()}
    if((await done)[0]!==0)throw Error('ffmpeg')
  }
}finally{await browser.close()}
