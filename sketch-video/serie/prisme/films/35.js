export default {
 name:"Quatre contre le tableau",art:"Cases de témoignage au feutre",
 pitch:"Les voix de quatre apprentis font éclater la grille des horaires au point de rencontre des quatre cases.",
 colors:['#1C1A1C','#F7F7F1','#F8CE4E','#FFFFFF'],
 cues:[.3,.57,1.14,1.95,2.77,3.54,4.14],
 draw(c,t,A){
 const {R,C,P,L,G,T,seq,wave,e,pop}=A
 const k='#1c1a1c',cream='#ffffff',lemon='#f8ce4e'
 R(0,0,540,960,k)
 const snap=e(3.55,4.13),burst=pop(3.54,4.02)
 const speech=i=>e(.35+i*.81,.48+i*.81)*(1-e(.97+i*.81,1.21+i*.81))+.82*e(3.6,3.77)*(1-e(4.44,4.8))
 seq(4,i=>{
 let left=i===0||i===3,up=i<2,s=left?1:-1,d=up?1:-1
 let speak=speech(i),x=left?135:405,y=up?239:721
 c.save()
 c.beginPath();c.rect(x-132,y-236,264,474);c.clip()
 R(x-133,y-240,266,490,cream)
 G(x,y,-.15,1,()=>{
 for(let a=-9;a<10;a++)for(let b=-15;b<16;b++)
 C(20*a+10*(b&1),20*b,1+speak*.8,k+'35')
 })
 G(x,y,0,1,()=>{
 seq(26,j=>G(0,0,j*Math.PI/13,1,()=>P('M-3 -256 L-1 -104 L8 -256Z',lemon)))
 },speak)
 A.actor(i,x-s*12+speak*9*s,y-(up?66:2)+d*16*speak,1.74+.12*speak,s,speak>.05?'explain':'listen',{
 p:snap>.2?e(3.56,4.85):e(.25+i*.81,1.23+i*.81),talk:speak*(.55+.36*wave(4.3,i)),expr:speak>.06?'worried':'focused',look2:[.64,.61*d],headTilt:d*(4*speak+wave(.48,i)*4)
 })
 G(x+s*92,y+(up?-11:13),0,[s,d],()=>seq(3,j=>G(0,0,.62*(j-1),1,()=>P('M6 0 L41 -8 L42 8Z',lemon,k,2))),speak)
 c.restore()
 })
 let tilt=.09*wave(.75)+.027*wave(9)*speech(2)
 G(270,479,tilt,1,()=>{
 for(let h of [-1,1])G(h*465*snap,-125*snap,-h*snap,1,()=>{
 c.save();let mask=new Path2D('M0 -165 L-20 -71 L17 -33 L-12 8 L14 65 L-11 110 L0 158 H'+(218*h)+' V-165Z');c.clip(mask)
 R(-187,-121,374,242,cream,6,k,10)
 R(-164,-98,328,47,k)
 T('DIENSTPLAN',1,-63,36,cream,'Kalam')
 seq(18,j=>{
 let x=-165+(j%6)*55,y=-46+Math.floor(j/6)*48
 R(x,y,55,48,null,0,k,2)
 if((j+2)%5)L([x+14,y+24,x+24,y+34,x+41,y+11],j%4===0&&t>j*.2?lemon:k,5)
 })
 c.restore()
 })
 })
 G(270,472,.17*wave(1),Math.max(0,burst-.34*e(4.34,4.9)),()=>{
 let points=[];seq(26,i=>{let a=i*Math.PI/13,r=i%2?70:131+10*wave(1,i);points.push(r*Math.cos(a),r*Math.sin(a))})
 P('M'+points.join(' ')+'Z',lemon,k,7)
 T('!',0,47,146,k,'Kalam')
 })
 }
}
