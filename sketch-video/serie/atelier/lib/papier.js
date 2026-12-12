// Géométrie exprimée dans le repère du Reel. Les SVG restent éditables à toute échelle.
const I='#1C1A1C', Y='#F8CE4E', P='#F7F7F1', W='#FFFFFF', G='#9A9A94', H='url(#mine)', L='#E6E6E1';
const {sin,cos,PI,min,max,abs}=Math;
const clamp=x=>min(1,max(0,x)), smooth=x=>clamp(x)**2*(3-2*clamp(x)), round=x=>Math.round(x*100)/100;
const escapeText=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const group=(x,y,k,deg,body,opacity=1)=>`<g transform="translate(${round(x)} ${round(y)}) rotate(${round(deg)}) scale(${round(k*100)/100})" opacity="${round(clamp(opacity))}">${body}</g>`;
const cam=(x,y,k,body)=>group(x*(1-k),y*(1-k),k,0,body);
const rect=(x,y,w,h,fill=W,sw=4,r=7)=>`<rect x="${x}" y="${y}" width="${max(0,w)}" height="${max(0,h)}" rx="${r}" fill="${fill}" stroke="${I}" stroke-width="${sw}"/>`;
const circle=(x,y,r,fill=W,sw=4)=>`<circle cx="${x}" cy="${y}" r="${max(0,r)}" fill="${fill}" stroke="${I}" stroke-width="${sw}"/>`;
const path=(d,fill='none',sw=4,stroke=I)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const line=(d,sw=4,color=I,progress=1)=>`<path d="${d}" fill="none" stroke="${color}" stroke-width="${sw}" ${progress<1?'pathLength="1" stroke-dasharray="1" stroke-dashoffset="'+(1-clamp(progress))+'"':''}/>`;
const defs=`<defs>
<pattern id="mine" patternUnits="userSpaceOnUse" width="13" height="13"><rect width="13" height="13" fill="${P}"/>${line('M-3 3L4 -4 M-2 15L15 -2 M9 17L17 9',2.1,G)}</pattern>
<pattern id="dots" patternUnits="userSpaceOnUse" width="33" height="33">${circle(12,12,1.7,'#C6C6C1',0)}</pattern>
<pattern id="carbone" width="11" height="11" patternUnits="userSpaceOnUse">${rect(0,0,11,11,I,0,0)+line('M-2 2L13 12 M-3 -5L12 5',1,'#494948')}</pattern></defs>`;
const measure=document.createElement('canvas').getContext('2d');
const arabic=txt=>/[\u0600-\u06ff]/u.test(txt);
function width(txt,size=54,font=arabic(txt)?'Plex':'Kalam'){
  measure.font='700 '+size+'px '+font;
  return measure.measureText(String(txt)).width;
}
function word(txt,x,y,size=54,color=I,maxWidth=600,font=arabic(txt)?'Plex':'Kalam'){
  const px=min(size,size*maxWidth/max(1,width(txt,size,font)));
  return `<text x="${x}" y="${y}" direction="${arabic(txt)?'rtl':'ltr'}" font-family="${font}" font-size="${px}" font-weight="700" fill="${color}" text-anchor="middle">${escapeText(txt)}</text>`;
}
function card(txt,x,y,k=1,rot=0){
  const w=min(width(txt,53)+85,550);
  return group(x,y,k,rot,rect(7-w/2,-44,w,98,I,0)+rect(-w/2,-52,w,98,W,5)+line('M'+(-w*.37)+' 20 l'+w*.74+' -3',18,Y)+word(txt,0,14,53,I,w-40));
}
function desk(y=1180){
  return group(0,y,1,0,path('M-60 0 L1140 -4 V1200 H-60Z',L,5)+path('M-60 0 L1140 -4 V85 L-60 90Z',W,5)+
    path('M-60 90 L1140 85 v26 L-60 119Z',H,4)+line('M-20 27L323 25 M487 35L991 30 M-10 146L1090 140',2,G)+
    seq(4,i=>rect(72+258*i,187,190,101,P,2)+rect(131+i*258,206,70,10,H,2)));
}
function prop(type,x,y,k=1,deg=0){
  let b='';
  const paper=rect(-91,-120,182,240,W,5);
  const rows=(y,n=5)=>seq(n,i=>line('M-63 '+(y+i*23)+' q52 -1 '+(123-((i*37)%28))+' 0',i===0?7:4,i===0?I:G));
  const trace='M-81 5L-43 5 -34 -8 -23 20 -10 -40 3 26 15 4 38 4 47 -10 59 4 81 4';
  switch(type){
    case 'sheet': b=paper+rect(-65,-95,42,14,Y,0)+rows(-52)+line('M-6 89 q22 -47 24 -14 t45 -6',3);break;
    case 'folder': b=path('M-117 88 V-99 H-28 L-6 -75 H108 V89Z',H,5)+group(1,-13,.87,-5,paper+rows(-90))+path('M-116 88 L-127 -52 H123 L112 88 Z',Y,5)+rect(-92,-26,133,60,W,3)+line('M-78 -9h64 M-78 14h105',4);break;
    case 'phone': case 'tablet': {
      const w=type==='tablet'?170:120;
      b=rect(-w/2,-115,w,230,I,5,21)+rect(9-w/2,-104,w-18,199,P,0,13)+rect(-23,-108,46,16,I,0)+circle(0,44,21,Y,3)+line('M-10 44q10 -12 20 0',6)+circle(0,-37,17,W,3)+line('M-26 4q26 -40 52 0Z',4)+rect(-18,101,36,4,W,0);break;
    }
    case 'monitor':case 'laptop':
      b=type==='laptop'?path('M-120 58 H120 L147 95 H-147Z',H,5)+line('M-31 86h62',6):rect(-17,42,34,41,H,4)+rect(-72,82,144,14,W,4);
      b+=rect(-126,-100,252,159,W,5,14)+rect(-113,-87,226,125,I,0)+group(0,-21,1.16,0,line(trace,5,Y))+circle(104,48,4,Y,1);break;
    case 'watch':b=rect(-46,-138,92,276,H,4,19);
    // fall through
    case 'clock':b+=circle(0,0,101,H,5)+circle(0,0,92,W,4)+seq(12,i=>group(0,0,1,i*30,line('M0 -78v11',5)))+line('M-40 -20L0 0 30 -56',7)+circle(0,0,9,Y,3);break;
    case 'book':b=rect(-89,-103,182,221,H,5)+rect(-96,-116,182,221,Y,5)+line('M-70 -112V102',4)+rect(-45,-66,104,75,W,4)+line('M-27 -43h67 M-27 -20h38',5);break;
    case 'clipboard':b=rect(-107,-126,214,264,H,6,12)+paper+rect(-45,-137,90,42,Y,5)+rows(-68,5)+line('M7 79l21 19 41 -52',9);break;
    case 'bag':b=rect(-50,-103,100,64,H,9,20)+rect(-124,-62,248,166,H,5,26)+rect(-116,-58,232,146,W,4,24)+line('M-115 -28h230',5)+rect(-29,-40,58,25,Y,4)+group(0,35,.49,0,prop('cross',0,0));break;
    case 'calendar':b=rect(-109,-100,218,214,W,5)+rect(-109,-100,218,50,Y,5)+seq(4,i=>line('M'+(-76+50*i)+' -118v36',9))+seq(20,i=>rect(-87+i%5*37,-28+Math.floor(i/5)*32,23,20,i===8?Y:P,2,2));break;
    case 'pen':b=path('M-11 -105H11 V84 L0 117 -11 84Z',Y,5)+line('M-10 83H10 M0 110v7 M-12 -85h-12v41',5);break;
    case 'stamp':b=path('M-22 39 Q-14 -29 -38 -57 C-85 -127 85 -127 38 -57 Q14 -29 22 39Z',H,5)+rect(-94,33,188,47,Y,5)+rect(-90,80,180,17,I);break;
    case 'envelope':b=rect(-124,-83,248,166,W,5)+path('M-120 -79L0 15 120 -79Z',P,4)+line('M-122 80L-36 -9 M122 80L36 -9',4)+circle(0,15,20,Y,4);break;
    case 'bell':b=circle(0,63,29,I)+circle(0,-84,17,W)+path('M-88 61Q-64 35 -63 -14C-60 -106 60 -106 63 -14 Q64 35 88 61Z',Y,5)+line('M-72 41H72 M-81 -55q-19 18 -17 46 M81 -55q19 18 17 46',5);break;
    case 'key':b=path('M-13 -21V97H38V72H16V51H45V27H13V-21Z',Y,5)+circle(0,-58,53,Y,5)+circle(0,-62,25,P,5);break;
    case 'badge': b=path('M-61 -148L0 -47 61 -148', 'none',13)+rect(-93,-56,186,133,W,5)+rect(-25,-75,50,37,Y)+circle(-46,-6,19)+path('M-78 47Q-47 -24 -15 47Z',H)+line('M3 -6h57 M3 20h70 M3 46h39',5);break;
    case 'chair': b=path('M-76 -108Q-110 -108 -92 31H94Q109 -107 76 -108Z',H,5)+line('M-74 26L-87 162 M74 26L87 162',14)+rect(-108,16,216,34,W);break;
    case 'scale':b=line('M0 -87V91 M-64 91H64 M-111 -63H111',10)+circle(0,-63,13,Y)+seq(2,i=>group(i?92:-92,-60,1,0,line('M-40 83L0 0 40 83',4)+path('M-49 83Q0 154 49 83Z',Y,4)));break;
    case 'glass':b=path('M-70 -95H70L52 98H-52Z',W)+path('M-61 -14Q-18 -1 60 -17L50 95H-50Z',H,2);break;
    case 'cup':b=circle(65,0,51,H,5)+circle(65,0,29,P,4)+path('M-80 -68H73L63 47Q57 81 20 81H-27Q-66 81 -70 47Z',W,5)+line('M-49 -96q-15 -16 2 -35 M-5 -96q-15 -18 2 -35',5,G);break;
    case 'heart':b=path('M0 94C-187 -24 -52 -148 0 -49C52 -148 187 -24 0 94Z',Y,5);break;
    case 'alert':b=path('M-104 78L0 -103 104 78Z',Y,7)+line('M0 -37V17 M0 46v1',15);break;
    case 'lock':b=rect(-54,-110,108,116,'none',17,49)+rect(-82,-26,164,128,Y,6,12)+circle(0,22,17,I)+line('M0 23V65',16);break;
    case 'check':b=circle(0,0,92,Y,5)+line('M-50 -1l37 38 68 -80',14);break;
    case 'cross':b=path('M-29 -88H29V-29H88V29H29V88H-29V29H-88V-29H-29Z',Y,5);break;
    case 'bed':b=seq(2,i=>group(i?245:-245,43,1,0,line('M0 0v86',16)+circle(0,84,24,H,6)+circle(0,84,7,I)))+rect(-323,-5,646,63,H,5)+rect(-320,-78,640,86,W,6,29)+group(-209,-101,1,-7,rect(-93,-29,186,58,W,5,22))+path('M-110 -71Q-75 -94 262 -83Q319 -80 313 -37L303 31Q141 12 -111 36Z',P,5)+line('M-84 -62L-90 30 M-323 -154V43 M323 -87V43',12);break;
    default:throw Error('Accessoire inconnu '+type);
  }
  return group(x,y,k,deg,b);
}
