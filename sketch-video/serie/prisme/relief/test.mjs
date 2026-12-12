import {studio,dir} from '../tools/environment.mjs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
const path=dir+'out/Persona-25D.mp4';
const info=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',path]));
const [v,a]=info.streams;
assert.deepEqual([v.width,v.height,+v.duration,+v.nb_frames,+a.duration,a.channels],[1080,1920,6,144,6,2]);
const {page,browser,errors}=await studio([],360);
try{
  const dest=dir+'out/relief.html';
  fs.copyFileSync(dir+'relief/index.html',dest);
  const body=fs.readFileSync(dest,'utf8').replace('src="Persona-25D.mp4"','src="data:video/mp4;base64,'+fs.readFileSync(path).toString('base64')+'"');
  await page.route('http://plateau.local/**',route=>route.fulfill({contentType:'text/html; charset=utf-8',body}));
  await page.goto('http://plateau.local/');
  await page.waitForFunction(()=>document.querySelector('video').readyState>=2,null,{timeout:8500});
  await page.click('[data-step="46"]');
  await page.waitForFunction(()=>!document.querySelector('video').seeking);
  assert.equal(await page.inputValue('#seek'),'46');
  await page.click('#prev');assert.equal(await page.inputValue('#seek'),'45');
  await page.click('#next');assert.equal(await page.inputValue('#seek'),'46');
  await page.selectOption('#speed','.25');await page.click('#sound');
  await page.click('#play');await page.waitForFunction(()=>Number(document.querySelector('#seek').value)>46,null,{timeout:6000});
  assert.ok(+await page.inputValue('#seek')>46);
  await page.click('[data-step="82"]');
  await page.waitForFunction(()=>!document.querySelector('video').seeking);
  for(const [width,height] of [[1360,852],[375,807],[320,676]]){
    await page.setViewportSize({width,height});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.screenshot({path:dir+'out/relief'+width+'.jpg',quality:90});
  }
  assert.deepEqual(errors,[]);
  console.log('144 images, 6 secondes, lecture et ralenti, trois largeurs OK');
}finally{await browser.close()}
