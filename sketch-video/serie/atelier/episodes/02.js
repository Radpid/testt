export default {
  title:"المريضة اللي بلّغات",
  direction:"Un chiffre jaune circule du laboratoire au lit de dialyse. Deux volets du dossier distinguent le retard du motif de l’indemnité.",
  cast:[
    {name:"L’infirmière",look:"woman",hair:"bun",hairTone:"brown",outfit:"scrubs"},
    {name:"La patiente",look:"oldwoman",hair:"shortcurly",glasses:true,outfit:"sweater"},
    {name:"La médecin de garde",look:"woman",hair:"ponytail",glasses:true,outfit:"coat"},
    {name:"Le juge",look:"man",hair:"bald",beard:"short",outfit:"robe"}
  ],
  beats:[
    ["28.292,92 €","$hook","Le chiffre de la prise de sang monte devant la soignante qui se retourne.","flash"],
    ["Kalium","مريضة كتصفّي الدم، خرجات ليها التحليلة ديال البوتاسيوم طالعة بزاف. تمنية فاصلة حداش!","Vue frontale de l’appareil avec pompe et circuit en mouvement, patiente à côté.","slide"],
    ["الملف خاوي","فالعادة، النتيجة كدوز للملف ديال المريضة. هاد المرّة كان واحد العطب، والرقم ما دازش.","Macro du transfert, le résultat rebondit contre la cloison du dossier vide.","cut"],
    ["التأخير","واخا وقع هاد المشكل، الممرضة ما خبراتش دغيا الطبيبة اللي كانت شادّة الڭارد.","Retour sur la soignante. Le cadran prend la place du chiffre.","wipe"],
    ["شكون بلّغ؟","ملي دازت الطبيبة تشوف المريضة، شكون اللي عطاها داك الرقم؟ المريضة براسها!","Champ à deux, le chiffre resurgit du côté de la patiente.","iris"],
    ["Abmahnung","المحكمة قالت باللي الممرضة غلطات. ولكن الطرد ما دازش، حيت ما سبقش ليهم نبّهوها على شي حاجة بحال هادي.","Un feuillet d’avertissement manque au dossier du juge.","page"],
    ["الاتهام","اللي مشغّلها زاد اتّهمها باللي خاطرَت بحياة المريضة وهي عارفة شنو كتدير، بلا ما يكون عندو على آش يبني هاد الاتهام.","Portrait serré de l’infirmière, le dossier se referme en amorce.","cut"],
    ["التعويض","هي اللي طلبات من المحكمة تسالي ليها الكونطرا. المحكمة قبلات، وحكمات ليها بالتعويض على فسخ الكونطرا.","Les deux moitiés de la feuille de contrat s’écartent et la somme apparaît.","shutter"],
    ["جوج حوايج","يعني التعويض جا على نهاية الكونطرا. أما التأخير باش توصل النتيجة للطبيبة، راه بقى غلطة.","Deux pièces distinctes sur le bureau, l’analyse reste visible à côté du contrat.","wipe"]
  ],
  draw(s,p,A) {
    const {actor,scene,desk,word,group,rect,path,line,circle,seq,prop,cam,I,G,H,Y,W,P,e,pulse,t}=A;
    const value=(x,y,k=1)=>group(x,y,k,0,rect(-142,-72,284,144,Y,6,26)+word("8,11",0,34,105));
    const machine=()=>group(762,914,.94,0,
      rect(-185,-371,370,783,P,6,48)+rect(-162,-335,324,204,I,4,26)+value(0,-232)+
      line("M-112 -75V225C-112 362 118 360 118 225V-62",23,I)+
      line("M-112 -75V225C-112 362 118 360 118 225V-62",13,Y)+
      circle(0,89,87,W,6)+group(0,89,1,t*45,seq(3,i=>group(0,0,1,i*120,circle(0,-47,22,H))))+
      rect(95,4,46,195,W,6,21)+seq(3,i=>circle(118,28+(i*53+t*29)%142,8,Y,3)));
    switch(s){
      case 0:return scene("lab")+actor(0,477,827,3.2,1,p<.32?"think":"shock")+
        value(541,1298-106*e(0,.39),1.71);
      case 1:return cam(703,720,1+.07*e(),scene("care")+actor(1,298,776,2.1,1,"idle",{expr:"worried"})+machine());
      case 2:return scene("lab",2)+group(498,873,1,0,
        rect(-485,-277,977,584,P,8,26)+line("M-485 31H18",17,G)+rect(29,-225,19,478,I,4)+
        path("M99 -150H219L249 -115H444V182H99Z",G,6)+rect(117,-80,309,247,W,6)+
        rect(153,-45,237,80,P,3)+line("M154 77H379M154 118H303",6,G)+
        value(-327+206*e(0,.47)-81*e(.47,.67),26)+
        group(21,24,1,0,line("M-92 -117l-41 -60M-47 -115v-79M-93 109l-48 59",8,I),pulse(.32,.94)));
      case 3:return scene("corridor")+actor(0,353,751,2.63,1,"think",{expr:"worried"})+prop("clock",778,819,1.51,7*pulse());
      case 4:return scene("ward")+actor(1,281,818,1.95,1,"speak")+actor(2,786,682,1.96,-1,p<.48?"listen":"shock")+
        value(334,554,.77+.28*e(.12,.42));
      case 5:return scene("court")+actor(3,332,721,2,1,"read")+desk(1180)+
        group(752,928,1,4-7*e(),rect(-161,-250,322,500,W,6)+rect(-75,-273,150,49,G,4)+
          line("M-113 -112H114M-113 -58H93",7,G)+word("?",0,166,183,I),e(0,.31));
      case 6:return cam(507,760,1+.14*e(),scene("office",1)+actor(0,512,832,3.08,-1,"sad",{headTilt:-8*e()})+
        group(551,1196,1,19-22*e(),prop("folder",0,0,1.71)));
      case 7:return scene("office",2)+actor(0,503,689,2.28,1,"nod")+desk(1073)+
        group(538,1157,1,0,rect(-342,-78,684,156,Y,6)+word("28.292,92 €",0,27,84)+
          seq(2,i=>group((i?1:-1)*424*e(0,.63),0,1,(i?1:-1)*12*e(),
            path("M0 -183L17 -94 -8 19 11 123 0 183H"+(i?365:-365)+"V-183Z",W,6)+
            seq(5,j=>line("M"+(i?52:-319)+" "+(j*57-116)+"h253",6,G)))));
      case 8:return scene("lab")+actor(2,525,704,2,1,"think")+desk(1081)+value(314,1184,1.15)+
        group(729,1182-28*e(),1.42,7,prop("folder",0,0)+circle(47,32,55,W,4)+word("€",48,59,68));
    }
  }
}
