export default {
  title:"نص ساعة",
  direction:"Un chronomètre d’exercice tourne devant la porte de l’endoscopie. Son aiguille se transforme en trajectoire du courrier, de l’alerte interne à la chambre des médecins. Chaque enveloppe garde sa place dans la chronologie.",
  cast:[
    {name:"La gastro-entérologue",look:"woman",hair:"bun",hairTone:"brown",glasses:true,outfit:"coat"},
    {name:"Une personne qui arrive à l’exercice",look:"man",hair:"short",beard:"stubble",outfit:"scrubs"},
    {name:"Une assistante",look:"woman",hair:"shortcurly",hairTone:"blond",outfit:"scrubs"}
  ],
  beats:[
    ["غير تمرين","$hook","Dans la salle, l’aiguille fait un demi-tour devant la médecin. La mention de l’exercice reste au centre du cadran.","iris"],
    ["Probealarm","فبرلين عيّطو باش يشوفو فوقاش غايوصل شي حد للإنعاش. نص ساعة، وراه غير تجربة.","Le battant s’ouvre quand le chronomètre atteint trente minutes. Une personne entre enfin dans le champ.","cut"],
    ["ربعة غايمشيو","وفالسّيرفيس ديال الجهاز الهضمي، تعلن باللي ربعة ديال المساعدات اللي مكوّنات فهاد الخدمة غادي يمشيو.","Les quatre badges oscillent au vestiaire. Une assistante gagne le bord du cadre.","slide"],
    ["شكون يراقب؟","الطبيبة المسؤولة هضرات على المرضى اللي كيعطيوهم دوا باش ينعسو شوية فالمنظار. شكون غايراقبهم؟","La médecin regarde le moniteur près de la table d’endoscopie. Un panoramique révèle le fauteuil vide.","wipe"],
    ["من اللّول","شدّ معايا الترتيب. اللّول كتبات للجهة اللي مشغّلاها على هاد المشكل، باش يتحلّ بيناتهم فالخدمة.","La trajectoire de l’aiguille devient un trait. Une première enveloppe le suit vers la direction.","page"],
    ["أول طرد","جاها أوّل قرار ديال الطرد. وردّ البال، فوقتها مازال ما تاصلاتش بالهيئة ديال الأطبّاء.","La réponse repart dans le sens inverse. La médecin découvre le premier avis de licenciement.","cut"],
    ["Ärztekammer","عاد من بعد مشات حتى للهيئة ديال الأطبّاء. وداكشي ديال الطرد وصل لمحكمة الشغل.","Un troisième pli complète le trajet vers la chambre des médecins, après le premier licenciement.","slide"],
    ["تبقى فبلاصتها","محكمة الاستئناف لغات قرارات الطرد اللي طعنات فيهم، وحكمات باش تبقى الطبيبة هي المسؤولة على السّيرفيس ديال الجهاز الهضمي.","Le courrier de licenciement s’écarte. La médecin retrouve la porte de son service.","wipe"],
    ["علاش؟","فهاد الملف، من بعد ما حاولات تحلّ المشكل من الدّاخل، الخطوات اللي دارت ما كانوش سبب كافي باش يطرْدوها.","Retour sur la trajectoire entière. La première enveloppe se détache du lot au-dessus du pupitre.","page"],
    ["حدود الحكم","المحكمة حكمات فالطرد. ماشي معناها أكّدات كاع داكشي الطبّي اللي تگال. وما تأكّدناش واش الحكم ولى نهائي.","Raccord sur le chronomètre arrêté devant la médecin. On retrouve le mot exercice sur le cadran.","iris"]
  ],
  draw(s,p,A){
    const {scene,actor,desk,prop,cam,word,group,rect,path,line,circle,seq,I,P,Y,W,G,H,e,pulse}=A;
    const watch=(x,y,k,v)=>group(x,y,k,0,
      rect(-29,-253,58,77,H,6)+rect(-47,-275,94,39,Y,6)+
      group(154,-166,1,44,rect(-39,-31,78,66,P,6))+
      circle(0,0,226,H,8)+circle(0,0,206,W,6)+
      seq(60,i=>group(0,0,1,6*i,line("M0 -189v"+(i%5?11:25),i%5?3:7)))+
      group(0,0,1,180*v,line("M0 25V-167",11,I)+path("M0 -184L-16 -138H16Z",I))+
      circle(0,0,16,Y,6)+rect(-143,27,286,106,Y,4,22)+
      rect(-86,-121,172,78,W,3,14)+word("تمرين",0,-68,51,I,157)+word(Math.floor(v*30)+" min",0,108,66,I,251));
    const mail=(x,y,i,k)=>group(x,y,k,0,prop("envelope",0,0,1.27)+
      circle(-134,-86,43,Y,5)+word(String(i+1),-134,-67,50));
    const route=(end)=>seq(end+1,i=>{
      const a=i===end?e(.06,.68):1;
      const y=608+308*i,sign=i%2?-1:1;
      return group(540,y,1,0,
        line("M"+(-sign*300)+" 0h"+(sign*600),6,I,a)+
        mail(-sign*270+sign*523*a,0,i,.86)+
        group(-sign*155,0,.91,0,rect(-215,-57,430,114,W,5)+
          word(["Arbeitgeber","Kündigung","Ärztekammer"][i],0,18,53,I,375),i===end?e(.48,.75):1));
    });
    switch(s){
      case 0:return scene("theatre")+actor(0,439,693,2.4,1,"shock",{look2:[1,1]})+
        desk(1174)+watch(648,1103,1.28,e(0,.71));
      case 1:return scene("theatre",1)+rect(530,432,430,957,H,8)+
        actor(1,1199-463*e(.52,.9),716,1.77,-1,"walk")+
        rect(530,432,430-387*e(.49,.71),957,P,6)+watch(339,981,1.04,e(.02,.49));
      case 2:return scene("locker")+actor(2,437+780*e(.27,1),692,2.07,1,"walk")+
        desk(1068)+seq(4,i=>prop("badge",226+206*i,1228,.89,11*Math.sin(7*p+.91*i)));
      case 3:return scene("theatre",2)+cam(734,926,1.15-.15*p,prop("monitor",799,664,1.34)+
        prop("chair",799,1120,1.15)+actor(0,331,725,2.08,1,"think")+prop("bed",316,1317,.87));
      case 4:return scene("office")+actor(0,332,909,2,1,"write")+desk(1274)+route(0);
      case 5:return scene("office",1)+actor(0,752,697,2.01,-1,"shock")+desk(1152)+
        mail(839-489*e(.03,.46),1107,1,1.33)+group(583,1308,1,-4,rect(-269,-62,538,124,W,6)+word("Kündigung",0,26,74),e(.32,.68));
      case 6:return scene("office",2)+rect(85,437,910,966,P,5,21)+route(2);
      case 7:return scene("corridor")+actor(0,520,689,2.29,1,"nod")+
        group(542+1032*e(.08,.7),1002,1.32,-7,mail(0,0,1,1)+rect(-179,-43,358,86,W,6)+word("Kündigung",0,14,54))+
        group(532,1306,1,0,rect(-337,-65,674,130,W,6)+word("Gastroenterologie",0,25,66,I,603));
      case 8:return scene("court")+rect(83,442,914,963,P,6,26)+route(2)+
        line("M168 692Q388 726 561 684",12,Y,e(.05,.41))+
        line("M837 724Q910 884 811 1040",9,I,e(.38,.85))+group(815,1038,e(.75,.91),0,path("M-12 21L-9 -43L46 -12Z",I));
      case 9:return scene("theatre")+cam(542,871,1.08-.08*p,
        actor(0,395,714,2.39,1,"think")+desk(1230)+watch(708,1094,.98,1));
    }
  }
}
