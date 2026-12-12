export default {
  title:"عام ناقص",
  direction:"Un diplôme à ruban se déplie verticalement en un almanach de douze mois. Le ruban suit successivement l’autorisation, son retrait et la suspension de ce retrait.",
  cast:[
    {name:"Le médecin",look:"man",hair:"shortcurly",hairTone:"brown",beard:"stubble",outfit:"coat"},
    {name:"Le chef de service",look:"oldman",hair:"crown",glasses:true,outfit:"coat"},
    {name:"La généraliste qui supervise",look:"woman",hair:"longwave",hairTone:"dark",outfit:"coat",glasses:true}
  ],
  beats:[
    ["عام كامل","$hook","L’autorisation descend devant le médecin. Une bande de calendrier en surgit et déroule douze cases.","page"],
    ["جوج امتحانات","داز امتحان ديال المعلومات الطبّية، وداز واحد آخر ديال اللّغة اللي كيخدم بيها الطبيب. بجوج نجح فيهم.","Deux coches s’écrivent côte à côte. Le ruban rejoint le bas du diplôme.","cut"],
    ["شتنبر","فشهر تسعود ديال عام ألفين وعشرين، عطاوه الرخصة باش يخدم طبيب. من بعد، الشّاف ديالو دخلاتو الشّكوك.","La date se pose sur l’autorisation. Le chef de service lève les yeux de sa lecture.","slide"],
    ["الدّبلوم صحيح","رجعو دارو خبرة أخرى. وفعلاً، هاد الطبيب قرا الطبّ فالعراق. المشكل ما كانش فشي دبلوم مزوّر.","Une loupe glisse le long des lignes du diplôme et s’arrête sur le sceau intact.","iris"],
    ["التدريب","على حساب هاد الخبرة، باش يكون سالا التكوين ديالو فالعراق، كان باقي خاصّو يدوز عام كامل ديال التدريب.","La caméra plonge sous le pli du document. Douze pages mensuelles se déploient en accordéon.","page"],
    ["سحبو الرخصة","فشهر سبعة ديال عام ألفين وواحد وعشرين، الإدارة سحبات ليه الرخصة. ولكن شكون اللي خسر فالمستعجل؟","Le document remonte dans la fente d’un guichet. La main du médecin suit la feuille.","shutter"],
    ["الإدارة","الإدارة هي اللي خسرت الطعن ديالها. القاضي كان وقّف تنفيذ قرار السحب، ولكن بشروط قاصحين.","Dans l’encadrement du guichet devenu tribunal, le ruban s’immobilise sous deux barres de pause.","cut"],
    ["بشروط","من بين هاد الشروط، يخدم فالطبّ العام وتحت المراقبة. يعني ما يخدمش تما بوحدو بلا ما يتبعو شي حد.","Le médecin expose un dossier à une généraliste. La caméra se rapproche du dossier entre eux.","wipe"],
    ["قرار مؤقّت","واش عندو الحق فالرخصة ولا لا؟ فهاد المرحلة، المحكمة ما حسماتش فيها نهائياً. ما عرفناش شنو تحكم من بعد.","L’accordéon se referme à moitié. Le sceau du diplôme reste visible, la question de l’autorisation reste ouverte.","page"]
  ],
  draw(s,p,A){
    const {scene,actor,desk,prop,cam,word,group,rect,path,line,circle,seq,I,P,Y,W,G,H,e,pulse}=A;
    const seal=(x,y,k)=>group(x,y,k,0,
      path("M-49 14L-87 140L-35 116L-10 153L21 23Z",Y,5)+
      path("M44 13L84 133L40 118L19 157L-12 30Z",Y,5)+circle(0,0,72,P,6)+circle(0,0,55,Y,4)+
      seq(10,i=>group(0,0,1,i*36,line("M0 -46v13",5))));
    const diploma=(x,y,k,txt)=>group(x,y,k,-3,rect(-315,-190,630,395,H,7)+
      rect(-327,-207,630,395,W,6)+rect(-300,-180,575,336,P,3)+
      word(txt,-10,-68,74,I,506)+line("M-237 -9H192 M-237 45H107 M-237 100H65",9,G)+seal(178,125,.98));
    const folds=(x,y,k,a)=>group(x,y,k,0,seq(3,i=>{
      const v=Math.max(0,Math.min(1,3*a-i));
      return '<g transform="translate(0 '+(200*i)+') scale(1 '+v+')">'+rect(-345,0,690,200,i%2?H:P,5)+
        seq(4,j=>group(-255+170*j,100,1,0,
          rect(-68,-70,136,140,W,5)+rect(-68,-70,136,43,Y,4)+line("M-31 -81v34M31 -81v34",9)+
          word(String(1+i*4+j),0,46,61)))+'</g>';
    }));
    switch(s){
      case 0:return scene("clinic")+actor(0,312,743,2.13,1,"shock")+
        folds(715,804,.66,e(.28,.92))+diploma(698,686-228*(1-e(.01,.32)),.73,"Approbation");
      case 1:return scene("school")+actor(0,528,691,2.29,1,"nod")+desk(1111)+
        seq(2,i=>group(338+404*i,1184,1,i?5:-5,rect(-180,-153,360,301,W,6)+
          word(i?"Fachsprache":"Kenntnisse",0,-64,51,I,302)+rect(-62,-21,124,122,P,5)+
          line("M-45 21L-5 72L87 -56",19,I,e(.11+.39*i,.44+.39*i))));
      case 2:return scene("office")+actor(1,679,687,2.34,-1,p<.52?"read":"think")+
        desk(1154)+diploma(451,1096,1.02,"09 / 2020");
      case 3:return scene("office",2)+diploma(496,873,1.18,"Irak")+
        group(235+450*e(.01,.78),836+164*e(.01,.78),1,0,line("M68 117L211 360",47)+
          circle(0,0,155,H,8)+circle(0,0,134,W,3)+seal(0,-29,.89));
      case 4:return scene("studio")+folds(525,755,1.04,e(.05,.81))+diploma(539,593,.87,"Irak");
      case 5:return scene("office",1)+actor(0,294,774,2.18,1,"reach")+
        diploma(714,1085-445*e(.16,.84),.71,"Approbation")+
        rect(443,442,558,303,H,6,14)+rect(430,717,582,34,I,4)+word("07 / 2021",726,623,72);
      case 6:return scene("court")+diploma(529,775,1.14,"Approbation")+
        group(512,1174,1+.11*pulse(.13,.46),0,circle(0,0,147,Y,7)+rect(-62,-75,43,150,I)+rect(19,-75,43,150,I));
      case 7:return scene("clinic",1)+cam(519,803,1+.084*e(),actor(2,764,667,1.93,-1,"listen")+
        actor(0,298,739,2.06,1,"hold")+desk(1192)+prop("bag",733,1219,1.08));
      case 8:return scene("court",1)+folds(540,799,.87,.667-.334*e(.08,.74))+
        diploma(540,651,.97,"Irak")+group(540,1282,1,-2,rect(-309,-71,618,142,W,6)+word("Approbation ?",0,24,70,I,539));
    }
  }
}
