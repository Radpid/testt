export default {
  title:"النعاس فالڭارد",
  direction:"Le cadran de vingt-quatre heures se construit autour du lit de garde. Après un tour complet, une heure supplémentaire se détache du cercle.",
  cast:[
    {name:"Le médecin assistant",look:"man",hair:"shortcurly",hairTone:"brown",beard:"short",outfit:"scrubs"},
    {name:"Le représentant de l’employeur",look:"man",hair:"crown",hairTone:"grey",glasses:true,outfit:"suit"},
    {name:"La juge",look:"woman",hair:"ponytail",hairTone:"brown",outfit:"robe"}
  ],
  beats:[
    ["25 Stunden","$hook","Ouverture au pied du lit. Le cadran jaune enveloppe le médecin en tenue de chirurgie.","iris"],
    ["Kiel","نمشيوا لكيل، للشمال ديال ألمانيا. هاد السيد طبيب كيتخصّص فالجراحة، ومن بين الڭاردات اللي كيشدّ، كاينة ديال السبت.","Arrivée à l’hôpital, les toits du quartier traversent le fond du plan.","wipe"],
    ["Sa 08:30","السبت مع التمنية ونص دالصباح، كيبدا الڭارد ديالو. فوقاش كيسالي؟ حتى للحدّ مع التسعود ونص دالصباح.","La journée s’enroule autour du lit. Un tour entier du cadran, puis une dernière graduation.","cut"],
    ["فالليل","السبيطار موفّر ليه ناموسية. إلا كان كلشي هاني وما عيّط ليه حدّ، يقدر ينعس فيها.","La lumière passe en mode nuit. Le médecin au bord du lit ferme les yeux.","iris"],
    ["خاصّو يبقى","ولكن ما يقدرش يهزّ حوايجو ويمشي لدارو. خاصّو يبقى فالسبيطار، ووقت ما عيّطو ليه يجاوب.","Le combiné vibre sur son support. Raccord sur la réaction du médecin.","flash"],
    ["السوايع الهادية","اللي مشغّلو ما كانش متّافق يتحسب ليه داك الوقت اللي كيكون فيه كلشي هاني، كامل، بحال وقت الخدمة.","L’employeur observe le réveil. Un volet hachuré cache une partie du cadran.","slide"],
    ["Arbeitszeit","محكمة العدل الأوروبية قالت باللي هاد الڭارد كامل كيتحسب وقت الخدمة. حتى السوايع اللي مسموح ليه ينعس فيهم.","Le volet tourne et le cercle entier réapparaît devant la juge.","page"],
    ["الراحة","ملي كيجيو يحسبو شحال خدم، وشحال خاصّو يرتاح، كيدخلو فالحساب ديال الخدمة الخمسة وعشرين ساعة كاملة.","Le repère d’arrivée dépasse le départ. Le réveil retrouve son pied de lit.","cut"],
    ["والخلاص؟","أما بشحال تتخلّص كل ساعة، هاد الحكم بوحدو ما كيحدّدهاش. وردّو البال، هنا كان ملزوم يبقى فالسبيطار، ماشي فدارو.","Retour à la chambre de garde, la fiche de paie reste sans chiffre.","wipe"]
  ],
  draw(s,p,A) {
    const {actor,scene,desk,word,group,rect,path,line,circle,seq,prop,cam,I,G,H,Y,W,P,e,pulse,t}=A;
    // Un tour du cadran représente un jour. L’index principal part de 08 h 30.
    const dial=(x,y,k,h)=>group(x,y,k,0,
      circle(0,0,391,H,6)+circle(0,0,378,W,6)+
      seq(24,i=>group(0,0,1,(i+8.5)*15,
        path("M-37 -352Q0 -359 37 -352L32 -317Q0 -321 -32 -317Z",i<h?Y:P,3)))+
      seq(4,i=>group(0,0,1,90*i,group(0,-267,1,-90*i,word(String(i*6).padStart(2,"0"),0,22,57))))+
      group(0,0,1,(8.5+h)*15,line("M0 38V-294",15)+path("M-18 -286L0 -319 18 -286Z",I))+
      circle(0,0,22,Y,7)+
      (h>24?group(0,0,1,135,path("M-39 -392L39 -392 33 -361 -33 -361Z",Y,5)):""));
    const behindBed=body=>'<clipPath id="bed07"><rect width="1080" height="1208"/></clipPath><g clip-path="url(#bed07)">'+body+'</g>';
    const rest=()=>scene("night",1)+behindBed(actor(0,346,807,1.95,1,"idle",{expr:"sleep",headTilt:13+2*Math.sin(t*2)}))+
      prop("bed",511,1226,1.33);
    const bedside=()=>rect(662,1019,266,259,P,5,21)+rect(638,997,314,33,W,5)+
      rect(694,1066,201,146,H)+line("M764 1106H834",11)+
      prop("phone",793,878,.96,8*Math.sin(t*22)*pulse(0,.61));
    switch(s){
      case 0:return scene("care")+dial(505,836,1.05,25*e(0,.85))+
        behindBed(actor(0,498,815,2.05,1,"think"))+prop("bed",516,1216,1.37);
      case 1:return scene("street")+actor(0,191+455*p,679,1.97,1,"walk",{outfit:"jacket",item:"bag"});
      case 2:{
        const h=24*e(0,.63)+e(.67,.89);
        return scene("ward")+dial(523,855,1.02,h)+prop("bed",518,1304,1.15)+
          group(522,875,.96,0,rect(-198,-58,396,116,Y,5,14)+
            word((h<15.5?"Sa ":"So ")+new Date((8.5+h)*3600000).toISOString().slice(11,16),0,28,72,I,362));
      }
      case 3:return cam(376,824,1+.11*e(),rest()+
        group(770,693,1,0,path("M35 -106A111 111 0 1 0 107 34A99 99 0 0 1 35 -106Z",Y,5)+
          seq(3,i=>group(-105+110*i,-134+55*(i%2),.73+.26*Math.cos(t*2+i),0,line("M-11 0H11 M0 -11V11",6)))));
      case 4:return scene("night")+actor(0,317,757,2.32,1,p<.26?"idle":"listen",{expr:p<.26?"sleep":"focused"})+
        bedside()+group(797,868,1,0,line("M-88 -77Q-144 -1 -92 73M95 -77Q153 -1 94 73",10,I),pulse(0,.75));
      case 5:return scene("office")+actor(1,317,743,2.13,1,"explain")+desk(1115)+dial(742,828,.51,24)+
        group(742,828,.51,21+86*e(),path("M0 0L0 -362A362 362 0 0 1 349 -93Z",H,4));
      case 6:return scene("court")+actor(2,763,698,2.04,-1,"speak")+desk(1144)+dial(328,918,.59,24)+
        group(328,918,.59,108+251*e(),path("M0 0L0 -362A362 362 0 0 1 349 -93Z",H,4),1-e(.13,.74));
      case 7:return scene("care")+dial(525,866,.99,24+e(.21,.57))+
        group(515,852,.83+.17*e(),0,rect(-189,-79,378,158,Y,6,23)+word("25 h",0,47,132))+
        prop("bed",513,1283,1.25);
      case 8:return scene("ward")+behindBed(actor(0,325,711,2.08,1,"think"))+
        group(755,885,1,-5+10*e(),rect(-162,-210,324,420,W,5)+prop("cross",0,-114,.72)+
          line("M-121 -4H120M-121 40H96",6,G)+word("€ ?",0,162,94))+
        prop("bed",472,1243,1.13);
    }
  }
}
