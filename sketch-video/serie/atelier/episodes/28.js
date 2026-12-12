export default {
  title:"وراء الزاج",
  direction:"Le plafond vu du brancard devient un plan du service. La caméra traverse ensuite la vitre et inverse le champ de vision.",
  cast: [
    {name:"La médecin en formation",look:"woman",hair:"ponytail",hairTone:"grey",outfit:"scrubs"},
    {name:"Le cardiologue senior",look:"man",hair:"crown",hairTone:"grey",beard:"short",glasses:true,outfit:"coat"},
    {name:"La patiente",look:"woman",hair:"shortcurly",outfit:"casual",hairTone:"blond"}
  ],
  beats:[
    ["فين كان الطبيب؟","$hook","Depuis le brancard, le scialytique s’écarte. La praticienne se penche au-dessus de la patiente.","iris"],
    ["القسطرة","فالقاعة اللي فيها المريضة، الطبيبة هي اللي كدير القسطرة. ومن ورا الزاج، كاينة قاعة خرى ديال المراقبة.","Plongée sur le lit et la praticienne. Le cadre s’élargit pour découvrir la salle attenante.","slide"],
    ["المضاعفات","وسط الفحص، واحد من الشرايين اللي كيوصلو الدم للقلب تشرّخ. المريضة احتاجات عملية مستعجلة.","Le reflet de la lampe traverse un cœur schématique, puis le brancard quitte le cadre.","flash"],
    ["المراقبة","المريضة شكّكات فالمراقبة. واش الطبيب المختص كان بصّح فالقاعة اللي حداها، كيتبع شنو واقع؟","À hauteur de la patiente, la vitre devient opaque. La patiente expose ce qu’elle conteste.","cut"],
    ["Köln","محكمة الاستئناف فكولونيا اقتانعات باللي الطبيب كان تما، كيتبع الفحص من القاعة اللي لاصقة فيها.","Contrechamp derrière la vitre, le senior devant son écran suit la praticienne dans la pièce voisine.","shutter"],
    ["قبل هاد الفحص","وباش نعرفو علاش هاد المراقبة كانت كافية فهاد الحالة، نرجعو شوية للتجربة ديال هاد الطبيبة.","La caméra rejoint la praticienne. Les premiers volets d’un classeur se soulèvent.","wipe"],
    ["100","قبل من هاد المريضة، كانت الطبيبة شاركات فمية ديال الفحوصات. شاركات فيها، ماشي بالضرورة دارتها كاملة بوحدها.","Dix rangées de vignettes se remplissent, un repère par examen auquel elle a participé.","page"],
    ["القرار","المحكمة رفضات الاستئناف ديال المريضة، واستبعدات أن يكون الشرخ اللي وقع عندو علاقة بقلّة التجربة ديال الطبيبة.","Plan sur la patiente, le dessin du cœur reste distinct du dossier de formation.","cut"],
    ["كل حالة وظروفها","يعني هاد المضاعفة بوحدها ما كتبيّنش بلي كان شي خطأ. وديك المية ماشي رقم فارضو القانون.","Les deux salles s’emboîtent de nouveau, vues de haut. On distingue chacun des deux médecins.","iris"]
  ],
  draw(s,p,A) {
    const {scene,actor,desk,prop,rect,path,line,circle,word,seq,group,cam,e,Y,I,P,W,H,G}=A;
    const lamp=(x,y,k,a)=>group(x,y,k,a,circle(0,0,226,H,8)+circle(0,0,200,W,6)+
      seq(6,i=>group(0,0,1,60*i,circle(0,-133,48,P,5)+circle(0,-133,31,Y,3)))+circle(0,0,55,H,7));
    const heart=(x,y,k)=>group(x,y,k,0,prop("heart",0,0)+line("M6 -45 Q-15 -25 -4 -5 Q-40 0 -42 29 M-5 -3 Q23 10 5 54 M18 32 L39 13",5));
    const plan=(q)=>group(0,0,1,0,
      rect(82,490,916,793,P,11)+rect(115,522,458,731,H,4)+rect(610,522,357,731,W,4)+
      rect(155,654,212,532,W,6,36)+rect(166,687,189,159,P,5,30)+circle(260,778,60,W,5)+rect(169,846,186,321,P,4,29)+
      group(483,887,1,-9,circle(0,0,84,W,6)+circle(0,0,56,G)+circle(47,17,25,I)+line("M-52 -52 L-94 -79 L-157 -26 M-51 49 L-90 89 L-148 45",21))+
      rect(581,650,21,455,Y,5)+
      group(0,0,1,0,rect(640,661,91,431,H,5)+rect(652,766,39,198,Y)+
        circle(840,877,87,W,6)+circle(840,877,57,G)+line("M792 819 L726 752 M790 940 L726 989",21),q)+
      line("M762 859 L597 766 L353 828 M762 905 L597 987 L353 937",5,Y,q));
    const windowFrame=()=>rect(43,407,493,711,"none",19,5)+line("M71 643 L227 474 M78 696 L168 599 M426 1057 L510 963",12,G);
    switch(s) {
      case 0: return scene("theatre")+line("M106 332 L116 597 L322 644",27)+lamp(431-166*e(),726-103*e(),1.42,16*e())+
        actor(0,745-107*e(),787+37*e(),3.17,-1,"listen",{headTilt:13,look2:[.4,1],expr:"focused"});
      case 1: return cam(208,868,1.48-.48*e(.09,.79),scene("theatre")+plan(0));
      case 2: return scene("theatre")+lamp(132+792*e(),480,.35,46*p)+heart(534,837,2.13)+
        prop("alert",702,902,e(.19,.42),8)+prop("bed",534+1173*e(.52,1),1240,1.22);
      case 3: return scene("office")+windowFrame()+rect(54,417,469,690,"#e4e6e4",4)+
        group(0,0,1,0,word("؟",291,893,367,I),e(.15,.55))+actor(2,781,721,2.7,-1,"speak",{expr:"worried"});
      case 4: return cam(565,800,1+.11*e(),scene("theatre")+actor(0,285,705,1.81,1,"reach",{expr:"focused"})+
        windowFrame()+actor(1,768,725,2.41,-1,"listen",{expr:"focused",look2:[1,.7]})+desk(1133)+prop("monitor",373,1094,1.54));
      case 5: return scene("clinic")+actor(0,363,748,2.71,1,"think")+desk(1228)+
        seq(5,i=>prop("sheet",739+32*i,1173-140*e(i*.12,.3+i*.12),1.27,5*i-15))+prop("folder",747,1265,1.57,-7);
      case 6: return scene("lab")+rect(160,450,760,875,H,9,38)+rect(188,492,704,811,W,6)+rect(377,432,326,121,Y,5,12)+
        seq(100,i=>group(244+i%10*66,623+Math.floor(i/10)*69,1,0,rect(-24,-24,49,49,i<Math.round(100*e(.02,.84))?Y:P,3,9)+
          line("M-18 2 h9 l6 -12 l9 21 l5 -9 h7",3)));
      case 7: return scene("court")+actor(2,343,712,2.61,1,"sad")+desk(1192)+prop("clipboard",793,1199,1.32,-8)+heart(777,729-66*e(),1.38);
      case 8: return scene("theatre")+plan(e(.03,.61));
    }
  }
};
