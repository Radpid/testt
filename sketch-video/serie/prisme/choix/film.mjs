import {studio,read,dir} from '../tools/environment.mjs';
import fs from 'node:fs';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
const args=process.argv.slice(2);
const full=args.includes('--render');
const ids=args.filter(name=>['A','B','C'].includes(name));
if(!ids.length)throw Error('Indiquer A, B ou C');
const {browser,page,errors,draw}=await studio([],full?1080:360);
try{
  const src=['relief/radio','relief/acteur','relief/plan','choix/titres',...ids.map(k=>'choix/'+k.toLowerCase())].map(k=>read(k+'.js')).join('\n');
  await page.addScriptTag({content:src+'\n'+ids.map(id=>'films.'+id+'={draw:(c,t,A)=>{option'+id+'(c,t,A);legende(c,t,A,"'+id+'")}};').join('\n')});
  if(errors.length)throw Error(errors.join('\n'));
  for(const id of ids){
    if(!full) {
      for(const i of [1,28,47,63,90,121,152,180])fs.writeFileSync(dir+'out/plan'+id+i+'.jpg',await draw(id,i/24,.95));
      continue;
    }
    const ff=spawn('ffmpeg',['-v','error','-y','-threads','1','-framerate','24','-f','image2pipe','-c:v','mjpeg','-i','pipe:0','-i',dir+'out/'+id+'.wav','-threads','2','-vf','scale=out_color_matrix=bt709:out_range=tv','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vcodec','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',dir+'out/'+id+'.mp4'],{stdio:['pipe','inherit','inherit']});
    const done=once(ff,'exit');
    try{
      for(let i=0;i<192;i++){
        const frame=await draw(id,i/24,.955);
        if(!ff.stdin.write(frame))await once(ff.stdin,'drain');
      }
    }finally{ff.stdin.end()}
    if((await done)[0]!==0)throw Error('FFmpeg '+id);
    console.log(id+' · 192 images');
  }
}finally{await browser.close()}
