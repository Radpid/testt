export default {
  title:"الجرّاح تبدّل",
  direction:"Deux badges à la place des noms. Raccord de la signature au bloc puis confrontation des deux portraits, à hauteur de la main gauche.",
  cast:[
    {name:"Le patient",look:"man",hair:"shortcurly",beard:"moustache",outfit:"sweater"},
    {name:"Le chef de service",look:"man",hair:"crown",glasses:true,outfit:"coat"},
    {name:"Le chirurgien",look:"man",hair:"short",beard:"short",outfit:"scrubs"},
    {name:"L’expert",look:"man",hair:"bald",outfit:"jacket",glasses:true}
  ],
  beats:[
    ["تبدّل الجرّاح","$hook","Le patient voit les deux badges se croiser devant lui.","iris"],
    ["اليد اليسرى","هاد السيد كان خاصّو يدير عملية فيدو اليسرى، وكان باغي رئيس المصلحة براسو هو اللي يديرها ليه.","La paume occupe la moitié du cadre, le patient la regarde.","cut"],
    ["العقد","وهاد الاختيار دارو فالعقد. الموافقة اللي عطا المريض على العملية كانت مربوطة بهاد الجرّاح بالضبط.","Plongée sur le contrat, la signature s’arrête au premier badge.","page"],
    ["فالبلوك","ولكن نهار العملية، اللي دخل ودارها ليه جرّاح آخر، والمريض ما عطاش الموافقة ديالو على هاد التبديل.","Le second opérateur prend la place du premier par raccord de badge.","shutter"],
    ["من بعد","من بعد العملية، بقاو ليه مشاكل كبار فيدو. والخبير ملي شاف كيفاش تدارت العملية، ما لقا حتى غلط تقني.","La même main revient en premier plan devant l’expert.","wipe"],
    ["فالاستئناف","محكمة الاستئناف قالت بلّي حتى كون دارها رئيس المصلحة، كانت غادي تكون نفس النتيجة.","Deux portraits convergent vers la même paume.","slide"],
    ["BGH","المحكمة الفيدرالية ما قبلاتش هاد التبرير. رجعات لواحد الحاجة قبل العملية، شكون وافق عليه المريض؟","Le trait commun s’efface. Seul le portrait choisi reste dans le cadre du contrat.","cut"],
    ["Koblenz","لغات الحكم ورجّعات الملف لكوبلنتس. ما حدّدات حتى تعويض، وشنو وقع من بعد ما تأكّدناش منّو.","Le dossier repart vers Coblence devant le patient.","page"],
    ["شكون بالضبط؟","ماشي كل تبديل فالبرنامج بحال بحال. قبل العملية، شوف واش المريض حصر الموافقة ديالو فشي جرّاح بالاسم.","Retour au contrat, le chef et le patient encadrent l’unique badge.","iris"]
  ],
  draw(s,p,A) {
    const {scene,actor,prop,desk,group,rect,path,line,circle,Y,W,I,G,H,e,seq,cam}=A
    const badge=(chef,x,y,k=1,r=0)=>group(x,y,k,r,
      rect(-132,-163,264,326,W,6,20)+rect(-111,-139,222,39,chef?Y:H,3,6)+rect(-36,-187,72,43,I,3,11)
      +circle(0,-36,43,W,4)
      +(chef?line("M-43 -40h13m60 0h13M-7 -40h14")+circle(-19,-38,12,W,3)+circle(19,-38,12,W,3)
        :path("M-44 -33Q-60 -103 20 -83L54 -64L43 -34L23 -59L-42 -46Z",I)+path("M-40 -30Q0 15 40 -30Q38 10 0 15Q-38 10 -40 -30",I))
      +path("M-78 66Q-77 21 -27 13L0 41L27 13Q77 21 78 66Z",chef?Y:G)
      +line("M-94 95h188m-188 26h119",9))
    const palm=(x,y,k,r)=>group(x,y,k,r,
      path("M-61 248L-69 152Q-71 130 -110 51L-141 -88Q-149 -122 -126 -126Q-107 -130 -100 -103L-76 -13L-88 -151Q-89 -180 -67 -182Q-46 -185 -42 -157L-29 -48L-28 -204Q-28 -231 -6 -231Q15 -231 16 -205L18 -48L39 -179Q44 -207 65 -203Q83 -199 80 -174L62 -10L116 -65Q138 -84 155 -62Q167 -46 150 -21L104 55Q92 107 65 144L65 248Z",W,6)
      +line("M71 0Q-7 32 34 107M-75 24Q-36 17 -5 40M-38 157Q0 170 46 149",4))
    const paper=()=>rect(129,456,822,888,W,6,20)+seq(6,i=>line("M201 "+(590+i*76)+"h"+(i===0?288:i===5?605:405),i===0?22:8,G))
      +line("M215 1217H637",4)+line("M236 1205Q360 1019 292 1168T404 1161Q450 1126 400 1197T505 1165L575 1153",7,I,e(.12,.72))
    switch(s){
      case 0:return scene("clinic")+actor(0,531,700,2.95,1,"shock")+desk(1170)
        +badge(true,271+529*e(.04,.66),1150-143*Math.sin(e(.04,.66)*Math.PI),.98,-9+21*p)+badge(false,810-532*e(.25,.91),1150+115*Math.sin(e(.25,.91)*Math.PI),.98,9-20*p)
      case 1:return cam(615,810,1+.07*p,scene("clinic",1)+actor(0,320,710,2.44,1,"think",{look2:[1,1]})+palm(768,965-78*e(),1.42,14-12*p))
      case 2:return scene("office")+paper()+badge(true,775,735,1.05,4)+prop("pen",222+344*e(.12,.72),1076-31*e(.72,1),1,-7)
      case 3:return scene("theatre")+actor(2,385,762,2.92,1,"listen")+badge(false,777,762+258*e(),1.06,5-9*p)
      case 4:return scene("lab")+actor(3,691,703,2.53,-1,"explain")+desk(1213)+palm(307,1045,1.23,-21+8*p)
      case 5:return scene("court")+badge(true,302,658,.98,-5)+badge(false,778,658,.98,5)
        +line("M302 843L540 1112M778 843L540 1112",12,I,e(.1,.68))+palm(540,1152,.91,0)
      case 6:return scene("court",1)+paper()+badge(false,455-694*e(.06,.57),808,1,-17*p)+badge(true,770,748,1.12,-4)
        +line("M555 736Q576 480 809 515Q1009 565 921 866Q869 1011 649 952Q510 909 555 736",16,Y,e(.35,.91))
      case 7:return scene("court")+actor(0,299,735,2.18,1,"listen")+desk(1181)+prop("folder",421+325*e(),1141,1.83,-8+16*p)
      case 8:return scene("office")+actor(1,757,675,1.94,-1,"speak")+actor(0,268,709,2.02,1,"nod")+desk(1164)+badge(true,540,1195-83*e(),1.19,-4)
    }
  }
}
