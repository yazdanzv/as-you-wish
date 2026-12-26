// Simulated players for the timed nights: how often does each kind lose a place?
const {floodNew,floodStep,sandbag,seaAt,capOf}=require('../src/flood.js');
const want=st=>{const L=st.L,s=seaAt(st),w={sea:s<L.basin-.2,mill:L.weigh>=L.market?'weigh':'market',bleach:L.market<=L.hosp+.3?'market':'hosp',orch:L.weigh<=L.bleach?'weigh':'bleach'};return w};
function play(n,o,kind,r){const st=floodNew(n,o);let next=2;while(!st.done){floodStep(st,.05);if(kind==='asleep'||st.t<next)continue;
  const w=want(st),gs=st.N.gates;
  if(kind==='random'){const g=gs[Math.floor(r()*gs.length)];st.gate[g]=g==='sea'?!st.gate.sea:st.gate[g]===({mill:'weigh',bleach:'market',orch:'weigh'})[g]?({mill:'market',bleach:'hosp',orch:'bleach'})[g]:({mill:'weigh',bleach:'market',orch:'weigh'})[g];next=st.t+3;continue}
  // a person notices one thing at a time, and is sometimes wrong
  const gap=kind==='quick'?1.6:kind==='steady'?3:5;next=st.t+gap*(.7+r()*.6);if(r()<.12)continue;
  const bad=Object.keys(st.L).filter(k=>st.L[k]>capOf(st,k)-.2&&!st.flood.includes(k));if(bad.length&&st.bags&&r()<.7){sandbag(st,bad[0]);continue}
  const g=gs.filter(g=>st.gate[g]!==w[g]).sort((a,b)=>(b==='sea')-(a==='sea'));if(g.length)st.gate[g[0]]=w[g[0]]}
 return st}
const rng=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
const all=['mill','orch','bleach','sea','bell'];
for(const n of[1,2,5])for(const[name,o]of n===5?[['no keys, crates loose',{held:[],crates:1,bags:3}],['two keys',{held:['mill','bleach'],crates:1,bags:3}],['every key',{held:all,bags:3}]]:[['no keys',{held:[],bags:n===2?2:0}],['mill key',{held:['mill'],bags:n===2?2:0}]])
 for(const kind of['asleep','random','slow','steady','quick']){const c={},lost={};const R=400;for(let i=1;i<=R;i++){const st=play(n,o,kind,rng(i*7919));c[st.flood.length]=(c[st.flood.length]||0)+1;st.flood.forEach(k=>lost[k]=(lost[k]||0)+1)}
  console.log(`night ${n}`,name.padEnd(22),kind.padEnd(7),Object.entries(c).map(([k,v])=>`${k} lost ${Math.round(v/R*100)}%`).join(', ').padEnd(58),Object.entries(lost).map(([k,v])=>k+' '+Math.round(v/R*100)).join(' '))}
