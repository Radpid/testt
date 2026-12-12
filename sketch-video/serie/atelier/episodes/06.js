export default {
  title:"الورقة اللخرى",
  direction:"Une feuille en cache une autre. Le procès-verbal quitte la table des examinateurs et l’annexe jaune se retrouve sur le bureau des autorisations.",
  cast:[
    {name:"Le médecin",look:"man",hair:"short",hairTone:"dark",beard:"stubble",glasses:true,outfit:"jacket"},
    {name:"Le jury",look:"oldwoman",hair:"bun",glasses:true,outfit:"suit"},
    {name:"L’administration",look:"woman",hair:"bob",hairTone:"brown",outfit:"jacket"},
    {name:"Le juge",look:"man",hair:"shortcurly",hairTone:"grey",outfit:"robe"}
  ],
  beats:[
    ["جوج شهور","$hook","La feuille de résultats s’efface devant le médecin. Une pièce jaune demeure.","page"],
    ["Berufserlaubnis","هاد الطبيب كان عندو واحد الرخصة مؤقّتة، اللي كتعطيه الحق يخدم طبيب فألمانيا لواحد المدّة.","Au cabinet, la pièce blanche et son sceau sont encore intacts.","iris"],
    ["02. Mai","نهار جوج فماي، دوز الامتحان اللي كيشوفو فيه شنو عارف فالطب. ما نجحش فيه.","Panoramique de l’examinatrice vers le candidat. Une croix se trace sur le résultat.","slide"],
    ["Kenntnisprüfung","إلا بقينا غير مع النتيجة، غادي تفوتنا واحد الورقة خرى. اللجنة زادتها مع المحضر ديال الامتحان.","La première page glisse à gauche. Un trombone retient l’annexe, désormais seule au centre.","cut"],
    ["المحضر","فديك الورقة، اللجنة شرحات فين بان ليها عندو نقص كبير، وعلاش يقدر يكون خطر على المرضى.","L’examinatrice baisse les yeux, les lignes de l’annexe se soulignent l’une après l’autre.","wipe"],
    ["05. Juli","الإدارة شافت هادشي، ونهار خمسة فيوليوز سحبات ليه الرخصة المؤقّتة ديالو. والقرار كيتطبّق من ديك الساعة.","Même page, autre bureau. La licence ressort barrée du classeur.","slide"],
    ["VG Augsburg","الطبيب بغا يوقّف تنفيذ القرار دابا. وحتى إلا خدم تحت المراقبة، ولا فمصلحة ديال الترويض؟","La demande arrive devant le juge. En contrechamp le médecin attend.","shutter"],
    ["الجواب","حتى هاد الاحتمالات شافتها المحكمة، ورفضات الطلب المستعجل. فداك الوقت، المحكمة مازال ما حكماتش فالدعوى على القرار براسو.","Le dossier du recours au fond reste ouvert devant le juge.","cut"],
    ["الورقة اللخرى","يعني ماشي كل طبيب سقط مرّة غادي يسحبو ليه الرخصة. هنا اللي فرّق هو الخطر اللي فصّلاتو اللجنة.","Dernier raccord sur l’annexe. Le résultat est repoussé tout au bord du bureau.","page"]
  ],
  draw(s,p,A) {
    const {actor,scene,desk,word,group,rect,path,line,circle,seq,prop,cam,I,G,H,Y,W,P,e,pulse}=A;
    const rows=(n,y)=>seq(n,i=>line("M-126 "+(y+i*43)+"h"+(244-i*29%75),6,I));
    const annex=(x,y,k,a)=>group(x,y,k,a,rect(-167,-225,334,450,Y,6)+
      prop("alert",0,-115,.74)+rows(5,5)+
      line("M-118 -162v-72c0 -52 59 -52 59 0v86c0 31 -38 31 -38 0v-62",8,G));
    const result=(x,y,k,a,u=1)=>group(x,y,k,a,rect(-162,-215,324,430,W,6)+
      line("M-117 -164H83",15,I)+rows(3,-107)+circle(0,100,75,P,4)+
      line("M-39 59L40 141M40 57L-42 139",13,I,u));
    const permit=(x,y,k,a,u=0)=>group(x,y,k,a,rect(-178,-224,356,448,W,6)+
      rect(-156,-205,312,408,P,3)+prop("cross",0,-130,.54)+rows(4,-51)+
      circle(78,141,42,H)+circle(78,141,29,Y)+line("M-118 157q64 -101 41 -31t88 7",5)+
      line("M-152 188L149 -185",17,I,u));
    switch(s){
      case 0:return scene("school")+actor(0,307,748,2.38,1,"shock")+
        annex(721,888,1.1,8)+result(715+589*e(.12,.77),857-98*e(),1.14,-7+36*e());
      case 1:return scene("clinic")+actor(0,317,728,2.12,1,"idle",{outfit:"coat",expr:"calm"})+
        permit(728,895,1.13,-13+17*e());
      case 2:return cam(330,741,1+.07*e(),scene("school")+actor(0,282,710,1.77,1,"listen")+
        actor(1,768,697,1.89,-1,"write")+desk(1110)+result(505,1147,.99,6,e(.42,.85)));
      case 3:return scene("office")+desk(1181)+annex(589-68*e(),894,1.72,7-9*e())+
        result(499-952*e(.16,.76),889+132*e(),1.75,-9-17*e());
      case 4:return scene("school")+actor(1,289,762,2.18,1,"write")+
        group(727,881,1.2,5,annex(0,0,1,0)+seq(3,i=>line("M-124 "+(17+i*86)+"h175",6,W,e(.1+i*.23,.3+i*.23))));
      case 5:return scene("office")+actor(2,754,694,1.93,-1,"read")+desk(1151)+
        annex(307,941,1.05,-9)+permit(448,1267-291*e(0,.41),.99,9,e(.55,.82));
      case 6:return scene("court")+actor(3,768,725,1.8,-1,"listen")+desk(1091)+
        actor(0,296,788,2.27,1,"explain",{expr:"worried"})+prop("envelope",803,1125,.88,7-19*e());
      case 7:return scene("court",1)+actor(3,519,712,2.54,1,"read")+desk(1164)+
        prop("folder",410,1221-31*e(),1.48,-7)+prop("sheet",671,1238-41*e(),1.34,11);
      case 8:return scene("school")+desk(1113)+result(385-220*e(),929,1.28,-8-11*e())+
        annex(678-94*e(),888,1.42+.2*e(),8-12*e());
    }
  }
}
