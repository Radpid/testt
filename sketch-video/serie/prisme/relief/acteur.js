// Les matrices proviennent de Blender. Les traits sont encrés après projection
// pour garder une épaisseur de plume indépendante de la résolution d'export.
function project25(mat){
  return (x,y,z)=>{
    const a=mat[0],b=mat[1],d=mat[2],p=mat[3],w=a[2]*x+b[2]*y+d[2]*z+p[2];
    return [(x*a[0]+y*b[0]+z*d[0]+p[0])/w,(x*a[1]+y*b[1]+z*d[1]+p[1])/w]
  }
}
function courbe25(points,closed=false,tension=1){
  const n=points.length,at=i=>points[closed?(i+n)%n:Math.max(0,Math.min(n-1,i))];
  const control=(p,a,b)=>p.map((x,j)=>x+(b[j]-a[j])*tension/6);
  let d='M'+at(0);
  for(let i=0;i<n-(closed?0:1);i++){
    d+='C'+control(at(i),at(i-1),at(i+1))+' '+control(at(i+1),at(i+2),at(i))+' '+at(i+1);
  }
  return d+(closed?'Z':'')
}
function medecin25(c,t,A,q,plateau){
  const {P,G,L,E,C,R,S,Q,seq,m,clamp,e,wave,rand}=A;
  const h=project25(q.h),b=project25(q.b);
  const K='#211e20',I='#383336',grey='#89837c',paper='#fffefa',Y='#f8ce4e',ash='#d3cfc5',D='#5f5b5a';
  const Z=(h(0,92,0)[1]-h(0,-92,0)[1])/184;
  const deg=Math.PI/180,phi=q.yaw*deg,alpha=Math.sin(phi),beta=Math.cos(phi);
  const roll=(q.yaw-49)*-.0020+.038, relief=clamp((q.yaw-22)/54);
  const clip=(d,fn)=>{c.save();c.clip(new Path2D(d));fn();c.restore()};
  const line=(d,w=1.6,col=K)=>P(d,null,col,w);
  const draw=(pts,color,width=1)=>line(courbe25(pts),width,color);
  const ink=(d,col=paper,w=2.2)=>P(d,col,K,w);
  const hatch=(d,col,spacing=5,ang=-.92,width=.94)=>{
    clip(d,()=>{
      c.save();c.rotate(ang);c.beginPath();
      for(let oy=-1400;oy<1480;oy+=spacing){c.moveTo(-1450,oy);c.lineTo(1560,oy+.12)}
      c.strokeStyle=col;c.lineWidth=width;c.stroke();c.restore();
    })
  };
  const sd=plateau.sides;
  const strips=plateau.rows.map((r,j)=>{
    let edgeL,edgeR;
    for(let i=0;i<sd;i++){
      const v=h(...plateau.points[j*sd+i]);
      if(!edgeL||edgeL[0]>v[0])edgeL=v;
      if(!edgeR||edgeR[0]<v[0])edgeR=v;
    }
    return [edgeL,edgeR];
  });
  const left=strips.map(r=>r[0]),right=strips.map(r=>r[1]);
  // Lissage du bord mandibulaire dans la zone de recouvrement du cou.
  function adoucir(points,a,b,passes){
    for(let k=0;k<passes;k++){
      const before=points.slice();
      for(let i=a;i<=b;i++)points[i]=before[i].map((x,j)=>.5*x+.25*(before[i-1][j]+before[i+1][j]));
    }
  }
  adoucir(left,18,31,5);adoucir(right,26,32,3);
  const skull=courbe25([...right,...left.slice().reverse()],true,.83);
  const ear=h(-81,18,-7),chin=h(0,123,62);
  const base=h(0,0,0);
  const at=(p,x,y)=>[p[0]+x*Z,p[1]+y*Z];
  const chinBase=b(0,143,54);
  // Des volumes indépendants suivent le retard du buste.
  const coat=b(-12,169,66);
  G(...coat,.03*q.turn,[Z,Z],()=>{
    const shift=-16*q.turn;
    const coatBack='M-53 -59Q-4 -46 27 -34Q59 -1 78 3C134 27 142 30 157 82Q165 134 147 244L-231 267C-214 166 -253 123 -201 52Q-157 16 -106 -11Z';
    ink(coatBack,Q(-190,80,61,24,'#adaca7','#eae9e2',paper),2);
    clip(coatBack,()=>{
      P('M-247 237V3L60 13Q-136 35 -144 77Q-180 117 -135 146L-92 202Z','#bcbab2');
      hatch('M-244 211L-214 48L-67 -29L-63 56L-148 192Z','#6e6c6b99',4,.94,.85);
      P('M-191 42Q-136 34 -113 170L-154 103Q-137 133 -112 146Q-131 119 -146 91Q-182 45 -203 66Z','#faf9f2');
      line('M-194 54C-132 45 -172 132 -88 201M-230 167Q-216 122 -191 116M-152 130l-25 -14 33 33M121 167Q121 104 139 71M128 118l14 -17',1.45,D);
      line('M-202 57Q-166 34 -153 94M143 41Q125 43 118 99',1,grey);
      P('M106 82L78 178L99 153L77 219L106 246Z','#aeadab');
      P('M66 51Q84 53 89 105Q94 39 104 41Q78 21 55 18Z','#e9e9e4');
    });
    G(shift,0,0,1,()=>{
      ink('M-90 -32L12 -28L50 23L24 167L-51 93Z','#3c3a3b');
      hatch('M-90 -32L12 -28L50 23L24 167L-51 93Z','#8a8782',3.3,.65,.56);
      ink('M-42 -16L5 22L28 1L41 20L19 67L-68 -11Z','#ecebe8',1.5);
      ink('M-4 31L23 22L28 42L19 56L13 56Z',K,1.3);
      P('M12 52L22 49L29 155L-5 124Z',K);
      seq(6,i=>line('M7 '+(61+i*12)+'l15 -5',1,'#858382'));
      ink('M-73 -55L-23 4L6 25L-19 57L-79 9Z','#f3f2ea',1.8);
      line('M-69 -40L-21 49L-10 34',1.1,grey);
      ink('M16 -16L48 7L42 51L19 24L28 3Z',paper,1.5);
      ink('M-81 -57Q-73 -20 -42 29L27 173Q-63 103 -110 59L-89 45L-129 38Q-112 -11 -81 -57Z',paper,1.9);
      line('M-91 -19L-117 32L-78 44L-102 59L13 155',.9,grey);
      ink('M20 -33Q54 0 52 42L24 171L94 55L75 41L91 31L53 -12Z',paper,1.9);
      line('M52 -4L84 29L64 41L82 57L38 132',1,grey);
      line('M25 168L33 239',2);
      C(42,199,5,ash,I,1.4);
      // Couture, stylo et attache du badge.
      G(-76,145,.064,1,()=>{
        ink('M-29 -22L27 -26L30 58L-27 56Z','#f4f3ec',1.45);
        R(10,-44,7,30,K,3);R(12,-36,2,18,Y,1);R(-1,-30,6,16,grey,1,K,1);
        line('M-28 -16L28 -20',2);
        G(-6,13,-.11+.018*wave(.63),1,()=>{
          R(-33,-17,66,41,paper,3,I,1.45);R(-31,-15,62,7,Y);
          R(-8,-24,16,12,K,2);R(-5,-21,10,3,paper,1);
          C(-20,6,8,'#dcdad4');C(-20,3,3.8,grey);P('M-26 10Q-21 2 -14 10Z',grey);
          L([-7,1,22,1],I,2);L([-7,6,12,6],grey,1);L([-7,11,18,11],grey,1);
        });
      })
    });
  });
  const n1=at(ear,-15,2);
  const neck='M'+n1+' Q'+at(n1,-8,55)+' '+at(coat,-90,-27)+' Q'+at(coat,-51,-20)+' '+at(coat,7,23)+' L'+at(coat,21,-4)+' Q'+at(coat,11,-39)+' '+h(0,74,57)+'Z';
  ink(neck,'#d2cdc3',2.4);
  clip(neck,()=>{
    P('M'+at(n1,-14,19)+' Q'+at(n1,39,93)+' '+at(coat,21,24)+'L'+at(coat,68,-28)+'L'+chin+'L'+ear+'Z','#b3aea2');
    hatch(neck,'#655f5d69',4,.73,1);
    draw([at(n1,22,28),at(coat,-35,-50),at(coat,-2,7)],'#797370',2.1);
  });
  G(...coat,.03*q.turn,[Z,Z],()=>{
    const shift=-16*q.turn;
    P('M-54 -20Q-21 -10 3 -8L14 -23L'+(35+shift)+' 13L'+(24+shift)+' 30L-25 28Z','#bab5aa');
    hatch('M-54 -22L11 -19L14 12L4 22Z','#655f5d69',4,.73,1);
    ink('M-80 -49Q-42 -6 '+(7+shift)+' 19L'+(-17+shift)+' 53Q-69 7 -85 -27Z',paper,1.7);
    line('M-79 -31Q-55 10 '+(-18+shift)+' 45',1,grey);
    ink('M'+(18+shift)+' -15L'+(46+shift)+' 6L'+(37+shift)+' 48L'+(17+shift)+' 23L'+(25+shift)+' 4Z',paper,1.56);
    ink('M'+(6+shift)+' 20 L'+(22+shift)+' 22L'+(21+shift)+' 44L'+(13+shift)+' 49L'+(-3+shift)+' 31Z',K,1.8);
    line('M'+(6+shift)+' 23l10 11M'+(14+shift)+' 23l6 7',1,grey)
  });
  // Plans du crâne. Chaque bord de la silhouette est extrait du maillage projeté.
  ink(skull,Q(...ear,...h(0,8,90),'#c4c0b9','#edeae3','#fffefa','#fffefa'),3.25);
  clip(skull,()=>{
    const side=courbe25([h(-36,-128,60),h(-58,-45,60),h(-60,-8,58),h(-59,18,60),h(-67,30,51),h(-56,69,55),h(-32,99,67),h(-12,124,69),at(chin,-166,48),at(left[4],-40,-60)],true);
    P(side,'#d2cec5');hatch(side,'#8f8b8277',4.2,-.92,.8);
    const hollow=courbe25([h(-69,34,41),h(-47,51,59),h(-29,55,72),h(-41,64,69),h(-33,89,70),h(-50,83,52)],true);
    P(hollow,'#62595518');
    hatch(hollow,'#736d627c',4.2,-.6,.9);
    const under=courbe25([at(ear,0,19),h(-55,79,47),h(-35,102,64),h(0,119,67),at(chin,22,14),at(chin,-184,75)],true);
    P(under,'#49433e30');hatch(under,'#42393483',3.9,.75,.9);
    // Fins reflets rasants du négatoscope.
    draw(right.slice(4,23),'#fffdf3',7);
    for(let i=0;i<4;i++){
      const r=rand(i);
      draw([h(-37-r*9,-38-i*4,68),h(-17,-36-i*4,81),h(14-r*5,-37-i*4,82)],'#79706955',i%2?.83:1);
    }
    seq(79,j=>{
      const x=-60+75*rand(102+j),y=66+53*rand(j);
      if(Math.abs(x)<27&&y<95)return;
      const z=80-Math.abs(x)*.24-(x*x)*.004;
      const a=h(x,y,z);
      L([...a,a[0]+.8+rand(j+1)*1.5,a[1]-1.4-rand(21+j)*2],'#6b615b68',.9+rand(j)*.4)
    });
  });
  line(skull,2.38);
  // Les orbites regardent une cible diégétique. Leur ouverture est indépendante
  // des axes optiques. L’œil au-delà du nez cesse de dessiner dès l’occlusion.
  const eye=(j,far)=>{
    const x=34*j,root=h(x,1,76),away=far?1:0;
    const scale=far?clamp((beta-.41)*2.12):.71+.34*beta;
    if(scale<.09)return;
    const sx=Z*scale;
    G(...root,roll,[sx,Z],()=>{
      const u=(1-q.blink)*(.92+.15*q.lift-.09*q.lean);
      const ix=(5.2+relief*1.6)-(10.7*q.see)+.48*wave(1.7);
      const iy=1.4+q.lean*.42-3.1*q.see;
      const top='M-17 1 C-9 '+(5-14.9*u)+' 3 '+(3-14*u)+' 17 1';
      const socket=top+' Q2 '+(4.5+8.9*u)+' -17 1Z';
      P('M-25 -12Q-10 -25 18 -15L22 -8Q19 -1 16 6Q-2 14 -20 9Z',Q(0,-19,0,11,'#81797093','#bcafa548','#f4eee600'));
      if(u>.08){
        P(socket,'#fff');
        clip(socket,()=>{
          E(ix,iy,6.6-1.6*relief,7.56,'#665c4e',.02,K,1.1);
          E(ix,iy,4.2-relief,4.67,K);
          C(ix+1.9,iy-2,1.85,'white');C(ix-2.1,iy+2.4,.74,'#fff');
          line(top,3.55,'#231d223b')
        });
        line('M-14 3Q0 '+(3.9+9*u)+' 15 2',1.2,D);
      }
      P(top+' Q5 '+(1-9*u)+' -10 1 Z',K,K,1.18);
      line('M-19 0Q-5 '+(-5-15*u)+' 14 -3',1.1,'#655e5a');
      line('M-13 9Q-3 15 8 11M-8 12Q-1 16 4 14',.93,grey);
      if(!far)line('M-18 2l-8 3M-18 5l-7 6M-16 7l-4 6',1,grey);
      G(0,-17-4*q.lift,far?-.12:.12,[far?-1:1,1],()=>{
        P('M-25 2Q-21 -6 -12 -6L11 -5L19 -7Q19 -1 16 1L8 2Q-17 -3 -23 4Z','#403a38',K,.71);
        seq(8,i=>line('M'+(-17+i*4)+' -3l3 -4',.84,'#645f5c'));
      });
    });
  };
  clip(skull,()=>{eye(1,true);eye(-1,false)});
  // Arête, aile et ombre portée de la pointe du nez.
  const tip=h(0,37,109),bridge=h(0,-8,86),nostril=h(-13,44,91);
  clip(skull,()=>{
    const wing=courbe25([bridge,h(-6,12,88),h(-9,33,94),h(-16,39,85),h(-16,46,83),h(0,52,84),h(7,44,95),tip,h(0,19,96)],true,.62);
    P(wing,Q(...bridge,...nostril,'#ebe6dc50','#f6f1e7','#a29b907e'));
    draw([h(-4,-6,84),h(-6,10,85),h(-5,25,94)],'#9b9088',1.4);
    draw([h(0,0,85),h(0,15,94),h(0,33,108),tip,h(0,42,105),h(-1,46,95)],I,2.01);
    draw([h(-13,36,87),h(-18,41,85),h(-16,46,84),h(-11,47,85)],I,1.64);
    P('M'+h(-14,45,87)+'Q'+h(-10,41,95)+' '+h(-4,47,92)+'Q'+h(-11,45,91)+' '+h(-14,45,87),K,K,.96);
    draw([h(-10,49,89),h(-5,50,87),h(0,49,88)],grey,.86);
    const mouth=h(0,72,86);
    G(...mouth,roll-.03,[Z,Z],()=>{
      const end=19*beta,part=q.lift*1.9;
      P('M-22 0Q-13 -2 -5 -4L0 -3Q'+end*.45+' -4 '+end+' 0Q0 '+(12+part)+' -22 0','#b9a89a');
      P('M-23 1Q-14 -1 -4 -.2Q0 1 '+end+' 0Q-4 '+(2+part)+' -23 1',K,K,1.2);
      line('M-23 3q0 -3 3 -5M-13 8Q-4 11 4 8',1.15,D);
      line('M-16 10L-12 11M-8 13L-5 13',.86,'#aaa79e');
      line('M-14 2Q-6 6 0 4',1.2,'#ede7e0');
      line('M-32 -9Q-30 3 -25 6M-28 1Q-26 9 -21 12',.95,grey);
      line('M-13 13Q-4 16 4 14',1,grey);
    })
  });
  // Masse des cheveux au-dessus du crâne. Les mèches changent de longueur
  // apparente entre la tempe, l'épi, la raie et la nuque pendant le lacet.
  const crown=h(0,-123,-8);
  const brow=h(-8,-72,77), temple=h(-61,-44,55), sideburn=h(-74,7,23);
  const nape=at(left[22],0,10),occ=left[10];
  const cap='M'+at(ear,2,4)
    +'Q'+at(ear,-11,32)+' '+at(nape,9,13)
    +'Q'+at(nape,-13,1)+' '+at(nape,-14,-24)
    +'Q'+at(nape,-15,-19)+' '+at(nape,-21,-19)
    +'C'+at(occ,-7,42)+' '+at(occ,-19,-8)+' '+at(occ,-7,-32)
    +'Q'+at(occ,-19,-21)+' '+at(occ,-20,-12)
    +'Q'+at(left[6],-23,-27)+' '+at(left[4],-2,1)
    +'Q'+at(left[4],-12,6)+' '+at(left[4],-18,15)
    +'Q'+at(left[4],-10,-24)+' '+at(left[2],-5,-2)
    +'C'+at(crown,-11,-16)+' '+at(crown,19,-18)+' '+at(right[3],-8,-19)
    +'Q'+at(right[3],6,-17)+' '+at(right[4],-3,-13)
    +'L'+at(right[5],-2,8)
    +'Q'+h(30,-79,74)+' '+brow
    +'C'+at(brow,-16,-7)+' '+at(temple,25,-40)+' '+temple
    +'Q'+at(temple,-7,12)+' '+at(temple,-3,25)
    +'Q'+at(temple,1,29)+' '+at(sideburn,4,8)
    +'L'+at(sideburn,-4,12)+'Q'+at(sideburn,-6,-2)+' '+at(ear,4,-18)+'Z';
  ink(cap,Q(...at(crown,4,-6),...at(ear,0,10),'#373439','#242126','#4d4949','#898480'),2.6);
  clip(cap,()=>{
    hatch(cap,'#e1ddcf42',4.4,-.78,.74);
    const v=at(temple,0,-12);
    seq(76,i=>{
      const r=rand(i*3),w=rand(i*5+10),s=i/76;
      const d='M'+at(v,11+14*s,51*s-11)+'C'+at(v,-11-30*s,54*s-9)+' '+at(occ,6+60*s,5+84*s)+' '+at(nape,1-26*s,-5+42*s);
      line(d,.54+1.79*r,i%5===1?'#15141599':i%4?'#faf8ed6d':'#fff7dbb2');
    });
    seq(52,i=>{
      const s=i/51,r=rand(i+9),dy=s*55;
      const a=at(brow,19,-16-s*10),v=at(crown,-35-14*s,-46+dy*.96);
      line('M'+a+'C'+at(brow,-6,-57-21*s)+' '+v+' '+at(left[5],-28+32*s,-12+dy*1.3),.45+1.1*r,i%4?'#cdc9bd5c':'#121215ad');
    });
    seq(26,i=>line('M'+at(ear,6+i*.6,-21)+'Q'+at(ear,-6+i,-34)+' '+at(ear,-17+i,-41-i*.6),.7+rand(810+i),i%4?'#f0ebdc88':I));
  });
  const a=at(temple,-15,-4),v=at(brow,2,.4),peak=at(right[2],8,-25);
  const sweep='M'+a+'C'+at(a,-12,-36)+' '+at(crown,-37,-20)+' '+at(crown,5,-15)
    +'Q'+at(peak,-13,-5)+' '+peak+'Q'+at(peak,13,5)+' '+at(peak,9,25)+'Q'+at(peak,20,19)+' '+at(peak,22,10)
    +'Q'+at(peak,29,44)+' '+at(v,17,-4)
    +'Q'+at(v,9,5)+' '+at(v,-2,2)
    +'Q'+at(v,4,-1)+' '+at(v,6,-6)
    +'C'+at(v,-9,4)+' '+at(a,21,-24)+' '+at(a,9,10)+'Z';
  ink(sweep,Q(...peak,...a,'#615f60','#413f43','#2e2c2d'),2.6);
  clip(sweep,()=>{
    seq(54,i=>{
      const u=i/53,r=rand(705+i);
      const d='M'+at(a,-6+19*u,11)+'C'+at(a,7,-54-27*u)+' '+at(peak,-28+12*u,36-44*u)+' '+at(peak,30,7+14*u);
      line(d,.38+1.57*r,i%6===0?'#18151aba':i%4===0?'#f8f6e8ac':'#dfdccd61')
    });
    seq(10,i=>line('M'+at(v,4+i,-2)+'Q'+at(v,19+i,-12)+' '+at(peak,i,1),.85,'#dcd7cc97'));
    P('M'+at(crown,-22,-9)+'L'+at(crown,-8,-14)+'L'+at(a,19,3)+'L'+at(a,2,-3)+'Z','#e7dfc51a');
  });
  seq(13,i=>{
    const r=rand(i+43);
    line('M'+at(a,-9+12*r,10)+'Q'+at(a,-4,-34-13*r)+' '+at(peak,-16,11+i*.5),.67+.55*rand(i),'#efefe96b');
    line('M'+at(a,-7,4+i)+'Q'+at(a,-2,-27)+' '+at(brow,19*r,1-7*r),.71,'#ffffff6c')
  });
  line('M'+at(a,-6,-17)+'Q'+at(a,-2,-50)+' '+at(crown,-15,-16)+' M'+at(peak,-38,3)+'Q'+at(peak,6,-17)+' '+at(peak,14,9),1.25,I);
  line('M'+at(crown,-12,-9)+'Q'+at(crown,-28,-29)+' '+at(crown,-56,-19),1.56,I);
  // Oreille du côté proche. L’hélix suit la rotation de la tête.
  G(...ear,roll-.15,[Z*(.56+.51*alpha),Z],()=>{
    const earPath='M13 -13C8 -33 -11 -34 -18 -21C-26 -5 -12 12 -8 19Q-2 31 7 28Q14 26 12 16';
    ink(earPath,Q(-20,-14,8,2,paper,'#e3ddd2','#dbd5cb'),1.98);
    line('M-16 -8C-20 -26 2 -32 7 -14Q8 -10 4 -8M-10 -18Q-1 -18 3 -9L-6 2Q-8 9 -3 12M4 13Q9 9 10 14',1.2,D);
    P('M3 -6C-6 -1 -6 8 1 11L4 8Q0 3 6 1Z','#8f8780');
    line('M-11 -7L-9 -4M-13 -2L-10 2M0 21Q3 23 7 19',1.21,grey)
  });
  // La monture repose sur le nez et l’oreille. Les verres tournent dans l’espace.

  const push=e(1.63,1.92)-.23*e(1.96,2.51)-.77*e(2.69,3.98);
  const drop=4.5-6.1*push;
  function rim(side){
    const glass=(u,v)=>h(side*(34+u),v-1.6+drop,86-u*(side===1?.36:.32));
    const shell=courbe25([[-25,-10],[-16,-12],[9,-12],[26,-9],[25,4],[19,19],[1,21],[-15,18],[-22,10]].map(p=>glass(...p)),true,.95);
    P(shell,'#fffafa0d','#242123e6',2.52);
    clip(shell,()=>{
      P('M'+glass(10,-16)+'L'+glass(21,-16)+'L'+glass(-1,24)+'L'+glass(-5,24)+'Z','#ffffff3d');
      draw([glass(4,-11),glass(-1,0)],'#fffefaad',1.6);
    });
    draw([glass(-24,-10),glass(7,-12),glass(25,-9)],K,3.3);
    return glass;
  }
  if(beta>.51){
    G(0,0,0,1,()=>{
      const far=rim(1);
      draw([h(-11,-6+drop,94),h(0,-10+drop,96),far(-24,-6)],I,3.4);
    },clamp((beta-.51)/.18));
  }
  const lens=rim(-1);
  const hinge=lens(24,-7);
  draw([at(ear,-5,-26),h(-81,-9,20),h(-70,-9+drop*.67,61),hinge],K,5.25);
  draw([h(-75,-9+drop*.6,55),hinge],I,2);
  C(...hinge,2.54,Y,I,.83);
  geste25(c,t,A,q,hinge,Z,hatch);
}
function geste25(c,t,A,q,hinge,Z,hatch){
  const {G,P,L,R,C,Q,e,rand,seq}=A;
  const I='#29262a',W='#fffefa',sh='#dfdbd3',D='#766f68';
  const up=e(1.06,1.62),release=e(2.23,2.96);
  if(up===0||release===1)return;
  const low=1-up+release;
  const drift=16*Math.sin(Math.PI*release)-26*Math.sin(Math.PI*up);
  const x=hinge[0]+drift*Z+(25*low-16)*Z,y=hinge[1]-3*Z+low*(1040-hinge[1]);
  const stroke=(d,w=1.28,col=I)=>P(d,null,col,w);
  const fill=(d,col=W,w=1.85)=>P(d,col,I,w);
  G(x,y,.19+.42*low,[Z*1.04,Z*1.04],()=>{
    const wrist='M-10 115L28 114Q17 155 25 218L-18 225Q-11 184 -10 115Z';
    fill(wrist,sh);
    fill('M-17 127Q-31 117 -33 103Q-35 93 -33 81Q-37 67 -29 65Q-23 64 -19 78Q-16 95 -12 97L-8 118Z',sh,1.8);
    stroke('M-33 82L-28 83M-32 84L-29 85M-29 67Q-24 72 -25 78',.9,D);
    // L'index porte le geste. Les autres doigts se replient dans le creux de la main.
    const d='M-15 170Q-14 145 -21 129C-26 115 -26 100 -29 87Q-30 77 -23 69L-15 57Q-12 51 -11 41L-8 22Q-7 6 -4 3C0 -2 6 1 7 9Q8 19 7 25L8 40L9 54L11 58Q18 55 25 63L31 71Q43 69 47 85Q55 86 57 98L60 108Q62 114 57 118L45 126Q34 138 29 148L27 170Z';
    fill(d,Q(-26,65,41,97,'#c6c1b9','#ebe8df',W,W),2);
    P('M-20 78Q-5 59 -4 35L-5 19Q-1 35 0 57L-4 74Q-5 106 -10 120L-19 92Z','#d4cfc4');
    P('M-15 134Q-12 106 -17 84Q-7 92 0 114L3 131L12 109Q19 130 21 135L15 152Z','#c9c4ba6e');
    hatch('M-23 84L-15 76L-14 102Q-10 131 -1 151L-12 153Q-14 136 -20 122Z','#78726c8a',3.6,.68,.67);
    P('M11 59Q16 68 13 83Q6 89 6 110L3 72Z','#b7b1a86b');
    fill('M-4 16L-3 9Q-2 5 1 5Q5 6 4 15Q1 17 -4 16Z','#f0ece5',.7);
    stroke('M-6 24Q-2 22 3 24M-4 27L2 26M-9 43Q-1 40 4 42M-6 45L1 44M11 58Q9 63 10 69M31 71L33 79Q31 87 28 91M47 85Q48 92 45 97',1.22,D);
    stroke('M-11 64Q-7 58 -1 59M14 75Q21 71 26 75M29 87Q36 82 40 86M46 97Q51 94 54 98M12 81Q7 91 8 103M25 92Q20 109 15 119M40 99L28 120M-12 84Q-13 110 -4 121M-8 71L-7 76',1.04,'#928980');
    stroke('M-20 95Q-18 90 -18 88M-9 127L-5 144M22 133Q24 129 25 128',.95,D);
    // Poignet en raccourci et manche plissée.
    G(4,160,-.065,1,()=>{
      fill('M-28 -7Q-5 -3 29 -15L32 10L-30 18Z',W,1.9);
      stroke('M-27 -3Q-7 1 27 -11',.96,D);
      C(19,-2,3.4,sh,I,1);C(19,-2,1.1,I);
      const sleeve='M-34 5Q-11 13 35 1Q38 5 35 18Q44 36 42 70Q43 108 55 150L57 308H-97L-71 101Q-68 63 -46 43L-49 37L-33 24Z';
      fill(sleeve,Q(-60,99,30,123,'#bbb8b1','#ede9e0',W),2.2);
      hatch('M-34 6Q-10 14 29 4L-29 24L-7 33L-35 42L-5 48L-60 125L-50 67L-40 40L-33 23Z','#726f6994',4.2,-.68,.78);
      stroke('M-33 24L4 25L-15 29M-46 43Q-21 29 27 44Q-3 35 -5 39M-58 82Q-33 52 6 57M36 21L30 26M-8 55L13 57',1.35,D);
      stroke('M-39 99Q-53 164 -45 224M31 64Q29 73 32 91',1.07,'#b4aea7');
    });
  });
}
