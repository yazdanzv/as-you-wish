// Everything is painted the way a Delft tile is: a thin watery wash first, then a dark outline over it.
const INK='#1b2f78', MID='#3f5fae', WASH='#a9bfe4', PALE='#d3dff2', GLAZE='#f3f7f8', RED='#a8242f', SEA=WASH, CANAL=PALE, FEATHER=WASH, DOWN=PALE, BRINE=MID, SEAM='#c3cfd9', TILES=['#eef3f6','#f5f9f9','#f1f6f5'];

function rng(seed){let s=seed*9301+49297;return()=>{s=(s*9301+49297)%233280;return s/233280}}

const Art={
  defs(id=''){return `<defs>
    <filter id="brush${id}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4.5" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="1" seed="8" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.55" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>
    <filter id="wash${id}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="12" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="13" result="d"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.9" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>
  </defs>`},
  // wash() and line() return {w,l}: washes and outlines go through different filters
  mix(...p){return{w:p.map(x=>x.w||'').join(''),l:p.map(x=>x.l||'').join('')}},
  at(x,y,s,p,flip){const t=`transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})"`;return{w:`<g ${t}>${p.w}</g>`,l:`<g ${t}>${p.l}</g>`}},
  paint(p,id=''){return `<g filter="url(#wash${id})">${p.w}</g><g filter="url(#brush${id})" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p.l}</g>`},

  // origin: bottom centre of each thing
  house(w=40,h=46,kind=0,seed=1){const r=rng(seed),hw=w/2;let roof;
    if(kind===0){roof=`M${-hw} 0V${-h}`;const n=4,st=hw/n,sh=20/n;for(let i=0;i<n;i++)roof+=`v${-sh-2}h${st-2}`;roof+=`h4`;for(let i=0;i<n;i++)roof+=`h${st-2}v${sh+2}`;roof=`M${-hw} 0V${-h}`+Array.from({length:n},()=>`v-7h${st-1}`).join('')+`v-5h2v5`+Array.from({length:n},()=>`h${st-1}v7`).join('')+`V0Z`}
    else if(kind===1)roof=`M${-hw} 0V${-h}C${-hw} ${-h-10} ${-hw*.4} ${-h-8} ${-hw*.4} ${-h-22}Q0 ${-h-34} ${hw*.4} ${-h-22}C${hw*.4} ${-h-8} ${hw} ${-h-10} ${hw} ${-h}V0Z`;
    else roof=`M${-hw} 0V${-h}L0 ${-h-26}L${hw} ${-h}V0Z`;
    let win='';const rows=Math.max(1,Math.floor((h-20)/17));for(let i=0;i<rows;i++)for(const x of w>34?[-hw*.6,-4,hw*.6-8]:[-hw*.55,hw*.55-8])win+=`<path d="M${x} ${-h+6+i*17}h8v10h-8zm4 0v10" fill="${r()>.3?MID:'none'}" fill-opacity=".55" stroke-width="1.2"/>`;
    return{w:`<path d="${roof}" fill="${r()>.5?WASH:PALE}"/><path d="M${hw*.25} 0V${-h}H${hw}V0Z" fill="${MID}" opacity=".35"/>`,l:`<path d="${roof}"/>${win}<path d="M-5 0v-13q5 -5 10 0v13" fill="${INK}" fill-opacity=".75"/>`}},
  windmill(turn=20){const sails=[0,90,180,270].map(a=>`<g transform="translate(0 -88) rotate(${a+turn})"><path d="M0 0V-62M0 -14h13v-46h-13M0 -26h13M0 -37h13M0 -48h13" stroke-width="1.7"/></g>`).join('');
    return{w:`<path d="M-24 0L-14 -78Q0 -100 14 -78L24 0Z" fill="${WASH}"/><path d="M4 0L3 -88Q12 -88 14 -78L24 0Z" fill="${MID}" opacity=".5"/>`,l:`<path d="M-24 0L-14 -78Q0 -100 14 -78L24 0Z"/><path d="M-33 -34H33M-33 -34l4 8M33 -34l-4 8M-20 -34v-8M-7 -34v-8M7 -34v-8M20 -34v-8M-30 -42H30" stroke-width="1.5"/><path d="M-6 0v-16h12v16" fill="${INK}" fill-opacity=".7"/>${sails}`}},
  tree(s=1,seed=2){const r=rng(seed);let w='',l='';for(let i=0;i<9;i++){const x=(r()-.5)*34,y=-34-(r())*28,q=8+r()*7;w+=`<circle cx="${x}" cy="${y}" r="${q}" fill="${i%2?WASH:MID}" opacity=".6"/>`;l+=`<path d="M${x-q*.7} ${y}q${q*.35} ${-q} ${q*.7} ${-q*.2}q${q*.4} ${-q*.7} ${q*.7} ${q*.3}" stroke-width="1.6"/>`}
    return{w:`<g transform="scale(${s})">${w}</g>`,l:`<g transform="scale(${s})">${l}<path d="M-2 0Q1 -18 -3 -32M3 0Q1 -18 5 -34"/></g>`}},
  pear(fruit=true){const t=Art.tree(.8,7);return{w:t.w+(fruit?[[-9,-36],[6,-43],[0,-29],[11,-31]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4" fill="${INK}"/>`).join(''):''),l:t.l}},
  church(){return{w:`<path d="M-58 0V-46H22V0Z" fill="${WASH}"/><path d="M-58 -46L-46 -74H22V-46Z" fill="${MID}" opacity=".75"/><path d="M22 0V-100H58V0Z" fill="${PALE}"/><path d="M42 0V-100H58V0Z" fill="${MID}" opacity=".45"/><path d="M20 -100L40 -168L60 -100Z" fill="${MID}"/>`,
    l:`<path d="M-58 0V-46L-46 -74H22M-58 -46H22M22 0V-100H58V0ZM20 -100L40 -168L60 -100M40 -168v-14M35 -177h10"/><circle cx="40" cy="-82" r="10" fill="${GLAZE}"/><path d="M40 -82v-7M40 -82l5 3" stroke-width="1.6"/>${[-46,-26,-6].map(x=>`<path d="M${x} -8v-20q6 -12 12 0v20z" fill="${INK}" fill-opacity=".6" stroke-width="1.4"/>`).join('')}<path d="M33 0v-20q7 -10 14 0v20" fill="${INK}" fill-opacity=".75"/>`}},
  boat(sail=true){return{w:`<path d="M-34 -4Q-30 12 -18 12H20Q32 10 36 -8Z" fill="${MID}" opacity=".8"/>${sail?`<path d="M2 -12V-62Q30 -40 28 -14Z" fill="${PALE}"/><path d="M-2 -14V-54L-24 -14Z" fill="${WASH}"/>`:''}`,l:`<path d="M-34 -4Q-30 12 -18 12H20Q32 10 36 -8Q0 2 -34 -4Z"/>${sail?`<path d="M0 -2V-68M2 -12V-62Q30 -40 28 -14ZM-2 -14V-54L-24 -14Z"/><path d="M0 -68q8 -3 14 1" />`:`<path d="M-18 -4v-10h30v8" fill="${INK}" fill-opacity=".5"/>`}`}},
  barge(){return{w:`<path d="M-60 -6Q-56 14 -42 14H42Q56 14 60 -8Z" fill="${INK}" opacity=".75"/><path d="M-40 -8Q0 -44 40 -8Z" fill="${MID}"/>`,l:`<path d="M-60 -6Q-56 14 -42 14H42Q56 14 60 -8Q0 2 -60 -6ZM-40 -6Q0 -44 40 -8M-22 -14l4 -10M0 -16v-12M22 -14l-4 -10"/><path d="M52 -8v-26"/>`}},
  wall(){return{w:`<path d="M-22 60V-72H22V60Z" fill="${MID}" opacity=".7"/>`,l:`<path d="M-22 60V-72H22V60M-22 -72q22 -16 44 0M-22 -40H22M-22 -10H22M-22 25H22M-8 -40v30M8 -10v35M-6 25v35" stroke-width="1.7"/>`}},
  linen(){let l='',w='';for(let i=0;i<5;i++){const x=-60+i*27,y=(i%2)*17;w+=`<path d="M${x} ${y}l20 -7l12 12l-20 7z" fill="#fff"/>`;l+=`<path d="M${x} ${y}l20 -7l12 12l-20 7z" stroke-width="1.5"/>`}return{w,l}},
  well(level=1){return{w:`<ellipse cx="0" cy="-15" rx="20" ry="7" fill="${MID}" opacity="${level}"/><path d="M-22 -14V4Q0 14 22 4V-14Q0 -3 -22 -14Z" fill="${PALE}"/>`,l:`<ellipse cx="0" cy="-15" rx="22" ry="8"/><path d="M-22 -14V4Q0 14 22 4V-14M-13 0h8M5 2h8M-3 8h8" stroke-width="1.6"/>`}},
  cow(){return{w:`<path d="M-16 -8Q-16 -20 0 -19H14V-8Z" fill="${WASH}"/><path d="M-6 -19q6 8 10 0z" fill="${INK}"/>`,l:`<path d="M-16 0V-10Q-16 -20 0 -19H12L20 -24L25 -17L18 -13V-8M14 0V-8H-12V0M18 0V-9" stroke-width="1.6"/>`}},
  person(seed=1,away=false){const r=rng(seed*7),hat=seed%4,coat=[MID,WASH,INK,MID][seed%4];
    return{w:`<path d="M-15 0Q-18 -30 -8 -42H8Q18 -30 15 0Z" fill="${coat}" opacity="${away?.35:.85}"/>`,l:`<path d="M-15 0Q-18 -30 -8 -42H8Q18 -30 15 0Z"/><circle cx="0" cy="-51" r="8" fill="${GLAZE}"/>${hat===0?'<path d="M-15 -56H15M-8 -57V-68H8V-57Z" fill="'+INK+'"/>':hat===1?'<path d="M-10 -50Q-12 -64 0 -64T10 -50L14 -46M-10 -50L-14 -46" fill="'+GLAZE+'"/>':hat===2?'<path d="M-9 -54Q0 -70 9 -54Z" fill="'+MID+'"/>':'<path d="M-9 -53Q-6 -64 0 -72Q7 -62 9 -53Z" fill="'+INK+'"/>'}${away?'<path d="M0 -40V-3M-8 -36Q0 -30 8 -36" stroke-width="1.4"/>':`<path d="M-3 -51h.5M3 -51h.5" stroke-width="2.4"/><path d="M-2 -46q2 ${seed%2?1.5:-1} 4 0" stroke-width="1.2"/><path d="M-13 -28Q-4 -18 0 -22Q6 -18 13 -28" stroke-width="1.6"/>`}`}},
  // poses: still, look, stoop, fly
  heron(pose='still'){const neck={still:'M8 -118Q30 -134 12 -160Q-4 -184 14 -200',look:'M8 -118Q36 -140 20 -166Q6 -190 26 -204',stoop:'M10 -116Q44 -128 58 -98Q64 -76 74 -66',tall:'M8 -118Q16 -150 8 -182Q4 -206 12 -224'}[pose]||'';
    const [hx,hy,a]={still:[14,-200,0],look:[26,-204,14],stoop:[74,-66,58],tall:[12,-224,-22]}[pose]||[14,-200,0];
    return{w:`<path d="M-66 -66Q-50 -128 12 -126Q34 -104 8 -82Q-20 -62 -66 -66Z" fill="${FEATHER}"/><path d="M-66 -66Q-36 -104 4 -100Q0 -76 -66 -66Z" fill="${MID}" opacity=".85"/><path d="${neck}" fill="none" stroke="${DOWN}" stroke-width="13" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="58" ry="7" fill="${SEA}"/>`,
    l:`<path d="M-66 -66Q-50 -128 12 -126Q36 -106 8 -82Q-20 -62 -66 -66ZM-60 -66l-16 8M-54 -65l-14 12M-46 -74Q-24 -94 2 -98M-38 -70Q-18 -84 4 -88M-30 -84Q-14 -100 6 -108" /><path d="${neck}" stroke-width="13"/><path d="${neck}" stroke="${GLAZE}" stroke-width="9"/><path d="${neck}" stroke-width="1.6" stroke-dasharray="2 9" /><path d="M-6 -76L-4 -38L-10 0M-10 0l-10 3M-10 0l9 3"/>${pose==='tall'?'<path d="M4 -78L14 -52L2 -44"/>':'<path d="M4 -80L10 -40L8 0M8 0l-8 3M8 0l11 3"/>'}<g transform="translate(${hx} ${hy}) rotate(${a})"><path d="M-9 3Q-8 -10 5 -9Q12 -7 15 -3L56 5L14 5Q2 11 -9 3Z" fill="${GLAZE}"/><path d="M4 -8Q-12 -12 -34 2M2 -6Q-12 -6 -28 8" stroke-width="3"/><circle cx="6" cy="-2" r="2.2" fill="${INK}"/></g><path d="M-58 0q14 -6 28 0t28 0t28 0t28 0M-40 8q12 -5 24 0t24 0t24 0" stroke-width="1.5"/>`}},
  waves(x,y,w,n=3){let l='';for(let i=0;i<n;i++)l+=`<path d="M${x+(i%2)*14} ${y+i*13}q8 -8 16 0t16 0${'t16 0'.repeat(Math.max(0,Math.floor(w/16)-3))}" stroke-width="1.5" stroke="${MID}"/>`;return{w:'',l}},
  corners(s=200){const c=`<path d="M4 4q20 2 24 24M4 4q2 20 24 24M12 30q-8 -4 -6 -14M30 12q-4 -8 -14 -6M28 28l7 7" stroke-width="2"/><circle cx="30" cy="30" r="3.4" fill="${INK}"/>`;return{w:'',l:[0,90,180,270].map(a=>`<g transform="rotate(${a} ${s/2} ${s/2})">${c}</g>`).join('')}},
  tile(inner,s=200,id='',cls=''){return `<svg class="tile ${cls}" viewBox="0 0 ${s} ${s}" aria-hidden="true">${Art.defs(id)}<rect width="${s}" height="${s}" fill="${GLAZE}"/>${Art.paint(Art.mix(Art.corners(s),inner),id)}</svg>`}
};

const NODES={mill:[150,175],orch:[125,440],tan:[270,690],weigh:[440,235],bleach:[455,590],market:[715,290],hosp:[770,665],basin:[925,455],sea:[1100,455]};
const EDGES={
  e1:{n:'Millrace',a:'mill',b:'weigh',d:'M150 175C250 150 330 260 440 235',f:40},
  e2:{n:'Pear Ditch',a:'orch',b:'weigh',d:'M125 440C250 430 290 250 440 235',f:10},
  e3:{n:'Orchard Cut',a:'orch',b:'bleach',d:'M125 440C250 440 330 600 455 590',f:20},
  e4:{n:'Bark Ditch',a:'tan',b:'bleach',d:'M270 690C350 720 370 600 455 590',f:20},
  e5:{n:'Weigh Canal',a:'weigh',b:'market',d:'M440 235C540 220 610 300 715 290',f:50},
  e6:{n:'Linen Canal',a:'bleach',b:'market',d:'M455 590C590 580 540 300 715 290',f:15},
  e7:{n:'Nuns’ Water',a:'bleach',b:'hosp',d:'M455 590C570 590 640 690 770 665',f:25},
  e8:{n:'Herring Canal',a:'market',b:'basin',d:'M715 290C820 285 830 440 925 455',f:65},
  e9:{n:'Low Canal',a:'hosp',b:'basin',d:'M770 665C870 640 840 480 925 455',f:25},
  e10:{n:'Outer Canal',a:'basin',b:'sea',d:'M925 455C980 462 1040 455 1100 455',f:90}
};
const LABEL={e1:[285,170,8],e2:[205,318,-38],e3:[205,520,34],e4:[350,632,-40],e5:[570,222,10],e6:[508,440,-66],e7:[600,672,13],e8:[866,352,54],e9:[893,585,-68],e10:[1005,430,0]};

function townArt(o={}){const A=Art,p=[];const put=(x,y,s,k,f)=>p.push(A.at(x,y,s,k,f));
  put(120,150,.95,A.windmill(o.millStopped?45:22));put(195,140,.7,A.house(38,34,2,3));put(60,196,.8,A.cow());put(48,300,.7,A.cow(),1);
  [[50,410],[92,392],[60,470],[106,490],[34,540]].forEach(([x,y],i)=>put(x,y,1,A.pear(!o.noFruit),i%2));
  put(225,672,.95,A.house(60,30,2,5));put(290,668,.75,A.house(34,40,2,8));put(180,742,.8,A.tree(1,5));
  put(415,205,1,A.house(52,58,0,11));put(462,204,.9,A.house(38,44,1,12));put(372,206,.8,A.tree(1,9));
  put(445,650,1,A.linen());put(385,560,.75,A.tree(1,4));
  put(665,258,1,A.house(38,52,1,21));put(706,256,1,A.house(42,62,0,22));put(750,258,1,A.house(38,46,2,23));put(790,262,.9,A.house(36,54,0,24));
  put(745,735,.95,A.house(74,44,0,31));put(812,733,.9,A.house(40,34,2,32));put(690,748,.7,A.tree(1,12));
  put(655,505,.92,A.church());
  put(975,375,.85,A.house(36,48,0,41));put(935,382,.85,A.house(36,40,1,42));put(960,555,.8,A.house(40,36,2,43));put(1000,556,.75,A.house(34,40,1,44));
  put(330,400,.9,A.cow());put(360,430,.7,A.cow(),1);put(270,120,.6,A.tree(1,15));put(560,140,.7,A.tree(1,16));put(605,145,.6,A.tree(1,17));put(850,170,.7,A.tree(1,18));
  put(1076,455,1,A.wall());
  if(!o.noBoats){put(1155,250,.62,A.boat());put(1142,620,.5,A.boat(),1)}
  p.push(A.waves(1112,320,60,3),A.waves(1118,500,60,4),A.waves(1120,150,50,3),A.waves(1118,700,60,4));
  return A.mix(...p)}

function mapSVG(o={}){const r=rng(5);let tiles='';for(let y=0;y<8;y++)for(let x=0;x<12;x++){const v=r();tiles+=`<rect x="${x*100}" y="${y*100}" width="100" height="100" fill="${v>.66?TILES[0]:v>.33?TILES[1]:TILES[2]}"/>`}
  let seams='';for(let i=0;i<=12;i++)seams+=`M${i*100} 0V800`;for(let i=0;i<=8;i++)seams+=`M0 ${i*100}H1200`;
  const canals=Object.entries(EDGES);
  return `${Art.defs('m')}<g>${tiles}</g>
  <g filter="url(#washm)"><path d="M1096 0H1200V800H1096Q1112 600 1096 455Q1086 200 1096 0Z" fill="${SEA}"/><path d="M0 60Q200 90 420 50T860 80T1090 60V0H0Z" fill="${PALE}" opacity=".7"/></g>
  <g filter="url(#brushm)" fill="none"><path d="M1096 0Q1086 200 1096 380M1096 530Q1112 640 1096 800" stroke="${INK}" stroke-width="5"/>${canals.map(([k,e])=>`<path d="${e.d}" stroke="${INK}" stroke-width="25" stroke-linecap="round"/>`).join('')}${canals.map(([k,e])=>`<path d="${e.d}" stroke="${CANAL}" stroke-width="20" stroke-linecap="round"/>`).join('')}${canals.map(([k,e])=>`<path d="${e.d}" stroke="${MID}" stroke-width="1.6" stroke-dasharray="14 11 5 17" transform="translate(0 3)"/>`).join('')}</g>
  ${Art.paint(townArt(o),'m')}
  <path d="${seams}" stroke="${SEAM}" stroke-width="1.6"/><path d="${seams}" stroke="#fff" stroke-width="1" transform="translate(1.4 1.4)"/>`}
