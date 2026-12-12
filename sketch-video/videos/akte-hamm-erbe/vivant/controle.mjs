// node vivant/controle.mjs [première_séquence [dernière_séquence]] [--json]
// Les longueurs et les angles projetés désignent les gestes à revoir.
// Le dessin et les silhouettes occultées doivent être contrôlés sur le rendu.
import {readFileSync} from 'node:fs'
import {createContext,runInContext} from 'node:vm'

const args=process.argv.slice(2), range=args.filter(a=>!a.startsWith('--')).map(Number)
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8')
const skip=()=>{}
const contexte=new Proxy({measureText:()=>({width:0}),canvas:{width:1080,height:1920}},{
  get:(o,k)=>o[k]??skip
})
const sandbox={Path2D:class {},window:{mesure:[]},contexte,beurre:'#f8ce4e',porcelaine:'#fffdf3',chine:'#19181a',tau:Math.PI*2}
for(const f of 'ancreEncre questionFerme parcelleDessin justiceDessin diplomeDessin ancre maison interieur avantChamp terrain testament acte balance licence vapeur lueur pluie brume telephone epi moisson creance valeur sousTitre affiche'.split(' '))sandbox[f]=skip
const vm=createContext(sandbox)
const init=(source,filename)=>runInContext(source,vm,{filename})
// Conserver les fonctions de temps et les gestes appelés dans les groupes G.
const tools=read('../../../serie/prisme/lib/render.js').split('const grain=')[0]
init(tools,'render.js')
const real=vm.toolkit
vm.toolkit=(c,t)=>({...real(c,t),R:skip,L:skip,P:skip,E:skip,C:skip,T:skip,Q:skip,S:skip,
  G:(x,y,r,k,draw,opacity=1)=>{if(opacity>0)draw()}})
for(const src of ['accessoires','acteur','encre-consultation','encre-marche','recit'])init(read(src+'.js'),src+'.js')
const {seuils,duree}=init('({seuils,duree})','chronologie')
const debut=range[0]??0,fin=range[1]??(range.length?debut:seuils.length-2)
if(!Number.isInteger(debut)||!Number.isInteger(fin)||debut<0||fin<debut||fin>=seuils.length-1)throw Error('Séquences attendues entre 0 et '+(seuils.length-2))

const mesure=vm.window.mesure,acteur=vm.acteur
const inside=([x,y])=>x>=0&&x<=540&&y>=0&&y<=960
let frame=0,scene=0
const poses=[], previous=new Map()
vm.acteur=(c,A,role,t,x,y,k,dir,pose={})=>{
  mesure.length=0
  const result=acteur(c,A,role,t,x,y,k,dir,pose)
  const explicit=[]
  for(const sample of mesure){
    const target=sample.other?pose.autre:pose.main
    if(!target)continue
    const {wrist:[wx,wy],elbow:[ex,ey],len,a,other,mode}=sample
    const b=Math.atan2(wy-ey,dir*(wx-ex)),angle=Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b))*180/Math.PI)
    if(![wx,wy,ex,ey,len,angle].every(Number.isFinite))throw Error('Coordonnée invalide pour '+role+' à l’image '+frame)
    const inFrame=inside([wx,wy])||inside([target.x,target.y])
    const key=[scene,role,other,dir].join('/')
    const last=previous.get(key)
    const speed=last?.frame===frame-1 && last.visible
      ? Math.hypot(wx-last.wx,wy-last.wy)/k : 0
    const row={scene,frame,t,role,other,mode,len,a,b,angle,inFrame,visible:false,wx,wy,ex,ey,speed}
    previous.set(key,row)
    poses.push(row)
    explicit.push(row)
  }
  // Un acteur peut rester calculé quand son opacité atteint zéro.
  // Deux appels d’avant-bras pour gérer les calques comptent une seule fois.
  const mark=side=>{for(const r of explicit)if(r.other===side)r.visible=r.inFrame}
  return {...result,base:()=>mark(true),avant:()=>mark(false),pouce:skip,
    complet:()=>{mark(true);mark(false)}}
}
let count=0
for(frame=0;frame<Math.round(duree*24);frame++){
  const t=frame/24
  scene=seuils.findLastIndex(time=>time<=t)
  if(scene<debut||scene>fin)continue
  vm.theatre(contexte,t,scene)
  count++
}

if(args.includes('--json'))console.log(JSON.stringify(poses))
else{
  const groups=new Map()
  for(const p of poses){
    const id=[p.scene,p.role,p.other?'loin':'près',p.mode].join(' ')
    if(!groups.has(id))groups.set(id,[])
    groups.get(id).push(p)
  }
  const peak=(rows,key)=>{
    const best=rows.reduce((a,b)=>a[key]>=b[key]?a:b)
    return best[key].toFixed(1)+' @'+best.frame
  }
  console.log('Séquence / rôle / bras / geste    Portée max @image   Poignet max @image   >237   >50°   Δ poignet @image   En cadre')
  for(const [id,rows] of groups){
    const vis=rows.filter(p=>p.visible)
    const n=vis.length
    if(!n){console.log(id,'hors cadre ou masqué');continue}
    const num=fn=>String(vis.filter(fn).length).padStart(6)
    console.log(id.padEnd(34),peak(vis,'len').padEnd(19),peak(vis,'angle').padEnd(18),num(p=>p.len>237),num(p=>p.angle>50),peak(vis,'speed').padStart(15),'  '+n+'/'+rows.length)
  }
  console.log(count+' images, '+poses.length+' poses explicites. Δ en unités locales par image. Vérifier visuellement les raccourcis et les occultations.')
}
