// Nouveau mannequin de dessin. Axes locaux : visage en (0,0), sol en y=363.
// Tous les volumes s'articulent dans le même espace. La rotation ne déforme pas le trait.
function persona2(c,t,A,id,index,x,y,k=1,face=1,act='idle',opts={}) {
  const {C,E,R,P,G,L,seq,e,rand,clamp,m,wave,T}=A;
  const seed=Number(id)*109+index*17;
  const {sin,cos,PI,atan2,hypot}=Math,D=PI/180;
  const role=casts[id][index];
  if(!role)throw Error('Rôle manquant '+id+' / '+index);
  const a={...role,...opts}, woman=a.look.includes('woman'),old=a.look.startsWith('old');
  const hair=a.hair||(woman?'bob':'short'), tone=a.hairTone||(old?'grey':'dark');
  const outfit=a.outfit||'casual',beard=a.beard||(woman?'none':old?'moustache':'none');
  const I='#1C1A1C',W='#FFFFFF',Y='#F8CE4E',paper='#F7F7F1',sh='#DDDCD6',grey='#91928C';
  const p=clamp(opts.p??t/5),s=(u,v)=>e(u,v,p),attack=s(.02,.31),settle=s(.65,.97);
  const breath=wave(.39,seed),accent=wave(.81,seed),nod=sin(p*PI*4)*sin(p*PI)**2;
  const speak=['speak','explain','phone'].includes(act);
  const talk=opts.talk??(speak?clamp(.24+.54*sin(t*19.4)+.27*sin(t*30))*clamp(6*sin(PI*p)):0);
  const expr=a.expr??({shock:'shock',listen:'focused',sad:'sad',think:'focused',read:'focused',sigh:'worried',stop:'worried',sleep:'sleep'}[act]||'neutral');
  const gait=act==='walk'?wave(.91):0;
  let left=[-11+breath,8],right=[11-breath,-8],grip='loose',item=null;
  const emphasis=sin(PI*s(.08,.92))**2;
  switch(act){
    case 'point':right=[31+41*attack-10*settle,25-14*attack+4*accent];grip='point';break;
    case 'stop':right=[51+12*attack,35+42*attack+4*accent];grip='palm';break;
    case 'explain':case 'speak':right=[18+16*emphasis,28+(act==='explain'?70:40)*attack+8*accent-18*settle];grip='palm';break;
    case 'reach':right=[24+30*attack,23+5*breath];grip='palm';break;
    case 'think':right=[8,-137+3*breath];grip='hold';break;
    case 'shock':right=[14+23*attack,18+66*attack-25*settle];left=[-17-10*emphasis,-23*attack];grip='palm';break;
    case 'read':case 'hold':right=[22+5*emphasis,act==='read'?96+4*accent:50+5*breath];grip='paper';item=act==='read'?'sheet':'folder';break;
    case 'phone':right=[87+5*attack,107+9*attack];grip='hold';item='phone';break;
    case 'write':right=[19+2*sin(12*t),32+4*sin(13*t)];grip='hold';item='pen';break;
    case 'walk':left=[-11+24*gait,13];right=[11-24*gait,23];break;
  }
  if(a.item!==undefined)item=a.item;
  const add=([x,y],dx,dy)=>[x+dx,y+dy];
  const polar=(v,len,deg)=>add(v,len*sin(deg*D),len*cos(deg*D));
  const map=([u,v])=>[x+k*u*face,y+k*v];
  const arch=act==='shock'?2.4*attack:act==='reach'?4*emphasis:act==='turn'?4*sin(p*PI):0;
  const baseLean=a.torsoLean??({walk:5,shock:-6*attack,listen:4,sad:6,write:6,reach:5*attack}[act]||0);
  const baseTilt=(a.headTilt??({shock:-5*attack,listen:3,think:6,read:10,write:12,sad:9,sleep:7,nod:9*nod,turn:5*nod}[act]||0))+1.35*breath+.4*baseLean;
  const glance=a.look2??(['read','write','sad'].includes(act)?[.56,.86]:[.67,.04]);
  const raw={x,y,k,face,lean:[baseLean],tilt:[baseTilt],look:glance,armL:a.armL??left,armR:a.armR??right};
  const joint=A.key?.(index+'-'+(a.only==='head'?'head':'body'),raw)??raw;
  const lean=joint.lean[0]+.43*breath;
  const rise=-1.85*breath+3*gait*gait+(act==='sigh'?6*emphasis:0);
  const dx=lean*1.72+1.6*accent;
  const reach=clamp((joint.armR[0]-25)/55);
  const twist=3.6*gait+arch+reach*2.7;
  const head=[dx+twist*.41, rise+1.7*breath+.7*nod],neck=[dx*.85,72+rise];
  const shoulderSpan=woman?36:43;
  const shL=add(neck,-shoulderSpan+twist*.7,7+2*breath+twist*.5),shR=add(neck,shoulderSpan+twist,6-1.6*breath-reach*6.2);
  function arm(sh,[angle,bend],i){
    const goal=i?a.targetR:a.targetL;
    let elbow=polar(sh,56,angle),wrist=polar(elbow,53,angle+bend);
    if(goal){
      // Triangle épaule-coude-poignet. Si la cible dépasse l'allonge,
      // la main s'arrête à portée sans allonger l'humérus.
      const ax=(goal[0]-x)/k*face-sh[0],ay=(goal[1]-y)/k-sh[1],direction=atan2(ay,ax);
      const length=Math.max(29,Math.min(117.8,hypot(ax,ay)));
      const beta=Math.acos((56*56+length*length-62*62)/(112*length));
      const dir=direction+(i?1:-1)*beta;
      elbow=add(sh,56*cos(dir),56*sin(dir));
      const target=add(sh,length*cos(direction),length*sin(direction));
      const out=atan2(target[1]-elbow[1],target[0]-elbow[0]);
      wrist=add(elbow,53*cos(out),53*sin(out));
    }
    const lag=i?(a.wristR??(act==='write'?7*sin(13*t):act==='explain'?11*wave(.72,-.44):act==='point'?4*accent:act==='stop'?-17*attack:3*wave(.6,.5))):(a.wristL??4*wave(.52));
    const axis=atan2(wrist[1]-elbow[1],wrist[0]-elbow[0])+lag*D;
    return {sh,elbow,wrist,hand:add(wrist,9*cos(axis),9*sin(axis)),angle:axis}
  }
  const arms=[arm(shL,joint.armL,0),arm(shR,joint.armR,1)];
  const headTilt=joint.tilt[0];
  const look=joint.look;
  const marks={head:map(head),shoulderL:map(shL),shoulderR:map(shR),top:map(add(head,0,-82)),chin:map(add(head,0,58)),chest:map(add(neck,0,30))};
  for(const [i,name] of ['L','R'].entries())for(const part of ['elbow','wrist','hand'])marks[part+name]=map(arms[i][part]);
  if(A.preflight)return marks;
  const theta=headTilt*D;
  function ink(d,f=W,w=2.6){P(d,f,I,w)}
  function hatch(d,gap=5,col='#ACACA6',ang=0,lw=1){
    c.save();c.clip(new Path2D(d));c.rotate(ang);
    c.beginPath();for(let i=-430;i<430;i+=gap){c.moveTo(i-210,210);c.lineTo(i+210,-210)}
    c.strokeStyle=col;c.lineWidth=lw;c.stroke();c.restore();
  }
  // La nuque et le crâne restent stables. La ligne des yeux et la mâchoire
  // suivent deux pivots distincts quand le personnage tourne vers le spectateur.
  const part=rand(seed),jaw=rand(seed+1);
  const dark=tone==='dark', hairBase=({brown:'#686761',grey:'#deded9',blond:'#fbfaf2',dark:'#312F33'})[tone];
  const strokeHair=dark?'#777671':tone==='grey'?'#9D9C93':tone==='blond'?'#c2bbac':'#343239';
  function locks(d,w=2.7){
    ink(d,hairBase,w);hatch(d,dark?5.8:4.7,strokeHair,.11,1.08);P(d,null,I,w*.65)
  }
  function behind(){
    if(hair==='ponytail')G(-52,-36,-.05+.13*wave(.63)+.25*gait,1,()=>{
      locks('M2 -9C-24 -37 -55 -13 -50 24Q-42 71 -66 83Q-51 88 -40 76Q-38 94 -65 105C-7 113 -6 65 -20 31Q-25 8 4 9Z');
      P('M-42 6C-38 -22 -12 -15 -10 0M-37 33Q-28 68 -45 83',null,strokeHair,2);
      ink('M-15 -12L-7 -16L3 5L-7 10Z',Y,2)
    });
    if(hair==='bun'){
      G(-42,-59,-.34,1,()=>{
        locks('M-24 13Q-40 -5 -22 -18Q-1 -37 14 -20Q29 -17 29 2Q25 23 0 24Q-16 26 -24 13Z');
        P('M-19 -15Q6 -8 12 16 M-25 -5Q-4 0 0 17 M-2 -22Q17 -20 24 6',null,strokeHair,2);
        L([-23,13,16,-25],I,3.8);C(16,-25,4.6,Y,I,1.6)
      })
    }
    if(hair==='bob')locks('M-53 -46Q-77 -19 -69 27Q-66 50 -75 57Q-36 72 0 53Q55 72 67 43Q60 37 62 8Q68 -42 35 -52Z');
    if(hair==='longwave'){
      G(-8,-18,.04*wave(.5)+gait*.08,1,()=>locks('M-40 -32C-78 -17 -53 29 -77 57C-99 86 -71 109 -82 126Q-57 122 -57 111C-48 141 1 124 3 98L28 84Q53 103 77 84Q57 69 69 43Q80 -14 54 -38Z'));
    }
  }
  function portrait(){
    const turn=a.turn??(act==='turn'?.87*(1-s(.08,.82)):a.view==='front'?0:a.view==='side'?.91:.58);
    const rx=(woman?.81:.86)+.06*(part-.5),ry=.925+.045*jaw;
    G(0,0,0,[rx,ry],()=>{
      const alarm=expr==='shock',pain=expr==='pain',sad=['sad','worried','cry','pain'].includes(expr),
        grumpy=expr==='angry',smile=['smile','bigsmile','love'].includes(expr);
      const axis=turn*24,chin=62+3*jaw+talk*2.7;
      const jawX=woman? (35+6*jaw):(41+6*jaw);

      const shell='M-53 5C-62 -41 -36 -67 2 -67C45 -67 60 -34 54 -4Q54 3 55 10 Q53 31 '+jawX+' 43 C'+(jawX-6)+' 51 '+(axis+10)+' '+(chin-1)+' '+axis+' '+chin+' C'+(axis-13)+' '+(chin+1)+' -30 51 -39 39 Q-46 28 -47 17Z';
      ink(shell,W,2.4);
      c.save();c.clip(new Path2D(shell));
      const plane='M-65 -75H62L48 -38 Q5 -33 -28 -27L-38 -9Q-41 24 -14 49L20 72H-70Z';
      P(plane,'#e3e3df');hatch(plane,3.8,'#aaa9a1',-.26,.7);
      const cheek='M-40 8Q-28 41 '+axis+' 56 L'+(axis+23)+' 54 L24 74L-63 63Z';
      hatch(cheek,3.4,'#aaa9a1',.3,.77);
      if(!woman&&beard==='short'){
        const b='M-52 -12L-40 -5Q-34 25 -15 31L'+(axis-5)+' 28Q'+(axis+15)+' 25 42 32Q53 28 56 13L60 79H-59Z';
        P(b,hairBase,I,1.3);hatch(b,3.1,strokeHair,.18,.89);
        E(axis,41,20,10.5,W)
      }
      if(beard==='stubble')seq(90,j=>{
        const u=(rand(seed+2*j)-.5)*103,v=41+rand(seed+2*j+1)*25-.26*Math.abs(u);
        if(Math.hypot((u-axis)*.58,v-41)>12)L([u,v,u+1.2,v-2.4],'#75746f',.94)
      });
      c.restore();
      P(shell,null,I,1.9);
      function ear(f){
        G(f*(51-turn*6),9,-.08,[-f*(f>0?clamp((.36-turn)/.27):1),1],()=>{
          ink('M8 11Q-2 19 -9 5C-21 -23 -1 -22 5 -11',W,2.2);
          P('M-7 -4Q-4 -14 1 -7Q-5 -3 0 3',null,MID,1.4);
          if(woman&&part>.27)C(-.4,14,3.6,Y,I,1.3)
        });
      }
      const MID='#625f59';
      if(turn<.36)ear(1);ear(-1);
      const hairlines={
        crown:'M-54 -5Q-66 -32 -37 -53Q-48 -35 -39 -23L-41 2Z M41 -49Q59 -39 54 -17L50 -21Z',
        short:'M-53 -9Q-65 -33 -49 -53L-58 -49Q-48 -64 -34 -63C-16 -75 12 -82 36 -72L54 -77L48 -67C67 -67 66 -42 43 -37Q35 -28 4 -29L13 -37Q-8 -22 -34 -33L-39 -12L-41 0Z',
        shortcurly:'M-52 -9C-64 -19 -72 -34 -60 -42Q-66 -57 -48 -60C-45 -77 -31 -79 -20 -73Q-2 -86 12 -75C34 -85 48 -66 45 -63Q63 -65 62 -46Q71 -27 52 -26L44 -31Q27 -25 19 -37Q-1 -24 -15 -33Q-29 -22 -36 -29L-42 0Z',
        bun:'M-53 -9Q-64 -19 -57 -42Q-48 -74 -11 -71Q47 -76 56 -29L55 -18Q33 -23 12 -47Q-1 -34 -36 -21L-41 0Z',
        ponytail:'M-54 -6Q-67 -29 -47 -54C-20 -86 47 -79 57 -24Q42 -31 31 -48Q1 -29 -29 -25L-41 -1Z',
        bob:'M-54 -5Q-66 -60 -17 -71C21 -81 62 -61 57 -22L45 -30L42 -38L41 -28L8 -26L12 -37L3 -26H-30Q-39 -25 -42 1Z',
        longwave:'M-54 -5C-85 -10 -60 -46 -53 -52C-25 -78 19 -84 32 -67Q60 -61 63 -23L54 -9Q51 -39 33 -48Q22 -28 -11 -26Q-1 -31 0 -38Q-17 -23 -34 -21L-42 -2Z'
      };
      if(hairlines[hair]){
        locks(hairlines[hair]);
        c.save();c.clip(new Path2D(hairlines[hair]));
        if(hair==='shortcurly')seq(7,j=>{
          G(-47+16*j,-44-11*sin(j*.7),.68*j,1,()=>{
            P('M-14 3C-18 -14 6 -19 11 -6Q16 3 4 5M-10 -2Q-4 -12 4 -10',null,dark?'#bebeb9':I,1.3)
          })
        });
        else if(hair!=='crown'){
          seq(13,j=>G(0,0,0,1,()=>{
            const n=j*2.4;
            P('M-64 '+(-36+n)+'C-29 '+(-40+n*.74)+' 1 '+(-102+n)+' 46 '+(-67+n*.73),null,j%4?strokeHair:dark?'#deded9':I,.52+.81*rand(j));
            P('M30 '+(-65+n*.54)+'Q48 '+(-59+n*.39)+' 59 '+(-37+n*.76),null,strokeHair,.64)
          },.82));
        }
        c.restore();
        if(hair==='short')P('M13 -66Q25 -83 42 -77M-14 -69Q-22 -80 -34 -70',null,I,1.36);
        if(hair==='longwave')P('M-24 -58Q-73 -43 -58 5M16 -66Q39 -78 50 -58',null,I,1.4)
      }
      // Les globes ont un rayon fixe. Les paupières se ferment DEVANT l'iris.
      const clock=(t+rand(seed+1)*2.1)%2.35;
      const blink=clamp(expr==='sleep'||pain?1:a.blink??(e(1.055,1.145,clock)-e(1.165,1.302,clock)));
      const saccade=.85*(s(.23,.248)-s(.4,.42))-.64*(s(.7,.718)-s(.89,.915));
      const gazeX=Math.max(-4,Math.min(4,look[0]*3.6+saccade));
      const gazeY=Math.max(-2.2,Math.min(2.2,look[1]*2.2));
      const inter=22.3+part*1.6;
      const socket=[];
      for(const f of [-1,1]){
        const far=f>0;
        const ex=axis*.89+f*inter*(1-.092*turn);
        const ey=-1.3+part*.7+(far?-.5:0);
        const sc=far?1-turn*.22:1;
        socket.push({ex,ey,sc});
        G(ex,ey,0,sc,()=>{
          const open=(1-blink)*(alarm?1.39:smile?.8:old?.82:1);
          const crease=2.3-open*16;
          const eye='M-12.8 1Q-2 '+crease+' 12.6 1Q2 '+(2.8+7.5*open)+' -12.8 1Z';
          if(open>.06){
            P(eye,W);
            c.save();c.clip(new Path2D(eye));
            G(gazeX-f*.33,gazeY-.27,0,1,()=>{
              C(0,0,5.63,'#514c49',I,1.1);C(0,.3,3.34,I);
              C(-1.6,-2.14,1.53,W);C(2.1,1.27,.68,W);
            });
            c.restore();
            P('M-12 1Q1 '+(3+7*open)+' 12 1',null,MID,1.02);
            const top='M-13 1Q-2 '+(crease-2.6)+' 13 1 Q0 '+(crease+1.55)+' -13 1Z';
            P(top,I,I,.61);
            if(woman)G(0,0,0,[f,1],()=>P('M8 -2Q12 0 16 -3Q14 2 10 1Z',I));
            P('M-12 -3Q-3 '+(crease-4.1)+' 10 -3',null,grey,.84)
          }else P('M-12 1Q0 6 12 1',null,I,2.25);
          const brow=sad?.25:grumpy?-.28:smile?.12:.037;
          G(0,-14.5-(alarm?3.7:0)+accent*.46+talk*.53-(far?1.08:0)*emphasis,f*brow,[f,1],()=>{
            P('M-13 1Q-4 -2 5 -3Q11 -3 15 1Q9 -1 4 0L-11 3Q-14 4 -13 1Z',old?MID:I,I,.72);
          });
          if(old||a.look==='man')P('M-9 7Q-3 11 7 8',null,grey,.89);
          if(old)P(f>0?'M13 4l5 3M12 7l4 4':'M-14 4l-6 3M-12 8l-5 5',null,grey,.96);
          if(!old)seq(3,j=>L([f*(6+j*4)-1,17,f*(6+j*4)+2.6,12.5],'#A3A39C',.84))
        });
      }
      // Les deux branches de la monture utilisent les mêmes centres que les yeux.
      if(a.glasses){
        for(const {ex,ey,sc} of socket)G(ex,ey,0,sc,()=>{
          const rim=part>.51?'M-17 -10Q0 -13 17 -10Q20 -8 16 6Q14 13 -7 12Q-19 11 -17 -10Z':'M-16 0A16 14 0 1 0 16 0A16 14 0 1 0 -16 0Z';
          P(rim,null,I,2.38);P('M-12 -3L-9 -7M-10 -1L-7 -5',null,'#ffffffaa',1)
        });
        const [l,r]=socket;
        L([-47,-5,l.ex-16,-5],I,2.4);
        P('M'+(l.ex+16)+' -2 Q'+axis+' -7 '+(r.ex-r.sc*16)+' -2',null,I,2.1)
      }
      G(axis,11,0,1,()=>{
        P('M1 -10Q1 -2 '+(3+turn*6)+' 7 Q2 14 -4 10',sh);
        P('M1 -7Q2 1 '+(4+turn*6)+' 6Q'+(5+turn*6)+' 9 2 10M-5 10Q-3 8 -1 10',null,I,woman?1.22:1.55);
        if(!woman)P('M-6 5Q-9 9 -5 11',null,MID,1.17);
      });
      G(axis*.95,36,.01,1,()=>{
        const mouth=alarm?.69:talk;
        if(mouth>.09){
          const h=mouth*9,w=alarm?6.6:10.2;
          const opening='M-'+w+' 0Q-1 '+(-2-h)+' '+w+' 0 Q1 '+(1+h*1.75)+' -'+w+' 0Z';
          P(opening,I,I,1.26);
          if(!alarm&&mouth>.35)P('M-7 -1Q0 -4 7 -1Q3 1 -7 -1Z',W);
          if(mouth>.55)E(0,h*.53,3.3,1.15,'#aeaaa6')
        }else{
          if(woman)P('M-12 0Q-4 -4 0 -2Q5 -5 12 -1Q0 5 -12 0Z',grey);
          P(smile?'M-14 -3Q-2 6 14 -4Q2 11 -14 -3Z':sad?'M-11 4Q0 -3 11 2':'M-11 0Q-2 2 11 -1',smile?W:null,I,1.73);
          P('M-5 5Q-1 7 4 5',null,MID,1)
        }
        if(beard==='moustache')ink('M-1 -8Q7 -9 16 -3Q18 -1 22 -2Q15 6 0 -2Q-12 5 -22 0Q-16 -1 -10 -6Q-5 -9 -1 -8Z',hairBase,1.7);
        if(old&&beard!=='short')P('M-14 -7Q-19 -1 -17 5M16 -9L19 0',null,grey,1)
      });
      if(old)P('M-10 -33Q0 -37 18 -33 M-9 -28Q2 -31 13 -28 M-30 12Q-24 16 -14 12',null,grey,1.1)
    })
  }
  // La silhouette se construit par masses jointives. Aucun étirement ne relie deux poses.
  const uniform=outfit==='scrubs',coat=outfit==='coat',robe=outfit==='robe',darkCoat=robe||outfit==='suit';
  const tee=outfit==='casual'||uniform, wool=outfit==='sweater';
  const cloth=darkCoat?'#343337':uniform?'#e1e1dc':wool?'#bdbdb7':W;
  const shade=darkCoat?'#545358':uniform?'#a6a69e':wool?'#8f8e89':'#d6d6cf';
  const buttons=darkCoat?W:I;
  const hide=a.hide||[];
  // Un seul contour autour du coude ou du genou. Le rayon du pli intérieur
  // est limité à la longueur visible, même quand l'avant-bras revient vers le visage.
  function limb(u,v,w,a,b,r,fill,shadeColor,detail){
    const norm=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],l=hypot(x,y)||1;return [x/l,y/l]};
    const h=norm(u,v),j=norm(v,w);
    const at=(p,axis,along,cross)=>[p[0]+axis[0]*along-axis[1]*cross,p[1]+axis[1]*along+axis[0]*cross];
    // Un trait extérieur et deux volumes réunis par un arrondi, sans rotule dessinée.
    const one=(a,b,r)=>{
      const seg=(p,q,axis,x,y)=>'M'+at(p,axis,0,x)+'Q'+at(p,axis,25,x+1)+' '+at(q,axis,0,y)+'L'+at(q,axis,0,-y)+'Q'+at(p,axis,24,-x-.7)+' '+at(p,axis,0,-x)+'Z';
      const disk=(p,r)=>'M'+add(p,r,0)+'a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0a'+r+' '+r+' 0 1 0 '+(2*r)+' 0Z';
      return seg(u,v,h,a,b)+disk(u,a)+seg(v,w,j,b,r)+disk(v,b);
    };
    P(one(a+1.23,b+1.23,r+1.23),I);
    const skin=one(a-1.1,b-1.1,r-1.1);
    P(skin,fill);
    if(detail)hatch(skin,5.6,shadeColor,.21,1);
    G(...v,atan2(j[1],j[0]),1,()=>{
      const bend=h[0]*j[1]-j[0]*h[1], side=bend>=0?1:-1;
      G(0,0,0,[1,side],()=>{
        P('M-3 '+(b-1)+'l8 -4 -2 4',null,detail?I:grey,1.15);
        if(detail)P('M7 '+(b-3)+'l6 -1',null,shadeColor,1.3)
      })
    });
  }
  function drawLimb(b,i){
    const upper=woman?12:14;
    const wrist=robe?16:tee?7.2:10.3;
    const mid=robe?16:11;
    if(a.only!=='handR'&&a.only!=='handL'){
    limb(b.sh,b.elbow,b.wrist,upper+1,mid,wrist,tee?W:cloth,shade,!tee);
    if(tee){
      G(...b.sh,atan2(b.elbow[1]-b.sh[1],b.elbow[0]-b.sh[0]),1,()=>{
        const d='M-6 -13C-17 -9 -17 3 -11 10Q-4 16 31 15L35 -14Q8 -19 -6 -13Z';
        ink(d,cloth,2.5);hatch(d,5.5,shade,.35,.9);L([28,-14,25,14],I,1.25)
      })
    }else if(!robe){
      // Plis de tension sur le tissu, orientés par le bras et par le coude.
      G(...b.sh,atan2(b.elbow[1]-b.sh[1],b.elbow[0]-b.sh[0]),[1,i?1:-1],()=>{
        P('M-7 -6Q-2 -12 7 -10M0 5Q15 6 20 12M8 5L13 7',null,darkCoat?'#89898a':wool?'#797974':'#969690',1.18);
        P('M43 7L53 2L49 6',null,darkCoat?'#bcbcbc':'#8c8c86',1.18);
      });
      G(...b.wrist,b.angle,1,()=>{
      ink('M-13 -10L-2 -10V10H-13Z',wool?sh:W,1.9);C(-8,5,1.8,I)
      });
    }
    }
    const kind=i?(a.gestureR||(item?'paper':grip)):(a.gestureL||'loose');
    if(i&&item&&a.only!=='handR')objetTenu(c,A,item,...b.hand,a.itemScale??1,accent);
    G(...b.wrist,b.angle,[.95,(i?1:-1)*.95],()=>{
      const open=clamp(a.spread??(.42+.34*attack+.2*accent));
      mainEncree(c,A,kind,i?item:null,open);
    });
  }
  function legs(side){
    const sign=side?1:-1, angles=(side?a.legR:a.legL)||[2*sign+25*sign*gait,-2-26*Math.max(0,sign*wave(.91,1.57))*+(act==='walk')];
    const hip=[sign*17+2.6*breath,198+(act==='walk'?rise:0)],knee=polar(hip,79,angles[0]),ankle=polar(knee,73,angles[0]+angles[1]);
    if(act!=='walk'&&!a.legL&&!a.legR){ankle[0]=sign*21;ankle[1]=350;knee[0]+=sign*2.4*emphasis}
    if(act==='walk'&&!a.legL&&!a.legR){
      const swing=sign*wave(.91),up=Math.max(0,sign*wave(.91,Math.PI/2));
      ankle[0]=sign*12+46*swing;ankle[1]=350-23*up;
      const xx=ankle[0]-hip[0],yy=ankle[1]-hip[1],dist=Math.hypot(xx,yy),along=(79*79+dist*dist-73*73)/(2*dist);
      const curve=Math.sqrt(Math.max(0,79*79-along*along));
      knee[0]=hip[0]+(along*xx+curve*yy)/dist;knee[1]=hip[1]+(along*yy-curve*xx)/dist;
    }
    const pant=uniform?'#CCCCC6':'#505054';
    limb(hip,knee,ankle,18,14.4,11.3,pant,uniform?'#9D9F9D':'#737375',true);
    G(...ankle,act==='walk'?-.28*gait*sign:0,[(side||act==='walk'||a.legL)?1:-.79,1],()=>{
      ink('M-12 -6L7 -7Q17 2 28 2Q34 3 32 12L-13 12Z',uniform?W:sh,2.4);
      P('M-12 8H32M8 -2L5 2M14 0L11 4',null,I,1.6);
      R(-12,-11,24,7,pant,1,I,1.3)
    });
  }
  function body(){
    if(!a.only){
      legs(0);legs(1);
      if(!hide.includes('armL'))drawLimb(arms[0],0);
      G(neck[0],neck[1],lean*D,1,()=>{
        const breadth=woman?39:45;
        const seam='M-15 -11Q-'+(breadth+12)+' -4 -'+breadth+' 23L-'+(breadth-6)+' 87L-'+(breadth+(coat?9:0))+' '+(coat?184:robe?232:130)+'Q2 '+(coat?191:robe?237:134)+' '+(breadth+(coat?8:0))+' '+(coat?178:robe?230:125)+'Q'+(breadth-8)+' 92 '+(breadth-6)+' 76Q'+(breadth+7)+' 13 '+(breadth-2)+' -1Q30 -8 16 -11Z';
        ink(seam,cloth,2.7);hatch(seam,uniform?6:5,shade,-.08,1.1);
        ink('M-18 -42L-17 -9L-8 9L4 13L19 -7L18 -37Z',W,2.6);
        P('M-17 -30L18 -29L18 -10Q-4 -8 -15 -3Z',sh);
        if(uniform){
          ink('M-18 -11L2 15L20 -10L26 -5L1 26L-25 -6Z',W,2.1);
          L([1,25,1,15],I,1.4);
          ink('M-33 86L-9 84L-7 111L-32 113Z',paper,1.6);L([-32,91,-10,89],I,1.1);L([-26,91,-27,80,-24,80,-23,86],I,2.1)
        }else if(wool||outfit==='casual'){
          ink('M-20 -9Q0 14 20 -9L24 -4Q6 28 -23 -4Z',sh,2);
          if(wool){L([-33,116,29,116],I,1.7);seq(10,i=>L([-30+i*6,117,-29+i*6,128],grey,1.2))}
        }else if(robe){
          ink('M-19 -9L1 8L18 -10L15 49L-12 48Z',W);
          L([1,9,1,47],I,1.5)
        }else{
          ink('M-19 -8L1 9L19 -7L5 69Z',coat?sh:W,2.1);
          for(const j of [-1,1])G(1,0,0,[j,1],()=>{
            ink('M0 66L25 22L17 16L30 9L20 -11Z',darkCoat?'#48474b':W,2);
          });
          L([2,67,1,126],I,1.8);
          seq(3,i=>C(8,78+i*17,2,buttons));
          if(coat){
            P('M-18 -9Q-41 0 -29 41Q-18 83 -7 46L-4 33M19 -7Q35 -1 28 51',null,I,3.8);
            C(28+accent,53+breath,8,W,I,2.5);C(28+accent,53+breath,4,sh,I,1);
            ink('M-33 93L-8 93L-10 118L-33 116Z',W,1.9);L([-28,96,-28,86,-24,86,-24,92],I,2.3);L([-32,98,-9,98],grey,1.2)
          }
        }
        if(uniform||coat){
          G(-21,45,.075*accent+.26*gait,.85,()=>{
            R(-14,-8,28,20,W,2,I,1.65);R(-4,-13,8,7,I,1);
            C(-7,1,4.5,Y,I,1);L([1,-1,10,-1],I,1.3);L([1,4,7,4],I,1.3)
          });
        }
        P('M16 108l12 -7 -12 12M-30 65l9 5M-30 73Q-18 83 -7 82',null,shade,1.4);
        if(coat){
          P('M-34 124Q-27 145 -36 171M32 126L18 163L30 146M1 126L-2 186',null,'#9b9b95',1.26);
          ink('M13 93L35 91L37 115Q27 119 14 116Z',W,1.65);L([14,98,35,96],grey,1.2)
        }
      });
    }
    if(!hide.includes('armR')&&(!a.only||a.only==='armR'||a.only==='handR'))drawLimb(arms[1],1);
    if(a.only==='handL')drawLimb(arms[0],0);
  }
  const visible=!hide.includes('head')&&(!a.only||a.only==='head');
  G(x,y,0,[k*face,k],()=>{if(visible)G(...head,theta,[(woman?.81:.86)+.06*(part-.5),.925+.045*jaw],behind);body();if(visible)G(...head,theta,1,portrait)});
  return marks;
}
