import {studio,read,dir} from '../tools/environment.mjs';
import fs from 'node:fs';
import {spawn,execFileSync} from 'node:child_process';
import {once} from 'node:events';
const args=process.argv.slice(2);
const full=args.includes('--render');
const {browser,page,errors,draw}=await studio([],full||args.includes('--hd')?1080:540);
const src=['salle','radio','acteur','plan'].map(n=>read('relief/'+n+'.js')).join('\n');
const plan='const data25='+read('out/plateau.json')+';\n'+src+'\nfilms.p25={draw:(c,t,A)=>plan25(c,t,A,data25)};';
try{
  await page.addScriptTag({content:plan});
  if(errors.length)throw Error(errors.join('\n'));
  if(!full){
    let idx=args.filter(p=>/^\d+$/.test(p));
    if(!idx.length)idx=[0,25,40,58,66,72,81,98,109,119,135,143];
    for(const n of idx)fs.writeFileSync(dir+'out/r'+n+'.jpg',await draw('p25',n/24,.975));
  }else{
    const v=dir+'out/Persona-25D.mp4';
    const ff=spawn('ffmpeg',['-v','error','-y','-threads','1','-framerate','24','-f','image2pipe','-c:v','mjpeg','-i','pipe:0','-i',dir+'out/relief.wav','-threads','2','-vf','scale=out_color_matrix=bt709:out_range=tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vcodec','libx264','-preset','fast','-crf','15','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',v],{stdio:['pipe','inherit','inherit']});
    const done=once(ff,'exit');
    try{
      for(let i=0;i<144;i++){
        const frame=await draw('p25',i/24,.972);
        if(!ff.stdin.write(frame))await once(ff.stdin,'drain');
      }
    }finally{ff.stdin.end()}
    if((await done)[0]!==0)throw Error('FFmpeg');
    console.log(v);
  }
}finally{await browser.close()}
