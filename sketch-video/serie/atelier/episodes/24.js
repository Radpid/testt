export default {
  title:"فاكس وجوج قرارات",
  direction:"Deux enveloppes encadrent la sortie mécanique d’un tract. Le trajet du papier passe du service de gériatrie aux juridictions allemandes puis au cercle européen.",
  cast: [
    {name:"La soignante en gériatrie",look:"woman",hair:"shortcurly",hairTone:"grey",glasses:true,outfit:"scrubs"},
    {name:"Une collègue",look:"woman",hair:"bun",hairTone:"grey",outfit:"scrubs"},
    {name:"L’employeur",look:"man",hair:"shortcurly",beard:"short",outfit:"suit"}
  ],
  beats:[
    ["10.000 €","$hook","Le fax entraîne une feuille, la soignante suit sa sortie entre deux enveloppes.","iris"],
    ["Berlin","فبرلين، هاد الممرضة كانت كتخدم مع الناس الكبار فالسن. هي والزملاء ديالها نبّهو المسؤولين بزاف ديال المرّات بلّي الناس ناقصين فالخدمة.","Travelling entre les deux collègues et les lits du service de gériatrie.","slide"],
    ["الشكاية","من بعد، الممرضة دارت شكاية. النيابة العامة حفظاتها، وهاد القضية ما كتثبتش بلّي كان شي نصب.","La feuille passe dans une chemise qui se referme à plat.","page"],
    ["الطرد اللول","ملي صيفطات الفاكس، كانت ديجا توصلات بقرار الطرد بسبب الغياب ديال المرض، وعطاوا ليها مهلة قبل ما تحبس.","Premier pli devant le calendrier, le fax attend à droite.","cut"],
    ["الفاكس","شنو صيفطات؟ واحد المنشور. ومن داك المنشور عرفو فالخدمة باللي الممرضة كانت دارت الشكاية.","Gros plan sur les galets du fax. La feuille sort devant l’employeur.","wipe"],
    ["Fristlos","هنا جاها قرار ثاني ديال الطرد، هاد المرة بلا مهلة. والمحاكم فألمانيا قبلات هاد الطرد الثاني.","Le second pli arrive sur le premier dans la salle d’audience allemande.","shutter"],
    ["حرية التعبير","المحكمة الأوروبية لحقوق الإنسان شافت بلّي تمسّات حرية التعبير ديالها. حسبات ليها حسن النية والتنبيهات اللي سبق دارت فالخدمة.","Les murs s’écartent et douze étoiles se dessinent autour de la soignante.","iris"],
    ["ألمانيا اللي تخلّص","الحكم النهائي جا على ألمانيا، تخلّص ليها عشرة لاف أورو على الضرر المعنوي، وزيد عليهم المصاريف.","Le cercle européen encadre la décision définitive, puis retour au visage de la soignante.","slide"],
    ["السرّ المهني","الفرق هنا أن الممرضة سبق ليها نبّهات المسؤولين. هاد الحكم ما كيعطيش لشي واحد الحق ينشر ملفات المرضى.","De retour au service, le tract reste à part. Les dossiers des patients sont refermés.","page"]
  ],
  draw(s,p,A) {
    const {scene,actor,desk,prop,rect,path,line,circle,Y,W,I,G,H,e,group,seq,cam}=A
    const flyer=(x,y,k,r)=>group(x,y,k,r,rect(-124,-159,248,318,W,5,4)
      +rect(-96,-126,192,42,I,2,2)+line("M-78 -106H47",7,Y)
      +seq(6,i=>line("M-94 "+(-52+28*i)+"h"+(i===5?84:183),5,i===2?I:G))
      +line("M-96 132h124",6))
    const fax=(x,y,k,a)=>group(x,y,k,0,
      rect(-178,-210,356,200,H,6,20)+flyer(0,-195+136*a,1,1)
      +rect(-244,-124,488,239,W,7,35)+rect(-185,-89,165,73,I,5,10)
      +line("M-161 -54H-70",9,Y)+seq(12,i=>rect(23+i%4*45,-92+28*Math.floor(i/4),31,15,i===11?Y:G,2,4))
      +rect(-179,29,358,37,I,5,11)
      +group(0,49,1,0,'<g transform="scale(1 '+(.06+.94*a)+')">'+flyer(0,121,.77,0)+'</g>')
      +seq(2,i=>group(i?137:-137,49,1,620*a,circle(0,0,29,G,5)+line("M-20 0H20",6,W))))
    const post=(x,y,k,r,later)=>group(x,y,k,r,prop("envelope",0,0,1.52,0)+circle(0,26,49,later?Y:W,5)
      +(later?line("M-10 4V48M10 4V48",8):line("M0 4V48",8)))
    const star=path("M0 -36L9 -11H37L14 6L23 34L0 17L-23 34L-14 6L-37 -11H-9Z",Y,4)
    const ring=(x,y,k)=>group(x,y,k,0,seq(12,i=>group(0,0,1,30*i,
      group(0,-345,1,-30*i,star,s===6?e(i*.052,.27+i*.052):1))))
    switch(s){
      case 0:return scene("office")+actor(0,545,662,2.14,-1,"shock")+desk(1119)
        +post(231,1109,.79,-13,false)+post(849,1109,.79,13,true)+fax(539,1153,.85,e(.03,.94))
      case 1:return cam(615,794,1+.07*e(),scene("care")+actor(1,768,676,2,-1,"listen")+actor(0,265,695,2.14,1,"speak")
        +prop("bed",530,1302,1.15))
      case 2:return scene("office",1)+actor(0,347,741,2.37,1,"write")+desk(1182)+prop("sheet",704,850+199*e(),1.47,-8+11*p)
        +group(701,1162,1.52,0,path("M-151 -52H150L138 117H-141Z",Y,6)+rect(-101,-8,127,49,W,4))
      case 3:return scene("home")+prop("calendar",314,679,1.51,-7)+desk(1138)+post(326,1101,1.17,-18+17*e(),false)+fax(792,1063,.8,0)
      case 4:return cam(508,1129,1+.13*e(),scene("office",2)+actor(2,741,662,1.91,-1,"listen",{look2:[1,1]})+desk(1136)+fax(445,1021,1.26,e(.05,.81)))
      case 5:return scene("court")+actor(0,367,676,2.16,1,"sad",{outfit:"jacket"})+desk(1151)
        +post(437,1143,1.21,-13,false)+post(1282-594*e(.03,.78),1079,1.25,8,true)
      case 6:return scene("studio")+ring(540,844,1.09)+actor(0,540,774,2.13,1,"speak",{outfit:"jacket"})
      case 7:return scene("court")+ring(540,831,1.04)+prop("sheet",538,825,1.47,-6+7*e())+actor(0,264,1129,2.04,1,"listen",{outfit:"jacket",look2:[1,-1]})+desk(1375)
      case 8:return scene("care")+actor(0,335,686,2.05,1,"explain")+actor(1,787,727,1.89,-1,"nod")
        +desk(1170)+flyer(288,1198,.97,-7)+prop("folder",732,1174,1.56,6)+prop("lock",744,1239-41*e(),.94,-4)
    }
  }
}
