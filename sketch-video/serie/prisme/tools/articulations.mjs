import {studio,keys} from './environment.mjs';
import assert from 'node:assert/strict';

// Un changement de plan déplace le personnage entier. Vérifier les distances
// locales après le lissage isole les déformations des effets de caméra.
const {browser,page,errors}=await studio(keys,54);
try{
  const result=await page.evaluate(ids=>{
    let poses=0,frames=0,layers=0,largest=0;
    const c=document.querySelector('canvas').getContext('2d',{alpha:false});
    const distance=([x,y],[u,v])=>Math.hypot(x-u,y-v);
    for(const id of ids){
      prepare(id);
      for(let f=0;f<120;f++){
        const t=f/24, A=toolkit(c,t),bodies=new Map();
        c.reset();c.scale(.1,.1);
        A.preflight=true;
        A.key=(key,values)=>smoothJoints(id,t,key,values);
        A.actor=(...args)=>{
          const [i,x,y,k=1,face,act,opts={}]=args;
          const marks=persona2(c,t,A,id,...args);
          const fail=reason=>{throw Error('Film '+id+' / image '+f+' / rôle '+i+' : '+reason)};
          if(!Object.values(marks).flat().every(Number.isFinite))fail('coordonnée invalide');
          const key=[i,x,y,k,face].join(':');
          if(!opts.only)bodies.set(key,marks);
          for(const side of ['L','R']){
            for(const [a,b,size] of [['shoulder','elbow',56],['elbow','wrist',53],['wrist','hand',9]]){
              const d=distance(marks[a+side],marks[b+side]);
              const diff=Math.abs(d-size*Math.abs(k));
              if(diff>1e-5)fail(a+' '+side+' → '+b+' '+d+' / '+size*k);
              largest=Math.max(largest,diff);
            }
            if(opts.only==='hand'+side&&bodies.has(key)){
              if(distance(marks['wrist'+side],bodies.get(key)['wrist'+side])>1e-5)fail('poignet décalé '+side);
              layers++;
            }
          }
          poses++;
          return marks;
        };
        films[id].draw(c,t,A);
        frames++;
      }
    }
    return {poses,frames,layers,largest};
  },keys);
  assert.deepEqual(errors,[]);
  assert.equal(result.frames,keys.length*120);
  assert.ok(result.layers>0&&result.poses>0);
  console.log(result);
}finally{await browser.close()}
