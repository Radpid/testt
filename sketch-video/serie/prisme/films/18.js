export default {
  name:'La valse des casiers',
  art:'Ballet de portes au graphite',
  pitch:'Une infirmière virevolte entre deux rangées de portes et traverse les étages en changeant deux fois de tenue.',
  colors:['#C8C8C2','#F7F7F1','#1C1A1C','#F8CE4E'],
  cues:[.47,.76,1.14,1.68,2.1,2.59,3.18,3.65,4.14],
  draw(c,t,{R,P,L,C,E,actor,G,Q,T,e,wave,seq,rand,pop}){
    const wine='#1C1A1C', apr='#F7F7F1', sea='#F8CE4E', pink='#C8C8C2',iv='#FFFFFF',
      floor=e(1.22,3.2)-e(4.5,5), turn=pop(.28,1.13)+pop(2.94,3.93)+e(4.45,5),
      flutter=Math.sin(turn*Math.PI), jump=Math.sin(floor*Math.PI),
      suit=t<.69||t>4.68?0:t<3.36?1:2
    R(0,0,540,960,Q(0,0,0,960,wine,'#D2D2CA',apr))
    seq(4,j=>G(0,912*(j-2+floor),0,1,()=>{
      R(0,0,540,854,j%2?'#F7F7F1':pink)
      seq(5,i=>G(10+104*i,276,0,1,()=>{
        R(0,0,99,519,iv,47,wine,3)
        R(12,82,72,360,j%2?pink:'#F7F7F1',36,wine,2)
        seq(22,i=>L([17,113+i*14,81,170+i*11],'#93938E',1))
        L([50,306,50,436],wine,3)
        E(50,108,27,11,pink)
        R(38,88,23,14,sea,6,wine,2)
      }))
      R(0,796,540,124,j%2?sea:wine)
      R(0,798,540,13,apr)
      seq(17,i=>P(`M${i*35} 811l-30 98h20l24 -98Z`,j%2?'#888881':'#AAAAA4'))
      R(0,893,540,15,apr)
      for(const s of [-1,1]){
        P(s<0?'M0 0H120L0 225Z':'M540 0H420L540 225Z',wine)
        seq(6,i=>L([270+s*(170+i*14),0,270+s*270,187-i*26],iv,3))
      }
    }))
    function locker(i,front){
      const k=e(.23,.64,t-.055*Math.abs(i-2))-e(.72,1.25,t-.06*Math.abs(i-2))+e(2.9,3.37,t-.06*Math.abs(i-2))-e(3.41,3.93,t-.05*Math.abs(i-2))+e(4.25,4.7)-e(4.8,5),
        closed=Math.min(1,(i===0||i===4?.33:.003)+k)
      const behind=i===0||i===4; if(k<=0&&!behind)return
      if(behind===front)return
      G(8+105*i,265,0,1,()=>{
        c.transform(closed,-.2*(1-k)*(i%2?-1:1),0,1,0,0)
        R(0,0,106,534,wine,10)
        R(1,-5,101,529,i%2?apr:iv,9,wine,2)
        R(10,9,83,501,null,7,pink,2)
        seq(5,m=>R(22,39+12*m,59,5,wine,3))
        E(72,235,11,16,wine)
        C(72,231,5,iv)
        R(65,243,14,43,i%2?sea:pink,6,wine,2)
        seq(3,m=>R(22,450+12*m,59,5,wine,3))
        C(52,151,27,sea,wine,2);T('0'+(i+1),52,159,24,wine,'Kalam')
        seq(15,j=>L([14,393+j*3,45,372+j*3],wine,1))
      })
    }
    seq(5,i=>locker(i,false))
    G(270,136-31*jump,0,.91-.17*jump,()=>{
      C(0,5,119,wine);C(0,0,109,apr);C(0,0,99,iv,wine,2)
      seq(60,i=>G(0,0,i*Math.PI/30,1,()=>L([0,-92,0,i%5?-87:-78],wine,i%5?2:6)))
      G(0,0,Math.PI*.78+turn*2*Math.PI/3,1,()=>P('M-6 7L0 -82L7 7Z',sea))
      L([0,0,-36,-29],wine,11)
      C(0,0,11,pink)
    })
    G(270,808-51*jump,0,1,()=>{
      R(-169,-3,338,34,apr,6,wine,3)
      R(-153,9,306,9,sea,2)
      seq(21,i=>L([-134+i*13,7,-126+i*13,21],wine,1.4))
      E(0,0,122-37*jump,8,'#23232148')
    },jump)
    E(271,810,130-37*jump,10,'#23232148')
    actor(0,258-57*wave(.4),359-51*jump+5*wave(1.6)+9*flutter+16*jump*wave(.91)**2,1.23,1,suit===2?'sigh':'walk',{
      view:jump>.1?'side':'three-quarter',p:e(3.47,4.52),look2:[.71,-.53+.9*jump],expr:suit===2?'worried':jump>.2?'focused':'neutral',headTilt:4*wave(.6),
      outfit:['jacket','coat','scrubs'][suit]
    })
    seq(5,i=>locker(i,true))
  }
}
