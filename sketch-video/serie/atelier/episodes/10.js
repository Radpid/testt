export default {
  title:"تخطيط القلب عادي؟",
  direction:"Un rouleau de papier quadrillé entraîne le montage de gauche à droite. Au milieu, le papier remonte à contre-sens pour relire une ligne du dossier.",
  cast:[
    {name:"L’homme aux urgences",look:"man",hair:"short",hairTone:"brown",beard:"stubble",outfit:"jacket"},
    {name:"L’interniste",look:"man",hair:"bald",glasses:true,outfit:"coat"},
    {name:"Le juge",look:"oldman",hair:"short",beard:"short",outfit:"robe"}
  ],
  beats:[
    ["الغد ليه","$hook","Le tracé traverse le cadre, du visage de l’interniste à celui du patient.","cut"],
    ["المستعجلات","نرجعو لنهار قبل. السيد ملي جا للمستعجلات، كان كيشكي من واحد الوجع فالعنق ديالو.","Le papier défile à rebours. L’homme douloureux explique ce qui l’amène.","slide"],
    ["EKG","شاف طبيب ديال الطب الباطني التخطيط ديال القلب، وبان ليه عادي. شنو كتبوا فالتشخيص؟","Le médecin baisse les yeux sur le papier. La caméra suit le tracé.","iris"],
    ["وجع العنق","وجع فالعنق. صيفطوه لدارو، والغد ليه طاح تما. واحد الشريان ديال القلب كان مسدود.","Le cadre passe au salon. Le papier s’immobilise en même temps que le plan descend.","wipe"],
    ["الملف","ولكن إلا رجعنا للملف، غادي نلقاو فيه واحد المعلومة أخرى. حتى صدرو كان كيضرّو مرّة مرّة.","Le quadrillage recule puis soulève la page du dossier, révélant la mention du thorax.","page"],
    ["وقت الدخول","واش ملي وصل قال ليهم عندو وجع حاد فصدرو فديك الساعة؟ هادي ما تبتاتش عند المحكمة.","Une horloge en contrechamp. Le juge relit le dossier.","shutter"],
    ["Troponin","فهاد الحالة التخطيط بوحدو ما كانش كافي. من الحوايج اللي شدّات عليهم المحكمة، ما داروش تحليل التروبونين أول مرّة.","Un emplacement de tube reste vide sur le papier à côté de l’interniste.","wipe"],
    ["من بعد","ملي وقف ليه القلب تضرّر ليه الدماغ. والوفاة ديالو كانت عاد من بعد بسنين.","Le défilement ralentit. Les pages du calendrier se détachent devant le portrait de l’homme.","cut"],
    ["التعويض","المحكمة حكمات للورثة بمية ألف أورو على المعاناة، وزادت عليها كتر من تنين وربعين ألف أورو ديال الخسائر المادية.","Le papier devient le relevé des deux sommes. Les centimes apparaissent sur la seconde ligne.","page"]
  ],
  draw(s,p,A) {
    const {scene,actor,desk,prop,cam,word,rect,line,circle,seq,group,e,pulse,I,W,G,Y}=A;
    const run=e(.04,.9);
    const strip=(y,travel,k=1,angle=0)=>group(540,y,k,angle,
      rect(-1320,-125,2640,250,W,5,0)+
      group((travel%200)-200,0,1,0,
        seq(75,i=>line('M'+(-720+i*25)+' -125v250',i%4?1:2.6,G))+
        seq(9,i=>line('M-850 '+(-100+25*i)+'h2100',1,G))+
        seq(10,i=>group(-740+200*i,0,1,0,line('M0 19h23q14 -19 25 0h18l10 14 12 -111 12 141 11 -44h17q22 -45 43 0h29',6)))));
    const sheet=()=>group(539,861,1,-4,
      rect(-366,-405,732,810,W,6,16)+rect(-303,-312,145,35,I,0)+
      seq(6,i=>rect(-303,-222+i*78,515+i%2*81,14,G,0))+
      rect(-307,225,607*run,96,Y,0)+word('Brustschmerzen',0,295,60));
    switch(s){
      case 0:return scene('clinic')+actor(1,244,706,2.1,1,'hold')+actor(0,836,716,1.94,-1,p<.52?'listen':'think')+strip(1234,559*p,1,-6);
      case 1:return scene('corridor')+actor(0,405,740,2.89,1,'speak',{expr:'pain',headTilt:-8})+
        group(236,960,1+.11*pulse(),0,line('M-71 -68L-14 -36M-87 -2L-30 4M-68 57L-15 39',12,Y))+
        strip(1330,-580*p,.94,4);
      case 2:return cam(545,1004,1+.15*run,scene('clinic',2)+actor(1,592,700,2.6,-1,'think',{look2:[0,1]})+strip(1159,313*p,1.34));
      case 3:return scene('home')+actor(0,375+125*e(0,.46),724+396*e(.53,.87),2.1,1,p<.49?'walk':'sad',{expr:'pain'})+
        strip(1266,345*e(0,.5),1,-3);
      case 4:return scene('office')+sheet()+strip(998+581*e(.1,.6),-401*run,1.12,-6);
      case 5:return scene('court')+prop('clock',228,641,1.22)+actor(2,741,733,2.39,-1,'read')+desk(1230)+prop('folder',326,1319,1.16,7);
      case 6:return scene('lab')+actor(1,312,761,2.54,1,'think')+
        group(785,927,1.14,9,rect(-122,-216,244,425,W,5,28)+
          line('M-46 -117v208a46 46 0 0 0 92 0v-208M-64 -117h128v-41h-128Z',6,G)+
          line('M-81 85L81 -83',17,I,run))+strip(1314,138*p,.95);
      case 7:return scene('home',2)+actor(0,341,767,2.45,1,'idle',{expr:'calm'})+prop('calendar',782,777,1.16)+
        seq(5,i=>{const f=e(i*.12,.5+i*.12);return group(783+82*Math.sin(f*6),782+552*f,.84,96*f,
          rect(-99,-80,198,160,W,4)+seq(3,j=>rect(-74,-54+j*39,148,12,G,0)),1-f)})+
        strip(1312,265*e(0,.74),1);
      case 8:return scene('court',1)+actor(2,540,687,2.12,1,'explain')+desk(1011)+
        group(538,1209,1,-2,rect(-391,-170,782,340,W,5,0)+rect(-334,-118,669*e(.05,.4),97,Y,0)+
          word('100.000 €',0,-43,80)+line('M-310 9h620',3,G)+group(0,0,1,0,word('+ 42.892,85 €',0,103,71),e(.33,.66)));
    }
  }
}
