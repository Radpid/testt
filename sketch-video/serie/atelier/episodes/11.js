export default {
  title:"ستاشر شهر",
  direction:"Raccord sur une main posée sur le bureau. Le calendrier repart seize mois en arrière. Deux enveloppes numérotées suivent ensuite des trajectoires différentes.",
  cast: [
    {name:"Le patient",look:"man",hair:"shortcurly",beard:"short",outfit:"casual"},
    {name:"La généraliste",look:"woman",hair:"bun",glasses:true,outfit:"coat"},
    {name:"La juge",look:"oldwoman",hair:"bob",glasses:false,outfit:"robe"}
  ],
  beats:[
    ["ستاشر شهر","$hook","Gros plan sur une main posée à plat. La généraliste lève les yeux de son dossier.","cut"],
    ["17.05.2010","نهار سبعتاش ماي ألفين وعشرة، مشى عند الطبيبة ديالو على قبل يدّو، ولقا راسو كيهضر على الورم.","Champ sur le patient. Son regard suit celui de la médecin vers une enveloppe.","iris"],
    ["قبل بشحال؟","خاصّنا نرجعو لواحد العملية اللي دار من ورا ركبتو. من بعدها السبيطار صيفط بريّة للعيادة.","Les pages du calendrier remontent, le premier courrier apparaît par en dessous.","page"],
    ["البريّة اللولة","فديك البريّة اللولة، السبيطار قال باللي غادي يخبّرو المريض بالنتيجة. من بعد جات بريّة ثانية.","La première enveloppe sort du cadre dans la direction du malade. La seconde se pose.","slide"],
    ["09.01.2009","هادي ديال تسعود يناير ألفين وتسعود، فيها باللي الورم خبيث، وطلبو فيها الرأي ديال طبيب مختص.","La deuxième enveloppe s’ouvre, le papier sort, un trait souligne le résultat.","wipe"],
    ["شكون خبّرو؟","الطبيبة ما خبّراتوش. حتى لداك النهار اللي جا فيه على قبل يدّو، عاد هضرو فهاد الموضوع.","La lettre reste côté médecin. Raccord sur la main du début, en plan plus large.","cut"],
    ["BGH","المحكمة الفيدرالية قالت باللي حتى إلا السبيطار قال غادي يخبّروه، بقى على الطبيبة تتأكّد واش فعلاً وصلو الخبر.","La juge sépare les deux courriers. Le premier s’efface derrière le second.","shutter"],
    ["الملف رجع","نقضات الحكم اللي كان رفض الطلب ديالو، ورجّعات الملف باش يتعاود يتشاف. التعويض ما تحسمش.","Le dossier rebrousse chemin le long d’une flèche courbe.","page"],
    ["باقي ما بان","واش هاد التأخير عندو علاقة بكون الورم رجع؟ هاد النقطة ما زال خاصّها الدليل.","Entre la date du courrier et le dossier médical, le trait laisse un espace vide.","iris"]
  ],
  draw(s,p,A) {
    const {scene,actor,desk,prop,cam,word,path,line,rect,circle,seq,group,e,pulse,I,Y,W,G,P}=A;
    const hand=(x,y,k)=>group(x,y,k,-13,
      path('M-440 -75L-195 -70Q-95 -100 -36 -161Q8 -196 23 -160Q40 -138 -17 -91L195 -98C253 -96 244 -48 198 -48L69 -42L253 -43C298 -39 294 7 254 9L86 16L228 20C263 24 263 64 222 68L64 68L164 78C212 86 205 125 162 125L-58 110Q-115 108 -174 81L-442 98Z',P,6)+
      path('M-440 -107L-192 -104L-172 118L-440 116Z',G,6)+line('M-237 -98L-220 112',4)+circle(-206,77,8,W,3));
    const mail=(x,y,k,n,deg=0)=>group(x,y,k,deg,
      rect(-175,-106,350,212,W,5,8)+path('M-174 -99L0 29L174 -99',P,5)+line('M-174 102L-53 -8M174 101L53 -8',4)+
      circle(0,14,46,n===2?Y:W,5)+word(String(n),0,35,60));
    const back=e(.05,.81), month=16-Math.round(16*back);
    const date=String(month%12+1).padStart(2,'0')+'.'+(2009+Math.floor(month/12));
    switch(s){
      case 0:return scene('clinic')+actor(1,695,721,2.52,-1,p<.46?'read':'listen')+desk(1137)+hand(333,1389-128*back,1.23);
      case 1:return scene('clinic',1)+actor(0,258,748,2.04,1,'speak')+actor(1,779,738,1.97,-1,'think',{look2:[0,1]})+
        desk(1164)+mail(686,1280,1,2,-6)+hand(177,1303,.93);
      case 2:return scene('office')+group(540,791,1,-4+4*back,
        seq(4,i=>rect(-308,-186+i*10,616,375,P,4,20))+rect(-308,-186,616,375,W,6,20)+
        rect(-308,-186,616,97,Y,5,20)+seq(6,i=>rect(-245+94*i,-214,22,72,I,1,10))+word(date,0,96,116))+
        mail(540,1550-321*back,1.24,1,11-12*back);
      case 3:return scene('ward')+actor(0,770,728,2.19,-1,'listen')+desk(1101)+
        mail(458+875*e(.19,.81),1232,.99,1,-9)+mail(-224+688*e(.28,.8),1262,1.24,2,7);
      case 4:return scene('office',1)+group(539,1070,1.65,-4,
        path('M-175 -97L0 -246L175 -97V106H-175Z',G,5)+group(0,-95-118*back,1,0,
          rect(-148,-98,296,305,W,4)+word('bösartig',0,-30,49)+line('M-110 -13L110 -15',9,Y,e(.45,.88))+
          seq(4,i=>rect(-105,16+i*25,197-i*10,6,G,0)))+
        path('M-175 -102L0 6L175 -102V106H-175Z',P,5)+circle(0,24,39,Y)+word('2',0,42,50));
      case 5:return cam(561,900,1+.065*back,scene('clinic',1)+actor(0,223,748,1.98,1,'listen',{expr:'shock'})+
        actor(1,779,738,1.97,-1,'explain')+desk(1164)+mail(686,1280,1,2,-6)+hand(177,1303,.93));
      case 6:return scene('court')+actor(2,532,692,2.31,1,'explain')+desk(1089)+
        mail(290+431*back,1220,1,1,-8)+mail(803-95*back,1246,1+.11*back,2,5);
      case 7:return scene('court',1)+line('M840 967C1000 421 118 412 201 1047M101 960L201 1047L285 929',19,I,back)+
        prop('folder',806-516*back,1067-364*pulse(.05,.81),1.81,-7+17*back);
      case 8:return scene('office')+mail(307,774,1.13,2,-9)+prop('sheet',764,1105,1.67,9)+
        line('M251 938Q219 1193 439 1185',11,I,back)+circle(502,1182,59,Y)+word('؟',502,1215,89);
    }
  }
}
