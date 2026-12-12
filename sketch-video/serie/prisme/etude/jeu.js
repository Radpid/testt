function jouer(c,t,A){
  const B=atelierEncre(c,A);
  const {C,P,L,R,T,seq,E,G,rand,e,wave,clamp,m,shade,plume,loose,fibre,I,W,H,Y,K,M}=B;
  const {sin,PI}=Math;
  const pass=(u,v,x,y)=>e(u,v)-e(x,y);
  const look=pass(1.38,1.58,4.76,5.07),up=pass(1.53,2.25,4.91,5.71);
  const q={
    yaw:.76-.81*up+.15*pass(2.22,2.64,4,4.68),
    down:1-up,blink:pass(.78,.85,.85,.98)+pass(1.74,1.8,1.82,1.94)+pass(3.35,3.43,3.44,3.57)+pass(5.08,5.17,5.2,5.32),
    curious:pass(1.66,2.13,3.14,3.64),smile:pass(3.27,3.98,4.84,5.36),
    drag:pass(1.63,2.25,2.29,2.75)-pass(5.05,5.56,5.57,6),
    raise:pass(1.4,1.79,2.24,3)+.49*pass(3.38,3.76,4,4.32),
    lookX:.1+.64*look-1.11*pass(2.75,2.91,3.66,3.82)+.08*wave(.5),
    lookY:.77-1.27*look+.39*pass(2.85,3.13,4.11,4.62)
  };
  const zoom=pass(1.67,2.79,3.72,4.93),near=1+.64*zoom;
  const breathe=wave(1/3);
  const pause=pass(1.4,1.99,4.73,5.43);
  const bodyX=14-17*up,bodyY=5*breathe-12*up;
  const xHead=267+bodyX+6*q.drag,yHead=327+bodyY-30*up+8*pass(3.46,3.75,3.76,4.01);
  const tilt=.17-.23*up-.083*q.curious+.05*q.smile+.019*wave(1/3);
  const portrait=fn=>G(xHead,yHead,tilt,.98,fn);
  R(0,0,540,960,W);
  G(270-270*near,310-313*near+92*zoom,0,near,()=>{
    G(266,328,0,1,()=>{
      C(0,0,226+3*breathe,Y);
      seq(45,i=>{
        const phi=rand(i)*6.283+up*.16,r=221+18*rand(i+11);
        c.beginPath();c.arc(0,0,r,phi,phi+rand(i+9)*.59);
        c.lineWidth=.25+rand(i+2)*2.3;c.strokeStyle=Y;c.stroke()
      });
      seq(235,i=>{
        const u=.027*i,d=223+21*rand(i*3);
        C(d*Math.sin(u),d*Math.cos(u),.31+1.25*rand(i+1),Y)
      })
    });
    portrait(()=>cheveux(c,t,B,q));
    G(bodyX,bodyY,0,1,()=>{
      // Épaules en contrepoids, cou et revers. Les plis convergent vers le coude.
      const coat='M216 426Q192 462 121 485Q62 504 62 609L28 833L61 992H474L454 841Q506 798 467 617Q467 506 421 490L331 439Z';
      plume(coat,W,3);loose(coat);
      P('M119 516L175 596L169 643L128 602L145 700L74 774L144 602Z','#e7e4dc');
      shade('M94 514Q137 551 173 604L157 704L150 593Z M394 546Q460 572 415 813L470 865L449 581Z',M,3.4,.09);
      const shirt='M205 469L260 479L338 467L348 824H251Z';
      plume(shirt,H,1.8);shade(shirt,K,4,.02,1);shade(shirt,M,7.2,1.47,.73);
      const neck='M212 339L211 462L298 554L337 474Q310 453 318 354Z';
      plume(neck,W,2.4);
      const shadow='M214 365L314 395Q319 412 265 467L253 457L254 494L211 456Z';
      P(shadow,'#E7E4DE');shade(shadow,M,2.8,-.25);
      P('M212 437Q241 501 306 551M234 479L299 571L336 499 M292 550L290 564',null,I,1.8);
      plume('M210 427Q179 458 171 531L199 533L178 554Q245 652 274 768Q278 668 223 524L213 459Z',W,2.6);
      plume('M326 450L346 512L325 592L331 774L388 547L358 524L378 511Q365 471 326 450Z',W,2.6);
      shade('M210 459L223 556L207 526L181 521L198 491 M340 471L372 509L357 510Z',M,3.6,.03,.87);
      P('M209 432Q188 464 186 541L173 530M182 559L205 587L233 639M343 495Q347 534 335 548M359 623L381 555',null,M,1.1);
      G(378,609,.048*breathe+.104*q.drag,1,()=>{
        R(-31,-22,64,76,W,2,I,2.4);R(-30,20,62,18,Y);R(-7,-41,14,29,Y,3,I,1.9);C(0,-29,2.2,I);
        L([-22,0,-6,0],K,2.3);L([-22,9,10,9],M,1.75)
      });
      const tube='M210 437Q154 478 150 562 M326 446Q397 449 '+(403+10*q.drag)+' 551';
      P(tube,null,I,11);P(tube,null,'#7c7972',2);
      G(404+10*q.drag,556,0,1,()=>{
        C(0,0,23,W,I,4);C(1,-1,18,H,I,1.2);C(2,-4,14,W,K,1.3);C(3,-6,2.9,I)
      });
    });
    portrait(()=>expression(c,t,B,q));
    // Dossier soutenu par la main gauche. La pince suit la pente du bloc.
    G(15,9*breathe,0,1,()=>{
      // La manche du bras porteur repart sous le bloc, derrière le pouce.
      plume('M454 709Q489 718 508 773Q537 855 496 906Q455 934 425 872L398 826Z',W,2.7);
      shade('M487 782Q539 882 472 902L501 863Z',M,3,-.24);
      P('M476 757L500 803L480 784M461 860Q497 854 501 835',null,K,1.9);
      const page='M98 904L350 751L483 681L373 834L212 961Z';
      plume(page,Y,3);
      plume('M103 894L233 755L475 662L368 797L118 913Z',W,2.8);
      P('M124 895L364 791L467 680M123 901L366 798L471 679',null,K,1.3);
      for(let i=0;i<5;i++)L([211-i*17,793+i*20,423-i*15,710+i*19],H,1.15);
      // Deux appuis sur le dos du dossier. Les quatre doigts se referment l'un après l'autre.
      G(435,825,-.77,1,()=>{
        plume('M-34 -21Q-53 14 -40 60L17 78L32 32L40 -23L18 -64L-18 -59Z',W);
        plume('M-45 60Q-10 45 38 55L40 80L-34 90Z',W,2.3);
        C(-24,73,4.6,W,I,1.35);P('M-40 66L30 59',null,M,1);
        shade('M-39 6Q-25 43 27 51L9 49L-38 55Z',M,3);
        seq(4,i=>G(-29+i*16,-9+3*i,-.05-.055*i+.025*wave(1,i*.68),1,()=>{
          const d=[77,85,72,48][i];
          plume('M-8 9Q-11 -24 -8 -35L-6 '+(-d)+'Q0 '+(-d-11)+' 8 '+(-d+2)+'Q13 -21 8 4',W,1.9);
          P('M-4 -28L2 -29M-3 '+(6-d)+'q5 7 9 2',null,M,1)
        }))
      });
    });
    // Le trait est construit par la trajectoire de la pointe, jamais sous les doigts.
    const penPoint=s=>{
      const dx=62*clamp(s/1.49);
      return [318+dx,756-dx*.42-7*sin(s*24)-3*sin(s*52)+9*breathe]
    };
    const contour=[];
    for(let i=0;i<=Math.floor(Math.min(t,1.49)*100);i++)contour.push(...penPoint(i/100));
    if(contour.length>2)L(contour,K,1.8);
    const [sx,sy]=penPoint(Math.min(t,1.49));
    const hx=sx-30*pause-62*e(4.44,5.88),hy=sy-90*pause;
    // Large manche, segments de l'avant-bras et poignet, poches d'ombre au pli.
    const elbow=[73+9*pause,822-16*pause];
    G(...elbow,0,1,()=>{
      const hem='M12 -282Q-17 -274 -18 -193L-23 -149L-41 -82Q-33 -52 -51 -22Q-69 5 -34 48L42 61L104 -99L76 -135L70 -217';
      plume(hem,W,3);
      P('M-20 -191L15 -139L10 -160L33 -121L30 -176M-44 -37L-17 -69L40 -88L-2 -91Q45 -136 53 -134L38 -149',null,K,1.75);
      shade('M-16 -169L38 -102L-12 -122L-32 -81Z M-44 -14Q-39 -44 30 -69L-2 -35Z',M,3.6,.31,1.12)
    });
    G(bodyX,bodyY,0,1,()=>{
      G(151,565,-.053+.043*breathe+.18*q.drag,1,()=>{
        P('M-25 43Q-29 -17 1 -11Q28 -10 25 43',null,I,10);
        P('M-25 39C-25 131 15 112 13 83M25 42C29 118 -6 109 -3 83',null,I,4);
        E(13,80,5,9,I);E(-4,80,5,9,I)
      });
    });
    const sx0=elbow[0],sy0=elbow[1];
    const handX=hx-107,handY=hy+4;
    G(sx0,sy0,Math.atan2(handY-sy0,handX-sx0),1,()=>{
      const len=Math.hypot(handY-sy0,handX-sx0);
      const sleeve='M-15 -47Q25 -69 51 -48L'+(len-28)+' -44L'+len+' 30Q46 99 -25 44Q-58 18 -33 -7';
      plume(sleeve,W,2.7);loose(sleeve);
      shade('M-29 12L45 47L'+(len-2)+' 14L'+len+' 30Q40 96 -20 43Z',M,3,-.17);
      P('M-16 -47Q15 -15 12 0Q24 -35 57 -41 M15 -5Q54 4 83 -25',null,K,1.5);
      G(len,0,0,1,()=>{
        plume('M-40 -41L-7 -50Q9 -37 11 31L-30 47Z',W,2.5);
        C(-14,22,4,W,I,1.6);C(-26,27,4,W,I,1.5);L([-28,9,-18,6],I,1.2)
      });
    });
    G(hx,hy,-.026*sin(t*24)*(1-pause)+.045*pause,1,()=>{
      const hand='M-122 -28Q-89 -41 -84 -61Q-67 -86 -44 -78L-26 -63Q-14 -56 -17 -33Q-9 -18 -27 -14Q-27 -3 -48 -4L-88 12L-110 24Q-124 0 -122 -28Z';
      plume(hand,W,2.35);
      shade('M-109 5L-72 -16Q-48 -36 -30 -21L-30 -9L-106 21Z',M,3.6,.12);
      plume('M-81 -31L-52 -47Q-43 -51 -35 -42L-20 -29Q-12 -17 -24 -16L-45 -30L-65 -12',W,2);
      plume('M-87 -11L-58 -30Q-41 -33 -30 -19Q-20 -10 -32 -8L-48 -15L-67 -1',W,2.1);
      plume('M-80 -2Q-53 -22 -39 -10Q-28 -1 -43 1L-56 -2L-72 7',W,1.8);
      G(0,0,-.55-.095*pause,1,()=>{
        plume('M-6 -146Q0 -155 6 -146L5 -25L0 0L-5 -25Z',I,1.8);
        L([-5,-131,5,-131],Y,3);L([-4,-111,6,-111],W,1.4);
        L([5,-132,10,-127,10,-100],I,3);L([-2,-96,-2,-27],H,1.15)
      });
      plume('M-96 -49L-66 -80Q-57 -89 -42 -78L-19 -58Q-13 -50 -17 -43Q-22 -35 -32 -46L-50 -54L-69 -40',W,2.6);
      plume('M-82 -28L-56 -48Q-45 -53 -34 -44L-21 -29Q-17 -16 -29 -16L-49 -26L-67 -15',W,2.1);
      P('M-62 -72L-52 -71M-29 -55Q-29 -43 -21 -46M-58 -39L-53 -41M-50 -18Q-52 -11 -46 -6',null,M,1.25)
    });
  });
}
