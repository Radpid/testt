// Le dossier. Plan continu en projection parallèle, la table est à z = −43.
function optionC(c,t,A){
 const {R,P,L,C,E,T,S,Q,G,e,seq,rand}=A
 const k='#191917',w='#fffef7',linen='#e2ded1',y='#f8ce4e',pi=Math.PI
 const up=e(.74,3.54),open=e(3.21,4.77),push=e(4.79,7.99)
 const impact=e(.53,.61)-e(.61,.96)
 const zoom=1.69-.795*up+.445*e(4.51,5.87)+1.2*e(5.96,8)-.052*impact
 const yaw=-.173+.441*up-.38*open+.16*push
 const angle=.76-.25*up-.38*open+.12*push
 const ax=.42-.59*up+.41*open, dz=-Math.tan(angle),dx=Math.sin(ax)*Math.tan(angle)
 const plane=(z,fn)=>G(z*dx,z*dz,0,1,fn)
 const shade=(x,z,width,height,opacity=.19,spread=18)=>{
   seq(10,i=>R(x-i*spread*.1,z-i*spread*.08,width+i*spread*.21,height+i*spread*.22,'rgba(24,21,14,'+opacity*(10-i)/55+')',i*1.6+2))
 }
 const nickel=(x,z,r)=>Q(x-r,z,x+r,z,'#464640','#fbfcf4','#aba99f','#535250','#fefef9','#605e58')
 const fibre=(ctx,W,H,n)=>{
   ctx.beginPath()
   for(let i=0;i<n;i++){
     const x=(rand(i*4)-.5)*W,b=(rand(i*4+1)-.5)*H
     ctx.moveTo(x,b);ctx.lineTo(x+rand(i*4+2)*2.5-.5,b+rand(i*4+3)*1.5-.75)
   }
   ctx.lineWidth=.32;ctx.strokeStyle='#403a2a3e';ctx.stroke()
 }
 // Une empreinte sur le papier. Les défauts du tampon suivent la feuille.
 function judgement(pressed,back){
   const code=back?'verso':pressed?'frappe':'papier'
   if(optionC[code])return optionC[code]
   const cv=document.createElement('canvas');cv.width=1320;cv.height=1920
   const ctx=cv.getContext('2d')
   ctx.scale(3,3);ctx.translate(220,320)
   const {R,P,L,C,T,G,Q,E}=toolkit(ctx,0)
   R(-220,-320,440,640,Q(-220,-70,220,10,'#b8b2a1','#f5f2e6',w,w,'#faf9ef'))
   fibre(ctx,440,640,10640)
   const rule=(a,b,h)=>L([-166,a,179,b],k,h)
   G(0,0,0,1,()=>{
     // Marge de classement et double filet.
     L([-177,-299,-177,294],'#928a71',.57)
     rule(-285,-285,1.3);rule(-282,-282,.45)
     T('Z I V I L S A C H E',-163,-263,8,k,'Arial',700,'left')
     T('26 U 56/18',177,-263,11,k,'monospace',700,'right')
     rule(-254,-254,.45)
     T('OLG Hamm',2,-185,44,k,'Georgia, serif',700)
     T('U R T E I L',2,-154,15,k,'Georgia, serif',700)
     T('26 U 56/18',-134,-111,15,k,'monospace',700,'left')
     T('13.11.2018',136,-111,15,k,'monospace',700,'right')
     rule(-97,-97,.9)
     T('Schmerzensgeld',1,-62,21,k,'Georgia, serif',600)
     if(pressed)G(0,9,-.059,1,()=>{
       P('M-123 -22L118 -31L125 23L-117 32L-127 26Z',y)
       R(-138,-46,276,95,null,3,k,3.4)
       R(-132,-40,264,83,null,2,k,1)
       T('10.000 €',0,22,57,k,'Georgia, serif',900)
       seq(850,j=>R(-140+rand(j+321)*278,-48+rand(j+622)*97,rand(451+j)*1.9,.4+rand(j)*.87,'#fffef696'))
       seq(90,j=>C(-142+rand(j+625)*284,j%2?-49-3*rand(j):53+2*rand(j),.25+.51*rand(j),k))
     })
     rule(88,88,.8)
     // Blocs typographiques anonymisés.
     seq(15,j=>{
       let x=-159,z=113+10.1*j
       let end=j===14?-2:j===9?19:j%4===3?112:172
       while(x<end-34){
         let n=rand(j*193+Math.floor(x))*28+6
         R(x,z,n,3.2+rand(j+81),j===3||j===8?'#3a3934':'#88867a',.3)
         x+=n+4
       }
     })
     rule(282,282,.45)
     T('26 U 56/18',-163,300,9,k,'monospace',600,'left')
     seq(52,i=>R(64+2.17*i,289,.42+rand(i),11,k))
     G(127,221,-.29,1,()=>{
       C(0,0,43,'#fffef7c9','#444335',1.8);C(0,0,39,null,k,.8)
       seq(55,i=>G(0,0,i*pi*2/55,1,()=>L([0,-34,0,-36],k,1.2)))
       T('§',0,14,39,k,'Georgia, serif',700)
     })
   },back?.064:1)
   if(back){
     R(-220,-320,440,640,Q(-210,0,220,0,'#ccc6b64d','#fefcf780','#74674e22'))
     seq(5,i=>L([-130,70+23*i,136,70+23*i],'#827c6361',1))
   }
   optionC[code]=cv
   return cv
 }
 // Le tampon descend le long de la normale au bureau. Les reflets restent du côté de la fenêtre.
 function stamp(){
   const arrival=e(.02,.61),leave=e(.68,1.56)
   if(leave===1)return
   const h=270*(1-arrival)+390*leave+13*(e(.61,.675)-e(.675,.77))
   G((1-arrival)*230+217*leave,9-(1-arrival)*110-158*leave,-.059+.17*(1-arrival)-.36*leave,1,()=>{
     G(-h*.17,11+h*.47,0,1+.001*h,()=>shade(-144,-52,293,110,.48,10+h*.48),1-.91*Math.min(h/265,1))
     plane(h,()=>{
       seq(18,i=>plane(i*1.72,()=>{
         R(-150,-56,300,112,i<4?k:i===5?'#b4aa8d':i<15?'#32322f':i<17?'#5c5b54':'#272722',7)
       }))
       plane(31,()=>{
         R(-145,-51,290,102,Q(0,-51,0,51,'#585952','#2e2f2c','#30302b','#1f201f'),6,'#a5a395',.9)
         R(-135,-42,270,84,null,5,'#ada998',.8)
         seq(2,j=>G(j?118:-118,0,0,1,()=>{
           C(0,0,7,nickel(0,0,7),k,1);L([-3,4,3,-4],k,1.4)
         }))
       })
       // Profil tourné du manche en bois noirci, bague en laiton.
       seq(127,i=>{
         const r=i<8?55-i*.7:i<37?46-(i-8)*.72:i<62?25:25+25*Math.sin((i-62)*pi/85)
         const top=i>113?Math.sqrt(Math.max(0,1-((i-113)/14)**2)):1
         const a=r*top
         plane(32+i*1.02,()=>{
           C(0,0,a,i<5||i>38&&i<47?Q(-a,0,a,0,'#8e712b',w,y,'#b88d27','#524424'):Q(-a,0,a,0,'#363734','#141514','#55554e','#252622','#10110f','#151614','#484944'))
         })
       })
       plane(163,()=>C(0,0,18,y,k,2))
     })
   })
 }
 function clip(x,z,a){
   G(x,z,a,1,()=>{
     const d='M-10 42V-19C-10 -38 15 -38 15 -19V35C15 53 -4 53 -4 35V-14Q-4 -26 8 -19V28'
     G(2,3,0,1,()=>P(d,null,'#15141136',4))
     P(d,null,k,3.2);P(d,null,nickel(0,0,17),2.3);P(d,null,'#fffff8ac',.7)
   })
 }
 R(0,0,540,960,linen)
 G(267-39*up+38*open+6*push,431+7*impact-27*up+12*push,yaw,[zoom,zoom*Math.cos(angle)],()=>{
   plane(-43,()=>{
     R(-1500,-1200,3000,2400,Q(-600,-600,300,900,'#c7c3b9','#ebe9df','#cfcabe'))
     seq(72,i=>L([-945,-700+i*21,962,-600+i*21],'#706b5911',.84))
     fibre(c,1300,1450,4500)
     // Chemise voisine, sous-main et œillets.
     G(322,-477,.22,1,()=>{
       shade(-174,-174,409,354,.42,32)
       seq(15,i=>R(-194+i*.8,-188-i,419,352,i%3?linen:'#867f70',5))
       R(-182,-204,420,352,w,5)
       seq(14,i=>L([-151,-168+i*18,179,-168+i*18],'#aca89c',.7))
       seq(3,i=>L([-90+i*74,-164,-90+i*74,112],'#a4a08f',.75))
       clip(-107,131,.08)
     })
     G(-87,516,-.21,1,()=>{
       shade(-320,-83,614,269,.35,22)
       R(-326,-92,610,266,w,4,'#615f54',1)
       seq(8,i=>L([-307,-56+i*21,249,-56+i*21],i%3?'#aea799':'#797469',.72))
       R(96,-91,162,28,k,1)
       clip(57,-70,-.16)
     })
     shade(-660,-313,952,724,.51,49)
     shade(-660,-317,946,722,.56,22)
     R(-760,-366,1026,743,'#777264',11,k,2)
     R(-760,-370,1026,737,'#d7cdb5',10,k,.75)
     seq(32,i=>L([-292+i*1.52,-358,-292+i*1.52,352],i%3?'#a29a84':'#766f5f',.6))
     R(-765,-359,460,712,'#e3ddca',4,k,.7)
     R(-730,-214,390,527,w,1,'#a6a396',1)
     R(-395,-176,52,174,y,2)
     clip(-373,-177,.03)
   })
   // Feuillets décalés et onglets d’archives.
   seq(38,i=>plane(i-42,()=>{
     const n=rand(i)
     R(-231+n*3,-343+4*n,468+n*3,684,i%3===0?'#aaa490':i%3===1?'#ebe8da':'#d7d4c6',3)
     if(i===12||i===23||i===35)G(232,180-(i-12)*17,0,1,()=>{
       R(-14,-49,48,103,i===35?y:w,8,k,1)
       seq(12,j=>L([7,-35+j*6,24,-35+j*6],k,1.25))
     })
   }))
   plane(-3,()=>{
     R(-231,-342,469,682,w,3,k,.55)
     R(-211,-324,427,647,null,2,'#b3af9f',.77)
     seq(7,i=>L([-181,246+8*i,190,246+8*i],'#b4af9e',.7))
     T('RÖNTGEN',3,-286,18,k,'monospace',700)
     L([-183,-266,186,-266],k,1)
     if(open>0)G(4,0,-.045,1.12,()=>{
       shade(-154,-214,318,442,.42,14)
       radio25(c,t,A,e(6.52,7.48),false)
       R(-152,-210,303,414,Q(-258+284*push,-86,32+284*push,109,'#ffffff00','#ffffff10','#ffffff24','#ffffff00'))
       P('M60 -241 L138 -238 L136 -191 L56 -194 Z','#f6e8ac8c')
       P('M61 -234 L137 -231 M59 -201 L136 -197',null,'#f3edc19b',.5)
     })
   })
   // Stylo-plume à facettes. Le dossier passe au-dessus du stylo au changement de page.
   plane(-36,()=>G(331,54,.126,1,()=>{
     G(-12,19,0,1,()=>shade(-15,-201,32,410,.42,10))
     R(-15,-189,30,341,Q(-15,0,15,0,k,'#666963',k,'#131512','#474742'),11,k,.8)
     R(-17,-212,34,147,Q(-17,0,17,0,'#151714','#77796e','#30312b','#141514','#262722'),11,k,1)
     R(-16,-82,32,11,nickel(0,0,18))
     R(-17,-73,34,4,y)
     R(-11,-197,7,94,nickel(-6,0,6),4)
     P('M-12 144 L-13 166 L0 215 L13 166 L12 144Z',nickel(0,0,14),k,1.6)
     L([0,179,0,216],k,1.1);C(0,175,2.5,k)
   }))
   if(open===0){
     shade(-217,-316,442,645,.25,9)
     c.drawImage(judgement(t>=.59,false),-220,-320,440,640)
   }else{
     // La tranche s’enroule autour du bord relié. Chaque portion conserve sa longueur.
     const arc=Math.sin(open*pi),n=70,width=440/n
     let x=-220,h=0
     const strips=[]
     for(let i=0;i<n;i++){
       const q=(i+.5)/n
       const a=pi*open+(q-.5)*arc*1.16+.15*arc*Math.sin(6*q)
       const xx=x+width*Math.cos(a),hh=h+width*Math.sin(a)
       strips.push([x,h,xx,hh,a]);x=xx;h=hh
     }
     let length=Math.max(0,x+220-h*.27)
     if(length>0)G(-220,-315,0,1,()=>{
       c.transform(1,.23*h/length,0,1,0,0)
       R(0,0,length,635,Q(0,0,length,0,'#29271fb4','#28281954','#322e2415'))
     })
     const front=judgement(true,false),back=judgement(false,true)
     strips.forEach(([u,v,f,g,a],i)=>{
       const ds=(f-u+dx*(g-v))/width
       if(Math.abs(ds)<.002)return
       G(u+dx*v,dz*v,0,1,()=>{
         c.transform(ds,dz*(g-v)/width,0,1,0,0)
         const join=Math.min(3,.61/Math.abs(ds))
         c.drawImage(ds>0?front:back,i*width*3,0,width*3,1920,-join/2,-320,width+join,640)
         R(0,-320,width,640,'rgba(39,34,24,'+(.35*arc*Math.max(0,Math.sin(a+.38)))+')')
         L([0,320,width,320],'#8f897a',1)
       })
     })
   }
   if(t<1.6)stamp()
   // Deux attaches métalliques et leurs ombres portées.
   seq(2,i=>G(-229,i?127:-128,0,1,()=>{
     E(-11,9,47,10,'#2f2b1f42',-.21)
     C(34,0,11,'#484435','#c0bba9',1)
     C(34,0,6,k)
     const click=e(3.32+i*.06,3.44+i*.06)-e(4.22,4.41)
     seq(2,j=>G(j?34:-55,1,(j?1:-1)*.52*click,[j?-1:1,1],()=>{
       const d='M0 0 C8 -27 22 -36 45 -36'
       P(d,null,k,10)
       P(d,null,nickel(24,0,23),8)
       P('M0 -1 C8 -28 22 -37 45 -37',null,'#ffffffae',1.6)
       if(click>.3)E(45,-36,2.4,4,k)
     }))
   }))
 })
 // Ombres des montants de la fenêtre sur le bureau.
 G(245+134*up-58*push,489,-.48+.071*t,1,()=>{
   R(-990,-1380,1980,2760,Q(-416,0,488,0,'#221e1559','#352d2215','#ffffff00','#ffffff00','#221d144f'))
   seq(3,i=>{
     let x=-570+i*487+35*t
     R(x,-1080,113,2160,Q(x,0,x+113,0,'#20170700','#20170723','#20170723','#20170700'))
   })
 })
 R(0,0,540,960,S(263,384,653,'#10100c00','#10100c00','#10100c40'))
}
