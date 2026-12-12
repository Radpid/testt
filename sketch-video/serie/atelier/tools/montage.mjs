// Planche animée de direction artistique, sans voix et sans fausse transcription.
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {dir,database} from './bundle.mjs';
import {screen} from './headless.mjs';
const fps=20, frames=30;
const {browser,page,frame,errors}=await screen(540);
const ff=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',String(fps),'-i','pipe:0','-an','-vcodec','libx264','-preset','veryfast','-threads','2','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',dir+'out/AKTE-46.mp4'],{stdio:['pipe','inherit','inherit']});
const done=once(ff,'exit');
try{
  for(const d of database){
    const shot=({'02':4,'03':3,'04':3,'06':4,'08':2,'14':2,'18':4,'20':3,'21':2,'24':3,'29':2,'31':2,'33':3,'35':0,'36':2,'37':3,'39':1,'43':2,'44':1,'45':0}[d.n]??0);
    await page.evaluate(({n,shot,frames,fps})=>{
      const ep=studio.episodes[n],name=ep.title,main=ep.draw;
      const duration=frames/fps;
      ep.draw=function(s,p,A){
        const {rect,word,group,Y,I}=A;
        const body=main.call(ep,shot,.03+.87*p,A);
        const footer=group(515,1552,1,-1.8,rect(-346,-64,692,127,I,3,18)+word('N° '+n,-239,23,61,Y,150)+word(name,80,19,59,'#fff',480));
        return body+footer;
      };
      ep.beats=[[ep.beats[shot][0],'','Aperçu','cut']];
      studio.select(n,duration);
    },{n:d.n,shot,frames,fps});
    for(let i=0;i<frames;i++)if(!ff.stdin.write(await frame(i/fps)))await once(ff.stdin,'drain');
    if(errors.length)throw Error(errors.join('\n'));
    console.log(d.n,d.id);
  }
}finally{ff.stdin.end();await browser.close()}
if((await done)[0]!==0)throw Error('Échec FFmpeg');
