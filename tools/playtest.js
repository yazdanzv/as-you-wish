// Plays whole games through the real interface, nights in real time. node tools/playtest.js [shots-folder]
const path=require('path');const {open}=require(process.env.PWLIB||'./browser');const F=path.resolve(__dirname,'../play.html'),out=process.argv[2];
const fails=[],only=process.argv[3];
async function run(name,o){if(only&&only!==name)return;const{b,p,errs}=await open(F,{width:1440,height:900});p.setDefaultTimeout(9000);const c=s=>p.locator(s).first().click();let n=0;const shot=async t=>{if(out)await p.screenshot({path:`${out}/${name}-${String(++n).padStart(2,'0')}-${t}.png`})};
 const see=async(pl,...it)=>{await c(`[data-go=${pl}]`);for(const i of it)await c(`[data-note="${pl}.${i}"]`);await c('.card [data-act=close]')};const canal=k=>p.locator(`[data-canal=${k}] .hit`).dispatchEvent('click');
 const nights=[];
 const night=async()=>{await c('[data-act=watch]');let shots=0,frames=await p.evaluate(()=>{window.fr=0;const f=()=>{window.fr++;requestAnimationFrame(f)};f();return performance.now()});for(;;){const q=await p.evaluate(()=>{if(N.over)return null;const s=N.st,sea=seaAt(s);return{hold:N.hold&&{gate:N.hold.gate,want:N.hold.want},g:s.gate,L:s.L,sea,x:s.t/s.N.T,gates:s.N.gates,bags:s.bags,flood:s.flood,cap:FLOOD.places.filter(k=>s.L[k]>capOf(s,k)-.3&&!s.flood.includes(k))}});if(!q)break;
   if(q.hold){if(!shots)await shot('coach');await(q.hold.gate?c(`#panel [data-gate=${q.hold.gate}]`):c('#coach [data-act=coachok]'))}
   else if(o.skill!=='asleep'){const w={sea:q.sea<q.L.basin-.2,mill:q.L.weigh>=q.L.market?'weigh':'market',bleach:q.L.market<=q.L.hosp+.3?'market':'hosp',orch:q.L.weigh<=q.L.bleach?'weigh':'bleach'};
     if(q.cap.length&&q.bags)await p.locator(`[data-bag=${q.cap[0]}]`).dispatchEvent('click');else{const g=q.gates.find(g=>q.g[g]!==w[g]);if(g)await c(`#panel [data-gate=${g}]`)}}
   if(q.x>.55&&shots<1||q.x>.9&&shots<2){shots++;await shot('night')}await p.waitForTimeout(o.skill==='quick'?900:2200)}
  const r=await p.evaluate(t=>({flood:N.st.flood,cheat:!!N.cheat,fps:Math.round(window.fr/(performance.now()-t)*1000)}),frames);nights.push(r);await shot('dawn');await c('[data-act=dawn]')};
 const eve=async k=>{await c(k==='key'?'[data-act=takekey]':k==='gift'?'[data-act=takegift]':'#panel [data-act=next]')};
 await p.fill('#who','Mira Holt');await c('[data-act=begin]');await see('basin','fish','wall');await see('weigh','board');await c('#heron');await c('[data-ask="1"]');await c('.card [data-act=close]');await c('[data-act=coachok]');
 for(const[r,k]of o.mon){await c(`[data-report="${r}"]`);await c(`[data-pair="1:${k}"]`);await c('[data-act=lay]')}await c('[data-act=evening1]');await eve(o.k[0]);await night();
 await see('church','well');await see('tan','vats');await see('orch','ditch');await see('mill','teun');await shot('tuesday');for(const k of o.pour){await canal(k);await p.waitForFunction(()=>!busy)}await shot('dye');if(o.pour.length<3)await c('[data-tool=dig]');await canal(o.dig);await shot('dug');await c('[data-act=toev2]');await eve(o.k[1]);await night();
 for(const t of['e8','e9'])await canal(t);await shot('threads');await c('[data-act=thread]');await p.waitForFunction(()=>!busy);await shot('broken');for(const[l,w]of o.ambush){await c(`[data-log=${l}]`);await canal(w);await shot('ambush');await c('[data-act=ambush]');await p.waitForFunction(()=>!busy);await p.waitForTimeout(300)}await shot('caught');await c('[data-act=toev3]');await eve(o.k[2]);
 await see('orch','basket');await see('church','stone');await see('basin','slate');await c('[data-act=petition]');for(const s of o.strike)await c(`[data-sig=${s}]`);await shot('petition');await c('.card [data-act=council]');await c('[data-act=toev4]');await eve(o.k[3]);await night();
 await shot('saturday');await c(`[data-end=${o.end}]`);await shot('ending');
 const r=await p.evaluate(()=>({held:S.held.join(),wet:S.wet,flood:S.storm.flood,engine:S.engine,crates:S.crates,clean:S.council.clean,drown:S.drown,head:document.querySelector('.card h2').textContent,text:document.querySelector('.card').innerText}));
 console.log('\n##',name,JSON.stringify({...r,text:undefined}),'\n nights',JSON.stringify(nights),'\n'+r.text);if(errs.length)fails.push(name+': '+errs);
 await p.reload();await c('[data-act=resume]');await c('.card [data-act=days]');await c('[data-back="2"]');const d=await p.evaluate(()=>[S.day,S.pours.length,S.phase]);if(d.join()!=='2,0,day')fails.push(name+' going back gave '+d);
 for(const[k,v]of Object.entries(o.want))if(JSON.stringify(r[k])!==JSON.stringify(v))fails.push(`${name}: ${k} was ${JSON.stringify(r[k])}, expected ${JSON.stringify(v)}`);await b.close()}
const go=(n,o)=>run(n,o).catch(e=>fails.push(n+' stopped: '+e.message.slice(0,300)));
Promise.all([
go('good',{skill:'quick',mon:[[2,'basin.fish']],k:['key','key','key','key'],pour:['e6','e9'],dig:'e7',ambush:[['e9','e8']],strike:['griet','vos','daal'],end:'both',want:{engine:true,crates:false,flood:[],head:'Somebody goes and does it',held:'mill,bleach,sea,orch,bell'}}),
go('asleep',{skill:'asleep',mon:[[0,'basin.fish'],[1,'basin.fish'],[3,'basin.wall']],k:['none','none','none','none'],pour:['e10'],dig:'e8',ambush:[['e8','e8'],['e9','e9']],strike:['teun'],end:'both',want:{engine:false,crates:true,drown:true,head:'It keeps you dry'}}),
go('gifts',{skill:'steady',mon:[[2,'basin.wall']],k:['gift','gift','gift','gift'],pour:['e7','e6','e9'],dig:'e7',ambush:[['e8','e8'],['e8','e9']],strike:['griet','vos','daal'],end:'heron',want:{engine:true,crates:false,held:''}}),
]).then(()=>console.log(fails.length?'\nFAIL\n'+fails.join('\n'):'\nall runs passed'));
