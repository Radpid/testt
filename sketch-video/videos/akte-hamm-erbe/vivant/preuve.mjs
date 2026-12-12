import fs from 'node:fs'
import {ouvrir,root} from './voir.mjs'
let w=+(process.env.WIDTH||360)
const {page,browser,errors}=await ouvrir(w)
try{
const where=root+(process.env.STRIP||'proof')+'/'
fs.mkdirSync(where,{recursive:true})
for(const x of process.argv.slice(2)){
  const i=Math.round(+x*24)
  const img=await page.evaluate(i=>{
    const cv=document.getElementById('screen');jouer(cv,i)
    return cv.toDataURL('image/jpeg',.965).split(',')[1]
  },i)
  if(errors.length)throw Error(errors.join('\n'))
  fs.writeFileSync(where+String(i).padStart(4,'0')+'.jpg',Buffer.from(img,'base64'))
}
} finally{await browser.close()}
