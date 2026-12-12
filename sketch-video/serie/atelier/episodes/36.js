export default {
  title:"شنو كان باغي؟",
  direction:"Un travelling arrière quitte le montant gagné en appel et dévoile une case sans réponse. Au chevet, le trait de la sonde devient le fil du temps. Le fils reprend ce cadre lors de l’annulation.",
  cast: [
    {name:"Le père",look:"oldman",hair:"shortcurly",beard:"short",hairTone:"grey",outfit:"sweater"},
    {name:"Le fils",look:"man",hair:"short",hairTone:"brown",beard:"moustache",glasses:true,outfit:"jacket"},
    {name:"Le médecin",look:"man",hair:"shortcurly",hairTone:"grey",beard:"short",outfit:"coat"}
  ],
  beats:[
    ["فالاستئناف","$hook","Le chiffre occupe tout le jugement. Recul jusqu’au visage du fils et à une case encore vide.","iris"],
    ["خمس سنين","باه كان عندو الخرف، وكان واصل لمرحلة متقدّمة بزاف. خمس سنين وهما كيوكّلوه بواحد التّيو.","Au chevet, la caméra descend de la poche au drap. Cinq traits se déposent sur la traverse du lit.","wipe"],
    ["شنو بغى؟","واش كان باغي يبقى يتوكّل بهاد الطريقة ولا لا؟ ما كانوش عارفين. ما خلّى حتى شي وصيّة طبّية مكتوبة.","La case sans réponse revient entre le père et son médecin. Le cadre se resserre lentement.","cut"],
    ["الأب توفّى","","Silence. Le moniteur s’aplatit près du père. Le mouvement de caméra s’arrête.","cut"],
    ["ولدو","ولدو مشى للمحكمة، حيت فنظرو بهاد الطريقة ديال التغذية، الطبيب كان كيطوّل العذاب ديال باه.","Raccord sur le regard baissé du fils. Le montant accordé en appel revient sur la feuille.","iris"],
    ["Bundesgerichtshof","داك التعويض ديال أربعين ألف أورو اللي ربح فالاستئناف، المحكمة الفيدرالية لغاتو، ورجعات رفضات الطلب ديالو.","En plongée, le montant de la feuille est barré. La caméra s’arrête sur la case vide.","page"],
    ["علاش؟","بالنسبة للمحكمة، كون باه بقا عايش مدّة كثر، هادشي بوحدو ما يمكنش يتحسب ضرر يخلّصو عليه تعويض.","Le père apparaît en portrait. Le geste du trait s’interrompt à la bordure du cadre.","wipe"],
    ["والطبيب؟","واش الطبيب قصّر فشي حاجة ولا لا؟ هاد السؤال بالضبط، القضاة خلّاوه محلول، ما جاوبوش عليه.","Le médecin regarde le contour d’une case qui se dessine et reste ouverte.","cut"],
    ["حدود الحكم","وما قالوش خاص أي علاج يبقى مستمرّ. وحتى إلا كان ثابت باللي المريض رافض العلاج، هاد الحالة ما حكمُوش فيها.","Le cadre englobe le portrait du père et celui du fils. La case sans réponse reste au centre.","iris"]
  ],
  draw(s,p,A){
    const {scene,actor,desk,cam,word,group,rect,path,line,circle,seq,I,P,Y,W,G,H,e}=A;
    const judgement=(x,y,k,a=0)=>group(x,y,k,-4,
      rect(-258,-270,540,584,H,6)+rect(-272,-280,540,584,W,5)+
      line("M-190 -213H53M-190 -176H203",8,G)+
      line("M-204 -38H182",39,Y)+word("40.000 €",0,-36,84,I,447)+
      line("M-221 -11L228 -116",13,I,a)+
      rect(-189,61,125,124,W,6)+line("M-17 84H203 M-17 123H164 M-17 158H114",7,G));
    const father=(still=false)=>rect(129,595,521,580,W,5,80)+
      actor(0,395,764,1.81,1,"idle",{expr:still?"sleep":"calm",headTilt:8})+
      path("M75 998Q212 904 464 1001T991 994V1411H75Z",P,6)+
      line("M94 1082Q260 1018 473 1092T960 1100",5,G)+
      rect(76,1201,911,229,H,6,36)+rect(115,1220,823,95,W,3,28);
    const feed=()=>line("M909 1222V474H781V535",11)+
      rect(708,529,152,229,W,5,28)+rect(723,606,122,127,Y,2,16)+
      rect(767,757,34,41,P)+line("M784 798C793 940 553 854 552 1019",10,I)+
      line("M784 798C793 940 553 854 552 1019",4,W);
    const frame=(i,x,y,k)=>group(x,y,k,i===0?-5:5,
      rect(-194,-226,388,482,H,6)+rect(-180,-210,360,450,W)+
      '<svg x="-166" y="-198" width="332" height="414" overflow="hidden">'+
      actor(i,166,161,1.65,i?-1:1,"idle",{expr:i?"sad":"calm"})+'</svg>');
    switch(s){
      case 0:return scene("court")+actor(1,263,683,1.9,1,"sad")+desk(1175)+
        judgement(540+153*e(0,.45),925+113*e(0,.45),1.69-.77*e(0,.45));
      case 1:return scene("care")+cam(585,938,1.05-.05*p,father()+feed()+
        seq(5,i=>line("M"+(444+i*42)+" 1242l-15 51",11,I,e(i*.17,.19+i*.17))));
      case 2:return scene("care",2)+actor(2,788,702,1.87,-1,"think")+father()+
        group(546,1191,1,1,rect(-225,-141,450,278,W,5)+rect(-184,-68,134,141,W,6)+word("?",83,53,134));
      case 3:return scene("care",2)+father(true)+group(795,638,1,0,
        rect(-189,-137,368,268,P,6,21)+rect(-172,-121,336,231,I,0,13)+
        line("M-150 5h25l11 -14 11 34 13 -81 14 74 9 -13h23l12 -7 8 19 10 -41 11 29H140",7,Y,e(0,.86)));
      case 4:return scene("court",1)+actor(1,421,715,2.91,1,"sad",{headTilt:7*e()})+
        judgement(733,1690-606*e(.14,.66),.81);
      case 5:return scene("court",2)+judgement(535,880,1.39+.045*p,e(.28,.64));
      case 6:return scene("home")+desk(1228)+frame(0,534,874,1.44+.08*p)+
        line("M157 1330Q377 1249 807 1297",8,I,e(0,.8));
      case 7:return scene("clinic")+actor(2,377,749,2.88,1,"think")+
        group(789,770,1,0,rect(-150,-143,300,284,W,0)+line("M144 -102V133H-146V-135H65",9,I,e(.02,.61))+word("?",0,58,139));
      case 8:return scene("home",2)+desk(1115)+frame(1,754,858,1)+frame(0,315,828,1.1)+
        group(539,1225,1+.11*e(),0,rect(-114,-104,228,208,W,7)+word("?",0,45,126));
    }
  }
}
