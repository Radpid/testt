// Tracés relevés dans le repère des planches originales 768 × 1344.
// Les deux cubiques R et F suivent respectivement le bord des cils au repos
// et la ligne de fermeture. Les canthus et la taille de l'iris restent fixes.
function regard(c,id,t) {
  const yeux={
    paysan:[1.15,
      [[390,449.5,403,451,438,447.4,447,459.5],[401,459,423,470,447,459.5],
        ['#292725','#736d63','#494540','#211f1e'],2.5,[425.6,454,1.1]],
      [[508,459.7,516,457.3,529,458.7,540.5,470.6],[513,477.2,529,479,540.5,470.6],
        ['#2b2826','#655e54','#b3a995','#453c33'],2.1,[524.1,465,.75]]],
    amie:[.95,
      [[224,459.3,227.7,452.6,239,456.3,246.6,466.1],[227,475,234,478,246.6,466.1],
        ['#726353','#a69982','#9a8d77','#433e37'],2.15,[238,461.3,1.15],-1],
      [[296.1,470.8,305,442.1,322.4,455.6,345.6,466.4],[311,473,327.5,472.6,345.6,466.4],
        ['#342f29','#8a806f','#a99d88','#473f39'],2.7,[315.9,460.7,1.7],1]],
    cafe:[1.6,
      [[282,553.5,291.8,551,305,547.8,310.5,551.2],[289,559,303,566.5,310.5,551.2],
        ['#3d352f','#8c816e','#65594a','#332e2b'],1.95,[304.2,555.3,.83]],
      [[340.3,560.5,341.1,551.2,346.2,552.7,351,555.7],[343.8,563.8,347,559.2,351,555.7],
        ['#292521','#847665','#978876','#43382b'],1.3,[345,557,.55]]],
    dame:[1.3,
      [[391.7,513.2,411,489.7,441,469.5,459,515.6],[406,522.3,441.6,520.6,459,515.6],
        ['#302d29','#807667','#b0a896','#514942'],3.8,[431.1,501.1,2.4],-1],
      [[516.6,516.4,530.4,490.3,559.8,476.5,566,516.8],[530,516.7,559,524.8,566,516.8],
        ['#544d46','#9d9180','#b3a995','#39312e'],3.5,[548.5,505.5,2.1],1]],
    equipe:[2.4,
      [[403,557.2,418.4,551,429.8,542.8,438.5,563.5],[411,563.5,424.9,567.3,438.5,563.5],
        ['#1e1b18','#42392d','#7c705b','#302b24'],2.7,[427.7,554.5,1.36],-1],
      [[468.6,565,473.3,557.2,484.3,552.3,490.1,556],[472.5,566,488.7,574.5,490.1,556],
        ['#382f24','#78684e','#a08b69','#4c412e'],2.25,[483.5,558.4,.93],1]],
    pacte:[.94,
      [[240.1,453.3,255.7,454.5,264.7,454.1,274.7,452.6],[255.2,462.5,268.6,470.6,274.7,452.6],
        ['#24201e','#49443e','#544e48','#1f1b1a'],1.9,[266.4,457,.65]],
      [[310.3,462.5,313.3,461.6,315.7,465,318.1,466.8],[312.8,470.4,315.8,471.2,318.1,466.8],
        ['#1d1919','#37302d','#453931','#271e1e'],1.2]]
  }[id];
  if(!yeux)return;
  // Descente plus rapide que la réouverture. Cinq images à 24 i/s.
  const dt=t-yeux[0],phase=Math.round(dt*24);
  const k=[.17,.77,1,.55,.13][phase+2]||0;
  const gleam=.23*Math.exp(-((dt-.233)**2)/.012)+.135*Math.exp(-((dt+.51)**2)/.03);
  if(k<.002&&gleam<.002)return;
  for(const [a,f,colors,lw,spark,lashes] of yeux.slice(1)){
    c.save();
    const [x,y]=a,w=a[6]-x;
    if(spark&&gleam>.002){
      const [u,v,r]=spark;
      const light=c.createRadialGradient(u,v,0,u,v,r*2.35);
      light.addColorStop(0,'#fffefa');light.addColorStop(.42,'#fff5ceaa');light.addColorStop(1,'#ffecb200');
      c.globalAlpha*=gleam;
      c.fillStyle=light;c.fillRect(u-3*r,v-3*r,6*r,6*r);
      c.restore();c.save();
    }
    if(k<.002){c.restore();continue}
    const edge=a.slice(2).map((v,j)=>v+(f[j]-v)*k);
    const top=a.slice(2);top[1]-=lw*1.7;top[3]-=lw*1.7;
    const gradient=c.createLinearGradient(x,y,x+w,y);
    colors.forEach((v,j)=>gradient.addColorStop([0,.31,.64,1][j],v));
    c.lineCap=c.lineJoin='round';
    c.globalAlpha*=Math.min(1,k*4);
    c.save();
    c.beginPath();c.moveTo(x,y);c.bezierCurveTo(...top);
    c.bezierCurveTo(edge[2],edge[3],edge[0],edge[1],x,y);
    c.closePath();c.clip();
    const h=Math.min(y,...top.filter((_,i)=>i%2));
    c.fillStyle=gradient;c.fillRect(x,h,w,100);
    // Ombre sous le pli, lumière sourde du modelé et grain du crayon.
    const courbe=(v,col,width)=>{
      c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(...v);c.stroke();
    };
    // Une ombre modelée épouse la courbe de la paupière.
    for(let i=8;i>0;i--)courbe(top,'#130f0e21',lw*(.2+.63*i));
    courbe(top,'#120f0d99',lw*.85);
    for(let i=5;i>0;i--)courbe(edge,'#fff1c80a',lw*(.7+.66*i));
    if(w>32){
      const creux=top.map((v,i)=>v+(edge[i]-v)*(id==='dame'?.24:.18));
      courbe(creux,'#241c1780',1.06);
      creux[1]+=1.6;creux[3]+=1.6;
      courbe(creux,'#fff6dc40',.73);
      c.fillStyle='#160f092e';
      for(let m=0;m<34;m++){
        const u=x+w*(m/32+.014*Math.sin(m*13.3));
        const start=h+5*Math.sin(2.7*m);
        for(let r=0;r<17;r++)c.fillRect(u+.22*r,start+2.6*r,.44,1.3);
      }
    }
    for(let i=0;i<w*1.2;i++){
      const u=x+i*.87,d=h+Math.sin(i*2341.67)*1.3;
      c.fillStyle=i%3?'#1a120c34':'#fff4d238';
      for(let j=0;j<20;j++){
        c.fillRect(u-.27*Math.cos(i*j),d+j*2.4+.68*Math.sin(127*i+589*j),.79,.99);
      }
    }
    c.restore();
    if(id==='dame'&&k>.02){
      c.save();c.globalAlpha*=k;
      const right=x>500;
      const shader=c.createRadialGradient(right?567:443,right?503:482,1,right?567:443,right?503:482,16);
      shader.addColorStop(0,right?'#534b3d':'#372f29');shader.addColorStop(.54,'#39322bd4');shader.addColorStop(1,'#392f2100');
      c.fillStyle=shader;c.fillRect(right?551:427,right?487:466,32,32);
      c.strokeStyle='#120f0bb2';c.lineWidth=.85;
      c.stroke(new Path2D(right?'M543 490Q562 487 569 513 M561 492Q569 496 570 501':'M420 490Q446 480 453 499 M439 484L449 480'));
      c.restore();
    }
    // L'épaisseur maximale de la frange suit le milieu du bord libre.
    c.fillStyle='#14110f';
    c.beginPath();c.moveTo(x,y);
    c.bezierCurveTo(edge[0],edge[1]-lw*.87,edge[2],edge[3]-lw*.87,edge[4],edge[5]);
    c.bezierCurveTo(edge[2],edge[3]+lw*.66,edge[0],edge[1]+lw*.66,x,y);
    c.fill();
    if(lashes){
      const u=lashes<0?x:edge[4],v=lashes<0?y:edge[5];
      c.translate(u,v);c.scale(lashes,1);
      const n=lw*2.6;
      c.beginPath();c.moveTo(-n*.74,1);
      c.quadraticCurveTo(n*.07,lw,n,.8*lw);
      c.quadraticCurveTo(n*.1,1,-n*.74,-lw*.4);c.fill();
      if(id==='dame'||id==='equipe'){
        c.globalAlpha*=.78*k;
        for(let j=0;j<4;j++){
          c.beginPath();c.moveTo(-j*2-2,j*.43);
          c.quadraticCurveTo(-j*2+2,j*.92+2,1.8*lw-j*2,j+3.1);
          c.quadraticCurveTo(-j*2+1,j*.5+3.6,-j*2-2,j*.43);
          c.fill();
        }
      }
    }
    c.restore();
  }
}
