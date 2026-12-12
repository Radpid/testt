import {dir,studio} from './environment.mjs';
import fs from 'node:fs';
const ids=process.argv.slice(2);
if(!ids.length)throw Error('node tools/proof.mjs 01 02 …');
const {browser,page,errors}=await studio(ids,216);
fs.mkdirSync(dir+'out/proof',{recursive:true});
try{
  for(const id of ids){
    const data=await page.evaluate(id=>{
      const strip=document.createElement('canvas');strip.width=216*6;strip.height=384;
      const ctx=strip.getContext('2d');
      [.08,.95,1.88,2.83,3.8,4.87].forEach((t,i)=>{
        ctx.drawImage(animate(document.getElementById('screen'),id,t),216*i,0);
      });
      return strip.toDataURL('image/jpeg',.955).split(',')[1]
    },id);
    fs.writeFileSync(dir+'out/proof/'+id+'.jpg',Buffer.from(data,'base64'));console.log(id);
    if(errors.length)throw Error(errors.join('\n'));
  }
}finally{await browser.close()}
