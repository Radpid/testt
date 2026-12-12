export default {
  title:"غير جوج يام",
  direction:"On entre dans le champ date d’un logiciel. Le curseur fait sauter un seul chiffre, puis dix-sept années d’ancienneté se replient sur un intervalle de deux jours.",
  cast:[
    {name:"L’assistante en documentation médicale",look:"woman",hair:"ponytail",hairTone:"brown",glasses:true,outfit:"jacket"},
    {name:"Le juge du travail",look:"man",hair:"short",hairTone:"grey",beard:"moustache",outfit:"robe"}
  ],
  beats:[
    ["جوج يام","$hook","Dans la fenêtre de saisie le 4 clignote et cède sa place au 2. Réaction de l’assistante derrière l’écran.","flash"],
    ["سبعتاش عام","هاد السيدة خدامة فالعيادة من سبعتاش عام. هي اللي كتهلّا فالملفات الطبية، ودايرة تكوين فهاد المجال.","Un ruban de dix-sept repères s’étire le long du bureau où elle classe les dossiers.","slide"],
    ["Rezept","فالملف ديال واحد المريضة فالكمبيوتر كانت كاينة وصفة، والتاريخ ديالها ربعتاش دجنبر. شنو دارت؟","La caméra passe du clavier à la date d’origine et s’y arrête.","iris"],
    ["12.12.","رجّعات التاريخ لطناش دجنبر. منين كتشوف الملف فالشاشة، داك الربعتاش ما بقى كيبان ليك.","Le pointeur sélectionne le jour. Un nouveau chiffre occupe sa place puis le curseur s’éloigne.","cut"],
    ["ملي سولوها","ملي سولوها فاللول، ما عترفاتش باللي بدّلات التاريخ. وواش الوصفة تصيفطات بالبوسطة ولا لا، بقاو مختلفين فيها.","Elle se tourne, une enveloppe en suspens reste accompagnée d’un point d’interrogation.","wipe"],
    ["الثقة","المحكمة خدات بعين الاعتبار التزوير، والتكوين اللي عندها فهاد المجال، والثقة اللي ضاعت بينها وبين المشغّل.","La ligne d’ancienneté se replie. Le juge regarde l’intervalle entre les dates.","shutter"],
    ["31.12.2022","المحكمة أيّدات الطرد الاستثنائي ديالها، اللي بدا كيتطبّق من واحد وثلاثين دجنبر ألفين وتنين وعشرين.","La date du départ reste en haut, la chaise vide pivote sous le bureau.","page"],
    ["بلا إنذار","وفهاد الحالة بالضبط ما كانش ضروري يكونو عطاوها شي إنذار من قبل على هاد الغلطة.","Le juge explique la décision. Le cadre se resserre sur son geste.","iris"],
    ["خلّي الأثر","إلا غلطتي وصلّحتي وخليتي التاريخ اللول باين، فرق كبير بين هادي وبين ترجع التاريخ للور وتخفي اللول.","Démonstration graphique. Une correction s’ajoute en dessous, la valeur précédente reste lisible.","slide"]
  ],
  draw(s,p,A) {
    const {scene,actor,desk,prop,word,path,line,rect,circle,seq,group,cam,e,pulse,I,Y,W,G,P}=A;
    const change=e(.31,.6);
    const cursor=(x,y,k)=>group(x,y,k,-9,path('M0 0L13 106L38 85L61 128L82 116L60 74L91 66Z',W,6));
    const display=(x,y,k,mode)=>group(x,y,k,0,
      rect(-360,-225,720,450,I,6,22)+rect(-334,-199,668,387,P,0,13)+
      rect(-334,-199,668,78,G,0,12)+seq(3,i=>circle(-293+i*43,-159,11,i===2?Y:W,2))+
      rect(-275,-68,550,194,W,4,10)+
      (mode?rect(-120,-46,91,154,Y,0,2):'')+
      word(mode&&change>.49?'12.12.':'14.12.',-5,74,136)+
      (mode?cursor(156-220*e(.01,.35)+141*e(.58,.86),143-69*e(.08,.38)+43*e(.6,.9),.82-.15*pulse(.32,.54)):''));
    const years=(f,fold)=>group(540,1238,1,0,
      line('M-392 0H392',7,I,f)+seq(17,i=>group((i-8)*(49-36*fold),0,1,0,
        rect(-10,-51,20,102,i===0||i===16?Y:W,4,7),e(i*.038,.18+i*.038))));
    switch(s){
      case 0:return scene('office')+actor(0,529,674,2.4,-1,p<.47?'think':'shock',{look2:[0,1]})+desk(1260)+display(538,1154,1.08,true);
      case 1:return scene('office',2)+actor(0,368+144*e(),729,2.14,1,'hold')+desk(1088)+years(e(0,.74),0);
      case 2:return cam(553,812,1+.12*e(),scene('office')+desk(1070)+display(540,854,1,false)+
        group(533,1253,1,0,rect(-346,-81,692,162,P,5,14)+seq(40,i=>rect(-315+i%10*64,-62+Math.floor(i/10)*33,54,23,W,2,4))));
      case 3:return scene('office')+display(539,902,1.18,true);
      case 4:return scene('clinic')+actor(0,346,768,2.72,1,'speak',{expr:'worried'})+desk(1266)+
        group(789,870-43*pulse(),1.14,7,prop('envelope',0,0,1.33)+circle(75,-93,54,Y)+word('؟',75,-66,72));
      case 5:return scene('court')+actor(1,556,720,2.2,-1,'read')+desk(1116)+years(1,e(.13,.75));
      case 6:return scene('office',2)+prop('chair',565+109*e(),993,1.84,8*e())+desk(1175)+prop('laptop',314,1131,1.28)+rect(174,1027,279,154,G,2)+prop('lock',314,1104,.5)+
        prop('folder',813,1253,1.2,-9);
      case 7:return cam(463,836,1+.16*e(),scene('court',1)+actor(1,541,779,2.95,1,'explain')+desk(1330));
      case 8:return scene('studio')+group(540,892,1,-2,rect(-348,-403,696,806,W,5,16)+
        seq(3,i=>rect(-273,-319+i*42,467-i*85,14,G,0))+word('14.12.',0,-57,101)+
        line('M-212 -83L213 -100',6,I,e(.06,.45))+group(0,0,1,0,
          rect(-224,68,448,141,Y,0)+word('12.12.',0,176,105),e(.29,.7)))+
        prop('pen',297+512*e(.06,.45),793-18*e(.06,.45)+306*e(.47,.91),1.16,15);
    }
  }
}
