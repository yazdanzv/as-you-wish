// Experiment D: are the water, barge and storm puzzles fair? Enumerates every possible world.
const E={e1:['mill','weigh'],e2:['orch','weigh'],e3:['orch','bleach'],e4:['tan','bleach'],e5:['weigh','market'],e6:['bleach','market'],e7:['bleach','hosp'],e8:['market','basin'],e9:['hosp','basin'],e10:['basin','sea']};
const ids=Object.keys(E);const reach=e=>{const s=new Set([e]);const q=[e];while(q.length){const c=q.pop();ids.forEach(n=>{if(E[n][0]===E[c][1]&&!s.has(n)){s.add(n);q.push(n)}})}return s};
const R=Object.fromEntries(ids.map(i=>[i,reach(i)]));
const smell=src=>new Set(ids.filter(l=>ids.some(e=>E[e][0]===src&&R[e].has(l))));
const depth=(c,memo={})=>{const k=c.join();if(c.length<=1)return 0;if(memo[k]!=null)return memo[k];let b=99;for(const p of ids){const y=c.filter(l=>R[p].has(l)),n=c.filter(l=>!R[p].has(l));if(!y.length||!n.length)continue;b=Math.min(b,1+Math.max(depth(y,memo),depth(n,memo)))}return memo[k]=b};
const bark=[...smell('tan')],flour=smell('mill'),pear=smell('orch');
console.log('no smell clue: candidates',ids.length,'worst-case flasks',depth(ids));
console.log('bark smell:',bark.join(' '),'worst-case flasks',depth(bark));
console.log('best first pours with bark:',ids.map(p=>p+':'+bark.filter(l=>R[p].has(l)).length+'/'+bark.length).join(' '));
console.log('flour + pears, no bark:',ids.filter(l=>flour.has(l)&&pear.has(l)&&!bark.includes(l)).join(' '));
// barge: how many destinations stay possible after one to three nights of honest logs vs false logs
const nodes=[...new Set(Object.values(E).flat())].filter(n=>n!=='sea');
const route=(dest,avoid)=>{const q=[['sea',[]]],seen=new Set(['sea']);while(q.length){const[n,p]=q.shift();if(n===dest)return p;for(const e of [...ids].reverse()){if(e===avoid)continue;const[a,b]=E[e];const m=a===n?b:b===n?a:null;if(m&&!seen.has(m)){seen.add(m);q.push([m,[...p,e]])}}}return null};
nodes.forEach(d=>console.log('to',d.padEnd(7),'usual',route(d,null).join('-').padEnd(12),'if logged on its last gate',(route(d,route(d,null).at(-1))||['stays home']).join('-')));
const obs=(d,log,th)=>{const r=route(d,log)||[];return th.map(t=>r.includes(t)?1:0).join('')};
let best=9,how;for(const log of ids)for(let i=0;i<10;i++)for(let j=i+1;j<10;j++)for(let k=j+1;k<10;k++){const g={};nodes.forEach(d=>{const o=obs(d,log,[ids[i],ids[j],ids[k]]);g[o]=(g[o]||0)+1});const w=Math.max(...Object.values(g));if(w<best){best=w;how=[log,ids[i],ids[j],ids[k]]}}
console.log('best single night leaves at worst',best,'places, e.g. log,threads =',how.join(' '));
