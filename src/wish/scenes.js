// Where everything stands in every state. Each scene is a function from state to positions; the stage moves things between them.
// A pose is {name:{a:art, x, y, k:scale, r:turn, f:flip, hide, slide}}. Order in `cast` is back to front. 'hn' is the Heron.
const G=440,far_=p=>({w:`<g opacity=".38">${p.w}</g>`,l:`<g opacity=".3">${p.l}</g>`,r:''});
const row=(xs,y,k)=>mx(...xs.map(([x,w,h,t,s])=>put(x,y,k,Art.house(w,h,t,s))));
const SKYLINE=[[-420,40,44,0,3],[-340,34,52,1,4],[-250,46,40,2,5],[1240,44,48,1,7],[1330,36,56,0,8],[1420,42,42,2,9]];
const field=mx(put(-300,G,2,Art.windmill(20)),put(1300,G,2,Art.tree(1,4)),put(1420,G,2.400,Art.tree(1,9)));
const plaque=(x,y,t)=>`<g font-family="Jacques,Baskerville,serif"><rect x="${x-t.length*8-8}" y="${y-15}" width="${t.length*16+16}" height="30" fill="#fff" stroke="${INK}" stroke-width="3"/><text x="${x}" y="${y+7}" font-size="21" text-anchor="middle" fill="${INK}">${t}</text></g>`;
const HKS=.84;
const arcade=(y=G)=>{let w='',l='';for(let i=0;i<9;i++){const x=-640+i*250;w+=pa(`M${x+34} ${y}V190Q${x+36} 92 ${x+125} 88Q${x+214} 92 ${x+216} 190V${y}Z`,PALE,'opacity=".55"');if(i%2)l+=`M${x+60} 250Q${x+125} 226 ${x+190} 250L${x+202} 292H${x+48}ZM${x+60} 292V${y}M${x+190} 292V${y}M${x+50} 372H${x+200}M${x+86} 246L${x+80} 292M${x+112} 238V292M${x+138} 238V292M${x+164} 246L${x+170} 292`;l+=`M${x} 56V120M${x-13} 120H${x+13}L${x+9} 150H${x-9}ZM${x+34} ${y}V190Q${x+36} 92 ${x+125} 88Q${x+214} 92 ${x+216} 190V${y}M${x} ${y}V200M${x-6} 200H${x+40}M${x+34} ${y-14}h-34`}return{w:pa(`M-700 -300H1700V40H-700Z`,WASH,'opacity=".45"')+w,l:`<g opacity=".55">${pa(l+'M-700 40H1700M-700 56H1700')}</g>`,r:''}};
const SCENE={
puddle:{
 back:()=>mx(far_(row(SKYLINE,G,2)),put(X1.hosp,G,2,Art.house(82,46,0,31)),put(X1.market-42,G,2,Art.house(40,46,1,21)),put(X1.market+42,G,2,Art.house(40,56,0,22)),put(X1.church+8,G,1.350,Art.church()),put(X1.orch-40,G,2,Art.pear()),put(X1.orch+44,G,2.300,Art.pear())),
 sea:[850,1],labels:[['hospital',X1.hosp],['market',X1.market],['church',X1.church],['pear trees',X1.orch]],
 cast:['agnes','kaat','wick','griet','pool','hn'],talk:['kaat',368,330],
 pose:s=>{const up=p=>s.up.includes(p),P=(p,x,top,ux)=>({a:p+'_'+(s.w===Object.keys(LIVES).find(k=>LIVES[k]===p)&&!up(p)?'sad':up(p)?'shout':s.w==='sea'&&!s.up.length?'smile':'ok'),x:up(p)?ux:x,y:up(p)?top:G+46,k:.82});
  return{agnes:P('agnes',178,G-122,120),kaat:P('kaat',372,G-139,364),wick:P('wick',590,G-98,498),griet:P('griet',800,G-84,700),pool:{a:'pool',x:s.w==='sea'?940:X1[s.w],y:s.w==='sea'?G+60:G+14,k:s.w==='sea'?.1:1,hide:s.w==='sea',slide:1},hn:{x:s.w==='market'?232:232}}},
 at:(id,s)=>{const[a,b]=id.split(':');return a==='push'?[null,X1[b]-(b==='sea'?100:70)]:[({kaat:330,agnes:90,wick:470,griet:680})[b||s.up[0]]]},from:(id,s)=>id.startsWith('push')?X1[s.w]-60:null},
queue:{wet:22,
 back:()=>mx(arcade(),put(130,G,3.200,Art.house(72,64,1,21))),
 cast:['kaat','q0','q1','q2','q3','q4','l0','l1','l2','l3','l4','hn'],talk:['kaat',178,300],
 pose:s=>{const o={kaat:{a:s.q==='gone'&&!s.bread?'kaat_sad':'kaat_wave',x:178,y:G+40,k:.95}};for(let i=0;i<5;i++){const p=s.q==='line'?{x:330+i*112,y:G+42}:s.q==='squash'?{x:318+i*25,y:G+42,kx:.55}:s.q==='stack'?{x:430,y:G+42-i*76}:{x:2100+i*90,y:G+42};o['q'+i]={a:`f${i}_${s.bread?'smile':s.q==='squash'?'sad':'ok'}`,k:s.q==='stack'?.62:.86,hide:s.q==='gone'&&!s.bread,...p};o['l'+i]={a:'loaf',x:p.x+(s.q==='squash'?14:s.q==='stack'?24:33),y:p.y-(s.q==='stack'?88:122),k:s.q==='line'?.95:.7,hide:!s.bread}}o.hn={x:905};return o},
 at:id=>({squash:[840,560],stack:[560,560],gone:[330],back:[330],serve:[260]})[id]},
cat:{wet:16,
 back:()=>mx(mk(pa('M60 40H940V440H60Z',WHITE,'opacity=".6"'),pa('M60 40V440M940 40V440M60 40H940M600 90h270M600 160h270M640 90v-34h30v34M690 90v-26h40v26M750 90v-40h26v40M800 90v-30h44v30M620 160v-30h50v30M690 160v-36h30v36M750 160v-28h60v28M110 60V250H290V60M200 60V250M110 155H290')),mk(pa('M330 330H880V356H330ZM352 356H858V470H352Z',WASH),pa('M330 330H880V356H330ZM352 356V470H858V356M480 356V470M610 356V470M740 356V470'))),
 cast:['kaat','cushion','breadb','cat','breadt','hn'],talk:['kaat',262,220],
 pose:s=>({kaat:{a:s.cat==='head'?'kaat_shout':s.cat==='cushion'?'kaat_smile':'kaat_ok',x:262,y:G+44,k:1.350},cushion:{a:'cushion',x:760,y:330,k:1.150},breadb:{a:'bread',x:500,y:330,k:1.150,hide:s.cat==='under'},breadt:{a:'bread',x:500,y:s.cat==='under'?290:330,k:1.150,hide:s.cat!=='under'},cat:{a:'cat',x:s.cat==='head'?264:s.cat==='cushion'?760:500,y:s.cat==='head'?264:s.cat==='cushion'?300:s.cat==='under'?330:286,k:1.100},hn:{x:965,y:G+24}}),
 at:id=>({under:[610],head:[600,400],cushion:[610,860],bread:[400,610]})[id]},
ham:{wet:24,
 back:()=>mx(arcade(),mk('',pa('M250 60H770M330 60v30q-14 0 -14 14M430 60v30q-14 0 -14 14M590 60v30q-14 0 -14 14M690 60v30q-14 0 -14 14')),mk(pa('M400 400H620V416H400Z',WASH),pa('M400 400H620V416H400ZM424 416V476M596 416V476'))),
 key:[270,750],cast:['baak','daal','ham','hb','hd','lb','ld','bb','bd','hn'],talk:['baak',330,290],
 pose:s=>{const m=s.ham==='half'?'smile':s.loaf||s.bucket?'sad':'shout';return{baak:{a:'baak_'+m,x:330,y:G+44,k:1.150},daal:{a:'daal_'+m,x:690,y:G+44,k:1.150},ham:{a:'ham',x:s.ham==='eaten'?860:398,y:s.ham==='eaten'?400:G-24,k:1.150,hide:s.ham!=='one'},hb:{a:'half',x:s.ham==='half'?330:490,y:s.ham==='half'?G-20:400,k:1.05,hide:s.ham!=='half'},hd:{a:'half',x:s.ham==='half'?690:530,y:s.ham==='half'?G-20:400,k:1.05,hide:s.ham!=='half'},lb:{a:'loaf',x:334,y:G-82,k:1.100,hide:!s.loaf},ld:{a:'loaf',x:694,y:G-82,k:1.100,hide:!s.loaf},bb:{a:'bucket',x:330,y:G-78,k:1.500,hide:!s.bucket},bd:{a:'bucket',x:690,y:G-78,k:1.300,hide:!s.bucket},hn:{x:900}}},
 at:id=>({loaf:[250,770],unloaf:[250,770],bucket:[250,770],unbucket:[250,770],eat:[600],uneat:[600],cut:[600]})[id]},
cow:{wet:18,top:-5,labels:[['the field',800]],
 back:()=>mx(field,mk(pa('M90 440V190L330 60L570 190V440Z',WHITE,'opacity=".8"')+pa('M60 200L330 50L600 200L570 208L330 78L90 208Z',MID),pa('M90 440V200M570 440V200M60 200L330 50L600 200L570 208L330 78L90 208ZM330 50V4M316 18H344M140 440V320Q160 280 180 320V440M480 440V320Q500 280 520 320V440'))),
 cast:['grass','wick','cow','hat','signa','signb','hn'],talk:['wick',215,326],
 pose:s=>({grass:{a:'grass',x:800,y:G+30,k:1.200},wick:{a:s.cow==='field'?'wick_smile':'wick_ok',x:212,y:G+44,k:1},cow:{a:'cow',x:s.cow==='field'?800:370,y:s.cow==='field'?G+36:G+40,k:1.250},hat:{a:'hat',x:s.hat==='cow'?(s.cow==='field'?896:466):s.hat==='heron'?0:662,y:s.hat==='cow'?G-96:s.hat==='heron'?0:G-66,k:1,on:s.hat==='heron'},signa:{a:'sign_church',x:330,y:196,k:1,hide:s.sign!=='church'},signb:{a:'sign_cowshed',x:330,y:196,k:1,hide:s.sign!=='cowshed'},hn:{x:560}}),
 post:1,at:id=>({hat:[640,520],unhat:[530,640],shed:[430],unshed:[430],field:[280,690]})[id]},
bell:{wet:14,top:-75,
 back:()=>mx(far_(row(SKYLINE,G,2)),mk(pa('M390 440V120H610V440Z',WHITE)+pa('M374 120L500 -20L626 120Z',MID)+pa('M428 300V190Q432 146 500 146T572 190V300Z',PALE),pa('M390 440V120H610V440M374 120L500 -20L626 120ZM500 -20v-34M487 -40h26M428 300V190Q432 146 500 146T572 190V300ZM500 146V176M476 440V370Q500 340 524 370V440'))),
 sea:[890,1],cast:['wick','agnes','f2','f1','bell','blanket','b0','b1','b2','b3','hn'],talk:['agnes',240,320],
 pose:s=>{const q=s.wrap||s.bell!=='tower',o={agnes:{a:'agnes_'+(q?'smile':'sad'),x:240,y:G+46,k:1},wick:{a:'wick_'+(q?'ok':'sad'),x:340,y:G+36,k:.95},f2:{a:'f2_'+(q?'smile':'sad'),x:690,y:G+40,k:.95},f1:{a:'f1_'+(q?'ok':'sad'),x:780,y:G+46,k:.95},bell:{a:'bell',x:s.bell==='sea'?942:s.bell==='away'?1300:500,y:s.bell==='sea'?G+66:s.bell==='away'?G+40:280,k:s.bell==='sea'?.62:1,r:s.bell==='sea'?-24:0,bob:s.bell==='sea',foam:s.bell==='sea',hide:s.bell==='away'},blanket:{a:'blanket',x:500,y:278,k:1.050,hide:!s.wrap},hn:{x:110}};[[240,46,1],[340,36,.95],[690,40,.95],[780,46,.95]].forEach(([x,y,k],i)=>o['b'+i]={a:'bucket',x,y:G+y-104*k,k:k*1.250,hide:!s.ears});return o},
 at:id=>({ears:[180,730],unears:[180,730],sell:[420,960],sea:[420,860],fetch:[860,420],wrap:[420]})[id]},
wedding:{wet:20,
 back:()=>mx(mk('',''),mk(pa('M-700 20H1700V440H-700Z',WHITE,'opacity=".6"')+pa('M24 440V230Q30 110 160 100T296 230V440Z',PALE),pa('M-700 20H1700M24 440V230Q30 110 160 100T296 230V440M690 270V130Q725 76 760 130V270ZM860 270V130Q895 76 930 130V270ZM690 200H760M725 104V270M860 200H930M895 104V270M385 20V440M405 20V440')),far_(put(110,G-4,1.1,Art.tree(1,9))),put(500,G+16,1.250,THINGS.arch()),put(860,G+40,.95,THINGS.pews())),
 cast:['scare','teun','wick','cow','bride','hat','hn'],talk:['bride',440,300],
 pose:s=>({scare:{a:'scare',x:s.g==='scare'?572:236,y:G+(s.g==='scare'?50:10),k:s.g==='scare'?1.050:.8},teun:{a:'teun_sleep',x:s.g==='teun'?572:800,y:s.g==='teun'?G+50:G-10,k:1.050,r:s.g==='teun'?0:82},wick:{a:'wick_ok',x:502,y:G+20,k:.9},cow:{a:'cow',x:s.g==='cow'?610:140,y:s.g==='cow'?G+52:G+24,k:1.050,f:s.g==='cow'},bride:{a:'bride_'+(s.g==='teun'?'smile':s.g==='none'?'sad':'ok'),x:424,y:G+50,k:1.050},hat:{a:'hat',x:s.g==='cow'?532:572,y:G+({teun:-104,scare:-108,cow:-66,heron:0}[s.g]||0),k:1.100,hide:!s.hat,on:s.g==='heron'},hn:{x:s.g==='heron'?596:s.g==='cow'?775:700}}),
 at:id=>({heron:[690],cow:[250,690],scare:[260,680],teun:[800,690],hat:[690]})[id]},
dark:{wet:18,top:5,
 back:()=>mx(mk(pa('M190 440V130H810V440Z',WHITE)+pa('M190 440H810V490H190Z',WASH),pa('M190 490V130M810 490V130M190 490H810M240 300V220Q264 176 288 220V300ZM712 300V220Q736 176 760 220V300ZM240 262h48M264 192V300M712 262h48M736 192V300')),far_(row(SKYLINE,G,2))),
 cast:['pews','fire','ash','f4','wick','book','stand','roof','hn'],talk:['wick',360,300],
 pose:s=>({pews:{a:'pews',x:600,y:G+18,k:1,hide:s.pews==='ash'},fire:{a:'fire',x:600,y:G-20,k:1,hide:s.pews!=='fire'},ash:{a:'ash',x:600,y:G+18,k:1,hide:s.pews!=='ash'},f4:{a:s.hug?'f4_sad':'f4_ok',x:s.hug?424:690,y:G+(s.hug?46:40),k:.9},wick:{a:'wick_'+(s.candle&&s.roof?'smile':s.pews==='fire'?'shout':s.hug?'sad':'ok'),x:352,y:G+46,k:1.050},book:{a:'book',x:354,y:G-14,k:1.1},stand:{a:'candle',x:268,y:G+36,k:1.200,hide:!s.candle},roof:{a:'roof',x:s.roof?500:1180,y:s.roof?140:G+30,k:1,r:s.roof?0:8},hn:{x:s.hug?470:880}}),
 at:id=>({off:[860,960],on:[1000,860],fire:[760],douse:[760],pews:[760],candle:[210],snuff:[210],hug:[560,470],unhug:[470,560]})[id],
 fx:(t,s)=>{const lit=!s.roof?.0:s.pews==='fire'?.1:s.candle?.3:.62;let o='';const out=!s.roof;for(let i=0;i<60;i++){const x=(i*173)%2200-600,y=(t*.55+i*131)%620-150;if(!out&&x>180&&x<820&&y>20)continue;o+=`M${x} ${y}l-7 24`}return`<path d="${o}" stroke="${MID}" stroke-width="2.500" fill="none" opacity=".7"/>`+(lit?`<path d="M192 132H808V488H192Z" fill="${INK}" opacity="${lit}"/>`:'')+(s.candle?`<circle cx="268" cy="${G-46}" r="${74+3*Math.sin(t/90)}" fill="#fff" opacity=".5"/><path d="M268 ${G-68}q-9 14 0 22q9 -8 0 -22" fill="${RED}"/>`:'')}},
boat:{
 back:()=>mx(mk(pa('M-700 440H400V480H-700Z',WASH),pa('M-700 440H400V700M-700 480H400')),far_(row([[-420,40,44,0,3],[-340,34,52,1,4],[60,44,48,1,7],[140,36,56,0,8]],G,2)),mk('',pa('M352 440v-26h16v26'))),
 sea:[402,0],cast:['boat','vos','hn'],talk:['vos',120,320],
 pose:s=>({boat:{a:'boat_'+s.hole,x:s.boat==='quay'?300:660,y:s.boat==='quay'?G-60:s.hole==='plug'?G-6:s.hole==='door'?G+58:G+32,k:1,r:s.boat==='quay'?-3:s.hole==='plug'?0:s.hole==='door'?11:7,bob:s.boat==='sea'},vos:{a:'vos_'+(s.hole==='plug'&&s.boat==='sea'?'up':'ok'),x:116,y:G+40,k:1.050},hn:{x:s.boat==='quay'?500:360,y:G+30,deep:1}}),
 at:id=>({door:[420],plug:[420],quay:[420,480],sea:[480,400]})[id]},
smile:{wet:8,
 back:()=>mx(far_(row(SKYLINE,G,2)),mk(pa('M-700 440H1700V476H-700Z',WASH),pa('M-700 476H1700M250 250Q520 330 860 250M250 250V440M860 250V440'+[0,1,2,3,4,5,6,7,8].map(i=>`M${300+i*62} ${266+Math.sin(i/8*Math.PI)*28}l14 30l14 -30`).join('')))),
 cast:['king','p0','p1','p2','p3','p4','m0','m1','m2','m3','m4','c0','c1','c2','c3','c4','hn'],talk:['king',130,300],
 pose:s=>{const o={king:{a:'king_'+(s.f==='pie'?'smile':s.f==='paint'||s.f==='buck'?'sad':'ok'),x:130,y:G+50,k:1.180,r:s.f==='flip'?26:0}};for(let i=0;i<5;i++){const x=322+i*118;o['p'+i]={a:`f${i}_${({sad:'sad',back:'back',paint:'paint',buck:'sad',flip:'sad',pie:'smile'})[s.f]}`,x,y:s.f==='flip'?G-215:G+48,k:1,r:s.f==='flip'?180:0};o['m'+i]={a:'bsmile',x,y:G-57,k:1.3,hide:s.f!=='buck'};o['c'+i]={a:'pie',x:x+38,y:G-98,k:.9,hide:s.f!=='pie'}}o.hn={x:948};return o},
 at:()=>[290,860]},
heap:{wet:6,
 back:()=>mx(far_(row([[-420,40,44,0,3],[-340,34,52,1,4],[60,44,48,1,7],[140,36,56,0,8],[240,40,46,2,9]],G,2)),mk(pa('M-700 440H740V480H-700Z',WASH),pa('M-700 440H740V700M-700 480H740'))),
 sea:[742,0],cast:['heaps','ship','cart','heap','cloth','hill','king','bk','baak','hn'],talk:['baak',420,310],
 pose:s=>({ship:{a:'ship',x:890,y:G+4,k:.95,bob:1},cart:{a:'cart',x:116,y:G+42,k:1.150},heap:{a:'heap',x:s.heap==='cart'?110:276,y:s.heap==='cart'?G+4:G+40,k:s.heap==='cart'?.62:.95,hide:s.paint||s.heap==='ship'||s.heap==='sea'},cloth:{a:'blanket',x:112,y:G-10,k:.95,hide:s.heap!=='cart'},heaps:{a:'heap',x:s.heap==='ship'?890:s.heap==='sea'?985:276,y:s.heap==='ship'?G-22:s.heap==='sea'?G+56:G+40,k:.6,hide:s.heap!=='sea',foam:s.heap==='sea',bob:1},hill:{a:'hill',x:276,y:G+40,k:1,hide:!s.paint||s.heap!=='quay'},king:{a:'king_'+(s.heap==='quay'&&!s.paint?'sad':'ok'),x:668,y:G+46,k:1.150},bk:{a:'bucket',x:668,y:G-76,k:1.350,hide:!s.bucket},baak:{a:'baak_'+(s.heap==='cart'?'smile':'shout'),x:420,y:G+50,k:1},hn:{x:540,y:G+20}}),
 at:id=>({bucket:[590],unbucket:[590],paint:[390],unpaint:[390],sea:[390,740],ship:[390,740],cart:[390,215],land:[740,400]})[id]},
keys:{wet:16,
 back:()=>mx(put(960,G,1.3,Art.windmill(20)),far_(row([[330,40,50,0,11],[420,40,42,2,12],[620,46,52,1,13],[720,40,46,0,14]],G,2))),
 sea:[80,1,-1],cast:['cow','you','hat','keys','copy','hn'],talk:['you',430,300],
 pose:s=>({you:{a:'you_'+(s.keys==='you'?'smile':s.hat!=='you'?'sad':'ok'),x:430,y:G+46,k:1.200},cow:{a:'cow',x:740,y:G+44,k:1.200},hat:{a:'hat',x:s.hat==='you'?430:s.hat==='cow'?832:0,y:s.hat==='you'?G-112:s.hat==='cow'?G-88:0,k:1.200,on:s.hat==='heron'},keys:{a:'keys',x:s.keys==='you'?466:s.keys==='cow'?806:s.keys==='sea'?20:0,y:s.keys==='you'?G-60:s.keys==='cow'?G-22:s.keys==='sea'?G+90:0,k:1,hide:s.keys==='sea',neck:s.keys==='heron'},copy:{a:'copy',x:0,y:0,k:.9,hide:!s.copy,tail:1},hn:{x:s.keys==='heron'?590:270}}),
 at:id=>({copy:[590],uncopy:[180],dive:[180],hat:[520],cowhat:[520,860],unhat:[860,520],back:[700,590],cow:[640],sea:[180],you:[340]})[id]}
};
// what a finished level leaves in its room: [art, dx, dy, scale, turn]
const KEEP={
 puddle:(s)=>[...(s.up.includes('kaat')?[['kaat_shout',0,0,.42]]:[['kaat_smile',0,0,.42]]),['broom',30,0,.42],...(s.up.length?[['bucket',-28,0,.3]]:[])],
 queue:(s,d)=>d.includes('stack')?[['f0_smile',0,0,.24],['f2_smile',0,-31,.24],['f3_smile',0,-62,.24]]:[['f0_smile',-22,0,.38],['f2_smile',16,2,.38],['loaf',40,-20,.5]],
 cat:(s,d)=>[['cushion',0,2,.5],['cat',0,-11,.5],...(d.includes('head')?[['kaat_ok',52,2,.36]]:[])],
 ham:(s)=>[['baak_smile',-24,0,.4],['daal_smile',24,0,.4],...(s.loaf?[['loaf',-24,-44,.42],['loaf',24,-44,.42]]:[['half',0,2,.4]])],
 cow:(s)=>[['wick_smile',-14,0,.42],['hat',32,0,.6]],
 bell:(s,d)=>[['bell',0,-2,.42],['blanket',0,-3,.45],...(d.includes('ears')?[['bucket',44,0,.4]]:[])],
 wedding:(s,d)=>[['bride_smile',-18,0,.4],['teun_sleep',22,0,.4],...(s.hat?[['hat',22,-54,.45]]:[]),...(d.includes('scare')?[['scare',62,0,.34]]:[])],
 dark:(s,d)=>[['wick_smile',0,0,.4],['candle',34,0,.5],...(d.includes('off')?[['roof',-10,14,.1,-14]]:[])],
 boat:()=>[['boat_plug',0,-6,.24]],
 smile:(s,d)=>[['f1_'+(d.includes('paint')?'paint':'smile'),0,0,.4],['pie',26,-20,.5]],
 heap:(s,d)=>d.includes('paint')?[['cart',-4,4,.4],['heap',-6,-8,.24],['hill',66,4,.24]]:[['cart',0,4,.44],['heap',-2,-10,.26]],
 keys:()=>[['you_smile',0,0,.44],['hat',0,-60,.46],['keys',26,-26,.42]]
};

// how many orders the water has risen by. Some orders stop it
const risen=(...stop)=>{const i=S.given.findIndex(k=>stop.includes(k));return i<0?S.given.length:i};
// water that eases to its new height instead of jumping. Cleared whenever a level starts.
let EASE={};const rise=(k,to)=>EASE[k]=EASE[k]==null?to:EASE[k]+(to-EASE[k])*.07;
const flood=(t,x0,x1,y,bottom,o=.62)=>{if(bottom-y<2)return'';const n=Math.max(2,Math.round((x1-x0)/44)),w=(x1-x0)/n;let d=`M${x0} ${bottom}V${y}`,c='';for(let i=0;i<n;i++)d+=`q${w/2} ${(i%2?1:-1)*(7+3*Math.sin(t/500+i))} ${w} 0`;for(let i=0;i<n;i+=3)c+=`M${x0+i*w+20+8*Math.sin(t/700+i)} ${y+22+(i%2)*16}q9 -8 18 0t18 0`;return`<path d="${d}V${bottom}Z" fill="${BRINE}" opacity="${o}"/>`+(bottom-y>44?`<path d="${c}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`:'')};
const spout=(t,d,w=12)=>`<path d="${d}" stroke="${MID}" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#fff" stroke-width="${w*.28}" fill="none" stroke-linecap="round" stroke-dasharray="16 22" stroke-dashoffset="${-t/6}"/>`;
Object.assign(SCENE,{
cellar:{key:[200,850],top:-60,own:1,
 back:()=>mx(mk(pa('M-700 292H1700V620H-700Z',WASH)+pa('M110 292H890V500H110Z',PALE)+pa('M110 40H890V276H110Z',WHITE),pa('M110 40H890V276H110ZM-700 276H1700M-700 292H110M890 292H1700M110 292V500H890V292H640M110 292H520M520 276V292M640 276V292M540 292V500M600 292V500M540 330h60M540 368h60M540 406h60M540 444h60M150 60V150H290V60M220 60V150M890 446H700Q676 446 676 470V500M890 476H716Q706 476 706 486V500')+bricks(-700,300,810,320,2)+bricks(890,300,810,320,2)+pa('M170 90')),mk(pa('M300 226H480V276H300Z',WASH),pa('M290 226H490V238H290ZM304 238V276M476 238V276'))),
 cast:['b0','b1','b2','kaat','plug','hn'],talk:['kaat',236,110],
 pose:s=>{const o={kaat:{a:'kaat_'+(s.w==='plug'?'smile':s.w==='shop'?s.up?'shout':'sad':'ok'),x:s.up?390:236,y:s.up?226:276,k:.92},plug:{a:'plugp',x:s.w==='plug'?610:760,y:s.w==='plug'?250:500,k:1.3,hide:s.w!=='plug',tail:0},hn:{x:s.w==='plug'?720:760,y:284}};for(let i=0;i<3;i++)o['b'+i]=s.w==='bread'?{a:'bread',x:230+i*170,y:498,k:1.15}:{a:'bread',x:i===2?400:i?446:352,y:i===2?202:228,k:.5};return o},
 at:id=>({bread:[560],shop:[650],back:[650],up:[470],down:[470],plug:[700]})[id],
 fx:(t,s)=>{const c=rise('c',s.w==='cellar'?150:0),u=rise('u',s.w==='shop'?38:0);return(c>4?flood(t,112,888,498-c,498):'')+flood(t,112,888,276-u,276,.55)+(s.w==='plug'?plaque(750,420,'to the church'):'')}},
organ:{key:[90,740],top:0,
 back:()=>mx(mk(pa('M60 20H940V440H60Z',WHITE,'opacity=".55"'),pa('M60 440V20M940 440V20M120 250V130Q150 80 180 130V250ZM820 250V130Q850 80 880 130V250ZM120 190H180M150 104V250M820 190H880M850 104V250'))),
 cast:['f0','f2','f4','pew','organ','corks','wick','pool','hn'],talk:['wick',290,310],
 pose:s=>{const m=s.w==='folk'?'sad':s.w==='drain'&&!s.cork?'smile':'ok',o={organ:{a:'organ',x:470,y:G+34,k:1},corks:{a:'corks',x:470,y:G+34,k:1,hide:!s.cork},wick:{a:'wick_'+(s.w==='wick'?'sad':s.w==='drain'&&!s.cork?'smile':'ok'),x:280,y:G+46,k:1},pew:{a:'pews',x:760,y:G+50,k:.95},pool:{a:'pool',x:s.w==='wick'?300:760,y:G+44,k:1.05,hide:!['wick','folk'].includes(s.w)},hn:{x:130}};[['f0',680],['f2',760],['f4',840]].forEach(([n,x])=>o[n]={a:n+'_'+m,x,y:G+22,k:.9});return o},
 at:id=>({cork:[240,640],uncork:[240,640],play:[330],back:[620,330],drain:[640]})[id],
 fx:(t,s)=>{if(s.w==='drain')return`<g stroke="${INK}" stroke-width="3"><ellipse cx="615" cy="${G+58}" rx="44" ry="13" fill="${BRINE}"/><path d="M593 ${G+48}v20M608 ${G+46}v24M623 ${G+46}v24M638 ${G+48}v20"/></g>`+plaque(615,G+91,'to the hospital');if(s.w!=='in')return'';let o='';for(let i=0;i<(s.cork?0:9);i++){const x=365+(i%7)*35,h=[170,210,240,262,240,210,170][i%7],u=((t/900+i*.37)%1);o+=`<circle cx="${x+4*Math.sin(t/200+i)}" cy="${G+30-h-u*46}" r="${4+5*u}" fill="none" stroke="${MID}" stroke-width="2.500" opacity="${1-u}"/>`}return o}},
leak:{top:0,wet:0,
 back:()=>mk(pa('M-700 96H1700V120H-700Z',WASH)+pa('M-700 -400H1700V96H-700Z',MID,'opacity=".5"'),pa('M-700 96H1700M-700 120H1700M140 160h110v110h-110zM195 160v110M140 215h110M750 160h110v110h-110zM805 160v110M750 215h110'+Array.from({length:24},(_,i)=>`M${-700+i*100} 96l30 -60`).join(''))),
 cast:['hole','plug','b3','b4','b5','p3','p4','p5','umb','agnes','tub','hn'],talk:['agnes',110,310],
 pose:s=>{const d=s.bed?-236:0,x=[264,500,736],o={hole:{a:'roof_'+(s.hole==='sheet'?'pillow':s.hole),x:500,y:110,k:1.1},plug:{a:s.hole==='sheet'?'blanket':'pillow',x:500,y:s.hole==='sheet'?176:138,k:s.hole==='sheet'?.72:1.35,hide:!['pillow','sheet'].includes(s.hole)},agnes:{a:'agnes_'+(s.hole==='mend'?'smile':s.hole==='pour'?'shout':'ok'),x:104,y:G+52,k:1},tub:{a:'tub',x:500,y:G+64,k:.72,hide:!s.tub},umb:{a:'umb',x:500+d-40,y:G-6,k:.9,hide:!s.umb},hn:{x:900}};
  [3,4,5].forEach((n,i)=>{const under=Math.abs(x[i]+d-500)<20,wet=under&&['drip','pour'].includes(s.hole)&&!(n===4&&s.umb);o['b'+n]={a:'cbed',x:x[i]+d,y:G+50,k:1.12,slide:1};o['p'+n]={a:['mies','cor','joop'][i]+'_'+(wet?'shout':s.hole==='mend'?'smile':'ok'),x:x[i]+d-46,y:G+20,k:.62,slide:1}});return o},
 at:id=>({umb:[620],unumb:[620],bed:[860,620],unbed:[620,860],pour:[600],untub:[620,780],tub:[780,620],pull:[600],pillow:[600],sheet:[600],mend:[600]})[id],
 fx:(t,s)=>{const land=s.umb&&!s.bed?G-156:s.tub?G-10:G-60;if(s.hole==='pour')return spout(t,`M494 124Q500 ${G-120} 496 ${land}M512 124Q516 ${G-120} 510 ${land}`,18)+(s.tub?'':flood(t,-700,1700,G+44,620,.45));if(s.hole!=='drip')return'';let o='';for(let i=0;i<3;i++){const u=(t/1100+i/3)%1,y=122+(land-122)*u*u;o+=`<path d="M500 ${y-13}q-9 14 0 18q9 -4 0 -18" fill="${MID}"/>`}return o}},
beds:{top:0,
 back:()=>mk(pa('M30 60H800V440H30Z',WHITE,'opacity=".6"')+pa('M800 60H824V440H800Z',WASH),pa('M30 440V60H824V440M800 60V440M110 110h110v120h-110zM165 110v120M110 170h110M560 110h110v120h-110zM615 110v120M560 170h110')),
 cast:['agnes','a0','a1','a2','t0','t1','t2','p0','p1','p2','hn'],talk:['agnes',90,310],
 pose:s=>{const b=s.b,P=['cor','mies','joop'],o={agnes:{a:'agnes_'+(b==='fetch'?'smile':b==='floor'?'sad':'ok'),x:86,y:G+52,k:1},hn:{x:b==='home'?700:720}};
  [0,1,2].forEach(i=>{o['a'+i]={a:'cbed',x:b==='fetch'?230+i*190:300,y:G+48,k:b==='fetch'?.9:1.1,hide:b==='cut'||i>0&&b!=='fetch'};o['t'+i]={a:'third',x:230+i*170,y:G+48,k:1.3,hide:b!=='cut'};
   const p=b==='floor'?i?{x:350+i*105,y:G+62,k:.72,f:'sad'}:{x:384,y:G-14,k:.88,r:-88,f:'ok'}:b==='pile'?{x:384,y:G-14-i*44,k:.88,r:-88,f:i===1?'shout':'sad'}:b==='home'?i?{x:800+i*66,y:G+46,k:.8,f:'smile'}:{x:384,y:G-14,k:.88,r:-88,f:'smile'}:b==='cut'?{x:230+i*170,y:G+2,k:.66,f:'shout'}:{x:300+i*190,y:G-6,k:.78,r:-88,f:'smile'};o['p'+i]={a:P[i]+'_'+p.f,x:p.x,y:p.y,k:p.k,r:p.r||0}});return o},
 at:id=>({pile:[560,480],home:[560,760],cut:[560],fetch:[860,620]})[id]},
bath:{top:0,
 back:()=>mk(pa('M40 40H960V440H40Z',PALE,'opacity=".5"'),pa('M40 440V40H960V440M700 90h150v110h-150zM775 90v110')+bricks(40,300,920,140,2)),
 cast:['fire','agnes','cor','hn','costume','blanket','o0','o1','o2','tub','kettle','spoon'],talk:['cor',470,190],
 pose:s=>({agnes:{a:'agnes_ok',x:150,y:G+50,k:1},fire:{a:'fire',x:470,y:G+60,k:.62,hide:s.warm!=='fire'},cor:{a:'cor_'+(['kettle','fire','soup'].includes(s.warm)?'smile':s.warm==='heron'?'ok':s.wrap?'sad':'shout'),x:430,y:s.warm==='fire'?G-38:G+14,k:1.1},o0:{a:'onion',x:520,y:G-76,k:1.1,hide:s.warm!=='soup',bob:1},o1:{a:'onion',x:576,y:G-70,k:.9,hide:s.warm!=='soup',bob:1,r:20},o2:{a:'onion',x:356,y:G-72,k:.9,hide:s.warm!=='soup',bob:1,r:-24},tub:{a:'tub',x:470,y:s.warm==='fire'?G+4:G+52,k:1.3},blanket:{a:'blanket',x:430,y:s.warm==='fire'?G-74:G-22,k:.92,hide:!s.wrap},spoon:{a:'spoon',x:774,y:G-112,k:1.1,hide:!['fire','soup'].includes(s.warm)},kettle:{a:'kettle',x:680,y:G+52,k:1.2,hide:s.warm!=='kettle'},costume:{a:'costume',x:0,y:0,k:HKS,feet:1,hide:!s.suit},hn:{x:s.warm==='heron'?580:830,y:s.warm==='heron'?G+30:undefined}}),
 at:id=>({wrap:[690],unwrap:[690],sit:[700],suit:[580],fire:[720],soup:[900,720],kettle:[900,720]})[id],
 fx:(t,s)=>{if(!['kettle','fire','heron','soup'].includes(s.warm))return'';let d='';for(let i=0;i<5;i++){const x=330+i*70,u=(t/2200+i*.23)%1,y=G-86-u*110;d+=`<path d="M${x} ${y}q-12 -14 0 -28t0 -28" stroke="${WASH}" stroke-width="6" fill="none" stroke-linecap="round" opacity="${(1-u)*.9}"/>`}return d}},
stairs:{top:-20,own:1,
 back:()=>mk(pa('M700 280H1700V620H700Z',WASH)+pa('M60 20H700V500H60Z',WHITE,'opacity=".5"'),pa('M60 500V20M700 280H1700M700 280V500M-700 500H700M760 180h80v100h-80zM880 180h80v100h-80zM140 80h110v110h-110zM195 80v110')+bricks(702,284,998,216,2)),
 cast:['steps','labels','bags','agnes','hn'],talk:['agnes',150,320],
 pose:s=>({steps:{a:'steps',x:s.st==='none'?500:528,y:s.st==='none'?760:s.lift?404:500,k:1,f:s.st==='down',hide:s.st==='none'},labels:{a:s.st==='down'?'labels2':'labels',x:528,y:s.lift?404:500,k:1,hide:!s.lab||s.st==='none'},bags:{a:'bags',x:420,y:462,k:.8,hide:!s.bags},agnes:{a:'agnes_'+(s.bags?'smile':s.ag==='up'?'ok':s.st==='none'?'shout':'sad'),x:s.ag==='up'||s.bags?820:150,y:s.ag==='up'||s.bags?282:496,k:.9},hn:{x:s.ag==='up'?250:270,y:504}}),
 at:id=>({saw:[330],turn:[330],up:[330],lift:[330],unlift:[330],lab:[330],unlab:[330],carry:[200,300],uncarry:[300,200],bags:[320]})[id],
 fx:(t,s)=>flood(t,62,s.bags?412:s.st==='down'?356:s.st==='up'&&!s.lift?430:700,500-rise('w',s.bags?66:s.st==='up'?78+5*Math.sin(t/900):66),500,.5)},
eel:{top:0,
 back:()=>mk(pa('M-60 40H760V440H-60Z',WHITE,'opacity=".5"'),pa('M-60 440V40H760V440M80 90h110v110h-110zM135 90v110M80 145h110')),
 sea:[800,1],labels:[['the canal',890]],cast:['bed','agnes','grate','eel','pan','hn'],talk:['agnes',170,310],
 pose:s=>({bed:{a:'cbed',x:320,y:G+44,k:1.05},agnes:{a:'agnes_'+(s.eel==='canal'?'smile':s.eel==='pocket'?'shout':s.eel==='soup'?'sad':'ok'),x:166,y:G+50,k:1.05},pan:{a:'pan',x:695,y:G+4,k:.95},grate:{a:'gap',x:475,y:G+66,k:.62,ky:1},eel:{a:'eel',x:({drain:475,deep:475,bed:310,pocket:192,soup:695,canal:890})[s.eel],y:({drain:G+44,deep:G+110,bed:G-6,pocket:G-16,soup:G-36,canal:G+44})[s.eel],k:({drain:.8,deep:.3,bed:.95,pocket:.42,soup:.7,canal:.9})[s.eel],r:s.eel==='drain'?-70:s.eel==='pocket'?-80:0,hide:s.eel==='deep'||s.eel==='pocket',bob:s.eel==='canal',foam:s.eel==='canal'},hn:{x:565}}),
 at:(id,s)=>({deep:[550],bed:[550,400],pocket:[550,260],soup:[550,615],canal:[550,790]})[id],
 fx:(t,s)=>flood(t,-58,798,G+rise('w',s.eel==='canal'?140:26),620,.5)+(s.eel==='pocket'?`<path d="M172 ${G-34}h40v34q-20 14 -40 0Z" fill="${MID}" stroke="${INK}" stroke-width="3"/><path d="M182 ${G-14+3*Math.sin(t/160)}q8 -10 20 -3" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`:'')+(s.eel==='canal'?plaque(475,G+95,'to the harbour'):'')},
nets:{top:-20,
 back:()=>mx(far_(row([[-420,40,44,0,3],[-340,34,52,1,4],[60,44,48,1,7]],G-70,2)),mk(pa('M-700 370H250V620H-700Z',WASH)+pa('M250 440Q500 440 720 520V620H250Z',WHITE,'opacity=".8"'),pa('M-700 370H250V500M250 440Q500 440 720 520M300 470h.5M380 482h.5M460 480h.5M520 500h.5M340 500h.5M430 512h.5')+bricks(-700,378,950,130,2))),
 sea:[700,1],cast:['moon','cover','clockp','stick','vos','nets','crab','hn'],talk:['vos',90,210],
 pose:s=>({moon:{a:'moon',x:800,y:116,k:1},cover:{a:'blanket',x:800,y:172,k:1.05,hide:!s.moon},clockp:{a:'clockp',x:190,y:370,k:.85},stick:{a:'stick',x:190,y:370,k:.85,hide:!s.clock},vos:{a:'vos_'+(s.nets==='quay'?'smile':s.nets==='vos'?'sad':'shout'),x:86,y:374,k:1},nets:{a:'nets',x:({beach:480,sea:870,vos:88,quay:20,post:190})[s.nets],y:({beach:G+66,sea:G+100,vos:346,quay:384,post:236})[s.nets],k:({beach:1,sea:.8,vos:.95,quay:.8,post:.85})[s.nets],bob:s.nets==='sea',foam:s.nets==='sea'},crab:{a:'crab',x:150,y:366,k:.9,hide:s.nets!=='quay'},hn:{x:s.nets==='beach'?330:340}}),
 at:id=>({clock:[290],unclock:[290],moon:[700],unmoon:[700],sea:[400,690],beach:[690,400],vos:[400,290],post:[400,290],quay:[400,290]})[id],
 fx:(t,s)=>flood(t,252,712,rise('w',512-risen('tide','dry')*20),620,.6)+(s.moon?`<rect x="-900" y="-400" width="2800" height="1100" fill="${INK}" opacity="${rise('d',.42)}"/>`:(EASE.d=0,''))},
pump:{top:-10,
 back:()=>mx(far_(row([[-420,40,44,0,3],[-340,34,52,1,4],[-200,44,48,1,7],[-60,36,56,0,8]],G,2)),mk(pa('M280 454H770V620H280Z',BRINE)+pa('M770 190H850V620H770Z',WASH)+pa('M850 260H1700V620H850Z',BRINE),pa('M280 440V620M770 190H850V620M770 190V620M850 260q20 -10 40 0t40 0t40 0t40 0t40 0t40 0')+bricks(770,190,80,360)+pa('M790 452V398Q810 380 830 398V452Z',WASH)+pa('M330 500q9 -8 18 0t18 0M430 540q9 -8 18 0t18 0M640 500q9 -8 18 0t18 0M560 545q9 -8 18 0t18 0','none','stroke="#fff"')+pa('M900 330q9 -8 18 0t18 0M900 420q9 -8 18 0t18 0','none','stroke="#fff"'))),
 cast:['ship','r0','r1','baak','cart','pump','hn'],talk:['baak',60,300],
 pose:s=>({ship:{a:'ship',x:s.p==='sea'?520:640,y:s.p==='ship'?G+50:G+8,k:.72,r:s.p==='ship'?9:0,bob:s.boats,hide:!s.boats},r0:{a:'rowb',x:s.boats?370:-60,y:s.boats?G+42:G+40,k:.72,bob:s.boats,hide:!s.boats},r1:{a:'rowb',x:s.boats?460:-120,y:G+66,k:.66,bob:s.boats,hide:!s.boats},baak:{a:'baak_'+(s.p==='sea'?'smile':s.p==='off'?'shout':'sad'),x:56,y:G+50,k:1},cart:{a:'cart',x:s.cart?-420:170,y:G+46,k:.9,hide:!s.cart},pump:{a:'pump',x:s.cart?-420:206,y:s.cart?G+18:G+34,k:1},hn:{x:s.p==='sea'?700:140,y:s.p==='sea'?G+58:G+60}}),
 at:id=>({cart:[290,120],uncart:[60,200],row:[260,60],unrow:[60,260],back:[150],ship:[150],sea:[150,700]})[id],
 fx:(t,s)=>s.cart?'':s.p==='back'?spout(t,`M150 ${G+16}Q60 ${G-20} -10 ${G+48}`)+flood(t,-700,278,G+34,620,.5):s.p==='ship'?spout(t,`M240 ${G-10}Q420 ${G-240} 620 ${G-60}`):s.p==='sea'?spout(t,`M240 ${G-10}Q400 ${G-60} 660 ${G-160}Q760 160 830 160Q900 170 910 256`):''},
finger:{top:-40,wet:14,
 back:()=>mx(far_(put(120,G,2.2,Art.house(52,44,2,5))),mk(pa('M620 -10H760V620H620Z',WASH)+pa('M760 40H1700V620H760Z',BRINE),pa('M620 620V-10H760V620M760 40q20 -10 40 0t40 0t40 0t40 0t40 0t40 0t40 0')+bricks(620,-10,140,560)+pa('M800 140q9 -8 18 0t18 0M880 220q9 -8 18 0t18 0M810 320q9 -8 18 0t18 0M900 400q9 -8 18 0t18 0','none','stroke="#fff"'))),
 cast:['gap','holep','brickp','daal','chunk','wick','hn'],talk:['daal',540,290],
 pose:s=>{const h=s.h,home=h!=='daal';return{gap:{a:'gap',x:668,y:408,k:1,hide:h!=='cut'},holep:{a:'holep',x:634,y:396,k:1,hide:['cut','brick'].includes(h)},brickp:{a:'brickp',x:642,y:396,k:1.1,hide:h!=='brick'},daal:{a:'daal_'+(h==='cut'?'sad':home?'smile':'sad'),x:home?220:572,y:G+50,k:1.05},chunk:{a:'chunk',x:284,y:408,k:.95,hide:h!=='cut'},wick:{a:'wick_sad',x:h==='wick'?576:60,y:G+50,k:1.05,hide:h!=='wick'},hn:{x:h==='beak'?561:420,y:h==='beak'?G+108:undefined,p:h==='beak'?'look':'tall'}}},
 at:id=>({cut:[500,330],go:[500],wick:[160,500],beak:[561],brick:[500]})[id],
 fx:(t,s)=>s.h==='open'?spout(t,`M630 396Q540 380 470 ${G+56}`):s.h==='cut'?spout(t,`M640 380Q520 370 430 ${G+52}M640 420Q540 420 470 ${G+56}`,30):s.h==='daal'?`<path d="M588 398H624" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`:s.h==='wick'?`<path d="M592 398H624" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`:''},
bail:{top:0,wet:20,
 back:()=>mx(far_(mx(put(60,G,2.4,Art.windmill(20)),put(660,G,1.6,Art.tree(1,4)))),mk(pa('M-700 440H760V620H-700Z',WASH,'opacity=".6"'),bricks(-700,440,1460,180,2))),
 sea:[762,0],cast:['cow','griet','f0','f2','vos','vat','m0','m1','m2','fa','fb','hn'],talk:['griet',250,300],
 pose:s=>{const w=s.w,o={cow:{a:'cow',x:110,y:G+40,k:w==='cow'?1.55:.95},griet:{a:'griet_'+(w==='fish'?'smile':w==='folk'?'sad':'ok'),x:250,y:G+48,k:1},vos:{a:'vos_'+(w==='vos'?'sad':'ok'),x:690,y:G+44,k:w==='vos'?1.15:1,kx:w==='vos'?1.4:1},vat:{a:w==='fish'?'vat0':'vat',x:430,y:G+58,k:1.05},fa:{a:'fishy',x:860,y:G+70,k:1.1,bob:1,foam:1},fb:{a:'fishy',x:940,y:G+96,k:.8,bob:1,foam:1,f:1},hn:{x:w==='feet'?430:570,y:w==='feet'?G+22:undefined}};[['f0',600],['f2',330]].forEach(([n,x])=>o[n]={a:n+'_'+(w==='folk'?'sad':w==='fish'?'smile':'ok'),x,y:G+34,k:.9});[250,600,330].forEach((x,i)=>o['m'+i]={a:'mug',x:x+16,y:G-26,k:1.2,hide:w!=='folk'});return o},
 at:id=>({sea:[540,730],feet:[430],folk:[520],cow:[520,250],vos:[520,620],fish:[520,730]})[id]},
door:{top:-60,own:1,
 back:()=>mk(pa('M-700 -20H1700V500H-700Z',WASH)+pa('M-700 500H1700V620H-700Z',PALE)+pa('M200 130h130v120h-130z',MID)+pa('M800 500V210H940V500Z',PALE),pa('M-700 500H1700M200 130h130v120h-130zM265 130v120M200 190h130M190 256h150M790 210H950M800 210V500M940 210V500M830 500V380Q870 350 910 380V500')+bricks(-700,-20,1700,520,2)+bricks(1000,-20,700,520,2)),
 cast:['you','hat','dopen','dshut','dgone','pillow','w0','ww','wf','whb','hatw','beardw','hn'],talk:['you',120,310],
 pose:s=>{const w=s.way,d=s.door,main=d!=='shut',at=main?[660,506,1]:w==='window'?[268,262,.62]:w==='flue'?[870,512,.62]:w==='box'?[590,512,.42]:null,vis=!!at&&(main||w),[x,y,k]=at||[560,506,.4];
  return{you:{a:'you_'+(d==='shut'&&!w?'smile':d==='gone'?'shout':'sad'),x:112,y:504,k:1.05},hat:{a:'hat',x:112,y:366,k:1.05,hide:s.hat},dopen:{a:'dopen',x:500,y:500,k:1.25,hide:d!=='open'},dshut:{a:'dshut',x:500,y:500,k:1.25,hide:d!=='shut'},dgone:{a:'dgone',x:500,y:500,k:1.25,hide:d!=='gone'},pillow:{a:'pillow',x:d==='open'?396:500,y:d==='open'?400:352,k:d==='open'?.8:1.1,hide:!s.soft||d==='gone'},w0:{a:'wavey',x,y,k,hide:!vis,bob:1},ww:{a:'wavey',x:268,y:262,k:.6,hide:!(main&&w==='window'),bob:1},wf:{a:'wavey',x:870,y:512,k:.6,hide:!(main&&w==='flue'),bob:1},whb:{a:'wavey',x:590,y:512,k:.4,hide:!(main&&w==='box')},hatw:{a:'hat',x:x-24*k,y:y-126*k,k:1.25*Math.max(.6,k),hide:!s.hat||!vis,r:-8},beardw:{a:'beardp',x:x+58*k,y:y-64*k,k:Math.max(.6,k),hide:!s.beard||!vis},hn:{x:d==='shut'?700:330,y:508}}},
 at:id=>({hat:[760,720],unhat:[720],beard:[720],unbeard:[720],gone:[360],hang:[360],window:[360],box:[640],flue:[780],close:[400],soft:[380],shut:[640]})[id],
 fx:(t,s)=>(s.way==='window'?`<path d="M200 130l-62 -16v152l62 -16Z" fill="${GLAZE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`:'')+(s.way==='box'?spout(t,'M500 402Q560 410 578 506',7):'')+flood(t,-700,1700,500-rise('w',s.door==='shut'&&!s.way?0:s.door==='shut'?20:44),500,.55)}
});
Object.assign(KEEP,{
 cellar:s=>[['bread',-20,0,.42],['plugp',50,0,.8]],
 organ:(s,d)=>[['organ',0,0,.3],...(d.includes('cork')?[['corks',0,0,.3]]:[])],
 leak:(s,d)=>[['cbed',0,0,.5],['cor_smile',-18,-12,.3],...(s.umb?[['umb',-18,-14,.38]]:[])],
 beds:()=>[['cbed',-74,0,.32],['cbed',-4,0,.32],['cbed',66,0,.32],['cor_smile',-87,-8,.21],['mies_smile',-17,-8,.21],['joop_smile',53,-8,.21]],
 bath:(s,d)=>[['cor_smile',0,-14,.44],['tub',4,0,.46],...(d.includes('sit')?[['costume',84,24,.5]]:[])],
 stairs:(s)=>[['steps',10,0,.3],['bags',-34,-6,.34],...(s.ag==='up'?[['agnes_smile',44,-62,.26]]:[])],
 eel:(s,d)=>[['eel',0,-4,.6],...(d.includes('bed')?[['pillow',-46,0,.6]]:[])],
 nets:(s,d)=>[['nets',0,0,.5],...(d.includes('moon')?[['moon',60,-44,.4]]:[])],
 pump:(s,d)=>[['pump',0,0,.5],...(d.includes('row')?[['rowb',62,-4,.4]]:[])],
 finger:(s,d)=>[['daal_up',0,0,.46],['brickp',40,-12,.8],...(d.includes('cut')?[['chunk',-50,-20,.42]]:[])],
 bail:(s,d)=>[['fishy',-22,-20,.8],['fishy',36,-14,.6],...(d.includes('folk')?[['mug',4,2,.9]]:[])],
 door:(s)=>[['dshut',0,2,.42],['pillow',0,-38,.42],...(s.hat?[['hat',52,0,.6]]:[])]
});

// the levels added with the roads
const DN=()=>typeof S==='undefined'||!S?0:S.given.length;
Object.assign(SCENE,{
dough:{wet:12,
 back:()=>mk(pa('M20 40H980V440H20Z',WHITE,'opacity=".55"')+pa('M90 100h130v130h-130z',MID,'opacity=".5"')+pa('M290 200H360V440H290Z',WASH,'opacity=".7"'),pa('M20 440V40H980V440M90 100h130v130h-130zM155 100v130M90 165h130M290 440V200H360V440M312 330h26v8h-26zM430 120h230M430 124v16M660 124v16M450 120v-26h34v26M500 120v-34h26v34M546 120v-22h40v22M606 120v-30h30v30')),
 cast:['oven','kaat','bigb','bed','bowl','dough','d0','d1','d2','d3','d4','d5','hn'],talk:['kaat',250,300],
 pose:s=>{const d=s.d,n=DN(),o={oven:{a:'oven',x:830,y:G+44,k:1.05},kaat:{a:'kaat_'+({oven:'smile',bowl:'shout',sat:'ok',small:'shout',out:'ok',bed:'ok'})[d],x:250,y:G+46,k:1.05},bigb:{a:'bigloaf',x:830,y:G+4,k:.98,hide:d!=='oven'},bed:{a:'cbed',x:520,y:G+48,k:1.3,hide:d!=='bed'},bowl:{a:'bowl',x:520,y:G+46,k:1.25,hide:d==='bed'},dough:{a:'dough',x:({bowl:520,sat:520,out:152,bed:556,oven:830})[d]||520,y:({bowl:G,sat:G+10,out:236,bed:G-12,oven:G})[d]||G,k:({bowl:1.45+n*.22,sat:1.9,out:1,bed:1.25,oven:.6})[d]||1,kx:d==='sat'?1.35:1,hide:['small','oven'].includes(d)},hn:{x:d==='sat'?520:d==='oven'?660:d==='small'?730:690,y:d==='sat'?G-72:undefined}};
  for(let i=0;i<6;i++)o['d'+i]={a:'dough',x:d==='out'?326+i*3:380+(i%3)*110,y:d==='out'?G+44-i*3:G+50-(i>2?70:0),k:d==='out'?.32:.62+n*.05,hide:d!=='small'};return o},
 at:id=>({sat:[600],small:[640],out:[600,250],bed:[640],oven:[640,680]})[id]},
cross:{top:0,own:1,
 back:()=>mx(far_(mx(row([[-260,46,50,0,3],[-150,40,44,1,4]],G,2.2),put(1180,G,2,Art.pear()),put(1300,G,2.3,Art.pear()),put(900,G,1.7,Art.church()))),mk(pa('M-700 440H330V620H-700ZM670 440H1700V620H670Z',PALE)+pa('M330 440V620H670V440Z',SEA),pa('M-700 440H330V620M1700 440H670V620','none','stroke-width="4"')+pa('M330 470H280M330 510H300M330 550H270M670 470H720M670 510H700M670 550H730'))),
 cast:['cow','brg','stones','post','griet','ba','bb','pears','hn'],talk:['griet',215,300],
 pose:s=>{const over=['up','cow'].includes(s.b)||s.g==='there',gx=over?800:215,gy=G+20-(s.buck?26:0);return{cow:{a:'cow',x:488,y:s.b==='cow'?G+76:G+130,k:1.9,hide:s.b!=='cow'},brg:{a:'brg',x:s.b==='gone'?900:500,y:s.b==='up'?G+2:s.b==='gone'?G+26:G+78,k:s.b==='gone'?.72:1.06,r:s.b==='gone'?-7:0,hide:s.b==='cow'},stones:{a:'stones',x:500,y:G+2,k:1.06,hide:s.b!=='up'},post:{a:s.sign?'post_there':'post_here',x:72,y:G+14,k:.88},griet:{a:'griet_'+(s.b==='up'?'smile':s.g==='there'?'shout':s.sign||s.buck?'sad':'ok'),x:gx,y:gy,k:1.05},ba:{a:'bucket',x:gx-15,y:G+24,k:.72,hide:!s.buck},bb:{a:'bucket',x:gx+17,y:G+24,k:.72,hide:!s.buck},pears:{a:'pears',x:s.b==='up'?868:138,y:G+24,k:.9},hn:{x:s.b==='up'?940:s.g==='there'?296:300,y:G+22}}},
 at:id=>({sign:[160],unsign:[160],buck:[285],unbuck:[285],throw:[285],back:[285],gone:[300],cow:[300],up:[300]})[id],
 fx:(t,s)=>`<ellipse cx="215" cy="${G+24}" rx="70" ry="11" fill="${BRINE}" opacity=".7"/>`+flood(t,333,667,G+(s.b==='up'?rise('c',34):rise('c',8-DN()*3)),620,.62)},
post:{wet:14,
 back:()=>mx(far_(mx(put(1130,G,2,Art.tree(1,4)),put(-120,G,2.2,Art.tree(1,9)))),...[380,600,820].map((x,i)=>mk(pa(`M${x-100} 440V${120-i%2*24}H${x+100}V440Z`,i%2?WASH:PALE,'opacity=".8"')+pa(`M${x-118} ${122-i%2*24}L${x} ${16-i%2*20}L${x+118} ${122-i%2*24}Z`,MID)+pa(`M${x-44} 440V262H${x+44}V440Z`,WHITE),pa(`M${x-100} 440V${120-i%2*24}M${x+100} 440V${120-i%2*24}M${x-118} ${122-i%2*24}L${x} ${16-i%2*20}L${x+118} ${122-i%2*24}ZM${x-44} 440V262H${x+44}V440M${x-80} 150h48v50h-48zM${x-56} 150v50M${x+32} 150h48v50h-48zM${x+56} 150v50`)))),
 cast:['n0','n1','n2','f0','f2','f4','pim','bag','l1','l2','l3','s0','s1','s2','hn'],talk:['pim',170,300],
 pose:s=>{const X=[380,600,820],w=s.l,sw=w==='swap',o={pim:{a:'pim_'+(w==='right'?'smile':w==='tear'||w==='read'?'sad':w==='bag'?'shout':'ok'),x:170,y:G+48,k:1.05},bag:{a:'bag',x:236,y:G+52,k:1.2},hn:{x:w==='read'?490:w==='bag'?940:960}};
  X.forEach((x,i)=>{o['n'+i]={a:'num'+(sw?(i+1)%3+1:i+1),x,y:232,k:1.05};o['f'+i*2]={a:`f${i*2}_`+(w==='right'?'smile':w==='bag'?'ok':w==='one'&&!i?'smile':w==='one'||w==='tear'||sw||(w==='read'&&i===2)?'sad':'ok'),x,y:G+18,k:.92};o['s'+i]={a:'scrap',x:x+26,y:G-34,k:1.2,hide:w!=='tear'}});
  [0,1,2].forEach(i=>{const at=w==='right'?[X[i]+22,G-40]:sw?[X[(i+2)%3]+22,G-40]:w==='one'?[402,G-28-i*22]:w==='read'?[470+i*26,G-60-i*4]:[222+i*14,G+8-i*9];o['l'+(i+1)]={a:'letter'+(i+1),x:at[0],y:at[1],k:w==='bag'?.95:1.25,r:w==='bag'?i*9-9:0,hide:w==='tear'}});return o},
 at:id=>({mend:[300],one:[270,470],tear:[270,900],swap:[270,900],read:[270,490],right:[270,900]})[id]},
lamp:{top:-20,
 back:()=>mx(far_(row([[-420,40,44,0,3],[-340,34,52,1,4],[-230,44,48,1,7]],G,2)),mk(pa('M-700 440H402V480H-700Z',WASH),pa('M-700 480H402M352 440v-26h16v26'))),
 sea:[402,0],cast:['tower','rocks','ship','pa_','pb','fire','boat','plight','vos','hn'],talk:['vos',270,310],
 pose:s=>{const h=s.l,lit=h==='lamp'&&!s.away;return{tower:{a:'tower',x:120,y:G+30,k:1.12},plight:{a:'plight',x:120,y:154,k:1.1,hide:h!=='paint'},ship:{a:'ship',x:s.away?h==='front'?800:1000:lit?570:890,y:G+22,k:lit?.66:.78,bob:1,f:!s.away},rocks:{a:'rocks',x:742,y:G+72,k:.92},pa_:{a:'pillow',x:724,y:G+20,k:.95,hide:!s.pil},pb:{a:'pillow',x:780,y:G+38,k:.95,hide:!s.pil},fire:{a:'fire',x:462,y:G+44,k:.74,hide:h!=='boat'},boat:{a:'boat_plug',x:462,y:G+52,k:.36,bob:1},vos:{a:'vos_'+(lit?'smile':h==='boat'?'shout':s.away||h==='paint'?'sad':'ok'),x:270,y:G+46,k:1},hn:{x:h==='front'?s.away?1000:770:h==='lamp'?200:350,y:h==='front'?G+74:G+44,p:h==='front'?'tall':undefined}}},
 at:id=>({pil:[380,640],unpil:[640,380],turn:[380,800],unturn:[800,400],front:[380,770],boat:[400],paint:[190],lamp:[190]})[id],
 fx:(t,s)=>{const lit=s.l==='lamp',d=rise('n',lit?.2:s.l==='boat'?.3:.5);return`<rect x="-900" y="-500" width="2800" height="1200" fill="${INK}" opacity="${d.toFixed(3)}"/>`+(lit?`<path d="M126 150L${880+30*Math.sin(t/1400)} 250L${730+30*Math.sin(t/1400)} 520Z" fill="#fff" opacity=".4"/><circle cx="120" cy="150" r="${34+3*Math.sin(t/120)}" fill="#fff" opacity=".85"/>`:s.l==='boat'?`<circle cx="462" cy="${G-10}" r="${130+6*Math.sin(t/90)}" fill="#fff" opacity=".22"/>`:'')}},
watch:{wet:0,top:-20,own:1,
 back:()=>mx(far_(mx(put(-60,430,2,Art.windmill(20)),put(-260,430,2.200,Art.house(46,50,0,3)))),mk(pa('M-700 430H740V620H-700Z',WASH)+pa('M740 330H790V620H740Z',WASH)+pa('M790 470H1700V620H790Z',BRINE),pa('M-700 430H740M740 620V330H790V620M790 470q20 -10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0','none','stroke-width="4"')+bricks(-700,430,1440,190,2)+pa('M850 520q9 -8 18 0t18 0M930 556q9 -8 18 0t18 0','none','stroke="#fff"'))),
 cast:['moon','bed','teun','lids','fish','scare','gull','vos','pool','buck','hn'],talk:['teun',560,280],
 pose:s=>{const w=s.w,down=['fish','scare','vos'].includes(w);return{moon:{a:'moon',x:880,y:128,k:1},bed:{a:'cbed',x:300,y:466,k:1.25,hide:!down},teun:{a:w==='wet'?'teun_shout':'teun_sleep',x:down?398:600,y:down?410:468,k:down?.9:1.1,r:down?-88:w==='doze'?-9:0},lids:{a:'lids',x:600,y:468,k:1.1,hide:w!=='lids'},fish:{a:'fishy',x:764,y:318,k:1.7,hide:w!=='fish'},scare:{a:'scare',x:650,y:470,k:1.1,hide:w!=='scare'},gull:{a:'gull',x:648,y:290,k:1.15,f:1,hide:w!=='scare'},vos:{a:'vos_ok',x:660,y:468,k:1.1,hide:w!=='vos'},pool:{a:'pool',x:600,y:484,k:.7,hide:w!=='wet'},buck:{a:'bucket',x:520,y:474,k:1.1,hide:w!=='wet'},hn:{x:w==='vos'?500:w==='fish'?500:470,y:480}}},
 at:id=>({lids:[520],fish:[500,690],wet:[500],scare:[160,560],vos:[160,560]})[id],
 fx:(t,s)=>`<rect x="-900" y="-500" width="2800" height="1200" fill="${INK}" opacity=".26"/><circle cx="880" cy="128" r="46" fill="#fff" opacity=".55"/>`}
});
Object.assign(KEEP,{
 dough:(s,d)=>[['kaat_smile',-40,0,.4],['bigloaf',26,2,.4],...(d.includes('bed')?[['pillow',74,0,.5]]:[])],
 cross:(s,d)=>[['brg',0,-2,.3],['griet_smile',0,-13,.34],...(d.includes('cow')?[['cow',56,0,.24]]:[])],
 post:(s,d)=>[['pim_smile',0,0,.42],[d.includes('tear')?'scrap':'letter3',30,-2,.6]],
 lamp:(s)=>[['tower',0,4,.32],...(s.pil?[['rocks',46,2,.3],['pillow',42,-14,.36]]:[])],
 watch:(s,d)=>[['vos_ok',-14,0,.42],['teun_sleep',62,-6,.36,-86],...(d.includes('fish')?[['fishy',-52,-8,.6]]:[])]
});
