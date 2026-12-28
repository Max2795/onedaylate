import fs from 'node:fs'; import {mesh,feature} from 'topojson-client';
const us=JSON.parse(fs.readFileSync('node_modules/us-atlas/states-10m.json')), w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const box=[-97,24,-50,56], inb=([x,y])=>x>box[0]&&x<box[2]&&y>box[1]&&y<box[3];
const cut=(ls,tol)=>{const o=[];for(const l of ls){let c=[];for(const p of l){if(inb(p))c.push(p);else{if(c.length>1)o.push(c);c=[]}}if(c.length>1)o.push(c)}return o.map(l=>simp(l,tol)).filter(l=>{const xs=l.map(p=>p[0]),ys=l.map(p=>p[1]);return Math.max(...xs)-Math.min(...xs)+Math.max(...ys)-Math.min(...ys)>.12}).map(l=>l.flat().map(v=>+v.toFixed(2)))};
function simp(p,t){if(p.length<3)return p;let m=0,k=0;const[a,b]=[p[0],p.at(-1)],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);for(let i=1;i<p.length-1;i++){const d=L<1e-9?Math.hypot(p[i][0]-a[0],p[i][1]-a[1]):Math.abs((p[i][0]-a[0])*dy-(p[i][1]-a[1])*dx)/L;if(d>m){m=d;k=i}}return m<t?[a,b]:[...simp(p.slice(0,k+1),t).slice(0,-1),...simp(p.slice(k),t)]}
const coast=cut(mesh(us,us.objects.states,(a,b)=>a===b).coordinates,.02), lines=cut(mesh(us,us.objects.states,(a,b)=>a!==b).coordinates,.035);
const ca=cut(mesh(w,w.objects.countries,(a,b)=>a===b&&a.id==='124').coordinates,.03);
const s=JSON.stringify({coast,lines,ca}); fs.writeFileSync('chart.json',s); console.log(s.length,coast.length,lines.length,ca.length);
const clampRing=r=>{const o=[];for(const[x,y]of r){const p=[Math.min(box[2]+2,Math.max(box[0]-2,x)),Math.min(box[3]+2,Math.max(box[1]-2,y))];const q=o.at(-1);if(!q||Math.hypot(q[0]-p[0],q[1]-p[1])>.02)o.push(p)}return o};
const rings=f=>f.geometry.type==='Polygon'?[f.geometry.coordinates[0]]:f.geometry.coordinates.map(p=>p[0]);
const land=[...rings(feature(us,us.objects.nation).features[0]),...rings(feature(w,w.objects.countries).features.find(f=>f.id==='124'))].map(clampRing).filter(r=>{const xs=r.map(p=>p[0]),ys=r.map(p=>p[1]);return r.length>5&&Math.max(...xs)-Math.min(...xs)>.12&&Math.max(...ys)-Math.min(...ys)>.12}).map(r=>simp(r.concat([]),.035)).map(r=>r.flat().map(v=>+v.toFixed(2)));
const lakes=[]; const out=JSON.stringify({land,lines}); fs.writeFileSync('chart.json',out); console.log('land',land.length,out.length);
