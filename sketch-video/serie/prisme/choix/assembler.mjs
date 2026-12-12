import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {dir,read} from '../tools/environment.mjs';
import assert from 'node:assert/strict';
const web=dir+'out/choix/';
fs.mkdirSync(web,{recursive:true});
const medias={};
for(const id of ['A','B','C']){
  const source=dir+'out/'+id+'.mp4';
  const ff=args=>execFileSync('ffmpeg',['-hide_banner','-v','error','-y',...args]);
  const infos=file=>JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',file])).streams;
  const [v,a]=infos(source);
  assert.deepEqual([v.width,v.height,+v.duration,+v.nb_frames,+a.duration,a.channels],[1080,1920,8,192,8,2]);
  const file=web+id+'.mp4';
  if(!fs.existsSync(file)||fs.statSync(file).mtimeMs<fs.statSync(source).mtimeMs)
    ff(['-threads','2','-i',source,'-vf','scale=720:1280:flags=lanczos','-c:v','libx264','-preset','veryfast','-threads','2','-crf','20','-movflags','+faststart','-c:a','copy',file]);
  const [s,h]=infos(file);
  assert.deepEqual([s.width,s.height,+s.duration,+s.nb_frames,+h.duration,h.channels],[720,1280,8,192,8,2]);
  medias[id]='data:video/mp4;base64,'+fs.readFileSync(file).toString('base64');
  console.log(id,fs.statSync(file).size);
}
const font=fs.readFileSync(dir+'../../engine/fonts/IBMPlexSansArabic-Bold.ttf').toString('base64');
const html=read('choix/index.html').replace('/* RECITS */',()=>read('choix/recits.js')).replace('<style>',()=>'<style>/*\n'+read('../../engine/fonts/OFL-IBMPlexSansArabic.txt')+'\n*/\n@font-face{font-family:Plex;font-weight:700;src:url(data:font/ttf;base64,'+font+')}\n');
fs.writeFileSync(web+'index.html',html);
fs.writeFileSync(dir+'out/Choisir-Persona.html',html.replace('/* MEDIAS */{}',()=>JSON.stringify(medias)));
execFileSync('python3',['-c',`import zipfile
with zipfile.ZipFile("AKTE-3-ouvertures.zip","w") as z:
 for k,t in zip("ABC",("La-garde","Le-patient","Le-verdict")):
  z.write(k+".mp4",k+"-"+t+".mp4")
`],{cwd:dir+'out/'});
