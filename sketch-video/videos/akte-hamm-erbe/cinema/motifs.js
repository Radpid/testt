const beurre='#F8CE4E', porcelaine='#fffdf6', chine='#101012'
const tau=2*Math.PI
function lueur(A,x,y,r,u){
  const {G,R,S}=A
  G(x,y,0,1,()=>R(-r,-r,2*r,2*r,S(0,0,r,'#fffff8ee','#ffedb857','#ffde780f','#ffecad00')),u)
}
function pluie(A,t,count){
  const {seq,rand,L}=A
  seq(count,i=>{
    const f=rand(i+561),s=10+f*62
    const y=((rand(i+34)*1150+t*(1050+1390*f))%1150+1150)%1150-90
    const x=(750+rand(i+7)*750-.23*y)%750-40
    L([x,y,x-9*f,y+s],f>.8?'#fffbd76e':'#f9f8f54c',.48+.85*f*f)
  })
}
// Individually projected awns, glumes and stems on the edge of the field.
function epi(A,x,y,angle,k,near){
  const {G,P,L,Q,seq}=A
  const shade=near?'#52340a':'#ae771b'
  G(x,y,angle,k,()=>{
    P('M-3 470 Q-11 236 -2 0 L2 -2 Q-6 236 4 470Z',Q(-4,0,6,0,shade,beurre,'#fff3b7',shade))
    P('M-6 228 Q-14 145 -77 106 Q-24 115 -6 228Z',Q(-65,125,-6,218,'#fff1c9',beurre,shade))
    for(const dir of [-1,1])G(0,0,0,[dir,1],()=>{
      seq(10,i=>G(2,69-11.4*i+(dir-1)*2,.024*i,.93-.016*i,()=>{
        P('M0 9 Q-3 -7 17 -24 Q24 0 0 9Z',Q(1,8,16,-24,shade,'#dca734','#ffdf77','#ffefad'),shade,.85)
        L([11,-7,19,-28,23,-54],shade,.86)
        L([1,4,10,-10,15,-19],'#fff4c2',1.45)
      }))
    })
  })
}
function moisson(A,t,u){
  const {seq,rand,G,P,wave}=A
  seq(10,i=>{
    const d=i%2?-1:1, k=.63+rand(i)*1.24
    const x=270+d*(185+rand(700+i)*108+47*u*k)
    epi(A,x,678+138*rand(i+1)+30*u*k,d*.26+Math.sin(2*t+i)*.093,k,false)
  })
  seq(4,i=>{
    const s=.54+rand(288+i)*.82, x=(850+rand(321+i)*800-t*63*s)%800-45
    const y=120+rand(267+i)*110+Math.sin(i+t*2)*4
    G(x,y,.16,[s,s*(.42+.59*wave(.84,i))],()=>{
      P('M-15 -6 Q-9 -10 0 -2 Q7 -11 17 -5 Q6 -7 0 3 Q-7 -6 -15 -6Z','#1d1c1c')
    })
  })
}
function vapeur(c,A,t,x,y){
  const {G,seq,Q}=A
  G(x,y,0,1,()=>{
    for(let i=0;i<5;i++){
      c.beginPath()
      for(let j=0;j<39;j++){
        const w=j/38, z=w*5-t*2+.24*i
        c.lineTo(Math.sin(z)*21*w+Math.sin(z*1.73)*9+3*i-8,-148*w)
      }
      c.lineWidth=1+i*3
      c.strokeStyle=Q(0,0,0,-141,'#fffef76e','#fff8dd2d','#fffcf000');c.stroke()
    }
  })
}
function brume(A,t,amount=1){
  const {G,R,C,S,seq,rand}=A
  G(0,0,0,1,()=>seq(56,i=>{
    const k=rand(509+i),s=1+k*1.57,ph=rand(i)*9
    const x=(rand(i+2)*810+22*Math.sin(t*.48+ph)+t*s*3)%660-60
    const y=((rand(i+18)*972-t*(7+s*4))%972+972)%972
    const r=k**4*1.72+.38
    C(x,y,r,'rgba(255,244,198,'+(.34+.27*Math.sin(ph+2.25*t))+')')
  }),amount)
}
// A few blown, folded sheets of the estate file. Their cast shadows
// travel independently of the sheets.
function creance(A,t,index){
  const {G,seq,L,R,Q,T,rand,e}=A
  const s=e(0,1.52,t)
  if(s<=0||s>=1)return
  G(724-1050*s+index*33,860-525*s+index*44,.45-s*.93+.17*index,[.65+s,.72+s*.32],()=>{
    R(-147,-165,340,380,'#0b070736')
    R(-177,-208,340,396,Q(-131,-72,160,50,'#c7c5bc','#fffef6','#eee9db','#fffbf3','#bcb7ab'))
    T(['Rechnung','Mahnung','Forderung'][index],-139,-137,24,chine,'serif',700,'left')
    L([-138,-108,134,-108],chine,1.4)
    seq(14,i=>L([-138,-73+13*i,100-176*rand(589+i),-73+13*i],'#31303192',1.4))
    R(-135,132,110,9,beurre)
  })
}
function ancre(c,A,label,at,end,location=133){
  const {G,R,T,L,Q,e}=A
  let a=e(at-.15,at+.24),b=1-e(end-.24,end),p=a*b
  if(p<.002)return
  G(38-61*(1-p),location,-.024,1,()=>{
    c.font='700 18px Plex'
    const w=c.measureText(label).width+33
    R(-3,-22,w,35,'#0e0e10ef',1.2)
    R(-3,-22,4,35,beurre)
    T(label,13,2,18,porcelaine,'Plex',700,'left')
    L([0,13,(w-5)*a,13],beurre,1.2)
  },p)
}
function valeur(c,A,t,again){
  const {R,G,T,L,Q,e,pop}=A
  let p=e(0,.32,t)*(1-e(again?.8:2.61,again?1.27:3.05,t))
  if(p<=0)return
  const k=again?0:e(1.48,1.85,t)
  G(258,536+26*(1-p),-.04+.028*k,.88+.12*pop(0,.4,t),()=>{
    R(-200,-50,406,98,'#11101850',2)
    R(-201,-56,402,90,chine,2)
    R(-201,-56,8,90,beurre,1)
    G(0,0,0,1,()=>{
      T('≈ 250 000 €',0,13-25*k,59,beurre,'Plex')
    },1-k)
    G(0,0,0,1,()=>{
      T('2,3 ha',0,13+25*(1-k),59,beurre,'Plex')
    },k)
    L([-170,33,-170+362*e(.05,.52,t),33],beurre,3)
  },p)
}
function sousTitre(c,A,t){
  const row=lignes.find(q=>q.start<=t&&t<q.end)
  if(!row)return
  const {R,G,e,Q,L}=A
  const k=e(row.start,row.start+.125,t)
  const emph=[2.526,4.194,7.558,18.281,22.187,29.097,35.645,40.73,46.507,54.203,60.019,62.48,71.461,78.93,81.641,82.621,86.875,87.723].includes(row.start)
  G(254,702+8*(1-k),0,.973+k*.027,()=>{
    c.direction='rtl';c.textAlign='center';c.textBaseline='alphabetic'
    c.font='700 46px Lalezar'
    const sz=Math.min(46,46*429/c.measureText(row.text).width)
    c.font='700 '+sz+'px Lalezar'
    const metrics=c.measureText(row.text)
    const b=(metrics.actualBoundingBoxAscent-metrics.actualBoundingBoxDescent)*.5
    const d=metrics.width*.5
    c.shadowColor='#080609e6';c.shadowBlur=11;c.shadowOffsetY=3
    c.lineWidth=4;c.strokeStyle='#171416dd';c.strokeText(row.text,0,b)
    c.fillStyle=emph?beurre:porcelaine
    c.fillText(row.text,0,b);c.shadowColor='transparent'
    if(emph){
      const f=e(row.start+.02,row.start+.29,t),end=d-(1.85*d)*f
      c.beginPath();c.moveTo(d,32);c.quadraticCurveTo(d*(1-f),29,end,33)
      c.strokeStyle=beurre;c.lineWidth=2.9;c.stroke()
    }
  },.78+.22*k)
}
function affiche(c,A){
  const {G,T,R,Q,L}=A
  R(0,413,540,547,Q(0,449,0,907,'#10101400','#111014e7','#0e0e11'))
  G(270,592,-.05,1,()=>{
    R(-114,-31,228,41,beurre,2)
    T('A K T E     /     1 0',0,-2,22,chine,'Plex')
    c.direction='rtl';c.shadowColor='#0009';c.shadowBlur=12
    T('الأرض للطبيب؟',0,97,76,porcelaine,'Lalezar')
    L([-153,117,166,115],beurre,4)
  })
}
