const $=q=>document.querySelector(q),NSVG='http://www.w3.org/2000/svg';
let live=0;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wait=(ms,me=live)=>new Promise(r=>setTimeout(()=>{if(me===live)r()},ms)); // a sketch that has been left never wakes up
const baked={};
// paint something once, with the slow brush filters, and keep it as a picture
function bake(key,p,[x,y,w,h],px=2){return baked[key]=baked[key]||new Promise(done=>{const im=new Image,s=`<svg xmlns="${NSVG}" viewBox="${x} ${y} ${w} ${h}" width="${w*px}" height="${h*px}">${typeof p==='string'?p:Art.defs('k')+Art.paint(p,'k')}</svg>`;im.onload=()=>{const c=document.createElement('canvas');c.width=w*px;c.height=h*px;c.getContext('2d').drawImage(im,0,0,c.width,c.height);done({url:c.toDataURL(),box:[x,y,w,h]})};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)})}
const pic=(b,id='')=>`<image ${id?`id="${id}"`:''} href="${b.url}" x="${b.box[0]}" y="${b.box[1]}" width="${b.box[2]}" height="${b.box[3]}"/>`;
const herons=async()=>Object.fromEntries(await Promise.all(['still','look','stoop','tall'].map(async p=>[p,await bake('h-'+p,Art.heron(p),[-95,-245,190,265])])));
function snd(k){try{const a=snd.a=snd.a||new (window.AudioContext||window.webkitAudioContext)(),t=a.currentTime,tone=(f,d,v,type='sine',to)=>{const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(a.destination);o.start();o.stop(t+d)},noise=(d,v,f)=>{const b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length);const s=a.createBufferSource(),q=a.createBiquadFilter(),g=a.createGain();q.type='lowpass';q.frequency.value=f;g.gain.value=v;s.buffer=b;s.connect(q).connect(g).connect(a.destination);s.start()};
 ({tick:()=>tone(1300,.05,.03,'triangle'),good:()=>{tone(880,.12,.05,'triangle');tone(1320,.3,.04,'triangle')},bad:()=>tone(170,.35,.09,'triangle',100),splash:()=>noise(.5,.14,900),wave:()=>noise(1.8,.25,420),bell:()=>[330,661,990].forEach((f,i)=>tone(f,2-i*.5,.08/(i+1))),lift:()=>tone(240,.16,.05,'triangle',420),caught:()=>{tone(700,.1,.08,'square',300);tone(300,.3,.06,'triangle',180)},peck:()=>{tone(420,.06,.09,'square',160)}})[k]()}catch(e){}}
const view=(x,y,w,h)=>$('#st').setAttribute('viewBox',[x,y,w,h].join(' '));
const goal=t=>$('#goal').innerHTML=t;
async function voice(t,pose='look'){const h=await bake('head-'+(pose==='tall'?'tall':'look'),Art.heron(pose==='tall'?'tall':'look'),pose==='tall'?[-32,-242,110,95]:[-20,-220,110,95]);$('#voice').innerHTML=t?`<img alt="" src="${h.url}"><span>“${t}”</span>`:''}
const tell=t=>$('#voice').innerHTML=`<span>${t}</span>`;
function buttons(list){$('#btn').innerHTML='';for(const[t,f,o={}]of list){const b=document.createElement('button');b.className='b '+(o.go?'go':'');b.innerHTML=t;if(o.on!=null)b.setAttribute('aria-pressed',o.on);b.disabled=!!o.off;b.onclick=f;$('#btn').append(b)}}
function ending(h,body,list){const e=$('#end');e.innerHTML=`<h2>${h}</h2>${body}`;for(const[t,f,alt]of list){const b=document.createElement('button');b.className='b '+(alt?'':'go');b.style.marginRight='8px';b.textContent=t;b.onclick=()=>{e.style.display='none';f()};e.append(b)}e.style.display='block';e.focus()}
const at=e=>{const s=$('#st'),m=s.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);return[p.x,p.y]};
const GAMES=[],sketch=n=>GAMES.find(g=>g.name===n);
function leave(){live++;const s=$('#st');s.onpointermove=s.onpointerdown=null;s.style.cursor='';document.onkeydown=null;$('#end').style.display='none';$('#end').style.left='';$('#low').className='';buttons([]);$('#voice').innerHTML='';s.innerHTML=''}
function open(i){leave();$('#menu').style.display='none';$('#play').style.display='grid';GAMES[i].start()}
$('#back').onclick=()=>{leave();$('#play').style.display='none';$('#menu').style.display=''};
