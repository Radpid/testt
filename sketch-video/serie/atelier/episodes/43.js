export default {
  title:"تلات محاولات",
  direction:"Trois plis numérotés s’empilent dans une chemise. La correspondance change d’échelle et les trois résultats pèsent face au programme universitaire.",
  cast:[
    {name:"Le chirurgien",look:"man",hair:"shortcurly",hairTone:"dark",glasses:true,beard:"short",outfit:"jacket"},
    {name:"La juge",look:"woman",hair:"bun",hairTone:"grey",outfit:"robe"}
  ],
  beats:[
    ["تلات مرّات","$hook","Le candidat baisse les yeux. Trois enveloppes numérotées claquent sur son bureau.","cut"],
    ["من برّا","هاد الجرّاح قرا الطب فبلاد من برّا الاتحاد الأوروبي، وبغا ياخد الرخصة باش يخدم طبيب فألمانيا.","Le dossier de formation sort de la chemise. Le chirurgien en blouse regarde son diplôme.","page"],
    ["Kenntnisprüfung","داز الامتحان اللي كيشوفو فيه شنو كيعرف فالطب. ما نجحش فالمرّة اللولة، عاود التانية وعاود التالتة، حتى هما ما نجحش فيهم.","Les trois plis glissent un par un dans la chemise. Chaque croix arrive après son numéro.","slide"],
    ["أوراق جداد","من بعد جاب من الفاك ديالو وراق خرين، فيهم بالتفصيل شنو قرا فالطب خلال التكوين ديالو.","À la place d’une seule page, le programme détaillé se déplie en accordéon depuis le haut.","page"],
    ["التجربة ديالو","وزاد على هاد الوراق التجربة ديالو فألمانيا، وطلب منهم يعاودو يشوفو فالملف ديالو من جديد.","Le candidat pousse sa chemise vers le centre. Un badge rejoint les pièces universitaires.","wipe"],
    ["VG Arnsberg","المحكمة رجعات للنتائج ديال الامتحان، ولقات باللي القرارات ديال التلات مرّات كانو ولاّو نهائيين.","Balance en pied, les résultats abaissent leur plateau. Les deux piles restent à l’horizontale.","iris"],
    ["Approbation","فهاد الملف، القاضي ما لقاش شي استثناء ينطبق عليه. المحكمة رفضات الطلب ديالو باش ياخد الرخصة.","La juge relit les pièces puis écarte la demande de licence.","shutter"],
    ["حتى المعادلة","وكان طالب منهم إلا ما عطاوهش الرخصة، على الأقل يعترفو ليه بالمعادلة، وحتى هاد الطلب ترفض.","Deux chemises côte à côte se referment devant le candidat. Resserrement sur ses yeux.","cut"],
    ["2023","فألفين وتلاتة وعشرين، النتائج كانت نهائية، أما الحكم كان باقي يقدر يطلب يستأنفو. ما تأكّدناش شنو وقع من بعد.","Une serrure retient les trois plis. Le jugement reste dans une chemise ouverte de l’autre côté.","page"]
  ],
  draw(s,p,A){
    const {scene,actor,prop,desk,group,cam,word,path,line,seq,rect,circle,e,I,W,Y,H,P}=A;
    const letter=(i,x,y,k,a,marked=1)=>group(x,y,k,a,
      rect(-125,-81,250,162,W,6)+path("M-122 -78 L0 21 L122 -78",P,4)+
      line("M-122 77 L-33 -6 M122 77 L33 -6",4)+circle(0,7,48,Y)+word(String(i+1),0,29,60)+
      line("M71 23 l37 39 M108 23 l-37 39",8,I,marked));
    const degree=(x,y,k,a)=>group(x,y,k,a,rect(-169,-119,338,238,W,6)+rect(-152,-101,304,202,P)+
      line("M-86 -64 H86 M-116 -19 H102 M-116 14 H17 M-116 49 H17",6)+
      path("M63 40 l-19 96 34 -24 31 24 -7 -99Z",H)+circle(81,43,42,Y)+circle(81,43,28,"none"));
    const flap=(x,y,k)=>group(x,y,k,0,path("M-318 -97 H-93 L-65 -65 H315 L291 142 H-299Z",Y,6)+
      rect(-188,-6,376,79,W)+line("M-144 19 H91 M-144 46 H132",5));
    function scales(){
      const angle=-4-12*e(.32,.91);
      const rise=293*Math.sin(angle*Math.PI/180);
      const span=293*Math.cos(angle*Math.PI/180);
      const tray=(side,contents)=>group(side*span,side*rise,1,0,
        line("M-164 329 L0 0 L164 329",6)+contents+path("M-184 328 H184 Q149 399 0 399 Q-149 399 -184 328Z",Y,6));
      return group(540,730,.95,0,
        path("M-33 594 L-8 -123 Q0 -159 8 -123 L33 594Z",H,7)+rect(-132,577,264,44,W,6)+
        group(0,0,1,angle,rect(-338,-12,676,24,I,0))+circle(0,0,35,Y,6)+
        tray(-1,seq(3,i=>letter(i,0,266-i*74,.74,3*i-3)))+tray(1,degree(0,234,.76,-4)));
    }
    switch(s){
      case 0:return scene("office")+actor(0,514,711,2.4,1,"shock",{look2:[0,1]})+desk(1080)+
        seq(3,i=>letter(i,258+279*i,1215-152*(1-e(i*.18,i*.18+.32)),1.02,(i-1)*11,e(i*.19+.21,i*.19+.48)));
      case 1:return scene("clinic",2)+actor(0,328,735,2.34,1,"think",{outfit:"coat"})+
        desk(1221)+degree(715,1112-291*e(0,.66),1.19,7-13*e())+flap(710,1224,.81);
      case 2:return scene("school")+actor(0,483,692,2.05,1,"sad")+desk(1116)+
        seq(3,i=>letter(i,1167-827*e(.22*i,.22*i+.25)+i*196,1031+51*e(.22*i,.22*i+.49),1.06,12*(i-1),e(.22*i+.25,.22*i+.47)))+flap(535,1240,1.08);
      case 3:return scene("office",2)+actor(0,276,799,2.12,1,"read",{item:null,look2:[1,.34]})+
        group(742,587,1,4,seq(4,i=>group(0,i*170*e(.05,.79),1,0,rect(-178,0,356,176,i%2?P:W,5)+
          rect(-148,25,84,21,Y,0)+line("M-146 79 H144 M-146 108 H122 M-146 137 H106",5)))+degree(0,-12,.72,-8));
      case 4:return cam(499,928,1+.07*e(),scene("office",1)+actor(0,317,687,2.12,1,"reach")+desk(1112)+
        group(330+297*e(.1,.77),1155,1,3,degree(0,-102,1,-7)+flap(0,68,.93)+prop("badge",123,54,.96,8)));
      case 5:return scene("court")+scales();
      case 6:return scene("court",1)+actor(1,596,713,2.18,-1,"read")+desk(1139)+
        degree(531-207*e(.38,.93),1195,1.29,-10*e())+line("M697 1100 l151 149",16,I,e(.16,.44))+line("M848 1100 l-151 149",16,I,e(.16,.44));
      case 7:return cam(490,737,1+.13*e(),scene("office")+actor(0,504,737,2.54,-1,"sad")+desk(1140)+
        seq(2,i=>group(325+412*i,1204,.65,0,degree(0,-145+128*e(i*.32,i*.32+.54),1.15,3)+flap(0,42,1))));
      case 8:return scene("court",2)+actor(1,515,697,2.1,1,"explain")+desk(1082)+
        seq(3,i=>letter(i,247+46*i,1070+i*70,.92,9*i-9))+prop("lock",318,1256-72*e(),.95)+
        prop("folder",747,1203,1.39,3)+prop("sheet",756,1132-128*e(),.95,-5);
    }
  }
};
