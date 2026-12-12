export default {
  title:"نص ساعة فين مشات؟",
  direction:"Un trajet vertical. La caméra suit la soignante en coupe du sous-sol au dernier étage. Le cadran de paie perd puis retrouve un secteur sans durée chiffrée.",
  cast:[
    {name:"L’infirmière du bloc",look:"woman",hair:"ponytail",hairTone:"brown",glasses:true,outfit:"scrubs"},
    {name:"L’hôpital",look:"man",hair:"shortcurly",outfit:"suit",beard:"stubble"}
  ],
  beats:[
    ["نص ساعة","$hook","La moitié jaune du cadran glisse sous le comptoir devant l’infirmière.","iris"],
    ["فالسوسول","باش توصل هاد الممرضة للبلوك، أول حاجة كتديرها ملي كتوصل للسبيطار، كتهبط للفستيير اللي فالسوسول.","Descente en contrechamp, les étages défilent derrière le vestiaire.","slide"],
    ["اللبسة اللولة","تما كتحيّد حوايجها وكتلبس حوايج الخدمة. باقي عاد خاصّها تطلع حتى لآخر طابق، فين كاين البلوك.","Porte du casier en amorce, le vêtement se déplie sur son cintre.","wipe"],
    ["آخر طابق","ملي كتوصل للفوق كتحيّد داكشي اللي يالاه لبسات لتحت، وكتلبس اللبسة ديال البلوك. بجوج مفروضين عليها تما.","Coupe du bâtiment, montée du personnage puis changement de tenue en haut.","slide"],
    ["٣٠ دقيقة","باش تبدّل حوايجها وتدوز من الفستيير للبلوك، السبيطار كان كيحسب ليها نص ساعة فكل نهار ديال الخدمة.","Les deux cintres encadrent la demi-heure sur le cadran.","iris"],
    ["August 2007","حتى جا غشت ديال ألفين وسبعة. من تما، السبيطار حبّس ليها الحساب ديال هاد النص ساعة.","Le calendrier tourne. Le secteur de l’ancien forfait est retiré.","page"],
    ["وقت الخدمة","محكمة الشغل الفيدرالية شافت فالكونڤونسيون اللي كتطبّق عليها. الوقت اللي ضروري باش تبدّل جوج مرات خاصّها تخلّص عليه.","Retour aux casiers et aux deux vêtements, cette fois reliés par un trait jaune.","wipe"],
    ["حتى الطريق","وحتى الوقت اللي كتحتاج باش تمشي من الفستيير حتى للبلوك داخل السبيطار، تا هو خاصّو يتخلّص.","La trajectoire se dessine du sous-sol au bloc en coupe.","slide"],
    ["شحال بالضبط؟","باقي خاصّهم يحدّدو شحال كياخد هادشي بالضبط. نص ساعة هي اللي كانو كيحسبو ليها قبل، ماشي حق ثابت للجميع.","Retour à la soignante. Le cadran perd ses divisions, un point d’interrogation apparaît.","cut"]
  ],
  draw(s,p,A) {
    const {scene,actor,prop,desk,group,rect,path,line,circle,Y,W,I,G,H,e,seq,word}=A
    const dial=(x,y,k,drop=0)=>group(x,y,k,0,circle(0,0,234,W,7)+group(0,412*drop,1,24*drop,
      path("M0 -209A209 209 0 0 1 0 209Z",Y,0),1-drop)
      +seq(12,i=>group(0,0,1,30*i,line("M0 -214V-186",7)))+circle(0,0,14,I))
    const uniform=(x,y,k,scrub,r)=>group(x,y,k,r,
      line("M-15 -148C-19 -182 38 -177 15 -145L0 -130V-112L-116 -52H116L0 -112",6)
      +path("M-40 -98L-108 -73L-160 10L-102 44L-80 20V160H80V20L102 44L160 10L108 -73L40 -98L0 -48Z",scrub?Y:W,6)
      +(scrub?line("M-63 -86L0 -21L63 -86M19 11H63V51H19Z",4):line("M0 -48V160M-69 -86L-31 6L0 -48L31 6L69 -86M-70 74H-20V111H-70Z")))
    const tower=(up,trail=false)=>scene("street")+rect(131,460,817,927,W,7,10)+rect(131,1140,817,247,H,6,0)
      +seq(4,i=>rect(163,491+226*i,222,183,G,4,0)+line("M274 "+(491+226*i)+"v183",6))
      +rect(416,483,296,891,G,5,0)+rect(429,1118-621*up,270,238,W,6,6)
      +actor(0,556,1158-621*up,.49,1,"idle",{outfit:s===1?"sweater":up<.93?"coat":"scrubs"})
      +uniform(824,1245,.55,false,0)+uniform(824,604,.55,true,0)
      +line(s===1?"M747 746V1107L715 1075M747 1107L779 1075":"M747 1107V746L715 778M747 746L779 778",13,trail?Y:I,e(.06,.9))
    switch(s){
      case 0:return scene("locker")+actor(0,357,669,2.52,1,"shock")+dial(707,1065,1.22,e(.03,.81))+desk(1348)
      case 1:return tower(1-e(.06,.94))
      case 2:return scene("locker",1)+actor(0,301,710,2.21,1,"reach",{outfit:"sweater"})+rect(569,435,388,953,G,6,16)
        +rect(591,452,344,902,I,5,8)+uniform(763,831,.95,false,7-10*e())
        +group(572,440,1,0,rect(0,0,375-336*e(.04,.65),926,W,5,8)+seq(4,i=>line("M10 "+(65+23*i)+"h"+(314-302*e(.04,.65)),7)))
      case 3:return tower(e(.02,.77))
      case 4:return scene("locker")+uniform(286,713,1.02,false,-6+p*7)+uniform(791,713,1.02,true,7-7*p)+dial(540,1127,1.04)
      case 5:return scene("office")+actor(1,768,676,2,-1,"read")+desk(1112)+prop("calendar",752,1153,1.19,7-11*p)+dial(376,941,1.24,e(.16,.88))
      case 6:return scene("court")+actor(0,528,686,2.3,-1,"listen")+desk(1117)
        +line("M272 1159Q536 1273 810 1159",22,Y,e())+uniform(281,1146,1.04,false,-8)+uniform(799,1146,1.04,true,8)
      case 7:return tower(e(),true)
      case 8:return scene("theatre")+actor(0,303,687,1.98,1,"think")+group(734,1023,.81,0,circle(0,0,259,W,7)+word("؟",0,89,287,I,311),e(0,.43))
    }
  }
}
