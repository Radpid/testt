export default {
 name:'Haute couture',art:'Mode à la pointe fine',
 pitch:'La blouse quitte les épaules de la dermatologue et reste dans la glace derrière le flacon de sérum.',
 colors:['#1C1A1C','#F7F7F1','#B9B9B4','#F8CE4E'],
 cues:[.3,.76,1.39,1.84,2.14,2.99,3.54,3.95,4.62],
 draw(c,t,{G,S,Q,C,L,T,E,R,P,rand,seq,pop,e,wave,actor}){
 const k='#1c1a1c',g='#b9b9b4',y='#f8ce4e',w='#fffffd',paper='#f7f7f1'
 const slide=e(.44,1.86),spin=e(1.71,2.98),pose=e(.73,1.34)-e(1.57,2.83),zoom=e(2.84,5)
 R(0,0,540,960,paper)
 let spark=(x,y,r,a)=>G(x,y,a,r,()=>P('M-1 0 Q0 -.04 0 -2 Q.05 -.08 1 0 Q.06 .06 0 2 Q-.02 .08 -1 0',y,k,.068))
 const pos=[362+27*slide,390]
 G(...pos,.142,1,()=>{
 E(0,0,243,376,w,0,k,5)
 E(-1,4,236,368,null,0,k,1.8)
 seq(31,i=>{let a=i*.20269;C(220*Math.cos(a),342*Math.sin(a),11,i/31<.48+.5*wave(.43)?y:w,k,2)})
 E(0,0,203,323,paper,0,k,4)
 c.clip()
 seq(32,i=>L([i*13-317,391,i*13+165,-336],g,1))
 actor(0,2,-109,1.35,-1,spin?'speak':'listen',{outfit:'coat',expr:'smile',headTilt:-8*pose,armL:[18,15],armR:[27+26*spin,14+69*spin]})
 seq(2,j=>P(`M${145+j*50} -329 l-394 590 l-4 -23 l375 -603Z`,'#FFFFFF70'))
 })
 // Présentatrice devant la psyché
 let artist=actor(0,184-53*spin,371+97*spin,1.94+.28*spin,1,t<1.6?'turn':'explain',{outfit:t<1.16?'coat':'casual',expr:'smile',view:'front',headTilt:7-22*pose-10*spin,armR:[20+31*pose+18*spin,15+45*pose+87*spin],armL:[-28-15*pose,-8-22*pose],p:e(1.79,4.88)})
 if(t>1.14&&t<2.13){
 G(171-43*slide,566+717*e(1.12,2.13),-.32*slide,1,()=>{
 P('M-68 -103 L-141 -67 L-199 99 L-151 123 L-91 23 L-119 235 H119 L91 23 L151 123 L199 99 L141 -67 L68 -103 L0 49Z',w,k,4)
 P('M-62 -108 L-30 -123 L0 49 L30 -123 L62 -108 L69 -58 L46 -49 L79 -23 L0 49 L-79 -23 L-46 -49 L-69 -58Z',paper,k,3)
 seq(3,i=>C(0,84+i*42,6,y,k,2))
 })
 }
 // Flacon de verre
 if(t>1.64)G(artist.handR[0]-12+zoom*25,artist.handR[1]-40+541*(1-spin),.29*(1-spin)-.08*spin+.13*zoom,.26+.21*spin+.54*zoom,()=>{
 R(-78,-225,156,182,w,12,k,6)
 seq(18,i=>L([-74+i*8,-211,-74+i*8,-105],g,2))
 E(0,-219,76,15,y,0,k,5)
 R(-136,-82,272,331,paper,45,k,7)
 R(-117,-66,234,292,w,33,k,2.5)
 P(`M-112 ${8*wave(1)} q62 ${31*wave(1)} 112 0 t112 0 V190 Q112 221 82 221 H-82 Q-112 221 -112 191Z`,y)
 P('M0 33 C8 61 47 95 47 124 A47 47 0 0 1 -47 124 Q-47 107 0 33Z',w,k,5)
 P('M-31 133 Q-27 151 -11 153',null,k,4)
 L([-86,-8,-86,149],w,8);E(82,185,17,26,w,.54)
 spark(-71,-213,(.56+.42*wave(.87))*45,.5*wave(.42))
 })
 seq(8,i=>spark(rand(i+42)*540,rand(i+16)*960-70*slide,(.6+.58*wave(.6,i))*9,.3))
 G(0,0,0,1,()=>R(0,0,540,960,w),.81*(e(1.76,1.85)-e(1.85,2.12)+e(3.9,3.95)-e(3.95,4.14)))
 }
}
