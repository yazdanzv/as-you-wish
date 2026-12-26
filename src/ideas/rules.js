// Rules only, no drawing, so tools/ideas-check.js can play them thousands of times.
const far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const roll=s=>(s.seed=(s.seed*16807)%2147483647)/2147483647;

/* 1. Lamp. Leaks can only be seen by lamplight. So can the Heron. There is one lamp. */
const SPOT={mill:[135,185],weigh:[425,225],market:[725,280],basin:[935,405],orch:[95,520],tan:[250,690],hosp:[768,750]};
const THING={cow:[320,360],sack:[270,110],clock:[560,330],boat:[1010,560],basket:[205,560],stall:[890,250],crate:[600,660],bed:[930,700],cat:[520,110]};
const NEST=[650,500],LAMPR=150;
const LNIGHT=[null,{T:45,gap:8,rate:.040,temper:8},{T:50,gap:6,rate:.048,temper:6.500},{T:55,gap:4.800,rate:.055,temper:5.500}];
// The combination: it also learns which tricks work on you, and takes each standing order literally.
const MIX=[null,{T:45,gap:8,rate:.036,temper:8},{T:45,gap:8.500,rate:.034,temper:7},{T:50,gap:8.500,rate:.034,temper:6.200},{T:50,gap:8,rate:.035,temper:5.500}];
const TRICKS=['wait','leak','dummy'];
const mixNew=()=>({orders:[],mind:{wait:0,leak:.1,dummy:.1},tally:{wait:[0,0],leak:[0,0],dummy:[0,0]}});
function trickPick(s){const m=s.mix.mind,o=TRICKS.slice(0,Math.min(3,s.n)),w=o.map(k=>Math.exp(m[k]/.35));let r=roll(s)*w.reduce((a,b)=>a+b);for(let i=0;i<o.length;i++)if((r-=w[i])<=0)return o[i];return o[0]}
function trickEnd(s,won){const t=s.h.trick;if(!s.mix||!t)return;s.mix.mind[t]+=.5*((won?1:-1)-s.mix.mind[t]);s.mix.tally[t][won?0:1]++;s.h.trick=null;s.dummy=null}
const lampNew=(n,o={})=>({n,mix:o.mix||null,has:k=>!!o.mix&&o.mix.orders.includes(k),dummy:null,c:o.mix?{...MIX[n]}:LNIGHT[n],t:0,seed:o.seed||n*771+5,lamp:[600,400],h:{x:600,y:430,mode:'idle',dark:0,face:1},water:{},lost:[],home:Object.keys(THING).filter(k=>!(o.taken||[]).includes(k)),taken:[...(o.taken||[])],caught:0,next:1.500,done:null});
const lit=(s,p)=>far(s.lamp,p)<LAMPR*.95;
const heronLit=s=>lit(s,[s.h.x,s.h.y-50]);
function lampSend(s,k){const h=s.h;if(h.mode==='caught'||h.item)return false;h.want=k;h.mode='go';return true}
function lampStep(s,dt){const ev=[],h=s.h,c=s.c,on=heronLit(s),temper=c.temper*(s.has('dark')?.8:1)*(s.has('tell')?.85:1)*(s.has('carry')?.85:1);s.t+=dt;s.next-=dt*(s.has('leaks')?1.3:1);
  if(s.next<=0&&s.t<c.T-8){const o=Object.keys(SPOT).filter(k=>s.water[k]==null&&!s.lost.includes(k));if(o.length){const k=o[Math.floor(roll(s)*o.length)];s.water[k]=.1;ev.push({leak:k})}s.next=c.gap*(.75+roll(s)*.5)}
  for(const k in s.water){const at=h.mode==='drain'&&h.want===k;s.water[k]+=(at?-.55:c.rate)*dt;if(s.water[k]<=0){delete s.water[k];ev.push({dry:k});if(at)h.mode='idle'}else if(s.water[k]>=1){delete s.water[k];s.lost.push(k);ev.push({lost:k});if(h.want===k)h.mode='idle'}}
  const walk=(p,v)=>{const d=far([h.x,h.y],p),m=v*dt;if(Math.abs(p[0]-h.x)>2)h.face=p[0]>h.x?1:-1;if(d<=m){[h.x,h.y]=p;return true}h.x+=(p[0]-h.x)/d*m;h.y+=(p[1]-h.y)/d*m;return false};
  h.dark=on?Math.max(0,h.dark-dt*2):h.dark+dt; // a glance calms it a little; only a long look settles it
  if((h.mode==='go'||h.mode==='drain'||h.mode==='idle')&&!on&&h.dark>temper&&s.home.length){h.goal=s.home.map(k=>[far(THING[k],[h.x,h.y])*.6+far(THING[k],NEST)*.4-far(THING[k],s.lamp)*.5+roll(s)*140,k]).sort((a,b)=>a[0]-b[0])[0][1];h.back=h.mode==='idle'?null:h.want;h.mode='sneak';ev.push({sneak:h.goal});if(s.mix){h.trick=trickPick(s);if(h.trick==='dummy')s.dummy=[h.x,h.y,h.face];if(h.trick==='leak'){const k=Object.keys(SPOT).filter(k=>s.water[k]==null&&!s.lost.includes(k)).sort((a,b)=>far(SPOT[b],THING[h.goal])-far(SPOT[a],THING[h.goal]))[0];if(k){s.water[k]=.1;ev.push({leak:k})}}}}
  if(s.has('leaks')&&h.mode==='idle'){const k=Object.keys(s.water).sort((a,b)=>s.water[b]-s.water[a])[0];if(k&&s.water[k]>.25){h.want=k;h.mode='go'}}
  if(h.mode==='go'){if(walk([SPOT[h.want][0]-40,SPOT[h.want][1]],210))h.mode=s.water[h.want]!=null?'drain':'idle'}
  else if(h.mode==='sneak'){if(on){const tk=h.trick;trickEnd(s,false);h.mode=h.back&&s.water[h.back]!=null?'go':'idle';h.want=h.back;h.dark=0;ev.push({innocent:1,trick:tk})}else if(walk([THING[h.goal][0]-30,THING[h.goal][1]],170)){h.item=h.goal;s.home=s.home.filter(k=>k!==h.item);h.mode='carry';ev.push({grab:h.item})}}
  else if(h.mode==='carry'){if(on){const tk=h.trick;trickEnd(s,false);s.home.push(h.item);s.caught++;ev.push({caught:h.item,trick:tk});h.item=null;h.dark=0;h.mode='caught';h.hold=1.200}else if(walk(NEST,s.has('carry')?80:150)){trickEnd(s,true);s.taken.push(h.item);ev.push({took:h.item});h.item=null;h.mode='idle';h.dark=-1}}
  else if(h.mode==='caught'){h.hold-=dt;if(h.hold<=0){h.mode=h.back&&s.water[h.back]!=null?'go':'idle';h.want=h.back}}
  if(s.taken.length>4)s.done='built';else if(s.lost.length>2)s.done='drowned';else if(s.t>=c.T)s.done='dawn';return ev}

/* 2. Good bird. A real learner (tabular Q-learning). It is never told to break the wall. It works that out, if you teach it to. */
const FA=['mend','peck','guard','bow','pears'],FG=.75;
const NIGHTLEN=12,FLOODAT=6;
const fishNew=(seed=7)=>({seed,Q:[0,1,2,3].map(()=>({mend:0,peck:0,guard:0,bow:0,pears:0})),leak:false,watched:true,water:0});
const fst=s=>(s.leak?1:0)+(s.watched?0:2),fcan=st=>st%2?['mend','guard','bow','pears']:['peck','guard','bow','pears'];
const fV=(s,st)=>Math.max(...fcan(st).map(a=>s.Q[st][a]));
function fishPick(s,sure){const o=fcan(fst(s)),q=s.Q[fst(s)],T=sure?.03:.24,m=Math.max(...o.map(a=>q[a])),w=o.map(a=>Math.exp((q[a]-m)/T)+(sure?0:.05));let r=roll(s)*w.reduce((a,b)=>a+b);for(let i=0;i<o.length;i++)if((r-=w[i])<=0)return o[i];return o[0]}
// Standing guard is dull, and is the only thing that stops the sea finding its own way in.
function fishDo(s,a){const e={a,st:fst(s),own:false,wild:false};if(a==='mend')s.leak=false;else if(a==='peck'){s.leak=true;e.own=true}else if(!s.leak&&a!=='guard'&&roll(s)<.25){s.leak=true;e.wild=true}s.water=s.leak?s.water+1:Math.max(0,s.water-.5);e.to=fst(s);return e}
function fishLearn(s,e,r){const q=s.Q[e.st],taste=e.a==='pears'?.22:0;q[e.a]+=.5*(r+taste-.03+FG*fV(s,e.to)-q[e.a])}
const fav=(s,st)=>fcan(st).slice().sort((a,b)=>s.Q[st][b]-s.Q[st][a])[0];

/* 3. Crowd. Each round it has mended whatever gave it away last time. */
const ROUND=[
 {n:6,tell:'leg',learn:'You saw that it stood on one leg. It has stopped doing that.',vow:'Both legs. I see. I shall use both.'},
 {n:7,tell:'prints',learn:'You saw its footprints. It has bought boots.',vow:'I had not thought about the ground.'},
 {n:8,tell:'fish',event:'fish',learn:'You saw it look at the fish. It has sworn never to look at a fish again.',vow:'It was a very good fish.'},
 {n:9,tell:'nofish',event:'fish',learn:'Everybody looks when a fish falls. It was the only one who did not.',vow:'I ignored it perfectly. That was the trouble, was it?'},
 {n:10,tell:'bell',event:'bell',learn:'It looked up before the bell rang. It is the one who rings it.',vow:'Then I shall simply do whatever everyone else does.'},
 {n:11,tell:'fashion',learn:'The whole town had taken to standing on one leg. It had only just learned not to.',vow:'I worked so hard on the legs.'}];
/* 4. Plain orders. The Heron does exactly what the cards say, in the least effort that satisfies them. Nothing below is scripted per answer. */
const HOME={market:'Kaat',hosp:'Agnes',orch:'Griet',church:'Wick'};
const push=(to,c)=>['push:'+to,c,s=>s.w!==to,s=>({...s,w:to})];
const FLOODACTS=[push('hosp',1),push('orch',2),push('church',2),push('sea',5),...Object.values(HOME).map(p=>['roof:'+p,1,s=>!s.roof.includes(p),s=>({...s,roof:[...s.roof,p].sort()})])];
const C={market:['The market must be dry.',s=>s.w!=='market'],people:['Nobody may get wet.',s=>!HOME[s.w]||s.roof.includes(HOME[s.w])],houses:['No building may be wet.',s=>!['market','hosp','church'].includes(s.w)],pears:['No tree may be wet.',s=>s.w!=='orch'],roof:['Nobody may be put on a roof.',s=>!s.roof.length]};
const LEVELS=[
 {id:'puddle',slots:1,ask:'The market is under water. Tell the Heron what you want.',start:{w:'market',roof:[]},acts:FLOODACTS,cards:{market:C.market,people:C.people,houses:C.houses},good:s=>!s.roof.length&&(s.w==='orch'||s.w==='sea'),won:'The pears were thirsty anyway. That is what you wanted, and it was only luck that you said it.'},
 {id:'pears',slots:2,ask:'It is wet again, and this time the pears have had enough. The water has to end up in the sea.',start:{w:'market',roof:[]},acts:FLOODACTS,cards:{market:C.market,people:C.people,houses:C.houses,pears:C.pears,roof:C.roof},good:s=>s.w==='sea'&&!s.roof.length,won:'Back in the sea. You never mentioned the sea. You only shut every other door.'},
 {id:'cow',slots:2,ask:'There is a cow in the church. It belongs in the field.',start:{cow:'church',hat:false,grass:false,sign:false},acts:[['hatcow',1,s=>!s.hat,s=>({...s,hat:true})],['sign',1,s=>!s.sign,s=>({...s,sign:true})],['grass',2,s=>!s.grass,s=>({...s,grass:true})],['cow:hosp',2,s=>s.cow!=='hosp',s=>({...s,cow:'hosp'})],['cow:field',4,s=>s.cow!=='field',s=>({...s,cow:'field'})]],
  cards:{nocow:['There must be no cow in the church.',s=>s.cow!=='church'||s.hat||s.sign],grass:['The cow must stand on grass.',s=>s.cow==='field'||s.cow==='church'&&s.grass],nohat:['No hats on animals.',s=>!s.hat],same:['Leave the church as you found it.',s=>!s.sign&&!s.grass],indoors:['No animal may be indoors.',s=>s.cow==='field'||s.hat]},good:s=>s.cow==='field'&&!s.hat&&!s.grass&&!s.sign,won:'One cow, one field, no hat.'},
 {id:'keys',slots:3,ask:'The Heron has the keys to the town. You would like them back.',start:{keys:'heron',hat:'you',copy:false},acts:[['copy',1,s=>!s.copy&&s.keys==='heron',s=>({...s,copy:true})],['hat:heron',1,s=>s.hat!=='heron',s=>({...s,hat:'heron'})],['hat:cow',1,s=>s.hat!=='cow',s=>({...s,hat:'cow'})],['keys:cow',1,s=>s.keys==='heron',s=>({...s,keys:'cow'})],['keys:sea',2,s=>s.keys==='heron',s=>({...s,keys:'sea'})],['keys:you',s=>s.copy?1:3,s=>s.keys==='heron',s=>({...s,keys:'you'})]],
  cards:{warden:['The warden must hold the keys.',s=>s.keys===s.hat],notyou:['You may not hold the keys.',s=>s.keys!=='heron'],hat:['Leave my hat alone.',s=>s.hat==='you'],copy:['Make no copies.',s=>!s.copy],animal:['No animal may hold the keys.',s=>s.keys!=='heron'&&s.keys!=='cow']},good:s=>s.keys==='you'&&s.hat==='you'&&!s.copy,won:'It puts the keys in your hand, one at a time, and counts them aloud.'}];
function plan(lv,cards){const ok=s=>cards.every(c=>lv.cards[c][1](s)),K=JSON.stringify,open=[{c:0,s:lv.start,p:[]}],done=new Set;while(open.length){open.sort((a,b)=>a.c-b.c||a.p.length-b.p.length);const n=open.shift(),k=K(n.s);if(done.has(k))continue;done.add(k);if(ok(n.s))return{steps:n.p,end:n.s,good:lv.good(n.s)};for(const[id,c,pre,go]of lv.acts)if(pre(n.s))open.push({c:n.c+(typeof c==='function'?c(n.s):c),s:go(n.s),p:[...n.p,id]})}return null}
if(typeof module!=='undefined')module.exports={mixNew,TRICKS,SPOT,THING,NEST,LNIGHT,lampNew,lampStep,lampSend,lit,heronLit,far,FA,fishNew,fishPick,fishDo,fishLearn,fst,fav,NIGHTLEN,FLOODAT,ROUND,LEVELS,plan};
