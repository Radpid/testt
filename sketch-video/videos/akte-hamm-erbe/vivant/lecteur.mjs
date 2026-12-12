// Un seul fichier HTML à emporter. Le dessin est celui de l'export 24 i/s.
// La prise son reste l'unique horloge, même après un saut ou un ralenti.
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {dir,out} from './voir.mjs'
import {fonts,read} from '../../../serie/prisme/tools/environment.mjs'

const source=f=>fs.readFileSync(dir+f,'utf8')
const manifest=source('voir.mjs').match(/const files\s*=\s*\[([^\]]+)\]/s)
const files=Array.from(manifest[1].matchAll(/['"]([^'"]+)['"]/g),m=>m[1])
if(!files.includes('camera')||!files.includes('recit'))throw Error('Liste des modules incomplète')
const paint=read('lib/render.js').replace(/function paintFilm[^]*?(?=async function readyFonts)/,'')
const artwork=[paint,'window.lignes='+source('../cinema/paroles.json'),...files.map(id=>source(id+'.js'))].join('\n;\n')
if(/data:(image|video)|new Image\(|<\/script/i.test(artwork))throw Error('Source non autonome')
const licences=source('../../../engine/vendor/LICENSE-roughjs.txt')+'\n'+['Kalam','Lalezar','IBMPlexSansArabic'].map(f=>source('../../../engine/fonts/OFL-'+f+'.txt')).join('\n')
const tmp=fs.mkdtempSync(join(tmpdir(),'akte-'))
let sound
try{
  const path=join(tmp,'film.mp3')
  execFileSync('ffmpeg',['-v','error','-i',out+'cinema/mix.wav','-map_metadata','-1','-c:a','libmp3lame','-b:a','192k','-ar','48000',path])
  sound=fs.readFileSync(path).toString('base64')
}finally{fs.rmSync(tmp,{recursive:true,force:true})}

const chapters=[[0,'La parcelle'],[13.43,'La tasse de café'],[21.04,'La consultation'],[33.58,'Chez le notaire'],[58.81,'La balance de la justice'],[72.72,'Le cadeau']]
function stamp(t){return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')}
const icon=d=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
const transport=icon('M6 4L20 12L6 20Z')+icon('M8 5V19M16 5V19')
const chaptersHTML=chapters.map(([at,label],i)=>'<button data-at="'+at+'"><span class="index">0'+(i+1)+'</span><span>'+label+'</span><span class="signal" aria-hidden="true"><i></i><i></i><i></i><i></i></span><time>'+stamp(at)+'</time></button>').join('\n')
const notches=chapters.slice(1).map(([at])=>'<i style="left:'+at*2400/2147+'%"></i>').join('')

function playback(){
  const $=id=>document.getElementById(id)
  const audio=$('audio'),screen=$('screen'),bar=$('progress'),zone=$('player')
  const moments=Array.from(document.querySelectorAll('button[data-at]'))
  const duration=2147/24
  let last=-1,active=-1,request=0,loaded=false
  window.sansTexte=false
  function show(){
    request=0
    if(!loaded)return
    const t=Math.min(audio.currentTime,duration)
    const f=Math.min(2146,Math.floor(t*24))
    if(last!==f){
      jouer(screen,f)
      last=f
      bar.value=t
      bar.setAttribute('aria-valuetext',stamp(t)+' sur '+stamp(duration))
      $('elapsed').textContent=stamp(t)
      $('rail').style.setProperty('--progress',100*t/duration+'%')
      const now=moments.findLastIndex(node=>t+.001>=Number(node.dataset.at))
      if(now!==active){
        moments[active]?.removeAttribute('aria-current')
        moments[now]?.setAttribute('aria-current','step')
        active=now
      }
    }
    if(!audio.paused&&!audio.ended)invalidate()
  }
  function invalidate(){if(!request)request=requestAnimationFrame(show)}
  function position(t){
    if(!loaded)return
    audio.currentTime=Math.max(0,Math.min(duration,t))
    invalidate()
  }
  async function toggle(){
    if(!loaded)return
    if(!audio.paused)return audio.pause()
    if(audio.ended||audio.currentTime>=duration-.002)position(0)
    try{
      $('status').hidden=true
      await audio.play()
    }catch{
      $('status').textContent='Ouvre ce fichier dans un navigateur avec le son activé.'
      $('status').hidden=false
    }
  }
  function state(){
    document.body.classList.toggle('playing',!audio.paused)
    for(const id of ['toggle','scene']){
      const label=audio.ended?'Revoir':audio.paused?'Lire':'Pause'
      $(id).setAttribute('aria-label',label);$(id).title=label
    }
    invalidate()
  }
  for(const name of ['play','pause','ended','seeked'])audio.addEventListener(name,state)
  for(const id of ['scene','toggle'])$(id).onclick=toggle
  bar.oninput=()=>position(Number(bar.value))
  for(const el of moments)el.onclick=()=>{
    position(+el.dataset.at)
    if(audio.paused)toggle()
    if(matchMedia('(max-width:760px)').matches)zone.scrollIntoView({block:'start'})
  }
  $('cc').onclick=()=>{
    window.sansTexte=!window.sansTexte
    $('cc').setAttribute('aria-pressed',String(!window.sansTexte))
    last=-1;invalidate()
  }
  $('speed').onclick=()=>{
    const slow=audio.playbackRate===1
    audio.playbackRate=slow?.5:1
    $('speed').textContent=slow?'0,5×':'1×'
    $('speed').setAttribute('aria-pressed',String(slow))
  }
  $('sound').onclick=()=>{
    audio.muted=!audio.muted
    $('sound').setAttribute('aria-pressed',String(audio.muted))
    $('sound').title=audio.muted?'Rétablir le son':'Couper le son'
  }
  const expanded=()=>!!document.fullscreenElement||zone.classList.contains('large')
  function full(){
    $('full').setAttribute('aria-pressed',String(expanded()))
    $('full').title=expanded()?'Quitter le plein écran':'Plein écran'
  }
  $('full').onclick=async()=>{
    if(document.fullscreenElement)return document.exitFullscreen()
    if(!zone.classList.contains('large')&&zone.requestFullscreen){
      try{await zone.requestFullscreen();return}catch{}
    }
    zone.classList.toggle('large')
    full()
  }
  document.addEventListener('fullscreenchange',full)
  document.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey)return
    if(e.key==='Escape'&&zone.classList.contains('large'))$('full').click()
    if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();toggle()}
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault()
      const d=e.key==='ArrowRight'?1:-1
      position(audio.paused?(Math.floor(audio.currentTime*24)+d+.25)/24:audio.currentTime+3*d)
    }
  })
  document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause()})
  readyFonts().then(()=>{
    loaded=true;show();state();$('status').hidden=true
    document.body.classList.add('ready')
  })
}

const css=`
:root{color-scheme:dark;--paper:#f5f0e2;--ink:#131315;--gold:#f8ce4e;--rule:#ffffff24;--dim:#b9b5ad;--mono:ui-monospace,Menlo,Consolas,monospace}
*{box-sizing:border-box}
body{margin:0;color:var(--paper);font:16px Arial,sans-serif;background:radial-gradient(ellipse at 29% 42%,#353330 0,transparent 58%),var(--ink)}
button,input{appearance:none;cursor:pointer;background:transparent;border:0;color:inherit;padding:0;margin:0;font:inherit;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
button:focus-visible,input:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
main{width:min(92%,950px);min-height:100vh;min-height:100svh;margin:auto;padding-block:clamp(22px,4.5svh,78px);display:grid;grid-template-columns:min(41vw,415px,max(282px,45svh)) 1fr;grid-template-areas:'movie title' 'movie jumps';column-gap:clamp(42px,8vw,100px);align-content:center}
header{grid-area:title;align-self:end}
.meta{display:flex;align-items:center;gap:15px;text-transform:uppercase;letter-spacing:2px;font:700 11px var(--mono);letter-spacing:1.75px}
.meta strong{background:var(--gold);color:var(--ink);font:700 16px Plex;letter-spacing:2px;line-height:1.3;padding:4px 11px;transform:rotate(-3deg)}
.meta span{color:var(--dim)}
h1{font:500 clamp(43px,min(6.7vw,9svh),84px)/.98 Georgia,serif;letter-spacing:-.05em;margin:.4em 0 .11em}
h1 em{color:var(--gold);display:block}
[lang=ar]{font:700 27px Lalezar;line-height:1.5;margin:8px 0 0;width:fit-content}
nav{grid-area:jumps;align-self:start;margin-top:clamp(25px,6svh,62px)}
h2{font:700 11px var(--mono);letter-spacing:2px;text-transform:uppercase;color:var(--dim);margin:0 0 12px}
nav button{display:grid;grid-template-columns:34px 1fr 30px 42px;text-align:left;align-items:center;width:100%;height:clamp(43px,6.6svh,59px);border-top:1px solid var(--rule);font-size:clamp(14px,1.3vw,17px)}
nav button:last-child{border-bottom:1px solid var(--rule)}
.index,time{font:12px var(--mono);color:var(--dim)}
time{grid-column:4;text-align:right}
nav button:hover,nav button[aria-current],nav button[aria-current] *{color:var(--gold)}
.signal{display:none;align-items:center;gap:2px;height:20px}
[aria-current] .signal{display:flex}
.signal i{width:2px;height:8px;background:currentColor}
.signal i:nth-child(2){height:16px;animation-delay:-.29s}
.signal i:nth-child(3){height:11px;animation-delay:-.41s}
.signal i:nth-child(4){height:6px;animation-delay:-.73s}
@media(prefers-reduced-motion:no-preference){.playing .signal i{animation:pulse .55s infinite alternate ease-in-out}@keyframes pulse{to{transform:scaleY(.28)}}}
#player{grid-area:movie;align-self:center;position:relative;background:#0b0b0c;box-shadow:0 19px 49px #0007,0 0 0 1px #fff2}
#scene,canvas{display:block;width:100%;aspect-ratio:9/16}
#scene{position:relative}
#status{position:absolute;inset:38% 0 auto;background:#131315e8;padding:22px;font:14px var(--mono);z-index:1}
#scene .start{display:none;position:absolute;bottom:9%;left:50%;transform:translateX(-50%);width:60px;height:60px;align-items:center;justify-content:center;border-radius:50%;background:var(--gold);color:#110f10;box-shadow:0 4px 22px #0004}
.ready:not(.playing) #scene .start{display:flex}
#scene .start svg{width:26px;height:26px;fill:currentColor}
#rail{position:relative;background:linear-gradient(to right,var(--gold) var(--progress,0%),#5c5a54 0);height:4px}
#rail i{position:absolute;top:0;width:2px;height:4px;background:#141316}
#rail input{position:absolute;inset:-10px 0;width:100%;height:24px;z-index:4}
#rail input::-webkit-slider-thumb{appearance:none;width:12px;height:12px;border-radius:100%;background:var(--gold)}
#rail input::-moz-range-thumb{width:12px;height:12px;border:0;border-radius:100%;background:var(--gold)}
.controls{display:flex;align-items:center;height:56px;padding:4px 7px 0;gap:1px}
.controls button{display:grid;place-items:center;min-width:40px;height:40px;font:bold 14px Arial}
.controls span{flex:1;font:12px var(--mono);color:var(--dim);white-space:nowrap;margin-left:4px}
.controls b{color:var(--paper)}
.controls button:hover,[aria-pressed=true]{color:var(--gold)}
#toggle svg:first-child{fill:currentColor}
#toggle svg+svg,#sound svg+svg,.playing #toggle svg:first-child,#sound[aria-pressed=true] svg:first-child{display:none}
.playing #toggle svg+svg,#sound[aria-pressed=true] svg+svg{display:block}
#cc strong{font:700 11px Arial;border:1.7px solid;border-radius:3px;padding:1px 2px}
#player:fullscreen,#player.large{display:flex;flex-direction:column;justify-content:center;align-items:center;position:fixed;inset:0;z-index:20;width:100%;height:100%;background:#090909}
:is(#player:fullscreen,#player.large)>*{width:min(100vw,calc((100dvh - 60px)*9/16))}
:is(#player:fullscreen,#player.large)>.controls,:is(#player:fullscreen,#player.large)>#rail{width:min(96vw,max(310px,calc((100dvh - 60px)*9/16)))}
@media(max-width:760px){
 main{display:flex;flex-direction:column;align-items:center;width:100%;padding:14px 0 30px}
 header,nav{align-self:center;width:min(92%,460px)}
 header{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;gap:8px}
 .meta{flex-shrink:0}.meta span,header p{display:none}
 h1{font-size:clamp(19px,5.5vw,25px);margin:0;white-space:nowrap;letter-spacing:-.04em}
 h1 em{display:inline}
 #player{width:min(100%,460px,max(270px,calc((100svh - 120px)*9/16)))}
 nav{margin-top:30px}
 nav button{height:51px}
 .controls{padding-inline:3px}
 .controls span{font-size:11px;margin-left:1px}
 .controls button{min-width:36px}
}
`
const html=`<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; media-src data:; font-src data:; script-src 'unsafe-inline'; style-src 'unsafe-inline'">
<title>AKTE 10 · Le médecin et l’héritage</title>
<style>${fonts}\n${css}</style></head>
<body><main>
<header><div class="meta"><strong>AKTE 10</strong><span>Persona</span></div>
<h1>Le médecin <em>et l’héritage</em></h1><p lang="ar" dir="rtl">الأرض للطبيب؟</p></header>
<section id="player" aria-label="Lecteur du film">
<button id="scene" aria-label="Lire"><canvas id="screen" width="360" height="640"></canvas><span class="start">${icon('M7 4L20 12L7 20Z')}</span><span id="status">Dessin en cours…</span></button>
<div id="rail">${notches}<input id="progress" type="range" min="0" max="${2147/24}" step="any" value="0" aria-label="Position dans le film"></div>
<div class="controls"><button id="toggle" aria-label="Lire">${transport}</button><span><b id="elapsed">0:00</b> / 1:29</span>
<button id="speed" title="Ralenti" aria-label="Ralenti" aria-pressed="false">1×</button>
<button id="cc" title="Sous-titres en darija" aria-label="Sous-titres en darija" aria-pressed="true"><strong>CC</strong></button>
<button id="sound" title="Couper le son" aria-label="Son coupé" aria-pressed="false">${icon('M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18')}${icon('M3 9H7L12 5V19L7 15H3ZM16 9L22 15M22 9L16 15')}</button>
<button id="full" title="Plein écran" aria-label="Plein écran" aria-pressed="false">${icon('M4 10V4H10 M14 4H20V10 M20 14V20H14 M10 20H4V14')}</button></div>
</section>
<nav aria-label="Séquences"><h2>Dans cet épisode</h2>${chaptersHTML}</nav></main>
<audio id="audio" preload="auto" src="data:audio/mpeg;base64,${sound}"></audio>
<script type="text/plain">${licences}</script>
<script>${artwork}</script>
<script>${stamp.toString()}\n;(${playback.toString()})()</script></body></html>`
fs.writeFileSync(out+'AKTE10-Code.html',html)
console.log('AKTE10-Code.html · '+files.length+' modules · '+(Buffer.byteLength(html)/1e6).toFixed(2)+' Mo')
