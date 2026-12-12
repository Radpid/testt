export default {
  title:"فين مشات الزيادة؟",
  direction:"Deux jauges de temps de travail butent sur un seuil commun. Le relevé se corrige en heures, une enveloppe distincte arrive en euros.",
  cast: [
    {name:"La soignante en dialyse",look:"woman",hair:"longwave",hairTone:"grey",glasses:true,outfit:"scrubs"},
    {name:"Le service de paie",look:"man",hair:"shortcurly",beard:"short",outfit:"sweater"},
    {name:"La cour fédérale",look:"woman",hair:"short",hairTone:"grey",outfit:"robe"}
  ],
  beats:[
    ["جوج حسابات","$hook","Deux rouleaux sortent du même boîtier devant la soignante, l’un en heures et l’autre en euros.","shutter"],
    ["الدياليز","هاد السيدة خدامة فمركز ديال تصفية الدم. فالكونطرا ديالها، كتخدم غير ربعين فالمية من الوقت الكامل.","Déplacement le long d’une machine de dialyse vers le badge de la soignante et sa jauge de temps.","slide"],
    ["129 h 24","وملي طلات على الحساب ديال السوايع، كان عندها مية وتسعود وعشرين ساعة وربعة وعشرين دقيقة زايدة.","Le compteur des heures déjà acquises défile sur le relevé. La soignante suit les chiffres.","cut"],
    ["30 %","إيوا السوايع راه محسوبين ليها. اللي ناقص هو الزيادة ديال تلاتين فالمية. وعلاش ما تحسباتش ليها؟","Le crédit reste immobile. La seconde ligne se découvre sous la première, encore vide.","page"],
    ["الوقت الكامل","على حساب الاتفاقية ديالهم، باش تستافد من الزيادة كان خاصّها تفوت حتى عدد السوايع ديال اللي خدام الوقت كامل.","Deux jauges se remplissent. Une seule butée traverse les deux règles à la hauteur du temps plein.","wipe"],
    ["40 %","يعني تقدر تفوت السوايع اللي فالكونطرا ديالها، وتبقى بعيدة على داك الحدّ. وداكشي اللي طرا ليها.","Gros plan sur l’intervalle entre les deux repères. Une hachure montre la plage sans majoration.","cut"],
    ["38 h 49","المحكمة الفيدرالية ديال الشغل حكمات باش يزيدوها فالحساب تمانية وتلاتين ساعة وتسعود وربعين دقيقة على ودّ هاد الزيادة.","La cour fait apparaître une ligne de crédit supplémentaire, sans effacer le premier montant.","slide"],
    ["250 €","وزيد عليها ميتين وخمسين أورو، تعويض على التمييز غير المباشر بين العيالات والرجال. هادي حاجة خرى.","Une enveloppe en euros se détache du relevé. Le geste du service de paie distingue les deux montants.","page"],
    ["الاتفاقية","علاش تمييز؟ المحكمة شافت شكون كيخدم بالوقت الجزئي عندهم. هاد الحكم مرتبط بالاتفاقية ديالهم وبالناس اللي كيخدمو تما.","Retour au vestiaire et à la convention entre les mains de la soignante. Les deux unités se séparent.","iris"]
  ],
  draw(s,p,A) {
    const {actor,scene,desk,prop,rect,path,line,circle,word,seq,group,cam,e,Y,I,W,P,H,G}=A;
    const q=e(.07,.82);
    const counter=(x,y,k,txt)=>group(x,y,k,0,rect(-225,-77,450,154,I,5,21)+
      seq(7,i=>line("M"+(-157+53*i)+" -53 V52",2,"#494946"))+word(txt,0,29,79,Y,408));
    const machine=(x,y)=>group(x,y,1,0,
      rect(-137,-245,274,566,H,7,23)+rect(-162,-415,324,213,W,8,21)+rect(-132,-386,262,150,I)+
      line("M-103 -350 H69 M-103 -309 H44 M-103 -268 H103",11,Y)+
      circle(0,-65,86,P,8)+group(0,-65,1,570*p,seq(3,i=>group(0,0,1,120*i,circle(0,-43,17,G))))+
      line("M-144 -103 C-302 -91 -90 185 -27 71 C17 -12 183 -2 205 67 Q257 267 8 226",10,G)+
      rect(154,29,71,168,P,6,25)+rect(162,58,54,112,Y,3)+rect(-159,311,318,33,G)+circle(-102,365,22,I)+circle(102,365,22,I));
    const board=(x,y,k,bonus)=>group(x,y,k,0,rect(-330,-245,660,490,H,7,29)+rect(-301,-213,602,425,W,3)+
      counter(0,-96,1,"129 h 24")+(bonus?counter(0,97,1,"+38 h 49"):line("M-219 135 H220",7,G)));
    const scales=(extra)=>group(540,916,1,0,rect(-444,-374,888,748,W,7,24)+
      seq(2,i=>group(-340,-214+i*305,1,0,word(i?"100 %":"40 %",i?564:158,-29,66,I,193)+
        rect(0,0,680,113,P,6)+rect(0,0,(i?680:272)*(extra?1:q),113,i?G:Y,4)+
        (!i&&extra?rect(272,0,408*q,113,H,3):"")+seq(11,j=>line("M"+(68*j)+" 117 v26",5))))+
      line("M340 -311 V305",12,I,extra?1:e(.35,.76))+
      line("M-68 -263 V-23",8,I,extra?1:e(.18,.72)));
    switch(s) {
      case 0: return scene("lab")+actor(0,297,753,2.77,1,"think")+counter(757,689+51*q,.91,"38 h 49")+counter(757,852+80*q,.91,"250 €");
      case 1: return cam(380,933,1.17-.17*q,scene("clinic")+machine(321,953)+actor(0,786,682,1.98,-1,"hold",{item:"badge"})+counter(767,1242,.74,"40 %"));
      case 2: return scene("office")+actor(0,307,692,2.48,1,"listen",{look2:[1,.62]})+desk(1120)+
        counter(698,1124,1.21,Math.floor(q*129)+" h "+String(Math.floor(24*q)).padStart(2,"0"));
      case 3: return scene("office")+board(540,893,1.29,false)+group(0,0,1,0,word("+30 %",540,1029,90,G),q);
      case 4: return scene("office",1)+scales(false);
      case 5: return cam(659,741,1+.083*q,scene("office",1)+scales(true));
      case 6: return scene("court")+actor(2,741,675,2.2,-1,"read")+desk(1116)+
        board(408,1063,1,false)+group(0,0,1,0,counter(408,1160,1,"+38 h 49"),q);
      case 7: return scene("office")+actor(1,269,690,2.09,1,"explain")+desk(1192)+board(303,1234,.68,true)+
        group(754,1182-291*q,1,8-8*q,prop("envelope",0,0,1.68)+counter(0,63,.8,"250 €"));
      case 8: return scene("locker")+actor(0,501,708,2.55,1,"read",{item:"book"})+desk(1294)+
        counter(394-131*q,1302,.77,"38 h 49")+counter(686+114*q,1302,.77,"250 €");
    }
  }
};
