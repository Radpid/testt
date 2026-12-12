export default {
  title:"شكون كان معاهم؟",
  direction:"Le planning mural devient une scène divisée en quatre. Chaque apprenti sort de sa case pour témoigner. À la fin, seule la plaque de formation bascule sur la façade.",
  cast: [
    {name:"Première apprentie",look:"woman",hair:"longwave",hairTone:"brown",outfit:"scrubs"},
    {name:"Deuxième apprenti",look:"man",hair:"shortcurly",hairTone:"blond",glasses:true,outfit:"scrubs"},
    {name:"Troisième apprenti",look:"man",hair:"short",hairTone:"blond",outfit:"scrubs"},
    {name:"Quatrième apprentie",look:"woman",hair:"bun",glasses:true,outfit:"scrubs"}
  ],
  beats:[
    ["توقّف التكوين","$hook","Quatre visages apparaissent derrière la plaque de formation. Une barre vient la traverser.","shutter"],
    ["فالوراق","فهاد المركز ديال الرعاية، الإدارة كتقول باللي فكل نوبة كاين فالپلانينگ على الأقل واحد من الطاقم عندو التكوين اللّازم.","Un tableau magnétique remplit le champ. Un pion qualifié s’aimante à chaque ligne.","slide"],
    ["فالواقع","ملي جاو يسمعو لهاد الربعة اللي كيتعلّمو التمريض تما، لقاو باللي الهضرة ديالهم ماشي هي هادي.","Les cases du tableau pivotent. Chaque apprenti prend à son tour la parole dans sa vignette.","shutter"],
    ["بوحدهم","كاين فرق كبير بين تلقى سميّة فواحد الخانة، وبين يطرا مشكل وتلقى شكون يوقف معاك.","La première apprentie consulte le tableau. La caméra suit son regard vers une chaise inoccupée.","cut"],
    ["فاش كيتعقّد الحال","على حساب آش قالو، فاش كانت كتوقع شي مضاعفات، كانو كيلقاو راسهم بوحدهم، خاصهم يتصرّفو بوحدهم.","Deuxième apprenti isolé dans la profondeur du couloir. L’écho d’une sonnette gagne le cadre.","iris"],
    ["حتى ناس خرين","وماشي غير هاد الربعة. حتى واحد المؤطّر من برا المركز وناس خرين كيخدمو تما قالو عكس داكشي ديال الإدارة.","Les deux derniers apprentis écoutent. D’autres ondes de parole entrent des bords du plan.","wipe"],
    ["الطعن المستعجل","اللي كيسيّر المركز طعن فقرار المنع بصفة مستعجلة. المحكمة لقات باللي التأطير ديالهم فالتطبيقي ما كانش كافي.","Le tableau s’abaisse sur le banc. Une loupe isole le pion du planning et révèle une place vide.","page"],
    ["باقي ممنوع","خسر الطعن، وهاد القرار المستعجل ما بقا فيه طعن. ما عرفناش شنو تحكم فالقضية فالأصل.","Travelling entre les quatre badges accrochés à la barre du tableau et le dossier fermé.","slide"],
    ["غير التكوين","المنع بقا خدام. ولكن ردّ البال، منعوهم يكوّنو متدرّبين فالتمريض، ما سدّوش عليهم المركز كامل.","La porte du centre reste ouverte. La barre ne touche que l’enseigne de formation.","shutter"]
  ],
  draw(s,p,A){
    const {scene,actor,prop,desk,cam,word,group,rect,path,line,circle,seq,I,P,Y,W,G,H,e,pulse}=A;
    const sign=(x,y,k)=>group(x,y,k,-2,
      rect(-308,-92,616,184,W,8,24)+word("Ausbildung",0,28,84,I,504)+line("M-276 67L276 -66",16,I,e(.34,.75)));
    const grid=()=>seq(4,i=>{
      const a=pulse(i/4,i/4+.25),x=311+i%2*451,y=686+Math.floor(i/2)*466;
      return group(x,y,1+.07*a,0,rect(-203,-217,406,434,a>.2?Y:W,5,39)+
        '<svg x="-195" y="-211" width="390" height="414" overflow="hidden">'+
        actor(i,195,166,1.56,i%2?-1:1,a>.13?"speak":"listen")+'</svg>');
    });
    const planner=(x,y,k)=>group(x,y,k,1,
      rect(-410,-363,820,726,H,7,23)+rect(-389,-340,778,680,W,4)+
      word("Dienstplan",0,-225,74)+seq(3,i=>group(0,-110+i*164,1,0,
        line("M-389 -83H389M-233 -83V81",5)+prop("clock",-310,0,.49)+
        seq(4,j=>rect(-185+j*140,-57,113,114,P,3,14))+
        group(-128+i*140,0,e(.03+i*.2,.36+i*.2),0,circle(0,0,52,Y)+circle(0,-13,15)+path("M-29 28Q0 -24 29 28Z",W)))));
    const waves=(x,y,face)=>seq(3,i=>group(x+face*i*39,y,.85+.3*i,0,line("M0 -47q"+(face*53)+" 47 0 94",11,I),.21+.79*Math.abs(Math.sin(7*p-i))));
    switch(s){
      case 0:return scene("school")+grid()+sign(540,916,1.06);
      case 1:return scene("office")+planner(539,898,1+.065*p);
      case 2:return scene("school",2)+grid();
      case 3:return scene("care")+planner(743,654,.48)+prop("chair",753,1170,1.45)+
        cam(766,942,1+.15*e(),actor(0,331,722,2.09,1,"think",{look2:[1,.8]}));
      case 4:return scene("corridor")+cam(509,718,1+.28*e(),actor(1,418,743,1.93,1,"shock",{sweat:true})+
        prop("bell",762,678,.76,13*Math.sin(16*p))+waves(823,672,1));
      case 5:return scene("locker")+actor(2,342,743,2.04,-1,"listen")+actor(3,744,698,2.05,1,"listen")+
        waves(64,704,1)+waves(1011,672,-1);
      case 6:return scene("court")+planner(524,843,.91)+desk(1228)+group(421+256*e(),754+308*e(),1,0,
        line("M110 100L260 250",46)+circle(0,0,170,H,8)+circle(0,0,144,W,5)+prop("chair",0,-19,.82));
      case 7:return scene("court",1)+line("M91 594H992",19)+seq(4,i=>prop("badge",234+205*i,759,.92,9*Math.sin(i+6*p)))+
        desk(1116)+prop("folder",524,1191,1.71,-5+6*p);
      case 8:return scene("street")+rect(399,459,559,941,P,8)+rect(444,510,471,870,H,7)+
        path("M444 510L"+(800-247*e())+" 553V1349L444 1380Z",W,6)+
        circle(759-241*e(),999,16,Y)+prop("cross",225,646,.96)+sign(540,1160,.99);
    }
  }
}
