// Exécution depuis prisme : node cinema/plaques.mjs
import fs from 'node:fs'
import {dir,studio,read} from '../tools/environment.mjs'
const out=dir+'out/cinema/'
fs.mkdirSync(out,{recursive:true})
const {browser,page,errors}=await studio([],360)
try{
  await page.addScriptTag({content:read('relief/radio.js')})
  await page.addScriptTag({content:read('cinema/gravure.js')})
  for(const name of ['oct','nov']){
    const png=await page.evaluate(novembre=>{
      const plate=document.createElement('canvas')
      plate.width=1600
      plate.height=2200
      const c=plate.getContext('2d',{alpha:false,willReadFrequently:true})
      c.setTransform(5,0,0,5,800,1100)
      gravure25(c,novembre)
      return plate.toDataURL('image/png').split(',')[1]
    },name==='nov')
    if(errors.length)throw Error(errors.join('\n'))
    fs.writeFileSync(out+name+'.png',Buffer.from(png,'base64'))
    console.log(name+'.png')
  }
}finally{await browser.close()}
