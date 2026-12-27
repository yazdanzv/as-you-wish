// Every sentence is on the table from the start. Checks that each level can be won, that any first sentence can still lead to a win,
// and that no sentence rules the goal out for good. Add `full` to list the shortest wins.
const {LEVELS,plan,sayable}=require('../src/wish/rules.js');const full=process.argv[2];let bad=0;
for(const lv of LEVELS){const old=lv.old||[],all=sayable(lv);
 const play=n=>{const memo=new Map,next=(s,g,no)=>g.length>=n?[]:all.filter(k=>!g.includes(k)&&!no.includes(k)).map(k=>{const p=plan(lv,s,[...old,...g,k]);return p?{k,did:p.steps,at:[p.end,[...g,k],no]}:{k,did:null,at:[s,g,[...no,k]]}});
  const worth=(s,g,no)=>{const key=JSON.stringify([s,[...g].sort(),[...no].sort()]);if(!memo.has(key)){const m=lv.win(s)?[]:next(s,g,no).map(x=>[x,worth(...x.at)]);memo.set(key,lv.win(s)?{luck:1,min:0}:m.length?{luck:m.reduce((a,[,w])=>a+w.luck,0)/m.length,min:Math.min(...m.map(([x,w])=>w.min+(x.did?1:0)))}:{luck:0,min:Infinity})}return memo.get(key)};
  const from=[lv.start,[],[]];return{...worth(...from),lost:next(...from).filter(x=>worth(...x.at).min===Infinity).map(x=>x.k),next,worth,from}};
 const states=[lv.start],seen=new Set([JSON.stringify(lv.start)]);for(const s of states)for(const a of Object.values(lv.acts))if(a[1](s)){const t=a[2](s),k=JSON.stringify(t);if(!seen.has(k)){seen.add(k);states.push(t)}}const idle=all.filter(k=>states.every(s=>lv.cards[k][1](s)));
 const g=play(lv.n),free=play(all.length),faults=[g.min===Infinity&&'cannot be won',g.lost.length&&'lost at once by: '+g.lost,free.lost.length&&'goal ruled out by: '+free.lost,idle.length&&'could never matter: '+idle].filter(Boolean);bad+=faults.length;
 console.log(`${lv.id.padEnd(8)} ${all.length} sentences, ${lv.n} orders, shortest win ${g.min}. Clicking blindly wins ${Math.round(g.luck*100)}%${faults.length?'  PROBLEM '+faults.join('; '):''}`);
 if(full){const seen=new Set;(function go(at,log){if(lv.win(at[0])){seen.add(log.join('  '));return}for(const x of g.next(...at))if(x.did&&g.worth(...x.at).min===g.worth(...at).min-1)go(x.at,[...log,x.k+(x.did.length?'→'+x.did.join('+'):'·')])})(g.from,[]);seen.forEach(w=>console.log('     ',w))}}
console.log(bad?'PROBLEM':'every level can be won, from any first sentence');process.exitCode=bad?1:0;
