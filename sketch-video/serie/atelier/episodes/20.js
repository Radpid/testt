export default {
  title:"سمعو غير الأنين",
  direction:"Un bouton rond devient l’écouteur du centre privé. Une onde sonore sans chiffres puis deux entrées de champ successives. Retour au même canapé deux jours plus tard.",
  cast:[
    {name:"L’abonné",look:"oldman",hair:"crown",hairTone:"grey",outfit:"sweater"},
    {name:"Le centre de téléassistance",look:"woman",hair:"bun",glasses:true,outfit:"jacket"},
    {name:"Le premier agent",look:"man",hair:"short",outfit:"jacket"},
    {name:"Le deuxième agent",look:"man",hair:"bald",beard:"short",outfit:"jacket"}
  ],
  beats:[
    ["12:20","$hook","Le pendentif de téléassistance s’enfonce en très gros plan devant l’abonné.","iris"],
    ["Hausnotruf","الزرّ اللي عند هاد السيد فالدار مربوط بواحد السانطر بريفي ديال المساعدة عن بعد، ماشي بسنطرال ديال الإسعاف.","Raccord circulaire sur l’écouteur, la ligne relie le bouton au poste privé.","wipe"],
    ["بلا كلام","ملي وصلهم النداء، ما سمعو منّو حتى كلمة، سمعوه غير كيتأنّن. عاودو عيّطو ليه وما قدروش يشدّوه.","L’onde sonore remue sous le casque puis s’efface devant le combiné.","cut"],
    ["جوج ديال السيكوريتي","صيفطو عندو واحد من السيكوريتي، ومن بعد جا واحد آخر. حطّوه فوق الكنبة ومشاو بحالهم.","Deux passages distincts dans l’embrasure de la porte, canapé au premier plan.","slide"],
    ["من بعد يومين","دازو يومين. ملي جاو الناس ديال العلاجات فالدار، لقاو السيد طايح فالأرض. تبيّن بلّي جاتو جلطة فالدماغ.","Retour au canapé vide. La caméra descend vers l’abonné au sol, sans image de blessure.","shutter"],
    ["فوقاش بالضبط؟","فوقاش بالضبط جاتو الجلطة؟ هادي ما تحدّداتش. الوقت ديال النداء معروف، الوقت ديال الجلطة ما معروفش.","La marque du bouton reste sur la frise, l’instant de l’AVC reste en suspens.","cut"],
    ["BGH","المحكمة الفيدرالية اعتبرات بلّي السانطر غلط غلطة كبيرة، حيت كان خاصّو يعيّط للإسعاف الطبي وما دارهاش.","L’écouteur du centre revient, la liaison manquante vers l’ambulance apparaît en pointillés.","flash"],
    ["شكون يثبت؟","وتبدّل حتى شكون خاصّو يجيب الدليل. ولّى على السانطر يبيّن بلّي هاد التقصير ماشي هو اللي تسبّب فالضرر.","Un dossier traverse le bureau et aboutit du côté du centre.","page"],
    ["رجع الملف","المحكمة لغات جزء من الحكم ورجّعات القضية باش يتعاود النظر فيها. النتيجة من بعد ما تأكّدناش منها.","La cour disparaît derrière le bouton, désormais immobile dans la pièce.","iris"]
  ],
  draw(s,p,A) {
    const {scene,actor,prop,desk,group,rect,path,line,circle,Y,W,I,G,e,seq,cam,t,word}=A
    const pendant=(x,y,k,f)=>group(x,y,k,-8,
      line("M-18 -146L-36 -215M18 -146L52 -215",13)+rect(-43,-174,86,71,G,6,25)+rect(-135,-141,270,321,W,7,67)
      +circle(0,0,108,I)+circle(0,-14+14*f,91-5*f,Y,6)+circle(0,141,11,I)
      +seq(3,i=>group(0,0,1+i*.15,0,line("M-176 -68Q-211 0 -176 68M176 -68Q211 0 176 68",9,Y),f*(.5+.5*Math.sin(6*t-i)))))
    const sofa=group(0,0,1,0,rect(120,789,820,427,G,6,75)
      +seq(2,i=>rect(166+349*i,782,342,274,W,6,38)+rect(162+356*i,1056,351,93,Y,6,22))
      +rect(82,944,115,279,W,6,34)+rect(869,944,115,279,W,6,34)+line("M143 1225V1279M919 1225V1279",25))
    const operator=()=>actor(1,541,703,2.52,1,"listen",{expr:"worried"})
      +line("M351 709C331 395 757 395 735 702",19)+rect(327,641,83,159,I,4,36)
      +line("M364 751Q395 867 539 814",15)+circle(544,815,23,Y)
    const wave=()=>rect(129,1055,822,212,I,6,31)+seq(53,i=>{
      const a=i/52,h=4+70*(1-e(.45,.86))*Math.pow(Math.sin(a*Math.PI*3),2)*Math.abs(Math.sin(i*3.48+12*t))
      return line("M"+(150+15*i)+" "+(1160-h)+"v"+(2*h),7,Y)
    })
    const ambulance=group(715,1111,1.08,0,rect(-199,-116,244,206,W,6,12)+path("M45 -61H124L198 11V90H45Z",W,6)
      +path("M75 -40H115L164 10H75Z",G)+rect(52,-94,56,30,Y)+line("M-143 -20H-22M-83 -79V40",33,I)
      +circle(-118,95,42,I)+circle(112,95,42,I)+circle(-118,95,15,W)+circle(112,95,15,W))
    switch(s){
      case 0:return scene("home",2)+actor(0,344,702,2.38,1,"sad",{expr:"pain"})+pendant(736,1041,1.56,e(0,.29))
      case 1:return scene("office",1)+operator()+desk(1101)+line("M318 1198Q531 1345 766 1165",10,Y,e(.04,.76))+pendant(295,1133,.89,0)+prop("phone",768,1140,1.23,11)
      case 2:return scene("office",1)+operator()+desk(1009)+wave()+prop("phone",815,1730-496*e(.27,.64),1.04,-18)
      case 3:{
        const n=p<.41?2:3,u=p<.41?e(0,.14)-e(.30,.41):e(.41,.54)-e(.82,1)
        return scene("home",2)+rect(124,431,312,705,G,6,4)+sofa+actor(0,747,742,1.64,-1,"sad",{bodyView:"side",legL:[84,-84],legR:[88,-86],armL:[28,34],armR:[24,38]})+actor(n,-199+473*u,650,1.88,1,u>.96?"listen":"walk")
      }
      case 4:return cam(527,1250,1+.11*e(),scene("home",2)+sofa+
        group(788,1327,1,86,actor(0,0,0,1.47,1,"idle",{expr:"pain"})))
      case 5:return scene("studio")+line("M143 932H932",12)+pendant(302,727,.99,0)
        +circle(302,932,24,I)+circle(598+229*e(),932,27,Y)+word("؟",598+229*e(),1190,182,I,199)
      case 6:return scene("office",1)+operator()+desk(1023)+pendant(258,1189,.75,0)
        +seq(4,i=>line("M"+(375+i*34)+" 1154h12",9,I,e(.1*i,.2+.1*i)))+ambulance
      case 7:return scene("court")+actor(1,771,690,2.13,-1,"listen")+desk(1111)+prop("folder",250+425*e(.07,.89),1124,1.75,16-26*p)
      case 8:return cam(540,951,1+.11*p,scene("home",2)+sofa+pendant(540,936,1.72,0))
    }
  }
}
