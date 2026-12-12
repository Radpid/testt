import fs from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import path from 'node:path';
export const dir=fileURLToPath(new URL('../',import.meta.url));
export const read=file=>fs.readFileSync(path.resolve(dir,file),'utf8');
export const database=JSON.parse(read('dossiers.json'));
export function build({partial=false}={}){
  const ds=database.filter(d=>!partial||fs.existsSync(path.resolve(dir,'episodes/'+d.n+'.js')));
  const episodes=ds.map(d=>JSON.stringify(d.n)+':(()=>{'+read('episodes/'+d.n+'.js').replace('export default','return')+'\n})()');
  const js=[
    '../../engine/vendor/rough.js','../lib/cast.js','../lib/sketch-cast.js','../lib/persona.js','../../videos/akte-hamm-erbe/v8-mains.js',
    'lib/papier.js','lib/lieux.js','lib/personnages.js','lib/temps.js','lib/regie.js','lib/lecteur.js',
  ].map(name=>read(name)).join('\n;\n');
  const fonts=[['Kalam','Kalam-Bold'],['Plex','IBMPlexSansArabic-Bold']].map(([font,file])=>
    '@font-face{font-family:'+font+';font-weight:700;src:url(data:font/ttf;base64,'+fs.readFileSync(dir+'../../engine/fonts/'+file+'.ttf').toString('base64')+') format("truetype")}').join('');
  const license=['../../engine/vendor/LICENSE-roughjs.txt','../../engine/fonts/OFL-IBMPlexSansArabic.txt','../../engine/fonts/OFL-Kalam.txt'].map(read).join('\n');
  const code='const dossiers='+JSON.stringify(ds)+';const episodes={'+episodes.join(',\n')+'};\n'+js;
  const html=read('index.html').replace('/*STYLES*/',()=>fonts+read('lib/lecteur.css')).replace('/*CODE*/',()=>code.replaceAll('</script','<\\/script'));
  fs.mkdirSync(dir+'out',{recursive:true});
  const file=dir+'out/AKTE-Studio.html';
  fs.writeFileSync(file,html+'\n<!--\n'+license.replaceAll('--','—')+'\n-->');
  return pathToFileURL(file).href;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)console.log(build({partial:process.argv.includes('--partial')}));
