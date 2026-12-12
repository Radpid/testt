export default {
  title:"ربع ساعة فالتليفون",
  direction:"Le fil d’un combiné dessine un quart de cadran. Après le raccrochage, la même courbe se dédouble sous les stylos des parents.",
  cast:[
    {name:"Le père",look:"man",hair:"shortcurly",beard:"stubble",hairTone:"brown",outfit:"jacket"},
    {name:"L’anesthésiste",look:"man",hair:"short",glasses:true,beard:"none",outfit:"coat"},
    {name:"La mère",look:"woman",hair:"longwave",hairTone:"brown",outfit:"sweater"}
  ],
  beats:[
    ["تلات سيمانات","$hook","Dans le berceau, la petite dort. Le fil du combiné rejoint son père en arrière-plan.","iris"],
    ["قبل العملية","البنيتة كانت خاصّها عملية على الفتق. قبل العملية بيومين، باها هضر مع طبيب التخدير فالتليفون.","Champ partagé entre le père et l’anesthésiste. Le fil traverse la cloison.","slide"],
    ["ربع ساعة","الطبيب بقى كيشرح للأب المخاطر ديال التخدير. شحال دازت فهاد المكالمة؟ تقريبا ربع ساعة، وتسدّ التليفون.","Le cadran se colore sur un quart de tour. Le combiné se repose au bout du mouvement.","shutter"],
    ["التخدير","وقعات مضاعفات ديال التخدير، وبقاو عند البنيتة آثار خطيرة. ومن تما جا النقاش على داك الشرح.","Dans la chambre, les parents regardent vers le berceau. Ralentissement sur leurs regards.","cut"],
    ["الشرح","واش الطريقة اللي تشرحات بيها المخاطر كانت كافية؟ باش نفهمو الجواب، خاصّنا نرجعو لصباح العملية.","Le fil se rembobine et dévoile une deuxième scène, le matin de l’intervention.","wipe"],
    ["بجوج","طبيب التخدير كان شارط على الأب والأم يجيو بجوج داك الصباح، باش يقدرو يسولوه على اللي بغاو.","Les deux parents entrent ensemble dans le champ du médecin. Il se tourne vers eux.","slide"],
    ["التوقيع","وفعلا، الأب والأم بجوج وقّعو تما فالسبيطار. يعني فالتليفون كان الشرح، والتوقيع كان ملي حضرو.","Vue de dessus. Deux pointes de stylo tracent chacune un paraphe à l’hôpital.","page"],
    ["BGH","المحكمة الفيدرالية خدات هادشي بعين الاعتبار، وزيد عليه أن العملية اعتبراتها بسيطة. ورفضات الطعن فهاد القضية.","La feuille doublement signée se glisse dans le dossier. Le combiné reste sur son socle.","cut"],
    ["2010","هاد الحكم ديال ألفين وعشرة، بهاد الظروف ديال هاد البنيتة. ماشي أي مكالمة تقدر تعوّض الهضرة وجها لوجه.","Dernier retour sur le médecin face aux deux parents. Le fil s’efface devant les deux signatures.","iris"]
  ],
  draw(s,p,A) {
    const {actor,scene,desk,prop,rect,path,line,circle,word,seq,group,e,pulse,t,Y,I,W,P,H,G}=A;
    const q=e(.06,.89);
    const baby=(x,y,k)=>group(x,y,k,-9,rect(-122,-232,244,464,P,7,111)+
      group(0,-95+2.7*Math.sin(t*2),1,-7,circle(0,0,89,W,6)+line("M-55 -4 q16 15 31 0 M22 -4 q16 15 31 0 M-9 36 q12 5 20 -1 M-17 -71 q37 31 26 -6",5))+
      path("M-122 -79 Q-25 46 120 86 Q113 231 -4 230 Q-132 226 -122 -79Z",H,5)+
      path("M122 -78 Q68 31 -109 118 Q-68 259 54 216 Q142 184 122 -78Z",P,5)+
      line("M109 -10 Q40 88 -85 139",12,Y));
    const phone=(x,y,k,a)=>group(x,y,k,a,path("M-192 55 Q-240 30 -181 -52 Q-105 -114 110 -83 Q210 -68 214 21 Q211 59 176 64 L107 60 Q81 41 98 -16 Q-9 -48 -97 -14 Q-88 61 -116 62Z",I,5)+
      line("M-187 26 L-135 35 M131 34 L185 31",8,Y));
    const dial=(x,y,k,f)=>group(x,y,k,0,circle(0,0,224,W,7)+
      path("M0 0 V-201 A201 201 0 0 1 "+(201*Math.sin(f*Math.PI/2))+" "+(-201*Math.cos(f*Math.PI/2))+"Z",Y,0)+
      seq(12,i=>group(0,0,1,30*i,line("M0 -196 v27",7)))+group(0,0,1,90*f,line("M0 0 V-156",10))+circle(0,0,12,I));
    const sign=(x,y,k,a,b)=>group(x,y,k,0,rect(-309,-389,618,778,W,7)+prop("cross",0,-281,.65)+
      line("M-238 -141 H239 M-238 -79 H192 M-238 -17 H236 M-238 45 H203 M-238 196 H80 M-238 324 H80",6,G)+
      seq(2,i=>{
        const f=i?b:a;
        return group(-215,i?286:157,1,0,
          line(i?"M0 4 Q80 -104 48 -7 Q33 41 101 -20 L88 12 L169 -12 L149 4 L225 0":"M0 0 Q122 -98 65 -9 Q11 47 141 -10 L117 10 L225 0",6,I,f)+
          prop("pen",50+225*f,-86-23*Math.sin(f*12)*(1-f),.85,30));
      }));
    const together=()=>actor(0,171+40*q,757,1.76,1,"listen")+actor(2,469+19*q,710,1.73,1,"listen")+actor(1,883,729,1.87,-1,"speak");
    switch(s) {
      case 0: return scene("home")+actor(0,742,723,2.38,-1,"phone")+desk(1272)+
        line("M105 1492 C138 1067 727 1358 673 974",10,I,q)+group(318,1032,1,-7,rect(-221,-331,442,657,H,8,105)+baby(0,0,1.22));
      case 1: return scene("clinic")+rect(0,405,526,1035,P,0)+line("M526 391 V1447",8)+actor(0,226,697,2.05,1,"phone",{talk:0,expr:"focused"})+
        actor(1,837,706,2.06,-1,"phone")+line("M358 790 C450 1251 609 1287 707 791",8,Y,q);
      case 2: return scene("office")+dial(540,730,1.13,e(.08,.72))+desk(1289)+rect(283,1180,517,174,H,8,40)+
        phone(540,1054+149*e(.7,.95),1.33,-16*(1-e(.63,.95)));
      case 3: return scene("ward")+actor(0,361,692,2.16,1,"sad")+actor(2,749,741,2.02,-1,"sad")+
        rect(94,1177,892,305,P,9,65)+baby(542,1242,.74)+rect(102,1311,874,145,H,8,36);
      case 4: return scene("clinic")+dial(540,857,1.47,1-q)+
        line("M158 1250 C760 1603 1108 841 682 553",14,I,1-q)+phone(290-576*q,1247,1,15);
      case 5: return scene("clinic",2)+together()+desk(1188)+prop("sheet",532,1233,1.27,8);
      case 6: return scene("office")+sign(535,902,1.13,e(.04,.44),e(.47,.91));
      case 7: return scene("court")+sign(370,816+267*q,.8,1,1)+prop("folder",368,1218,2.22)+
        rect(677,1174,320,116,H,6,26)+phone(835,1178,.87,0);
      case 8: return scene("clinic",2)+together()+desk(1170)+line("M43 1091 Q383 817 513 1120 T1010 1036",11,Y,1-q)+sign(525,1078+83*q,.63,1,1);
    }
  }
};
