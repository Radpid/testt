export default {
  title:"الفحص والتصويرة",
  direction:"Sur le négatoscope, deux comptes rendus changent de place. Un point d’interrogation reste attaché à l’échographie initiale, même au retour en mars.",
  cast: [
    {name:"La patiente",look:"woman",hair:"bob",hairTone:"brown",outfit:"sweater"},
    {name:"La gynécologue",look:"woman",hair:"ponytail",hairTone:"blond",outfit:"coat"},
    {name:"La juge",look:"oldwoman",hair:"shortcurly",glasses:true,outfit:"robe",hairTone:"brown"}
  ],
  beats:[
    ["40.000 €","$hook","Visage inquiet de la patiente. Le premier compte rendu descend dans le rail lumineux.","shutter"],
    ["41 Jahre","هاد السيدة كان عندها واحد وربعين عام، وطبيبة النسا حسّات بواحد الكتلة ملي فحصات ليها الثدي.","Champ à deux, la gynécologue explique. Resserrement sur le regard de la patiente.","cut"],
    ["باقي الشك","دارو ليها الإيكو، وحتى بالإيكو بقا صعيب يعرفو شنو هي هاديك الكتلة بالضبط.","Un faisceau balaie l’écran d’échographie. Le point d’interrogation reste en suspens.","iris"],
    ["März","فمارس دارت الماموگرافي، والتصويرة تصنّفات فالصنف اللول، يعني ما بان فيها والو مشبوه.","Sous la pince du négatoscope, le premier rapport se déplie sur le chiffre un.","slide"],
    ["الوجع تزاد","غير هو الوجع بقا كيزيد عليها، وفشهر ستة عاودات دارت ماموگرافي مرّة خرى.","Portrait de la patiente. Le deuxième feuillet entre par le bord droit et passe devant le premier.","wipe"],
    ["BI-RADS 5","هاد المرّة التصويرة تصنّفات فالصنف الخامس، وخداو ليها عيّنة، والتحليل ديالها أكّد باللي عندها السرطان.","Les deux rapports côte à côte. Le second s’avance vers nous, chaque date reste visible.","shutter"],
    ["التصويرة اللولة","واش السرطان كان باين فمارس وتفلت ليهم؟ المحكمة لقات باللي ما كانش ممكن يبان فهاديك التصويرة.","Marche arrière sur mars. Retour au rapport seul sous la loupe, sans ajouter de lésion.","slide"],
    ["العيّنة","المحكمة ما حمّلاتش المسؤولية لمركز الأشعة. طبيبة النسا ما قدراتش تْبيّن باللي أصرّات على أخذ العيّنة اللي كانت لازمة فهاد الحالة.","Le point d’interrogation revient près de la gynécologue. L’écran laisse place au dossier.","iris"],
    ["OLG Hamm","المحكمة حكمات على الطبيبة بربعين ألف أورو تعويض على المعاناة، والحق فيه داز للورثة. ما تأكّدناش واش الحكم ولى نهائي.","La juge relit le dossier. Le montant s’inscrit sur le feuillet transmis aux héritiers.","page"]
  ],
  draw(s,p,A){
    const {scene,actor,desk,prop,rect,circle,path,group,cam,word,line,seq,I,W,Y,H,G,e,t}=A;
    const panel=(x,y,k)=>group(x,y,k,0,rect(-221,-305,442,610,H,6,24)+rect(-203,-287,406,574,W)+
      seq(3,i=>circle(i*24-23,269,6,i===0?Y:G,1)));
    const report=(x,y,k,second=false,a=0)=>group(x,y,k,a,rect(-174,-223,348,446,W,5)+
      rect(-67,-242,134,41,H,5)+word(second?"Juni":"März",0,-118,70)+line("M-128 -87 H128",5)+
      word("BI-RADS",0,-12,51,I,283)+circle(0,98,82,second?Y:W,5)+word(second?"5":"1",0,147,124));
    const query=(x,y)=>group(x,y+9*Math.sin(2*t),.77+.22*e(.12,.49),-6,circle(0,0,91,Y,6)+word("?",0,59,157));
    const scan=group(0,0,1,0,rect(-215,-218,430,449,W,8,33)+rect(-193,-194,386,350,I)+
      path("M0 -155 L-156 62 Q0 198 156 62Z",H,4)+
      group(0,-155,1,34*Math.sin(2.4*t),path("M0 0 L-12 249 H12Z",Y,0))+
      seq(4,i=>circle(-135+i*42,190,10,i?W:Y)));
    switch(s){
      case 0:return scene("lab")+panel(755,823,1.04)+report(755,823-179*(1-e(0,.51)),1)+
        actor(0,303,781,2.38,1,"listen",{expr:"worried",look2:[1,.47]});
      case 1:return cam(334,702,1+.11*e(),scene("clinic")+actor(0,287,771,2.01,1,"listen")+
        actor(1,792,706,1.93,-1,"explain")+desk(1213)+prop("clipboard",515,1229,.93,-21));
      case 2:return scene("lab",2)+actor(1,782,749,2.13,-1,"think")+desk(1144)+
        rect(281,987,80,164,H)+group(321,798,1,0,scan)+query(482,1003);
      case 3:return scene("lab")+actor(1,270,761,2.08,1,"read",{item:null})+panel(723,896,1.21)+
        report(723,820+67*e(),.95+.34*e(),false,-6*(1-e()));
      case 4:return scene("clinic",2)+report(740,827,.89,false,7)+
        actor(0,323,781,2.67,1,"idle",{expr:"pain",headTilt:-7})+
        report(1225-493*e(.08,.58),917,.97,true,-6);
      case 5:return scene("lab",3)+panel(540,867,1.42)+report(314,821,1.06-.18*e(),false,-6)+
        report(729,884,1+e()*.3,true,4-4*e());
      case 6:return scene("lab")+report(379,864,1.43)+actor(2,786,762,1.9,-1,"think")+
        group(353+26*e(),989+14*e(),1,0,line("M97 96 l101 105",27)+circle(0,0,136,"none",10)+circle(0,0,128,"none",5));
      case 7:return scene("clinic")+actor(1,703,738,2.41,-1,"read")+desk(1228)+
        group(309,800,.85,-4,scan)+prop("folder",342,1379-256*e(.34,.9),1.52,-8)+query(318,876);
      case 8:return scene("court")+actor(2,527,709,2.14,-1,"read")+desk(1109)+group(540,1221,1,-2,
        rect(-332,-101,664,203,W,6)+line("M-239 34 h483",48,Y,e(0,.51))+word("40.000 €",0,35,102));
    }
  }
};
