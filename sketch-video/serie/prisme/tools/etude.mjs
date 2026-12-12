import {studio,read,dir} from './environment.mjs';
import fs from 'node:fs';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
const proof=process.argv.includes('--proof');
const {browser,page,errors}=await studio([],proof?360:1080);
const src=['trait','visage','jeu'].map(v=>read('etude/'+v+'.js')).join('\n');
try{
  await page.addScriptTag({content:src+'\nfilms.etude={draw:jouer};'});
  const render=t=>page.evaluate(t=>paintFilm(document.getElementById('screen'),'etude',t).toDataURL('image/jpeg',.97).split(',')[1],t);
  if(proof) {
    for(const t of [0,1.5,2.37,3.2,4.45,5.22])fs.writeFileSync(dir+'out/etude-'+t+'.jpg',Buffer.from(await render(t),'base64'));
  }else{
    const ff=spawn('ffmpeg',['-hide_banner','-v','error','-y','-threads','1','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','pipe:0','-an','-vcodec','libx264','-preset','veryfast','-threads','2','-crf','15','-pix_fmt','yuv420p','-movflags','+faststart',dir+'out/Etude-du-regard.mp4'],{stdio:['pipe','inherit','inherit']});
    const done=once(ff,'exit');
    try{for(let i=0;i<180;i++)if(!ff.stdin.write(Buffer.from(await render(i/30),'base64')))await once(ff.stdin,'drain')}
    finally{ff.stdin.end()}
    if((await done)[0]!==0)throw Error('FFmpeg');
  }
  if(errors.length)throw Error(errors.join('\n'))
}finally{await browser.close()}
