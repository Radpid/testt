export default {
  title:"مسحات التصاور",
  direction:"On ne voit jamais le visage du bébé. Des cadres vides s’empilent dans le téléphone puis disparaissent. La lettre, elle, demeure.",
  cast:[
    {name:"L’infirmière",look:"woman",hair:"bob",hairTone:"brown",glasses:true,outfit:"scrubs"},
    {name:"La juge",look:"oldwoman",hair:"shortcurly",hairTone:"grey",outfit:"robe"}
  ],
  beats:[
    ["الطرد تلغى","$hook","Le téléphone passe devant la soignante. Une lettre marquée d’une croix surgit du bas.","shutter"],
    ["الأطفال","هاد الممرضة كانت خدامة فالإنعاش ديال الدراري الصغار. وكانت كتهلّا فواحد الرضيع، وتعلّقات بيه بزاف.","Le regard de l’infirmière descend vers un petit berceau couvert. Le mobile tourne.","wipe"],
    ["Facebook","فالحساب الشخصي ديالها فالفيسبوك، حطّات تصاور ديال هاد الرضيع، ومن بينها وحدة اللي فيها هي معاه.","Au-dessus du mobile, raccord sur les cadres photo anonymes qui s’empilent dans le téléphone.","iris"],
    ["مسحاتهم","غير هوما هضرو معاها فالخدمة على هاد التصاور، حتى مشات مسحاتهم من الحساب ديالها.","Plan de face du téléphone. Les cadres se replient dans la corbeille.","cut"],
    ["Kündigung","واخا مسحاتهم، طردوها من الخدمة. وملي وصل الملف للمحكمة، لقاو راسهم قدّام جوج ديال الأسئلة.","La lettre cache le téléphone vide. Recul jusqu’au visage de la soignante.","page"],
    ["بلا إذن","واش عندها الحق تنشرهم بلا ما تاخد الإذن؟ لا. والمحكمة شافت باللي هادشي اللي دارت خطير.","La juge replace le cadre vide dans le dossier, sous un cadenas.","slide"],
    ["Abmahnung","واش خاصّهم يطردوها؟ فهاد الحالة بالضبط، المحكمة شافت باللي كان يكفي ينبّهوها. وأكّدات باللي الطرد ما عندو حتى مفعول.","L’avertissement demeure au premier plan et la lettre de licenciement s’écarte.","cut"],
    ["الكونطرا","وحتى الطلب اللي دارو المشغّل باش المحكمة هي اللي تسالي الكونطرا ديالها، حتى هو ترفض.","L’enveloppe revient du côté d’où elle était partie. Le contrat reste sur le bureau.","page"],
    ["السرّ المهني","الطرد تلغى، ولكن هادشي ما كيخليش النشر مسموح. حتى فالحساب ديالك، السرّ المهني كيبقى سرّ مهني.","Le cadenas se ferme sur l’écran. Dernier raccord avec le mobile du berceau.","iris"]
  ],
  draw(s,p,A) {
    const {actor,scene,desk,word,group,rect,path,line,circle,seq,prop,cam,I,G,H,Y,W,P,e,pulse,t}=A;
    const mobile=(x,y,k)=>group(x,y,k,4*Math.sin(t*1.5),
      line("M0 -450V0M-157 16Q0 -18 157 16",7)+
      seq(3,i=>group((i-1)*144,14,1,7*Math.sin(t*2+i),line("M0 0v"+(114+i%2*71),4)+
        (i===1?prop("heart",0,200,.54):path("M0 66L16 98 57 108 28 135 36 173 0 157 -33 173 -26 135 -56 108 -16 98Z",i?H:Y,4)))));
    const frame=()=>rect(-147,-122,294,244,W,5)+rect(-124,-98,248,172,H,4)+
      line("M-91 99H41",5,G);
    const phone=(x,y,k,disappears=false,blank=false)=>group(x,y,k,-3+4*e(),
      rect(-221,-396,442,793,I,5,39)+rect(-198,-366,396,726,P,3,26)+
      rect(-69,-375,138,29,I,4,9)+circle(-132,-285,33,Y,4)+
      line("M-65 -297H141M-65 -267H77",8,G)+
      (blank?"":seq(3,i=>{
        const j=disappears?e((2-i)*.16,.46+(2-i)*.16):1-e(i*.14,.38+i*.14);
        return group((i-1)*14,(i-1)*56+(disappears?244:-141)*j,1-.94*j,i*8-8+29*j,frame(),1-j);
      }))+
      (disappears?group(0,254,1,-7*pulse(),rect(-43,-32,86,83,Y,4,10)+
        line("M-56 -38H56M-21 -48H21M-16 -7V34M16 -7V34",7)):""));
    const letter=(x,y,k,a,invalid=false)=>group(x,y,k,a,
      rect(-202,-212,404,424,W,6)+word("Kündigung",0,-114,59,I,365)+
      seq(4,i=>line("M-154 "+(-61+i*42)+"h"+(292-51*(i%2)),5,G))+line("M7 153q58 -88 32 -21t120 -7",5)+
      (invalid?line("M-142 -72L123 173M136 -76L-104 164",21,I,e(.34,.67)):""));
    switch(s){
      case 0:return scene("care")+actor(0,331,710,2.4,1,"shock")+phone(743,880,.9)+
        letter(620,1547-423*e(.04,.44),.92,12,true);
      case 1:return cam(576,887,1+.07*e(),scene("care")+actor(0,326,725,2.16,1,"idle",{expr:"love",look2:[.7,.98],headTilt:7*e()})+
        mobile(748,576,.95)+group(643,1091,1,0,
          line("M-171 81L-193 279M171 81L193 279",18)+
          circle(-194,283,24,H,5)+circle(195,283,24,H,5)+
          path("M-277 -102Q-107 -141 74 -81Q264 -271 282 -98Z",P,5)+
          path("M-296 -119H295L250 82Q242 111 192 111H-202Q-249 111 -252 82Z",W,6)+
          rect(-309,-127,617,35,H,5,13)+seq(7,i=>line("M"+(-199+66*i)+" -62v122",7,G))));
      case 2:return scene("home",1)+actor(0,281,775,2.08,1,"idle",{outfit:"sweater",expr:"smile"})+phone(728,890,.98);
      case 3:return scene("home")+phone(521,889,1.18,true);
      case 4:return cam(709,834,1.16-.16*e(),scene("office")+actor(0,304,711,2.15,1,"sad")+
        phone(742,905,.86,false,true)+letter(728,1486-537*e(.1,.54),1,7));
      case 5:return scene("court")+actor(1,317,706,2.03,1,"read")+desk(1184)+
        group(748,889,1.17,4,frame()+prop("lock",0,-115+97*e(),.95));
      case 6:return scene("court")+actor(1,726,712,2.09,-1,"speak")+desk(1144)+
        group(348,938,1,-5,rect(-199,-209,398,418,W,5)+word("Abmahnung",0,-101,57,I,365)+prop("alert",0,43,1.01))+
        letter(390-672*e(.08,.67),952+116*e(),1.08,-7-22*e(),true);
      case 7:return scene("court",1)+actor(0,302,762,2.06,1,"listen",{outfit:"sweater"})+desk(1134)+
        prop("sheet",676,1098,1.8,8)+prop("envelope",758+514*e(.23,.94),771-96*pulse(),1.32,-5+22*e());
      case 8:return scene("care")+mobile(745,557,.91)+phone(357,919,.94,false,true)+
        group(353,931,1.22,0,rect(-54,-171+56*e(.18,.67),108,143,"none",19,48)+
          rect(-87,-38,174,142,Y,6,12)+circle(0,14,18,I)+line("M0 16V68",17));
    }
  }
}
