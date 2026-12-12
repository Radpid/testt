import fs from 'node:fs';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import crypto from 'node:crypto';
import {dir,studio,keys,read} from './environment.mjs';

const args=process.argv.slice(2);
const fps=24, w=1080, frames=5*fps;
const root=dir+'out/masters/';
fs.mkdirSync(root,{recursive:true});
const hash=id=>crypto.createHash('sha256').update(read('lib/render.js')+read('lib/dynamics.js')+read('lib/mains.js')+'\n'+read('lib/persona2.js')+read('../atelier/episodes/'+id+'.js')+read('films/'+id+'.js')+fps+w).digest('hex');
const exists=id=>fs.existsSync(dir+'films/'+id+'.js');
const ready=id=>exists(id)&&fs.existsSync(root+id+'.mp4')&&fs.existsSync(root+id+'.sha')&&fs.readFileSync(root+id+'.sha','utf8')===hash(id);
const ids=(args.includes('--all')?keys:args.includes('--available')?keys.filter(exists):args).filter(id=>!ready(id));
if(!ids.length)process.exit(0);
const hashes=Object.fromEntries(ids.map(id=>[id,hash(id)]));
const {page,browser,errors}=await studio(ids,w);
try{
  for(const id of ids){
    const start=performance.now();
    const tmp=root+id+'.temp.mp4';
    const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-threads','1','-f','image2pipe','-c:v','mjpeg','-framerate',String(fps),'-i','pipe:0',
      '-an','-vcodec','libx264','-preset','veryfast','-threads','2','-crf','18','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709:out_range=tv','-movflags','+faststart',tmp],{stdio:['pipe','inherit','inherit']});
    const done=once(ff,'exit');
    try{
      for(let i=0;i<frames;i+=4){
        const imgs=await page.evaluate(([id,i,fps])=>{
          const cv=document.getElementById('screen');
          const packets=[];
          for(let j=0;j<4;j++)packets.push(animate(cv,id,(i+j)/fps).toDataURL('image/jpeg',.925).split(',')[1]);
          return packets;
        },[id,i,fps]);
        if(errors.length)throw Error(id+' '+errors.join('\n'));
        for(const jpeg of imgs)if(!ff.stdin.write(Buffer.from(jpeg,'base64')))await once(ff.stdin,'drain');
      }
    }finally{ff.stdin.end()}
    if((await done)[0]!==0)throw Error('FFmpeg '+id);
    fs.renameSync(tmp,root+id+'.mp4');fs.writeFileSync(root+id+'.sha',hashes[id]);
    console.log(id,((performance.now()-start)/1000).toFixed(2)+'s',hashes[id]===hash(id)?'OK':'modifié pendant le rendu');
  }
}finally{await browser.close()}
