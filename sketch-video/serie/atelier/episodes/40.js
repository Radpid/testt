export default {
  title:"تنين وعشرين ساعة",
  direction:"Une rosace de vingt-quatre heures suit la garde. Les deux pauses en détachent deux pétales, le reste devient une fiche de paie.",
  cast: [
    {name:"L’aide-soignante",look:"woman",hair:"bob",hairTone:"blond",glasses:true,outfit:"scrubs"},
    {name:"Une résidente",look:"oldwoman",hair:"shortcurly",hairTone:"grey",outfit:"sweater",glasses:false},
    {name:"La juge",look:"woman",hair:"longwave",hairTone:"brown",outfit:"robe",glasses:true}
  ],
  beats:[
    ["22 Stunden","$hook","Gros plan sur l’aide. Une couronne d’heures tourne à son épaule et s’arrête sur vingt-deux.","iris"],
    ["جوج سيمانات","هاد السيدة كانت كتهلّا فراهبات كبار فالسن، وكتبات معاهم قْريب لجوج سيمانات فكل مرّة.","Travelling vers la résidente au pied d’une fenêtre en ogive. L’aide s’approche.","wipe"],
    ["منين كيطيح الليل","اللي مشغّلها قال باللي فالليل تقدر تنعس، وفعلاً كانت عندها بيت ديالها فين ترتاح.","La rosace devient une lune derrière la chambre. La soignante ferme les yeux.","iris"],
    ["خاصها تبقى","غير هي ما كانش عندها الحق تخرج من تما، وإلا احتاجوها خاصّها تنوض فديك الساعة.","L’aide rouvre les yeux. Au premier plan une sonnette oscille dans la pénombre.","cut"],
    ["جوج سوايع","فالحساب ديال النهار كامل حيّدو جوج سوايع، وقت الغدا ووقت الصلاة ديال الراهبات.","Sur le cadran, une assiette et une petite croix accompagnent les deux segments qui se détachent.","iris"],
    ["حتى فالليل","بقاو تنين وعشرين ساعة، حتى الوقت اللي كانت فيه غير واجدة تنوض فالليل دخل فالحساب.","Le croissant rejoint le centre du cadran. Le regard de l’aide suit le tour des heures.","cut"],
    ["2010","المحكمة رفضات الطعن ديال المشغّل، وتْحسبات ليها السوايع بالحد الأدنى ديال الخلصة اللي كان فداك الوقت.","Au tribunal, le cadran se pose sur la barre et son pivot devient un euro.","shutter"],
    ["2.198,59 €","على تلات شهور من ألفين وعشرة، تزادو ليها ألفين ومية وتمانية وتسعين أورو وتسعود وخمسين سنتيم قبل الاقتطاعات، وزيد الفوايد.","Une fiche de paie se déroule devant l’aide. Trois feuillets dépassent du rouleau.","slide"],
    ["الحساب ديال الخلصة","المحكمة حسبات ليها شحال خاصّها تخلّص على الوقت اللي فرضو عليها تبقى تما، ما قالتش هاد التوقيت قانوني.","Retour au seuil, face à la résidente. La rosace de paie se referme entre les deux femmes.","iris"]
  ],
  draw(s,p,A){
    const {scene,actor,prop,desk,word,group,cam,rect,path,line,circle,seq,I,P,W,Y,H,e,pulse,t}=A;
    const moon=path("M22 -57 A63 63 0 1 0 50 38 Q-30 30 22 -57Z",Y,5);
    function dial(x,y,r,mode,angle=0) {
      const petals=seq(24,j=>{
        const off=j===4||j===16, loss=mode==='break'?e(.18,.72):1;
        return group(0,0,1,j*15+angle,group(0,off?-95*loss:0,1,0,
          path("M-12 -116 L-22 -195 Q0 -201 22 -195 L12 -116 Z",Y,4),
          off?1-loss:1));
      });
      return group(x,y,r,0,circle(0,0,209,W,6)+petals+circle(0,0,102,P)+
        (mode==="night"?moon:word(mode==="pay"?"€":mode==="break"&&p<.47?"24":"22",0,32,104,I,155)));
    }
    const arch=(x,y,k,night)=>group(x,y,k,0,
      path("M-170 360 V-70 Q-170 -210 0 -292 Q170 -210 170 -70 V360Z",night?I:W,9)+
      (night?group(69,-91,.8,0,moon):circle(-70,-93,54,Y))+
      line("M0 -292 V360 M-170 5 H170 M-170 308 H170",9,night?P:I));
    switch(s){
      case 0:return scene("care")+actor(0,331,748,2.54,1,"shock",{look2:[1,0]})+
        dial(751,795,.87+.18*e(0,.35),"count",150*e(0,.84));
      case 1:return cam(820,855,1+.07*p,scene("care",2)+arch(565,710,1.05,false)+
        actor(1,793,764,1.67,-1,"listen")+actor(0,142+168*e(0,.78),681,1.9,1,p<.78?"walk":"explain"));
      case 2:return scene("night")+arch(769,755,1,true)+actor(0,364,748,2.69,1,"idle",
        {expr:p<.44?"calm":"sleep",headTilt:4+10*e(.12,.77)})+desk(1190)+prop("cup",754,1164,.84);
      case 3:return cam(431,840,1+.16*p,scene("night",1)+arch(790,770,.93,true)+
        actor(0,354,762,2.67,1,"listen",{expr:p<.16?"sleep":"worried",look2:[1,.6]})+
        desk(1210)+prop("bell",749,1113,1.42,14*Math.sin(t*14)*pulse(.02,.85))+
        line("M632 990 l-45 -44 M761 942 v-62 M853 981 l46 -47",8,Y,e(0,.32)));
      case 4:return scene("studio")+dial(540,845,1.55,"break")+
        group(845+31*e(),550-57*e(),.88,-9,circle(0,0,83,W)+circle(0,0,56,H)+line("M-108 -60 V65 M-121 -54 v43 h26 v-43",7))+
        group(226-32*e(),1164+60*e(),1,7,circle(0,0,82,W)+line("M0 -49 V55 M-31 -14 H31",13));
      case 5:return scene("night",2)+dial(350,800,1.18,"night",90*p)+actor(0,774,774,2.18,-1,"think",{look2:[1,.25]});
      case 6:return scene("court")+actor(2,525,702,2.1,1,"explain")+desk(1110)+dial(535,1135-55*e(),.87,"pay",65*e());
      case 7:return scene("home")+actor(0,316,746,2.21,1,"read",{item:null,look2:[1,.7]})+desk(1228)+
        group(739,624,1,3,seq(3,j=>rect(-175-j*13,-47+j*23,388,333,W,4))+
          rect(-201,0,388,348+285*e(0,.62),W,6)+rect(-223,-20,431,48,H,5,21)+
          seq(4,j=>line("M-147 "+(97+j*54)+" h273",6,I,e(j*.1,j*.1+.3)))+
          group(0,310+164*e(0,.62),1,0,rect(-167,-59,319,105,Y)+word("2.198,59 €",-8,11,54,I,296)));
      case 8:return scene("care",3)+arch(534,727,1.1,false)+actor(1,800,756,1.78,-1,"nod")+
        actor(0,256,677,1.92,1,"speak")+dial(540,1123,.81,"pay",100*(1-e()));
    }
  }
};
