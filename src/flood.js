// The night watch. The basin only floods if the sea gets in; when it is full, the houses behind it back up instead.
// Pure rules in real time, no drawing, so tools/flood-check.js can play thousands of nights.
// Levels are in bricks. Five is the doorstep. Water that stays over the doorstep for a few seconds takes the place.
const FLOOD={cap:5,grace:4,places:['orch','weigh','bleach','market','hosp','basin'],
 nights:{
  1:{T:45,gates:['sea','mill'],start:{orch:1,weigh:2,bleach:1,market:2,hosp:1,basin:3},rain:[[0,.5],[.3,1],[.7,1],[1,.3]],wet:{orch:.03,weigh:.2,bleach:.05,market:.1,hosp:.03},
     sea:[[0,1],[.16,1.6],[.36,6.6],[.62,6.6],[.8,1.5],[1,.8]],meddle:[[.47,'sea',true]]},
  2:{T:50,gates:['sea','mill','bleach'],start:{orch:1,weigh:1.5,bleach:2,market:2,hosp:1,basin:2.5},rain:[[0,.6],[.3,1.1],[.7,1],[1,.4]],wet:{orch:.03,weigh:.19,bleach:.13,market:.05,hosp:.02},
     sea:[[0,5.8],[.14,5.8],[.32,1],[.52,1],[.7,6.6],[1,6.6]],meddle:[[.24,'bleach','market'],[.5,'bleach','market'],[.78,'sea',true]]},
  5:{T:100,gates:['sea','mill','bleach','orch'],start:{orch:1.5,weigh:2,bleach:1.5,market:2,hosp:1.5,basin:3},rain:[[0,.5],[.2,.9],[.45,1.25],[.65,1.35],[.85,.9],[1,.3]],wet:{orch:.16,weigh:.13,bleach:.09,market:.05,hosp:.02},
     sea:[[0,.8],[.17,1.2],[.29,6.4],[.42,6.8],[.52,1.4],[.62,1.2],[.72,6.9],[.86,7],[.95,1.5],[1,1]],meddle:[[.14,'bleach','market'],[.33,'sea',true],[.38,'bleach','market'],[.56,'bleach','market'],[.76,'sea',true],[.8,'bleach','market']]}
 }};
const curve=(c,x)=>{for(let i=1;i<c.length;i++)if(x<=c[i][0]){const[a,p]=c[i-1],[b,q]=c[i],u=(x-a)/(b-a);return p+(q-p)*(u*u*(3-2*u))}return c[c.length-1][1]};
function floodNew(n,o={}){const N=FLOOD.nights[n],L={...N.start};(o.weak||[]).forEach(k=>L[k]+=.8);return{n,N,t:0,L,gate:{sea:false,mill:'weigh',bleach:'market',orch:'weigh'},held:o.held||[],bags:o.bags||0,meddled:0,over:{},flood:[],why:{},by:{},flow:{},done:false,
  plan:N.meddle.filter(m=>!(o.held||[]).includes(m[1])&&!(m[1]==='sea'&&n===5&&!o.crates&&m[0]>.5))}}
const seaAt=st=>curve(st.N.sea,Math.min(1,st.t/st.N.T)),rainAt=st=>curve(st.N.rain,Math.min(1,st.t/st.N.T));
const capOf=(st,k)=>k==='orch'&&st.held.includes('orch')?FLOOD.cap+2:FLOOD.cap;
function floodStep(st,dt){const ev=[],L=st.L,N=st.N,f=st.flow={},g=st.gate;st.t+=dt;const x=st.t/N.T,rain=rainAt(st),sea=seaAt(st);
  while(st.plan.length&&st.plan[0][0]<=x){const[at,k,v]=st.plan.shift();if(g[k]!==v){g[k]=v;st.by[k]='heron';st.meddled++;ev.push({meddle:k})}}
  for(const k in N.wet)L[k]+=N.wet[k]*rain*dt;
  const mv=(e,a,b,r)=>{const room=st.flood.includes(b)?0:1,q=Math.min(L[a],r*dt*room);L[a]-=q;L[b]+=q;if(q>0)f[e]=q/dt};
  const pull=st.held.includes('mill')?.5:.34,q=Math.min(L[g.mill],pull*dt);L[g.mill]-=q;f.e1=-q/dt;if(g.mill==='market')f.e5=-q/dt;
  if(N.gates.includes('orch'))mv(g.orch==='weigh'?'e2':'e3','orch',g.orch,.32);else{mv('e2','orch','weigh',.06);mv('e3','orch','bleach',.06)}
  if(N.gates.includes('bleach'))mv(g.bleach==='market'?'e6':'e7','bleach',g.bleach,.34);else{mv('e6','bleach','market',.08);mv('e7','bleach','hosp',.05)}
  if(g.mill!=='market')mv('e5','weigh','market',.1);
  const room=Math.max(0,Math.min(1,(FLOOD.cap-.3-L.basin)/1.2));mv('e8','market','basin',.24*room);mv('e9','hosp','basin',.14*room);
  if(g.sea){const q=Math.max(-.6,Math.min(1.3,(L.basin-sea)*.6))*dt;L.basin=Math.max(0,L.basin-q);f.e10=q/dt}
  for(const k of FLOOD.places){const c=capOf(st,k);if(st.flood.includes(k)){L[k]=Math.min(L[k],c+1);continue}
    if(L[k]>c){if(!st.over[k])ev.push({brim:k});st.over[k]=(st.over[k]||0)+dt;L[k]-=.22*dt;if(st.over[k]>FLOOD.grace){st.why[k]={gate:{...g},by:{...st.by},full:L.basin>FLOOD.cap-1.2,down:[...st.flood]};st.flood.push(k);ev.push({flood:k})}L[k]=Math.min(L[k],c+1)}else if(st.over[k])st.over[k]=Math.max(0,st.over[k]-dt*2)}
  if(st.t>=N.T){st.done=true;ev.push({dawn:1})}return ev}
function sandbag(st,k){if(!st.bags||st.flood.includes(k))return false;st.bags--;st.L[k]=Math.max(0,st.L[k]-2);st.over[k]=0;return true}
if(typeof module!=='undefined')module.exports={FLOOD,floodNew,floodStep,sandbag,seaAt,capOf};
