import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
export const dir=fileURLToPath(new URL('../',import.meta.url));
export const read=file=>fs.readFileSync(dir+file,'utf8');
export const db=JSON.parse(read('../atelier/dossiers.json'));
export const keys=db.map(d=>d.n);
const casts={};
for(const key of keys)casts[key]=(await import('../../atelier/episodes/'+key+'.js')).default.cast;
export const fonts=[['Plex','IBMPlexSansArabic-Bold'],['Lalezar','Lalezar-Regular'],['Kalam','Kalam-Bold']].map(([n,f])=>
  '@font-face{font-weight:700;font-family:'+n+';src:url(data:font/ttf;base64,'+fs.readFileSync(dir+'../../engine/fonts/'+f+'.ttf').toString('base64')+')}').join('\n');
export function source(ids){
  const js=ids.map(id=>{
    if(!keys.includes(id))throw Error('Numéro de dossier inconnu '+id);
    return JSON.stringify(id)+':(()=>{\n'+read('films/'+id+'.js').replace(/export\s+default\s+/, 'return ')+'\n})()';
  });
  return 'const films={'+js.join(',\n')+'};\nconst casts='+JSON.stringify(casts)+';\n'+read('lib/dynamics.js')+'\n'+read('lib/mains.js')+'\n'+read('lib/persona2.js')+'\n'+read('lib/render.js');
}
export async function studio(ids,width){
  const executablePath=process.env.CHROMIUM_PATH||(!fs.existsSync(chromium.executablePath())&&fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
  const browser=await chromium.launch({executablePath});
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',err=>errors.push(String(err)));
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,150))});
  try{
    await page.setContent('<!DOCTYPE html><html><meta charset="utf-8"><style>'+fonts+'</style><canvas id="screen" width="'+width+'" height="'+width*16/9+'"></canvas></html>');
    await page.addScriptTag({content:source(ids)});
    if(errors.length)throw Error(errors.join('\n'));
    await page.evaluate(()=>readyFonts());
    const draw=async(id,t,quality=.95)=>{
      const img=await page.evaluate(([id,t,q])=>animate(document.getElementById('screen'),id,t).toDataURL('image/jpeg',q).split(',')[1],[id,t,quality]);
      if(errors.length)throw Error(errors.join('\n'));
      return Buffer.from(img,'base64');
    };
    return {draw,errors,browser,page};
  }catch(e){await browser.close();throw e}
}
