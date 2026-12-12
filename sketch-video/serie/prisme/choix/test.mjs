import {studio,dir,read} from '../tools/environment.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const {page,browser,errors}=await studio([],360);
try{
  await page.route('http://choix.local/**',async route=>{
    const url=new URL(route.request().url()),id=url.pathname.slice(1);
    if(!['A.mp4','B.mp4','C.mp4'].includes(id)){
      return route.fulfill({contentType:'text/html; charset=utf-8',body:read(id==='offline'?'out/Choisir-Persona.html':'out/choix/index.html')});
    }
    const buf=fs.readFileSync(dir+'out/choix/'+id);
    const start=Number(route.request().headers().range?.match(/bytes=(\d+)/)?.[1]||0);
    return route.fulfill({status:206,contentType:'video/mp4',body:buf.subarray(start),headers:{'accept-ranges':'bytes','content-range':'bytes '+start+'-'+(buf.length-1)+'/'+buf.length}});
  });
  for(const [screen,width,height] of [['',1360,852],['offline',375,807]]){
    await page.setViewportSize({width,height});
    await page.goto('http://choix.local/'+screen+'#A');
    for(const id of ['A','B','C']){
      await page.click('[data-go='+id+']');
      await page.waitForFunction(()=>document.querySelector('video').readyState>=2,null,{timeout:8500});
      const meta=await page.evaluate(()=>{
        const v=document.querySelector('video');v.pause();v.currentTime=1.6;
        return [v.videoWidth,v.videoHeight,v.duration,document.querySelectorAll('section').length,document.documentElement.scrollWidth<=innerWidth];
      });
      assert.deepEqual(meta,[720,1280,8,6,true]);
      await page.waitForFunction(()=>!document.querySelector('video').seeking);
      await page.screenshot({path:dir+'out/choix'+width+id+'.jpg',quality:92});
      await page.click('#scenario summary');
      assert.ok(await page.locator('#suite').isVisible());
      await page.click('#pick');
      assert.match(await page.innerText('#status'),new RegExp('Choix '+id));
    }
    await page.selectOption('#speed','.5');
    await page.click('#son');
    assert.equal(await page.evaluate(()=>document.querySelector('video').muted),false);
    assert.equal(await page.evaluate(()=>document.querySelector('video').playbackRate),.5);
    await page.reload();await page.waitForSelector('#pick');
    assert.equal(await page.getAttribute('#pick','aria-pressed'),'true');
  }
  assert.deepEqual(errors,[]);
  console.log('Lecteur hébergé et autonome, A B C, scénario, favori, vitesse et son OK');
}finally{await browser.close()}
