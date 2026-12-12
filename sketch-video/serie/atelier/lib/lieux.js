// Plan lointain, architecture et mobilier sont composés séparément des gestes.
function decor(type,variant,n,t,p) {
  const v=+n+variant*7, sign=v%2?1:-1, night=type==='night';
  const drift=sign*(smooth(p)-.5)*24;
  const lines=(x,y,n,w,h,sw=3,col=G)=>seq(n,i=>line('M'+x+' '+(y+i*h)+' l'+w+' -1',sw,col));
  const pin=(x,y)=>circle(x,y,7,Y,2);
  function bay(x,y,w,h,sky=false) {
    const panorama=seq(8,i=>{
      const a=i*(w-28)/8+14,b=h*.55+(v*5+i*43)%Math.floor(.29*h);
      return rect(a,b,(w-28)/8,h-b-15,i%2?L:H,2,0)+seq(3,j=>rect(a+6+j*(w-28)/27,b+8,w*.017,11,night&&((i+j)%3===0)?Y:W,1,1));
    });
    return group(x,y,1,0,rect(0,0,w,h,H)+rect(13,13,w-26,h-26,night?'url(#carbone)':W,3)+
      circle(.65*w+drift,95,37,night?P:Y,2)+(night?circle(.65*w+15+drift,82,31,I,0):'')+
      panorama+line('M41 157l68 -79 M54 195l46 -53 M'+(w-99)+' 224l51 -67',7,night?W:L)+
      (sky?'':rect(w*.45,12,17,h-24,P)+rect(9,h*.48,w-18,12,W)+rect(-15,h-12,w+30,31,W,3)));
  }
  function board(x,y,w,h){
    return group(x,y,1,0,rect(0,0,w,h,H,4,8)+rect(12,11,w-24,h-22,P,3)+
      seq(3,i=>group((i+1)*w/4,80+i%2*34,.5,((i*31+v)%13)-7,prop('sheet',0,0)+pin(0,-95)))+
      lines(51,h-85,3,w-112,19)+rect(w-117,h-15,68,12,Y,3));
  }
  function cabinet(x,y,w,h) {
    const m=Math.ceil(w/150);
    return group(x,y,1,0,rect(0,0,w,h,W,4)+seq(m,i=>rect(5+i*w/m,6,w/m-10,h-12,P,3)+
      lines(25+i*w/m,53,4,w/m-52,14)+rect(w/m*(i+1)-42,h*.46,14,55,H,3)+
      rect(27+i*w/m,h*.27,w/m-56,35,i===v%m?Y:W,3)+circle(29+i*w/m,h*.47,7,H,3)));
  }
  const vials=seq(8,i=>{
    const h=57+(v*3+13*i)%57;
    return group(53+i*61,0,1,0,rect(-21,-h,42,h,W,3,11)+rect(-14,-h-12,28,16,H,3)+rect(-20,-h*.72,40,26,i===v%8?Y:L,2));
  });
  const shelf=group(0,0,1,0,rect(0,0,545,277,W)+group(0,131,1,0,vials)+group(0,265,1,0,vials)+rect(0,131,546,12,H,3)+rect(-14,269,570,19,H,3));
  const lamp=group(0,0,1,0,line('M0 -450V-66',9)+rect(-24,-108,48,50,H)+path('M-108 -6Q-75 -114 0 -99 Q75 -114 108 -6Z',H)+path('M-107 -6Q-33 42 108 -6Z',Y,4));
  const plant=group(0,0,1,0,seq(6,i=>group(0,0,.7+(i%3)*.14,-55+i*21+2*sin(t*.71+i),path('M0 0Q-66 -80 2 -186 Q61 -92 0 0Z',i%2?H:P,3)+line('M0 0Q-7 -77 3 -142',2)))+path('M-74 0H74L53 125H-55Z',W)+rect(-85,-13,170,28,H));
  function door(x,y,w,h){
    return group(x,y,1,0,rect(0,0,w,h,H,5,3)+rect(18,18,w-36,h-18,P,4,0)+
      rect(54,85,w-108,h*.33,W,4)+lines(65,118,5,w-130,29,3)+
      rect(47,h*.51,57,21,H)+rect(32,h-115,w-64,92,H,3));
  }
  const floor=path('M-120 1284L1200 1284V1940H-120Z',L,2)+rect(-130,1240,1330,45,H,3)+
    seq(13,i=>line('M'+(540+drift+(i-6)*136)+' 1285 l'+((i-6)*205)+' 650',3,G))+
    seq(5,i=>line('M-150 '+(1321+i*51+i*i*23)+'h1400',3,G));
  let back='',front='';
  switch(type) {
    case 'corridor':case 'night':
      back=path('M-110 0 L310 501 H770 L1190 0 V1320 L770 1130 H310 L-110 1320Z',night?H:P,3)+
        rect(310,501,460,634,W,3)+door(367,548,345,584)+
        seq(2,i=>`<g transform="translate(${i*1080} 0) scale(${i?-1:1} 1)">`+
        path('M-64 743L309 810V840L-64 786Z',Y,3)+path('M-28 349L211 507V1172L-28 1285Z',W,5)+
        path('M12 480L181 571V759L12 712Z',H,4)+line('M5 881L63 876',12)+line('M312 1130L-61 1394',4)+'</g>')+
        seq(3,i=>rect(323+i*53,196+i*100,434-106*i,53-i*9,W,4));
      break;
    case 'clinic':case 'lab':case 'theatre':case 'ward':case 'care':
      back=seq(11,i=>line('M'+(i*132-92)+' 396v665',2,L))+lines(-110,447,6,1310,109,2,L);
      back+=type==='care'||type==='ward'?bay(-43,385,591,526):type==='theatre'?prop('monitor',241,619,2.1):group(-38,469+v%3*37,1,0,shelf);
      back+=type==='theatre'?group(802,522,1,0,line('M129 -410V-219L0 -178V0',24)+circle(0,0,163,H)+circle(0,0,137,W)+seq(6,i=>group(0,0,1,i*60,circle(0,84,38,Y)))):cabinet(758,443,405,528);
      back+=rect(-112,991,1300,36,W,4)+cabinet(-62,1026,1222,244);
      if(type==='ward'||type==='care')front+=prop('bed',313,1198,1.28)+group(904,1110,.94,0,plant);
      if(type==='lab')front+=group(132,988,1.33,0,vials);
      if(type==='clinic'){
        if(v%3===0)back+=board(-45,465,557,358);
        if(v%3===1)back+=bay(-45,455,552,514);
        front+=prop('cross',620,575,.62);
      }
      break;
    case 'locker':back=cabinet(-54,388,1187,901);front=group(60,1195,1,0,rect(0,0,960,49,H)+line('M50 50v152M910 50v152',17));break;
    case 'court':
      back=rect(-81,379,1260,907,H,3,0)+seq(9,i=>rect(i*152-117,404,138,824,P,4,2))+
        path('M-86 401L540 240L1166 401Z',W,4)+rect(-86,395,1252,26,H,3)+circle(540,586,151,W,5)+prop('scale',540,584,1.04)+
        seq(2,i=>group(i?944:136,0,1,0,rect(-69,432,138,721,W)+seq(4,j=>rect(-54+28*j,492,17,605,H,2))+rect(-95,420,190,49,H)));
      // Panneaux, baies hautes ou bibliothèque selon la salle d'audience.
      if(v%5===1)back=board(178,427,724,518)+seq(2,i=>bay(i?932:-120,405,272,697))+prop('scale',540,719,1.04);
      if(v%5===2)back=bay(-70,409,1220,605)+group(0,0,1,0,seq(3,i=>rect(83+410*i,404,76,709,H,4,0)));
      if(v%5===3)back=rect(-66,364,1241,802,H)+seq(4,j=>group(-81,486+159*j,1,0,
        seq(30,i=>rect(i*43,24-(i+v+j)%4*7,36,116+(i+v+j)%4*7,(i+v+j)%3?W:H,2,2)+line('M'+(8+i*43)+' 48h21',6,G))+rect(-8,144,1310,16,P)))+
        rect(363,375,353,418,W,4)+prop('scale',539,570,1.22);
      if(v%5===4)back=seq(5,i=>group(-80+i*269,452,1,0,path('M0 611 V118 A119 119 0 0 1 238 118 V611Z',H)+path('M19 611 V122 A100 100 0 0 1 219 122 V611Z',W)+line('M118 24v560M19 133H219',8,G)));
      front=rect(-95,1080,1270,232,H)+rect(-95,1051,1270,38,P)+seq(9,i=>rect(i*145-88,1114,105,154,P,4));
      break;
    case 'home':
      back=bay(496,395,490,545)+group(165,508,.98,0,lamp)+rect(-115,974,972,266,H,5,77)+
        seq(3,i=>rect(-84+308*i,919,326,249,P,4,52))+rect(-110,1126,932,128,W,5,41);
      front=group(943,1176,1.42,0,plant);break;
    case 'school':
      back=board(41,447,994,484)+rect(-60,1028,1200,24,H)+seq(4,i=>prop('chair',32+330*i,1173,.88));break;
    case 'street':
      back=group(0,0,1,0,bay(-152,49,1390,1230,true))+rect(654,415,552,868,P,5)+prop('cross',880,523,.75)+
        seq(3,i=>seq(2,j=>rect(712+i*139,654+j*171,93,135,H,4)))+door(724,997,311,288);
      front=path('M-120 1316H1200V1722H-120Z',G,3)+seq(7,i=>path('M'+(i*199-135)+' 1383h122l-66 89h-135Z',W,1));break;
    case 'studio':back=seq(4,i=>line('M-74 '+(519+i*248)+'l1240 -37',2,L));break;
    case 'office':
      back=bay(-74,388,521,572)+board(524,430,569,403)+cabinet(283,1014,930,261)+group(69,1116,1.27,0,plant);break;
    default:throw Error('Lieu inconnu '+type);
  }
  // Les éléments secondaires passent au crayon. Le contraste intégral est réservé au jeu.
  const room=group(drift,0,1,0,floor+back+(type==='studio'?'':line('M-100 367Q540 372 1220 366',3,G)),night?.75:.57)+group(drift*.4,0,1,0,front,.8);
  return v%2===0&&type!=='ward'&&type!=='care'?'<g transform="translate(1080 0) scale(-1 1)">'+room+'</g>':room;
}
