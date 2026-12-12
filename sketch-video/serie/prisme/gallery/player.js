(async () => {
  const get=id=>document.getElementById(id);
  const canvas=get('screen'), menu=get('cases'), slider=get('scrub'), star=get('star');
  const speeds=document.querySelectorAll('[data-speed]');
  const total=dossiers.length;
  let fps=24, length=5*fps,study=false;
  const store='akte-persona-v2-favoris';
  let favorites=new Set();
  try { favorites=new Set(JSON.parse(localStorage.getItem(store)||'[]')); } catch {}
  let index=0, frame=0, position=0, rate=1, running=true, origin=performance.now();
  const resetZoom=loupe(canvas,get('zoom'),()=>draw(frame,true));
  const syncSon=demarrerSon(clips,get('sound'),()=>({
    id:study?'encre':dossiers[index].n,playing:running,time:sample(performance.now())/fps,speed:rate
  }))||(()=>{});
  function menuOptions(){
    const saved=dossiers.filter(d=>favorites.has(d.n));
    const section=(label,items)=>{
      const group=document.createElement('optgroup');
      group.label=label;
      for(const d of items) group.append(new Option(d.n+' · '+d.title,d.n));
      menu.append(group);
    };
    menu.replaceChildren();
    if(saved.length) section('Favoris ('+saved.length+')',saved);
    section('Tous les dossiers ('+total+')',dossiers);
    menu.value=dossiers[index].n;
  }
  function showStar(){
    const active=favorites.has(dossiers[index].n);
    star.setAttribute('aria-pressed',String(active));
    star.title=active?'Retirer des favoris':'Ajouter aux favoris';
    star.setAttribute('aria-label',star.title);
  }
  function draw(n,force=false){
    if(n===frame&&!force)return;
    frame=n;
    if(study)paintFilm(canvas,'encre',n/fps);else animate(canvas,dossiers[index].n,n/fps);
    slider.value=n;
    slider.setAttribute('aria-valuetext','Image '+(n+1)+' sur '+length);
    slider.style.setProperty('--pct',(100*n/(length-1))+'%');
    get('time').textContent=(n/fps).toFixed(2).replace('.',',');
  }
  function sample(now){
    return running?(position+Math.max(0,now-origin)*rate*fps/1000)%length:position;
  }
  function update(now){
    if(running)draw(Math.floor(sample(now)));
    requestAnimationFrame(update);
  }
  function play(on){
    if(on===running)return;
    const now=performance.now();
    position=running?frame:position;
    origin=now;
    running=on;syncSon();
    get('play').title=(running?'Pause':'Lecture')+' (espace)';
    get('play').setAttribute('aria-label',running?'Pause':'Lecture');
    get('glyph').setAttribute('d',running?'M6 4h4v16H6zM14 4h4v16h-4z':'M6 4l14 8-14 8z');
  }
  function seek(n){
    play(false);
    position=(n+length)%length;
    draw(position);
  }
  function load(n,isStudy=false){
    resetZoom();
    index=(n+total)%total;
    study=isStudy;
    fps=study?30:24;length=study?180:120;
    slider.max=length-1;
    get('seconds').textContent=study?'6,00 s':'5,00 s';
    get('rate').textContent=fps+' images/s';
    get('encre').textContent=study?'Retour aux films':'Étude à l’encre';
    get('hook').parentElement.hidden=study;
    star.parentElement.style.display=study?'none':'flex';
    if(study){
      get('film').textContent='Le regard';
      get('caseName').textContent='Étude de personnage';
      get('story').textContent='La médecin suspend son geste avant de lever les yeux. Suis la pointe du stylo, puis la réaction des sourcils et le balancement des mèches. Cette étude à l’encre explore un dessin plus détaillé que celui des 46 films.';
      menu.value='';
      document.title='AKTE · Étude à l’encre';
      canvas.setAttribute('aria-label','La médecin relève les yeux');
      draw(0,true);
      position=0;origin=performance.now();syncSon();
      if(location.hash!=='#encre'){try{history.replaceState(null,'','#encre')}catch{location.hash='encre'}}
      return;
    }
    const d=dossiers[index];
    const title=films[d.n].name;
    document.title='AKTE '+d.n+' · '+title+' · Persona V2.1';
    get('film').textContent=title;
    get('caseName').textContent=d.n+' · '+d.title;
    get('number').textContent=d.n;
    get('total').textContent='/ '+total;
    get('hook').textContent=d.short;
    get('story').textContent=d.story;
    canvas.setAttribute('aria-label',d.title+' — '+title);
    menu.value=d.n;
    showStar();
    draw(0,true);
    position=0;
    origin=performance.now();syncSon();
    if(location.hash!=='#'+d.n){
      try{history.replaceState(null,'','#'+d.n)}catch{location.hash=d.n}
    }
  }
  function fromHash(){
    const target=dossiers.findIndex(d=>d.n===location.hash.slice(1));
    return target<0?0:target;
  }
  await readyFonts();
  menuOptions();
  load(fromHash(),location.hash==='#encre');
  get('encre').onclick=()=>load(index,!study);
  window.addEventListener('hashchange',()=>{if(fromHash()!==index||study!==(location.hash==='#encre'))load(fromHash(),location.hash==='#encre')});
  get('next').onclick=()=>load(study?0:index+1);
  get('prev').onclick=()=>load(index-1);
  menu.onchange=()=>load(dossiers.findIndex(d=>d.n===menu.value));
  star.onclick=()=>{
    const id=dossiers[index].n;
    if(favorites.has(id))favorites.delete(id);else favorites.add(id);
    try { localStorage.setItem(store,JSON.stringify([...favorites])) } catch {}
    showStar();
    menuOptions();
  };
  get('play').onclick=canvas.onclick=()=>play(!running);
  get('back').onclick=()=>seek(frame-1);
  get('forward').onclick=()=>seek(frame+1);
  slider.oninput=()=>seek(Number(slider.value));
  for(const speed of speeds) speed.onclick=()=>{
    const now=performance.now();
    position=sample(now);
    origin=now;
    rate=Number(speed.dataset.speed);syncSon();
    for(const button of speeds)button.setAttribute('aria-pressed',String(button===speed));
  };
  document.addEventListener('keydown',event=>{
    if(event.altKey||event.metaKey||event.ctrlKey||event.target===menu)return;
    if(event.key===' '&&!event.target.closest('button')){
      event.preventDefault();
      play(!running);
    }
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
      event.preventDefault();
      const direction=event.key==='ArrowRight'?1:-1;
      if(event.shiftKey) load(index+direction);else seek(frame+direction);
    }
  });
  requestAnimationFrame(update);
})();
