const $=id=>document.getElementById(id);
let d,ep,tm,now=0;
function select(n,seconds=0,rms=[],alignment=null){
  d=dossiers.find(v=>v.n===n);
  ep=episodes[n];tm=timeline(d,ep,seconds,rms,alignment);
  return tm;
}
function draw(t){
  now=min(tm.duration,max(0,t));
  $('stage').innerHTML=compose(ep,d,tm,now);
}
window.studio={dossiers,episodes,select,draw,energy,compose,atelier,splitWords};
const params=new URLSearchParams(location.search);
if(params.has('render'))document.body.classList.add('render');
async function boot(){
  await Promise.all(['Plex','Kalam'].map(f=>document.fonts.load('700 50px '+f)));
  select(dossiers[0].n);draw(0);
  studio.ready=true;
  if(!params.has('render'))interfaceStudio();
}
boot().catch(error=>{studio.error=error.stack;console.error(error)});

function interfaceStudio(){
  const timecode=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
  let tab='beats',playing=false,origin=0,raf=0,voice=null,pending=0;
  let idx=0;
  function paint(t){
    draw(t);
    $('seek').value=now;
    $('time').textContent=timecode(now)+' / '+timecode(tm.duration);
    const active=tm.shots.find(s=>now<s.stop)?.i??tm.shots.length;
    for(const b of document.querySelectorAll('[data-shot]'))b.classList.toggle('active',+b.dataset.shot===active);
  }
  function stop(){
    playing=false;
    cancelAnimationFrame(raf);
    voice?.pause();
    $('play').textContent='▶';
  }
  function tick(){
    if(!playing)return;
    const time=performance.now()/1000;
    let position=time-origin;
    if(voice&&!voice.ended&&!voice.paused){
      position=voice.currentTime;origin=time-position;
    }
    if(position-now>=1/25||position>=tm.duration)paint(position);
    if(now>=tm.duration)stop();
    else raf=requestAnimationFrame(tick);
  }
  function play(){
    if(now>=tm.duration-.02)paint(0);
    origin=performance.now()/1000-now;
    if(voice&&now<tm.end){
      voice.currentTime=now;
      voice.play().catch(err=>{if(err.name!=='AbortError'){stop();$('status').textContent='Lecture audio impossible. Essaie un WAV.'}});
    }
    $('play').textContent='Ⅱ';playing=true;tick();
  }
  function jump(t){
    const wasPlaying=playing;
    stop();paint(t);if(wasPlaying)play();
  }
  function details(){
    for(const btn of document.querySelectorAll('[data-tab]'))btn.classList.toggle('selected',btn.dataset.tab===tab);
    const box=$('detail');
    if(tab==='beats'){
      box.innerHTML=tm.shots.map(s=>`<button data-shot="${s.i}"><small>${timecode(s.start)}　/　PLAN ${String(s.i+1).padStart(2,'0')}</small>
      <b dir="rtl" lang="ar">${escapeText(s.text||'…')}</b>${escapeText(s.plan)}</button>`).join('')+
        `<button data-shot="${tm.shots.length}"><small>${timecode(tm.end)}　/　FIN</small><b dir="rtl" lang="ar">${escapeText(d.ask)}</b>Question à l’écran, sans voix.</button>`;
      box.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
        const s=tm.shots[+btn.dataset.shot];
        jump(s?s.start+min(.35,.15*(s.stop-s.start)):tm.end+.4);
        if(innerWidth<731)$('film').scrollIntoView({behavior:'smooth',block:'center'});
      });
    }else if(tab==='roles'){
      box.innerHTML=ep.cast.map((role,i)=>{
        const a=atelier(ep,d,.62,1);
        const pic=ep.portrait?.(i,a)||a.actor(i,150,146,1.52,1,'idle',{view:'front'});
        return '<figure><svg viewBox="0 0 300 325" stroke-linejoin="round" stroke-linecap="round">'+circle(150,162,136,Y,0)+pic+'</svg><figcaption>'+escapeText(role.name)+'</figcaption></figure>';
      }).join('');
    }else{
      box.innerHTML=[['Faits',d.story],['Décision',d.outcome],['À retenir',d.lesson],['Portée',d.status],[d.court,d.date+' · '+d.ref]].map(([h,s])=>'<h3>'+escapeText(h)+'</h3><p>'+escapeText(s)+'</p>').join('')+
        d.sources.map(s=>'<p><a href="'+escapeText(s.url)+'" target="_blank" rel="noopener noreferrer">'+escapeText(s.name)+' ↗</a></p>').join('');
    }
  }
  function clearAudio(){
    pending++;
    if(voice){URL.revokeObjectURL(voice.src);voice.removeAttribute('src');voice=null}
    $('audio').value='';$('reset').hidden=true;
  }
  function change(index){
    stop();clearAudio();
    idx=(index+dossiers.length)%dossiers.length;
    select(dossiers[idx].n);
    $('picker').value=d.n;
    $('intro').innerHTML='<h1>'+escapeText(d.title)+'</h1><p>'+escapeText(ep.direction)+'</p>';
    $('status').textContent='Minutage provisoire · '+tm.shots.length+' plans. Ton audio reste sur cet appareil.';
    $('seek').max=tm.duration;
    location.hash=d.n;
    details();paint(0);
  }
  $('picker').innerHTML=dossiers.map(d=>'<option value="'+d.n+'">'+d.n+'　'+escapeText(d.title)+'</option>').join('');
  $('picker').onchange=ev=>change(ev.target.selectedIndex);
  $('prev').onclick=()=>change(idx-1);
  $('next').onclick=()=>change(idx+1);
  $('play').onclick=()=>playing?stop():play();
  $('stage').onclick=$('play').onclick;
  $('seek').oninput=e=>jump(+e.target.value);
  $('reset').onclick=()=>change(idx);
  $('guide').onclick=()=>{
    const text=tm.shots.map((s,i)=>'['+(i+1)+']\n'+(s.text||'— Silence —')).join('\n\n');
    const blob=new Blob(['\ufeff'+text+'\n'],{type:'text/plain;charset=utf-8'});
    const a=Object.assign(document.createElement('a'),{href:URL.createObjectURL(blob),download:'AKTE-'+d.n+'-voix.txt'});
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  };
  document.querySelectorAll('nav button').forEach(btn=>btn.onclick=()=>{tab=btn.dataset.tab;details();paint(now)});
  $('audio').onchange=async e=>{
    const f=e.target.files[0];if(!f)return;
    stop();clearAudio();
    const ticket=pending;
    $('status').textContent='Analyse des pauses sur cet appareil…';
    let context;
    try{
      context=new AudioContext();
      const clip=await context.decodeAudioData(await f.arrayBuffer());
      if(ticket!==pending)return;
      if(clip.duration<3)throw Error('Enregistrement trop court');
      voice=new Audio(URL.createObjectURL(f));
      select(d.n,clip.duration,energy(clip.getChannelData(0),clip.sampleRate));
      $('reset').hidden=false;
      $('status').textContent='Essai local · '+f.name+' · durée et pauses détectées. Les mots affichés restent ceux du guide.';
      $('seek').max=tm.duration;
      details();paint(0);
    }catch(error){
      if(ticket===pending){change(idx);$('status').textContent='Audio illisible ou trop court. Essaie un enregistrement WAV de plus de 3 secondes.'}
    }finally{await context?.close()}
  };
  const lookup=()=>dossiers.findIndex(d=>d.n===location.hash.slice(1));
  window.addEventListener('hashchange',()=>{if(lookup()>=0&&idx!==lookup())change(lookup())});
  change(max(0,lookup()>=0?lookup():dossiers.findIndex(d=>d.n===params.get('ep'))));
}
