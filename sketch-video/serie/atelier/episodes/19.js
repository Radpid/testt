export default {
  title:"شنو كان فالشرح؟",
  direction:"Le paraphe rassure puis devient un cercle sur un schéma de hanche. Contrechamp sur le témoin et sur les deux débiteurs de l’indemnité.",
  cast: [
    {name:"La patiente",look:"woman",hair:"longwave",hairTone:"blond",outfit:"jacket"},
    {name:"Le médecin en formation",look:"man",hair:"short",glasses:true,outfit:"coat",hairTone:"blond",beard:"none"},
    {name:"Le chirurgien senior",look:"man",hair:"crown",beard:"moustache",outfit:"scrubs"}
  ],
  beats:[
    ["20.000 €","$hook","La signature se trace au bas du formulaire, la patiente relève les yeux.","iris"],
    ["مفصل الفخذ","كانو غادي يبدّلو ليها المفصل ديال الفخذ. واللي تكلف يشرح ليها العملية طبيب باقي كيتكوّن.","Champ à deux, le schéma s’intercale sur la table de consultation.","slide"],
    ["باقي جديد","هاد الطبيب حتى تلت سيمانات ما كمّلهاش فهاد البلاصة، وعمرو ما شارك فشي عملية من هاد النوع.","Resserrement sur le jeune médecin et son calendrier.","cut"],
    ["الإمضا","الورقة كانو فيها حتى ملاحظات مكتوبين باليد، والمريضة وقّعات. من بعد عملية أخرى رجعات هضرات على داك الشرح.","Plongée, les annotations et la signature s’inscrivent à deux endroits distincts.","page"],
    ["فين المشكل؟","المحكمة ما لقات حتى غلط تقني فالعملية. ولكن عند هاد السيدة المفصل ما تكوّنش كيف ما خاصّو.","Le dossier pivote vers le détail du schéma de hanche, la zone concernée s’éclaire.","shutter"],
    ["Dysplasie","هاد المشكل عندو مخاطر خاصّين بحالتها. ما كانش الدليل الكافي بلّي تشرحو ليها، واخّا كانت موقّعة.","Le cercle de la hanche passe sur le formulaire et se vide.","wipe"],
    ["غير شاهد","والطبيب اللي شرح ليها؟ فهاد القضية كان غير شاهد. ماشي هو اللي تحكم عليه يخلّص.","Le jeune médecin témoigne derrière la barre, sans formulaire devant lui.","cut"],
    ["التعويض","الجرّاح المسؤول والكلينيك بجوج تحكم عليهم يخلّصو ليها عشرين ألف أورو على المعاناة ديالها، فالمجموع.","Le chirurgien et la clinique sont réunis par une seule accolade face à la patiente.","slide"],
    ["شنو تشرح؟","المحكمة ما سمحاتش بالطعن بالنقض، وما تأكّدناش واش الحكم نهائي. الإمضا بوحدها ما كتبيّنش شنو تشرح للمريض.","Retour à la consultation, le schéma vient au premier plan sur le formulaire.","iris"]
  ],
  draw(s,p,A) {
    const {actor,scene,desk,prop,rect,path,line,circle,Y,W,I,G,H,e,cam,group,seq}=A
    const form=(x,y,k,r)=>group(x,y,k,r,rect(-309,-389,618,778,W,6,9)
      +rect(-250,-330,307,45,I)+seq(6,i=>line("M-247 "+(i*53-214)+"h"+(i%3===0?335:480),7,G))
      +line("M-221 178Q-194 117 -161 158T-96 142T-11 177L51 160M89 143L110 163L160 123",5,I,s===3?e(.01,.36):1)
      +line("M-235 321H229",4)+line("M-100 285Q-8 140 -32 272Q-74 388 71 252Q41 317 156 260L88 290H231",7,I,s===3?e(.53,.87):e(.07,.62)))
    const film=(x,y,k,r,focus)=>group(x,y,k,r,rect(-250,-282,500,564,I,6,22)
      +path("M-184 -195Q-52 -286 56 -215Q119 -175 106 -113L76 -86Q46 -70 40 -22Q-77 -66 -107 24L-178 61Q-123 -63 -185 -109Q-226 -157 -184 -195Z",W,4)
      +path("M-68 5C-21 -48 42 -20 36 41L105 87Q126 51 149 80Q173 118 139 177L128 241H61L73 170Q78 141 8 85C-51 108 -115 55 -68 5Z",W,5)
      +line("M-127 28A108 108 0 1 1 -126 39",15,Y,focus))
    const clinic=group(768,716,.95,0,rect(-150,-187,300,374,W,6,7)+rect(-27,-160,54,143,Y)+rect(-71,-115,142,54,Y)
      +seq(6,i=>rect(-119+i%3*89,12+Math.floor(i/3)*86,52,61,H,4,0)))
    switch(s){
      case 0:return scene("office")+actor(0,345,680,2.44,1,p<.46?"listen":"shock",{look2:[1,1-e(.3,.56)]})
        +desk(1170)+form(692,1015,.82,8)+prop("pen",591+260*e(.07,.62),1150-65*e(.63,.9),.91,7)
      case 1:return scene("clinic",2)+actor(1,270,693,2,1,"explain")+actor(0,795,701,2,-1,"listen")+desk(1179)+film(553,1171,.71,5-9*p,0)
      case 2:return cam(531,792,1+.11*e(),scene("clinic")+actor(1,431,768,2.96,1,"think")+desk(1289)+prop("calendar",755,1161,1.3,-7))
      case 3:return scene("office")+form(535,914,1.12,-4+6*p)
      case 4:return scene("lab")+film(540,913,1.37+.19*e(),-4+6*e(),e(.36,.88))
      case 5:return scene("office")+form(655,927,.94,6)+film(324,845,.83- .21*e(),-8,1)
        +line("M467 967Q500 841 683 873Q868 895 832 1042Q773 1182 579 1108Q434 1068 467 967",18,Y,e(.22,.91))
      case 6:return cam(482,896,1+.12*p,scene("court",1)+actor(1,518,753,2.58,1,"speak",{outfit:"jacket"})+desk(1151))
      case 7:return scene("court")+actor(2,327,641,1.73,1,"listen")+desk(907)+clinic
        +line("M201 923V972H470L540 1024L610 972H919V923",14,I,e(.05,.81))+actor(0,542,1218,1.88,-1,"listen",{look2:[0,-1]})+desk(1397)
      case 8:return scene("clinic")+actor(0,294,718,2.28,1,"listen")+actor(1,809,699,2.18,-1,"speak")
        +desk(1181)+form(506,1200,.65,-9)+film(623,1280-206*e(),.78,8-6*p,1)
    }
  }
}
