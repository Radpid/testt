// Plan 76,258–82,621 s. Le cachet de la feuille devient le cadran du plafond légal.
// La feuille reste intacte, aucune sanction personnelle n'est figurée.
function licence(c,t,A){
  const {C,P,L,T,E,G,R,Q,S,e,m,clamp,rand,seq,pop,wave}=A
  const ink='#1c1a1c',black='#0c0c0d',white='#ffffff',pearl='#eeeeee',silver='#a7a7a7',gold='#F8CE4E'
  const {PI,cos,sin}=Math
  const open=e(.02,.94),rush=e(1.42,2.24),pull=e(3.79,4.52)
  const close=rush-pull,alarm=e(4.41,5.64),strike=e(5.26,5.382)-e(5.382,5.67)
  const k=.95+open*.068+.072*e(.64,1.66)+.14*alarm+.025*strike
  const z=m(k,6.18+.26*e(1.9,3.89),close)
  const cx=m(244+10*wave(.21),241,close),cy=m(395+16*(1-open)+36*alarm,418,close)
  const sx=-68,sy=109
  const turn=-.062+.088*e(.05,1.64)-.11*pull+.048*alarm
  function inside(x,y,w,h,fn){
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();fn();c.restore()
  }
  // Motif médical dessiné à la plume. Une seule couleuvre.
  function staff(){
    G(0,-134,0,1,()=>{
      for(let d of [-1,1])G(0,0,0,[d,1],()=>{
        P('M7 32 Q47 23 43 -23',null,ink,1.3)
        seq(7,i=>G(13+32*sin(i*.27),29-3*i-i*i*.87,-.79+i*.21,.92,()=>{
          P('M0 0 Q-10 -3 -7 -12 Q2 -9 0 0 M2 0 Q6 6 14 0 Q10 -4 2 0Z',ink)
        }))
      })
      L([0,31,0,-31],ink,4)
      C(0,-32,4,ink)
      const serpent='M10 -21 C-13 -32 -28 -7 -2 -5 C24 -3 13 12 -1 13 Q-15 15 -2 23'
      P(serpent,null,white,6);P(serpent,null,ink,3.4)
      E(10,-21,6,3,ink,.14);C(12,-22,.85,white)
      L([0,-19,0,-11,0,-9],ink,3)
    })
  }
  // Rinceaux d'une rosette gravée. Trois groupes de chiffres arrivent
  // au rythme des trois coups du mixage (79,130 / 79,277 / 79,424).
  function seal(){
    const reveal=e(1.77,2.22)-e(3.86,4.12)
    G(sx,sy,0,.151,()=>{
      C(9,12,270,'#0000004b')
      G(0,0,.81*close+.15*t,1,()=>{
        seq(80,i=>G(0,0,i*PI/40,1,()=>P('M-16 -248 L0 -274 L16 -248Z',i%2?ink:'#353537')))
        C(0,0,254,ink,silver,4)
        C(0,0,245,null,pearl,1.7)
        seq(120,i=>G(0,0,i*PI/60,1,()=>L([0,-225,2,-240],i%10===0?gold:silver,i%5?1.5:4)))
        C(0,0,219,null,silver,2)
      })
      G(0,0,-.5*close-.1*t,1,()=>{
        seq(56,i=>G(0,0,i*PI/28,1,()=>{
          E(0,-173,47,37,null,.47,i%4?'#878787':'#d7d7d7',1)
        }))
        C(0,0,162,black,white,1.9)
        C(0,0,155,null,silver,1.3)
      })
      G(0,0,0,1,()=>{
        P('M-28 -99 H28 V-29 H98 V29 H28 V99 H-28 V29 H-98 V-29 H-28Z',gold)
      },1-e(1.63,1.92)+e(4.09,4.27))
      if(reveal>0)G(0,0,-turn,1,()=>{
        R(-224,-108,448,207,black,22,silver,1.5)
        R(-215,-99,430,190,null,17,'#5e5e5e',1)
        L([-114,-33,114,-33],'#787878',1)
        T('Geldbuße bis zu',0,-52,32,white,'Georgia',700)
        // Les chiffres en relief sont à taille constante malgré le travelling.
        const group=(txt,x,d,width)=>{
          const u=e(d-.31,d-.059)-e(3.845,4.035)
          const bounce=e(d-.08,d)-e(d,d+.16)
          G(x,66-23*(1-u)+bounce*3,0,[.66,.93],()=>{
            c.font='900 123px Arial'
            const f=width/.66/c.measureText(txt).width
            c.scale(f,1)
            T(txt,2,6,123,'#787878','Arial',900)
            T(txt,0,0,123,gold,'Arial',900)
          },u)
        }
        group('100',-123,2.872,141)
        group('000',35,3.019,138)
        group('€',159,3.166,65)
        T('§ 60 HeilBerG',0,134,21,pearl,'Georgia',700)
        T('NRW',0,-119,26,gold,'Georgia',700)
        G(0,0,0,1,()=>{
          c.beginPath();c.arc(0,0,248,0,2*PI);c.clip()
          const x=-402+e(3.04,3.83)*816
          R(x-190,-265,380,530,Q(x-190,-212,x+95,199,'#ffffff00','#ffffff02','#ffffff23','#ffffff02','#ffffff00'))
        })
      },reveal)
    })
  }
  function frame(){
    R(-196,-244,436,545,'#0505066e',3)
    G(0,0,0,1,()=>{
      R(-216,-270,432,540,ink,3,black,5)
      P('M-214 -268 H214 L188 -241 H-188 L-188 241 L-214 268Z',Q(-210,-265,205,256,'#d7d7d7','#5c5c5c','#242424'))
      seq(6,i=>{
        let x=212-5*i,yy=267-5*i
        R(-x,-yy,x*2,yy*2,null,2,i%2?ink:'#888888',i%2?3:1.3)
      })
      for(let s of [-1,1])for(let q of [-1,1])G(0,0,0,[s,q],()=>{
        L([212,265,186,239],ink,2)
        P('M199 226 Q199 250 177 250 M193 229 Q201 254 166 245 Q185 234 183 246 M184 249 Q197 248 194 216',null,pearl,1.15)
        C(195,246,3.4,silver)
      })
      R(-185,-237,370,474,Q(-126,-190,162,174,'#cccccc',white,'#999999'))
      R(-166,-212,332,424,white,1,ink,1.4)
      R(-156,-201,312,402,null,1,silver,1.4)
      R(-153,-198,306,396,null,1,ink,.7)
      for(let s of [-1,1])for(let q of [-1,1])G(147*s,191*q,0,[s,q],()=>{
        P('M0 -46 Q2 -32 -7 -35 Q-20 -37 -11 -42 Q-7 -42 -10 -40 M-30 -2 Q-15 -11 0 0 Q-8 -16 -2 -33 M-3 -3 Q-19 -9 -20 -21 Q-7 -19 -3 -3',null,ink,1)
      })
      staff()
      T('Approbation',0,-51,44,ink,'Georgia',700)
      T('als Arzt',0,-24,18,ink,'Georgia',400)
      for(let s of [-1,1])L([s*44,-29,s*113,-29],ink,1)
      // Marques abstraites uniquement, aucun nom ni paraphe lisible.
      seq(5,i=>R(-118+rand(i)*19,-5+i*11,164+rand(i+9)*57,2.8,i===0?ink:silver,1))
      seq(4,i=>R(4,77+i*10,74+rand(i+11)*40,2,silver,1))
      L([4,151,117,151],ink,.85)
      P('M1 142 C44 133 36 102 20 123 S48 150 56 131 Q39 154 66 137 Q65 146 84 134 Q73 148 111 126 M14 146 L113 134',null,ink,1.35)
      // Papier vergé sous le relief du sceau.
      inside(-151,-194,302,384,()=>{
        seq(98,i=>L([-154,67+i*1.38,154,65+i*1.38],'#28282816',.12))
        seq(16,i=>L([-160+13*i,57,-168+13*i,216],'#3636360d',.5))
      })
      seal()
      // Reflet d'une fenêtre qui passe dans le verre.
      inside(-185,-237,370,474,()=>{
        G(-296+639*e(0,1.58)-704*e(4.11,5.47),0,.41,1,()=>{
          R(-83,-420,68,840,'#ffffff41')
          R(-2,-420,11,840,'#ffffff45')
        })
      })
      G(0,-215,0,1,()=>{
        R(-50,-22,100,44,ink,4,white,2)
        T('NRW',0,11,31,gold,'Georgia',700)
      })
    })
  }
  // Premier plan du cabinet. Les objets passent plus vite que le mur.
  function office(){
    G(-11+42*open-69*alarm,333+32*alarm,-.028,1.12,()=>{
      R(-615,-22,1210,354,Q(0,-22,0,338,'#949494','#1f1f1f',black),0,ink,3)
      seq(16,i=>L([-490,-19+i*12,603,3+i*11],'#00000054',1.3))
      G(-209,-3,.018,1,()=>{
        seq(4,i=>{
          let x=-93+42*i,y=-229+rand(i)*34
          G(x,0,i===3?.135:0,1,()=>{
            R(-21,y,42,-y,ink,4,black,2)
            R(-16,y+17,32,56,pearl,1)
            R(-13,y+25,26,4,black)
            C(0,-27,9,black,silver,2)
            seq(4,j=>L([-10,y+38+j*7,8,y+38+j*7],silver,1.4))
          })
        })
      })
      G(200,-9,-.08,1.01,()=>{
        P('M-34 -126 Q-37 -156 -22 -157 L-22 -189 H19 L20 -158 Q40 -154 37 -121 L46 -4 Q12 11 -43 -3Z',Q(-39,0,37,0,black,'#888888',black),ink,3)
        R(-29,-200,57,38,black,5)
        seq(10,i=>L([-25+i*5,-192,-25+i*5,-169],silver,1))
        R(-36,-122,72,72,pearl,2,ink,2)
        R(-4,-110,9,29,ink);R(-14,-100,29,9,ink)
        L([-26,-65,24,-65],ink,2)
      })
      // Stéthoscope et reflets du métal.
      const tube='M-48 24 C-58 83 -156 19 -168 77 C-207 169 89 139 124 72'
      P(tube,null,black,18);P(tube,null,'#595959',6)
      P('M-50 24 C-50 -24 -189 73 -156 29 Q-134 9 -118 17 M-50 24 Q-52 -20 36 9 Q58 22 15 34',null,black,9)
      P('M-50 24 C-50 -24 -189 73 -156 29 Q-134 9 -118 17 M-50 24 Q-52 -20 36 9 Q58 22 15 34',null,silver,4)
      E(-115,17,14,7,black);E(11,35,13,7,black,-.17)
      E(132,75,53,35,black,-.37,silver,3)
      E(132,65,46,29,pearl,-.37,ink,4)
      E(132,65,40,25,null,-.37,ink,1)
    })
  }
  R(0,0,540,960,black)
  G(cx,cy,turn,z,()=>{
    c.translate(-sx*close,-sy*close)
    R(-820,-882,1650,1748,S(-88,-196,666,'#dedede','#676767','#242424'))
    if(close<.97){
      seq(156,i=>{
        const x=rand(i)*1030-512,yy=rand(i+19)*1305-741
        L([x,yy,x-2,yy+93+rand(i+43)*27],'#1a1a1a28',.8+rand(i))
      })
      R(-640,79,1280,235,'#10101077')
      L([-640,79,640,79],ink,4)
    }
    frame()
    if(close<.68)office()
  })
  // Les stores projettent seulement une ombre, jamais de barreaux matériels.
  G(0,0,0,1,()=>{
    const beamX=68+162*open-18*pull,beamY=175+221*open-16*alarm
    R(0,0,540,960,S(beamX,beamY,584-132*alarm,'#05050500','#05050500','#05050550','#0505059b','#050505e1'))
    G(204+119*e(.06,1.65)-126*alarm,329,-.42+.2*alarm,1,()=>{
      seq(11,i=>{
        const x=-532+i*105,w=13+27*alarm
        R(x,-760,w,1620,Q(x,0,x+w,0,'#00000000','#0a0a0ad4','#0a0a0ad4','#0a0a0ad4','#00000000'))
      })
    },.16+.38*alarm)
  },1-.96*close)
  G(0,0,0,1,()=>{
    R(0,0,540,960,S(241,418,460,'#00000000','#00000000','#00000000','#000000cc','#070707fc'))
  },close)
  // Pointe du triangle puis point d'exclamation au rappel de la licence.
  if(t>4.48)G(234,517,.027*wave(.57),.98+.05*strike,()=>{
    const r=e(4.5,5.38)
    const tri='M0 -91 Q5 -91 11 -79 L93 64 Q97 74 84 74 H-85 Q-97 74 -92 64 L-11 -79 Q-5 -91 0 -91Z'
    G(0,0,0,1,()=>P(tri,ink),e(4.97,5.42)*.94)
    c.save()
    c.setLineDash([585*r,600])
    P(tri,null,black,17);P(tri,null,gold,9)
    c.restore()
    G(0,0,0,pop(5.2,5.39),()=>P('M-10 -42 L10 -42 L6 24 H-6Z',gold),e(5.2,5.41))
    C(0,44,9*pop(5.391,5.545),gold)
  })
  // Particules dans le faisceau lumineux.
  seq(72,i=>{
    const a=rand(i+726)
    const x=(rand(i+11)*593+21*t*a+13*wave(.34,i)-23)%589
    const yy=rand(i+471)*982-24*t*a
    G(x,yy,0,.49+a,()=>C(0,0,.64+a,white),(.11+.18*wave(.44,i))*(1-.79*close))
  })
}
