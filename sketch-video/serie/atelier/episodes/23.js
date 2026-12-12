export default {
  title:"كلية لباها",
  direction:"Un motif de rein passe des mains de la fille au dossier du père. À rebours, le risque inscrit dans le dossier du père voyage dans l’autre sens, vers la décision de la donneuse.",
  cast:[
    {name:"La donneuse",look:"woman",hair:"shortcurly",outfit:"casual",hairTone:"brown"},
    {name:"Le père",look:"oldman",hair:"bald",beard:"moustache",hairTone:"grey",outfit:"sweater",glasses:true},
    {name:"Le corps médical",look:"woman",hair:"bob",outfit:"coat",glasses:true}
  ],
  beats:[
    ["خمس سنين","$hook","Entre les deux visages, un rein illustré franchit la distance puis perd sa couleur.","iris"],
    ["2009","نرجعو لألفين وتسعود، النهار اللي هاد السيدة تبرّعات لباها بكلية من كليواتها. عندنا هنا جوج ديال الملفات.","Les dossiers s’ouvrent côte à côte sous les deux visages.","page"],
    ["الملف ديال باها","نبداو بالملف ديال الأب. الحالة الصحية ديالو كانت كتزيد من احتمال أن الكلية اللي غادي تتزرع ليه تحبس.","Le dossier du père se rapproche. Une ligne jaune révèle le risque associé au greffon.","slide"],
    ["والبنت؟","دابا نرجعو للبنت. حتى هي قبل ما تقرّر تعطيه الكلية، كان من حقّها تعرف بهاد الخطر اللي عند باها.","Le trait part du dossier du père pour rejoindre celui de sa fille.","wipe"],
    ["قبل التبرّع","هاد الخطر ما تشرحش ليها كيف ما خاصّو. وزيد عليها، التحاليل ديال الكلاوي ديالها حتى هي كانو فالحدّ التحتاني.","Retour à l’entretien. Le dossier de la donneuse remonte au premier plan.","cut"],
    ["Mai 2014","فماي ديال ألفين وربعتاش، الكلية اللي تزرعات عند الأب حبسات. والملف وصل حتى للمحكمة الفيدرالية.","La caméra rejoint le père. Le même dessin revient sans aplat jaune.","shutter"],
    ["BGH","واش نقدروا نقولو واخّا كون شرحنا ليها، كانت غادي تعطيه الكلية على أي حال؟ فهاد التبرّع، المحكمة ما قبلاتش هاد الافتراض.","Une signature hypothétique en pointillé disparaît du dossier de la donneuse.","cut"],
    ["المسؤولية","المحكمة ثبّتات المسؤولية ورجّعات الملف باش يتقيّم الضرر. شحال تحدّد من بعد فالتعويض، ما تأكّدناش منّو.","Les dossiers repartent ensemble depuis la barre du tribunal.","slide"],
    ["قبل القرار","والأعراض اللي حكات عليها ما ننسبوهاش مباشرة للتبرّع. اللي مهم، حتى فرص نجاح الزرع عند باها كاتهمّها فقرارها.","Les deux visages reviennent. Le trait s’arrête devant la donneuse, au centre du dernier plan.","iris"]
  ],
  draw(s,p,A) {
    const {scene,actor,desk,prop,rect,path,line,circle,Y,W,I,G,H,e,group,seq,cam}=A
    const kidney=(x,y,k,f=1,r=0)=>group(x,y,k,r,
      line("M-12 -6C39 -42 63 23 85 11M-28 13C53 24 31 137 54 151",12)
      +path("M48 -58C94 -102 34 -167 -43 -134C-143 -86 -140 78 -69 121C-19 159 50 126 36 79C25 39 -33 32 -9 -6Q6 -29 48 -58Z",W,8)
      +group(0,0,1,0,path("M48 -58C94 -102 34 -167 -43 -134C-143 -86 -140 78 -69 121C-19 159 50 126 36 79C25 39 -33 32 -9 -6Q6 -29 48 -58Z",Y,8),f)
      +line("M-76 -49Q-48 -94 -1 -98",9,W))
    const record=(x,y,k,r,patient,hl)=>group(x,y,k,r,
      path("M-186 224V-212H-60L-26 -252H181V224Z",patient?H:Y,6)
      +rect(-170,-200,338,404,W,5,4)
      +(patient?kidney(-69,-103,.42,1,-11):prop("heart",-75,-98,.57))
      +line("M8 -134H118M8 -93H94",9)+line("M-132 57H128",35,Y,hl)
      +seq(4,i=>line("M-128 "+(9+48*i)+"h"+(i===3?164:247),6,I)))
    const both=(look)=>actor(0,283,682,2.14,1,look)+actor(1,797,711,1.98,-1,"listen")
    switch(s){
      case 0:return scene("home",1)+both("speak")+desk(1192)+kidney(325+453*e(0,.68),1126-112*Math.sin(p*Math.PI),1.27,1-e(.64,.99),13-30*p)
      case 1:return scene("office",2)+both("listen")+desk(1122)
        +record(510-203*e(),1144,.96,-7*e(),false,0)+record(570+202*e(),1144,.96,7*e(),true,0)
      case 2:return scene("care")+actor(1,324,677,2.28,1,"think")+record(684,970,1.28+.18*e(),6,true,e(.41,.89))
      case 3:return scene("office",2)+both("think")+desk(1112)
        +record(308,1121,.95,0,false,0)+record(769,1121,.95,0,true,1)
        +line("M"+(893-460*e(.08,.81))+" 1175h-251",32,Y)
        +line("M"+(886-460*e(.08,.81))+" 1175h-236",6,I)
      case 4:return scene("clinic",2)+actor(2,764,696,1.96,-1,"explain")+actor(0,279,701,2.07,1,"listen")
        +desk(1118)+record(483,1302-196*e(),1.1,-4,false,0)
      case 5:return cam(576,823,1+.07*e(),scene("care")+actor(1,478,725,2.58,1,"sad")+desk(1151)+kidney(736,1101,1.39,0,-12))
      case 6:return scene("court")+actor(0,294,720,2.3,1,"think")+record(704,902,1.29,3,false,0)
        +group(0,0,1,0,'<path d="M578 1121Q704 1042 655 1097T758 1080Q730 1141 863 1081" stroke="'+I+'" stroke-width="9" stroke-dasharray="14 14" fill="none"/>',1-e(.38,.87))
      case 7:return scene("court",1)+prop("scale",535,767,1.45,-4+7*e())+desk(1121)
        +record(285+167*e(),1170,.92,-13,false,1)+record(781-121*e(),1143,.92,13,true,1)
      case 8:return cam(345,792,1+.14*e(),scene("home",1)+both("nod")+desk(1170)+record(748,1164,.84,0,true,1)
        +line("M606 1211Q319 1265 317 990L281 1058M317 990L364 1050",15,Y,e(.04,.91)))
    }
  }
}
