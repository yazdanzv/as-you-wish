// Where everything stands in every state. Each scene is a function from state to positions; the stage moves things between them.
// A pose is {name:{a:art, x, y, k:scale, r:turn, f:flip, hide, slide}}. Order in `cast` is back to front. 'hn' is the Heron.
const G=440,far_=p=>({w:`<g opacity=".38">${p.w}</g>`,l:`<g opacity=".3">${p.l}</g>`,r:''});
const row=(xs,y,k)=>mx(...xs.map(([x,w,h,t,s])=>put(x,y,k,Art.house(w,h,t,s))));
const SKYLINE=[[-420,40,44,0,3],[-340,34,52,1,4],[-250,46,40,2,5],[1240,44,48,1,7],[1330,36,56,0,8],[1420,42,42,2,9]];
const field=mx(put(-300,G,2,Art.windmill(20)),put(1300,G,2,Art.tree(1,4)),put(1420,G,2.400,Art.tree(1,9)));
const SCENE={
puddle:{
 back:()=>mx(far_(row(SKYLINE,G,2)),put(X1.hosp,G,2,Art.house(82,46,0,31)),put(X1.market-42,G,2,Art.house(40,46,1,21)),put(X1.market+42,G,2,Art.house(40,56,0,22)),put(X1.church+8,G,1.350,Art.church()),put(X1.orch-40,G,2,Art.pear()),put(X1.orch+44,G,2.300,Art.pear())),
 sea:[850,1],labels:[['hospital',X1.hosp],['market',X1.market],['church',X1.church],['pear trees',X1.orch]],
 cast:['agnes','kaat','wick','griet','pool','hn'],talk:['kaat',368,330],
 pose:s=>{const up=p=>s.up.includes(p),P=(p,x,top,ux)=>({a:p+'_'+(s.w===Object.keys(LIVES).find(k=>LIVES[k]===p)&&!up(p)?'sad':up(p)?'shout':'ok'),x:up(p)?ux:x,y:up(p)?top:G+46,k:.82});
  return{agnes:P('agnes',178,G-122,120),kaat:P('kaat',372,G-139,364),wick:P('wick',590,G-98,498),griet:P('griet',800,G-84,700),pool:{a:'pool',x:s.w==='sea'?940:X1[s.w],y:s.w==='sea'?G+60:G+14,k:s.w==='sea'?.1:1,hide:s.w==='sea',slide:1},hn:{x:s.w==='market'?232:232}}},
 at:id=>{const[a,b]=id.split(':');return a==='push'?[null,X1[b]-(b==='sea'?100:70)]:[({kaat:330,agnes:90,wick:470,griet:680})[b]]},from:(id,s)=>id.startsWith('push')?X1[s.w]-60:null},
queue:{
 back:()=>mx(far_(row(SKYLINE,G,2)),put(130,G,3.200,Art.house(72,64,1,21)),far_(row([[560,40,50,0,11],[640,40,42,2,12],[720,46,52,1,13],[810,40,46,0,14],[900,44,50,2,15]],G,2))),
 cast:['kaat','q0','q1','q2','q3','q4','l0','l1','l2','l3','l4','hn'],talk:['kaat',178,300],
 pose:s=>{const o={kaat:{a:s.q==='gone'&&!s.bread?'kaat_sad':'kaat_wave',x:178,y:G+40,k:.95}};for(let i=0;i<5;i++){const p=s.q==='line'?{x:330+i*112,y:G+42}:s.q==='squash'?{x:318+i*25,y:G+42,kx:.55}:s.q==='stack'?{x:430,y:G+42-i*76}:{x:1500+i*90,y:G+42};o['q'+i]={a:`f${i}_${s.bread?'smile':s.q==='squash'?'sad':'ok'}`,k:s.q==='stack'?.62:.86,hide:s.q==='gone',...p};o['l'+i]={a:'loaf',x:p.x+(s.q==='squash'?14:s.q==='stack'?24:33),y:p.y-(s.q==='stack'?88:122),k:s.q==='line'?.95:.7,hide:!s.bread||s.q==='gone'}}o.hn={x:905};return o},
 at:id=>({squash:[840,560],stack:[560,560],gone:[330],serve:[260]})[id]},
cat:{
 back:()=>mx(mk(pa('M60 40H940V440H60Z',WHITE,'opacity=".6"'),pa('M60 40V440M940 40V440M60 40H940M600 90h270M600 160h270M640 90v-34h30v34M690 90v-26h40v26M750 90v-40h26v40M800 90v-30h44v30M620 160v-30h50v30M690 160v-36h30v36M750 160v-28h60v28M110 60V250H290V60M200 60V250M110 155H290')),mk(pa('M330 330H880V356H330ZM352 356H858V470H352Z',WASH),pa('M330 330H880V356H330ZM352 356V470H858V356M480 356V470M610 356V470M740 356V470'))),
 cast:['kaat','cushion','breadb','cat','breadt','hn'],talk:['kaat',262,220],
 pose:s=>({kaat:{a:s.cat==='head'?'kaat_shout':s.cat==='cushion'?'kaat_smile':'kaat_ok',x:262,y:G+44,k:1.350},cushion:{a:'cushion',x:760,y:330,k:1.150},breadb:{a:'bread',x:500,y:330,k:1.150,hide:s.cat==='under'},breadt:{a:'bread',x:500,y:s.cat==='under'?290:330,k:1.150,hide:s.cat!=='under'},cat:{a:'cat',x:s.cat==='head'?264:s.cat==='cushion'?760:500,y:s.cat==='head'?264:s.cat==='cushion'?300:s.cat==='under'?330:286,k:1.100},hn:{x:965,y:G+24}}),
 at:id=>({under:[610],head:[600,400],cushion:[610,860],bread:[400,610]})[id]},
ham:{
 back:()=>mx(far_(row(SKYLINE,G,2)),far_(row([[110,44,52,0,24],[205,40,44,1,25],[800,44,50,2,26],[890,40,56,0,27]],G,2.200)),mk(pa('M400 400H620V416H400Z',WASH),pa('M400 400H620V416H400ZM424 416V476M596 416V476'))),
 cast:['baak','daal','ham','hb','hd','lb','ld','bb','bd','hn'],talk:['baak',330,290],
 pose:s=>{const m=s.ham==='half'?'smile':s.loaf||s.bucket?'sad':'shout';return{baak:{a:'baak_'+m,x:330,y:G+44,k:1.150},daal:{a:'daal_'+m,x:690,y:G+44,k:1.150},ham:{a:'ham',x:s.ham==='eaten'?860:508,y:400,k:1.150,hide:s.ham!=='one'},hb:{a:'half',x:s.ham==='half'?330:490,y:s.ham==='half'?G-20:400,k:1.05,hide:s.ham!=='half'},hd:{a:'half',x:s.ham==='half'?690:530,y:s.ham==='half'?G-20:400,k:1.05,hide:s.ham!=='half'},lb:{a:'loaf',x:334,y:G-82,k:1.100,hide:!s.loaf},ld:{a:'loaf',x:694,y:G-82,k:1.100,hide:!s.loaf},bb:{a:'bucket',x:330,y:G-78,k:1.500,hide:!s.bucket},bd:{a:'bucket',x:690,y:G-78,k:1.300,hide:!s.bucket},hn:{x:900}}},
 at:id=>({loaf:[250,770],unloaf:[250,770],bucket:[250,770],unbucket:[250,770],eat:[600],cut:[600]})[id]},
cow:{top:-5,labels:[['the field',800]],
 back:()=>mx(field,mk(pa('M90 440V190L330 60L570 190V440Z',WHITE,'opacity=".8"')+pa('M60 200L330 50L600 200L570 208L330 78L90 208Z',MID),pa('M90 440V200M570 440V200M60 200L330 50L600 200L570 208L330 78L90 208ZM330 50V4M316 18H344M140 440V320Q160 280 180 320V440M480 440V320Q500 280 520 320V440'))),
 cast:['grass','wick','cow','hat','signa','signb','hn'],talk:['wick',215,326],
 pose:s=>({grass:{a:'grass',x:800,y:G+30,k:1.200},wick:{a:s.cow==='field'?'wick_smile':'wick_ok',x:212,y:G+44,k:1},cow:{a:'cow',x:s.cow==='field'?800:370,y:s.cow==='field'?G+36:G+40,k:1.250},hat:{a:'hat',x:s.hat==='cow'?(s.cow==='field'?896:466):s.hat==='heron'?0:662,y:s.hat==='cow'?G-96:s.hat==='heron'?0:G-66,k:1,on:s.hat==='heron'},signa:{a:'sign_church',x:330,y:196,k:1,hide:s.sign!=='church'},signb:{a:'sign_cowshed',x:330,y:196,k:1,hide:s.sign!=='cowshed'},hn:{x:560}}),
 post:1,at:id=>({hat:[640,520],unhat:[530],shed:[430],unshed:[430],field:[280,690]})[id]},
bell:{top:-75,
 back:()=>mx(far_(row(SKYLINE,G,2)),mk(pa('M390 440V120H610V440Z',WHITE)+pa('M374 120L500 -20L626 120Z',MID)+pa('M428 300V190Q432 146 500 146T572 190V300Z',PALE),pa('M390 440V120H610V440M374 120L500 -20L626 120ZM500 -20v-34M487 -40h26M428 300V190Q432 146 500 146T572 190V300ZM500 146V176M476 440V370Q500 340 524 370V440'))),
 sea:[890,1],cast:['wick','agnes','f2','f1','bell','blanket','b0','b1','b2','b3','hn'],talk:['agnes',240,320],
 pose:s=>{const q=s.wrap||s.bell!=='tower',o={agnes:{a:'agnes_'+(q?'smile':'sad'),x:240,y:G+46,k:1},wick:{a:'wick_'+(q?'ok':'sad'),x:340,y:G+36,k:.95},f2:{a:'f2_'+(q?'smile':'sad'),x:690,y:G+40,k:.95},f1:{a:'f1_'+(q?'ok':'sad'),x:780,y:G+46,k:.95},bell:{a:'bell',x:s.bell==='sea'?942:s.bell==='away'?1300:500,y:s.bell==='sea'?G+66:s.bell==='away'?G+40:280,k:s.bell==='sea'?.62:1,r:s.bell==='sea'?-24:0,bob:s.bell==='sea',foam:s.bell==='sea',hide:s.bell==='away'},blanket:{a:'blanket',x:500,y:278,k:1.050,hide:!s.wrap},hn:{x:110}};[[240,46,1],[340,36,.95],[690,40,.95],[780,46,.95]].forEach(([x,y,k],i)=>o['b'+i]={a:'bucket',x,y:G+y-104*k,k:k*1.250,hide:!s.ears});return o},
 at:id=>({ears:[180,730],unears:[180,730],sell:[420,960],sea:[420,860],fetch:[860,420],wrap:[420]})[id]},
wedding:{
 back:()=>mx(field,far_(put(500,G,2.200,Art.church())),put(500,G+16,1.250,THINGS.arch())),
 cast:['scare','hay','teun','wick','cow','bride','hat','hn'],talk:['bride',440,300],
 pose:s=>({scare:{a:'scare',x:s.g==='scare'?572:120,y:G+(s.g==='scare'?50:24),k:1.050},hay:{a:'hay',x:880,y:G+44,k:1.150},teun:{a:'teun_sleep',x:s.g==='teun'?572:840,y:s.g==='teun'?G+50:G-4,k:1.050,r:s.g==='teun'?0:82},wick:{a:'wick_ok',x:502,y:G+20,k:.9},cow:{a:'cow',x:s.g==='cow'?610:270,y:s.g==='cow'?G+52:G+30,k:1.050,f:s.g==='cow'},bride:{a:'bride_'+(s.g==='teun'?'smile':s.g==='none'?'sad':'ok'),x:424,y:G+50,k:1.050},hat:{a:'hat',x:s.g==='cow'?532:572,y:G+({teun:-104,scare:-108,cow:-66,heron:0}[s.g]||0),k:1.100,hide:!s.hat,on:s.g==='heron'},hn:{x:s.g==='heron'?596:700}}),
 at:id=>({heron:[690],cow:[360,690],scare:[210,680],teun:[800,690],hat:[690]})[id]},
dark:{top:5,
 back:()=>mx(mk(pa('M190 440V130H810V440Z',WHITE)+pa('M190 440H810V490H190Z',WASH),pa('M190 490V130M810 490V130M190 490H810M240 300V220Q264 176 288 220V300ZM712 300V220Q736 176 760 220V300ZM240 262h48M264 192V300M712 262h48M736 192V300')),far_(row(SKYLINE,G,2))),
 cast:['pews','fire','ash','f4','wick','book','stand','roof','hn'],talk:['wick',360,300],
 pose:s=>({pews:{a:'pews',x:600,y:G+18,k:1,hide:s.pews==='ash'},fire:{a:'fire',x:600,y:G-20,k:1,hide:s.pews!=='fire'},ash:{a:'ash',x:600,y:G+18,k:1,hide:s.pews!=='ash'},f4:{a:s.hug?'f4_sad':'f4_ok',x:s.hug?424:690,y:G+(s.hug?46:40),k:.9},wick:{a:'wick_'+(s.candle&&s.roof?'smile':s.pews==='fire'?'shout':s.hug?'sad':'ok'),x:352,y:G+46,k:1.050},book:{a:'book',x:354,y:G-14,k:1.1},stand:{a:'candle',x:268,y:G+36,k:1.200,hide:!s.candle},roof:{a:'roof',x:s.roof?500:1180,y:s.roof?140:G+30,k:1,r:s.roof?0:8},hn:{x:s.hug?470:880}}),
 at:id=>({off:[860,960],on:[1000,860],fire:[760],douse:[760],candle:[210],snuff:[210],hug:[560,470]})[id],
 fx:(t,s)=>{const lit=!s.roof?.0:s.pews==='fire'?.1:s.candle?.3:.62;let o='';const out=!s.roof;for(let i=0;i<60;i++){const x=(i*173)%2200-600,y=(t*.55+i*131)%620-150;if(!out&&x>180&&x<820&&y>20)continue;o+=`M${x} ${y}l-7 24`}return`<path d="${o}" stroke="${MID}" stroke-width="2.500" fill="none" opacity=".7"/>`+(lit?`<path d="M192 132H808V488H192Z" fill="${INK}" opacity="${lit}"/>`:'')+(s.candle?`<circle cx="268" cy="${G-46}" r="${74+3*Math.sin(t/90)}" fill="#fff" opacity=".5"/><path d="M268 ${G-68}q-9 14 0 22q9 -8 0 -22" fill="${RED}"/>`:'')}},
boat:{
 back:()=>mx(mk(pa('M-700 440H400V480H-700Z',WASH),pa('M-700 440H400V700M-700 480H400')),far_(row([[-420,40,44,0,3],[-340,34,52,1,4],[60,44,48,1,7],[140,36,56,0,8]],G,2)),mk('',pa('M352 440v-26h16v26'))),
 sea:[402,0],cast:['boat','vos','hn'],talk:['vos',120,320],
 pose:s=>({boat:{a:'boat_'+s.hole,x:s.boat==='quay'?300:660,y:s.boat==='quay'?G-60:s.hole==='plug'?G-6:s.hole==='door'?G+58:G+32,k:1,r:s.boat==='quay'?-3:s.hole==='plug'?0:s.hole==='door'?11:7,bob:s.boat==='sea'},vos:{a:'vos_'+(s.hole==='plug'&&s.boat==='sea'?'up':'ok'),x:116,y:G+40,k:1.050},hn:{x:s.boat==='quay'?500:360,y:G+30,deep:1}}),
 at:id=>({door:[420],plug:[420],quay:[420,480],sea:[480,400]})[id]},
smile:{
 back:()=>mx(far_(row(SKYLINE,G,2)),mk(pa('M-700 440H1700V476H-700Z',WASH),pa('M-700 476H1700M250 250Q520 330 860 250M250 250V440M860 250V440'+[0,1,2,3,4,5,6,7,8].map(i=>`M${300+i*62} ${266+Math.sin(i/8*Math.PI)*28}l14 30l14 -30`).join('')))),
 cast:['king','p0','p1','p2','p3','p4','m0','m1','m2','m3','m4','c0','c1','c2','c3','c4','hn'],talk:['king',130,300],
 pose:s=>{const o={king:{a:'king_'+(s.f==='pie'?'smile':s.f==='paint'||s.f==='buck'?'sad':'ok'),x:130,y:G+50,k:1.180,r:s.f==='flip'?26:0}};for(let i=0;i<5;i++){const x=322+i*118;o['p'+i]={a:`f${i}_${({sad:'sad',back:'back',paint:'paint',buck:'sad',flip:'sad',pie:'smile'})[s.f]}`,x,y:s.f==='flip'?G-104:G+48,k:1,r:s.f==='flip'?180:0};o['m'+i]={a:'bsmile',x,y:G-57,k:1.3,hide:s.f!=='buck'};o['c'+i]={a:'pie',x:x+38,y:G-98,k:.9,hide:s.f!=='pie'}}o.hn={x:948};return o},
 at:()=>[290,860]},
heap:{
 back:()=>mx(far_(row([[-420,40,44,0,3],[-340,34,52,1,4],[60,44,48,1,7],[140,36,56,0,8],[240,40,46,2,9]],G,2)),mk(pa('M-700 440H740V480H-700Z',WASH),pa('M-700 440H740V700M-700 480H740'))),
 sea:[742,0],cast:['ship','heaps','cart','heap','hill','king','bk','baak','hn'],talk:['baak',420,310],
 pose:s=>({ship:{a:'ship',x:890,y:G+4,k:.95,bob:1},cart:{a:'cart',x:116,y:G+42,k:1.150},heap:{a:'heap',x:s.heap==='cart'?110:276,y:s.heap==='cart'?G+4:G+40,k:s.heap==='cart'?.62:.95,hide:s.paint||s.heap==='ship'||s.heap==='sea'},heaps:{a:'heap',x:s.heap==='ship'?890:s.heap==='sea'?935:276,y:s.heap==='ship'?G-22:s.heap==='sea'?G+84:G+40,k:.6,hide:s.heap!=='ship'&&s.heap!=='sea',foam:s.heap==='sea',bob:1},hill:{a:'hill',x:276,y:G+40,k:1,hide:!s.paint||s.heap!=='quay'},king:{a:'king_'+(s.heap==='quay'&&!s.paint?'sad':'ok'),x:668,y:G+46,k:1.150},bk:{a:'bucket',x:668,y:G-76,k:1.350,hide:!s.bucket},baak:{a:'baak_'+(s.heap==='cart'?'smile':'shout'),x:420,y:G+50,k:1},hn:{x:540,y:G+20}}),
 at:id=>({bucket:[590],unbucket:[590],paint:[390],unpaint:[390],sea:[390,740],ship:[390,740],cart:[390,215],land:[740,400]})[id]},
keys:{
 back:()=>mx(put(960,G,1.3,Art.windmill(20)),far_(row([[330,40,50,0,11],[420,40,42,2,12],[620,46,52,1,13],[720,40,46,0,14]],G,2))),
 sea:[80,1,-1],cast:['cow','you','hat','keys','copy','hn'],talk:['you',430,300],
 pose:s=>({you:{a:'you_'+(s.keys==='you'?'smile':s.hat!=='you'?'sad':'ok'),x:430,y:G+46,k:1.200},cow:{a:'cow',x:740,y:G+44,k:1.200},hat:{a:'hat',x:s.hat==='you'?430:s.hat==='cow'?832:0,y:s.hat==='you'?G-112:s.hat==='cow'?G-88:0,k:1.200,on:s.hat==='heron'},keys:{a:'keys',x:s.keys==='you'?486:s.keys==='cow'?806:s.keys==='sea'?20:0,y:s.keys==='you'?G-60:s.keys==='cow'?G-22:s.keys==='sea'?G+90:0,k:1,hide:s.keys==='sea',neck:s.keys==='heron'},copy:{a:'copy',x:0,y:0,k:.9,hide:!s.copy,tail:1},hn:{x:s.keys==='heron'?590:270}}),
 at:id=>({copy:[590],hat:[520],cowhat:[520,860],unhat:[860,520],back:[700,590],cow:[640],sea:[180],you:[340]})[id]}
};
// what a finished level leaves on the map: [art, dx, dy, scale, turn]
const KEEP={
 puddle:(s)=>[...(s.up.includes('kaat')?[['kaat_shout',0,0,.42]]:[['kaat_smile',0,0,.42]]),...(s.w==='orch'?[['pool',46,-2,.24]]:[]),...(s.up.length?[['bucket',-28,0,.3]]:[])],
 queue:(s,d)=>d.includes('stack')?[['f0_smile',0,0,.36],['f2_smile',0,-46,.36],['f3_smile',0,-92,.36]]:[['f0_smile',-22,0,.38],['f2_smile',16,2,.38],['loaf',40,-20,.5]],
 cat:(s,d)=>[['cushion',0,2,.5],['cat',0,-11,.5],...(d.includes('head')?[['kaat_ok',52,2,.36]]:[])],
 ham:(s)=>[['baak_smile',-24,0,.4],['daal_smile',24,0,.4],...(s.loaf?[['loaf',-24,-44,.42],['loaf',24,-44,.42]]:[['half',0,2,.4]])],
 cow:(s)=>[['cow',0,0,.44]],
 bell:(s,d)=>[['bell',0,-2,.42],['blanket',0,-3,.45],...(d.includes('ears')?[['bucket',44,0,.4]]:[])],
 wedding:(s,d)=>[['bride_smile',-18,0,.4],['teun_sleep',22,0,.4],...(s.hat?[['hat',22,-54,.45]]:[]),...(d.includes('scare')?[['scare',62,0,.34]]:[])],
 dark:(s,d)=>[['wick_smile',0,0,.4],['candle',34,0,.5],...(d.includes('off')?[['roof',-10,14,.1,-14]]:[])],
 boat:()=>[['boat_plug',0,-6,.24]],
 smile:(s,d)=>[['f1_'+(d.includes('paint')?'paint':'smile'),0,0,.4],['pie',26,-20,.5]],
 heap:(s,d)=>d.includes('paint')?[['cart',-4,4,.4],['heap',-6,-8,.24],['hill',66,4,.24]]:[['cart',0,4,.44],['heap',-2,-10,.26]],
 keys:()=>[['you_smile',0,0,.44],['hat',0,-60,.46],['keys',26,-26,.42]]
};
