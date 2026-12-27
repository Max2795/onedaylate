// pack.mjs name key=file[:width[:quality]] ... -> days/DATE/art/name.js (pictures as data URIs, so WebGL may read them from file:// too)
import sharp from 'sharp'; import { writeFileSync, mkdirSync } from 'node:fs';
const D='C:/dev/One Day Late/days/2026-12-26/art/'; mkdirSync(D,{recursive:true});
const [,, name, ...ls]=process.argv; const o={}; let n=0;
for(const l of ls){ const [k,rest]=l.split('='); const [f,w,q]=rest.split(':'); let s=sharp('out/'+f+'.png'); if(+w) s=s.resize(+w); const b=await s.webp({quality:+(q||80),alphaQuality:90,effort:6,smartSubsample:true}).toBuffer(); n+=b.length; o[k]='data:image/webp;base64,'+b.toString('base64'); }
writeFileSync(D+name+'.js',`(window.ART=window.ART||{})[${JSON.stringify(name)}]=${JSON.stringify(o)};\n`); console.log(name, Math.round(n/1024)+' KB');
