export default {
  title:"شكون علّق؟",
  direction:"Le miroir buccal du dentiste grossit trois notes puis devient la loupe qui suit l’avis. Le curseur remonte jusqu’au profil anonyme et s’arrête devant les données protégées.",
  cast:[
    {name:"Le dentiste",look:"man",hair:"short",hairTone:"blond",glasses:true,outfit:"scrubs"},
    {name:"La plateforme",look:"woman",hair:"bob",hairTone:"brown",glasses:true,outfit:"sweater"}
  ],
  beats:[
    ["تلاتة د الستّات","$hook","Le dentiste regarde l’écran. Trois notes claquent l’une après l’autre dans la fiche de son cabinet.","flash"],
    ["النقطة الخايبة","ستّة، ستّة، ستّة. فهاد السّيت الألماني، الواحد هو أحسن نقطة تقدر تاخدها، والستّة هي أكفس وحدة.","La réglette pivote sous le miroir dentaire. On passe du sourire du un à la moue du six.","shutter"],
    ["بلا سميّة","شي واحد بلا ما يبيّن سميّتو عطاه ستّة فتلاتة ديال الخانات. الطبيب اعترض، كيقول ما عمّرو داواه.","Un avatar anonyme occupe la fiche. Le miroir revient vers le visage surpris du dentiste.","iris"],
    ["الجواب","السّيت سول مول التعليق، وجاوبهم. ولكن داك الجواب بقا غير عندهم، والتعليق خلّاوه تما كيبان للناس.","Une bulle entre depuis le bord de l’écran. Un cadenas se referme dessus, les trois notes demeurent visibles.","slide"],
    ["المحكمة الفيدرالية","وصل الملف للمحكمة الفيدرالية. لغات الحكم ديال الاستئناف ورجّعات القضية باش يعاودو يشوفو فيها. ومن بعد، ما عرفناش شنو وقع.","Le pointeur devient flèche de retour et ramène le dossier à la juridiction précédente.","wipe"],
    ["كيفاش يتأكّدو؟","علاش؟ حيت كان خاص السّيت يطلب من مول التعليق يشرح ليهم بالتدقيق آش تدار ليه عند هاد الطبيب.","Un clic ouvre une bulle vide. Un tracé manuscrit en remplit les lignes sous la loupe.","iris"],
    ["فين الدليل؟","وزيد عليها يطلبو منّو شي وراق يبيّنو باللي فعلاً تعالج عندو. وداكشي اللي مسموح ليهم قانونياً يوصلوه للطبيب، يعطيوه ليه.","Le dossier traverse un filtre. Seul un extrait masqué glisse devant le dentiste.","page"],
    ["بقات السميّة","المحكمة ما قالتش باللي التعليق كذوب، وما فرضاتش عليهم يكشفو السميّة ديال اللي كتبو. طلبات منهم يتأكّدو مزيان.","Retour au profil anonyme. Le miroir s’immobilise sur le point d’interrogation.","iris"]
  ],
  draw(s,p,A){
    const {scene,actor,desk,prop,cam,word,group,rect,path,line,circle,seq,I,P,Y,W,G,H,e,pulse}=A;
    const profile=(x,y,k)=>group(x,y,k,0,circle(0,0,131,H,6)+
      circle(0,-37,55,W,6)+path("M-91 85Q0 -49 91 85Q0 154 -91 85Z",W,6)+
      rect(-68,-65,136,59,I,2)+word("?",0,-15,49,W));
    const mirror=(x,y,k,inside,rot=-12)=>group(x,y,k,rot,
      line("M77 98L208 377",45)+line("M77 98L208 377",29,G)+
      circle(0,0,151,H,5)+circle(0,0,135,W,6)+inside+line("M-103 -45Q-88 -84 -61 -94",8,G));
    const panel=(x,y,k,body)=>group(x,y,k,0,
      rect(-356,-247,731,511,H,6,25)+rect(-366,-261,732,513,W,6,23)+
      line("M-367 -176H365",5)+seq(3,i=>circle(i*44-315,-220,11,i?P:Y))+body);
    const marks=dynamic=>seq(3,i=>group(-206+206*i,24,dynamic ? .35+.65*e(.07+i*.21,.28+i*.21):1,0,
      rect(-75,-115,150,230,Y,5,21)+word("6",0,58,150)));
    const pointer=(x,y)=>group(x,y,1,0,path("M0 0L28 114L53 79L86 119L111 101L80 60L123 50Z",P,6));
    switch(s){
      case 0:return scene("clinic")+actor(0,417,705,2.38,1,"shock",{look2:[.4,1]})+desk(1120)+panel(567,1143,.97,marks(true));
      case 1:{
        const v=e(.22,.72);
        return scene("studio")+panel(534,887,1.08,
          seq(6,i=>word(String(i+1),-287+115*i,57,90))+
          line("M-294 122H293",6)+path("M280 105L306 122L280 139Z",I))+
          mirror(253+569*v,852-229*pulse(.22,.72),.87,word(v<.5?"1":"6",0,23,107)+
            line(v<.5?"M-59 46Q0 132 59 46":"M-59 87Q0 -1 59 87",9),19);
      }
      case 2:return scene("clinic",2)+actor(0,335,738,2.35,1,"stop")+
        profile(785,664,1.19)+panel(536,1200,.72,marks(false))+pointer(833-78*e(),1164-285*e());
      case 3:return scene("office")+actor(1,757,700,1.98,-1,"read")+
        group(324-480*(1-e(0,.35)),766,1,0,path("M-199 -148H189V70H-56L-148 131V70H-199Z",W,6)+
          line("M-144 -84H104M-144 -29H34",10,G)+prop("lock",92,41,e(.36,.7)))+
        desk(1174)+panel(513,1191,.75,marks(false));
      case 4:return scene("court")+desk(1109)+prop("scale",550,698,1.58)+
        line("M857 964Q569 772 212 964",18,I,e(.11,.48))+
        group(219,957,e(.39,.55),0,path("M-17 19L25 -61L73 11Z",I))+
        prop("folder",789-504*e(.43,.92),1180-113*pulse(.43,.92),1.25,8-16*e());
      case 5:return scene("office",2)+profile(538,601,.98)+panel(537,1080,1.06,
        seq(3,i=>line("M-267 "+(-88+90*i)+"q52 -35 93 0t96 -5t100 3t122 0",7,I,e(.17*i,.5+.17*i))))+
        pointer(688+98*e(),1101+141*e());
      case 6:return scene("clinic")+actor(0,743,700,2.12,-1,"listen")+desk(1103)+
        prop("sheet",259,1072,1.47,-5)+rect(491,823,44,548,H,7,21)+
        group(556+170*e(.25,.87),1141,1.27,5,prop("sheet",0,0)+rect(-71,-62,142,40,I,0)+rect(-71,12,97,30,I,0),e(.2,.52));
      case 7:return scene("clinic",1)+actor(0,323,740,2.31,1,"think")+desk(1192)+
        cam(708,891,1+.12*e(),mirror(713,837,1.28,profile(0,0,.81),-12));
    }
  }
}
