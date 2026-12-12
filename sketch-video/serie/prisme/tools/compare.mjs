import fs from 'node:fs';
import {studio,dir,read} from './environment.mjs';

// The same published roles, scale and limb angles go to both renderers.
// Keep the V1 drawing code isolated so the names it defines cannot mask V2.
const {browser,page,errors}=await studio([],216);
try{
  const v1=['../../engine/vendor/rough.js','../lib/cast.js','../lib/sketch-cast.js','../lib/persona.js','../../videos/akte-hamm-erbe/v8-mains.js','../atelier/lib/papier.js','../atelier/lib/personnages.js'];
  await page.addScriptTag({content:'(()=>{\n'+v1.map(read).join('\n;\n')+'\nwindow.olderActor=playRole;\n})();'});
  const plex=fs.readFileSync(dir+'../../engine/fonts/IBMPlexSansArabic-Regular.ttf').toString('base64');
  await page.addStyleTag({content:'@font-face{font-family:Plex;font-weight:400;src:url(data:font/ttf;base64,'+plex+')}'});
  const png=await page.evaluate(async()=>{
    await Promise.all(['400 28px Plex','700 40px Plex','700 50px Kalam'].map(spec=>document.fonts.load(spec)));
    const cv=document.createElement('canvas'),W=cv.width=1500,H=cv.height=2100,c=cv.getContext('2d');
    const {R,P,L,C,T,G,seq,rand}=toolkit(c,0);
    c.lineCap=c.lineJoin='round';
    const ink='#1C1A1C',paper='#FCFCF9',gold='#F8CE4E',faded='#64645F',rule='#C7C7BF';
    R(0,0,W,H,paper);
    function label(str,x,y,sz,weight=700,col=ink,align='left',space=0,style='Plex'){
      c.save();c.letterSpacing=space+'px';T(str,x,y,sz,col,style,weight,align);c.restore();
    }
    function marker(x,y,w,h,ang=0){
      G(x,y,ang,[w/100,h/20],()=>{
        P('M0 1L98 0L100 17L94 18L96 19L3 20Z',gold);
        P('M2 3L0 6L2 17L5 12ZM97 2L100 0L101 12L99 13Z',gold);
      });
    }
    // Masthead and alignment marks
    marker(61,56,192,77,-.031);
    label('AKTE',156,117,64,700,ink,'center',-1,'Kalam');
    label('Le dessin des personnages',291,120,75,700,ink,'left',-1.6);
    label('Mêmes rôles, mêmes poses, même échelle.',294,177,34,400,faded);
    L([64,225,1436,225],ink,3.8);
    const centers=[610,1163];
    for(const [j,x] of centers.entries()){
      label('Persona V'+(j?'2.1':'1'),x,293,46,700,ink,'center',-.6);
      P('M'+(x+45)+' 309 q38 -6 86 -4',null,gold,9);
    }
    label('PLANCHE D’ÉTUDE',69,285,23,700,faded,'left',2);
    c.save();c.setLineDash([6,12]);L([887,248,887,2008],rule,2);c.restore();
    const rows=[
      {id:'14',index:0,front:'Le regard',role:'L’infirmière',note:['Les deux yeux suivent','la même cible.'],
       y:326,h:542,k:3.02,head:286,offset:9,t:1.6,act:'shock',
       pose:{expr:'shock',talk:0,armR:[24,36],armL:[-15,-22],look2:[.78,-.31],headTilt:-6,torsoLean:0}},
      {id:'12',index:1,front:'Le geste',role:'Le juge',note:['La manche s’arrondit','au niveau du coude.'],
       y:896,h:533,k:2.16,head:214,offset:-70,t:2.24,act:'explain',
       pose:{expr:'focused',armR:[37,101],armL:[-16,15],gestureR:'palm',look2:[.8,-.12],talk:.52,headTilt:-2,torsoLean:0}},
      {id:'15',index:0,front:'La marche',role:'La médecin',note:['Le pied pivote','à la cheville.'],
       y:1455,h:561,k:1.17,head:114,offset:-24,t:1.27,act:'walk',
       pose:{expr:'focused',armR:[24,61],gestureR:'point',armL:[-22,-7],legL:[-18,-20],legR:[22,-9],look2:[.74,.01],talk:0,headTilt:1,torsoLean:6}}
    ];
    async function paintPair(r){
      const {id,index,y,h,k,offset,head,act,t}=r;
      const pose={...r.pose,view:'three-quarter',blink:0,p:t/5};
      const width=540,origin=width/2+offset;
      const older=olderActor({cast:casts[id]},{n:id},t/5,t,index,origin,head,k,1,act,pose);
      const xml='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+h+'" viewBox="0 0 '+width+' '+h+'">'+older.svg+'</svg>';
      const image=new Image(),src=URL.createObjectURL(new Blob([xml],{type:'image/svg+xml'}));
      image.src=src;await image.decode();
      c.drawImage(image,centers[0]-width/2,y);URL.revokeObjectURL(src);
      G(centers[1]-width/2,y,0,1,()=>{
        c.beginPath();c.rect(0,0,width,h);c.clip();
        persona2(c,t,toolkit(c,t),id,index,origin,head,k,1,act,pose);
      });
    }
    for(const [i,r] of rows.entries()){
      const y=r.y+r.h*.5-79;
      label('DOSSIER '+r.id,69,y,22,700,faded,'left',2.45);
      marker(63,y+47,i===2?241:212,24,-.025);
      label(r.front,68,y+70,52,700,ink,'left',-1,'Kalam');
      label(r.role,69,y+124,31,700);
      r.note.forEach((s,j)=>label(s,69,y+168+j*37,25,400,faded));
      if(i===2)for(const x of centers){
        L([x-184,r.y+536,x+138,r.y+536],rule,2);
        seq(30,j=>L([x-114+8*j,r.y+542,x-124+8*j,r.y+548+rand(j)*8],rule,1.3));
      }
      await paintPair(r);
      L([65,r.y+r.h,1436,r.y+r.h],i===2?ink:rule,i===2?3:2);
    }
    label('AKTE',65,2067,24,700,ink,'left',3);
    label('PERSONA   /   V1 + V2.1',1435,2067,22,700,faded,'right',2.2);
    // Fine paper texture at the board's native pixel size.
    const texture=c.getImageData(0,0,W,H),d=texture.data;
    let seed=427;
    for(let i=0;i<d.length;i+=4){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      const v=(seed>>>28)===0?2:(seed>>>28)===1?-2:0;
      d[i]+=v;d[i+1]+=v;d[i+2]+=v;
    }
    c.putImageData(texture,0,0);
    return cv.toDataURL('image/png').split(',')[1];
  });
  if(errors.length)throw Error(errors.join('\n'));
  const name=dir+'out/Personnages-V1-V2.png';
  fs.mkdirSync(dir+'out',{recursive:true});
  fs.writeFileSync(name,Buffer.from(png,'base64'));
  console.log(name);
}finally{await browser.close()}
