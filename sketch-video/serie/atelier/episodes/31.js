export default {
  title:"من كرسي لكرسي",
  direction:"Un très court trajet en plongée. Les deux sièges rapetissent et deviennent un croquis sur la fiche qui signalait déjà le risque.",
  cast: [
    {name:"La résidente",look:"oldwoman",hair:"bob",hairTone:"grey",outfit:"sweater",glasses:true},
    {name:"L’aide au transfert",look:"woman",hair:"ponytail",hairTone:"brown",outfit:"scrubs"},
    {name:"L’experte",look:"woman",hair:"shortcurly",outfit:"suit"},
    {name:"La direction",look:"man",hair:"bald",beard:"short",glasses:true,outfit:"jacket"}
  ],
  beats:[
    ["غير هاد المسافة","$hook","À la verticale du carrelage, un trait s’élance entre deux sièges et se coupe au milieu du trajet.","cut"],
    ["81 عام","هاد السيدة عندها واحد وتمانين عام، ساكنة فدار المسنّين. ما عندهاش بزاف ديال الجهد لا فيديها لا فرجليها.","À hauteur de la résidente assise, lent recul sur les grandes roues du fauteuil.","iris"],
    ["الكرسي الثاني","كان خاصّها تدوز من الكرسي المتحرّك للكرسي ديال الطواليط. وكان غير شخص واحد من الطاقم كيساعدها.","Déplacement latéral du fauteuil vers le second siège. Une seule personne vient aider la résidente.","slide"],
    ["الطيحة","وسط هاد التنقيلة طاحت السيدة، وتهرّسات ليها عظمة الفخد. دار المسنّين قالت باللي هاد الضعف جاها على غفلة.","Le trajet s’interrompt à nouveau. Raccord sur la direction avec le dossier en main, sans montrer la chute.","shutter"],
    ["الملف","ولكن ملي رجعو لملف العلاجات ديالها، لقاو باللي المشكل ديال الحركة ديالها كان مكتوب فيه من قبل.","En reculant, les sièges deviennent le dessin d’une fiche. Une ligne de l’évaluation ressort.","page"],
    ["الخبيرة","يعني الخطر ديال الطيحة كان باين. الخبيرة قالت باللي فحالة هاد السيدة كانت كاينة جوج طرق مناسبين باش ينقّلوها.","L’experte ouvre le dossier. Le tracé se divise en deux branches de même importance.","wipe"],
    ["جوج طرق","وحدة بجوج ديال الناس من الطاقم، ووحدة حتى بشخص واحد بطريقة أخرى. ماشي ضروري ديما يكونو جوج.","Deux badges apparaissent d’un côté de la bifurcation, un seul de l’autre.","cut"],
    ["LG Aachen","المحكمة الابتدائية فآخن حكمات على اللي كيسيّر الدار يردّ لمؤسسة الضمان الاجتماعي مصاريف العلاج والنقل، مع الفوايد.","Le trajet se prolonge du dossier de la résidence à l’organisme qui a pris les frais en charge.","slide"],
    ["76.933,12 €","المبلغ فات ستة وسبعين ألف أورو. راه خاصّهم يردّو المصاريف، ماشي غرامة. وما تأكّدناش واش كان شي استئناف.","L’addition se range sur la fiche de mobilité. Dernier arrêt sur l’intervalle entre les sièges.","page"]
  ],
  draw(s,p,A) {
    const {actor,scene,desk,prop,rect,path,line,circle,word,seq,group,cam,e,Y,I,W,P,H,G}=A;
    const q=e(.06,.81);
    const seat=(x,wheels)=>group(x,0,1,wheels?13:-13,
      rect(-131,-132,262,273,wheels?H:W,8,35)+rect(-138,-151,276,43,G,6,15)+
      seq(2,i=>group(i?137:-137,5,1,0,rect(-15,-70,30,202,P,6,12)+
        (wheels?rect(i?32:-57,-166,25,332,I,3,14)+rect(i?-93:13,155,83,48,W):circle(0,132,22,H))))+
      (wheels?line("M-91 -88 V115 H86 V-88",6,G):circle(0,18,87,H,7)+circle(0,18,63,P)));
    const trip=(x,y,k,f)=>group(x,y,k,0,seat(-280,true)+seat(284,false)+
      line("M-126 99 Q-16 244 140 94",14,Y,f)+circle(-126,99,13,I)+circle(140,94,13,I));
    const wheelchair=(x,y)=>group(x,y,1,0,
      line("M-191 -235 H-118 L-76 6 H130 L171 185 M-70 136 H163 M91 7 L58 128 H174",14)+
      rect(-132,-208,43,207,H,6,13)+rect(-105,-17,241,40,H,7,10)+circle(175,200,30,I)+circle(175,200,16,W)+
      actor(0,-42,-458,1.58,1,"listen",{view:"three-quarter",bodyView:"side",legL:[80,-80],legR:[86,-85],armL:[18,53],armR:[24,62],expr:"calm"})+
      line("M-77 -71 V48 M18 -92 V10",10)+rect(-104,-98,154,25,G,5,12)+
      group(-66,88,1,0,circle(0,0,138,"none",13)+circle(0,0,120,"none",6)+
        seq(12,i=>group(0,0,1,30*i,line("M0 0 V118",4,G)))+circle(0,0,24,Y,7)));
    const form=(k)=>group(540,923,k,0,rect(-387,-481,774,962,H,7,23)+rect(-341,-438,682,871,W,6)+rect(-138,-489,276,95,Y,6)+
      trip(0,-164,.64,1)+line("M-272 105 H227 M-272 172 H268 M-272 238 H133 M-272 315 H236",10,G)+line("M-260 202 H268",17,Y,e(.46,.93)));
    switch(s) {
      case 0: return scene("care")+rect(0,425,1080,964,P,0)+seq(6,i=>line("M0 "+(434+189*i)+" h1080 M"+(70+188*i)+" 430 v950",3,G))+
        trip(534,864,.96,.53*q)+prop("alert",523,1082,.77*e(.52,.81),-7);
      case 1: return cam(536,827,1.32-.32*q,scene("care")+wheelchair(534,1089));
      case 2: return scene("care",2)+wheelchair(264,1112)+actor(1,889-123*q,656,1.88,-1,"reach")+
        group(825,1231,.82,0,prop("chair",0,0,1.37)+rect(-111,37,219,38,I,6,16)+path("M-85 79 H85 L59 166 H-60Z",P,5));
      case 3: return scene("office")+actor(3,789,754,2.38,-1,"hold")+desk(1275)+trip(298,815,.46,.53)+prop("alert",261,1022,.72*q,-8);
      case 4: return scene("office")+form(1.48-.52*e(.05,.64));
      case 5: return scene("court")+actor(2,270,693,2.27,1,"explain")+desk(1213)+prop("folder",507,1210,1.29,-4)+
        line("M690 1060 V850 Q690 763 567 634 M690 850 Q711 716 890 632",13,I,q)+circle(690,850,23,Y);
      case 6: return scene("care")+rect(86,449,908,912,P,6,40)+trip(540,699,.7,1)+
        line("M540 839 V925 L308 1018 M540 925 L795 1018",12,I,e(.05,.39))+
        seq(3,i=>prop("badge",[202,414,784][i],1178,.95*e(.22+i*.17,.46+i*.17),i===0?-8:7));
      case 7: return scene("court")+actor(3,243,690,2.03,1,"read")+desk(1182)+prop("folder",244,1217,1.2)+
        line("M445 1201 H644 M602 1160 L644 1201 L600 1245",11,I,q)+prop("bag",816,1194,1.05)+prop("envelope",440+353*q,998,.88,7);
      case 8: return scene("office")+form(.96)+group(540,1198-100*q,1,-3,rect(-308,-91,616,182,Y,6)+word("76.933,12 €",0,30,90,I,581));
    }
  }
};
