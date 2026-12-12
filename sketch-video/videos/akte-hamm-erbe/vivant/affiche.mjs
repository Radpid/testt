import fs from 'node:fs'
import {ouvrir,out} from './voir.mjs'
fs.mkdirSync(out,{recursive:true})
const spoken=JSON.parse(fs.readFileSync(new URL('../cinema/paroles.json',import.meta.url)))
const smpte=t=>new Date(t*1000).toISOString().slice(11,23).replace('.',',')
fs.writeFileSync(out+'AKTE10-Darija.srt',spoken.map(({start,end,text},i)=>
  [i+1,smpte(start)+' --> '+smpte(end),text,''].join('\n')).join('\n'))
const {browser,page,errors}=await ouvrir(1080)
try{
  const data=await page.evaluate(()=>{
    const canvas=document.getElementById('screen')
    jouer(canvas,31,true)
    return canvas.toDataURL('image/jpeg',.98).split(',')[1]
  })
  if(errors.length)throw Error(errors.join('\n'))
  fs.writeFileSync(out+'AKTE10-Affiche-Motion.jpg',Buffer.from(data,'base64'))
  await page.setContent(fs.readFileSync(new URL('references.html',import.meta.url),'utf8'))
  await page.pdf({path:out+'AKTE10-References.pdf',format:'A4',printBackground:true})
}finally{await browser.close()}
