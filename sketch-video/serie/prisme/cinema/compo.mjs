import {studio,dir} from '../tools/environment.mjs'
import fs from 'node:fs'
const root=dir+'out/cinema/'
const {browser,page,errors}=await studio([],360)
try{
  await page.evaluate(async data=>{
    const plaque=new Image()
    plaque.src='data:image/png;base64,'+data
    await plaque.decode()
    const canvas=document.createElement('canvas')
    canvas.width=720;canvas.height=1280
    const c=canvas.getContext('2d')
    const A=toolkit(c,0)
    const {R,P,L,C,G,Q,S,clamp,e,m,rand}=A
    const W='#fffdf2',Y='#f8ce4e'
    const black='#0d0b10'
    const words=[
      [0,2.00,'طاح فالدروج','',0],
      [2.00,4.24,'قالو ليه','غير التواء',1],
      [4.25,6.42,'من بعد 48 يوم','',0],
      [6.42,8.35,'بان الكسر','',1],
      [8.92,11.86,'واش كان باين','فالراديو اللول؟',0],
      [13.52,15.10,'ها هو الخط','',1]
    ]
    const frames=[ // Suivi des deux verres, du clignement jusqu'au gros plan.
      [60,209,238,27,21,276,247,20,19],[74,207,239,32,25,281,246,23,23],
      [88,184,232,41,33,285,249,34,32],[101,154,229,50,42,284,250,42,37]
    ]
    const texture=document.createElement('canvas')
    texture.width=160;texture.height=220
    texture.getContext('2d').drawImage(plaque,0,0,160,220)
    function reset(){
      c.resetTransform();c.clearRect(0,0,720,1280);c.lineJoin=c.lineCap='round'
    }
    function reflect(i){
      const n=i-102
      if(n<60||n>101)return
      const j=n<74?0:n<88?1:2, a=frames[j],b=frames[j+1]
      const v=a.map((x,k)=>m(x,b[k],(n-a[0])/(b[0]-a[0])))
      const u=e(61,90,n)
      for(const eye of [1,5]){
        G(2*v[eye],2*v[eye+1],.13,[2*v[eye+2],2*v[eye+3]],()=>{
          c.beginPath();c.ellipse(0,0,.99,.97,0,0,Math.PI*2);c.clip()
          c.globalAlpha=.27*u
          c.drawImage(texture,-1.44+.5*u,-1.67,2.06,2.84)
          c.globalAlpha=.41*u
          const x=1.5-(n-60)/41*2.7
          G(x,0,.23,1,()=>{
            R(-.29,-3,.58,6,Q(-.29,0,.29,0,'#ffffff00','#fffeea92','#fffae600'))
            R(.08,-3,.038,6,'#fff')
          })
        })
      }
    }
    function surface(f){
      reset()
      const t=f/24
      c.scale(2,2)
      const u=e(0,.29,t)*(1-e(14.55,15,t))
      G(0,0,0,1,()=>{
        for(let i=0;i<34;i++){
          const x=rand(i)*400-18+Math.sin(i+t*.57)*7
          const y=(rand(71+i)*661+665-t*6.8)%665
          const a=.27+.24*Math.sin(i+3*t)
          C(x,y,.19+rand(92+i)*.55,'rgba(255,249,223,'+a+')')
        }
      },u*.7)
      c.resetTransform()
      reflect(f)
      for(const [x,y,sz,l,r] of [[4.25,320,186,.14,.12],[8.49,285,532,.16,.19]]){
        const flare=e(x-l,x,t)*(1-e(x,x+r,t))
        if(flare>0)G(0,0,0,1,()=>{
          R(0,0,720,1280,S(y,sz,1060,'#fffef1b4','#fff4d244','#ffdf9800'))
        },flare)
      }
      R(0,0,720,1280,S(370,542,817,'#140e0b00','#170f0b00','#14110e38'))
      if(t>=8.5){
        G(121,173,-.034,1,()=>{
          c.font='700 20px Plex';c.textAlign='center';c.direction='rtl'
          R(-70,-21,140,38,'#1c191bef',2)
          c.fillStyle=W;c.fillText('رسم توضيحي',0,6)
        },e(8.5,8.78,t)*.9)
      }
    }
    function subtitle(f){
      reset()
      const t=f/24,row=words.find(([a,b])=>t>=a&&t<b)
      if(!row)return
      const [a,b,top,focus,yellow]=row
      const exit=1-e(b-.13,b,t)
      const u=e(a,a+.17,t)
      G(0,0,0,1,()=>{
        R(0,611,720,669,Q(0,636,0,1280,'#13111100','#1412144b','#121114a8','#12111427'))
      },u*exit)
      function type(line,y,sz,delay,col,underline){
        const intro=e(a+delay,a+.20+delay,t)
        G(343,y+17*(1-intro),0,1,()=>{
          c.font='700 '+sz+'px Lalezar';c.direction='rtl';c.textAlign='center'
          c.shadowColor='#080509e6';c.shadowBlur=14;c.shadowOffsetY=3
          const width=c.measureText(line).width
          c.lineWidth=1.4;c.strokeStyle='#2d211b66';c.strokeText(line,0,0)
          c.fillStyle=col;c.fillText(line,0,0)
          c.shadowBlur=0;c.shadowColor='transparent'
          if(underline){
            const z=e(a+.22+delay,a+.54+delay,t)
            const right=width*.44,left=right-z*width*.84
            P('M'+right+' 25Q0 21 '+left+' 28L'+(left+8)+' 24Q0 18 '+right+' 19Z',Y)
          }
        },intro*exit)
      }
      if(focus){
        type(top,861,50,0,W,false)
        type(focus,943,79,.14,yellow?Y:W,!yellow)
      }else type(top,939,yellow?81:68,0,yellow?Y:W,!yellow)
    }
    window.layer=(i,letters)=>{
      if(letters)subtitle(i);else surface(i)
      return canvas.toDataURL('image/png').split(',')[1]
    }
  },fs.readFileSync(root+'oct.png').toString('base64'))
  for (const [mode,sub] of [['letter',true],['light',false]]){
    const path=root+mode+'/'
    fs.mkdirSync(path,{recursive:true})
    for(let i=0;i<360;i+=8){
      const tiles=await page.evaluate(([i,sub])=>Array.from({length:8},(_,j)=>layer(i+j,sub)),[i,sub])
      for(let j=0;j<tiles.length;j++)fs.writeFileSync(path+(i+j)+'.png',Buffer.from(tiles[j],'base64'))
    }
    if(errors.length)throw Error(errors.join('\n'))
    console.log(mode+' · 360 images')
  }
}finally{await browser.close()}
