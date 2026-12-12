export default {
  title:"تلاتة ديال الكشوفات",
  direction:"Trois bulletins se déploient en éventail devant une porte vitrée. À la craie, une moyenne imaginée se sépare en deux colonnes. La porte de la classe reste accessible.",
  cast: [
    {name:"L’élève infirmière",look:"woman",hair:"longwave",hairTone:"dark",outfit:"sweater"},
    {name:"Le juge des référés",look:"man",hair:"crown",hairTone:"grey",beard:"moustache",outfit:"robe",glasses:true}
  ],
  beats:[
    ["باب الامتحان","$hook","L’élève s’arrête devant la porte. Les trois bulletins surgissent en éventail.","iris"],
    ["تلاتة ديال الكشوفات","هادي طالبة كتقرا باش تولّي ممرضة. ملي جات باش تدوز الامتحان، شافو فالنقط ديالها فتلاتة ديال الكشوفات.","Les trois bulletins passent de la main au tableau de la classe.","slide"],
    ["5,0","خداو غير النقط ديال الدروس، خرج ليها فالمعدل خمسة. فألمانيا خمسة راه نقطة ما كافياش باش تنجح.","Au tableau, les trois traits convergent vers une même moyenne encerclée.","cut"],
    ["حساب واحد","هي كانت باغياهم يجمعو ليها النقط ديال السطاج مع النقط ديال الدروس ويحسبو ليها معدل واحد.","Le livre et la trousse se rejoignent sous une accolade de craie.","wipe"],
    ["القضاء الاستعجالي","مشات للقضاء الاستعجالي. طلبات من القاضي يعطيها الإذن مؤقتاً باش تقدر تدوز هاد الامتحان.","La requête arrive à la barre en premier plan, l’élève se tourne vers le juge.","page"],
    ["كل وحدة بوحدها","القاضي فهم النص بطريقة أخرى. خاصّها تجيب النقطة المطلوبة فالدروس بوحدهم، وفالتطبيقي حتى هو بوحدو.","Le tableau se scinde et les deux symboles s’écartent avec les colonnes.","shutter"],
    ["نقطة السطاج","وشحال جابت فالسطاج؟ حتى النقطة بالضبط ما كايناش فالقرار. اللي عرفنا هو أن الدروس بوحدهم ما كفاوش.","Le côté pratique demeure sans chiffre, la moyenne de cours est soulignée.","cut"],
    ["الطلب ترفض","القاضي رفض هاد الطلب المستعجل باش تدوز الامتحان. واش طعنات فالقرار من بعد؟ ما تأكّدناش.","Reprise de la porte fermée. L’élève récupère les trois bulletins.","slide"],
    ["تكمّل القراية","وهادشي ما كيعنيش بلّي تسدّ عليها باب التمريض نهائياً. فالقرار كاين حتى احتمال تكمّل التكوين ديالها.","La porte de classe coulisse. Le cartable et le livre réapparaissent dans la lumière.","iris"]
  ],
  draw(s,p,A) {
    const {scene,actor,desk,prop,rect,group,word,line,circle,Y,W,I,G,H,e,seq,cam}=A
    const report=(x,y,k,r)=>group(x,y,k,r,rect(-171,-211,342,422,W,6,9)
      +rect(-130,-171,153,33,Y,0)+rect(-130,-86,254,225,W,4,0)
      +line("M51 -86V139",4)+seq(4,i=>line("M-130 "+(-43+45*i)+"h254",4))
      +seq(5,i=>line("M-105 "+(-63+i*45)+"h"+(100+17*(i%3)),6,G)+line("M77 "+(-64+45*i)+"h21",6,I))
      +circle(86,158,26,H))
    const fan=(x,y,k,spread)=>seq(3,i=>report(x+206*k*(i-1)*spread,y+46*Math.abs(i-1),k,(i-1)*23*spread))
    const door=open=>group(0,0,1,0,rect(459,419,538,929,H,6,0)+rect(477,441,500,907,W,4,0)
      +prop("book",746,950,1.48,-6)+prop("bag",722,1191,1.24,2)
      +group(open*534,0,1,0,rect(476,441,503,907,G,6,0)+rect(552,536,353,320,W,6,14)
        +seq(6,i=>line("M579 "+(581+i*45)+"h292",5,G))
        +rect(495,932,128,40,Y,5,16)+circle(521,1027,18,I)))
    const board=scene("school")+rect(78,458,926,837,H,7,9)+rect(94,474,894,798,I,6,3)+rect(712,1247,111,21,Y,1,7)
    const columns=a=>board+prop("book",421-a*112,721,1.04,-8)+prop("bag",659+a*112,725,1.03,9)
      +line("M540 528V1206",6,W,a)
    switch(s){
      case 0:return scene("corridor")+door(0)+actor(0,275,689,1.98,1,"shock")+fan(527,1210-138*e(.03,.61),.81,e(.04,.81))
      case 1:return scene("school")+actor(0,532,648,2.1,-1,"read")+desk(1228)+fan(540,1152,.95,e())
      case 2:return board+seq(3,i=>report(275+i*267,679,.61,-9+i*9)+line("M"+(275+267*i)+" 833L540 934",6,W,e(.06,.42)))
        +word("5,0",540,1111,160,Y,293)+line("M346 1046Q348 910 590 938Q793 955 713 1096Q626 1208 426 1145Q293 1104 346 1046",8,W,e(.41,.9))
      case 3:return columns(1-e(.01,.65))+line("M309 894Q309 955 420 955T540 1023Q552 955 660 955T771 894",8,W,e(.42,.91))
        +word("؟",540,1171,142,Y,178)
      case 4:return scene("court")+actor(0,249,735,1.85,1,"speak")+actor(1,768,686,2,-1,"listen")+desk(1164)+report(364+236*e(),1183,.75,-19+24*p)
      case 5:return columns(e(.05,.81))+seq(2,i=>line("M"+(166+464*i)+" 1002h276",13,Y,e(.57,.98)))
      case 6:return columns(1)+word("5,0",310,1080,131,Y,299)+word("؟",770,1080,129,W,263)+line("M181 1126L446 1116",10,Y,e(.1,.77))
      case 7:return scene("corridor")+door(0)+actor(0,274,687,1.96,1,"sad")+fan(531-174*e(),1091,.61,1-.93*e())
      case 8:return cam(615,882,1+.06*p,scene("school")+door(e(.11,.82))+actor(0,272,697,2.12,1,"think"))
    }
  }
}
