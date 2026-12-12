function splitWords(words,limit=805,px=67,font='Plex'){
  const pages=[];
  let row=[];
  for(const item of words){
    if(row.length && (row.length===5||width([...row,item].map(a=>a[0]).join(' '),px,font)>limit)){
      pages.push(row);row=[];
    }
    row.push(item);
  }
  if(row.length)pages.push(row);
  return pages;
}
function captions(shot,t){
  const pages=splitWords(shot.spans);
  if(!pages.length)return '';
  const row=pages.findLast(r=>r[0][1]<=t)||pages[0];
  const hot=max(0,row.findLastIndex(w=>w[1]<=t));
  const sizes=row.map(w=>width(w[0],67));
  const w=sizes.reduce((a,b)=>a+b,0)+22*(row.length-1);
  let cursor=w/2;
  const text=row.map(([txt],i)=>{
    const size=sizes[i],mid=cursor-size/2;
    cursor-=size+22;
    return (hot===i?rect(mid-size/2-9,-47,size+18,98,Y,0,9):'')+
      word(txt,mid,24,67,hot>=i?I:G,size+1,'Plex');
  }).join('');
  return group(517,1554,min(1,806/w),0,rect(-w/2-21,-52,w+58,124,G,0,17)+rect(-w/2-29,-61,w+58,124,W,4,17)+text);
}
function header(progress){
  return group(0,0,1,0,rect(-50,132,1180,54,H,3,1)+rect(92,151,603,14,W,4,8)+
    rect(95,154,597*clamp(progress),8,Y,0,4)+rect(738,132,239,53,W,4,27)+circle(768,158,20,Y,3)+
    line('M750 158h9l5 -9 6 19 5 -10h11',3)+word('@dr.aguilo',875,171,36,I,169));
}
function label(text,z) {
  const font=arabic(text)?'Plex':'Kalam';
  const w=min(819,max(216,width(text,78,font)+93));
  return group(521,301-13*(1-z),.97+.03*z,-1.7,
    rect(6-w/2,-49,w,114,G,0,13)+rect(-w/2,-59,w,114,Y,5,13)+
    word(text,0,arabic(text)?23:32,78,I,w-47,font));
}
function courtName(s){
  if(s.startsWith('Cour de justice')||s.startsWith('CJUE'))return 'EuGH';
  if(s.startsWith('Cour fédérale de justice')||s.startsWith('BGH'))return 'BGH';
  if(s==='Cour fédérale du travail')return 'Bundesarbeitsgericht';
  if(s.startsWith('CEDH'))return 'EGMR';
  return s;
}
function outro(ep,d,t){
  const rows=splitWords(d.ask.split(' ').map(w=>[w]),775,76);
  const rise=smooth(t/.32);
  const sheet=rect(-430,-505,860,1010,W,6,22)+rect(-345,-465,690,103,I,0,15)+
    word(courtName(d.court),0,-395,48,W,630)+word(d.date,0,-284,51,I,675)+
    line('M-289 -244Q-77 -237 283 -246',36,Y)+word(d.ref,0,-217,49,I,649)+
    line('M-347 -141H344',4,G)+rows.map((r,j)=>word(r.map(w=>w[0]).join(' '),0,137+105*(j-(rows.length-1)/2),76,I,775)).join('')+
    line('M-163 389Q0 377 163 389',12,Y,smooth((t-.37)/.68));
  return label(ep.title,1)+group(525,951+70*(1-rise),1,-3,rect(-452,-527,904,1057,H,5,24))+
    group(525,951+70*(1-rise),1,.8,sheet)+word('@dr.aguilo',531,1586,52,I);
}
function curtain(kind,q) {
  if(q>=1||kind==='cut')return '';
  const z=smooth(q);
  switch(kind) {
    case 'iris': return circle(540,913,639+1070*z,'none',1300*(1-z));
    case 'shutter':return rect(-20,-8,1120,968*(1-z),H,4,0)+rect(-20,960+961*z,1120,969*(1-z),H,4,0);
    case 'page':return group(1140*z,0,1,0,path('M-96 -5H1084V1932H-96Z',W,5)+path('M-96 -5L150 -5L-96 412Z',Y,6)+line('M-70 3L156 3',4));
    case 'slide':return group(0,-2010*z,1,0,rect(-100,0,1300,1950,H,4,0)+rect(-20,1854,1170,107,Y,4,0));
    case 'flash':return group(0,0,1,0,rect(-10,-10,1110,1950,P,0),1-z);
    case 'wipe':return group(-1340*z,0,1,0,path('M-1 -5H1337L1107 1940H-1Z',Y,5)+path('M-1 -5H1270L1050 1940H-1Z',P,4));
    default:throw Error('Transition inconnue '+kind);
  }
}
function compose(ep,d,tm,t) {
  const shot=tm.shots.find(s=>t<s.stop);
  let body;
  if(!shot)body=outro(ep,d,t-tm.end);
  else{
    const p=clamp((t-shot.start)/(shot.stop-shot.start));
    const raw=ep.draw(shot.i,p,atelier(ep,d,p,t));
    if(!raw||typeof raw!=='string')throw Error('Plan vide '+d.n+'/'+shot.i);
    const duration=min(.32,(shot.stop-shot.start)*.16);
    body=raw+label(shot.label,smooth((t-shot.start)/.27))+captions(shot,t)+
      (shot.i?curtain(shot.transition,(t-shot.start)/duration):'');
  }
  const svg=defs+rect(-12,-12,1104,1944,P,0,0)+rect(-12,-12,1104,1944,'url(#dots)',0)+body+header(t/tm.duration);
  if(/=>|NaN|undefined|\bInfinity\b/.test(svg))throw Error('Coordonnées invalides '+d.n+'/'+shot?.i);
  return svg;
}
