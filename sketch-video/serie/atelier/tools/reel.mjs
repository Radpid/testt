// Ex. node serie/atelier/tools/reel.mjs 01 ma-voix.wav --model=medium
import fs from 'node:fs';
import {resolve} from 'node:path';
import {spawn,execFileSync} from 'node:child_process';
import {once} from 'node:events';
import {dir,database} from './bundle.mjs';
import {screen} from './headless.mjs';
const argv=process.argv.slice(2);
const [key,recording]=argv.filter(s=>!s.startsWith('--'));
const option=name=>argv.find(s=>s.startsWith('--'+name+'='))?.split('=').slice(1).join('=');
const draft=argv.includes('--maquette'),quick=argv.includes('--rapide'),prepare=argv.includes('--preparer');
const model=option('model'),d=database.find(d=>d.n===key?.padStart(2,'0')||d.id===key);
if(!d||(!draft&&!recording)||(draft&&recording))throw Error('Indique le dossier et un fichier vocal, ou --maquette sans voix.');
const {n}=d;
const out=dir+'out/'+n+(draft?'-maquette/':quick?'-essai/':'-reel/');
fs.mkdirSync(out,{recursive:true});
const save=(name,data)=>fs.writeFileSync(out+name,JSON.stringify(data,null,2));
const invoke=(tool,args)=>execFileSync(tool,args,{stdio:'inherit'});
const python=(script,...a)=>invoke(process.env.PYTHON||'python3',[dir+'tools/'+script,...a]);
const ep=(await import('../episodes/'+n+'.js')).default;
const guide=ep.beats.map(([label,txt],id)=>({id,label,text:txt==='$hook'?d.hook:txt}));
save('guide.json',guide);
let analysis={};
if(recording){
  if(resolve(recording)===out+'voix.wav')throw Error('Choisir un fichier distinct de la sortie.');
  python('voix.py',resolve(recording),out,...(model?['--model',model]:[]));
  analysis=JSON.parse(fs.readFileSync(out+'analyse.json'));
}
const srtTime=seconds=>new Date(Math.round(seconds*1000)).toISOString().slice(11,23).replace('.',',');
const fps=quick?15:30;
const {browser,page,errors,frame}=await screen(quick?540:1080);
try{
  const {tm,pages}=await page.evaluate(({n,a})=>{
    const tm=studio.select(n,a.seconds,a.rms,a.alignment);
    const pages=tm.shots.flatMap(s=>{
      const groups=studio.splitWords(s.spans);
      return groups.map((r,i)=>[r[0][1],groups[i+1]?.[0][1]??s.stop,r.map(w=>w[0]).join(' ')]);
    });
    return {tm,pages};
  },{n,a:analysis});
  save('timeline.json',tm);
  fs.writeFileSync(out+'voix.srt',pages.map(([a,b,text],i)=>(i+1)+'\n'+srtTime(a)+' --> '+srtTime(b)+'\n'+text+'\n').join('\n'));
  console.log(n,d.title,tm.method,tm.duration.toFixed(2)+' s');
  if(!draft&&!model)console.warn('Minutage estimé aux pauses. Les sous-titres reprennent le guide. Vérifier tout écart avec la prise.');
  for(const s of tm.shots)if(s.conf!==null&&s.conf<.6)console.warn('Revoir plan',s.i+1,'confiance',s.conf);
  const dur=String(tm.duration);
  python('foley.py',n,out+'timeline.json',out+'gestes.wav');
  const sound=out+'gestes.wav';
  if(recording)invoke('ffmpeg',['-v','error','-y','-i',out+'voix.wav','-i',sound,'-filter_complex',
    '[0:a]pan=stereo|c0=c0|c1=c0[v];[v][1:a]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.93:level=false:latency=true',
    '-ar','48000','-c:a','pcm_s16le',out+'mix.wav']);
  fs.writeFileSync(out+'ouverture.png',await frame(tm.shots[0].stop*.46,'png'));
  if(!prepare){
    const count=Math.ceil(fps*tm.duration);
    const tmp=out+'rendu.tmp.mp4';
    const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',String(fps),'-i','pipe:0',
      '-i',recording?out+'mix.wav':sound,'-c:v','libx264','-preset',quick?'veryfast':'fast','-threads','2','-crf',quick?'17':'15',
      '-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',dur,tmp],{stdio:['pipe','inherit','inherit']});
    const finished=once(ff,'exit');
    try{
      for(let i=0;i<count;i++){
        const buf=await frame(i/fps,'jpeg',quick?91:96);
        if(!ff.stdin.write(buf))await once(ff.stdin,'drain');
        if(errors.length)throw Error(errors.join('\n'));
        if(i%(fps*10)===0)console.log(i+'/'+count);
      }
    }finally{ff.stdin.end()}
    if((await finished)[0]!==0)throw Error('FFmpeg a échoué');
    const file=out+'AKTE-'+n+(draft?'-maquette':quick?'-essai':'')+'.mp4';
    fs.renameSync(tmp,file);
    console.log(file);
  }
  if(errors.length)throw Error(errors.join('\n'));
}finally{await browser.close()}
