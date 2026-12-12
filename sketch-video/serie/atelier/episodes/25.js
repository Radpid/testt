export default {
  title: "رجعو للراديو اللول",
  direction: "Deux tirages de la même cheville. On suit le second à rebours jusqu’à ce que son trait coïncide avec celui du premier.",
  cast: [
    {name:"Le patient",look:"man",hair:"crown",beard:"short",outfit:"jacket"},
    {name:"Le médecin des urgences",look:"man",hair:"shortcurly",hairTone:"brown",glasses:true,outfit:"scrubs",beard:"short"},
    {name:"L’expert",look:"oldman",hair:"short",beard:"none",outfit:"coat"}
  ],
  beats: [
    ["راديو واحد","$hook","Le premier cliché bascule dans la lumière derrière le patient. Son regard descend vers la cheville.","shutter"],
    ["الدروج","السيد طاح فالدروج، وبقات رجلو اليسرى كضرّو. نهار تمانية أكتوبر مشى للمستعجلات ودار الراديو.","Travelling le long de la rampe, en descendant jusqu’à la marche où la chaussure a glissé.","wipe"],
    ["المستعجلات","الطبيب شاف التصويرة، وبان ليه باللي الكاحل غير تلوى. السيد رجع لدارهم بهاد التشخيص.","Contrechamp sur le médecin et le patient, le cliché entre les deux.","cut"],
    ["سبع سيمانات تقريبا","من بعد رجع للخدمة ومشى فالكونجي. دازت شي سبع سيمانات إلا شوية، ودار راديو آخر.","La valise roule avec le patient. Les feuillets du calendrier se détachent dans son sillage.","slide"],
    ["25.11.","هاد المرة بان الكسر، وحتى العظم تزحزح من بلاصتو. دابا نرجعو لتمانية أكتوبر، للراديو اللول.","Le second tirage remplit le cadre. Le premier revient par la gauche, en repérage sur le second.","shutter"],
    ["08.10.","فالتصويرة اللولة، العظم باقي فبلاصتو. وداك الخط الرقيق ديال الكسر؟ راه كان تما من اللول.","Même cadre, même os. Un cercle se trace au crayon gras autour du trait déjà présent.","cut"],
    ["الخبير","الخبير قال باللي شي واحد باقي عاد بادي يقدر ما يردّش ليه البال. ما قالش بلي هاد الطبيب كان مبتدئ.","L’expert se penche vers le cliché éclairé et lève les yeux pour préciser la nuance.","iris"],
    ["المراجعة","ولكن المختص كان خاصّو يشوف الكسر، إلا ما شافوش من اللول يشوفو فالمراجعة. وهنا فين جا المشكل.","Rapprochement sur le négatoscope. Le crayon suit le trait sans le couvrir.","wipe"],
    ["OLG Hamm","محكمة الاستئناف فهام أكّدات التعويض على الألم. السبيطار هو اللي خاصّو يخلّص للسيد عشرة لاف أورو.","Le tirage devient la pièce posée sur le dossier. Le montant rejoint le patient au premier plan.","page"]
  ],
  draw(s,p,A) {
    const {scene,actor,group,rect,path,line,circle,word,seq,prop,desk,cam,card,e,pulse,I,W,P,G,Y,H}=A;
    // Schéma du pilon tibial. La séparation appartient uniquement au cliché de novembre.
    const film=(x,y,k,nov=false,mark=0,rot=0)=>group(x,y,k,rot,
      rect(-212,-292,424,584,W,6,9)+rect(-197,-275,394,485,"#1C1A1C",2,4)+
      word(nov?"25.11.":"08.10.",0,269,51,I,325)+
      path("M-89 -265 L31 -265 Q24 -93 61 -6 L28 13 L14 44 L-12 58 L-19 79 Q-62 67 -91 96 Q-116 94 -105 45 Q-82 -12 -89 -265Z","#E6E6E1",3,W)+
      group(nov?21:0,nov?13:0,1,nov?3:0,path("M61 -6 Q79 52 63 84 Q31 72 -19 79 L-12 58 L14 44 L28 13Z","#E6E6E1",3,W))+
      path("M100 -265 L134 -265 Q123 -70 147 40 Q155 84 106 124 Q75 108 90 55 Q112 1 100 -265 Z M-104 133 Q-74 66 66 96 L84 153 L54 192 L-146 190Z","#C6C6C1",3,W)+
      line("M-69 -237 Q-54 -24 -81 46 M10 -244 Q1 -66 28 -21 M114 -235 L119 18",5,"#A7A7A1")+
      line("M61 -6 L28 13 L14 44 L-12 58 L-19 79",nov?6:3,nov?I:"#A7A7A1")+
      (mark?line("M111 33 C118 -65 -61 -85 -83 26 C-111 137 72 163 114 65 Q126 40 112 13",11,Y,mark):""));
    const studio=()=>scene("lab",2)+rect(55,448,970,890,G,8,35)+rect(76,467,928,843,P,4,22)+seq(9,i=>circle(182+i*90,1325,6,i===4?Y:I,1));
    switch(s) {
      case 0: return studio()+film(746,844-45*e(),1.08,false,0,13*(1-e(0,.35)))+
        actor(0,291,762,2.88,1,"think",{expr:"worried",look2:[1,.8*e()]});
      case 1: return cam(380+330*p,829+220*p,1.14,scene("corridor")+
        seq(7,i=>rect(-60+i*181,639+i*117,183,1200,P,5,0)+rect(-62+i*181,639+i*117,192,19,H,4,4))+
        line("M-50 262 L1124 1020",19,I)+seq(3,i=>line("M"+(118+362*i)+" "+(372+234*i)+"v265",10,I))+
        group(475+92*e(.12,.53),857+94*e(.34,.7),1.25,8+27*pulse(.2,.8),
          path("M-173 -1024 L-6 -1024 L22 -245 L6 -63 L-86 -52 L-101 -220Z",H)+path("M-90 -64 Q-110 8 -69 12 L115 8 Q142 -39 31 -48 L10 -72Z",W,6)+line("M-86 -87 L6 -95 M-83 -6 L121 -9 M24 -48 l-9 13 M42 -43 l-10 13",6))+
        line("M343 810 l64 19 M326 842 l69 15 M368 883 l37 -4",9,Y,e(.1,.45)));
      case 2: return scene("clinic")+film(546,725,.69)+actor(1,222,751,2,1,"explain")+actor(0,838,789,2,-1,"listen",{expr:"worried"});
      case 3: return scene("street")+seq(6,i=>group(155+i*49,672+430*e(.09*i,.4+.09*i),.74,-32+i*12,
        prop("calendar",0,0),1-e(.18+.09*i,.52+.09*i)))+
        actor(0,475+285*p,690,1.95,1,"walk")+
        group(238+285*p,1202,1,7,line("M-48 -108 V-230 H38 V-108",9)+rect(-106,-119,212,258,H,7,30)+
          rect(-59,-101,118,219,P,4,16)+prop("badge",2,-12,.57,-13)+circle(-66,151,15,I)+circle(74,151,15,I));
      case 4: return studio()+film(540,887,1.36,true)+film(-360+900*e(.59,1),887,1.36);
      case 5: return cam(562,926,1+.24*e(),studio()+film(540,887,1.36,false,e(.27,.79)));
      case 6: return scene("lab")+film(743,851,1.01,false,1)+actor(2,288,739,2.7,1,"speak",{headTilt:8-10*e(.32,.68),look2:[1,.48-.58*e(.35,.8)]});
      case 7: return cam(560,930,1+.27*e(),studio()+film(540,887,1.36,false,1)+
        prop("pen",714-108*e(.12,.8),997+116*e(.12,.8),1.1,119));
      case 8: return scene("court")+actor(0,315,767,2.56,1,"listen",{expr:"calm"})+desk(1130)+
        prop("folder",747,1254,1.95,9)+film(713,1210,.54,false,1,-7)+card("10.000 €",733,736-75*e(.23,.66),1.08,-4);
    }
  }
};
