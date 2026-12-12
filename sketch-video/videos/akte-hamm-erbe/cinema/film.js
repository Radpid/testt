// One continuous track. Each node describes the place the camera crosses,
// the duration on either side of the crossing and the material in front of it.
// Adjacent sets remain live through the overlap. No black leader or end card.
const trajet=[
 [0,'pacte',0],
 [2.05,'plan',.65,'sceau',278,694],
 [5.58,'ferme',.69,'colline',245,258],
 [7.71,'paysan',.59,'ble'],
 [10.47,'foyer',.57,'cadre'],
 [13.51,'amie',.66,'soleil',388,245],
 [15.29,'cafe',.54,'cadre'],
 [17.36,'testament',.61,'lettre'],
 [21.035,'expert',.6,'trait'],
 [25.23,'promesse',.91,'verre'],
 [27.9,'parcelle',.59,'lettre'],
 [30.31,'appel',.57,'colline',271,210],
 [33.36,'acte',.56,'lettre'],
 [37.77,'souvenir',.59,'trait'],
 [39.78,'vide',1.25,'absence'],
 [44.79,'faillite',.64,'ombre'],
 [47.54,'dettes',.79,'dossier'],
 [54.18,'refus',.61,'cadre'],
 [56.76,'jugement',.59,'lettre'],
 [58.8,'balance',.67,'sceau',275,502],
 [62.43,'choix',.72,'soleil',103,503],
 [66.8,'juge',.72,'lettre'],
 [69.78,'dame',.6,'cadre'],
 [72.75,'cadeau',.66,'soleil',325,294],
 [76.15,'licence',.64,'trait'],
 [82.54,'equipe',.61,'cadre'],
 [87.52,'boucle',.83,'colline',258,394],
 [2147/24,'fin',0]
]
// Smooth paths over the 3D image planes. Numeric controls are expressed in
// the 540 x 960 logical space, before depth and focus breathing.
const trajets={
 pacte:[[0,1.076,270,487,-7,0],[.47,1.172,268,457,1,-.005],[.72,1.185,267,473,6,.007],[1.32,2.38,278,685,12,-.14]],
 ferme:[[-.4,1.45,249,371,-10,.014],[.27,1.12,269,471,-6,-.012],[.64,1.157,277,467,4,-.014],[1.32,1.63,324,491,18,.031]],
 paysan:[[-.25,1.28,306,455,-16,-.02],[.2,1.064,270,476,-7,0],[.79,1.23,288,435,8,.014],[1.24,1.47,341,398,16,.028]],
 foyer:[[-.27,1.47,295,443,-13,.018],[.28,1.16,277,497,-4,-.01],[.69,1.095,266,487,8,-.012],[1.26,1.54,354,355,12,.01]],
 amie:[[-.45,1.36,277,437,-10,.017],[.29,1.15,274,463,-3,0],[.81,1.11,262,473,4,-.015],[1.34,1.38,304,439,12,.009]],
 cafe:[[-.35,1.47,210,434,-16,.013],[.21,1.14,255,503,-6,-.012],[.72,1.074,270,501,5,.004],[1.34,1.56,270,618,10,.04]],
 promesse:[[-.4,1.96,263,364,-8,.02],[.24,1.33,269,435,3,-.012],[.68,1.08,270,494,8,-.009],[1.34,1.83,275,678,12,.05]],
 appel:[[-.3,1.28,266,425,-11,.01],[.38,1.43,273,470,0,.005],[1.25,1.81,310,447,9,-.03]],
 souvenir:[[-.4,1.47,270,579,8,.02],[.46,1.12,270,500,0,-.004],[1.72,1.34,241,436,-10,-.014]],
 vide:[[-.31,1.37,279,429,8,.01],[.16,1.122,275,507,0,-.006],[.58,1.35,298,592,-12,-.02],[1.15,1.62,302,646,-16,-.03]],
 faillite:[[-.3,1.58,300,638,-9,-.04],[.18,1.12,272,507,0,-.016],[.79,1.26,291,438,9,.012],[1.36,1.48,336,467,16,.037]],
 dettes:[[-.19,1.47,191,360,-15,-.021],[.2,1.31,221,409,-9,.009],[.54,1.1,269,493,1,.013],[.8,1.31,311,442,8,-.009],[1.11,1.94,392,384,13,-.03]],
 refus:[[-.3,1.64,312,374,-14,-.024],[.27,1.32,294,420,-5,-.009],[.72,1.1,273,474,4,.008],[1.3,1.35,284,500,13,.028]],
 jugement:[[-.4,1.62,289,598,-10,-.06],[.35,1.15,275,519,0,-.011],[.76,1.27,272,489,6,.008],[1.4,1.93,293,522,14,.034]],
 choix:[[-.22,1.8,174,527,-16,.023],[.13,1.33,240,454,-6,-.008],[.51,1.085,272,486,3,-.007],[.81,1.18,284,521,8,.016],[1.2,1.72,299,617,12,.044]],
 juge:[[-.3,1.16,274,507,-11,-.025],[.32,1.31,268,502,-4,-.009],[.77,1.48,282,449,7,.01],[1.27,1.75,338,465,16,.048]],
 dame:[[-.29,1.25,229,455,-15,-.02],[.18,1.095,265,474,-3,.009],[.76,1.355,298,421,5,.016],[1.25,1.62,327,382,14,.004]],
 cadeau:[[-.24,1.83,273,590,-9,-.019],[.24,1.125,276,505,-4,-.005],[.57,1.153,277,473,5,.01],[.88,1.32,274,573,11,.016],[1.23,1.82,273,618,15,-.041]],
 equipe:[[-.16,1.43,208,429,-14,-.01],[.19,1.32,218,467,-8,.007],[.32,1.32,263,450,-2,.011],[.48,1.31,325,461,4,.005],[.73,1.062,271,483,7,-.004],[1.2,1.3,275,444,10,-.014]],
 boucle:[[-.48,1.62,270,402,10,.024],[.34,1.13,263,475,-3,-.006],[1,1.076,270,487,-7,0]]
}
const doubles={boucle:'pacte',promesse:'pacte',refus:'amie',appel:'ferme',jugement:'juge',souvenir:'foyer'}
function decor(c,index,time,f){
  const [start,id]=trajet[index],dt=time-start,end=trajet[index+1][0],u=dt/(end-start)
  const A=toolkit(c,dt),{G,R,Q,S,L,T,C,P,seq,e,wave,rand,m}=A
  const t=Math.max(0,dt)
  if(id==='expert'){
    c.drawImage(cabinet[Math.max(1,Math.min(f-494,115))],0,0,540,960)
    return
  }
  if(id==='plan'||id==='parcelle'){
    const again=id==='parcelle'
    const h=again?t+.18:t+.22
    const to=e(end-start-.64,end-start+.64)
    const zoom=1+(again?.16:0)+.83*to
    G(270,480,.009*(1-to),zoom,()=>{
      c.translate(-270,-480+183*to)
      terrain(c,h,toolkit(c,h))
    })
    valeur(c,A,dt-(again?1.005:.397),again)
    return
  }
  if(!trajets[id]){
    const times={testament:dt,acte:dt+.08,licence:dt-.108,balance:dt-.016}
    const sec=id==='balance'?times[id]:Math.max(0,times[id])
    window[id](c,sec,toolkit(c,sec))
    return
  }
  const key=doubles[id]||id
  let [_,z,cx,cy,dx,roll]=rail(trajets[id],u)
  const cos=Math.cos(roll),sin=Math.abs(Math.sin(roll))
  z=Math.max(z,(271*cos+481*sin)/Math.min(cx+4,544-cx),(271*sin+485*cos)/Math.min(cy,960-cy))
  const img=relief(key,id==='boucle'?dt-(end-start):dt,dx,4.2*Math.sin(dx*.16))
  const frameW=960*img.width/img.height
  const stride=id==='ferme'?Math.sin(t*12.7)*e(.1,.77)*(1-e(1.7,2.6))*3.8:0
  G(270,480+stride,roll,z,()=>{
    c.translate(-cx,-cy)
    c.drawImage(img,270-frameW/2,0,frameW,960)
    const rays={pacte:[276,162],promesse:[276,162],boucle:[276,162],ferme:[480,275],amie:[139,129],
      foyer:[386,231],vide:[386,231],souvenir:[386,231],cafe:[296,183],refus:[143,128],juge:[365,126],
      jugement:[365,126],dame:[400,240],equipe:[511,224],dettes:[71,346],cadeau:[490,278]}
    if(rays[id]){
      const [x,y]=rays[id],q=id==='boucle'?time-2147/24:dt
      lueur(A,x,y,249+.5*dx,.24+.19*Math.cos(q*2.48))
      G(x,y,.26+.085*Math.cos(q*1.6),1,()=>{
        R(-390,-320,550,1350,Q(-390,-22,160,50,'#fff0','#fffbed00','#fff6db2f','#fff8cf00','#fff0'))
      })
    }
    if(id==='cafe')vapeur(c,A,dt,273,701)
    if(id==='foyer')vapeur(c,A,dt,492,726)
    if(id==='choix'){
      const h=2*wave(4.1)+wave(1.2)*4
      G(47,602,.049*wave(2.4),[.97+h*.055,1+h*.045],()=>{
        P('M-3 -2 Q-13 -9 0 -29 Q-6 -23 2 -16 Q11 -8 3 -2Z','#fffbe1')
      })
      lueur(A,47,589,215+5*h,.6+.08*wave(4.1))
    }
    if(id==='faillite'){
      const on=e(-.2,.35)
      lueur(A,430,456,238,.15+.58*on)
      for(let j=0;j<4;j++)G(290,162+j*148+dt*27,-.23,1,()=>{
        R(-480,0,970,63,Q(0,0,0,63,'#18131000','#18131048','#18131038','#18131000'))
      })
    }
    if(id==='pacte'||id==='promesse'||id==='boucle'){
      const q=id==='boucle'?dt-(end-start):dt
      lueur(A,280,703,73,.3+.29*Math.sin(q*4))
    }
  })
  if(id==='ferme')moisson(A,time,u)
  if(id==='dettes')pluie(A,time,62)
  if(id==='appel'){
    R(0,0,540,960,Q(0,0,0,820,'#0b0b0e98','#15141565','#0d0e10eb'))
    pluie(A,time,90)
    telephone(c,t,toolkit(c,t))
  }
  if(id==='vide'){
    const lost=e(.55,3.8)
    R(0,0,540,960,S(264,511,650,'#110f0d00','#12111122','#1110129e'))
    G(0,0,0,1,()=>R(0,0,540,960,'#100e10a0'),lost)
    G(266,194,-.019,1,()=>{
      R(-135,-42,270,60,'#110f11bb',1)
      c.shadowColor='#080509e6';c.shadowBlur=14
      T('15 . 01 . 2018',0,0,34,porcelaine,'Plex')
      L([-63,18,-63+126*e(1.04,1.84),18],beurre,2)
    },e(.89,1.42)*(1-e(3.55,4.56)))
  }
  if(id==='dettes'){
    const g=e(3.53,4.55)*(1-e(5.83,6.76))
    if(g>0)G(263+423*(1-g),544+136*(1-g),.08-.19*g,.61*g,()=>{
      R(-259,-225,550,500,'#1117')
      R(-280,-240,560,480,'#fffae8')
      c.beginPath();c.rect(-269,-229,538,458);c.clip();c.translate(-270,-413)
      terrain(c,dt-2.99,toolkit(c,dt-2.99))
    })
  }
  if(id==='cadeau'){
    const a=e(1.58,2.32)
    G(270,566,.45-.42*a,.82+.18*a,()=>{
      c.beginPath();c.arc(0,0,117,-2,Math.max(-2,tau*a-2))
      c.strokeStyle=beurre;c.lineWidth=7;c.stroke()
      const s=e(2.19,2.59)
      if(s>0)L([-82,82,-82+164*s,82-164*s],beurre,8)
    },a*(1-e(2.84,3.62)))
  }
}
// A material crossing is a moving aperture through which the next space
// is already visible. The drawing behind it is never frozen.
const surfaces=[]
function plan(w,j,f,time){
  const cv=surfaces[j%2]||=surface(w,Math.round(w*16/9))
  const c=cv.getContext('2d',{alpha:false})
  c.reset();c.scale(w/540,w/540);c.lineJoin=c.lineCap='round'
  c.fillStyle='#efece3';c.fillRect(0,0,540,960)
  decor(c,j,time,f)
  return cv
}
function traverser(c,A,id,time,avant,apres){
  const {G,R,C,P,E,L,Q,S,e,m,seq,rand}=A
  const [at,name,d,kind,X,Y]=trajet[id]
  const p=clamp(.5+(time-at)/(2*d)),u=p*p*(3-2*p),h=1-u,arc=Math.sin(Math.PI*u)
  function show(cv,zoom=1,x=270,y=480,dx=0,dy=0,roll=0,alpha=1){
    // The projected rectangle must still cover every corner of the gate.
    const sn=Math.sin(roll),cs=Math.cos(roll)
    for(const px of [-.4,540.4])for(const py of [-.4,960.4]){
      const ar=px-x-dx,br=py-y-dy
      const ax=ar*cs+br*sn,ay=-ar*sn+br*cs
      zoom=Math.max(zoom,ax/(ax>0?540-x:-x),ay/(ay>0?960-y:-y))
    }
    G(x+dx,y+dy,roll,zoom,()=>c.drawImage(cv,-x,-y,540,960),alpha)
  }
  if(kind==='cadre'||kind==='ble'){
    // A real door jamb (or a stalk) passes very close to the lens.
    const a=kind==='ble'?.19:-.055,x=756-972*u
    show(avant,1+u*.36,442,460,-26*u,0,.033*u)
    G(x,460,a,1,()=>{
      c.beginPath();c.rect(0,-1000,1700,1940);c.clip()
      c.rotate(-a);c.translate(-x,-460)
      show(apres,1+h*.32,111,480,21*h,0,-.024*h)
    })
    G(x,460,a,1,()=>{
      const gold=kind==='ble'
      R(-145,-1070,290,2130,Q(-145,0,145,0,'#0000','#0b0c0d49','#0d0e10cb','#070707ac','#0000'))
      R(-47,-1010,94,2020,Q(-47,0,47,0,gold?'#966726':'#151214','#222023','#08080a',gold?'#957439':'#413b31','#111012'))
      L([-43,-1010,-43,1010],beurre,4);L([-35,-1010,-35,1010],'#fff4cf66',1.8)
      if(gold)epi(A,-6,121,-.046,6,true)
      else{
        seq(13,i=>L([i*5-27,-981,i*5-27+rand(i+8)*5,804],'#faedb716',1+rand(800+i)))
        R(21,-620,2,1300,'#ffffea66')
      }
    })
  }else if(kind==='lettre'||kind==='dossier'||kind==='trait'){
    const page=kind==='lettre',n=kind==='trait'?1:-1
    // Travelling along the crease of a turning page, with a cast shadow.
    const a=page?(-.31+.46*u):(-.59+.47*u)
    const y=1290-1610*u
    show(avant,1+u*.18,276,724,0,-34*u,.048*u*n)
    G(270,y,a,1,()=>{
      c.beginPath();c.rect(-1100,0,2200,2190);c.clip();c.rotate(-a);c.translate(-270,-y)
      show(apres,1+.21*h,270,208,0,72*h,-.042*h*n)
    })
    G(270,y,a,1,()=>{
      R(-1012,-120,2024,122,Q(0,-120,0,0,'#0e0a1100','#1412183d','#080713e1'))
      if(page||kind==='dossier'){
        R(-1000,-27,2000,44,Q(0,-27,0,17,'#474137','#fdf8e8','#fffaec','#a49578','#fffcee'))
        L([-1000,16,1000,16],beurre,4)
        L([-1000,20,1000,20],chine,1.3)
      }else{
        R(-1000,-11,2000,25,Q(0,-11,0,14,'#916413',beurre,'#fff4b1',beurre,'#c4851e'))
        L([-1000,7,1000,7],'#fff9d665',2)
      }
    })
    if(kind==='dossier')for(let j=0;j<3;j++)creance(A,p*2.36-j*.37,j)
  }else if(kind==='sceau'||kind==='verre'){
    const glass=kind==='verre'
    const k=clamp((time*24-494-74)/27)
    const x0=glass?m(311,231,k):X,y0=glass?m(357,343,k):Y
    const z=glass?e(.326,1,p):u
    const x=m(x0,270,z),y=m(y0,446,z)
    const r=glass?e(0,.27,p)*(41+31*k)+584*z**2:46*e(0,.21,p)+731*u**2
    show(avant,1+(glass?1.57*z:.27*u),x0,y0,(270-x0)*z,(446-y0)*z,glass?0:-.16*u)
    const exposure=glass?e(0,.31,p)*(.44+.56*e(.31,.67,p)):e(0,.09,p)
    G(x,y,.15*h,1,()=>{
      c.beginPath();c.ellipse(0,0,r,r*(1-.13*h),0,0,tau);c.clip()
      c.rotate(-.15*h);c.translate(-x,-y)
      // In the small reflection the distant house is visible in full.
      if(glass){
        const scale=(.68+.46*z)*Math.max(r/240,.26)
        G(x,y,-.04*h,Math.min(scale,1.3),()=>{
          c.drawImage(atelier.pacte.original,-276,-442,552,966)
        },exposure)
        const showNew=e(.635,.736,p)
        if(showNew>0)show(apres,1+.41*h,270,435,(x-270)*h,(y-435)*h,.05*h,showNew)
      }else show(apres,1+.53*h,270,435,(x-270)*h,(y-435)*h,.05*h,exposure)
    })
    G(x,y,.15*h,1,()=>{
      E(0,0,r,r*(1-.13*h),null,0,glass?'#fffbdba6':beurre,glass?2.3:8)
      if(!glass)E(0,0,r+8,r*(1-.13*h)+8,null,0,'#2d241968',1)
      if(glass){
        c.beginPath();c.ellipse(0,0,r,r*(1-.13*h),0,0,tau);c.clip()
        const beam=r*(-1.5+3.4*u)
        R(-r,-r,r*2,r*2,Q(beam-r*.65,-.12*r,beam+r*.69,.28*r,'#fff0','#fffee68b','#fff0'))
      }
    },exposure)
    lueur(A,x+.56*r,y-.5*r,194,.49*arc)
  }else if(kind==='colline'){
    // The contours of the land grow across the screen and become a horizon.
    show(avant,1+.79*u,X,Y,0,(437-Y)*u,-.055*u)
    const y=1110-1310*u
    const edge=new Path2D('M-65 '+(y+17)+' q130 -141 301 -55 t398 -44')
    c.save()
    const mask=new Path2D(edge);mask.lineTo(668,1040);mask.lineTo(-65,1040);mask.closePath()
    c.clip(mask)
    show(apres,1+.29*h,270,291,0,42*h,.035*h)
    c.restore()
    c.strokeStyle='#1f181b45';c.lineWidth=19;c.stroke(edge)
    c.strokeStyle=beurre;c.lineWidth=6;c.stroke(edge)
    c.strokeStyle='#fff7cff0';c.lineWidth=1.28;c.stroke(edge)
    if(name!=='boucle')for(let i=0;i<11;i++){
      const x=-50+65*i
      epi(A,x,y-38+Math.sin(i*.62-3)*46+47*rand(i+3)-1180*e(.59,1,u),-.54+.35*u+rand(i)*.27,1.3+rand(9+i),false)
    }
  }else{
    const loss=kind==='absence',dark=kind==='ombre'
    // Pulse of window light. In the kitchen, the furniture stays locked as
    // the farmer disappears. The cap occupies the vacancy.
    const z=loss?0:.18
    show(avant,1+z*u,X,Y)
    show(apres,1+z*h,X,Y,0,0,0,u)
    if(dark)R(0,0,540,960,'rgba(9,8,10,'+(.55*arc)+')')
    else{
      const k=loss?.25:.92
      lueur(A,X||375,Y||259,660,k*arc)
      G(800-1230*u,432,.43,1,()=>{
        R(-347,-1000,694,2000,Q(-347,0,347,0,'#fff0','#fffadc46','#fffffbe6','#fff5da63','#fff0'))
      },arc*k)
    }
  }
}
// Gold ribbon, sampled on a single clock and not restarted at each
// crossing. Arc-length taper makes the lead end the only light source.
function fil(c,A,t){
  const {e,G,C,L,S,rand}=A
  const path=[
    [-.14,272,695],[.38,287,691],[.93,397,566],[1.41,320,565],[1.87,285,623],[2.46,132,410],[2.82,79,579],
    [3.89,451,570],[4.67,478,422],[5.16,276,308],[5.83,253,555],[6.5,121,744],[7.34,61,491],
    [8.14,-67,589],[9.32,45,803],[10.49,477,481],[11,549,345],[12.68,497,729],[13.62,255,587],
    [14.44,191,590],[15.42,89,502],[16.36,180,634],[17.04,308,662],[17.49,270,422],[18.26,-134,597],
    [20,10,512],[20.7,422,503],[21.48,527,531],[22.37,440,749],[23.53,650,450],[24.32,550,370],
    [25,277,361],[25.68,271,463],[26.5,181,505],[27.58,275,621],[28.24,138,535],[29.24,438,392],[30.5,484,567],
    [31.61,561,625],[32.54,468,641],[33.5,165,485],[34,23,609],[35,-275,417],[36.61,-75,564],[37.33,319,557],
    [38.21,458,693],[39.44,439,612],[40.75,349,619],[42.05,295,583],[43.99,293,593],
    [44.8,-90,641],[45.5,81,629],[46.65,469,482],[47.65,527,613],[48.7,325,744],[49.3,124,602],
    [50.86,124,537],[51.96,381,554],[52.58,441,397],[53.65,421,470],[54.62,232,548],[55.67,10,732],
    [56.69,181,624],[57.83,379,589],[58.97,413,455],[59.85,443,411],[60.77,519,392],[61.82,71,597],
    [62.84,36,614],[63.63,95,662],[64.56,225,658],[65.4,355,623],[66.72,455,575],[67.42,512,716],
    [68.9,141,587],[69.85,15,554],[70.65,108,540],[71.7,420,590],[72.73,523,548],[73.47,343,635],
    [74.32,214,674],[75.2,377,576],[76.23,31,621],[77.53,-231,631],[81.63,-121,695],[82.61,151,717],
    [83.47,123,527],[84.03,269,527],[84.82,431,555],[85.64,478,695],[86.69,347,654],
    [87.42,196,556],[88.34,156,573],[89.15,274,691],[89.52,275,695]]
  let active=1-e(41.55,42.22)+e(44.63,45.14)
  for(const [a,b] of [[2.88,4.35],[17.77,20.18],[25.09,25.44],[28.79,29.83],[33.81,37.04],[58.78,61.78],[74.29,75.91]])active*=1-.96*(e(a-.21,a)-e(b,b+.2))
  if(active<.005)return
  G(0,0,0,1,()=>{
    let last
    for(let i=0;i<=30;i++){
      const r=i/30, [_,x,y]=rail(path,t-(1-r)*.67)
      if(i){
        L([...last,x,y],'rgba(45,28,8,'+.14*r+')',8*r+.4)
        L([...last,x,y],'rgba(248,206,78,'+(.08+.92*r)+')',4.5*r+.45)
        if(i>22)L([...last,x,y],'#fff7c599',.94*r)
      }
      last=[x,y]
    }
    const [x,y]=last
    lueur(A,x,y,27,.56);C(x,y,3.8,beurre);C(x-.2,y-.8,1.9,porcelaine)
  },active)
}
function dessiner(cv,f,poster=false){
  const c=cv.getContext('2d',{alpha:false})
  c.reset();c.scale(cv.width/540,cv.width/540)
  c.lineCap=c.lineJoin='round'
  const time=f/24,A=toolkit(c,time)
  const {G,R,L,T,Q,S,e}=A
  const current=trajet.findLastIndex(([at])=>time>=at)
  const cross=trajet.findIndex(([at,,d])=>Math.abs(time-at)<d)
  const draw=j=>plan(cv.width,j,f,time)
  if(cross>0)traverser(c,A,cross,time,draw(cross-1),draw(cross))
  else c.drawImage(draw(current),0,0,540,960)
  if(poster){affiche(c,A);return}
  brume(A,time,.67)
  R(0,0,540,960,S(269,431,667,'#14101400','#14101400','#130f134c'))
  fil(c,A,time)
  const lower=1-e(41.98,42.5)+e(44.5,44.86)
  G(0,0,0,1,()=>R(0,511,540,449,Q(0,511,0,952,'#11101300','#100e124f','#0d0c10bb','#12101464','#110f112a')),lower)
  const pins=[
    [.17,1.75,'A K T E    /    1 0'],[15.09,17.1,'≈ 1985'],[21.25,24.13,'2015'],
    [44.92,47.41,'27 . 12 . 2019'],[55.11,56.84,'BIELEFELD   /   HAMM     2024'],
    [56.9,58.62,'§ 32    BO-Ä'],[58.97,62.28,'BGH    /    2025'],
    [65,66.65,'Art. 14    GG'],[66.97,69.73,'OLG HAMM    /    03 . 02 . 2026']
  ]
  for(const [a,b,txt] of pins)if(time>=a-.18&&time<b)ancre(c,A,txt,a,b)
  sousTitre(c,A,time)
}
