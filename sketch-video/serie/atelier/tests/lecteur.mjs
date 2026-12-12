import {screen} from '../tools/headless.mjs';
import {dir} from '../tools/bundle.mjs';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
// Lecteur autonome, sans serveur ni ressource réseau. La tonalité ne sort pas du test.
const {browser,page,errors}=await screen(540);
try {
  const tone=execFileSync('ffmpeg',['-v','error','-f','lavfi','-i','sine=frequency=250:duration=8','-f','wav','pipe:1']);
  await page.setViewportSize({width:1360,height:875});
  await page.goto('http://episode.local/index.html#01');
  await page.waitForSelector('button[data-shot]');
  assert.equal(await page.locator('#picker option').count(),46);
  await page.screenshot({path:dir+'out/desktop.png'});
  await page.selectOption('#picker','26');
  await page.click('[data-tab=roles]');
  assert.equal(await page.locator('figure').count(),3);
  await page.click('[data-tab=case]');
  assert.ok(await page.locator('#detail a').count());
  await page.click('[data-tab=beats]');
  await page.locator('[data-shot="1"]').click();
  assert.ok(Number(await page.locator('#seek').inputValue())>1);
  await page.locator('#audio').setInputFiles({name:'test.wav',mimeType:'audio/wav',buffer:tone});
  await page.waitForSelector('#reset:visible',{timeout:3500});
  assert.equal(Number(await page.getAttribute('#seek','max')),11.2);
  await page.click('#play');
  await page.waitForFunction(()=>Number(document.querySelector('#seek').value)>.1,null,{timeout:4000});
  await page.click('#play');
  await page.click('#reset');
  await page.click('#prev');
  assert.equal(await page.locator('#picker').inputValue(),'25');
  await page.setViewportSize({width:375,height:815});
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.screenshot({path:dir+'out/mobile.png'});
  for(const n of ['01','12','26','33','46']){
    await page.selectOption('#picker',n);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Débordement '+n);
  }
  assert.deepEqual(errors,[]);
  console.log('Lecteur autonome, sélection, plans, rôles, sources, import WAV et lecture testés');
}finally{await browser.close()}
