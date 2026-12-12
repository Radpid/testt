export default {
  title:"شكون يخلّص النسخة؟",
  direction:"Une pièce roule du bac du copieur jusqu’au prétoire européen. La première feuille s’échappe, la pièce reste en arrière.",
  cast:[
    {name:"Le patient",look:"man",hair:"shortcurly",hairTone:"brown",beard:"none",outfit:"sweater"},
    {name:"La dentiste",look:"woman",hair:"ponytail",hairTone:"blond",outfit:"coat",glasses:true},
    {name:"La justice européenne",look:"woman",hair:"bob",hairTone:"grey",outfit:"robe"}
  ],
  beats:[
    ["النسخة اللولة","$hook","Une feuille jaillit du bac. Une pièce entre dans le cadre sous les yeux du patient.","slide"],
    ["طبيبة السنان","هاد السيد تداوى على سنانو عند واحد الطبيبة فألمانيا. شكّ باللي يمكن تكون دارت ليه شي غلطة فالعلاج.","La molaire imprimée devient l’enseigne du cabinet où la praticienne fait face au patient.","iris"],
    ["الملف","بغى نسخة من الملف ديالو باش يوجّد الدعوى ضدّها. الطبيبة بغاتو هو اللي يخلّص على النسخة.","La dentiste désigne le copieur. La pièce roule vers le dossier du patient.","cut"],
    ["جوج مرات","مشاو للمحكمة، وربح السيد. وصلو للاستئناف، وربح مرة خرى. الطبيبة زادت مشات للمحكمة الفيدرالية فألمانيا.","Panorama miniature des trois juridictions allemandes. La pièce passe devant les deux premières.","wipe"],
    ["EuGH","هاديك المحكمة سولات محكمة العدل الأوروبية. واش حيت غادي يستعمل النسخة باش يتابع الطبيبة، خاصّو يخلّص؟","La pièce s’immobilise face au cercle d’étoiles, le dossier franchit seul le seuil.","slide"],
    ["0 €","الجواب كان لا. فالأصل، المريض كياخد النسخة اللولة من المعطيات الشخصية ديالو فابور، حتى فهاد الحالة.","La pièce repart en sens inverse, le bac délivre la première feuille marquée zéro euro.","cut"],
    ["الوثائق كاملة","وإلا كان خاصّو الوثائق كاملة باش يفهم هاد المعطيات ويتأكّد منها، خاصّ النسخة تكون فيها حتى هاد الوثائق.","Le feuillet pivote et déploie les pièces nécessaires pour lire les données du dossier.","page"],
    ["غير اللولة","ردّو البال، هادشي على النسخة اللولة. ما قلناش كل مرة غادي يطلب نسخة غادي ياخدها فابور.","Le bac s’arrête après la première feuille. Au premier plan, le patient la lit.","shutter"],
    ["جوج حوايج","وواش الطبيبة غلطات فعلاج سنانو؟ هادي قضية خرى. المحكمة الأوروبية جاوبات على الحق ديالو ياخد المعطيات.","La feuille passe côté patient. La praticienne et le dossier médical restent de l’autre côté du cadre.","iris"]
  ],
  draw(s,p,A) {
    const {actor,scene,desk,prop,rect,path,line,circle,word,seq,group,cam,e,Y,I,G,H,W,P}=A;
    const tooth=(x,y,k)=>group(x,y,k,0,path("M0 -43 C77 -84 79 -9 58 13 Q40 102 20 57 Q1 -15 -15 51 Q-39 110 -54 14 C-88 -42 -47 -79 0 -43Z",W,6)+line("M-8 -42 Q10 -33 29 -41",4,G));
    const page=(x,y,k,a,free=false)=>group(x,y,k,a,rect(-124,-169,248,338,W,6)+tooth(0,-89,.7)+
      line("M-81 -6 H87 M-81 29 H59",6,G)+(free?word("0 €",0,121,73,I,173):line("M-81 67 H90 M-81 105 H81",5,G)));
    const coin=(x,y,r)=>group(x,y,1,r,circle(0,0,84,Y,7)+circle(0,0,65,P,4)+word("€",0,31,86));
    const copier=(x,y,k,q,free=false)=>group(x,y,k,0,rect(-236,-122,472,375,H,7,23)+rect(-218,-210,423,80,P,7,17)+
      rect(-176,-174,329,10,I)+rect(-239,-128,483,122,W,7,13)+circle(193,-67,22,Y)+
      rect(-203,-94,302,47,G)+rect(-190+242*q,-91,28,40,Y,1)+rect(-192,12,383,132,I)+
      line("M-213 201 H209 M-54 172 H49",6)+group(0,0,1,0,page(0,-195-80*q,.87,0,free),q)+rect(-205,-157,390,19,P,5));
    const hall=(x,y,k,on)=>group(x,y,k,0,path("M-128 -72 L0 -164 L127 -72Z",P,6)+seq(4,i=>rect(-106+61*i,-72,29,157,H))+
      rect(-126,87,252,31,P)+circle(0,-106,14,on?Y:G));
    const travel=e(.08,.89);
    switch(s) {
      case 0: return scene("office")+actor(0,257,690,2.25,1,"think")+desk(1275)+copier(701,1005,1.08,e(.08,.65))+coin(87+406*travel,1277,278*travel);
      case 1: return cam(536,729,1.13-.13*travel,scene("clinic")+circle(534,576,126,Y,6)+tooth(534,571,1.44)+actor(0,236,774,2,1,"speak",{expr:"worried"})+actor(1,816,719,2.1,-1,"listen"));
      case 2: return scene("clinic",1)+actor(1,275,728,2.17,1,"point")+copier(777,921,.9,.42)+desk(1180)+prop("folder",790,1221,1.35,7)+coin(83+491*travel,1202,335*travel);
      case 3: return scene("street")+line("M-12 1047 H1099",9)+seq(3,i=>hall(212+327*i,918,1.06,travel>i*.5))+coin(137+716*travel,1184,494*travel)+
        seq(2,i=>prop("check",213+326*i,590,.71*e(.11+i*.32,.24+i*.32)));
      case 4: return scene("court")+actor(2,743,804,2.38,-1,"think")+
        group(306,712,1,travel*30,seq(12,i=>group(0,0,1,30*i,path("M0 -237 L9 -219 L30 -218 L14 -202 L19 -181 L0 -192 L-19 -181 L-15 -202 L-31 -218 L-9 -219Z",Y,3))))+
        desk(1174)+coin(167+179*travel,1190,123*travel)+prop("folder",468+285*travel,1188,1.23,-4+8*travel);
      case 5: return scene("office")+copier(549,1040,1.25,travel,true)+coin(348-467*travel,1353,-322*travel);
      case 6: return scene("office")+group(540,916,1.4,0,seq(3,i=>page((i-1)*188*travel,Math.abs(i-1)*74*travel,1,(i-1)*18*travel)));
      case 7: return scene("office",2)+copier(279,1029,.89,0)+actor(0,743,731,2.77,-1,"read");
      case 8: return scene("clinic")+actor(1,801,688,2,-1,"hold")+actor(0,246,714,2.02,1,"listen")+desk(1164)+line("M532 415 V1400",9,I,travel)+
        prop("folder",756,1234,1.29,-6)+page(285,1203,.98,9,true);
    }
  }
};
