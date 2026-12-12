// Köln. Les deux notes rendues sont en encre, le calcul hypothétique est en jaune.
export default {
  title:"نقطة ونص",
  direction:"Une règle à coulisses passe du pupitre de l’élève au banc du juge. Un très gros plan sur ses dernières graduations sépare le calcul fictif des deux notes rendues.",
  cast: [
    {name:"L’élève infirmière",look:"woman",hair:"shortcurly",hairTone:"brown",glasses:true,outfit:"scrubs"},
    {name:"La première correctrice",look:"woman",hair:"bob",hairTone:"blond",outfit:"jacket"},
    {name:"La seconde correctrice",look:"oldwoman",hair:"bun",glasses:true,outfit:"sweater"},
    {name:"Le juge",look:"oldman",hair:"shortcurly",beard:"moustache",outfit:"robe",glasses:false}
  ],
  beats:[
    ["الكتابي","$hook","La règle glisse devant l’élève. Elle quitte sa feuille des yeux et suit le repère du seuil.","slide"],
    ["الرّوطراپاج","دازت التطبيقي، ولكن فالامتحانات لخرين ما نجحاتش. عاودات دازت فالرّوطراپاج، ومن بعد طعنات فالنتائج ديالها.","Un trait valide la pratique. Panoramique vers les copies du rattrapage étalées sur le pupitre.","wipe"],
    ["جوج خرين","تلغاو ليها جوج ديال النتائج اللي ما كانوش فصالحها. بقاو جوج وراق خرين بغات يعاودو يصحّحوهم.","Quatre copies en éventail. Les deux premières s’éclipsent et les deux autres se rapprochent.","page"],
    ["التصحيح","دابا نشدّو غير ورقة وحدة من هاد الجوج. اللّولة اللي صحّحاتها عطاتها سبعتاش ونص، والتانية عطاتها سبعتاش.","Deux correctrices de part et d’autre du pupitre. Les curseurs réels s’arrêtent à un demi-point d’écart.","cut"],
    ["غير نفترضو","فالمحكمة فكولونيا، القاضي دار واحد الحساب. نفترضو عطيناها كاع النقط اللي طالباهم فهاد الورقة، فين غاتوصل؟","Dans la marge du juge, un crayon dessine un grand point d’interrogation.","wipe"],
    ["بالحساب","وكاينين حتى شي أسئلة حسب ليها فيهم النقطة كاملة. وبهاد الحساب كلو، وصلات لتنين وتلاتين ونص.","Les rails reviennent. Le troisième, en jaune et marqué d’un point d’interrogation, poursuit sa course.","slide"],
    ["خاصها ربعة وتلاتين","ردّ البال، هادي غير فرضية. وباش تدوز هاد الامتحان، كان خاصها تجيب ربعة وتلاتين. باقي ناقصاها نقطة ونص.","Insert sur le dernier intervalle entre la pointe jaune et la butée. Une accolade mesure le manque.","cut"],
    ["نفس النتيجة","يعني حتى إلا كان عندها الحق فكاع داكشي اللي قالت، النتيجة ما غاتبدّلش. المحكمة رفضات الطلب ديالها، والحكم نهائي.","L’élève reprend sa feuille. Le curseur jaune reste immobile sous le seuil et le cadre s’élargit.","iris"]
  ],
  draw(s,p,A){
    const {scene,actor,prop,desk,cam,word,group,rect,path,line,circle,seq,I,P,Y,W,G,H,e,pulse}=A;
    const score=n=>String(Math.floor(2*n)/2).replace(".",",");
    const rail=(y,n,hyp=false)=>{
      const x=n===null?518:165+20*n;
      return group(0,y,1,0,
        rect(112,-53,818,152,P,5,14)+line("M165 2H865",7)+
        seq(35,i=>line("M"+(165+i*20)+" 5v"+(i%5?15:30),3))+
        line("M845 -44V28",8)+word("34",845,83,55,I,83)+
        group(x,0,1,0,path("M-76 -112H76V-39H15L0 -8L-15 -39H-76Z",hyp?Y:I,4)+
          word(n===null?"?":(hyp?"?  ":"")+score(n),0,-56,51,hyp?I:W,132)));
    };
    const copy=(x,y,j,k=1)=>group(x,y,k,(j-1.5)*5,
      rect(-122,-165,254,338,H)+rect(-130,-175,254,338,W)+
      circle(-78,-116,24,j<2?G:Y)+line("M-35 -121H89 M-35 -101H49",6)+
      seq(6,i=>line("M-93 "+(-50+32*i)+"h"+(i%2?124:182),4,I)));
    switch(s){
      case 0:
        return scene("school")+cam(489,720,1+.083*p,actor(0,480,711,3,1,p<.46?"read":"think",{look2:[.4,.6]}))+
          desk(1140)+group(-500*(1-e(0,.35)),0,1,0,rail(1290,null,true));
      case 1:
        return scene("school",1)+actor(0,720-260*e(.38,1),717,2.13,-1,"hold")+
          group(248,713,1,0,circle(0,0,106,Y)+line("M-60 0L-10 48L78 -56",19,I,e(.05,.4)))+
          desk(1140)+seq(4,i=>copy(225+i*197,1264+375*(1-e(.26+i*.12,.58+i*.12)),i,.77));
      case 2:
        return scene("office")+desk(438)+seq(4,i=>{
          const a=e(.04+i*.11,.45+i*.11);
          return copy((i%2?738:329),i<2?711-1095*a:1160-260*a,i,1.12+.26*a);
        });
      case 3:
        return scene("school",2)+actor(1,270,645,1.84,1,"write")+actor(2,786,649,1.91,-1,"read")+
          desk(963)+rail(1070,17.5*e(0,.46))+rail(1306,17*e(.4,.91));
      case 4:
        return scene("court")+actor(3,350,717,2.53,1,"write")+desk(1160)+copy(550,1243,2,.81)+
          group(781,738,.87+.11*p,-6,circle(0,0,147,W)+
            line("M-69 -52C-65 -146 84 -130 68 -43C60 6 -5 -7 -5 47",21,I,e(.1,.66))+
            circle(-5,94,14*e(.65,.74),I,0));
      case 5:
        return scene("court",1)+desk(490)+rail(688,17.5)+rail(945,17)+rail(1230,32.5*e(.06,.81),true);
      case 6:
        return scene("studio")+group(540,913,1+.05*p,0,
          rect(-415,-361,830,706,P,6,25)+rect(-372,-315,744,225,W)+
          word("32,5  ?",-103,-167,93,I,331)+word("34",245,-167,93,I,180)+
          line("M-361 31H357",10)+seq(9,i=>line("M"+(-352+83*i)+" 36v"+(i%2?19:44),5))+
          path("M-169 -59H-37L-103 29Z",Y,6)+line("M145 -55V94",13)+
          line("M-103 121v33H145v-33",7,I,e(.19,.62))+
          group(20,240,.95+.09*pulse(.55,.93),0,word("1,5",0,27,84),e(.45,.75)));
      case 7:
        return scene("court",2)+cam(547,777,1.14-.14*p,
          actor(3,786,694,1.76,-1,"explain")+actor(0,290,764,2.11,1,"read",{expr:"sad"}))+
          desk(1133)+rail(1272,32.5,true);
    }
  }
}
