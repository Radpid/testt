// Accessoires de justice au trait. Coordonnées locales en points du cadre 540 × 960.
function plumeJustice(c,A) {
  const {P,R,G,L,C,E,seq,rand}=A
  const n='#1C1A1C', w='#FFFFFF', p='#F7F7F1', y='#F8CE4E'
  const g='#DADAD3', h='#999990', b='#BABAB3'
  function papier(){
    R(0,0,540,960,p)
    c.save()
    c.fillStyle='#DCDCD7'
    for(let i=3;i<540;i+=10)for(let j=3;j<960;j+=10)c.fillRect(i,j,1.08,1.08)
    c.restore()
  }
  function trait(d,fill=null,sw=2.8,color=n) {
    P(d,fill,color,sw)
    if(sw>=2)G(.87,-.47,.002,[.997,1.003],()=>P(d,null,color,.87),.8)
  }
  function hachures(d,x,v,W,H,pas=5,pen=h,sw=.84){
    c.save()
    c.clip(new Path2D(d))
    const count=Math.ceil((W+H)/pas)+2
    seq(count,i=>{
      const a=x-H+i*pas+rand(i)*1.1
      L([a,v+H+1,a+H+rand(i+8)*2,v-1],pen,sw)
    })
    c.restore()
  }
  const marque=(a,d,sw=2.2)=> {
    if(d<=0)return
    c.save()
    c.setLineDash([Math.max(.01,a.len*d),a.len*2])
    P(a.d,null,a.pen||n,sw)
    c.restore()
  }
  function tic(x,v,k,r=0) {
    if(k<=0)return
    G(x,v,r,k,()=>{
      trait('M-5 0L-16 -23 -9 -26 -2 -1Z',y,1.9)
      trait('M0 4L-24 -3 -25 3 -2 6Z',y,1.7)
      L([5,-7,7,-22],n,2.4)
    })
  }
  function sol(x,v){
    R(-25,v,610,960-v,p)
    seq(10,i=>L([x+(i-4.5)*82,v,x+(i-4.5)*211,978],g,1.1))
    seq(7,i=>L([-20,v+i*i*10,560,v+i*i*10],g,1.15))
    L([-18,v+1,580,v-1],b,2.6)
  }
  return {n,w,p,y,g,h,b,papier,trait,hachures,marque,tic,sol}
}

// Cour fédérale. Les deux portraits réagissent séparément, exactement au mot qui
// désigne la personne visée. Aucun des plateaux ne porte de symbole de condamnation.
function justiceDessin(c,t,A) {
  const {G,C,P,E,R,L,T,seq,e}=A
  const {sin,cos,exp,PI}=Math
  const {n,w,p,y,g,h,b,papier,trait,hachures,tic,sol}=plumeJustice(c,A)
  const trajet=e(-.4,4.1)
  const coup=e(.85,1.23)-e(1.23,1.72)
  const front=1+.048*trajet+.02*coup
  function inclinaison(u) {
    const d=Math.max(0,u-1.339)
    return (.291-.582*e(.725,1.66,u))+.039*sin(4.5*u-1.6)*(1-e(.24,.93,u))-.121*sin(7.85*d)*exp(-1.85*d)*e(0,.19,d)
  }
  const angle=inclinaison(t),bras=151,hauteur=197
  c.save()
  c.lineCap=c.lineJoin='round'
  papier()
  // Ordonnance du palais. Les fûts et le dallage ont une parallaxe propre.
  G(33-57*trajet,0,0,1,()=>{
    P('M-81 225L270 122L656 230V249H-81Z',p,b,1.7)
    P('M-80 236L270 136L660 241 M-80 242H660',null,b,1.25)
    R(-90,236,754,19,w,1,b,1.45)
    seq(35,i=>L([-83+22*i,242,-83+22*i,250],b,3))
    for(const x of [-36,74,466,576])G(x,255,0,1,()=>{
      R(-30,16,60,294,w,2,b,1.9)
      seq(6,i=>P('M'+(-24+i*9.5)+' 17q-2 137 0 282',null,b,1.15))
      for(const v of [0,292]){
        R(-36,v+4,72,13,p,3,b,1.8)
        R(-42,v+1,84,7,w,2,b,1.8)
      }
    })
    for(let i=0;i<4;i++)R(-130,560+i*13,820,13,i%2?w:p,1,b,1.1)
  },.7)
  sol(295-49*trajet,612)
  G(267-5*trajet,275-5*trajet,0,front,()=>{
    const halo=173+14*coup
    G(0,94,0,1,()=>C(0,0,halo,y),.16)
    if(coup>0)G(0,2,0,1,()=>seq(20,i=>G(0,0,i*PI/10+.04,1,()=>{
      const k=70+58*coup+i%3*3
      L([0,k,0,k+17*coup],i%2?n:y,i%2?1.35:3.3)
    })),coup*.8)
    E(3,317,129,9,g)
    // Pied tourné avec cannelures. Le curseur jaune passe sur le zéro
    // de la règle lors du changement de direction.
    const pied='M-81 292Q-22 284 -18 261L-11 60L-22 21H22L11 60L18 261Q22 284 81 292L80 298H-80Z'
    trait(pied,w)
    hachures('M-12 37L-17 267L-63 291H1V36Z',-66,37,70,260,5,b)
    trait('M-8 84Q-9 152 -11 249 M6 83L9 250 M-21 54Q0 56 21 54',null,1.5)
    for(const [a,d,r,k] of [[30,48,13,w],[43,38,10,y],[252,43,9,y],[262,52,10,w],[289,164,9,w],[297,186,10,y],[306,204,11,w]]) {
      R(-d/2,a,d,r,k,3,n,2.5)
      L([-d/2+6,a+r-3,-d/2+d*.31,a+r-3],b,1)
    }
    E(0,-54,16,20,w,0,n,3.8)
    E(0,-54,10,14,p,0,n,1.8)
    trait('M-7 0L-4 -36L3 -36L8 0Z',n,2)
    R(-10,-39,20,8,y,2,n,2)
    trait('M-42 61Q0 92 42 61L46 74Q0 110 -46 74Z',w,2.4)
    seq(13,i=>G(0,0,(i-6)*.09,1,()=>L([0,77,0,i%3?82:87],n,i%3?1:2)))
    G(0,0,angle,1,()=>{
      trait('M-6 0L-3 72L0 83L4 72L6 0Z',y,2.3)
      for(const side of [-1,1])G(0,0,0,[side,1],()=>{
        const levier='M3 -15C48 -19 78 7 145 -8Q163 -13 162 0Q162 13 145 9Q65 26 3 15Z'
        trait(levier,w,3.2)
        hachures('M4 6Q80 13 145 3L144 9Q75 24 6 13Z',3,-3,148,27,4,h)
        trait('M19 -8Q57 -9 83 0T132 -1M27 -16C68 -24 74 -1 105 -9C125 -14 116 -29 106 -24Q101 -20 107 -17',null,1.65)
      })
      C(0,0,24,y,n,3.4)
      E(0,0,16.9,17.4,w,.01,n,2)
      C(0,0,8,n)
      L([-3.5,2.5,3.5,-2.5],w,2.3)
    })
    function buste(doc,active,shock) {
      // De trois-quarts, leurs regards se croisent lors de la bascule.
      const hat='M-42 31Q-43 4 -29 -5L-15 -12L16 -11Q43 -6 41 35Z'
      trait(hat,doc?w:g,2.3)
      if(!doc){
        hachures(hat,-47,-13,94,51,4,h)
        trait('M-21 -10Q-4 3 17 -8L21 -2Q7 7 -22 -3Z',w,1.8)
      } else {
        trait('M-18 -9L-4 25L-20 11L-16 7L-24 3ZM18 -9L1 26L21 11L16 8L24 2Z',p,1.55)
        trait('M-13 -6L1 23L12 -7Z',n,1.6)
        P('M-24 -2Q-34 7 -29 15Q-22 23 -19 14Q-15 7 -19 -3M19 -4Q30 2 28 14',null,n,2.5)
        C(28,15,4.6,y,n,1.8)
      }
      const blink=e(.55,.614,t)-e(.614,.706,t)+e(1.49,1.556,t)-e(1.556,1.64,t)+e(2.84,2.91,t)-e(2.91,2.98,t)
      G(1,-39+2*shock-4*active,-.08+.11*shock+.13*active,1,()=>{
        if(typeof portrait==='function'&&typeof Persona!=='undefined'){
          G(0,-2,0,.353,()=>portrait(c,A,doc?'medecin':'fermier',t,{
            turn:.51+.33*active, blink, brow:doc?.26+.46*active:.24*shock, lookX:.57+.29*active,
            lookY:-.54+.53*shock, tension:doc?.86*active:.16, talk:.1*shock, smile:doc?0:.46*active
          }))
          return
        }
        const contour='M-32 -2Q-31 -37 1 -34Q33 -34 35 -5L35 11Q30 35 6 35Q-16 36 -26 18Q-37 18 -38 7Q-39 1 -32 -2Z'
        trait(contour,w,2.4)
        if(doc) {
          const cheveux='M-31 6L-37 -2L-34 -8L-40 -16L-34 -18L-35 -27L-30 -26L-25 -37L-18 -35L-15 -42L-9 -38L-2 -46L3 -42L10 -44L15 -38L22 -40L26 -34L31 -35L32 -26L39 -24L35 -17L41 -10L35 -7L34 -1L28 -13L24 -12L21 -20L16 -17L11 -25L5 -21L-2 -26L-8 -21L-15 -24L-16 -16L-23 -17L-23 -10L-28 -10Z'
          trait(cheveux,g,2.5);hachures(cheveux,-41,-49,84,60,4,h,1.2)
          const barbe='M-30 3Q-19 18 2 14Q11 8 21 13L34 7Q34 34 8 37Q-24 36 -30 3Z'
          trait(barbe,g,2.1);hachures(barbe,-34,3,69,34,4,h)
          trait('M-28 1L-14 -1 M5 -3Q9 -5 13 -2 M31 -4L35 -8',null,2.4)
          E(-5,0,10.6,9.7,w,-.1,n,2.5);E(22,-1,9.6,9.3,w,-.13,n,2.5)
        }else{
          trait('M-32 2Q-36 -14 -26 -25L-22 -20Q-27 -9 -25 1M-35 5Q-30 3 -30 11 M-11 -24Q0 -27 13 -24 M-7 -20Q5 -22 14 -20',null,1.25)
          trait('M-35 2Q-39 -21 -24 -26Q-30 -12 -27 9L-34 4Z',g,1.8)
          P('M-17 8l-3 4m7 -3l-2 4M25 10l-2 4m6 -4l-2 4',null,h,1.2)
        }
        for(const x of [-4,22])G(x,0,0,1,()=>{
          G(0,0,(x<0?1:-1)*(-.09+(doc?.28:-.16)*active),1,()=>{
            P('M-7 -12Q-3 -16 6 -13',null,n,2.2)
          })
          G(0,-.8,0,[1,1-.94*blink],()=>{
            P('M-6 2Q-1 -7 6 0Q2 4 -6 2',w,n,1.3)
            C(1.8-.9*shock,-.5-1.4*active,2.8,n)
            C(1.7-.9*shock,-1.7-1.4*active,.74,w)
          })
        })
        trait('M10 1L13 7L8 8',null,1.7)
        if(doc)P('M1 22Q9 '+(21-12*active)+' 17 20',null,n,2.4)
        else P('M0 18Q9 '+(19+12*active)+' 19 16',null,n,2.3)
      })
    }
    function plateau(side){
      const doc=side>0
      const emphasis=doc?e(1.73,2.1)-e(2.48,2.94):e(2.77,3.07)-e(3.84,4.2)
      const act=doc?e(1.74,2.08):e(2.78,3.14)
      // Pendule forcé par les accélérations du point de suspension. Intégration
      // déterministe pour garder le balancement au ralenti et après un saut.
      const pin=u=>[side*bras*cos(inclinaison(u)),side*bras*sin(inclinaison(u))]
      const step=1/96
      let a=.071*side,v=.09
      for(let u=-.88;u<t;u+=step){
        const q=pin(u),l=pin(u-step),r=pin(u+step),dt=Math.min(t-u,step)
        const acc=i=>(l[i]+r[i]-q[i]*2)/(step*step*hauteur)
        v+=dt*((acc(1)-22)*sin(a)-acc(0)*cos(a)-2.94*v)
        a+=dt*v
      }
      const [x,z]=pin(t)
      G(x,z,-a,1,()=>{
        L([0,10,0,197],h,1.45)
        for(const s of [-1,1])P('M0 12L'+(78*s)+' 198',null,n,2.6)
        E(0,12,5.1,8.2,w,0,n,2.1)
        C(0,0,8.7,y,n,2.7);C(0,0,3,n)
        E(0,198,79,6,w,0,n,2.1)
        const k=1+.08*emphasis
        G(0,164-2*emphasis,0,[-side*k,k],()=>buste(doc,act,coup))
        trait('M-84 197Q-60 246 0 245Q60 245 84 197Z',w,3.1)
        G(0,0,0,1,()=>P('M-81 198Q-60 243 0 243Q60 243 81 198Z',y),emphasis)
        T(doc?'الطبيب':'المريض',0,230,25,n,'Lalezar',700)
        R(-86,194,172,8,p,4,n,2.5)
        tic(side*50,83,emphasis*.83,side*.73)
      })
    }
    plateau(-1);plateau(1)
  })
  c.restore()
}

// Le cadre illustre une sanction possible. Le diplôme n'est ni barré ni déchiré.
// La rosette et le cartouche de la limite légale gardent le même centre optique.
function diplomeDessin(c,t,A){
  const {G,C,P,E,R,L,T,seq,e,m,rand,pop}=A
  const {cos,sin,PI,exp}=Math
  const {n,w,p,y,g,h,b,papier,trait,hachures,tic,marque,sol}=plumeJustice(c,A)
  const arrive=e(.02,.94),approche=e(1.42,2.24),retour=e(3.79,4.52),proche=approche-retour
  const risque=e(4.41,5.64),choc=e(5.26,5.382)-e(5.382,5.67)
  const coup=(a,d)=>Math.max(0,t-a)*d
  const oscillation=(a,k,h)=>sin(coup(a,k))*exp(-coup(a,h))
  const pivot=.108*oscillation(-.32,5.65,1.66)-.019+.21*oscillation(4.33,6.17,1.47)-.069*oscillation(5.385,10.04,2.1)
  const s=.83+.044*arrive+.042*e(.7,1.65)+.042*risque+.015*choc
  const sx=-91,sy=115
  const v=m(s,4.62+.15*e(1.9,3.89),proche)
  const centreX=250+18*arrive-31*risque,centreY=95-12*arrive+11*risque
  const u=pivot*(1-proche)
  // Le pivot est le clou du tableau. Pour le travelling, déplacer l'ancre sous
  // la caméra en même temps que varie la focale, jamais le contenu du diplôme.
  const ax=centreX+s*(sx*cos(pivot)-(sy+294)*sin(pivot))
  const ay=centreY+s*(sx*sin(pivot)+(sy+294)*cos(pivot))
  const cx=m(ax,262,proche),cy=m(ay,376,proche)
  function caduc(){
    for(const dir of [-1,1])G(0,0,0,[dir,1],()=>{
      trait('M9 34Q48 18 42 -26',null,1.8)
      for(let j=0;j<6;j++){
        const a=j*.224
        G(11+32*sin(a),33-4*j-j*j*.93,-.9+.251*j,.88,()=>{
          trait('M0 0Q-8 -3 -7 -12Q4 -8 0 0Z M1 0Q9 -5 16 1Q7 7 1 0Z',j===5?y:n,1.3)
        })
      }
    })
    L([0,31,0,-34],n,5.3)
    C(0,-35,4.7,y,n,2.1)
    const d='M13 -21 C-13 -32 -28 -7 -2 -5 C24 -3 13 12 -1 13 Q-15 15 -2 23'
    P(d,null,w,9);P(d,null,n,4.8)
    E(12,-21,6,3.9,n,.15);C(14,-22,.94,w)
    L([0,-19,0,-11],n,4.6)
  }
  function cachet(){
    const reveal=e(1.77,2.22)-e(3.86,4.12)
    G(sx,sy,0,.165,()=>{
      G(0,0,.09*t+.89*proche,1,()=>{
        let d=''
        for(let i=0;i<64;i++){
          const a=i*PI/32,q=i%2?272:246
          d+=(i?'L':'M')+q*cos(a)+' '+q*sin(a)
        }
        P(d+'Z',y,n,7-3*proche)
        C(0,0,231,p,n,6-3*proche)
        seq(48,i=>G(0,0,i*PI/24,1,()=>{
          L([0,213,0,i%3?221:226],n,i%3?2.2:4.7)
        }))
        C(0,0,205,w,n,3.4)
      })
      G(0,0,-.08*t-.74*proche,1,()=>{
        seq(28,i=>G(0,0,i*PI/14,1,()=>{
          E(0,171,38,19,null,.47,i%4?b:n,1.66)
        }))
        C(0,0,146,w,n,4)
        C(0,0,137,p,n,2)
      },1-.67*reveal)
      G(0,0,0,1,()=>{
        trait('M-29 -91H29V-29H91V29H29V91H-29V29H-91V-29H-29Z',y,7)
      },1-e(1.63,1.92)+e(4.09,4.27))
      if(reveal<=0)return
      G(0,0,-.025-u,.71+.29*reveal,()=>{
        const card='M-216 -107Q-53 -111 210 -107L218 -101L218 91L213 99Q-53 96 -210 98Q-221 98 -219 83Z'
        G(6,7,0,1,()=>P(card,n))
        trait(card,w,4.3)
        R(-82,-156,164,50,y,6,n,3.5)
        T('NRW',0,-119,38,n,'Kalam',700)
        T('Geldbuße bis zu',0,-40,42,n,'Kalam',700)
        L([-184,-26,182,-26],b,1.7)
        marque({d:'M-193 33Q24 27 195 30',len:404,pen:y},e(2.4,3.12),65)
        // Les trois groupes touchent la ligne d'écriture sur les accents
        // du mixage à 79,130 / 79,277 / 79,424 secondes.
        function frappe(txt,x,d,width){
          const k=e(d-.31,d-.059)-e(3.845,4.035)
          const bounce=e(d-.08,d)-e(d,d+.16)
          if(k<=0)return
          G(x,66-25*(1-k)+bounce*4,-.052*(1-k),1,()=>{
            c.font='700 106px Plex'
            const f=width/c.measureText(txt).width
            c.scale(f,1)
            T(txt,0,0,106,n,'Plex',700)
          },k)
        }
        frappe('100',-122,2.872,141)
        frappe('000',34,3.019,141)
        frappe('€',157,3.166,60)
        G(0,0,0,1,()=>{
          R(-138,114,276,51,w,8,n,3)
          T('§ 60 HeilBerG',0,151,31,n,'Kalam',700)
        },e(2.04,2.37))
        tic(212,-107,.96*(e(3.05,3.18)-e(3.44,3.79)),1.44)
      },reveal)
    })
  }
  function cadre(){
    // Suspension souple et double moulure. Les diagonales restent visibles
    // en plan large, même sur la tranche du cadre.
    const nx=294*sin(u)
    L([-152,-224,0,-294,154,-224],n,2.8)
    C(0,-294,6,y,n,2.4)
    G(-2+nx*.23,12+6*risque,0,1,()=>{
      R(-215,-226,432,482,g,4)
    },1-proche)
    const mortaise='M-214 -228L215 -229L217 246L-215 247Z'
    trait(mortaise,w,3.6)
    hachures(mortaise,-220,-230,440,478,6,h,.89)
    R(-201,-214,403,448,p,3,n,2.6)
    R(-195,-208,391,436,w,1,n,1.4)
    for(const i of [-1,1])for(const j of [-1,1]){
      const x=i<0?-214:215,yy=j<0?-228:246
      L([x,yy,x-15*i,yy-14*j],n,1.7)
    }
    R(-171,-187,342,391,p,2,n,2.1)
    R(-164,-180,328,377,w,1,b,1.3)
    for(const i of [-1,1])for(const j of [-1,1])G(i*158,j*180+8,0,[i,j],()=>{
      trait('M-36 0H-2L0 -36M-14 -7Q-12 -17 -31 -15Q-21 -10 -14 -7M-10 -16Q-18 -26 -12 -32Z',null,1.2)
      C(-7,-7,2.6,y,n,1.2)
    })
    G(0,-127,0,.98,caduc)
    marque({d:'M-133 -55L127 -58',len:271,pen:y},e(.34,.95),32)
    T('Approbation',0,-39,45,n,'Kalam',700)
    T('als Arzt',0,-9,21,n,'Kalam',700)
    L([-132,-18,-56,-17],h,1.6);L([56,-17,132,-18],h,1.6)
    seq(4,i=>L([-132,13+i*11,136-32*rand(i),12+i*11],i?b:h,i?2.6:3.4))
    L([-9,146,132,146],n,1.28)
    marque({d:'M-1 135 C31 127 48 78 21 107 S35 132 49 121 Q37 138 61 125 Q58 138 82 122 Q74 140 119 110 M6 139 L108 129',len:370},e(.81,1.56),2.3)
    G(0,-206,0,1,()=>{
      R(-59,-24,119,51,y,5,n,2.9)
      T('NRW',0,12,35,n,'Kalam',700)
    })
    // Le papier reprend le fond pendant le très gros plan. Le ruban se
    // raccourcit en s'éloignant du plan focal, au-dessus des sous-titres.
    G(0,0,0,1,papierEnGrosPlan,e(.43,.88,proche))
    function papierEnGrosPlan(){
      c.save()
      const ratio=c.canvas.width/540
      c.setTransform(ratio,0,0,ratio,0,0)
      papier()
      c.restore()
    }
    for(const side of [-1,1])G(sx,sy,0,[side,1-.23*proche],()=>{
      trait('M7 17L17 14L33 69L18 60L9 73L-1 31Z',y,1.8)
      L([15,40,19,55],n,1)
    })
    cachet()
  }
  function alerte(){
    if(t<4.46)return
    const u=e(4.5,5.38)
    const tri='M0 -87Q5 -88 11 -77L91 61Q97 73 83 73H-85Q-96 73 -90 62L-11 -78Q-5 -87 0 -87Z'
    G(389-46*u,526+11*(1-u),.07-.15*choc+.13*oscillation(5.38,11,3.5),.99+.07*choc,()=>{
      G(4,6,0,1,()=>P(tri,n),e(5.12,5.42))
      G(0,0,0,1,()=>P(tri,y),e(4.85,5.37))
      marque({d:tri,len:573},u,4.5)
      G(0,0,0,1,()=>P('M0 -63L71 58H-71Z',null,n,1.65),e(5.2,5.44))
      G(0,0,-.15*(1-u),pop(5.2,5.39),()=>trait('M-9 -32Q0 -35 10 -32L5 19H-5Z',n,1.7),e(5.2,5.41))
      C(0,37,8*pop(5.39,5.545),n)
      tic(59,-55,1.5*(e(5.29,5.46)-e(5.76,6.24)),1.45)
    })
  }
  c.save()
  c.lineCap=c.lineJoin='round'
  papier()
  G(-11+21*arrive-31*risque,0,0,1,()=>{
    sol(239,758)
    R(-84,606,707,150,w,3,b,1.4)
    R(-92,602,718,11,p,1,h,1.6)
    seq(5,i=>R(-92+161*i,622,150,117,w,3,b,1.55))
    for(const side of [-1,1])G(262+side*290,0,0,[side,1],()=>{
      R(-47,198,168,315,w,2,b,1.8)
      R(-36,210,149,287,p,2,b,1.3)
      R(-29,215,8,281,w,1,b,1.35)
      R(-36,372,160,9,w,1,b,1.35)
      R(-58,503,192,15,w,1,h,1.5)
    })
  },.78)
  G(cx,cy,u,v,()=>{
    c.translate(-sx,-sy)
    cadre()
  })
  alerte()
  c.restore()
}
