export default {
  name:'Hors du tunnel',
  art:'Perspective circulaire et travelling contrarié',
  pitch:'Le compte à rebours de l’IRM s’arrête. Le lit glisse encore, le regard dévie et les chevrons défilent.',
  colors:['#1C1A1C','#F7F7F1','#FFFFFF','#F8CE4E'],
  cues:[.2,.72,1.42,2.1,2.45,3.21,3.68,4.35,4.82],
  draw(c,t,{R,P,C,E,L,T,G,Q,S,e,pop,wave,m,seq,actor}) {
    const {PI,cos,sin}=Math,tau=2*PI;
    const I='#1C1A1C',W='#FFFFFF',paper='#F7F7F1',Y='#F8CE4E',shade='#DCDCD7';
    const j=e(2.07,2.21)-e(4.5,4.96);
    const travel=e(.08,1.65),emerge=e(2.12,3.86),loop=e(4.15,5);
    const retreat=(.38*(1-travel)+1.2*loop),y=408+14*wave(.2);
    const arc=(r,from,to,col,w)=>{
      c.beginPath();c.arc(0,0,r,from,to);c.lineWidth=w;c.strokeStyle=col;c.stroke()
    };
    R(0,0,540,960,paper);
    seq(19,i=>L([i*65-390,0,i*65+620,960],'#e8e8e3',1));
    G(270,y,0,1.09-.12*travel+.17*emerge,()=>{
      C(0,0,373,W,I,5);C(0,0,353,null,shade,32);
      seq(104,i=>G(0,0,i*tau/104,1,()=>L([0,339,-11,367],'#83837e',1.25)));
      C(0,0,336,null,I,3);
      C(0,0,274,null,I,3);
      seq(24,i=>G(0,0,i*tau/24+.4*(1-travel)+loop,1,()=>{
        L([0,274,0,335],I,1.75);
        C(-14,321,4.2,shade,I,1.6);L([-16,323,-12,319],I,1);
        R(17,290,43,9,I,3);
        if(t>2.1)R(19,292,40,4,Y,2);
      }));
      C(0,0,266,shade,I,5);
      seq(10,i=>G(0,0,i*tau/10,1,()=>L([0,0,0,237],I,1)));
      seq(8,i=>C(0,0,95+((i+travel*2+emerge+loop)%8)*17,null,'#868682',1.8));
      G(0,0,.39*t+2.6*emerge+loop*2,1,()=>seq(24,i=>{
        arc(251,i*tau/24,i*tau/24+.195,I,15);
        arc(251,i*tau/24,i*tau/24+.14,(i%3===0||j>.35)?Y:paper,8);
      }));
      C(0,0,235,null,I,4);
    });
    P('M155 482L-126 973H666L385 482Z',shade,I,4);
    const move=1+.39*emerge-.52*retreat;
    const h=437+60*emerge-48*retreat+3*wave(.6)-15*(e(2.18,2.27)-e(2.27,2.55));
    G(270,h,0,move,()=>{
      R(-146,-132,292,347,W,72,I,4);
      seq(2,i=>G(0,0,0,[i?-1:1,1],()=>{
        P('M-100 -116Q-149 -16 -128 133L-109 173Q-82 93 -100 -116',shade);
        P('M-124 -93Q-159 -30 -134 99',null,I,2);
      }));
      E(0,4,110,123,'#1C1A1C33');
      actor(0,0,-12,1.67,1,'idle',{view:'front',only:'head',headTilt:-1.6+7*j-12*e(3.43,3.89),look2:[1.2*(e(2.42,2.58)-e(3.28,3.46))-.76*e(3.55,3.8),.3],blink:1-j+.93*(e(3.18,3.26)-e(3.26,3.34)),expr:j<.1?'sleep':t<3.36?'shock':'worried'});
      P('M-170 119Q-110 54 -63 78Q0 130 63 78Q143 68 170 119L172 493H-172Z',shade,I,3);
      G(0,3*wave(.6),0,1,()=>{
        P('M-151 102Q-28 151 151 102L385 1150H-385Z',W,I,4);
        P('M-152 103Q-28 151 152 103L159 134Q0 181 -159 134Z',paper,I,3);
        P('M-160 137L-95 204L-111 334L-63 203L33 164Q-119 164 -160 137 M104 161L52 318L130 219L148 330L157 139Z',shade);
        P('M-135 229L-221 600L-102 393 M123 255L211 587L109 394',null,I,2);
      });
      seq(3,i=>G(0,0,-1.03+i*.2,1,()=>L([0,-109,0,-109-42*(1+.1*i)],I,5),j));
    });
    G(270,135,0,1,()=>{
      R(-125,-56,250,112,W,44,I,4);
      R(-114,-46,228,92,j>.27?Y:paper,36,I,2);
      T('00:0'+(t>4.72?3:Math.max(0,3-Math.floor(t/.7))),0,21,59,I,'monospace',700);
    });
    for(const f of [-1,1])G(270,0,0,[f,1],()=>{
      P('M102 653L189 604L295 873V960H181Z',paper,I,5);
      P('M99 652L119 641L224 960H179Z',shade,I,4);
      L([109,650,204,960],W,3);
      c.save();c.clip(new Path2D('M119 641L184 607L302 960H220Z'));
      seq(8,i=>{
        const u=(i/8+t*.48)%1;
        G(143+131*u,609+401*u,-.309,.78+.66*u,()=>P('M-22 -15L0 -1L22 -15V0L0 15L-22 0Z',Y,I,2.5));
      });
      c.restore();
    });
    const close=e(4.41,5)+1-e(0,.45);
    G(270,424,0,1,()=>{
      const r=650-573*close;
      C(0,0,r+424,null,paper,848);
      C(0,0,r,null,I,6);
      seq(12,i=>arc(r+28,i*tau/12+t*1.256,i*tau/12+t*1.256+.34,Y,18));
      seq(96,i=>G(0,0,t*1.256+i*tau/96,1,()=>L([0,r+49,0,r+59+(i%4?0:34)],I,1.8)));
    });
  }
};
