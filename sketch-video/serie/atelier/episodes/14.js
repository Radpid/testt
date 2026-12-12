export default {
  title:"حتى النهار حيدوه",
  direction:"Un planning mural ouvre et clôt le récit. Deux lunes changent de ligne, une gomme emporte tous les soleils. La lumière revient une case après l’autre.",
  cast: [
    {name:"L’infirmière",look:"woman",hair:"bob",hairTone:"dark",glasses:true,outfit:"scrubs"},
    {name:"Une collègue",look:"woman",hair:"ponytail",hairTone:"blond",outfit:"scrubs"},
    {name:"Médecine du travail",look:"man",hair:"short",beard:"short",outfit:"coat"},
    {name:"La juge",look:"oldwoman",hair:"longwave",glasses:true,outfit:"robe",hairTone:"blond"}
  ],
  beats:[
    ["ليل ونهار","$hook","La ligne de l’infirmière sur le planning s’efface d’un coup. Elle lève les yeux.","wipe"],
    ["جوج ڭاردات","هاد الممرضة كانت كتبدّل مع صحابها فالخدمة الڭاردات ديال الليل، جوج فالشهر فالمتوسط. وعلاش؟","Vue frontale du planning. Deux lunes échangent leur place avec deux soleils en arcs opposés.","slide"],
    ["الدوا","الدوا اللي كتاخد كينعّسها. وطبّ الشغل أكّد باللي ما بقاتش تقدر تشدّ الڭارد بالليل.","Dans le cabinet, la lumière d’un croissant s’atténue au-dessus du médecin qui explique.","iris"],
    ["من بعد الصباح","واحد النهار سالات الخدمة ديال الصباح، والإدارة صيفطاتها لدارها. حتى فالنهار ما بقاوش كيخدموها.","Elle traverse le couloir, le planning vide reste accroché derrière elle.","cut"],
    ["بالكتابة","هي كتبات ليهم باللي راه باقية واجدة تخدم فأي وقت آخر، غير الليل اللي ما قادّاش عليه.","À la maison, un soleil de papier se replie sur sa lettre.","page"],
    ["محكمة الشغل","السبيطار طعن فالحكم، والمحكمة الفيدرالية ديال الشغل رفضات الطعن ديالو. عندها الحق تخدم بلا ليالي.","La juge replace le premier soleil sur le tableau de service.","shutter"],
    ["الأجرة","وزيد عليها تسعود لاف وستمية وخمسة وستين أورو وستاش سنتيم ديال الصالير اللي بقا ليها، قبل الاقتطاعات.","Le bulletin de salaire apparaît sous le regard de l’infirmière. Le montant brut se souligne.","wipe"],
    ["اللي غادي يتنقص","من هاد المبلغ كيتنقصو تلات لاف وخمسمية وخمسة وعشرين أورو وخمسة وتسعين سنتيم ديال التعويض على البطالة.","La déduction vient se ranger sous le montant brut, dans la même colonne.","cut"],
    ["فحالتها هي","علاش فحالتها هي؟ كانت قادّة تدير خدمتها كاملة، وتكمّل سوايعها، وكان ممكن ينظّمو الخدمة بهاد الطريقة.","Les soleils repeuplent la première ligne, devant les deux collègues.","slide"]
  ],
  draw(s,p,A) {
    const {scene,actor,desk,prop,word,path,line,rect,circle,seq,group,e,pulse,I,Y,W,G,P}=A;
    const sun=(x,y,k=1)=>group(x,y,k,25*p,
      seq(8,i=>group(0,0,1,45*i,line('M0 -43V-32',6)))+circle(0,0,23,Y,4));
    const moon=(x,y,k=1)=>group(x,y,k,-9+14*pulse(),path('M28 -34C-2 -41 -35 -25 -34 4S4 57 39 22C-1 35 -17 -18 28 -34Z',I,4));
    const grid=(x,y,k,mode)=>group(x,y,k,0,
      rect(-433,-218,866,436,P,6,14)+rect(-402,-174,804,347,W,4,0)+rect(-402,-173,89,345,Y,3,0)+
      seq(3,i=>circle(-357,-115+i*115,23,i===0?I:W))+
      seq(5,i=>line('M'+(-312+i*143)+' -174v347',3,G))+line('M-402 -58h804M-402 57h804',4,G)+
      seq(5,i=>{
        const X=-241+i*143,swap=i===1||i===4,f=mode==='swap'&&swap?e(.06,.89):1;
        return group(X,0,1,0,
          (mode==='empty'?'':group(0,0,1,0,sun(44*Math.sin(Math.PI*f),-115*f),
            mode==='fill'?e(i*.14,.38+i*.14):mode==='erase'?1-e(i*.135,.28+i*.135):1))+
          (swap?moon(-44*Math.sin(Math.PI*f),-115*(1-f)):sun(0,0))+
          (i===2?moon(0,115):sun(0,115)));
      })+
      (mode==='erase'?group(-366+787*e(0,.84),-119,1,18,rect(-69,-77,138,154,G,5)+rect(-69,14,138,64,Y,4),1-e(.77,1)):''));
    const pay=(diff)=>scene('office')+actor(0,455,676,2.24,1,'read')+desk(1058)+
      group(538,1204,1,-2,rect(-362,-188,724,376,W,6)+word('Brutto',-213,-102,43)+
        word('9.665,16 €',0,-2,76)+line('M-260 20H260',11,Y,diff?1:e(.25,.91))+
        (diff?group(0,0,1,0,word('− 3.525,95 €',0,124,70),e(.08,.72)):''));
    switch(s){
      case 0:return scene('locker')+grid(540,651,.97,'erase')+actor(0,491,1081,2.25,1,'shock',{look2:[0,-1]});
      case 1:return scene('night')+grid(540,873,1.04,'swap');
      case 2:return scene('clinic')+moon(520,510,1.65-.69*e())+actor(2,259,756,2,1,'explain')+actor(0,809,741,2,-1,'listen');
      case 3:return scene('corridor')+grid(361,715,.66,'empty')+actor(0,387+491*e(),771,2.11,1,'walk',{expr:'sad'});
      case 4:return scene('home')+actor(0,323,762,2.5,1,'write',{outfit:'sweater'})+desk(1170)+prop('envelope',690,1260,1.55,-4)+
        sun(707,780+478*e(),2.32-1.6*e());
      case 5:return scene('court')+actor(3,580,687,2.07,-1,'explain')+desk(1020)+grid(540,1201,.82,'fill');
      case 6:return pay(false);
      case 7:return pay(true);
      case 8:return scene('locker')+grid(540,651,.97,'fill')+actor(0,268,1063,2.15,1,'speak',{expr:'smile'})+
        actor(1,805,1065,2.12,-1,'nod');
    }
  }
}
