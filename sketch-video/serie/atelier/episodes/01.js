export default {
  title:"الفحص سالا",
  direction:"La caméra suit le rail de l’IRM. Le décompte s’arrête, les chevrons continuent jusque dans le jugement.",
  cast:[
    {name:"Le patient",look:"man",hair:"crown",hairTone:"grey",beard:"moustache",outfit:"sweater"},
    {name:"Le stagiaire",look:"man",hair:"shortcurly",hairTone:"brown",glasses:true,outfit:"scrubs"},
    {name:"La juge",look:"woman",hair:"bob",outfit:"robe"}
  ],
  beats:[
    ["30.000 €","$hook","Ouverture dans l’anneau de l’IRM. Le patient grimace sur le plateau, en perspective depuis le pied du lit.","iris"],
    ["MRT","هاد السيد كان كيضرّو راسو وعنقو. مشى لواحد المركز ديال الراديو باش يدير ليريم.","Recul de la caméra dans la salle d’imagerie, patient face à la machine.","slide"],
    ["سالا الفحص","داز الفحص، ودابا بقى غير يخرّجوه من الماكينة. هاد الخدمة عطاوها لواحد السطاجير.","Le décompte tombe à zéro près du stagiaire aux commandes.","cut"],
    ["الدراع اليسر","غير بدات الطبلة كتخرج من الماكينة، حتى تحصر ليه دراعو اليسر وبدا كيعيط.","Plan de détail du chariot. Le bord du tunnel et le bras stylisé se rejoignent.","shutter"],
    ["باقا كتخرج","السطاجير سمعو، ومشى يجيب اللي يعاونو. ولكن مشى وخلّى الطبلة باقا كتخرج!","Travelling vers la sortie. Les chevrons du plateau avancent encore au premier plan.","slide"],
    ["Stopp","كان كاين زرّ باش يوقّفها. السيد تكسّر ليه العضم اللي بين الكتف والكوع.","Insert circulaire du bouton, retour sur le visage du patient.","iris"],
    ["السطاجير","فالمحكمة، ملي جاو يشوفو واش السطاجير دار خدمتو كيف خاصها تدار، مع من قارنوها؟","La juge replonge dans le dossier, la silhouette du stagiaire revient en amorce.","wipe"],
    ["المسؤولية","مع شي واحد مكوّن فهاد الخدمة. واخّا المركز عطاها لسطاجير، الخدمة خاصّها تدار بنفس المستوى.","Contrechamp sur le stagiaire. Le rail pivote visuellement en barre du tribunal.","cut"],
    ["LG Dortmund","فالحكم الابتدائي فدورتموند، المحكمة حكمات على المركز يخلّص للسيد تلاتين ألف أورو على الوجع ديالو، وزيد عليها الفوايد.","Le jugement vient se poser devant le patient. La réglette s’immobilise.","page"]
  ],
  draw(s,p,A) {
    const {scene,actor,prop,desk,cam,group,rect,path,line,circle,word,seq,I,P,Y,W,G,H,e,pulse,t}=A;
    const ring=(x,y,k)=>group(x,y,k,0,
      rect(-294,-292,588,735,W,7,130)+rect(-268,-270,536,680,P,4,126)+
      circle(0,0,248,W,6)+circle(0,0,202,G,6)+circle(0,0,177,H,4)+
      seq(13,i=>group(0,0,1,-90+15*i,line("M0 -216v-18",i%3?4:9)))+
      rect(-93,251,186,63,I,4,12)+word("00:00",0,296,44,Y)+
      circle(201,278,25,Y,5)+circle(201,278,13,W,3)+
      path("M-154 131L154 131 231 204 -231 204Z",W,6));
    const rail=(y,travel)=>group(0,y,1,0,
      rect(-200,-16,1510,172,G,7,29)+rect(-190,0,1510,115,W,5,20)+
      seq(12,i=>group((i-2)*129+travel%129,56,1,0,path("M-29 -32H3L36 0 3 32H-29L3 0Z",Y))));
    const booth=()=>scene("lab",2)+ring(307,760,.89);
    const patient=(x=507,y=765,k=1)=>group(x,y+18*e(),k,0,
      path("M-194 47L-391 419H391L194 47Z",P,6)+
      path("M-225 31Q-249 -108 -183 -105Q0 -79 185 -104Q246 -111 221 30L210 105Q0 158 -211 105Z",W,6)+
      path("M-208 342L-169 129Q-162 78 0 84Q157 78 169 129L208 342Z",H,7)+
      actor(0,0,-12,2.38,1,"idle",{only:"head",view:"front",expr:p<.35?"shock":"pain",headTilt:-5*e()})+
      group(0,4*Math.sin(t*2),1,0,
        path("M-195 180Q-153 141 0 169Q120 139 192 179L334 421H-332Z",W,7)+
        path("M-195 180Q-158 148 -43 169T192 179L222 235Q113 203 4 227Q-151 192 -225 237Z",P,6)+
        line("M-107 245Q-143 319 -166 403M94 252Q115 355 182 401M70 249L93 310",5,G)));
    switch(s){
      case 0:return cam(510,760,1+.11*e(),scene("clinic")+ring(507,779,1.21)+
        patient()+rect(97,1159,817,202,H,6,25)+rail(1180,290*p));
      case 1:return cam(615,845,1.1-.1*e(),booth()+actor(0,760,706,1.95,-1,"think",{expr:"worried"})+
        line("M624 540l-47 -40M673 507l-3 -51M614 590l-54 -7",7,I,e(0,.35)));
      case 2:return booth()+patient(306,744,.64)+rect(55,992,485,299,H,6,26)+
        rect(133,1052,325,125,I,6,19)+word(p<.45?"00:01":"00:00",295,1144,85,Y)+actor(1,768,713,1.89,-1,p<.36?"listen":"reach",{look2:[.7,.8]})+
        rect(-30,1325,1130,136,H,4)+rail(1220,210*e(.48,1));
      case 3:return scene("lab")+cam(585,820,1+.14*e(),ring(327,810,1.9)+
        group(360+130*e(0,.47),785,1,0,
          path("M-600 -91H-147L-111 73H-600Z",P,6)+
          path("M-155 -61Q-33 -52 69 -31C117 -32 121 32 73 38L-142 42Z",W,6)+
          path("M-207 -97L-113 -76 -129 71 -212 68Z",H,5))+
        path("M571 568Q620 749 572 960L930 960V568Z",P,7)+
        group(571,788,.65+.35*pulse(.4,1),0,line("M-64 -78l-57 -64M-23 -100l6 -72M-80 86l-52 43",11,I,e(.34,.52)))+
        rail(982,285*p));
      case 4:return scene("corridor")+ring(200,735,.8)+patient(200,729,.58)+rect(-70,954,531,243,H,5,21)+actor(1,518+615*e(.14,.93),718,1.94,p<.15?-1:1,p<.15?"shock":"walk",{expr:"worried"})+
        rect(-30,1291,1130,196,H,5)+rail(1196,421*p);
      case 5:return scene("clinic",2)+actor(0,345,787,2.7,1,"sad",{expr:"pain"})+
        group(767,840,.81+.18*e(),0,circle(0,0,183,W,8)+circle(0,0,141,I,5)+circle(0,-14,136,Y,5)+rect(-45,-59,90,90,I,4,6));
      case 6:return scene("court")+actor(2,328,694,2,1,p<.47?"read":"explain")+desk(1110)+
        actor(1,815,887,2.36,-1,"listen",{expr:"worried"});
      case 7:return scene("court",1)+actor(1,408,733,2.61,1,"listen",{headTilt:6*e()})+
        prop("scale",783,973,1.22,5-9*e())+rail(1150,265*p)+desk(1240-93*e(.36,.84));
      case 8:return scene("court")+actor(0,312,745,2,1,"listen")+desk(1170)+
        group(697,1180-317*e(0,.45),1,-7+10*e(),rect(-216,-231,432,462,W,6,9)+prop("scale",0,-115,.75)+
          rect(-181,3,362,97,Y,0)+word("30.000 €",0,74,68,I,335)+line("M-147 144H138M-147 186H75",5,G,e(.36,.84)))+
        rail(1250,224*e(0,.59));
    }
  }
}
