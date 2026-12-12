import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {keys,dir,db} from './environment.mjs';
process.chdir(dir);
const run=(bin,args)=>execFileSync(bin,args,{stdio:'inherit'});
const cues=[];
for(const n of keys){
  const film=(await import('../films/'+n+'.js')).default;
  if(film.cues.some(v=>!Number.isFinite(v)||v<0||v>=5))throw Error('Repères son '+n);
  cues.push({n,name:film.name,cues:film.cues});
}
fs.mkdirSync('out/clips',{recursive:true});fs.writeFileSync('out/cues.json',JSON.stringify(cues,null,2));
if(!process.argv.includes('--reuse')){
  process.env.OPENBLAS_NUM_THREADS='1';
  run(process.env.PYTHON||'python3',['tools/score.py']);
}
if(process.argv.includes('--scores'))process.exit(0);
const ff=args=>run('ffmpeg',['-hide_banner','-v','error','-y',...args]);
const paths=keys.map(n=>'out/masters/'+n+'.mp4');
const files=[];
for(const d of db){
  const n=d.n;
  const file='out/clips/'+n+'-'+d.id+'.mp4';
  ff(['-i','out/masters/'+n+'.mp4','-i','out/sons/'+n+'.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','-metadata','title='+n+' · '+d.title,file]);
  const info=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',file]));
  const [v,a]=info.streams;
  if(+v.nb_frames!==120||v.width!==1080||v.height!==1920||+v.duration!==5||a.channels!==2||Math.abs(+a.duration-5)>.01)throw Error('Vérifier '+n);
  files.push(file)
}
fs.writeFileSync('out/video.txt',paths.map(v=>"file '"+v.slice(4)+"'").join('\n'));
fs.writeFileSync('out/son.txt',keys.map(n=>"file 'sons/"+n+".wav'").join('\n'));
const chapter=s=>Math.round(s*1000);
fs.writeFileSync('out/metadata.txt',';FFMETADATA1\n'+db.map((d,i)=>'[CHAPTER]\nTIMEBASE=1/1000\nSTART='+chapter(i*5)+'\nEND='+chapter(i*5+5)+'\ntitle='+d.n+' · '+d.title).join('\n'));
ff(['-f','concat','-safe','0','-i','out/video.txt','-f','concat','-safe','0','-i','out/son.txt','-i','out/metadata.txt','-map','0:v','-map','1:a','-map_chapters','2','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','out/AKTE-46-Persona.mp4']);
run('python3',['-c',`import zipfile,pathlib
with zipfile.ZipFile("out/AKTE-46-clips.zip","w") as z:
 for f in sorted(pathlib.Path("out/clips").glob("*.mp4")):z.write(f,f.name)`]);
console.log(files.length+' films contrôlés');
