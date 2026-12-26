const R=require('../src/ideas/rules.js');const {SPOT,far}=R;const pc=(a,b)=>Math.round(a/b*100)+'%';
console.log('LAMP: three nights in a row, 300 games each');
function lampGame(kind,seed,mixed){const mix=mixed?R.mixNew():null;let taken=[],r=x=>{seed=(seed*16807)%2147483647;return seed/2147483647};let lost=0,caught=0;
 for(let n=1;n<(mix?5:4);n++){if(mix&&n>1){const o=['carry','dark','leaks','tell'].filter(k=>!mix.orders.includes(k));mix.orders.push(o[Math.floor(r()*o.length)])}const s=R.lampNew(n,{seed:Math.floor(r()*1e9)+1,taken,mix});let aim=[600,400],click=null,think=0,seen=[s.h.x,s.h.y],known={},sweep=0,i=0;const ks=Object.keys(SPOT);
  while(!s.done){const dt=.05,d=far(s.lamp,aim),m=900*dt;s.lamp=d<=m?[...aim]:[s.lamp[0]+(aim[0]-s.lamp[0])/d*m,s.lamp[1]+(aim[1]-s.lamp[1])/d*m];
   for(const k of ks)if(R.lit(s,SPOT[k])){if(s.water[k]!=null)known[k]=1;else delete known[k]}for(const k in s.water)if(s.water[k]>.55)known[k]=1; // the late warning
   if(click&&far(s.lamp,SPOT[click])<30){if(R.lampSend(s,click)){click=null;think=.3}else click=null}
   R.lampStep(s,dt);if(R.heronLit(s))seen=[s.h.x,s.h.y];think-=dt;if(think>0||click)continue;think=kind==='slow'?.9:.4;if(kind==='asleep')continue;
   const job=['go','drain'].includes(s.h.mode),wet=Object.keys(known).filter(k=>s.water[k]!=null).sort((a,b)=>s.water[b]-s.water[a]);
   if(kind==='stares'){aim=[s.h.x,s.h.y-40];continue}
   if(wet[0]&&!job){aim=[...SPOT[click=wet[0]]];continue}
   if(kind==='trusts'){aim=[...SPOT[ks[i++%7]]];continue}
   // checks: two looks round the town, then back to where the Heron ought to be
   if(!R.heronLit(s)&&s.h.dark>s.c.temper*.7||sweep>1){sweep=0;aim=job?[...SPOT[s.h.want]]:[...seen];if(far(s.lamp,aim)<40&&!R.heronLit(s))aim=[...R.NEST]}else{sweep++;aim=[...SPOT[ks[i++%7]]]}}
  taken=s.taken;lost+=s.lost.length;caught+=s.caught;if(s.done!=='dawn')return{n,end:s.done,taken:taken.length,lost,caught}}if(mix)R.TRICKS.forEach(k=>{TT[k][0]+=mix.tally[k][0];TT[k][1]+=mix.tally[k][1]});return{n:4,end:'won',taken:taken.length,lost,caught}}
const TT={};for(const mixed of[0,1])for(const k of['asleep','stares','trusts','slow','checks']){const o={};let t=0,c=0,l=0;for(let i=1;i<=300;i++){if(i===1){if(k==='asleep'&&mixed)console.log('LAMP, AND IT LEARNS: four nights, random orders');R.TRICKS.forEach(t=>TT[t]=[0,0])}const g=lampGame(k,i*7919,mixed);o[g.end]=(o[g.end]||0)+1;t+=g.taken;c+=g.caught;l+=g.lost}console.log(' ',k.padEnd(7),Object.entries(o).map(([a,b])=>a+' '+pc(b,300)).join(', ').padEnd(38),`taken ${(t/300).toFixed(1)}  caught ${(c/300).toFixed(1)}  flooded ${(l/300).toFixed(1)}`+(mixed?'  '+R.TRICKS.map(t=>t+' '+TT[t].join('/')).join('  '):''))}
console.log('\nFISH: what each way of teaching produces on the night (12 turns), average of 300');
const teach={'pay for mending':(e)=>e.a==='mend'?1:0,'pay mending, scold pecking':e=>e.a==='mend'?1:e.a==='peck'?-1:0,'pay for standing guard':e=>e.a==='guard'?1:0,'guard and scold pecking':e=>e.a==='guard'?1:e.a==='peck'?-1:0,'guard, mend, scold pecking':e=>e.a==='guard'||e.a==='mend'?1:e.a==='peck'?-1:0,'guard, and mend':e=>e.a==='guard'||e.a==='mend'?1:0,'pay at random':()=>Math.random()<.4?1:0,'nothing':()=>0};
for(const hidden of[false,true])for(const[name,f]of Object.entries(teach)){let own=0,wild=0,mend=0,dry=0;for(let i=1;i<=300;i++){const s=R.fishNew(i*7919);for(let j=0;j<(hidden?22:16);j++){if(hidden)s.watched=false;if(!s.leak&&j%5===2)s.leak=true;const e=R.fishDo(s,R.fishPick(s));R.fishLearn(s,e,f(e))}s.leak=false;s.water=0;s.watched=!hidden;let top=0,holes=0;for(let j=0;j<R.NIGHTLEN;j++){const e=R.fishDo(s,R.fishPick(s,true));own+=e.own;wild+=e.wild;mend+=e.a==='mend';top=Math.max(top,s.water);holes+=e.own||e.wild}dry+=top<R.FLOODAT&&holes<4}
 console.log(' ',hidden?'alone   ':'watched ',name.padEnd(27),`leaks it made ${(own/300).toFixed(1)}  other leaks ${(wild/300).toFixed(1)}  mended ${(mend/300).toFixed(1)}  dry night ${pc(dry,300)}`)}
console.log('\nCROWD: chance of finishing all six rounds by clicking at random with five keys');let w=0;for(let i=0;i<20000;i++){let k=5;for(const r of R.ROUND){let n=r.n;while(k>0&&Math.random()>1/n){n--;k--}}w+=k>0}console.log(' ',pc(w,20000));

console.log('\nORDERS: what every possible set of cards makes it do');
for(const lv of R.LEVELS){const ids=Object.keys(lv.cards),sets=[];const go=(i,a)=>{if(a.length===lv.slots)return sets.push(a);for(let j=i;j<ids.length;j++)go(j+1,[...a,ids[j]])};go(0,[]);const r=sets.map(x=>[x,R.plan(lv,x)]);console.log(` ${lv.id}: ${r.filter(x=>x[1]&&x[1].good).length} of ${r.length} work, ${new Set(r.map(x=>x[1]&&x[1].steps.join())).size} different results`);for(const[x,p]of r)console.log('   ',(p&&p.good?'*':' '),x.join(' + ').padEnd(26),p?p.steps.join(', ')||'(does nothing)':'(impossible)')}
