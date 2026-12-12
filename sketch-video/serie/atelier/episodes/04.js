export default {
  title:"قبل نهار اللّول",
  direction:"Le premier jour reste vide sur un semainier. Le papier signé devient message, puis enveloppe. Quatre feuilles tombent avant la demande de paiement.",
  cast:[
    {name:"L’infirmière",look:"woman",hair:"shortcurly",hairTone:"dark",outfit:"jacket"},
    {name:"Le juge",look:"oldman",hair:"crown",glasses:true,beard:"moustache",outfit:"robe"}
  ],
  beats:[
    ["1.852 €","$hook","La facture s’abat sur le planning sans service, juste devant le regard de l’infirmière.","shutter"],
    ["الكونطرا","هاد الممرضة كانت غادي تخدم مع المرضى اللي كيتلقّاو العناية المركّزة فديورهم. وقّعات الكونطرا.","Le stylo laisse sa signature sur le contrat à côté d’une maison miniature.","wipe"],
    ["تلات سيمانات","كان باقي ليها تلات سيمانات باش تبدا، ملي بدّلات الرأي ديالها وقرّرات ما تمشيش لهاد الخدمة.","Trois lignes du planning défilent. La dernière case reste blanche.","slide"],
    ["WhatsApp","اللي كانت غادي تخدم معاه صيفط ليها فالواتساب، طلب منها تصيفط ليه الاستقالة ديالها مكتوبة.","Le téléphone remplit le côté droit. Un pictogramme de feuille se dessine dans le message.","cut"],
    ["الاستقالة","هي دارت اللي طلب منها، كتبات الاستقالة وصيفطاتها. يقدر يبان ليك باللي هنا سالات القضية.","En plongée la lettre glisse sous le rabat qui se ferme.","page"],
    ["ربعة يام","دازو ربعة يام على الاستقالة، وجاها طلب باش تخلّص. منين جاتها هاد الفلوس اللي خاصها تخلّص؟","Quatre pages du bloc se détachent successivement. Retour à la demande du départ.","flash"],
    ["Vertragsstrafe","فالكونطرا اللي وقّعات، ما عندهاش الحق تستاقل قبل ما تبدا. وكاين فيها حتى الشرط اللي كيقول شحال تخلّص إلا تراجعات.","Le contrat revient, le paragraphe sur la pénalité se surligne.","iris"],
    ["الإقامة","وكانت عارفة حتى باللي باش تبدّل المشغّل خاصّها تبدّل الوراق ديال الإقامة. المحكمة شدّات عليها أنها تراجعات بخاطرها.","La carte de séjour prend place devant le juge, qui relit le contrat.","slide"],
    ["ArbG Aachen","المحكمة الابتدائية حكمات عليها تخلّص للمشغّل قدّ جوج سيمانات ديال الصالير. هادي من الكونطرا، ماشي غرامة جنائية.","Deux semaines se colorient sur le planning. La somme rejoint la signature.","page"]
  ],
  draw(s,p,A) {
    const {actor,scene,desk,word,group,rect,path,line,circle,seq,prop,cam,I,G,H,Y,W,P,e,pulse}=A;
    const plan=(x,y,k,rows=3,fill=false)=>group(x,y,k,-3,
      rect(-253,-193,506,135+rows*87,W,6)+rect(-253,-193,506,76,P,5)+
      seq(6,i=>line("M"+(i*85-214)+" -213v45",13,I))+
      seq(rows*7,i=>rect(-232+67*(i%7),-83+87*Math.floor(i/7),61,75,
        fill&&p>.1+i*.034?Y:P,3,5)));
    const notice=(x,y,k,a)=>group(x,y,k,a,
      rect(-199,-173,398,346,W,6)+line("M-161 -112H49M-161 -75H137",7,G)+
      rect(-171,-32,342,112,Y,0)+word("1.852 €",0,55,78,I,309)+line("M-160 127H34",7,G));
    const contract=(x,y,k)=>group(x,y,k,5-9*e(),
      rect(-175,-232,350,464,W,6)+line("M-120 -180H49",15,I)+
      line("M-134 18H134",31,Y,s===6?e(.11,.62):0)+
      seq(6,i=>line("M-132 "+(-126+36*i)+"h"+(i%2?217:263),5,I))+
      line("M-112 169q75 -135 32 -17t60 -8q-8 54 116 -3",6,I,s===1?e(.19,.8):1));
    switch(s){
      case 0:return scene("home",2)+actor(0,336,713,2.52,1,"shock")+desk(1118)+
        plan(639,1145,.92)+notice(730,611+195*e(0,.27),.97,17-10*e(0,.34));
      case 1:return scene("office",1)+actor(0,297,771,2.05,1,"listen",{look2:[.96,.81]})+desk(1189)+
        group(264,1168,.76,0,path("M-124 0V-153L0 -233 124 -153V0Z",W,6)+
          line("M-165 -132L0 -252 166 -135",13)+prop("cross",0,-94,.62))+
        contract(694,906,1.22)+prop("pen",674+187*e(.17,.79),995+18*Math.sin(p*29),1.24,21);
      case 2:return scene("home")+actor(0,307,741,2.02,1,"think",{headTilt:-8*e()})+
        plan(700,915-86*e(),.88)+seq(3,i=>line("M487 "+(880+i*76-86*e())+"H890",9,I,e(.11+i*.19,.28+i*.19)));
      case 3:return scene("home",2)+actor(0,315,750,2.27,1,"read",{item:"phone"})+
        group(763,856,1,3-6*e(),rect(-165,-322,330,644,I,6,36)+rect(-149,-298,298,582,P,2,27)+
          rect(-57,-315,114,32,I,3,13)+circle(-83,-216,29,H)+line("M-28 -217h131",11,G)+
          group(0,3-34*e(.15,.43),.64+.36*e(.1,.45),0,
            path("M-119 -151H119V117H-77L-115 153Z",Y)+prop("sheet",2,-17,.77),e(0,.26)));
      case 4:return cam(526,894,1+.09*e(),scene("office",1)+group(520,969,1,0,
        path("M-321 -146L0 -367 321 -146V204H-321Z",H,6)+
        prop("sheet",0,-273+300*e(0,.58),1.46,7-7*e())+
        path("M-321 -146L0 22 321 -146V204H-321Z",W,6)+line("M-321 204L-49 -1M321 204L49 -1",6)+
        path("M-321 -146L0 "+(-367+389*e(.58,.87))+" 321 -146Z",P,6)+group(0,22,e(.77,.92),0,circle(0,0,34,Y,5))));
      case 5:return scene("home")+actor(0,304,743,2.08,1,"shock")+
        notice(734,889,.99,3)+seq(4,i=>{
          const u=e(.02+(3-i)*.14,.43+(3-i)*.14);
          return group(728+478*u,884+516*u,1,3+73*u,rect(-206,-188,412,376,W,6)+
            rect(-206,-188,412,81,H,6)+word(String(4-i),0,99,167));
        });
      case 6:return scene("office")+contract(529,926,1.74)+
        prop("pen",348+426*e(.11,.62),789,1.45,24);
      case 7:return scene("court")+actor(1,326,720,2.16,1,"read")+desk(1192)+
        group(739,913,1,-7+11*e(),rect(-186,-126,372,252,P,6,22)+rect(-186,-126,372,57,Y,4,14)+
          rect(-157,-37,117,131,W,4)+circle(-97,3,21,H)+path("M-140 75Q-98 -16 -54 75Z",G)+
          line("M-9 -23H136M-9 24H107M-9 69H125",7,G));
      case 8:return scene("court",1)+actor(0,270,705,1.94,1,"sad")+desk(1120)+
        plan(706,835,.95,2,true)+notice(526,1325-140*e(.35,.8),1.08,-7*e());
    }
  }
}
