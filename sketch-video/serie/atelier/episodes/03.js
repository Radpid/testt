export default {
  title:"بوحدها فالليل",
  direction:"Une notice de montage, des planches en attente, puis le flacon laiteux. Sa petite étiquette devient le pivot de l’audience.",
  cast:[
    {name:"L’étudiante",look:"woman",hair:"longwave",hairTone:"brown",glasses:true,outfit:"scrubs"},
    {name:"Le chirurgien",look:"man",hair:"crown",beard:"short",outfit:"coat"},
    {name:"Le médecin anesthésiste",look:"man",hair:"short",hairTone:"grey",outfit:"coat"},
    {name:"La patiente",look:"woman",hair:"bob",hairTone:"blond",outfit:"casual"}
  ],
  beats:[
    ["بوحدها","$hook","Ouverture au ras des planches. La notice pivote devant les lunettes de l’étudiante.","slide"],
    ["20:00","مع التمنية دالليل، الطبّا مشاو. ما بقا معاها تما لا طبيب لا ممرّض، وهي مازال كتقرا فالطب.","Les deux blouses s’éloignent dans le couloir, l’étudiante reste au centre.","wipe"],
    ["10. Semester","كانت فالسميستر العاشر. والمريضة اللي بقات معاها يالاه دارت عملية فوجهها. وزادوها حتى داك الرفّ إلا قدّات عليه.","Retour au chevet. L’étagère encore en pièces longe le bas du cadre.","cut"],
    ["السيروم","دابا نخليو الرفّ على جنب. شدّات واحد القرعة، مكتوب عليها باللي فيها السيروم الفيزيولوجي.","Le papier de montage se replie sur le côté et découvre le flacon étiqueté.","page"],
    ["بحال الحليب","غير هو، داكشي اللي فيها كان بيض بحال الحليب. وهي راه ردّات البال لهاد اللون.","Très gros plan sur le ménisque blanc qui oscille dans le verre.","iris"],
    ["بلا ما تتأكّد","وخّا بان ليها هكاك، دوزاتو للمريضة بلا ما تتأكّد شنو فيه. قلب المريضة وتنفسها وقفوا.","Le tracé du moniteur s’interrompt à côté de l’étudiante. Aucun décès suggéré au-delà de l’arrêt.","cut"],
    ["LG Mainz","فماينتس، المحكمة حمّلات المسؤولية للكلينيك وللجرّاح وللطالبة. أما الطلب ضدّ طبيب البنج، رفضاتو.","Plan des personnes concernées. Trois onglets du dossier restent ouverts.","shutter"],
    ["التنظيم","الكلينيك تحاسبات على كيفاش نظّمات الخدمة. والطالبة تحاسبات على داكشي اللي دارت ملي شافت القرعة.","Raccord sur le flacon devant la jeune femme, zoom sur son regard.","iris"],
    ["الڭارد","واش حتى ملي قبلات تشدّ الڭارد كانت غلطات؟ هاد النقطة بقات مفتوحة، ومبلغ التعويض ما تحدّدش فهاد الحكم.","La notice revient sous le dossier ouvert, avec une interrogation sur la garde.","page"]
  ],
  draw(s,p,A) {
    const {scene,actor,cam,desk,prop,rect,path,line,group,word,circle,seq,Y,P,H,I,W,G,e,t}=A;
    const planks=()=>seq(3,i=>group(481+i*42,1241+i*51,1,-4+i,
      rect(-374,-24,748,53,i===1?H:P,5)+circle(-331,1,7,I)+circle(328,1,7,I)+line("M-229 -5Q-4 5 233 -6",3,G)));
    const notice=rect(-183,-212,366,424,W,6)+seq(3,i=>group(0,-117+i*93,1,0,
      path("M-118 0L-49 -33H122L53 0Z",i===1?Y:P)+line("M-118 0V15H53L122 -17V-33M53 15V0")))+
      line("M-88 -77V96M13 -76V96M87 -114V69",4,I)+circle(-122,154,16,H)+line("M-80 154H120",6,G);
    const bottle=(x,y,k)=>group(x,y,k,3*Math.sin(t*2),
      path("M-46 -226H46V-181Q118 -154 118 -111V175Q118 211 81 211H-84Q-118 211 -118 175V-111Q-118 -154 -46 -181Z",G,6)+
      path("M-105 -77Q0 "+(-45+36*Math.sin(t*3))+" 105 -77V169Q105 198 76 198H-76Q-105 198 -105 170Z",W,2)+
      rect(-63,-249,126,49,Y,6,9)+rect(-119,23,238,112,P,4)+word("NaCl",0,100,66)+
      line("M-81 -113L-78 -29",10,W));
    switch(s){
      case 0:return scene("night")+actor(0,356,710,2.4,1,"think")+desk(1236)+planks()+group(734,1034,.95,18-28*e(),notice);
      case 1:return scene("corridor",1)+actor(1,269-422*e(),744,1.79,-1,"walk")+
        actor(2,786+450*e(.09,.89),727,1.8,1,"walk")+actor(0,525,752,1.56,1,"listen",{headTilt:7*e()});
      case 2:return scene("ward")+actor(3,288,829,1.9,1,"idle",{expr:"worried"})+
        actor(0,774,687,1.96,-1,"listen")+desk(1236)+planks();
      case 3:return scene("night")+desk(1110)+bottle(537,908,1.53)+
        group(537-743*e(.18,.73),919,1.86,-16*e(),notice);
      case 4:return cam(583,811,1+.11*e(),scene("lab")+actor(0,311,775,2.5,1,"shock",{look2:[1,.5]})+
        bottle(730,904,1.45)+line("M539 715l-50 -43M567 670l-22 -54",7,I,e(.11,.47)));
      case 5:return scene("night")+actor(0,761,837,2.22,-1,"shock",{sweat:true})+
        group(301,793,1,0,rect(-225,-167,450,334,P,6,23)+rect(-201,-139,402,259,I,6,17)+
          line("M-178 4h39l19 -18 13 54 19 -124 13 88h245",7,Y,e(0,.76))+
          circle(173,142,8,Y));
      case 6:return scene("court")+actor(1,277,754,1.83,1,"listen")+actor(0,757,756,1.85,-1,"sad")+
        desk(1134)+seq(3,i=>prop("folder",248+i*269,1272-76*e(i*.16,i*.16+.34),1.01,i*7-7));
      case 7:return scene("court",1)+actor(0,340,772,2.79,1,"sad",{headTilt:8*e()})+desk(1230)+bottle(758,980,1.05);
      case 8:return scene("office")+group(303,912,1.11,-13+6*e(),notice)+
        group(739,943,1.12,8-5*e(),rect(-173,-226,346,452,P,6)+prop("clock",0,-72,1.04)+word("?",0,171,149));
    }
  }
}
