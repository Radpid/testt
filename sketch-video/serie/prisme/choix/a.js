// Le spectateur prend place devant le négatoscope. Orbite autour du cadre
// et projection de deux plaques indépendantes, avec une mise au point mobile.
const examens=new Map();
function optionA(c,t,A){
  const {Q,S,G,C,P,L,T,R,E,rand,e,seq,m,wave,clamp}=A;
  const K='#201e20',Y='#f8ce4e',W='#fcfcf7';
  const power=e(.32,.54)-.39*e(.56,.64)+.39*e(.65,.77);
  const reveal=e(4.14,5.63),compare=e(6.23,7.94);
  const close=e(.63,3.98)-e(4.12,5.15);
  const step=e(.03,.28);
  const camX=-165+e(0,3.62)*202-280*reveal+130*compare;
  const camY=-66+94*e(0,3.2)-84*reveal+32*compare;
  const distance=938-248*close+318*reveal-135*compare;
  const aimX=-29+35*e(0,3.4)+90*reveal+15*compare;
  const aimY=19+28*e(.5,3.9)-15*reveal;
  const angle=-.067+.11*e(0,4)-.052*reveal;
  const focal=1260;
  function matrix(x,y,z,rz,ry=0){
    const vector=(X,Y,Z,O)=>{
      const w=distance*O-Z;
      const u=focal*X-w*focal*aimX/distance+camX*focal*(w/distance-O);
      const v=focal*Y-w*focal*aimY/distance+camY*focal*(w/distance-O);
      return [u*Math.cos(angle)-v*Math.sin(angle)+270*w,u*Math.sin(angle)+v*Math.cos(angle)+442*w,w];
    };
    return [vector(Math.cos(rz)*Math.cos(ry),Math.sin(rz),Math.sin(ry),0),vector(-Math.sin(rz),Math.cos(rz),0,0),vector(0,0,1,0),vector(x,y,z,1)]
  }
  const main=project25(matrix(0,0,0,0));
  const rect=(x,y,w,h,z,f,stroke=null,width=1)=>{
    const pts=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]].map(([a,b])=>main(a,b,z));
    P('M'+pts.join('L')+'Z',f,stroke,width);
  };
  R(0,0,540,960,Q(0,0,0,960,'#131215','#424143','#17161a'));
  rect(-530,-325,1150,651,-90,'#111113');
  rect(-498,-310,1130,600,-73,'#37363b','#e2ded1',1.8);
  rect(-494,-306,1122,593,-71,'#201e1e','#afada8',1.4);
  rect(-488,-299,1100,582,-64,Q(0,0,0,900,'#bab9b4','#f8f6e8','#d3cfc5'));
  rect(-481,-287,1085,543,-60,Q(0,0,0,885,'#e2dfd3','#fffeee','#efefe7','#f2f0e2'));
  rect(-481,-287,1085,543,-60,'rgba(24,22,22,'+(.82-.82*power)+')');
  for(const z of [-55,-35,-16]){
    rect(-476,-263,1100,6,z,'#48484a');
    rect(-478,-262,1100,2,z,'#dad8cd')
  }
  seq(36,i=>rect(-120+7*i,269,3,7,-66,'#454346'));
  for(const s of [-1,1]){
    rect(s*167,264,28,12,-53,K);
    rect(s*167+3,266,16,7,-51,s===1?Y:W);
  }
  function plate(nov,x,y,z,rot,ry){
    if(!examens.has(nov)){
      const tex=document.createElement('canvas');tex.width=1600;tex.height=2136;
      const cx=tex.getContext('2d');cx.scale(4,4);cx.translate(200,267);cx.lineJoin=cx.lineCap='round';
      const ops=toolkit(cx,0);
      radio25(cx,0,ops,0,nov);
      examens.set(nov,{tex,pixels:cx.getImageData(0,0,1600,2136).data});
    }
    const tex=examens.get(nov);
    const mat=matrix(x,y,z,rot,ry);
    const p=project25(mat);
    const tr=(x,y,w,h,dx,dy)=>'M'+[[x,y],[x+w,y],[x+w,y+h],[x,y+h]].map(([a,b])=>p(a+dx,b+dy,0)).join('L')+'Z';
    P(tr(-160,-220,320,440,4,8),'#221f2277');
    c.save();c.clip(new Path2D(tr(-160,-220,320,440,0,0)));
    plancheCache=tex;
    projeter25(c,tex.tex,mat);
    if(!nov&&power<1)P(tr(-160,-220,320,440,0,0),'rgba(26,25,25,'+(.52*(1-power))+')');
    const light=110+136*wave(.21,-1.7);
    P(tr(light,-267,37,600,-86,0),'#ffffff0d');
    P(tr(light,-267,6,600,-44,0),'#ffffff11');
    c.restore();
    for(const dir of [-1,1])G(...p(111*dir,-218,0),angle+rot,1260/(distance-z),()=>{
      R(-14,-16,28,29,'#14121780',3);
      R(-14,-19,27,29,Q(-14,-19,13,9,'#292827','#747370','#212022'),3,K,1.3);
      L([-12,7,11,7],'#9c9895',1);
      R(-10,-13,19,8,'#bab8ad',3);
      C(0,0,2.2,Y);
      L([-3,-18,-3,-29,4,-29,4,-18],W,1.3);
    });
  }
  plate(false,-57*reveal,-78*(1-step)-3*e(.28,.39),-8+87*(1-step),-.018+.06*(1-step),.05);
  const swap=e(4.78,6.17);
  if(swap>0)plate(true,487-257*swap,-55+46*swap,101-77*swap,.35*(1-swap)+.026,.2-.25*swap);
  // Un crayon de lecture cherche la zone. La réponse reste en suspens.
  const scan=e(1.05,1.78)-e(3.64,4.27);
  if(scan>0){
    const x=570-380*scan+58*e(1.8,2.43)-16*e(2.78,3.3),y=720-260*scan+56*e(1.93,2.78)-18*e(3.21,3.86);
    G(x,y,-.61+.09*wave(.34),1,()=>{
      P('M0 0L10 36H-10Z','#e7e4dc',K,1.45);
      P('M0 0L3 11H-3Z',Y,K,1);
      R(-10,36,20,525,Y,1,K,2.1);
      R(-8,37,5,523,'#fff0ac');R(5,37,4,524,'#a8893b');
      L([-10,37,10,37],K,1.6);L([3,91,3,224],'#463725',.86);
      seq(9,i=>L([-4,152+6*i,-1,154+6*i],K,1.25))
    });
  }
  // Reflet d'une paire de lunettes à l'avant de l'objectif.
  G(277-103*reveal+70*close,428+11*wave(.25),-.07+.13*reveal,1.03+.16*close,()=>{
    c.filter='blur(8px)';
    P('M-615 -304Q-320 -492 13 -384Q324 -328 339 -87Q354 133 188 383Q115 485 -191 427Q-471 391 -555 120Z',null,'#181619',30);
    P('M-522 -325Q-263 -496 79 -370',null,'#85827d',6);
    P('M-172 -382Q32 -375 189 -312',null,'#fffaed',3)
  },.9);
  R(0,0,540,960,S(256,409,583,'#06040800','#14111a00','#17161980'));
}
