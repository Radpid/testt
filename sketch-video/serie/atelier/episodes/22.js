export default {
  title:"إمضا بربعتاش أورو",
  direction:"Sur l’écran du site, le pointeur déclenche une photocopieuse de signatures identiques. La cadence chute devant un téléphone muet puis trois certificats isolés.",
  cast:[
    {name:"La médecin de 80 ans",look:"oldwoman",hair:"bun",glasses:true,hairTone:"grey",outfit:"coat"},
    {name:"Un usager du site",look:"man",hair:"shortcurly",beard:"stubble",outfit:"casual"}
  ],
  beats:[
    ["14 €","$hook","Clic sur une case, le paraphe apparaît immédiatement à l’écran.","iris"],
    ["شهادة التوقّف","كتدخل لواحد السيت، كتعمّر شوية ديال الخانات، وكتخرّج شهادة ديال التوقّف على الخدمة. ربعتاش أورو هي تمن الملف.","L’écran passe au format feuille, le curseur glisse jusqu’au téléchargement.","slide"],
    ["تمانين عام","الإمضا ديال الطبيبة اللي عندها تمانين عام كانت ديجا مدخّلة فالنظام، كاتخرج مع الشهادة.","Contrechamp sur la médecin, les mêmes boucles à l’encre se répètent sur les feuilles.","cut"],
    ["بلا مكالمة","بين المريض والطبيبة ما كاينة لا مكالمة بالتليفون لا ڤيديو. الشهادة كتخرج بلا ما يهضرو مع بعضياتهم.","Écran partagé. Au centre, le combiné reste posé sur son socle.","shutter"],
    ["90.000","المحكمة هضرات على تسعين ألف شهادة ديال التوقّف على الخدمة، وزيد عليهم ألفين شهادة على الأقل ديال التيست الذاتي.","Les formulaires défilent en cascade, puis apparaît un second paquet avec la cassette de test.","wipe"],
    ["6.000 €","غير على تلاتة ديال الشواهد ديال التوقّف، كانت خدات توبيخ وغرامة تأديبية ديال ستة لاف أورو. هاد العقوبة نهائية.","La cascade s’arrête sur trois exemplaires distincts face à la médecin.","cut"],
    ["Approbation","من بعد، الإدارة سحبات ليها الرخصة باش تمارس الطب. الطبيبة مشات للمحكمة باش توقّف هاد القرار مؤقتاً.","Une licence quitte son cadre mural et passe derrière le dossier.","page"],
    ["Hamburg","فهمبورغ المحكمة رفضات الطلب المستعجل ديالها. هاد القرار ما حسمش فالقضية ديال سحب الرخصة من الأصل.","Le dossier se referme à la barre. La médecin le suit du regard.","slide"],
    ["فين المشكل؟","المشكل ماشي فالاستشارة عن بعد. هنا الشواهد كيخرجو بالآلاف، بلا تواصل مع كل مريض وبلا ما يتأكّدو مزيان.","Retour au premier clic, recul jusqu’au combiné silencieux.","iris"]
  ],
  draw(s,p,A) {
    const {scene,actor,desk,prop,rect,path,line,circle,Y,W,I,G,H,e,group,seq,cam}=A
    const signature=(x,y,k,q)=>group(x,y,k,-4,
      line("M-113 30Q-3 -97 -41 6Q-75 100 19 -15Q5 49 37 15Q57 -16 74 9L111 -7M-84 47L99 30",7,I,q))
    const au=(x,y,k,r)=>group(x,y,k,r,rect(-158,-206,316,412,W,6,6)+rect(-119,-171,111,42,Y,0)+seq(5,i=>line("M-117 "+(-79+32*i)+"h"+(i===4?110:229),7,G))
      +signature(24,125,.78,1))
    const browser=(x,y,k,click)=>group(x,y,k,0,
      rect(-384,-293,768,586,W,8,24)+rect(-383,-292,766,72,H,5,19)
      +seq(3,i=>circle(-331+i*45,-255,12,i?W:Y,4))
      +seq(3,i=>rect(-311,-159+i*100,54,54,W,5,6)+line("M-210 "+(-132+100*i)+"h"+(277-i*32),8,G)
        +line("M-299 "+(-135+100*i)+"l16 16 41 -52",9,I,i===2?click:1))
      +rect(-313,173,297,67,Y,5,22)+line("M-212 206h94",9)+signature(189,189,1.08,click)
      +group(-152-126*click,201-117*click,.92,0,path("M0 0L32 121L59 88L92 134L115 116L78 73L118 56Z",I,5,W)))
    const landline=(x,y,k)=>group(x,y,k,0,
      path("M-165 -40L-211 114H211L165 -40Z",W,6)+seq(12,i=>rect(-70+i%3*51,-9+Math.floor(i/3)*26,33,12,G,2,1))
      +path("M-198 -26Q-220 -91 -164 -111Q-10 -152 164 -111Q215 -91 198 -26L105 -21L87 -67Q0 -79 -87 -67L-105 -21Z",Y,7))
    const license=(x,y,k,r)=>group(x,y,k,r,rect(-152,-200,304,400,H,6,9)+rect(-138,-186,276,372,W)
      +prop("cross",0,-97,.6)+seq(4,i=>line("M-104 "+(i*28-3)+"h208",5,G))+circle(74,136,30,Y))
    switch(s){
      case 0:return scene("office")+actor(0,512,680,2.4,-1,"listen")+desk(1275)+browser(540,1126,.92,e(.08,.47))
      case 1:return scene("home")+browser(540,856,1.11,e(.1,.45))+group(0,0,1,0,au(724,918+263*e(.42,.94),1.09,11),e(.39,.66))
      case 2:return scene("clinic")+actor(0,418,691,2.62,1,"think")+desk(1175)+seq(3,i=>au(311+i*224,1232-146*e(i*.21,.49+i*.21),.84,-9+9*i))
      case 3:return scene("office")+line("M540 430V1209",12,I,e(0,.37))+actor(0,269,710,2.23,-1,"idle")+actor(1,804,719,2.3,1,"idle")+desk(1138)+landline(540,1178,1.18)
      case 4:return scene("studio")+seq(9,i=>group(0,0,1,0,au(328+18*i,1135-48*i-102*(1-e(i*.051,.22+i*.051)),1.15,-7),e(i*.051,.18+i*.051)))
        +group(0,0,1,0,au(774,1056,.98,9)+group(781,1054,.93,19,rect(-53,-162,106,324,W,6,28)+rect(-24,-96,48,117,H)+circle(0,84,21,G)),e(.37,.75))
      case 5:return scene("court")+actor(0,519,676,2.17,-1,"sad")+desk(1192)+seq(3,i=>au(253+284*i,1282-192*e(.02+.14*i,.57+.14*i),.8,-9+9*i))
      case 6:return scene("clinic")+actor(0,295,736,2.31,1,"shock")+rect(565,459,363,474,H,6,5)
        +license(747,699+501*e(.05,.81),1,9*e())+desk(1261)+prop("folder",747,1262,1.59,0)
      case 7:return scene("court")+actor(0,404,719,2.45,1,"listen",{outfit:"jacket",look2:[1,1]})+desk(1166)+prop("folder",715,1020+167*e(),1.72,-21+23*e())
      case 8:return cam(537,858,1.18-.18*e(),scene("office")+browser(546,793,.92,1)+desk(1181)+landline(544,1207,1.23))
    }
  }
}
