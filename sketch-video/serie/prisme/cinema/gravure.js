// Passage à la gravure fine sur les mêmes contours et les mêmes articulations
// que le dessin dans relief/radio.js. La trame du fragment se déplace avec lui.
function gravure25(c,novembre){
  const A=toolkit(c,0)
  const {P,R,S,Q,G,seq,rand}=A
  const bones=[
    [-93,  65,160,119, .39], // calcanéum
    [-151,130, 96, 95, .46],
    [-91,136,111, 90, .22],
    [-11,128,100,100,-.13],
    [-122,88,108, 88,1.27],
    [-106,28,169,112, .02], // talus
    [ 28,-219, 64,319,-.04], // fibula
    [-121,-219,171,297, .01] // tibia
  ]
  let pass=0
  // Traits de pression et de tension courbes, légères bifurcations et lacunes.
  function spongiosa(id){
    const [x,y,w,h,ang]=bones[id]
    const long=id>=6
    const seed=9234*id+5683
    for(let i=0;i<5;i++){
      const n=Math.floor(w*h*(long?.058:.104))
      c.beginPath()
      for(let j=0;j<n;j++){
        const s=(j+n*i)*13+seed,a=rand(s),b=rand(s+1)
        let px=x+w*a,py=y+h*b
        const flare=long?Math.min(1,Math.max(0,(py+136)/126)):1
        if(long&&rand(s+11)>.38+.62*flare)continue
        const flow=ang+flare*((.5-a)*(id===7?1.09:.43)+.28*Math.sin(.056*py+.045*px))
        const cross=i===2||i===4
        const beta=flow+(cross?1.37:0)*flare+(rand(s+2)-.5)*(.36+.77*flare)
        const length=(2+rand(s+3)*5)*(long?3.5-2.25*flare:1)
        const dx=length*Math.sin(beta),dy=length*Math.cos(beta)
        const kink=(rand(s+4)-.5)*.24
        const mx=px+.51*dx-kink*dy,my=py+.51*dy+kink*dx
        c.moveTo(px,py)
        c.quadraticCurveTo(mx,my,px+dx,py+dy)
        if(rand(s+5)<.51*flare){
          const z=rand(s+6)*.52-.26
          c.moveTo(mx,my)
          c.lineTo(mx+dy*z+.18*dx,my-dx*z+.19*dy)
        }
      }
      c.lineWidth=[.39,.26,.23,.15,.19][i]
      c.strokeStyle=['#19191738','#ffffff48','#16161530','#ffffff8d','#ffffff61'][i]
      c.stroke()
    }
    // Hachures ponctuées en couronnes sous la corticale.
    for(let j=0;j<2;j++){
      c.beginPath()
      seq(Math.floor(w*h*.047),i=>{
        const u=(i+seed)*7+j*23047
        const px=x+w*rand(u),py=y+h*rand(u+1)
        if(long&&py< -72&&rand(u+2)<.84)return
        const len=.21+1.15*rand(u+3),wid=.18+.49*rand(u+4)
        c.moveTo(px,py)
        c.quadraticCurveTo(px+wid,py+.7*len,px+2*wid,py+len)
      })
      c.strokeStyle=j?'#ededeb55':'#14141145'
      c.lineWidth=j?.24:.48
      c.stroke()
    }
  }
  function model(id,outline){
    const glow='#fffffdbc',charcoal='#14141172'
    const stroke=(d,width,col)=>P(d,null,col,width)
    const veil=(x,y,r,a,b='#ffffff00')=>R(x-r,y-r,2*r,2*r,S(x,y,r,a,b))
    // Chants de l'os, densités décroissantes de part et d'autre du bord.
    stroke(outline,14,'#fafaf917')
    stroke(outline,8,'#fafaf924')
    stroke(outline,4,'#fffffd5e')
    if(id===7){
      veil(-43,-79,101,'#13131267','#18181500')
      veil(-17,5,81,'#3636372c','#13131200')
      veil(-77,30,43,'#fffef949')
      P('M-90 2C-51 -47 -65 -169 -61 -225L-49 -225Q-51 -99 -64 -58Q-72 -11 -90 2','#ffffff29')
      P('M-16 -224Q-20 -143 -8 -96Q2 -53 21 -34Q-11 -95 -5 -225Z','#ffffff21')
      stroke('M-102 38Q-94 32 -88 14Q-67 -50 -65 -102M-74 21Q-52 -91 -53 -207',.74,glow)
      stroke('M-44 -200C-51 -120 -47 -68 -63 -34M-27 -192Q-26 -97 -6 -37',1.8,'#2929274a')
      stroke('M-82 29C-47 8 -6 22 29 23M-104 48Q-87 -20 -86 -25',.86,'#ffffff8e')
      stroke('M-106 48Q-99 31 -87 15M-71 17C-40 8 -7 18 18 18',.57,charcoal)
      // Les lignes arquées suivent la voûte du pilon.
      seq(61,i=>{
        const u=rand(i+123)*53
        G(-5+rand(i+932)*14,-u,.045*Math.sin(i),1,()=>{
          stroke('M-78 27Q-42 14 29 30',.23+rand(i+118)*.36,i%2?'#ffffff37':'#1c1c1b27')
        })
      })
    }else if(id===6){
      veil(47,-74,79,'#15151439','#17171600')
      stroke('M74 8Q79 67 60 81Q49 70 50 42M53 51Q65 33 60 6Q54 -44 58 -82',.67,glow)
      stroke('M57 30C52 -45 66 -116 63 -191M70 52Q67 65 57 70',1.28,'#ffffff45')
      veil(65,59,25,'#ffffff50')
    }else if(id===5){
      veil(-28,57,55,'#25252266','#18181800')
      veil(-77,88,30,'#18181766','#14141100')
      stroke('M-81 84Q-68 69 -46 76Q-23 81 -15 76M19 48Q8 71 24 83',1,'#ffffff7c')
      stroke('M-74 47Q-52 37 25 48M-67 54Q-45 47 -5 51M-83 69Q-53 68 -19 83',.88,glow)
      stroke('M-77 56Q-54 42 -11 48Q33 49 34 66',.85,charcoal)
      stroke('M-100 98Q-86 106 -69 91Q-51 81 -19 103M-81 117Q-65 129 -38 111',1.79,'#ffffff94')
      stroke('M-91 100C-76 107 -57 82 -28 101',1.08,charcoal)
      P('M-71 83Q-37 82 31 94Q3 91 -12 108Q-31 80 -71 83','#1b1b1935')
      seq(40,i=>G(0,rand(i+12)*17,0,1,()=>{
        stroke('M-81 50Q-58 33 41 51',.44,i%2?'#ffffff49':'#3e3e3a32')
      }))
    }else{
      const [x,y,w,h]=bones[id]
      veil(x+.49*w,y+h*.54,.64*h,'#12121169','#17171600')
      if(id===0){
        stroke('M9 99Q-2 113 -41 136Q21 129 51 98M12 164Q15 149 46 145',1.4,glow)
        stroke('M-14 145C9 138 42 129 56 99M-35 161Q-18 159 3 143',1.45,charcoal)
        seq(30,i=>G(0,rand(i+41)*22,0,1,()=>{
          stroke('M-32 119Q26 119 44 88',.55,i%2?'#ffffff52':'#41413d45')
        }))
      }
      if(id===1)stroke('M-123 170C-105 149 -74 155 -87 182Q-96 198 -93 214M-116 164Q-100 182 -112 202',1.1,'#ffffff74')
      if(id===2)stroke('M-71 169C-37 179 -16 144 -19 174Q-24 187 -25 206M-55 206Q-39 194 -50 180',1.21,'#ffffff76')
      if(id===3)stroke('M19 178C44 177 72 146 55 185Q48 194 48 216M26 166Q38 171 33 188',1.23,'#ffffff7b')
      if(id===4){
        stroke('M-115 127Q-104 120 -78 131T-26 135',1.6,glow)
        stroke('M-91 116Q-88 132 -48 130',1.45,charcoal)
      }
    }
    spongiosa(id)
  }
  // Limiter la gravure aux surfaces radiopaques avant chaque dernier filet.
  A.P=(d,fill,stroke,width)=>{
    if(stroke==='#f9f9f7af'){
      c.save()
      c.clip(new Path2D(d))
      model(Math.min(pass++,7),d)
      c.restore()
    }
    P(d,fill,stroke,width)
  }
  radio25(c,0,A,0,novembre)
  if(pass!==(novembre?9:8))throw Error('Les contours de radio25 ont changé')
  // Halation et grain argentique fixe. Conserver intactes les indications et les marges.
  c.save()
  c.resetTransform()
  c.beginPath()
  c.rect(46,51,1508,2068)
  c.moveTo(81,97);c.lineTo(549,94);c.lineTo(550,217);c.lineTo(90,229);c.closePath()
  c.moveTo(1350,94);c.lineTo(1496,99);c.lineTo(1491,255);c.lineTo(1345,251);c.closePath()
  c.clip('evenodd')
  const src=document.createElement('canvas')
  src.width=c.canvas.width;src.height=c.canvas.height
  const film=src.getContext('2d')
  film.drawImage(c.canvas,0,0)
  c.globalAlpha=.24;c.filter='blur(3px)';c.drawImage(src,0,0)
  c.globalAlpha=.16;c.filter='blur(17px)';c.drawImage(src,0,0)
  c.globalCompositeOperation='screen'
  c.globalAlpha=.09;c.filter='blur(28px)';c.drawImage(src,0,0)
  c.restore()
  const image=c.getImageData(0,0,src.width,src.height),d=image.data
  for(let y=52;y<2119;y++){
    for(let x=46;x<1554;x++){
      if(y<240&&(x<555||x>1325))continue
      const i=y*1600+x,j=i*4
      const grain=(rand(i)+rand(i+7001239)+rand(i+700153)-1.5)*9
      const fleck=(rand((x>>2)+(y>>2)*400+30554)-.5)*4.2
      const density=.7+.6*Math.sin(d[j]*Math.PI/255)
      const delta=density*(grain+fleck)
      d[j]+=delta;d[j+1]+=delta;d[j+2]+=delta
    }
  }
  c.putImageData(image,0,0)
}
