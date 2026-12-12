// Le même calcul s'applique en lecture, au rendu et aux exports SRT.
// Le découpage par silences ne suppose aucune reconnaissance de la darija.
function energy(samples,sr) {
  const values=[], step=Math.max(1,Math.round(sr/50));
  for(let i=0;i<samples.length;i+=step) {
    let v=0;
    for(let j=i;j<Math.min(i+step,samples.length);j++) v+=samples[j]**2;
    values.push(Math.sqrt(v/step));
  }
  return values;
}
function timeline(d,ep,seconds=0,rms=[],alignment=null){
  const words=ep.beats.map(([,text])=>(text==='$hook'?d.hook:text).trim().split(/\s+/u).filter(Boolean));
  const mass=words.map(ws=>ws.map(w=>.6+.07*Math.min(11,w.replace(/[،.؟!…]/gu,'').length)));
  const sum=arr=>arr.reduce((a,b)=>a+b,0);
  const lengths=mass.map(ws=>ws.length?sum(ws)/2.48+.38:1.6);
  const total=sum(lengths);
  const end=seconds||Math.max(56.8,total);
  const ticks=[0], method=alignment?'alignement':seconds?'durée et pauses':'guide';
  const sound=rms.length?[...rms].sort((a,b)=>a-b)[Math.floor(.83*rms.length)]:0;
  // Respecter l'ordre même si le narrateur marque une pause au milieu d'une phrase.
  const cuts=lengths.map((_,i)=>end*sum(lengths.slice(0,i))/total).concat(end);
  for(let i=1;i<lengths.length;i++){
    const expected=cuts[i];
    let best=expected;
    const search=Math.min(1.48,.35*Math.min(expected-cuts[i-1],cuts[i+1]-expected));
    const a=alignment?.find(w=>w.id===i);
    if(a&&a.conf>=.36&&a.start>ticks.at(-1)+.26&&a.start<end-.3) best=a.start;
    else if(sound&&words[i].length&&words[i-1].length){
      let cost=Infinity;
      for(let j=Math.round((expected-search)*50);j<(expected+search)*50;j++){
        const loudness=sum(rms.slice(j-4,j+4))/(8*sound);
        const price=Math.min(1,loudness)+.53*((j/50-expected)/search)**2;
        if(price<cost){best=j/50;cost=price}
      }
    }
    ticks.push(best);
  }
  ticks.push(end);
  if(ticks.some((v,i)=>i&&v<=ticks[i-1]))return timeline(d,ep,seconds,rms,null);
  const shots=ep.beats.map(([label,_,plan,transition],i)=>{
    const start=ticks[i], stop=ticks[i+1], a=alignment?.find(w=>w.id===i);
    const spans=words[i].map((w,j)=>{
      const startWord=start+(stop-start)*sum(mass[i].slice(0,j))/sum(mass[i]);
      return [w,startWord];
    });
    if(a&&a.conf>=.36&&a.words.length===spans.length&&a.words.every(([s],j)=>s<stop&&s>=start-.1&&(!j||s>a.words[j-1][0]))) {
      spans.forEach((v,j)=>v[1]=Math.max(start,a.words[j][0]));
    }
    return {i,start,stop,label,plan,transition,spans,text:words[i].join(' '),conf:a?.conf??null};
  });
  return {shots,method,end,duration:end+3.2};
}
