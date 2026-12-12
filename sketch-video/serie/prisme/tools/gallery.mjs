import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {dir,db,keys,fonts,source,read} from './environment.mjs';

const partial = process.argv.includes('--partial');
const ids = partial ? keys.filter(id => fs.existsSync(dir+'films/'+id+'.js')) : keys;
if (!ids.length) throw Error('Aucun film disponible.');
const records = ids.map(id => {
  const {n,title,short,story} = db.find(d => d.n === id);
  return {n,title,short,story};
});
const clips={};
if(!partial&&!process.argv.includes('--silent')){
  fs.mkdirSync(dir+'out/web',{recursive:true});
  for(const id of ids){
    const wav=dir+'out/sons/'+id+'.wav',mp3=dir+'out/web/'+id+'.mp3';
    if(!fs.existsSync(wav))throw Error('Produire le son avec node tools/mix.mjs --scores ou passer --silent');
    if(!fs.existsSync(mp3)||fs.statSync(mp3).mtimeMs<fs.statSync(wav).mtimeMs)
      execFileSync('ffmpeg',['-v','error','-y','-i',wav,'-ar','32000','-c:a','libmp3lame','-b:a','80k',mp3]);
    clips[id]=fs.readFileSync(mp3).toString('base64');
  }
}
const licenses=['IBMPlexSansArabic','Kalam','Lalezar'].map(n=>read('../../engine/fonts/OFL-'+n+'.txt')).join('\n');
const script = [source(ids),read('gallery/loupe.js'),read('gallery/son.js'),'const clips='+JSON.stringify(clips)+';',...['trait','visage','jeu'].map(k=>read('etude/'+k+'.js')),'films.encre={draw:jouer};','const dossiers='+JSON.stringify(records)+';',read('gallery/player.js')].join('\n');
const html = read('gallery/index.html')
  .replace('/* STYLE */', () => '/*\n'+licenses+'\n*/\n'+fonts+'\n'+read('gallery/style.css'))
  .replace('/* PLAYER */', () => script.replace(/<\/script/gi,'<\\/script'));
fs.mkdirSync(dir+'out',{recursive:true});
fs.writeFileSync(dir+'out/Persona-Studio.html',html);
console.log('Persona-Studio.html · '+ids.length+' films · '+(Buffer.byteLength(html)/1024).toFixed(0)+' Ko');
