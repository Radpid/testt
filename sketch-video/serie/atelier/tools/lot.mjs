// Dépose les voix dans local/ ou passe un dossier de prises en argument.
import fs from 'node:fs';
import {resolve,join,parse} from 'node:path';
import {spawnSync} from 'node:child_process';
import {database,dir} from './bundle.mjs';
const args=process.argv.slice(2);
const folder=resolve(args.find(s=>!s.startsWith('--'))??dir+'local');
const flags=args.filter(s=>s.startsWith('--'));
if(flags.includes('--maquette'))throw Error('Le traitement par lot est réservé aux voix enregistrées.');
const tasks=new Map(),problems=[];
for(const file of fs.readdirSync(folder,{withFileTypes:true})){
  if(!file.isFile()||!/^\.(wav|mp3|m4a|ogg|opus|aac|flac|mp4|webm|mov|aiff?)$/i.test(parse(file.name).ext))continue;
  const stem=parse(file.name).name;
  const index=stem.match(/^(?:AKTE[ _-]*)?(\d{1,2})(?:\b|_)/i)?.[1]?.padStart(2,'0');
  const d=database.find(d=>d.n===index||d.id===stem);
  if(!d)problems.push('Nom de prise à préciser : '+file.name);
  else if(tasks.has(d.n))problems.push('Deux prises pour le dossier '+d.n);
  else tasks.set(d.n,join(folder,file.name));
}
if(problems.length)throw Error(problems.join('\n'));
if(!tasks.size)throw Error('Aucune prise dans '+folder);
for(const [n,file] of [...tasks].sort()){
  const run=spawnSync(process.execPath,[dir+'tools/reel.mjs',n,file,...flags],{stdio:'inherit'});
  if(run.status!==0)problems.push('Échec du dossier '+n);
}
if(problems.length)throw Error(problems.join('\n'));
