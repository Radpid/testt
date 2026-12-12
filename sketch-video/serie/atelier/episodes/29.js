export default {
  title:"تزوّج وطردوه",
  direction:"Une alliance laisse un cercle sur la lettre de rupture. La trace s’étire sur une frise de dix ans puis encadre le badge du médecin.",
  cast:[
    {name:"Le chef de service",look:"man",hair:"crown",hairTone:"brown",glasses:true,beard:"moustache",outfit:"coat"},
    {name:"L’établissement",look:"man",hair:"short",hairTone:"grey",beard:"none",outfit:"suit"},
    {name:"La cour du travail",look:"woman",hair:"bun",glasses:true,hairTone:"brown",outfit:"robe"}
  ],
  beats:[
    ["عشر سنين","$hook","L’alliance roule sur la lettre. Le médecin s’immobilise en lisant l’avis de rupture.","cut"],
    ["رئيس المصلحة","هاد الطبيب كاثوليكي، رئيس مصلحة فسبيطار كاثوليكي حتى هو. باش نفهمو آش وقع ليه، خاصّنا نرجعو للزواج اللول.","Le cercle de l’alliance se fond dans l’horloge du couloir. Le médecin avance vers son service.","iris"],
    ["الطلاق","الطبيب طلّق. ولكن كاين واحد التفصيل، الكنيسة من جهتها ما لغاتش الزواج اللول ديالو.","À plat sur le bureau, l’acte civil s’écarte et découvre la silhouette d’un clocher.","page"],
    ["2008","فغشت ديال ألفين وتمانية، الطبيب عاود تزوّج. دار عقد الزواج الثاني فالبلدية، يعني زواج مدني.","Une alliance tourne lentement au-dessus d’un acte civil pendant que la signature se dessine.","wipe"],
    ["März 2009","فمارس ديال العام اللي من بعد، السبيطار اللي خدام فيه صيفط ليه قرار الطرد بسبب هاد الزواج الثاني.","La lettre passe du bureau de l’établissement au médecin. L’anneau laisse son empreinte sur le pli.","slide"],
    ["أوروبا","الطبيب ما قبلش بالطرد. القضية وصلات حتى للعدالة الأوروبية، ومن بعد رجعات عند القضاة فألمانيا.","L’anneau suit un aller-retour sur une frise qui s’ouvre entre 2009 et 2019.","iris"],
    ["خدمة الطبيب","باش يكون هاد الشرط الديني مبرّر، آش من علاقة عندو بالخدمة اللي كيديرها هاد الطبيب كرئيس مصلحة؟","Sur la table de la cour, une loupe isole le badge médical. La juge examine le dossier.","cut"],
    ["2019","فألفين وتسعتاش، المحكمة الفيدرالية ديال الشغل رفضات الطعن ديال السبيطار. الطرد ديال هاد الطبيب ما كانش مبرّر.","Le pli de rupture s’efface derrière la décision. Le chef de service lève les yeux.","page"],
    ["فين كاين الربط؟","فهاد الملف، المهام الطبية ديالو ما كتستاهلش يفرضو عليه هاد الشرط الديني. كل خدمة وشنو مطلوب فيها.","L’alliance encadre le badge. Le portrait du médecin revient au premier plan.","iris"]
  ],
  draw(s,p,A) {
    const {scene,actor,desk,prop,rect,path,line,circle,word,seq,group,cam,e,pulse,I,W,P,H,Y,G}=A;
    const ring=(x,y,k,r)=>group(x,y,k,r,
      path("M0 -106 A106 106 0 1 1 0 106 A106 106 0 1 1 0 -106 Z M0 -80 A80 80 0 1 0 0 80 A80 80 0 1 0 0 -80 Z",Y,5)+
      line("M-91 -15 Q-87 -66 -33 -86 M19 91 Q68 78 85 34",6,W));
    const letter=(x,y,k,a)=>group(x,y,k,a,rect(-195,-258,390,516,W,6,6)+rect(-151,-217,52,47,H)+
      word("Kündigung",0,-64,58,I,333)+line("M-151 1 H148 M-151 47 H98 M-151 93 H128",6,G)+
      line("M24 197 Q95 86 69 189 L116 169 L102 193 L148 171",4));
    const leaf=(x,y,k)=>group(x,y,k,0,rect(-280,-340,560,680,W,7)+word("Standesamt",0,-215,64,I,460)+
      line("M-211 -128 H217 M-211 -59 H191 M-211 10 H218 M-211 79 H98",7,G)+
      line("M-216 241 C-86 49 -198 273 -113 197 Q-69 161 -94 222 L-23 199 L-71 240 L17 232",6,I,e(.37,.84)));
    const q=e(.07,.87);
    switch(s) {
      case 0: return scene("office")+actor(0,320,714,2.78,1,"shock")+desk(1275)+letter(747,980,1.08,-7)+ring(115+518*q,1223,1.31,213*q);
      case 1: return scene("corridor")+prop("clock",779,633,1.26)+group(0,0,1,0,ring(779,633,1.25,92*p),1-q)+actor(0,231+286*q,683,1.97,1,"walk");
      case 2: return scene("street")+group(707,900,1,0,path("M-177 347 V-133 L0 -399 L176 -133 V347Z",W,6)+
        line("M0 -455 V-319 M-41 -408 H41",10)+circle(0,-95,70,H)+path("M-86 347 V151 Q0 32 86 151 V347Z",H))+
        prop("sheet",682-395*q,923,2.45,-8*q)+ring(698,1033,.94,90*q);
      case 3: return cam(536,878,1+.12*q,scene("office")+leaf(502,901,1.12)+ring(713,895+87*q,1.49,-109+174*q));
      case 4: return scene("office",2)+actor(1,269,690,2.09,1,"reach")+actor(0,826,720,2.07,-1,"listen",{expr:"worried"})+
        desk(1174)+letter(342+370*q,1181,.86,6-12*q)+group(0,0,1,0,ring(670,1258,.66,26),q*.6);
      case 5: return scene("court")+rect(58,504,964,803,W,7,30)+
        line("M200 1002 Q545 336 877 1002",9,G,q)+line("M165 1010 H914",7)+
        group(540,730,.68,0,seq(12,i=>group(0,0,1,30*i,circle(0,-118,15,Y,3))))+
        ring(201+676*q,1000-1332*q*(1-q),.8,376*q)+word("2009",367-155*q,1170,77)+word("2019",713+152*q,1170,77);
      case 6: return scene("court")+actor(2,764,696,2.37,-1,"read")+desk(1213)+prop("badge",312,989,1.94)+
        line("M193 1148 L104 1289",22)+ring(312,990,2.02,.1+64*q);
      case 7: return scene("court",2)+actor(0,300,708,2.62,1,"listen",{expr:"calm",look2:[1,1-q]})+
        desk(1251)+letter(728,908,.99,5)+prop("sheet",723,1640-715*q,2.18,-5)+prop("check",816,1061,q,-7);
      case 8: return scene("clinic")+actor(0,287,727,2.89,1,"think")+prop("badge",745,895,1.58)+ring(744,911,1.75,181*q);
    }
  }
};
