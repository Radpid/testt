export default {
  title:"شكون نسا الكومپريسة؟",
  direction:"Vue du dessus sur deux feuilles de bloc. Une trame de gaze les sépare. Le compte rendu du scanner passe entre les deux comme une troisième pièce du dossier.",
  cast:[
    {name:"Le patient",look:"man",hair:"short",hairTone:"grey",beard:"stubble",outfit:"sweater"},
    {name:"Équipe du premier bloc",look:"woman",hair:"bun",outfit:"scrubs"},
    {name:"Équipe du second bloc",look:"man",hair:"shortcurly",glasses:true,outfit:"scrubs"},
    {name:"La juge",look:"woman",hair:"bob",hairTone:"blond",outfit:"robe"}
  ],
  beats:[
    ["جوج سبيطارات","$hook","Une grande compresse se déplie entre les deux équipes, sur fond de bloc.","wipe"],
    ["الكومپريسة","السيد دار شحال من عملية فكرشو. من بعد لقاو ليه فالمصران واحد الكومپريسة كبيرة ديال العمليات.","Raccord sur le pli du tissu. Le patient reste dans le cadre, sans aucune vue opératoire.","iris"],
    ["الدعوى اللولة","مشى للمحكمة ضد السبيطار اللول وخسر الدعوى. من بعد تابع السبيطار الثاني. كيفاش غادي يفرّقو بيناتهم؟","Devant le patient, un dossier quitte la pile et le second prend sa place.","page"],
    ["الحساب","نبداو بالبلوك اللول. ملي رجعو للوراق ديال هاديك العملية، لقاو مكتوب باللي دارو الحساب ديال الكومپريسات.","Une coche finit sa course dans la case du comptage de la première feuille.","slide"],
    ["البلوك الثاني","فالسبيطار الثاني، قالو باللي ديما كيحسبوهم. غير هو فهاد العملية بالضبط، ما كان حتى شي أثر مكتوب.","Même cadrage inversé. La seconde case reste vide sous la pointe du stylo.","cut"],
    ["السكانير","وزايد على هادشي، المحكمة رجعات لواحد التقرير. ديالاش؟ ديال واحد السكانير اللي دار السيد ما بين العمليات.","Le compte rendu du scanner s’insère entre les feuilles écartées.","shutter"],
    ["OLG Hamm","المحكمة جمعات هاد الدلائل كاملة، وأيّدات الحكم على السبيطار الثاني. شحال غادي يخلّص للمريض؟","Le document du second bloc reste seul devant la juge, qui explique la décision.","page"],
    ["التعويض","خمستاش ألف أورو على المعاناة ديالو، وزيد عليها تلات لاف وخمسمية وتلاتة وسبعين أورو وستة وتسعين سنتيم على الخسائر المادية.","Les deux montants s’impriment l’un sous l’autre dans la trame du tissu.","iris"],
    ["هاد العملية","كاين فرق بين شنو مولّفين تديرو كل مرة فالبلوك، وشنو تقدرو تبيّنو بالوراق على واحد العملية بالضبط.","Retour au-dessus des deux feuilles. Une loupe parcourt la ligne des cases.","wipe"]
  ],
  draw(s,p,A) {
    const {scene,actor,desk,prop,word,path,line,rect,circle,seq,group,e,pulse,I,Y,W,G,P}=A;
    const spread=e(.06,.68);
    const gauze=(x,y,k,f)=>group(x,y,k,-9+12*f,
      path('M-196 -125Q-165 -149 -72 -133L171 -145L202 120L-117 144L-202 114Z',P,6)+
      seq(18,i=>line('M'+(-175+i*20)+' -123l12 242',2,G))+
      seq(12,i=>line('M-180 '+(-105+i*20)+'l362 -8',2,G))+
      line('M-156 -120L-141 125',15,Y)+
      group(179-117*f,-11,1,0,path('M0 -119L23 129L-119 127L-125 -114Z',W,5)+
        seq(6,i=>line('M'+(-115+i*18)+' -111l13 235',2,G)),1-f));
    const op=(x,y,k,n,done=1,angle=0)=>group(x,y,k,angle,
      rect(-188,-278,376,556,P,6,18)+rect(-165,-238,330,490,W,4)+rect(-86,-264,172,46,G,5,11)+
      circle(-98,-148,40,Y,4)+word(String(n),-98,-131,49)+word('OP',47,-119,73)+
      seq(3,i=>rect(-132,-54+i*39,258-i*29,10,G,0))+rect(-119,83,98,98,P,5,3)+
      seq(3,i=>rect(5,94+i*29,124-i*23,8,G,0))+
      (n===1?line('M-105 126L-73 156L-24 75',14,I,done):''));
    switch(s){
      case 0:return scene('theatre')+actor(1,241,731,1.98,1,'listen')+actor(2,841,737,1.96,-1,'think')+
        desk(1174)+gauze(540,1126,1.08+.61*spread,spread);
      case 1:return scene('ward')+actor(0,346,770,2.52,1,'sad')+gauze(780,969-79*spread,.88,1);
      case 2:return scene('court')+actor(0,517,739,2.32,1,'speak',{expr:'worried'})+desk(1056)+
        op(531+815*e(.23,.73),1194,.7,1,1,8)+op(-205+717*e(.26,.78),1194,.7,2,1,-7);
      case 3:return scene('theatre',1)+actor(1,275,747,2.19,1,'write')+op(738,925,1.27,1,e(.38,.76),6);
      case 4:return scene('theatre',2)+actor(2,813,746,2.09,-1,'explain')+op(337,925,1.27,2,0,-6)+
        prop('pen',473-101*spread,986+69*spread,1,19+7*pulse());
      case 5:return scene('studio')+op(384-145*spread,880,.9,1,1,-6)+op(705+143*spread,880,.9,2,0,6)+
        group(537,1655-745*e(.13,.75),1,0,rect(-167,-259,334,518,W,6)+rect(-137,-226,274,81,Y,0)+word('CT',0,-163,68)+
          seq(7,i=>rect(-131,-92+i*42,240-i%3*34,10,G,0)));
      case 6:return scene('court',1)+actor(3,636,708,2.39,-1,'explain')+desk(1130)+op(285,1178-56*spread,.81,2,1,-9);
      case 7:return scene('studio')+gauze(541,908,2.26,1)+group(540,888,1,2.8,
        rect(-343,-166,686,332,W,5)+word('15.000 €',0,-39,98)+line('M-271 0H271',4,G)+
        group(0,0,1,0,word('+ 3.573,96 €',0,108,76),e(.23,.73)));
      case 8:return scene('office')+op(320,863,.98,1)+op(767,863,.98,2)+
        group(252+447*e(.12,.7),994-45*pulse(),1,0,line('M84 91l106 135',32)+circle(0,0,126,'none',14)+circle(0,0,114,'none',6));
    }
  }
}
