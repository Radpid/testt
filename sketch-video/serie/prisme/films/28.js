export default {
  name:'Dans la pièce voisine',
  art:'Diorama isométrique sur papier',
  pitch:'La caméra remonte une pulsation lumineuse depuis la table de cardiologie jusque derrière la vitre de contrôle.',
  colors:['#202020','#F8CE4E','#d1d1cb','#fffef9'],
  cues:[.17,.92,1.44,2.13,2.74,3.43,4.24],
  draw(c,t,A){
    const {R,C,E,P,L,G,Q,S,e,rand,seq,pop,wave,m}=A
    const navy='#202020',ice='#deded9',cyan='#F8CE4E',white='#fffef9',teal='#b0b0aa',blue='#80807c',amber='#ffffff'
    const follow=e(.72,2.63),both=e(2.94,4.24),reset=e(4.32,4.92),beat=Math.pow(Math.max(0,wave(1.4,.46)),6),reach=e(.16,1.24)-e(3.43,4.97)
    let scale=m(1.65-.39*Math.sin(follow*Math.PI)-.14*follow-.64*both,1.65,reset)
    let focusX=m(21-135*follow+90*both,21,reset),focusY=m(51-297*follow+176*both,51,reset)
    const xy=(x,y,z)=>[x*.85-y*.74,x*.45+y*.52-z]
    R(0,0,540,960,white)
    seq(128,i=>L([i*9-430+15*follow,990,i*9+300+15*follow,0],'#dfdfd9',.75))
    G(270-focusX*scale,460-focusY*scale,0,scale,()=>{
      const tile=(x,y,z,w,d,h,up=ice,front=blue,side=teal)=>{
        let [a,b]=xy(x,y,z),u=w*.85,v=w*.45,s=-d*.74,r=d*.52
        G(a,b,0,1,()=>{
          P('M0 0l'+u+' '+v+'l'+s+' '+r+'l'+(-u)+' '+(-v)+'Z',up,navy,1.7)
          P('M'+s+' '+r+'l'+u+' '+v+'v'+h+'l'+(-u)+' '+(-v)+'Z',front,navy,1.4)
          P('M'+u+' '+v+'l'+s+' '+r+'v'+h+'l'+(-s)+' '+(-r)+'Z',side,navy,1.4)
        })
      }
      function monitor(x,y,z,k){
        G(...xy(x,y,z),0,k,()=>{
          c.transform(1,.53,0,1,0,0)
          R(-5,-5,125,94,blue,7)
          R(-10,0,125,94,navy,7)
          c.clip(new Path2D('M0 8H105V83H0Z'))
          seq(10,i=>L([i*12,6,i*12,87],'#41413c',.8))
          seq(7,i=>L([1,6+i*12,109,6+i*12],'#41413c',.8))
          seq(4,i=>{
            let u=i*60-60-60*((t*1.4)%1)
            L([u,38,u+13,38,u+18,31,u+21,42,u+26,10,u+31,54,u+38,38,u+60,38],cyan,2.7)
            L([u,68,u+24,68,u+29,59,u+32,66,u+60,68],amber,2)
          })
          C(91,16,5+2*beat,amber)
        })
      }
      function chamber(x,y,w,d,k){
        tile(x,y,0,w,d,35,k,blue,'#a2a29b')
        seq(7,i=>tile(x+w*i/7,y,1,1,d,0,'#49494466'))
        seq(6,i=>tile(x,y+d*i/6,1,w,1,0,'#49494466'))
        tile(x,y,294,w,14,294,white,white,ice)
        tile(x+10,y+16,265,w-21,8,7,cyan,'#F8CE4E',teal)
        tile(x+16,y+16,19,w-29,3,11,teal,navy,blue)
      }
      chamber(-350,-142,350,358,'#f4f4f0')
      tile(-350,-140,295,15,350,295,ice,blue,'#fcfcf7')
      tile(-329,-114,240,4,284,6,white,cyan,cyan)
      monitor(-218,-114,239,1.18)
      tile(-184,-99,112,171,161,20,ice,blue,navy)
      tile(-184,-96,93,145,28,92,blue,teal,navy)
      tile(-141,-47,116,94,55,7,navy)
      seq(4,i=>tile(-138,-42+i*10,117,86,5,1,ice))
      // Supervisor leans out of a swivel chair.
      let check=pop(1.74,2.76)-e(3.88,4.83)
      G(...xy(-222,39,0),0,1,()=>{
        E(2,-7,84,38,'#37373026')
        A.actor(1,1,-198,.69,1,'point',{p:check,headTilt:-6*check,armR:[47+50*check,23],armL:[9,59],legL:[75,-64],legR:[77,-73],look2:[.8,-.25]})
        L([-55,-60,-55,-22,-92,2,-55,-22,-10,-11],navy,8)
        R(-87,-123,59,101,ice,25,navy,3)
        R(-76,-108,38,61,white,16,navy,2)
        for(let x of [-92,-11])C(x,-2,7,navy)
      })
      // Front bay and frosted observation glass.
      chamber(0,0,432,346,'#f6f6f2')
      tile(0,1,104,13,305,104,ice,blue,teal)
      G(...xy(13,0,291),0,1,()=>{
        c.transform(-.74,.52,0,1,0,0)
        R(0,0,305,187,'#dededa42',0,ice,6)
        P('M86 3L144 3L70 183H12Z M156 3H173L99 183H82Z','#ffffff41')
        R(191,0,6,187,ice)
      })
      monitor(273,24,235,1.15)
      tile(336,25,104,77,65,104,white,ice,blue)
      const doctor=details=>A.actor(0,-19*reach,-241,.67,-1,'reach',{p:reach,headTilt:8*reach,expr:'focused',armR:[17+12*reach,11],armL:[-9,34],look2:[.4,.78],...details})
      G(...xy(238,101,5),0,1,()=>{
        E(0,0,68,31,'#34342d33')
        doctor()
      })
      G(...xy(224,211,0),0,1,()=>E(0,0,191,62,'#29292032',.46))
      tile(176,164,89,82,96,87,white,blue,teal)
      tile(37,149,112,365,136,28,white,ice,blue)
      G(...xy(98,218,148),.49,1,()=>{
        E(4,4,56,41,'#cfcfc9')
        P('M8 -42L69 -29L58 7L4 2Z',white,navy,2)
        G(0,-22,-1.57,.82,()=>{
          A.actor(2,0,0,.69,-1,'sleep',{only:'head',expr:'sleep'})
        })
        G(42,0,0,[1,1+.03*wave(.4)],()=>{
          P('M-9 -18Q13 -67 120 -49Q156 -40 253 -37Q303 -32 303 38L0 41Z',white,navy,2)
          P('M8 -24Q57 -53 132 -38M119 26Q144 1 199 4',null,'#53534d',3)
        })
      })
      G(...xy(238,101,5),0,1,()=>doctor({only:'armR'}))
      let u=e(1.13,2.43)
      G(-15-12*u,96-450*u,0,1,()=>{
        C(0,0,79,S(0,0,78,'#F8CE4EBB','#F8CE4E00'))
        C(0,0,7,cyan)
      },Math.sin(u*Math.PI))
      P('M-154 -139L-154 -184L-120 -204',null,ice,11)
      G(-145,-142+7*wave(.4),-.32+reach*.31,1,()=>{
        E(0,0,72,37,navy);E(0,8,70,34,ice)
        seq(7,i=>E(Math.cos(i*6.28/7)*47,7+Math.sin(i*6.28/7)*21,11,7,white))
        C(0,14,116,S(0,12,116,'#F8CE4E7A','#F8CE4E00'))
      })
    })
  }
}
