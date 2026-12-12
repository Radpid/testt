// Courbes indépendantes, calculées une seule fois par film. Même pose en lecture,
// à la recherche image par image et au rendu. Les coupes de caméra ne sont pas lissées.
const motion=new Map();
function prepare(id){
  if(motion.has(id))return;
  const scratch=document.createElement('canvas');
  scratch.width=54;scratch.height=96;
  const c=scratch.getContext('2d',{alpha:false});
  const frames=[];
  for(let n=0;n<=75;n++){
    const t=Math.min(n/15,4.999);
    c.reset();c.scale(.1,.1);
    const api=toolkit(c,t);
    const rows={};
    api.key=(key,values)=>{rows[key]=values;return values};
    api.preflight=true;
    api.actor=(...args)=>persona2(c,t,api,id,...args);
    films[id].draw(c,t,api);
    frames.push(rows);
  }
  motion.set(id,frames)
}
function smoothJoints(id,t,key,raw){
  const frames=motion.get(id);
  if(!frames)return raw;
  const result={...raw};
  for(const [name,delay,radius] of [['armR',.014,2.4],['armL',.02,2.25],['tilt',.032,2.2],['lean',.043,2.7],['look',-.035,1.58]]){
    const sample=(t-delay)*15;
    const den=raw[name].map(()=>0);let sum=0;
    for(let i=Math.max(0,Math.floor(sample-radius));i<=Math.min(75,sample+radius);i++){
      const row=frames[i][key];if(!row||row.face!==raw.face||Math.abs(row.k/raw.k-1)>.38||Math.abs(row.x-raw.x)>134||Math.abs(row.y-raw.y)>157)continue;
      const weight=Math.max(0,1-((i-sample)/radius)**2)**2;
      for(let j=0;j<den.length;j++)den[j]+=row[name][j]*weight;
      sum+=weight;
    }
    if(sum>.12)result[name]=den.map(v=>v/sum)
  }
  return result
}
function animate(canvas,id,t,grainy=true){prepare(id);return paintFilm(canvas,id,t,grainy)}
