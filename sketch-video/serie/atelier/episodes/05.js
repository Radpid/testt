export default {
  title:"حيّدات البلوزة",
  direction:"Une publicité vue dans un miroir de loge. La veste tombe hors champ, tandis que son reflet en blouse reste derrière le produit.",
  cast:[
    {name:"La dermatologue",look:"woman",hair:"longwave",hairTone:"dark",outfit:"coat"},
    {name:"La juge",look:"woman",hair:"bun",glasses:true,hairTone:"grey",outfit:"robe"}
  ],
  beats:[
    ["البلوزة","$hook","Le voyant de tournage s’allume, la blouse tombe par-dessus la limite inférieure du cadre.","iris"],
    ["الماركة ديالها","هادي طبيبة ديال الجلد، دارت ماركة ديالها ديال المنتوجات اللي كيتستعملو باش نعتانيو بالبشرة.","Rapprochement sur la fondatrice et sa gamme de flacons sur une coiffeuse.","slide"],
    ["Instagram","فصفحة الماركة فالإنستغرام، من بين الحوايج اللي كانوا كيبيّنو للناس، أن اللي دارت الماركة طبيبة.","Un profil sans nom se construit. Le portrait en blouse occupe la publication.","shutter"],
    ["TikTok","وفواحد الفيديو فتيك توك، بانت بالبلوزة ديال الطب. من بعد حيّداتها، وعاد بدات كتورّي المنتوجات.","Raccord de geste dans le miroir. Le flacon passe devant la caméra après le changement de tenue.","cut"],
    ["شنو بقى؟","دابا راه حيّداتها، ياك؟ غير باش تشوفها كتحيّد البلوزة، راك عرفتي أصلاً باللي هادي طبيبة.","Le reflet conserve son col blanc. À droite la même femme, en tenue de ville.","wipe"],
    ["Berlin","وهنا فين جا المشكل عند المحكمة فبرلين. بقات كتستعمل الصفة ديالها كطبيبة باش تبيع المنتوجات ديالها.","La juge relit la pièce et le produit s’immobilise dans le viseur.","flash"],
    ["374,50 €","المحكمة منعات عليها هاد الإشهارات، وحكمات عليها تخلّص للي رفع الدعوى تلتمية وربعة وسبعين أورو ونص، مع الفوايد.","Le viseur se referme sur le montant à payer, avec la médecin en retrait.","page"],
    ["250.000 €","وهاد ميتين وخمسين ألف أورو اللي كاينة فالحكم؟ هادا غير السقف ديال الغرامة اللي ممكنة إلا خالفات المنع.","La caméra remonte jusqu’au plafond figuré. Le conditionnel apparaît sous le chiffre.","slide"],
    ["فين الحدّ؟","هاد الحكم الابتدائي طبّق القواعد ديال برلين على هاد الإشهارات بالضبط. ماشي ممنوع على الطبّا يهضرو فالإنترنت.","La blouse demeure dans le miroir. Le cadre se resserre uniquement sur les produits.","iris"]
  ],
  draw(s,p,A) {
    const {actor,scene,desk,group,rect,path,line,circle,word,seq,prop,cam,I,G,H,Y,W,P,e,pulse,t}=A;
    const serum=(x,y,k,a=0)=>group(x,y,k,a,
      rect(-29,-172,58,102,I,5,21)+rect(-53,-124,106,65,H,6,6)+
      path("M-49 -76Q-84 -61 -84 -33V105Q-84 128 -60 128H60Q84 128 84 105V-33Q84 -61 49 -76Z",W,6)+
      rect(-82,-9,164,92,Y,3,1)+path("M0 5C-94 95 94 95 0 5Z",W,4)+line("M-54 -48V-25",8,G));
    const finder=(x,y,k)=>group(x,y,k,0,seq(4,i=>group(i%2?386:-386,i<2?-430:430,1,[0,90,-90,180][i],
      line("M0 90V0H90",11)))+circle(315,-363,18,Math.cos(t*5)>0?Y:I,5));
    const mirror=()=>group(286,806,1,0,
      rect(-216,-363,432,732,H,6,181)+rect(-187,-337,374,678,W,5,156)+
      line("M-119 -214l63 -60M-122 -175l104 -99",7,G)+
      seq(6,i=>circle(i%2?204:-204,-134+Math.floor(i/2)*164,21,i%3===Math.floor(t*2)%3?Y:W)));
    const coat=(x,y,k,a)=>group(x,y,k,a,path("M-80 -119L-181 -68 -220 144 -158 157 -122 14 -144 234H144L122 14 158 157 220 144 181 -68 80 -119Z",W,6)+
      path("M-80 -119L-98 -51 -60 -40 -91 -18 0 71 91 -18 60 -40 98 -51 80 -119 0 52Z",P,5)+line("M0 74V232M48 84H106V144H48Z",5));
    const take=(x,y,k)=>actor(0,x,y,k,1,p<.36?"idle":s===0?"nod":"explain",{outfit:p<.36?"coat":"casual"})+
      (p<.36?"":coat(x-53-330*e(.36,.86),y+362+642*e(.36,.86),1.26,32*e(.36,.87)));
    switch(s){
      case 0:return scene("studio")+take(485,736,2.77)+finder(511,895,.99);
      case 1:return cam(721,981,1+.12*e(),scene("studio",1)+actor(0,320,709,2.13,1,"speak",{outfit:"casual"})+
        desk(1167)+serum(571,1103,.8)+serum(757,1024,1.15,5-5*e()));
      case 2:return scene("office")+group(524,896,1,0,rect(-334,-457,668,964,I,4,51)+
        rect(-311,-432,622,896,W,0,31)+circle(-220,-355,37,Y)+
        line("M-138 -370H108 M-138 -335H43",10,G)+rect(-278,-269,556,583,H,5))+
        '<clipPath id="feed05"><rect x="248" y="628" width="552" height="576"/></clipPath><g clip-path="url(#feed05)">'+
        actor(0,515,798,2.01,1,"nod")+"</g>"+rect(216,1180,615,179,W,0,23)+
        line("M251 1181H796M385 1265H685",7,G,e(0,.41))+prop("heart",314,1267,.47+.09*pulse());
      case 3:return scene("studio")+take(428,712,2.42)+serum(729,1413-370*e(.39,.75),1.33,-8+13*e())+finder(523,902,1.06);
      case 4:return scene("studio",1)+mirror()+actor(0,284,765,1.77,1,"idle")+
        actor(0,746,710,2.17,-1,"think",{outfit:"casual"})+desk(1130)+serum(462,1018,.89,5*e());
      case 5:return scene("court")+actor(1,326,712,2.22,1,"read")+desk(1175)+
        group(748,883,.5,0,rect(-411,-463,822,926,P,8)+finder(0,0,.94)+serum(0,16,1.82,-14+14*e(0,.51)));
      case 6:return scene("court")+actor(0,508,727,2.53,-1,"listen",{expr:"worried",outfit:"casual"})+desk(1131)+
        group(523,1187,.79+.21*e(.1,.45),-3,rect(-272,-79,544,158,Y,6)+word("374,50 €",0,35,102));
      case 7:return scene("court",1)+group(517,989-201*e(0,.61),1,0,
        rect(-411,-124,822,49,H,5)+line("M-410 -70H410",8)+word("250.000 €",0,68,124)+
        group(0,183,1,0,rect(-309,-55,618,112,Y,5)+word("إلا خالفات المنع",0,22,63),e(.32,.68)))+
        prop("scale",517,1243,1.33);
      case 8:return scene("studio",1)+mirror()+actor(0,277,742,1.76,1,"idle")+desk(1165)+
        serum(606,1067,.88)+serum(772,1009,1.25)+finder(692,974,.63-.13*e());
    }
  }
}
