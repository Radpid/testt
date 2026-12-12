export default {
  title:"شرجم البيت",
  direction:"Une façade vue de face, puis une chambre en plan. Le troisième étage s’éclaire. La chute reste hors champ, la pièce vide garde le cadre.",
  cast: [
    {name:"L’épouse",look:"oldwoman",hair:"longwave",hairTone:"grey",outfit:"jacket",glasses:true},
    {name:"Le résident",look:"oldman",hair:"short",beard:"none",hairTone:"grey",outfit:"sweater",glasses:false},
    {name:"La soignante",look:"woman",hair:"bob",hairTone:"dark",outfit:"scrubs"},
    {name:"Le juge",look:"man",hair:"short",hairTone:"grey",glasses:true,outfit:"robe"}
  ],
  beats:[
    ["≥ 50.000 €","$hook","L’épouse en gros plan. Un encadrement de fenêtre apparaît en contrechamp, loin derrière elle.","iris"],
    ["دار المسنّين","راجلها كان ساكن فدار ديال المسنّين. كان كيتلف، وفنفس الوقت كان باقي كيقدر يتحرّك مزيان.","Dans le couloir, le résident avance de son pas. La soignante tourne le regard vers lui.","slide"],
    ["3. Stock","وفهاد الدار، البيت اللي كان ساكن فيه هاد السيد كان فالطابق التالت.","Élévation de la façade. La lumière se pose sur une seule fenêtre du troisième étage.","wipe"],
    ["البيت خاوي","هاد السيد طاح من الشرجم ديال البيت ديالو، وتضرّ بزاف فديك الطيحة.","Plan fixe intérieur, sans chute. Le mouvement du rideau s’arrête.","cut"],
    ["من بعد","","Silence sur la chambre et le rideau immobile. Le carton annonce la disparition du résident.","cut"],
    ["الطلب ديال مراتو","مراتو طلبات على الأقل خمسين ألف أورو تعويض على المعاناة ديالو. هاد الفلوس هي اللي طلبات، ماشي اللي حكموا ليها بيها.","L’épouse tient le dossier. Le chiffre de la demande est souligné sur sa feuille.","page"],
    ["جوج محاكم","فالمحكمة اللولة ترفض الطلب ديالها، وحتى فالاستئناف ترفض. من بعد الملف وصل للمحكمة الفيدرالية.","Deux feuilles se rabattent, puis le dossier poursuit sa route vers la droite.","shutter"],
    ["شنو كان باين","هاد المحكمة شافت باللي ما عطاوش القيمة الكافية للعلامات ديال الخطر اللي كانت عند هاد السيد، ولا لشحال تقدر تكون العواقب خطيرة.","La fiche rejoint le plan de la chambre. Un arc de crayon relie les notes à la fenêtre.","iris"],
    ["BGH","لغات الحكم ديال الاستئناف ورجّعات ليهم الملف يعاودو يشوفو فيه. شنو تقرّر من بعد ما تأكّدناش منّو.","Le juge renvoie la chemise vers le bord du cadre, la fenêtre reste dans son champ.","slide"],
    ["السلامة والحرّية","القضية على المسؤولية ديال الدار، ما تحكمش على شي ممرّض بعينو. التشخيص بوحدو ما كافيش باش تقدّر الخطر على هاد الشخص.","Retour au résident dans le couloir, à hauteur des yeux. Le plan de la chambre s’efface.","cut"]
  ],
  draw(s,p,A){
    const {scene,actor,desk,prop,rect,path,line,word,seq,group,cam,circle,I,W,P,Y,H,G,e,t}=A;
    const windowFrame=(x,y,k,light,flutter=0)=>group(x,y,k,0,
      rect(-171,-235,342,470,W,9)+rect(-147,-211,294,421,light?Y:P,5)+
      line("M0 -209 V210 M-146 -75 H146",13)+rect(-199,230,398,21,H,6)+
      line("M-240 -265 H240",12)+seq(2,i=>{
        const dir=i?1:-1;
        return group(dir*192,-262,1,0,
          path("M-39 0 H39 Q"+(dir*38)+" 271 "+(58+flutter)+" 525 q-55 23 -119 0 Q"+(dir*41)+" 290 -39 0Z",W,6)+
          line("M-13 9 q"+(dir*32)+" 276 "+flutter+" 493",3,G));
      }));
    function house(){
      const r=e(.32,.68);
      return group(540,911+48*e(),1,0,
        rect(-383,-363,766,731,W,7)+rect(-417,-403,834,43,H,7)+
        seq(4,row=>group(0,-267+row*173,1,0,line("M-383 83 H383",5)+
          seq(5,col=>group(-283+col*142,0,1,0,col===2&&row===3?
            rect(-54,-61,108,145,H,5)+line("M0 -61 V84",4):
            rect(-47,-59,94,117,row===0&&col===3&&p>.38?Y:P,4)+line("M-47 -19 h94 M0 -59 v117",5)+rect(-54,58,108,12,H,2)))))+
        group(142,-267,1,0,circle(0,0,82+6*r,"none",8*r)));
    }
    const plan=(x,y,k,a)=>group(x,y,k,a,
      rect(-203,-247,406,494,W,6)+line("M-61 -195 H-155 V193 H85 M158 193 V-195 H61",14)+
      rect(-62,-204,124,18,Y)+line("M0 -219 v50 M84 195 v-73 Q157 122 157 195",4)+
      rect(-126,-111,121,251,H,5)+rect(-113,-97,95,62,W)+rect(55,-129,69,67,P)+
      line("M-124 -12 H-6 M59 37 h61 M61 57 h41",4));
    const empty=scene("care",2)+windowFrame(607,799,1.31,false,s===3?18*Math.sin(t*2)*(1-e(.32,.73)):0)+
      prop("chair",226,1141,1.17,-2);
    switch(s){
      case 0:return cam(334,732,1+.12*e(),scene("care")+windowFrame(753,824,.86,true)+
        actor(0,335,750,2.7,1,"sad",{look2:[1,.34]}));
      case 1:return scene("corridor")+actor(2,824,697,1.78,-1,"listen",{look2:[1,.16]})+
        actor(1,159+355*e(),784,1.69,1,"walk",{expr:"neutral"});
      case 2:return cam(693,680,1+.18*e(.28,.92),scene("street")+house());
      case 3:return cam(593,849,1+.053*e(0,.63),empty);
      case 4:return cam(593,849,1.053,empty)+group(540,1170,1,0,
        rect(-350,-83,700,166,I,0,15)+word("توفّى من الجروح ديالو",0,21,60,W,645),e(0,.15));
      case 5:return scene("office")+actor(0,355,724,2.54,1,"hold",{item:null,expr:"sad"})+
        group(721,1115-61*e(),.95,6,rect(-225,-225,450,450,W,6)+
          seq(3,i=>line("M-169 "+(-149+i*45)+" h"+(318-i*29),6))+
          line("M-171 82 h333",38,Y,e(.22,.62))+word("≥ 50.000 €",0,94,65,I,379));
      case 6:return scene("court",1)+actor(0,385,725,2.32,1,"sad")+desk(1116)+
        seq(2,i=>group(236+i*234,1195,1.04,-6+12*i,prop("sheet",0,0)+line("M-61 -68 l122 131 M61 -68 l-122 131",11,I,e(i*.24,.34+i*.24))))+
        prop("folder",663+163*e(.51,.89),1197,1.07,4);
      case 7:return scene("office",2)+desk(413)+plan(361,865,1.16,-5)+prop("clipboard",933-156*e(0,.46),997,1.65,7)+
        line("M731 877 Q604 538 353 627 M387 575 L343 630 L404 646",12,Y,e(.25,.79));
      case 8:return scene("court",2)+windowFrame(308,771,.77,false)+actor(3,727,703,2.04,-1,"explain")+
        desk(1166)+prop("folder",706-475*e(.24,.89),1202,1.31,-8*e());
      case 9:return cam(405,707,1+.09*e(),scene("corridor",1)+actor(1,286,773,1.96,1,"speak")+
        actor(2,766,690,1.92,-1,"listen")+group(540,1134,.81,4,plan(0,0,1,0),1-e(.18,.67)));
    }
  }
};
