import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {studio} from '../../../serie/prisme/tools/environment.mjs'
export const dir=fileURLToPath(new URL('./',import.meta.url)),out=dir+'../out/',root=out+'vivant/'
export async function ouvrir(w){
  const scene=await studio([],w),{browser,page,errors}=scene
  try{
    const files=['encre-parcelle','../cinema/acte','../cinema/testament','../cinema/motifs','../../../engine/vendor/rough','../../../serie/lib/sketch-cast','../../../serie/lib/persona','encre-persona','encre-corps','encre-mains','acteur','encre-ferme','encre-lieux','encre-marche','encre-consultation','encre-justice','encre-papier','accessoires','recit','flux','horloge','faillite','camera']
    for(const id of files){
      const f=dir+id+'.js'
      await page.addScriptTag({content:fs.readFileSync(f,'utf8')})
    }
    await page.evaluate(rows=>window.lignes=rows,JSON.parse(fs.readFileSync(dir+'../cinema/paroles.json')))
    if(errors.length)throw Error(errors.join('\n'))
    return scene
  }catch(err){await browser.close();throw err}
}
