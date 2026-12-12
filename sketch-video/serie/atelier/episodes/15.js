export default {
  title:"كونطرا ديال خمس سنين",
  direction:"Le cursus prend la forme d’un plan de lignes. La voie de l’urologie s’arrête en 2025, les deux autres se poursuivent. La caméra suit le badge décroché de son point d’arrivée.",
  cast:[
    {name:"La médecin en formation",look:"woman",hair:"longwave",hairTone:"brown",outfit:"coat"},
    {name:"Un autre médecin en formation",look:"man",hair:"short",glasses:true,outfit:"coat"},
    {name:"Le juge du travail",look:"man",hair:"crown",glasses:true,outfit:"robe"}
  ],
  beats:[
    ["قبل عامين","$hook","Le badge de la médecin part vers 2028. Il décroche dès la deuxième étape du parcours.","slide"],
    ["08.2023","فغشت ألفين وتلاتة وعشرين، بدات هاد الطبيبة التخصّص ديالها فالمسالك البولية. الكونطرا واصلة حتى لألفين وتمنية وعشرين.","La jeune médecin consulte son contrat. Le calendrier déroule les cinq années de formation.","page"],
    ["04.2025","ولكن من أبريل ألفين وخمسة وعشرين، السبيطار ما بقاش عندو الترخيص باش يقدّم العلاجات ديال هاد التخصّص.","La ligne jaune se rétracte, un butoir apparaît à hauteur de 2025.","shutter"],
    ["Urologie","گاع الأطباء اللي كيديرو التخصّص ديال المسالك البولية تما طردوهم، وهي وحدة منّهم. شنو قالت هي؟","Deux médecins s’éloignent l’un de l’autre dans le couloir du service.","cut"],
    ["سيرفيس آخر","قالت باللي كان يمكن ليها تبدّل السيرفيس. ملي جاو يختارو شكون يخرج، مع من خاصّهم يقارنوها؟","Le badge oscille entre les deux autres parcours. Un point d’interrogation matérialise sa demande.","iris"],
    ["الكونطرا","المحكمة ديال الشغل فكولونيا رجعات للكونطرا. التكوين ديالها كان عندو برنامج محدّد، وفاش بالضبط؟ فالمسالك البولية.","La page s’agrandit sous les mains du juge. Le nom de la spécialité se souligne.","page"],
    ["المقارنة","على هاد الحساب، السبيطار ما كانش ملزوم يقارنها مع الأطباء اللي كيديرو التخصّص فمجالات آخرين.","Sur le plan des lignes, deux trajets gris continuent au-delà du terminus de l’urologie.","wipe"],
    ["القرار","المحكمة أيّدات الطرد لأسباب اقتصادية. واش نفهمو من هادشي باللي مستحيل على طبيب يبدّل التخصّص؟","Le juge explique la portée de l’arrêt à la médecin.","cut"],
    ["فهاد الملف","لا، المحكمة ما قالتش هادشي. وما قالتش حتى باللي أي كونطرا عندها تاريخ ديال النهاية يمكن يحبسوها قبل الوقت.","Retour au contrat de la médecin seule, le trajet précis reste surligné à côté de son badge.","iris"]
  ],
  draw(s,p,A) {
    const {scene,actor,desk,prop,word,path,line,rect,circle,seq,group,e,pulse,I,Y,W,G}=A;
    const pass=(x,y,k,r)=>group(x,y,k,r,
      path('M-16 -87L-68 -177H-35L0 -103L35 -177H68L16 -87Z',Y,4)+rect(-111,-91,222,182,W,5,14)+
      rect(-29,-106,58,27,G,5)+circle(-51,-17,24,G,4)+path('M-87 35Q-57 -13 -14 35Z',G,4)+
      seq(3,i=>rect(0,-26+i*26,84-i*13,8,I,0))+rect(-85,51,169,17,Y,0));
    const routes=(x,y,k,stop,others=true)=>group(x,y,k,0,
      rect(-425,-271,850,others?542:324,W,6,25)+
      seq(6,i=>word(String(2023+i),-334+i*134,-197,45,I,118))+
      (others?seq(2,j=>group(0,51+j*132,1,0,
        line('M-334 0H334',14,G)+seq(6,i=>circle(i*134-334,0,15,W,5)))):'')+
      line('M-334 -102H'+(336-402*stop),37,I)+line('M-334 -102H'+(336-402*stop),24,Y)+
      seq(6,i=>i*134<=670-402*stop?circle(-334+i*134,-102,16,W,5):'')+
      (stop===1?line('M-53 -144V-59',13):''));
    const document=(x,y,k)=>group(x,y,k,-5,rect(-260,-321,520,642,W,5,12)+
      seq(3,i=>rect(-195,-230+i*48,354-i*37,14,G,0))+rect(-196,-57,392*e(.12,.75),103,Y,0)+word('Urologie',0,17,76)+
      seq(4,i=>rect(-195,95+i*44,385-i%2*77,12,G,0)));
    switch(s){
      case 0:return scene('corridor')+routes(538,718,1,1,false)+actor(0,291,986,2.21,1,p<.46?'listen':'shock')+
        pass(206+267*e(0,.35)+214*e(.35,.8),730+436*e(.35,.88),.89+.31*e(),-6+24*e(.32,.9));
      case 1:return scene('office')+actor(0,475,710,2.43,1,'read')+desk(1068)+routes(537,1310,.91,1-e(.07,.84),false);
      case 2:return scene('clinic')+routes(540,916,1.04,e(.12,.69));
      case 3:return scene('corridor',2)+actor(1,376-173*e(),750,1.89,-1,'walk',{expr:'worried'})+
        actor(0,715+150*e(),781,1.97,1,'walk',{expr:'sad'});
      case 4:return scene('locker')+routes(540,795,1,1)+pass(538+81*Math.sin(6.28*p),1217-212*pulse(),1.14,-11+20*e())+
        circle(803,1197,65,Y)+word('؟',803,1228,84);
      case 5:return scene('court')+actor(2,304,739,2.16,1,'read')+document(747,918,.79+.09*e());
      case 6:return scene('studio')+routes(540,907,1.04,1)+seq(2,j=>circle(194+694*e(.02+j*.1,.84+j*.1),960+137*j,22,I,3));
      case 7:return scene('court',1)+actor(2,257,709,2.1,1,'explain')+actor(0,793,751,1.97,-1,'listen')+desk(1240)+pass(642,1325,.59,-17);
      case 8:return scene('office')+document(450,861,1.22)+pass(797,1107-41*e(),1.23,11-6*e());
    }
  }
}
