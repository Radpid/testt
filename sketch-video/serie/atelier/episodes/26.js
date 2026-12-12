export default {
  title: "الحجاب والخلصة",
  direction: "On suit un pli du foulard jusque dans les plis de trois demandes de salaire, puis dans le contrat que la cour déplie.",
  cast: [
    {name:"L’infirmière",look:"woman",hair:"bald",outfit:"scrubs"},
    {name:"L’établissement",look:"woman",hair:"shortcurly",hairTone:"grey",outfit:"jacket",glasses:true},
    {name:"La cour",look:"man",hair:"short",hairTone:"brown",outfit:"robe",beard:"moustache"}
  ],
  beats: [
    ["2015","$hook","Gros plan sur l’infirmière, le bord du foulard passe devant trois feuillets de paie.","wipe"],
    ["الرجوع للخدمة","هاد الممرضة كانت خدات كونجي باش تقابل وليدها، ومن بعد مرضات. ملي بغات ترجع، كان عندها طلب.","Recul du miroir du vestiaire, son badge glisse sur le banc à côté de la blouse.","iris"],
    ["الحجاب","بغات تخدم بالحجاب ديالها. السبيطار اللي كانت خدامة فيه، وهو سبيطار بروتستانتي، ما قبلش.","Face à face dans le couloir, le geste de refus interrompt la reprise.","slide"],
    ["الخلصة","هي طلبات يخلّصوها على داك الوقت اللي ما خدماتش فيه. شحال جا المجموع ديال هادشي كامل؟","Trois feuillets tombent successivement sur le bureau, en éventail autour de la même ligne.","page"],
    ["Brutto","كثر من خمستاش ألف أورو، قبل ما يتقطعو منها الضريبة والاقتطاعات الأخرى. وفالمحكمة اللولة، ربحات.","Le total brut se découvre, puis un premier paraphe vient se poser en bas de page.","cut"],
    ["الاستئناف","فاش وصل الملف للاستئناف، القضاة بغاو يعرفو بالضبط آش كيربط هاد السبيطار بالكنيسة البروتستانتية.","Le total se replie. Le contrat s’ouvre sur le pupitre de la cour.","page"],
    ["Hamm","المحكمة الفيدرالية رجعات الملف لهام. وتما تبيّن للقضاة باللي السبيطار فعلا تابع لهاد الكنيسة.","Sur un plan de ville en papier, un fil relie l’hôpital au clocher.","slide"],
    ["الكونطرا","القضاة فهمو من الكونطرا ديالها باللي فهاد السبيطار بالذات، كان خاصّها تلتازم بالحياد فخدمتها.","La ligne du contrat s’éclaire sous les yeux du juge, un crayon s’arrête au bord du texte.","cut"],
    ["طلب الخلصة","فألفين وخمستاش، محكمة هام رفضات طلب الخلصة. ماشي منع عام للحجاب فألمانيا، وما نقدروش نعمّمو هاد الحكم على اليوم.","Retour à l’infirmière. Les demandes se rangent dans la chemise datée de 2015.","wipe"]
  ],
  foulard({group,path,line,circle,Y},x,y,k) {
    return group(x,y,k,0,path("M-69 1 Q-70 -80 -4 -80 Q68 -80 69 -2 Q69 62 81 92 Q44 121 -12 130 L-91 106 Q-72 76 -69 1 Z M-49 -21 C-52 15 -42 50 0 63 C38 53 53 16 48 -22 Q16 -28 -6 -49 Q-18 -35 -49 -21Z","#deddd5",2.5)+
        line("M-63 -16 Q-7 -26 13 -67 M-51 26 Q-35 75 54 88 M63 42 Q49 66 13 70 M49 91 Q8 101 -57 77",1.9)+
        path("M-76 86 Q-20 133 81 92 L79 100 Q-4 153 -82 94Z",Y,1.4)+circle(-43,72,4,Y,1.7));
  },
  portrait(i,A) {
    return i===0 ? A.actor(i,150,146,1.52,1,"idle",{view:"front"})+this.foulard(A,150,146,1.52) : null;
  },
  draw(s,p,A) {
    const {actor,scene,desk,prop,rect,path,line,group,circle,word,seq,cam,e,Y,I,G,H,W,P}=A;
    // Une ouverture orientée dans le sens inverse du contour laisse apparaître le visage.
    const nurse=(x,y,k,act,expr)=>actor(0,x,y,k,1,act,{view:"front",expr,headTilt:0,torsoLean:0})+
      this.foulard(A,x,y,k);
    const slip=(x,y,k,r)=>group(x,y,k,r,rect(-153,-189,306,378,W,5,4)+rect(-130,-161,46,46,Y)+
      line("M-55 -142 H111 M-121 -73 H108 M-121 -35 H65 M-121 2 H119 M-121 44 H10",6,G)+word("€",70,138,76,I,90));
    const papers=(x,y,k,q)=>seq(3,i=>group(x,y,k,0,slip((i-1)*154,Math.abs(i-1)*38-209*(1-q(i)),1,(i-1)*11),q(i)));
    const contract=(x,y,k)=>group(x,y,k,0,rect(-228,-281,456,562,W,6,6)+word("Vertrag",0,-180,55,I,348)+
      line("M-170 -105 H162 M-170 -54 H110 M-170 0 H170 M-170 54 H80 M-170 109 H151",7,G)+
      line("M-169 19 H156",15,Y,e(.22,.74))+line("M19 226 Q110 123 67 210 Q61 230 130 199 L100 221 L172 211",5));
    const total=(x,y,k)=>group(x,y,k,0,rect(-253,-70,506,140,Y,6,13)+word("> 15.000 €",0,26,74,I,460));
    switch(s) {
      case 0: return scene("locker")+papers(766,903,.73,i=>e(i*.16,.28+i*.16))+nurse(306,714,3.04,"speak","focused");
      case 1: return cam(520,831,1.19-.19*e(),scene("locker",2)+nurse(601,686,2.52,"listen","calm")+desk(1185)+prop("badge",208+110*e(),1252,1.05,-14));
      case 2: return scene("corridor")+nurse(267,716,2.05,"listen","worried")+actor(1,791,720,2.02,-1,"stop");
      case 3: return scene("office")+desk(425)+papers(538,853,1.29,i=>e(.22*i,.31+.22*i));
      case 4: return scene("office")+desk(438)+papers(540,844,1.24,()=>1)+total(540,840,1.3)+prop("check",541,1139,1.28*e(.51,.81),-7);
      case 5: return scene("court")+actor(2,764,700,2.38,-1,"think")+desk(1150)+contract(333,933,1.08)+
        group(333,1040-120*e(.08,.75),1,-7*e(),total(0,0,1),1-e(.35,.68));
      case 6: return scene("street")+group(540,997,1,0,
        rect(-434,-260,300,428,P,6)+rect(-339,-200,110,39,Y)+rect(-302,-235,36,110,Y)+
        seq(3,i=>rect(-400+i*85,-50,56,70,H))+rect(-340,69,105,98,G)+
        path("M198 174 V-162 L307 -329 L420 -162 V174Z",W,6)+line("M307 -399 V-299 M273 -366 H341",10)+
        path("M260 174 V72 Q307 -4 354 72 V174Z",H)+circle(307,-112,46,P,6)+
        line("M-133 -39 Q46 -217 198 -39",11,I,e(.12,.79))+circle(-133,-39,14,Y)+circle(198,-39,14,Y));
      case 7: return scene("court",1)+actor(2,783,729,2.35,-1,"read",{item:null,look2:[1,.8]})+desk(1130)+contract(328,899,1.08)+prop("pen",458+144*e(.2,.8),1042,.87,140);
      case 8: return scene("office")+nurse(289,740,2.47,"listen","worried")+desk(1150)+papers(745,953+245*e(),.69,()=>1)+
        path("M479 1074 H986 L949 1386 H521Z",Y,7)+word("2015",733,1268,85,I,324);
    }
  }
};
