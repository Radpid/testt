export default {
  title:"رخصة مزوّرة",
  direction:"Un badge tenu par sa pince pivote sur le même axe du cabinet au bloc. Au revers, le faux titre. Trois lumières s’éteignent sobrement, puis deux audiences distinctes conduisent à la peine retenue.",
  cast:[
    {name:"La biologiste",look:"woman",hair:"bun",hairTone:"brown",outfit:"jacket"},
    {name:"Le juge",look:"oldman",hair:"short",glasses:true,outfit:"robe"},
    {name:"La juge fédérale",look:"woman",hair:"shortcurly",glasses:true,outfit:"robe"}
  ],
  beats:[
    ["خمستاش عام","$hook","Le badge oscille devant la blouse. Il pivote pour révéler un document marqué faux.","shutter"],
    ["2015","نرجعو لألفين وخمستاش. هاد السيدة مختصّة فالبيولوجيا، دفعات رخصة مزوّرة باش تخدم طبيبة، وكذبات حتى فالسيرة الذاتية ديالها.","Le dossier de recrutement s’ouvre sur les deux pièces, une après l’autre.","page"],
    ["الطب الباطني","قبلوها تخدم عندهم على أساس أنها طبيبة كتدير التخصّص فالطب الباطني. ولكن ما بقاتش تما.","Le même badge sur la blouse dans le couloir de médecine interne.","slide"],
    ["التخدير","من تما دازت للتخدير، ودخلات للبلوك وشاركات فعدد كبير ديال العمليات. والعواقب كانت خطيرة.","Raccord sur le badge au bloc. Une lampe opératoire passe devant le cadre.","cut"],
    ["تلاتة ديال المرضى","بسباب داكشي اللي دارت، تلاتة ديال المرضى فقدو حياتهم. الملف وصل للمحكمة، وخرج الحكم اللول.","Plan fixe dépouillé. Trois flammes s’éteignent l’une après l’autre.","iris"],
    ["الحكم اللول","فاللول تحكم عليها بالمؤبّد. من بعد تنقض واحد الجزء من داك الحكم، ومنّو حتى العقوبة ديال المؤبّد.","Le premier feuillet du jugement se replie sur la ligne de la peine.","page"],
    ["المحاكمة الثانية","تعاودات المحاكمة، وهاد المرّة تحكم عليها فالمجموع بخمستاش عام ديال الحبس. ومن بين الحوايج اللي تحكم عليها فيها العنف اللي تسبّب فالوفاة.","Le compteur de la nouvelle peine atteint quinze, sous le regard du juge.","shutter"],
    ["2026","فواحد الحالة من هاد الحالات، الطرف المدني بغا المحكمة تعتبرها قتل عمد، وطعن فالحكم.","La seconde audience se distingue par le changement de point de vue. La juge lit le recours.","wipe"],
    ["BGH","فألفين وستة وعشرين المحكمة الفيدرالية رفضات هاد الطعن. وبقات العقوبة ديال خمستاش عام ديال الحبس.","Retour au badge retourné. Le nombre d’années de la peine reste en face du faux document.","iris"]
  ],
  draw(s,p,A) {
    const {scene,actor,desk,prop,word,path,line,rect,circle,seq,group,e,pulse,I,Y,W,G,P}=A;
    const pass=(x,y,k,r,back=false)=>group(x,y,k,r,
      rect(-132,-175,264,350,P,6,16)+rect(-111,-146,222,295,W,4)+rect(-36,-209,72,61,G,5)+circle(0,-184,10,W)+
      (back?word('Approbation',0,-84,29,I,201)+seq(6,i=>rect(-84,-52+i*29,166-i%3*13,7,G,0))+
        group(0,20,1,-17,rect(-104,-33,208,66,Y,5)+word('FALSCH',0,17,45)):
        circle(0,-62,43,G)+path('M-65 33Q-51 -15 0 -11Q51 -15 65 33Z',G,5)+
        rect(-85,60,170,11,I,0)+rect(-85,87,135,10,G,0)+rect(-85,112,171,15,Y,0)));
    const candle=(x,start)=>{const f=e(start,start+.15);
      return group(x,999,1,0,
        rect(-66,-83,132,265,P,6)+line('M0 -83L-9 -122',7)+
        group(-8,-119,1-f,-5+8*Math.sin(10*p),path('M0 0Q-71 -18 3 -142Q73 -28 0 0Z',Y,6),1-f)+
        group(0,-146-94*f,1,0,line('M-8 0C52 -66 -77 -88 0 -141',5,G),pulse(start,start+.36)));
    };
    const number=(x,y,k,n)=>group(x,y,k,0,rect(-168,-122,336,244,I,5,21)+
      seq(2,i=>group(-76+152*i,0,1,0,rect(-68,-94,136,188,Y,0,8)+word(String(n).padStart(2,'0')[i],0,58,150)+line('M-66 0H66',2,G))));
    switch(s){
      case 0:{
        const a=Math.cos(Math.PI*e(.13,.74));
        return scene('theatre')+actor(0,523,736,2.52,1,'idle',{outfit:'scrubs'})+
          group(540,1152,1,-8+17*e(),'<g transform="scale('+Math.max(.02,Math.abs(a))+' 1)">'+pass(0,0,1.31,0,a<0)+'</g>');
      }
      case 1:return scene('office')+actor(0,518,723,2.25,1,'hold')+desk(1081)+
        group(343,1311-115*e(0,.39),1,-7,prop('sheet',0,0,1.53)+rect(-77,-51,154,88,Y,4)+word('CV',0,15,62))+
        pass(693,1575-376*e(.16,.71),1.03,9,true);
      case 2:return scene('corridor')+actor(0,514,746,2.65,1,'idle',{outfit:'coat'})+pass(558,1104,.48,-6+7*pulse());
      case 3:return scene('theatre')+actor(0,514,746,2.65,1,'idle',{outfit:'scrubs'})+pass(558,1104,.48,5-9*pulse())+
        group(-141+1039*e(),464,.73,0,line('M0 0L175 -339',32,G)+circle(0,0,133,W,6)+circle(0,0,104,G,4)+
          seq(5,i=>group(0,0,1,i*72,circle(0,-56,31,P,3))));
      case 4:return scene('night')+desk(1144)+seq(3,i=>candle(288+252*i,.05+i*.27));
      case 5:return scene('court')+actor(1,580,687,2.17,-1,'read')+desk(1108)+
        group(532,1237,1,-4,rect(-327,-122,654,244,W,5)+word('lebenslang',0,30,83)+
          path('M-327 -122H327V'+(-122+244*e(.43,.88))+'H-327Z',P,4));
      case 6:return scene('court',1)+actor(1,349,747,2.35,1,'explain')+desk(1213)+number(771,1036,1.02,Math.round(15*e(.05,.73)));
      case 7:return scene('court',2)+actor(2,532,762,2.81,-1,'read')+desk(1320)+prop('folder',299,1346,1.15,-7);
      case 8:return scene('office',1)+pass(329,873,1.36,-7,true)+number(768,963-50*e(),.94,15)+word('Jahre',768,1185-50*e(),68);
    }
  }
}
