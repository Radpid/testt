import {screen} from '../tools/headless.mjs';
import {dir} from '../tools/bundle.mjs';
import fs from 'node:fs';
const {page,browser,errors,frame}=await screen(198,process.argv.includes('--partial'));
const stills=process.argv.includes('--stills');
const ids=process.argv.filter(s=>/^\d\d$/.test(s));
try {
  const cases=await page.evaluate(()=>studio.dossiers.map(d=>d.n));
  const unique=await page.evaluate(()=>{
    const roles=new Set();
    for(const ep of Object.values(studio.episodes)){
      for(const role of ep.cast){
        const {look,hair,outfit}=role,base=Persona.LOOKS[look];
        if(!base||!Persona.HAIR[hair]||!Persona.OUTFITS[outfit])throw Error('Profil Persona inconnu '+JSON.stringify(role));
        const key=[look,hair,hair==='bald'?'-':role.hairTone??base.hairTone,role.glasses??base.glasses,role.beard??base.beard,outfit].join(':');
        if(roles.has(key))throw Error('Distribution répétée '+key);
        roles.add(key);
      }
    }
    return roles.size;
  });
  const totals={unique,dossiers:0,roles:0,plans:0,frames:0,seconds:0,links:0};
  fs.mkdirSync(dir+'out/qa',{recursive:true});
  for(const n of cases) {
    if(ids.length&&!ids.includes(n))continue;
    const r=await page.evaluate(n=>{
      const ep=studio.episodes[n],d=studio.dossiers.find(d=>d.n===n);
      const issues=[],tm=studio.select(n), samples=[],roles=new Set();
      let count=0;
      if(ep.beats.length<8||!ep.title||!ep.direction)issues.push('incomplet');
      for(const b of tm.shots) {
        try {
          if(!b.plan||!b.label)issues.push('manque un libellé');
          if(/[a-z]/i.test(b.text))issues.push('voix avec texte latin '+b.i+' '+b.text);
          const frames=[];
          for(const p of [0,.025,.22,.52,.79,.9999,1]){
            const t=b.start+(b.stop-b.start)*p;
            const api=studio.atelier(ep,d,p,t);
            for(const method of ['actor','rig']){
              const original=api[method];
              api[method]=(...args)=>{roles.add(args[0]);return original(...args)};
            }
            const raw=ep.draw(b.i,p,api);
            if(!raw||/=>|undefined|NaN|Infinity/.test(raw))throw Error('géométrie du plan');
            frames.push(raw);
            count++;
          }
          if(new Set(frames).size<3)issues.push('trop peu de mouvement '+b.i);
          studio.draw((b.start+b.stop)/2);
          samples.push((b.start+b.stop)/2);
        }catch(e){issues.push('Plan '+b.i+' '+e.message)}
      }
      studio.draw(tm.end+1.6);
      return {duration:tm.duration,plans:tm.shots.length,links:d.sources.length,roles:ep.cast.length,unused:ep.cast.map((_,i)=>roles.has(i)?null:i).filter(i=>i!==null),count,issues,samples};
    },n);
    totals.dossiers++;totals.roles+=r.roles;totals.plans+=r.plans;totals.frames+=r.count;totals.seconds+=r.duration;totals.links+=r.links;
    if(r.unused.length)console.warn(n,'rôles non vus',r.unused);
    if(r.issues.length)errors.push(n+' '+r.issues.join(' / '));
    if(stills)for(const [i,t] of r.samples.entries())fs.writeFileSync(dir+'out/qa/'+n+'-'+('0'+i).slice(-2)+'.jpg',await frame(t));
    if(errors.length)console.error(n,errors.slice(-3));
    if(+n%5===0)console.log(n,totals.frames);
  }
  console.log(totals);
  if(errors.length)throw Error([...new Set(errors)].join('\n').slice(0,3200));
}finally{await browser.close()}
