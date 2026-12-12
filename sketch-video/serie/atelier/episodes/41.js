export default {
  title:"وقّع دغيا",
  direction:"Le geste du stylo devient une aiguille. Deux cadrans permettent de séparer la signature immédiate des trois jours avant le bloc.",
  cast: [
    {name:"Le patient",look:"man",hair:"short",hairTone:"brown",beard:"moustache",outfit:"jacket"},
    {name:"La médecin",look:"woman",hair:"bun",hairTone:"grey",outfit:"coat",glasses:true},
    {name:"Le juge",look:"oldman",hair:"short",beard:"short",outfit:"robe",hairTone:"brown"}
  ],
  beats:[
    ["وقّع دغيا","$hook","La médecin finit de parler. La main du patient entame la signature, puis raccord au trait.","cut"],
    ["1. November","نهار اللول فنونبر، الطبيبة شرحات ليه المخاطر ديال العملية، وسالات الهضرة وهو يوقّع بلي موافق.","Insert du formulaire vu du dessus. La pointe suit les boucles de la signature sous un petit chronomètre.","page"],
    ["4. November","العملية ديال النيف والجيوب الأنفية دارها نهار ربعة فنونبر، يعني من بعد بتلات يام.","Feuillets traversant le bloc. La pendule des jours prend le relais au premier plan.","slide"],
    ["من بعد العملية","من بعد العملية لقاو عندو نزيف فالدماغ، وملي وصل الملف للمحكمة رجعو لداك التوقيع.","Gros plan du patient en chambre, le formulaire réapparaît par le bas du cadre.","iris"],
    ["Bremen","محكمة الاستئناف فبريمن شافت باللي ما دازش وقت كافي ما بين الشرح والتوقيع ديالو.","À la barre, le premier cadran s’agrandit et couvre la pointe du stylo.","shutter"],
    ["جوج توقيتات","ردّو البال، هادوك التلات يام دازو بين التوقيع والعملية، أما بين الشرح والتوقيع راه وقّع دغيا.","Double cadran. Le premier frémit, le second avance à trois reprises. Un trait les relie.","wipe"],
    ["BGH","المحكمة الفيدرالية لغات داك الحكم ورجّعات الملف باش يعاودو يشوفو فيه، حيت ما كايناش مدّة محدّدة خاصّها تدوز باش يوقّع.","Le dossier repart vers la gauche. Le juge accompagne le mouvement du regard.","slide"],
    ["القرار ديالو","المهم واش خلاّوه يختار بخاطرو، وإلا كان محتاج الوقت باش يفكّر، واش عطاوه داك الوقت.","Le formulaire reste du côté du patient. La médecin écoute, le stylo est posé à plat.","cut"],
    ["الملف رجع","فهاد القرار المحكمة ما حسماتش فالمسؤولية الطبية كاملة، وشنو وقع من بعد ما رجع الملف ما تأكّدناش منّو.","Les deux cadrans reviennent sur la chemise qui se referme à moitié.","page"]
  ],
  draw(s,p,A){
    const {scene,actor,desk,prop,rect,circle,line,path,seq,group,word,cam,e,pulse,W,I,Y,H}=A;
    const nib=(x,y,k,a)=>group(x,y,k,a,path("M0 0 L-17 -53 V-259 Q-4 -293 17 -259 V-53Z",Y,5)+
      line("M-17 -54 H17 M-17 -226 H17 M1 -228 V-147 M0 0 v-20",6));
    // La pointe et le trait partagent les mêmes coordonnées, y compris dans les boucles.
    const signature=()=>{
      const u=e(.07,.82), n=128;
      const at=q=>[-181+347*q+25*Math.sin(q*7*Math.PI),182+44*Math.cos(q*7*Math.PI)-68*q*(1-q)];
      const trace="M"+at(0).join(" ")+seq(Math.floor(n*u),i=>" L"+at((i+1)/n).join(" "))+" L"+at(u).join(" ");
      const [x,y]=at(u);
      return line(trace,6)+nib(x,y-66*e(.82,1),1.1,29);
    };
    const clock=(x,y,k,long=false)=>group(x,y,k,0,
      rect(-29,-200,58,51,H,5)+rect(-49,-221,98,33,Y,6,11)+circle(0,0,170,W,7)+
      seq(12,j=>group(0,0,1,j*30,line("M0 -150 V-126",6)))+
      group(0,0,1,long?90*(e(0,.23)+e(.3,.52)+e(.6,.81)):18*e(.13,.4),line("M0 20 V-116",13))+
      circle(0,0,15,Y)+ (long?group(0,60,.88,0,rect(-69,-31,138,69,Y)+word("3 Tage",0,16,40,I,122)):
        group(0,93,.7,0,nib(-39,0,.4,60)+line("M-60 2 h119",5))));
    const paper=(x,y,k,a)=>group(x,y,k,a,rect(-273,-294,546,588,W,6)+rect(-212,-233,175,44,Y)+
      seq(5,i=>line("M-212 "+(-128+50*i)+" h"+(i===4?249:414),6))+line("M-211 226 H206",4));
    switch(s){
      case 0:return cam(397,997,1+.12*e(),scene("clinic")+actor(1,790,706,1.94,-1,p<.48?"speak":"listen")+
        actor(0,276,700,1.99,1,p<.48?"nod":"write")+desk(1170)+group(438,1235,1,-6,
          rect(-176,-80,352,160,W)+line("M-109 14 Q-36 -60 -65 20 T25 15 T111 9",6,I,e(.54,.91))));
      case 1:return scene("office")+desk(425)+group(501,904,1.28,-7,
        paper(0,0,1,0)+signature())+
        clock(790,618,.9);
      case 2:return scene("theatre")+actor(0,357,787,2.38,1,"listen",{outfit:"casual",expr:"worried"})+
        clock(765,772,1.12,true)+group(543,1208,1,0,rect(-273,-66,546,132,W)+
          seq(4,i=>circle(i*135-198,0,45,p>i*.245?Y:W)+word(String(i+1),i*135-198,17,48)));
      case 3:return cam(400,699,1+.11*e(),scene("ward")+actor(0,434,776,2.95,1,"idle",{outfit:"casual",expr:"pain",headTilt:-8})+
        paper(772,1347-287*e(.17,.79),.76,10));
      case 4:return scene("court",1)+actor(2,740,712,2.13,-1,"explain")+desk(1165)+nib(334,1217,1.3,18)+clock(342,858,.88+.48*e());
      case 5:return scene("studio")+line("M292 779 L758 1039",18,Y,e(.22,.77))+clock(321,752,1.13)+clock(750,1035,1.15,true);
      case 6:return scene("court",2)+actor(2,620,698,2.35,-1,"point",{look2:[.4+.6*e(),.6]})+
        desk(1150)+prop("folder",836-587*e(.05,.81),1202,1.4,-12*pulse());
      case 7:return scene("clinic",2)+actor(0,284,695,2.05,1,"think")+actor(1,796,727,1.83,-1,"listen")+
        desk(1166)+group(319,1254,1,-6,rect(-184,-95,368,190,W)+nib(-120,49,.86,84));
      case 8:return scene("office")+actor(2,522,694,2.12,1,"read")+desk(1181)+group(532,1131,1,0,
        rect(-327,-191,654,383,H)+rect(-289,-214,578,364,W)+
        path("M-327 192 L-350 "+(100-203*e())+" h700 L327 192Z",Y,6)+clock(-146,27,.73)+clock(146,27,.73,true));
    }
  }
};
