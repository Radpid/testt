export default {
  name:'Le pli du lendemain',
  art:'Une seule bande de papier',
  pitch:'L’ECG se déroule entre le médecin et le patient. Son bord se retourne pour découvrir le lendemain et le mot qui manquait au bilan.',
  colors:['#FFFFFF','#1C1A1C','#F8CE4E','#DBDAD4'],
  cues:[.18,.79,1.16,1.63,2.38,2.82,3.54,4.12,4.62],
  draw(c,t,{R,P,L,C,E,G,actor,seq,e,wave,pop,T,clamp}){
    const W='#fff',I='#1C1A1C',Y='#F8CE4E',paper='#f7f7f1',shade='#DFDED8';
    const flip=e(2.23,3.46),back=e(4.49,5),reveal=flip*(1-back),scan=e(.25,1.94);
    R(0,0,540,960,paper);
    // Le rouleau du tracé s'enroule autour du calendrier.
    seq(14,i=>L([i*52-160,0,i*52+80,960],shade,1));
    G(278,387,-.032+.064*reveal,1+.06*wave(.2),()=>{
      R(-254,-247,511,445,shade,27,I,3);
      R(-260,-255,511,438,W,28,I,4);
      R(-258,-209,507,49,Y);
      seq(9,i=>{
        const x=-211+i*52;
        C(x,-227,7,I);P('M'+x+' -228q-22 -63 4 -64q17 -1 15 34',null,I,7);
      });
      T('TAG   '+(reveal>.49?'02':'01'),-8,-171,41,I,'Kalam');
      c.save();c.clip(new Path2D('M-257 -151H248V176H-257Z'));
      seq(9,i=>L([-249+i*65,-153,-249+i*65,178],shade,2));
      if(reveal<1)G(-537*reveal,0,0,1,()=>{
        seq(6,i=>L([-252,-120+i*13,-110,-120+i*13],shade,3));
        R(68,-114,144,106,W,6,I,2);L([128,-98,128,-23,174,-23],I,3);L([100,-62,187,-62],I,3);
        const rub=e(.36,.88);
        actor(0,-129+8*rub,-21+6*wave(.8),1.6,1,'sad',{expr:'pain',headTilt:7+4*rub,armR:[7+3*wave(.5),-135-8*rub],gestureR:'loose'});
        actor(1,111-6*scan,-42,1.7,-1,'listen',{look2:[.4,1-scan*.7],headTilt:11-10*scan,expr:'focused',armR:[22+12*scan,47]});
        seq(3,i=>G(-12,33,.36*i-.5,1,()=>L([0,-3,21*rub,0],I,3),rub));
      });
      G(545*(1-reveal),0,0,1,()=>{
        C(0,77,159,Y);
        const z=pop(3.2,3.91);
        G(0,15,.07*wave(.65),.69+.45*z,()=>{
          P('M0 94C-185 -41 -67 -133 0 -49C66 -133 185 -41 0 94Z',W,I,5);
          P('M-102 5H-41L-30 -9L-21 25L-5 -44L6 19L13 5H97',null,I,5);
        });
      });
      c.restore();
      if(reveal>0&&reveal<1){
        G(258-525*reveal,0,0,[Math.sin(Math.PI*reveal),1],()=>{
          P('M0 -209Q-106 -182 -166 -117L-125 174H0Z',paper,I,3);
          P('M-165 -117L-69 -131L0 -209Q-113 -174 -165 -117',shade,I,2)
        })
      }
    });
    G(0,568,0,1,()=>{
      E(269,168,250,26,'#1C1A1C20');
      R(30,-23,480,206,W,31,I,4);R(51,-4,437,139,paper,12,I,3);
      R(60,12,419,45,I,9);
      seq(12,i=>R(68+i*22,154,14,6,shade,2,I,1));
      C(454,154,13,Y,I,2.3);G(454,154,8*scan,1,()=>L([0,-4,0,-12],I,3));
      G(0,21,0,1,()=>{
        const dy=112*reveal;
        c.save();c.beginPath();c.rect(68,0,400,335);c.clip();
        R(88,-167,354,328+dy,W,4,I,3);
        for(let i=0;i<34;i++)L([90,dy-170+i*10,439,dy-170+i*10],shade,i%5?1:1.55);
        seq(35,i=>L([95+10*i,-170,95+i*10,162+dy],shade,i%5?1:1.6));
        G(100,83+dy,0,1,()=>{
          const pts=[];
          for(let i=0;i<=332;i++){
            const phase=(i+217*scan)%113,peak=(n,w)=>Math.exp(-((phase-n)**2)/w);
            pts.push(i,5*wave(.6)-5*peak(19,38)+9*peak(41,4)-56*peak(45,5)+18*peak(50,9)-13*peak(74,70))
          }
          L(pts,I,3.4);
        });
        G(264,-39+dy,-.028,1,()=>{
          R(-157,-33,314,63,Y,4);T('Troponin ?',0,20,47,I,'Kalam');
        });
        c.restore();
        seq(14,i=>C(99+i*25,161+dy,4.2,paper,I,1.2));
      });
    });
  }
}
