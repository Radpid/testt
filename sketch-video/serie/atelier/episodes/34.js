// Les huit chemises se referment comme les volets d’un classeur. La découpe vide reste identique.
export default {
  title:"فين التقرير؟",
  direction:"Un chariot d’archives traverse le service. On retrouve les huit chemises en plongée puis on entre dans la page vide. Le montant de la sanction descend sur le dos du classeur.",
  cast: [
    {name:"Le gynécologue",look:"man",hair:"short",hairTone:"brown",beard:"short",glasses:false,outfit:"coat"},
    {name:"Une soignante",look:"woman",hair:"ponytail",hairTone:"dark",outfit:"scrubs"},
    {name:"Le rapporteur",look:"man",hair:"shortcurly",hairTone:"blond",outfit:"suit"}
  ],
  beats:[
    ["تمنية ديال العمليات","$hook","Ouverture au bloc. Le chariot chargé de huit dossiers surgit au premier plan et le prix apparaît sur sa barre.","slide"],
    ["من بعد ما مشى","هاد الطبيب كان گينيكولوگ. من بعد ما مشى من السّيرفيس، لقاو فالدّوسيات ديال المريضات واحد الحاجة اللي ناقصة.","Le médecin sort du champ. La collègue se penche sur les chemises qui restent sur le chariot.","wipe"],
    ["نفس البلاصة","كيحلّو الدّوسي، كيقلّبو على التقرير ديال العملية، ما كاينش. وهادشي ماشي غير فدوسي واحد، فتمنية.","Plongée sur quatre paires de chemises. Les couvertures pivotent une à une sur la même découpe en pointillé.","shutter"],
    ["شنو قال الطبيب؟","الطبيب من جيهتو قال باللي الخدمة ما كانتش منظّمة مزيان، وراه طلب منهم يعطيوه الدّوسيات اللي بقاو ليه يكمّل.","Le médecin s’explique. Contrechamp sur trois onglets qui dépassent du dossier de la procédure.","cut"],
    ["تلاتة عالأقلّ","ولكن اللي درس الملف شاف باللي عند تلاتة ديال المريضات على الأقل، نقص المعلومات كان يقدر يعرقل التتبّع ديالهم.","Le rapporteur relit le dossier. Trois intercalaires jaunes remontent au-dessus du pupitre.","page"],
    ["والتتبّع؟","اللي غادي يكمّل معاها العلاج، منين غايعرف آش تدار فالعملية؟ هنا هضرو على الخطر، ما قالوش باللي وقع شي ضرر.","On zoome sur la chemise ouverte près de la soignante. Le contour vide s’écrit, une interrogation y reste suspendue.","iris"],
    ["نقصات الغرامة","فالاستئناف بقا التوبيخ، والغرامة التأديبية هبطات من ألفين لألف وخمسمية أورو. ما باينش فالحكم واش ولى نهائي.","Sur le dos du classeur, le premier montant se replie. La nouvelle amende prend sa place, le blâme reste.","page"],
    ["شكون يكتب؟","المحكمة قالت باللي حتى إلا كانت الخدمة مخربقة فالسّيرفيس، كيبقى على الطبيب هو يكتب شنو دار فالعملية.","Retour au bloc. Le médecin reprend le dossier en main. Le travelling s’arrête sur le stylo au bord du chariot.","slide"]
  ],
  draw(s,p,A){
    const {scene,actor,prop,desk,cam,word,group,rect,path,line,circle,seq,I,P,Y,W,G,H,e,pulse}=A;
    const file=(x,y,n,k,open=1)=>group(x,y,k,-3+n%3*3,
      path("M-91 -101V-123H-8L13 -101H91V116H-91Z",P,5)+
      rect(-77,-86,151,190,W,3)+
      '<g stroke-dasharray="11 8">'+rect(-62,-70,121,152,"none",4)+'</g>'+
      word("?",0,36,82,I,90)+
      '<g transform="translate(-90 0) scale('+(1-open)+',1)">'+
      rect(0,-95,183,211,Y,4,8)+rect(29,-59,126,69,W)+word(String(n+1),90,-10,47)+
      line("M39 52H143M39 76H106",5)+'</g>');
    const cart=(x,y,price=false)=>group(x,y,1,0,
      seq(2,i=>circle(i?310:-310,294,43,H,5)+circle(i?310:-310,294,12,I))+
      rect(-364,0,728,257,H,6)+line("M-367 140H-426V-96H-368",14)+
      seq(8,i=>group(-312+i*89,-58,1,i%3-1,
        rect(-41,-127,83,271,i%2?P:W,5)+rect(-29,-88,59,88,Y,3)+word(String(i+1),0,-28,43)+circle(0,47,19,W)))+
      rect(-387,51,777,186,P,7,13)+rect(-407,20,815,43,W,6)+
      (price?word("1.500 €",0,194,103,I,540):line("M-77 145H77",17)));
    const binder=(x,y,k,amount)=>group(x,y,k,-3,
      rect(-320,-355,645,736,H,6,36)+rect(-310,-365,640,728,P,6,38)+
      line("M-235 -361V356",6)+circle(-270,-256,17,W)+circle(-270,244,17,W)+
      rect(-180,-246,452,454,W,6,15)+word("Verweis",46,-136,65,I,394)+line("M-173 -84H267",4)+amount);
    switch(s){
      case 0:
        return scene("theatre")+actor(0,516,685,2.38,1,"shock",{look2:[0,.8]})+
          cart(540+676*(1-e(0,.35)),1150-16*pulse(.24,.45),true);
      case 1:
        return scene("corridor")+actor(0,413-690*e(0,.82),666,1.84,-1,"walk")+
          actor(1,768-165*e(.39,.92),701,2.14,-1,"read")+cart(540,1170);
      case 2:
        return scene("office")+desk(417)+cam(540,901,1+.054*p,
          seq(8,i=>file(258+187*(i%4),730+371*Math.floor(i/4),i,.95,e(i*.105,i*.105+.19))));
      case 3:
        return scene("office",2)+actor(0,408,736,2.9,1,"explain",{expr:"worried"})+
          desk(1158)+seq(3,i=>file(532+116*i,1227-48*e(.23*i,.23*i+.34),i,.89,0));
      case 4:
        return scene("court")+actor(2,535,682,2.25,-1,"read")+desk(1080)+
          seq(3,i=>file(312+220*i,1438-235*e(.21*i,.21*i+.4),i,1.03,1))+
          line("M221 1358Q534 1381 846 1358",14,Y,e(.65,.97));
      case 5:
        return scene("care")+actor(1,315,742,2.49,1,"think",{look2:[1,.46]})+
          desk(1236)+file(742,993,1,2.14+.27*e(.2,.8),e(.03,.4));
      case 6:{
        const a=e(.22,.62);
        return scene("court",1)+binder(510,897,1.08,
          '<g transform="translate(48 66) scale(1 '+Math.abs(1-2*a)+')">'+
          word(a<.5?"2.000 €":"1.500 €",0,25,87,I,402)+'</g>'+
          line("M-139 137H232",18,Y,e(.62,.9)));
      }
      case 7:
        return scene("theatre",2)+cam(472,816,1+.092*p,
          actor(0,526,730,2.68,-1,p<.52?"read":"write",{expr:"focused"})+
          desk(1210)+file(385,1284,0,1.2)+prop("pen",717,1267,1.06,54-15*e()));
    }
  }
}
