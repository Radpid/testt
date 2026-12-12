export default {
  title:"ساعة زايدة",
  direction:"Le fourgon traverse le cadre et sa bande latérale ouvre un planning. Une quarante-neuvième case pousse les quarante-huit autres vers le contrat.",
  cast: [
    {name:"Un secouriste",look:"man",hair:"short",hairTone:"blond",beard:"short",outfit:"scrubs",glasses:true},
    {name:"Une secouriste",look:"woman",hair:"shortcurly",hairTone:"dark",outfit:"scrubs",glasses:true},
    {name:"Le juge",look:"man",hair:"shortcurly",beard:"short",hairTone:"blond",outfit:"robe"}
  ],
  beats:[
    ["ساعة زايدة","$hook","Deux secouristes suivent des yeux la traversée de l’ambulance. Ses roues tournent dans le sens du trajet.","wipe"],
    ["Lörrach","هاد السبعة كانو خدامين فالإسعاف فلورّاخ، وما تفاهموش مع المشغّل ديالهم على كيفاش كيتحسب ليهم وقت الگارد.","Devant le fourgon en stationnement, le planning passe au premier plan entre les deux collègues.","slide"],
    ["جوج وخمسة","جوج منهم طلبو يتخلّصو، والخمسة لخرين بغاو يعرفو شحال هو الحدّ ديال السوايع اللي يقدرو يخدمو.","Sept badges s’écartent en deux groupes. Une pièce marque le premier et une horloge le second.","shutter"],
    ["48 Stunden","فهاد القضية القانون الأوروبي كان كيحدّد السقف فتمانية وربعين ساعة فالسيمانة، وردّو البال راه كنهضرو على المعدّل.","Le planning se déplie sur le flanc du fourgon. Remplissage par rangées jusqu’à quarante-huit.","wipe"],
    ["49 Stunden","ولكن الاتفاقية الجماعية ديالهم كانت كتسمح، بشروط، يوصل هاد المعدّل حتى لتسعود وربعين ساعة فالسيمانة.","Une case sort du bord droit, heurte la grille et la décale. La secouriste se retourne.","cut"],
    ["العقد","العقد ديال الخدمة ديالهم فيه إشارة لهاد الاتفاقية. واش غير بالتوقيع ديالهم على العقد راه وافقو على الساعة الزايدة؟","La case se replie sur le coin du contrat. Un trait remonte de la signature au renvoi.","page"],
    ["EuGH","محكمة العدل ديال الاتحاد الأوروبي جاوبات باللي غير الإشارة لهاد الاتفاقية فالعقد ما كافياش باش يفوتو هاد المعدّل.","Le juge pose les deux documents sur le même pupitre. Leur lien se défait.","iris"],
    ["كل واحد بوحدو","باش يفوتو تمانية وربعين ساعة كمعدّل، خاص كل واحد فيهم يوافق براسو وبخاطرو، وتكون الموافقة ديالو واضحة.","Deux fiches individuelles se séparent, chacune face à un secouriste.","slide"],
    ["والفلوس؟","المحكمة الأوروبية فسّرات القانون. أما هادوك الجوج اللي طلبو الفلوس، ماشي هي اللي حكمات ليهم بالمبالغ اللي طلبو.","Retour à l’ambulance, puis au groupe des deux badges. La question du paiement reste ouverte.","wipe"]
  ],
  draw(s,p,A){
    const {scene,actor,desk,prop,rect,path,line,circle,word,seq,group,cam,e,pulse,I,W,P,Y,H}=A;
    function van(x,y,k,travel=0){
      const wheel=x=>group(x,100,1,travel,circle(0,0,66,I)+circle(0,0,42,W)+
        seq(6,i=>group(0,0,1,i*60,line("M0 -10 V-33",7)))+circle(0,0,13,H));
      return group(x,y,k,0,
        rect(-25,-207,97,46,Y,6,15)+
        path("M-349 101 V-152 Q-349 -174 -322 -174 H72 Q139 -174 151 -139 L217 -47 L321 -18 Q351 -10 351 30 V101Z",W,8)+
        path("M67 -143 H107 Q121 -143 136 -120 L189 -44 H67Z",H,5)+
        rect(-313,-140,132,88,H,5)+rect(-346,4,691,36,Y,0)+line("M42 -171 V92 M214 -41 V94 M76 -17 h41",6)+
        rect(306,-2,42,38,Y,5)+rect(-365,83,730,25,H)+prop("cross",-61,-68,.82)+wheel(-217)+wheel(226));
    }
    const grid=(x,y,k,extra)=>group(x,y,k,0,rect(-346,-242,692,484,W,7,23)+
      seq(48,i=>rect(-315+(i%8)*80,-211+Math.floor(i/8)*72,68,61,extra||p>.8*i/48?Y:P,4,8))+
      (extra?group(557-151*e(.12,.48),177,1.28,-17*(1-e(.21,.56)),rect(-36,-31,72,62,I,5)+word("49",0,16,42,W,61)):""));
    const contract=(x,y,k,a)=>group(x,y,k,a,rect(-175,-218,350,436,W,6)+rect(-136,-171,87,28,Y,0)+
      seq(5,i=>line("M-132 "+(-95+i*38)+" h"+(i===4?169:261),6))+line("M-132 170 H128",4));
    const badge=(i,x,y,k)=>group(x,y,k,0,prop("badge",0,0)+circle(-46,-6,25,Y,2)+word(String(i+1),-46,8,39,I,46));
    const uniform=(i,x,y,k,f,act)=>actor(i,x,y,k,f,act)+group(x,y+128*k,k,0,rect(-15,-15,30,30,W,2,5)+prop("cross",0,0,.13));
    switch(s){
      case 0:return scene("street")+actor(0,310,726,2.1,1,"shock",{look2:[2*p-1,1]})+
        actor(1,768,721,2,-1,"listen",{look2:[1-2*p,1]})+van(270+371*e(),1229,1.18,273*e());
      case 1:return scene("street",1)+van(540,916,1.26)+actor(1,246,712,1.86,1,"explain")+
        actor(0,818,682,1.99,-1,"listen")+grid(527,1280-145*e(),.61,false);
      case 2:return scene("locker")+desk(438)+seq(7,i=>{
        const left=i<2, x=left?290:645+(i-2)%2*182, y=left?863+i*237:709+Math.floor((i-2)/2)*217;
        return badge(i,x+(left?94:-94)*(1-e(.1,.6)),y,.83);
      })+group(282,600,.88,0,circle(0,0,87,Y,7)+word("€",0,38,100))+prop("clock",742,519,.78,10*pulse());
      case 3:return cam(510,854,1+.11*e(),scene("street")+van(523,956,1.55)+grid(521,844,1.05,false));
      case 4:return scene("locker",1)+actor(1,660,648,1.94,-1,"think",{look2:[-1+2*e(),1]})+
        grid(566-152*e(.37,.73),1118,.99,true);
      case 5:return scene("office")+actor(0,270,760,2.15,1,"read",{item:null})+
        contract(728,903,1.35,0)+group(728,903,1.35,0,line("M-111 151 q49 -93 49 -20 t74 -18 t83 20",5,I,e(0,.35))+
          line("M112 124 Q168 -133 23 -132",10,Y,e(.31,.77))+
          group(132,-176,.96,8,rect(-37,-31,74,62,I)+word("49",0,16,42,W,63)));
      case 6:return scene("court")+actor(2,535,692,2.04,1,"explain")+desk(1128)+
        prop("book",324,1186,1.2,-4)+contract(721,1184,.68,5)+
        line("M452 1178 H579",14,Y,1-e(.21,.72));
      case 7:return scene("locker",2)+uniform(0,281,705,1.92,1,"nod")+uniform(1,791,707,1.88,-1,"listen")+
        desk(1167)+seq(2,i=>contract(540+(i?1:-1)*(126+115*e()),1209,.68,i?6:-6));
      case 8:return scene("street",1)+van(532,790,1.14)+badge(0,249,1172,1)+badge(1,468,1172,1)+
        group(754,1148,1+ .12*pulse(),9,circle(0,0,118,Y)+word("€ ?",0,35,102,I,189));
    }
  }
};
