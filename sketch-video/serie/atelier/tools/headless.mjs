import {chromium} from 'playwright';
import fs from 'node:fs';
import {build} from './bundle.mjs';
export async function screen(width=270,partial=false) {
  const url=build({partial});
  const executablePath=process.env.CHROMIUM_PATH||(!fs.existsSync(chromium.executablePath())&&fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined);
  const browser=await chromium.launch({executablePath});
  const page=await browser.newPage({viewport:{width,height:Math.round(width*16/9)}});
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text().slice(0,200))});
  try {
    await page.route('http://episode.local/**',route=>route.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync(new URL(url))}));
    await page.goto('http://episode.local/?render');
    await page.waitForFunction(()=>window.studio?.ready||window.studio?.error,null,{timeout:6000});
    const result=await page.evaluate(()=>studio.error);
    if(result||errors.length)throw Error([result,...errors].join(' '));
    const client=await page.context().newCDPSession(page);
    const frame=async (t,format='jpeg',quality=92)=>{
      await page.evaluate(t=>studio.draw(t),t);
      const opts=format==='jpeg'?{quality}:{};
      const {data}=await client.send('Page.captureScreenshot',{format,...opts,optimizeForSpeed:true});
      return Buffer.from(data,'base64');
    };
    return {page,errors,browser,frame};
  }catch(e){await browser.close();throw Error([...errors,e.message].join(' '))}
}
