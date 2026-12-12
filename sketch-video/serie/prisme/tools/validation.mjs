import {studio,read,dir,keys} from './environment.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const {browser,page,errors}=await studio([],360);
try{
  await page.route('http://episode.local/**',route=>route.fulfill({contentType:'text/html; charset=utf-8',body:read('out/Persona-Studio.html')}));
  await page.setViewportSize({width:1320,height:910});
  await page.goto('http://episode.local/#encre');
  await page.waitForFunction(()=>document.querySelector('#scrub')?.max==='179',null,{timeout:8500});
  await page.click('#play');await page.click('#back');
  await page.screenshot({path:dir+'out/atelier.png'});
  await page.click('#encre');
  assert.equal(await page.locator('#scrub').getAttribute('max'),'119');
  await page.click('#back');
  assert.equal(await page.locator('#scrub').inputValue(),'119');
  await page.click('#forward');assert.equal(await page.locator('#scrub').inputValue(),'0');
  await page.selectOption('#cases','15');
  await page.click('#zoom');
  assert.equal(await page.locator('#screen').getAttribute('width'),'1440');
  await page.keyboard.press('ArrowUp');
  assert.ok((await page.locator('#screen').evaluate(el=>el.style.transformOrigin)).includes('41'));
  const box=await page.locator('figure').boundingBox();
  await page.mouse.move(box.x+96,box.y+94);
  await page.mouse.down();await page.mouse.move(box.x+64,box.y+128);await page.mouse.up();
  assert.equal(await page.locator('#play').getAttribute('aria-label'),'Lecture');
  await page.click('#zoom');
  assert.equal(await page.locator('#screen').getAttribute('width'),'720');
  if(await page.isVisible('#sound')){
    await page.click('#sound');await page.click('#play');
    assert.equal(await page.locator('#sound').getAttribute('aria-pressed'),'true');
    await page.click('button[data-speed=".25"]');
    await page.waitForTimeout(500);
    assert.ok(await page.isVisible('#sound'));
    await page.click('#play');await page.click('#sound');
  }
  await page.setViewportSize({width:370,height:820});
  for(const id of keys){
    await page.selectOption('#cases',id);
    assert.equal(await page.locator('#number').innerText(),id);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Largeur mobile '+id);
    await page.evaluate(()=>{
      const track=document.getElementById('scrub');
      for(const f of [15,30,45,60,75,90,105,119]){
        track.value=f;track.dispatchEvent(new Event('input'));
      }
    });
    if(errors.length)throw Error(id+' '+errors.join('\n'))
  }
  await page.click('#star');
  await page.click('#encre');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.reload();await page.waitForSelector('#screen');
  await page.waitForFunction(()=>document.querySelector('#scrub')?.max==='179');
  assert.equal(await page.locator('#film').textContent(),'Le regard');
  await page.selectOption('#cases','46');
  assert.equal(await page.locator('#star').getAttribute('aria-pressed'),'true');
  await page.screenshot({path:dir+'out/mobile.png'});
  await page.selectOption('#cases','15');
  await page.evaluate(()=>{const t=document.querySelector('#scrub');t.value='94';t.dispatchEvent(new Event('input'))});
  await page.screenshot({path:dir+'out/mobile15.png',fullPage:true});
  await page.setViewportSize({width:1320,height:910});
  await page.screenshot({path:dir+'out/studio15.png'});
  assert.equal(await page.evaluate(()=>location.hash),'#15');
  assert.deepEqual(errors,[]);
  console.log('46 films · étude · contrôle image par image · mobile · favoris OK');
}finally{await browser.close()}
