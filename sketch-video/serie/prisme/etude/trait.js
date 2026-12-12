// Les traits sont en unités de dessin. Les hachures s'appuient sur les courbes,
// elles restent solidaires de la mèche ou du tissu quand le personnage bouge.
function atelierEncre(c,A){
  const {P,L,C,G,seq,rand}=A;
  const I='#211F20',K='#494544',W='#FFFEF9',B='#F3F1E9',H='#C2BDB2',M='#79736E',Y='#F8CE4E';
  function plume(d,f=W,w=2.2,s=I){P(d,f,s,w)}
  function clip(d,fn){c.save();c.clip(new Path2D(d));fn();c.restore()}
  function shade(d,ink=M,density=3.1,angle=0,pen=.7){
    clip(d,()=>{
      c.rotate(angle);c.beginPath();
      for(let i=-170;i<170;i++){
        const x=i*density;
        c.moveTo(x-390,390);c.lineTo(x+390+rand(i+61)*3,-390);
      }
      c.lineWidth=pen;c.strokeStyle=ink;c.stroke()
    });
  }
  // Faisceaux cubiques de pression inégale, du plein au délié.
  function fibre(ax,ay,bx,by,cx,cy,dx,dy,n,scatter,ink,pen,seed=5){
    c.strokeStyle=ink;
    for(let i=0;i<n;i++){
      const u=(i/(n-1||1)-.5)*scatter,off=j=>rand(i*17+j+seed)-.5;
      c.beginPath();c.moveTo(ax+u*.48+off(1)*6,ay+u*.25+off(2)*13);
      c.bezierCurveTo(bx+u+off(3)*4,by+u*.45+off(4)*3,cx+u+off(5)*4,cy+u*.76+off(6)*4,dx+u*.21+off(7)*8,dy+u*.36+off(8)*18);
      c.lineWidth=pen*(.35+rand(i+11)*.87);c.stroke()
    }
  }
  function loose(d,n=2){
    seq(n,i=>G(1.7*rand(i*14)-.85,rand(i+8)-.5,0,1,()=>P(d,null,K,.58),.57))
  }
  function tuft(d,...strands){
    plume(d,I,1.9);loose(d);
    clip(d,()=>{
      for(const row of strands)fibre(...row);
    });
  }
  return {...A,I,K,W,B,H,M,Y,plume,shade,fibre,tuft,loose,clip};
}
