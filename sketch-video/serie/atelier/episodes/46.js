export default {
  title:"قبل ستة شهور",
  direction:"Un calendrier à anneaux sert de décor. Le pli de juillet reste fixé à sa page tandis que le dernier jour du contrat glisse en août.",
  cast: [
    {name:"L’assistante médicale",look:"woman",hair:"ponytail",hairTone:"blond",outfit:"scrubs",glasses:true},
    {name:"Un patient",look:"oldman",hair:"crown",hairTone:"grey",outfit:"casual"},
    {name:"La juge",look:"woman",hair:"short",hairTone:"brown",outfit:"robe"}
  ],
  beats:[
    ["2021","$hook","L’enveloppe frappe la page de juillet. L’assistante interrompt sa lecture et relève les yeux.","page"],
    ["1. Februar","نرجعو لألفين وواحد وعشرين. نهار اللول فشهر جوج، هاد المساعدة الطبية بدات الخدمة، وكانت كتخدم مباشرة مع المرضى.","Retour des feuillets vers février. Au comptoir, l’assistante accueille un patient.","wipe"],
    ["اللقاح","عرضو عليها تلقّح ضدّ كورونا ورفضات. فداك الوقت مازال ما كانش مفروض فالسبيطار تدلي بالوثيقة الصحية.","Le flacon est au premier plan sur le comptoir. La main de l’assistante marque le refus.","iris"],
    ["22. Juli","من بعد جاها قرار الطرد. البرا ديال الطرد مكتوب فيها تنين وعشرين فشهر سبعة.","Zoom sur le courrier. La date de juillet se retrouve sous les anneaux du calendrier.","page"],
    ["31. August","ولكن العقد ديالها كان غادي يسالي تال لواحد وتلاتين فشهر تمانية. دابا عندنا جوج تواريخ مختلفين.","La page d’août sort derrière juillet. Le pli reste sur le premier feuillet.","slide"],
    ["علاش طردوها؟","هي قالت باللي طردوها عقاب ليها حيت رفضات اللقاح، ووصلات القضية للمحكمة الفيدرالية ديال الشغل.","L’assistante s’explique au tribunal. Lent mouvement vers le dossier qu’elle porte.","cut"],
    ["BAG","المحكمة رفضات الطعن ديالها. بالنسبة للقضاة، السبب الرئيسي اللي خلاّهم يطردوها هو حماية المرضى والناس اللي خدامين معاها.","La juge lit, puis l’image revient au face-à-face de l’assistante avec un patient.","shutter"],
    ["ستة شهور","ملي توصّلات بالقرار، مازال ما كانتش كمّلات ستة شهور فالخدمة، واخّا نهار سالا العقد كانت فاتهم.","Une réglette progresse depuis février. Le pli tombe avant le seuil et août dépasse ce trait.","wipe"],
    ["قبل ما تكمّل","داكشي علاش المحكمة ما احتاجتش تبتّ واش الطرد مبرّر من الناحية الاجتماعية. اللي تحسب هنا هو وقتاش توصّلات بالقرار.","La page d’août bascule en arrière. L’assistante regarde la lettre restée au mois de juillet.","page"],
    ["فداك الوقت","هاد الملف كيخصّ هاد المساعدة فألفين وواحد وعشرين، ما نقدروش نستنتجو منّو باللي اللقاح مفروض اليوم.","Dernier retour au comptoir. Le millésime se fixe au-dessus des anneaux du calendrier.","cut"]
  ],
  draw(s,p,A){
    const {scene,actor,desk,prop,rect,path,line,circle,word,seq,group,cam,e,pulse,I,W,P,Y,H}=A;
    const date=(x,y,k,m,n,a=0)=>group(x,y,k,a,rect(-169,-173,353,381,H,6,24)+
      rect(-178,-186,350,380,W,6,24)+rect(-178,-186,350,109,Y,6,16)+
      seq(4,i=>rect(-132+i*80,-218,20,61,P,5,9))+word(m,0,-103,57,I,302)+
      word(n,0,85,157,I,266)+word("2021",0,160,50,I,214));
    const july=(x,y,k,a)=>date(x,y,k,"Juli","22",a)+group(x,y,k,a,prop("envelope",-117,227,.74,-11));
    const bottle=(x,y,k)=>group(x,y,k,0,
      path("M-47 -135 H47 V-97 Q92 -75 92 -39 V122 Q92 148 66 148 H-66 Q-92 148 -92 122 V-39 Q-92 -75 -47 -97Z",W,6)+
      rect(-63,-176,126,56,H,6,11)+rect(-91,-19,182,117,Y,5)+
      circle(0,38,28,W,5)+seq(8,i=>group(0,38,1,45*i,line("M0 -29 V-42",6)+circle(0,-44,4,I))));
    function ruler(){
      const start=146, step=111;
      return group(0,1020,1,0,
        rect(94,-88,875,166,W,5,18)+rect(start-12,-42,step*7*e(.03,.78),78,Y,0)+
        seq(7,i=>group(start+i*step,0,1,0,line("M0 -70 V-43 M0 37 V65",5)+word(["Feb","Mär","Apr","Mai","Jun","Jul","Aug"][i],44,16,40,I,82)))+
        line("M801 -174 V169",8,I,e(.34,.59))+prop("envelope",743,-221+74*e(.11,.47),.62,-10)+
        group(881,210,.56,4,date(0,0,1,"August","31"),e(.35,.55)));
    }
    const counter=(variant)=>scene("clinic",variant)+actor(1,270,788,1.67,1,"listen")+
      actor(0,760,710,1.91,-1,"speak")+desk(1143);
    switch(s){
      case 0:return scene("office")+actor(0,310,759,2.38,1,p<.21?"read":"shock",{item:null,look2:[1,.34]})+
        date(751,863+13*pulse(.2,.41),1.2,"Juli","22",6-4*e())+
        prop("envelope",1177-516*e(0,.27),1156+35*pulse(0,.31),1.16,-21+13*e());
      case 1:return counter(1)+date(516,1228,.75,"Februar","1",-18+17*e());
      case 2:return scene("clinic",3)+actor(0,734,746,2.29,-1,"stop")+desk(1192)+
        bottle(309,995,1.34+.1*e())+line("M155 812 L468 1193",12,I,e(.32,.68));
      case 3:return cam(616,807,1+.12*e(),scene("office",1)+prop("sheet",506,884,3.04,-6)+
        date(606,804,1.1,"Juli","22",4)+prop("envelope",461,1230-43*e(),1.28,-11));
      case 4:return scene("office",2)+date(457+296*e(0,.43),945,1.07,"August","31",5*e())+
        july(472-160*e(0,.43),778,1.06,-5*e());
      case 5:return cam(488,946,1+.09*e(),scene("court",1)+actor(0,438,720,2.46,1,"hold",
        {outfit:"jacket",expr:"worried",item:"envelope"})+desk(1261));
      case 6:return scene("court",2)+actor(2,493,711,2.16,-1,"read")+desk(1182)+
        group(0,0,1,0,rect(-25,0,1120,1920,P,0)+counter(1),e(.56,.85));
      case 7:return scene("studio")+actor(0,367,644,1.81,1,"think",{look2:[1,1]})+desk(961)+ruler();
      case 8:return scene("office",1)+actor(0,300,757,2.27,1,"listen",{look2:[1,.5]})+
        group(748,831,1.05,16*e(),date(0,0,1,"August","31"),1-e(0,.45))+
        group(697,897,1.14,-4,july(0,0,1,0),e(.12,.48));
      case 9:return counter(2)+group(513,1207,.98,0,rect(-188,-94,376,188,W,6,16)+
        seq(4,i=>rect(-132+i*81,-117,21,54,H,5,9))+line("M-138 45 H141",38,Y,e(.1,.6))+word("2021",0,52,124,I,309));
    }
  }
};
