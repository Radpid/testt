import fs from 'node:fs';
import {studio,dir} from './environment.mjs';

// Le même code de dessin que le lecteur et les MP4, avec des poses tenues.
const {browser,page,errors}=await studio([],216);
try{
  const png=await page.evaluate(()=>{
    const cv=document.createElement('canvas'),W=cv.width=1728,H=cv.height=1770,c=cv.getContext('2d');
    const {R,P,L,C,T,G}=toolkit(c,0);
    c.lineCap=c.lineJoin='round';
    const ink='#1C1A1C',paper='#FCFCF9',gold='#F8CE4E',faded='#64645F';
    const txt=(v,x,y,sz,col=ink,face='Plex',align='left')=>T(v,x,y,sz,col,face,700,align);
    R(0,0,W,H,paper);
    P('M72 86L264 76L263 146L73 154Z',gold);
    txt('AKTE',169,139,65,ink,'Kalam','center');
    txt('Les gestes des médecins',306,137,78);
    txt('PERSONA   /   V2.1',W-69,130,31,ink,'Plex','right');
    L([69,193,W-69,193],ink,4);
    const poses=[
      ['15','idle',.91,263,301,3.54,{view:'front',look2:[0,0],headTilt:0}],
      ['15','read',1.8,154,214,2.15,{look2:[1,1],headTilt:8,armR:[22,111],wristR:9}],
      ['15','shock',3.3,173,237,2.52,{look2:[.84,-.39],headTilt:-8,armR:[31,110],wristR:4}],
      ['06','idle',.8,263,313,3.52,{view:'front',look2:[0,0],headTilt:0}],
      ['06','phone',2.2,184,234,2.63,{look2:[.55,-.1],headTilt:3,armR:[75,121],talk:.34}],
      ['06','explain',1.68,172,226,2.34,{look2:[.84,-.05],armR:[35,105],wristR:3,headTilt:-4,talk:.37}]
    ];
    for(const [i,[id,action,t,x,y,k,pose]] of poses.entries()){
      const a=i%3,b=i<3?0:1,X=68+537*a,Y=312+697*b;
      if(!b) txt(['De face','En situation','En réaction'][a],X,266,45);
      G(X,Y,0,1,()=>{
        c.save();c.beginPath();c.rect(0,0,516,586);c.clip();R(0,0,516,586,'#f2f2ed');
        C(256,308,216,'#ffffff');
        persona2(c,t,toolkit(c,t),id,0,x,y,k,1,action,{...pose,blink:0});
        c.restore();
        R(0,0,516,586,null,0,ink,2.5);
        P('M0 614L72 611L74 651L0 653Z',gold);
        txt(id,37,647,33,ink,'Kalam','center');
        txt(['La médecin','Lire le contrat','Lâcher la feuille','Le médecin','Répondre au téléphone','Expliquer'][i],96,646,30);
      });
    }
    L([69,1703,W-69,1703],ink,3);
    return cv.toDataURL('image/png').split(',')[1];
  });
  if(errors.length)throw Error(errors.join('\n'));
  fs.mkdirSync(dir+'out',{recursive:true});
  fs.writeFileSync(dir+'out/Persona-gestes.png',Buffer.from(png,'base64'));
}finally{await browser.close()}
