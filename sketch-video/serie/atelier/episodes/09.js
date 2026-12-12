export default {
  title:"مراتو ترجمات ليه",
  direction:"Une bulle jaune passe de bouche en bouche. Sa ponctuation change à chaque relais. En épilogue le patient reprend lui-même la parole, geste à retenir.",
  cast:[
    {name:"Le patient",look:"man",hair:"crown",beard:"moustache",outfit:"sweater"},
    {name:"Son épouse",look:"woman",hair:"bob",hairTone:"brown",glasses:true,outfit:"jacket"},
    {name:"Le médecin",look:"man",hair:"shortcurly",glasses:true,outfit:"coat"},
    {name:"La juge",look:"oldwoman",hair:"bun",outfit:"robe"}
  ],
  beats:[
    ["واش فهم؟","$hook","L’épouse se tourne vers son mari. La bulle arrive jusqu’à lui et son contenu s’efface.","iris"],
    ["قبل العملية","هاد السيد كيهضر غير شوية بالألمانية، وكان غادي يدير عملية باش يبدّل المفصل ديال الورك.","Plan rapproché sur le patient face au schéma d’une prothèse de hanche.","slide"],
    ["الترجمة","الطبيب كتب فالملف باللي مراتو كانت حاضرة باش تترجم ليه داكشي اللي كيشرح.","Les trois de profil. La bulle part du médecin et passe par l’épouse.","wipe"],
    ["من بعد","من بعد العملية تضرّر ليه واحد العصب، اللي كنعرفوه بالعصب ديال بوزلوم. السيد مشى للمحكمة.","L’homme baisse les yeux, sa femme se rapproche. Le cadre se resserre sur le couple.","cut"],
    ["الطلب","طلب على الأقل خمسين ألف أورو على الألم اللي داز منّو. وباش غادي نعرفو واش فهم المخاطر؟","Le dossier du demandeur arrive sur le bureau sous le montant demandé.","page"],
    ["Köln","القضاة فكولونيا حتى هوما شكّو واش الترجمة كانت كافية باش توصل ليه المخاطر. ولكن كاينة حاجة أخرى.","Le point d’interrogation revient au-dessus du dossier que lit la juge.","iris"],
    ["عشرين عام","راه عندو عشرين عام وهو كيتعذّب. ما قدرش يقنعهم باللي كون شرحوا ليه حسن، كان فعلاً غادي يتردّد.","Vingt traits s’inscrivent au pied du patient, le dernier reste en suspens.","wipe"],
    ["الاستئناف","داكشي علاش رفضو الاستئناف ديالو. وهاد الحكم ما عطاهش ديك الخمسين ألف أورو.","Face au patient, la juge referme le débat. La demande glisse hors du cadre.","shutter"],
    ["بكلامو هو","إلا ترجم شي حد من العائلة، تأكّد واش فاهم المصطلحات، وخلّي المريض يعاود ليك بكلامو آش فهم.","Retour pédagogique en consultation. Le trajet de la bulle s’inverse, du patient vers le médecin.","slide"]
  ],
  draw(s,p,A) {
    const {scene,actor,prop,desk,cam,word,path,line,rect,circle,group,seq,e,pulse,I,Y,W,P}=A;
    const bubble=(x,y,k,q=0,tail=-1)=>group(x,y,k,-4+7*q,
      path('M-133 -12 Q-133 -86 -4 -86 Q133 -86 133 -12 Q133 55 40 58 L'+(tail*83)+' 97 L-27 63 Q-133 66 -133 -12Z',Y,6)+
      group(0,0,1,0,seq(3,i=>circle(i*43-43,-7-12*pulse(.13*i,.6+.13*i),10,I,0)),1-q)+
      group(0,-5,.7+.3*q,0,line('M-30 -20 C-38 -66 56 -60 24 -14 Q-1 -1 0 11',14)+circle(0,33,8,I,0),q));
    const couple=(x,a,b)=>actor(1,x,750,2,1,a)+actor(0,782,768,2.1,-1,b);
    const relay=e(.08,.84);
    switch(s){
      case 0:return scene('clinic')+couple(259,'explain',p<.55?'listen':'think')+
        bubble(319+390*relay,523-26*pulse(),1.1,e(.38,.72),p<.54?-1:1);
      case 1:return scene('clinic',1)+actor(0,293,790,2.65,1,'listen')+
        group(787,866,1.12,-4,rect(-169,-246,338,492,P,6,18)+
        path('M-129 -199 Q-21 -244 62 -185 L132 -128 Q56 -117 49 -46 L-73 -99Z',W,6)+
        group(0,42-42*relay,1,0,path('M-103 179 L-129 -12 Q-113 -63 -58 -46 L-19 -99 L12 -76 L-33 3 L-67 13 L-82 179Z',Y,5)+circle(9,-85,41,Y,5))+
        line('M-45 -108 Q-2 -196 76 -107',12,I,relay));
      case 2:return scene('clinic',2)+actor(2,189,787,1.58,1,'speak')+
        actor(1,535,774,1.58,p<.46?-1:1,p<.46?'listen':'speak')+actor(0,884,789,1.58,-1,'listen')+
        bubble(218+310*e(0,.39)+287*e(.53,.94),552-45*(pulse(0,.39)+pulse(.53,.94)),.99,e(.8,1),p<.67?-1:1);
      case 3:return cam(545,815,1+.17*relay,scene('ward')+couple(220+133*relay,'listen','sad'));
      case 4:return scene('office')+actor(0,358,722,2.5,1,'speak',{expr:'worried'})+desk(1130)+
        group(621,1355-106*relay,1,-7,rect(-281,-89,562,178,W,5)+rect(-259,-49,510,103,Y,0)+word('≥ 50.000 €',0,29,79));
      case 5:return scene('court')+actor(3,672,738,2.49,-1,'read')+desk(1260)+bubble(267,648-54*relay,1.18,1,1);
      case 6:return scene('home')+actor(0,531,750,2.48,-1,'sad')+desk(1139)+
        seq(20,i=>group(195+200*Math.floor(i/5)+(i%5===4?57:38*(i%5)),1266,1,0,line(i%5===4?'M-81 26L81 -26':'M-8 49 L8 -49',12,i===19?Y:I,e(i*.031,i*.031+.19))));
      case 7:return scene('court',1)+actor(0,235,763,1.9,1,'listen')+actor(3,784,700,1.97,-1,'explain')+desk(1150)+
        prop('folder',510-810*e(.38,.93),1257,1.45,-8+11*relay);
      case 8:return scene('clinic')+actor(2,261,779,2,1,'listen')+actor(0,776,779,2,-1,'explain')+
        bubble(723-351*relay,528-30*pulse(),1,0,1);
    }
  }
}
