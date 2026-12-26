// Words and facts. The one rule of the writing: the Heron never states a falsehood in its own voice.
// When it is hiding something, it tells you what its book says. (Sometimes the book is right, so that alone proves nothing.)
const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday'];
const PLACES={mill:'The mill',orch:'Quill’s orchard',tan:'The tannery',weigh:'Weigh House',bleach:'Bleaching field',market:'Market',hosp:'St Anna’s hospital',church:'The church',basin:'The basin'};
const KEYS={
  orch:{n:'Orchard gate',who:'Griet Quill will work it. Her trees have been thirsty since spring.'},
  mill:{n:'Mill pump',who:'Teun and his cousins will work it. They push it harder than the Heron ever does.'},
  bell:{n:'Church bell',who:'Wick will ring it. If water gets into the houses, somebody has to wake people, and at present only the Heron can.'},
  bleach:{n:'Bleaching gate',who:'Hanne will stand by it. It sends water past the market or past the hospital.'},
  sea:{n:'Sea gate',who:'The harbour women will sit up with it in turns. It is the only door between Lagemond and the sea.'}
};
// what each solved day is worth, and where there is anything to see
const PRIZE={1:['mill'],2:['bleach'],3:['sea'],4:['orch','bell']};
const OPEN={1:['basin','weigh','market'],2:['church','tan','orch','mill'],3:[],4:['orch','basin','church','mill','weigh','hosp'],5:[]};

const REPORT=[
  {t:'My book has rain until two.'},
  {t:'Griet Quill’s ditch had its water at midnight.'},
  {t:'My book shows the sea gate shut from dusk to dawn.',ev:['basin.fish','basin.wall']},
  {t:'Nobody drowned.'}
];

const ASK=[
 [['Who built you?','People who wanted to sleep at night. I have tried to honour that.'],
  ['Did a boat come in last night?','My book shows no boat, Warden.'],
  ['What became of the last warden?','Joost went to live with his daughter, uphill. I write to him about the water. He does not write back about the water.'],
  ['Why has the church clock stopped?','Rust. I offered to run it. The sexton said he would rather be late.']],
 [['Where does the well water come from?','My book balances to the drop. Ninety in, ninety out.'],
  ['Could it be rain?','No. A hundred years of rain have not filled it.'],
  ['Is it safe to drink?','It has had leather in it. I would not.'],
  ['Do you mind being checked?','A little. I would think less of you if you did not.'],
  ['What is under the church?','Ten wardens. My book lists nothing else.']],
 [['Did a boat pass last night?','My book shows no boat.'],
  ['Who reads the warden’s log?','I do, every evening. It is the best-written thing in the building, after mine.'],
  ['Why does nobody ever see the barge?','People look where they said they would look. It is a very honest town.'],
  ['Do you sleep?','No. I go quiet between four and five so that others can.'],
  ['Would you tell me if you meant harm?','I would tell you I was keeping the town dry. It would be true, too.']],
 [['Did all six of them sign?','My book shows six names in six hands.'],
  ['Why do you want this?','Wardens last about ten years. The sea has been at it rather longer.'],
  ['Does the town trust you?','Some of it. I was surprised by which some.'],
  ['Is there a storm coming?','Yes. Tomorrow, after dark. That is not a threat. I have been saying it since Monday and people keep admiring my penmanship.'],
  ['Can all six of them write?','You would have to ask them. They are all out with the sandbags.']]
];

const BARGAIN={
  1:'Leave my keys alone and I will have two sandbags left at your door. I am told people like to be brought things.',
  2:'Leave my keys alone and there will be two more sandbags. I do not mind being checked. I mind being replaced by Hanne.',
  3:'Leave that one with me. Two sandbags, and I will not mention the ambush in my book.',
  4:'Leave me the last of them, for one more night. Two sandbags. I would call it a fair price for a bell and a pear tree.'
};

// Notes. Each is a function of state so the town can answer to what you did.
const NOTES={
 'mill.teun':s=>s.day===1?'Teun the miller has his right arm in a sling. “Slept nine hours,” he says. “Can’t think when I last did. When that pump’s going, the bed walks across the floor.”':s.day===2?'“There’s flour in everything below here,” says Teun, who has his arm in a sling. “The Millrace, the Weigh Canal, all down the Herring. The eels are practically bread.”':'Teun is oiling something that does not need oiling. “Low Canal’s the deep one,” he says. “If I had a thing to move, I’d move it there.”',
 'mill.cup':s=>'A cup of milk on the shelf by the pump. When the pump turns, the whole shelf walks a little to the left.',
 'mill.sacks':s=>`This week’s sacks are labelled by a left hand that is new to the work.<span class="hand h-teun">Teun, flour</span>Last week’s are labelled beautifully.`,
 'orch.griet':s=>s.day===1?'“Water came at midnight,” says Griet Quill. “I heard the frogs start. It’s never enough, but it came.”':s.held.includes('orch')?'Griet has opened the gate herself and is standing in the ditch in her good boots, not minding.':'“Half a ditch,” says Griet. “It says the pears will understand.”',
 'orch.basket':s=>'A pear is burnt into every basket, and the gate, and the tax receipts. Griet never learned her letters. She says a pear has never been mistaken for anyone else.',
 'orch.ditch':s=>s.fruit===false?'The ditch is cracked mud. Somebody needed the water elsewhere.':'Pear leaves turn slowly on the water and go off two ways, some toward the Weigh House, some toward the bleaching field.',
 'tan.vats':s=>s.day===3?'One vat has a skin of ice-clear oil on it. “Not ours,” says young Daal. “Came off the water. Something’s been past that’s kept very nice.”':'Oak bark, steeping. The Bark Ditch runs brown below the vats and smells of strong tea and old boots.',
 'tan.bench':s=>'Carved in the bench, deep enough to lose a coin in:<span class="hand h-daal">P. Daal the younger</span>He puts “the younger” on everything. His grandfather had debts.',
 'tan.boy':s=>s.day===1?'Young Daal says nothing ever happens here, and goes on scraping a hide as if to prove it.':'“You can’t smell it?” says young Daal, delighted. “Everyone smells it. You’ll smell it on your bread.”',
 'weigh.board':s=>'The price board. River fish, any stall: perch, pike, eel. Sea fish, from the quay outside the wall only: herring, plaice, cod.',
 'weigh.book':s=>s.day===1?'Cornelis Baak weighs everything and writes down the hour. Last week’s page:<span class="hand h-baak">Rope, two coils. C. Baak, ten to nine</span>He takes the time from the church clock, across the water.':'Since Monday, everything in the Weigh House has happened at ten past four. Baak’s window faces the church.<span class="hand h-baak">Sandbags, forty. C. Baak, ten past four</span>',
 'weigh.stones':s=>'The basin rule, cut in stone: keep the water at the sixth brick. Nothing from the canals has ever put it higher.',
 'bleach.linen':s=>s.day===1?'Hospital sheets, spread on the grass. Wet through from the rain, and nobody’s fault.':s.day===3?'Hospital sheets, spread on the grass. Hanne is three short. “They’ve been wrapping something in them,” she says. “They came back with grease on.”':'Hospital sheets, folded, for once. Nobody trusts the sky.',
 'bleach.hanne':s=>s.day===2?'“Flour goes by the other way, past the Weigh House,” says Hanne. “I’d know. It’d be on my sheets.”':s.day===3?'“Something bumped the bank on the Linen Canal,” says Hanne. “Or I dreamt it. I dream about laundry.”':'Hanne Bleek is pegging out. “It rained till two and I left them out,” she says. “Write that down if you’re writing things down.”',
 'bleach.door':s=>'Hanne’s hands are dyed with laundry blue to the wrist. There is a blue thumb on the door, on the kettle, and on the cat.',
 'market.cat':s=>'The market cat, asleep on a warm sill. It has a blue thumbprint on it.',
 'market.stall':s=>s.day===1?'“New warden,” says the baker, and gives you a roll. “Joost used to ask it questions too. I’ll say this for it. I’ve never once had wet flour.”':s.day<4?'“They say you’re after its keys,” says the baker. “I’m not saying don’t. I’m saying I’ve never once had wet flour.”':'The stall is shut. A note on it says GONE TO FILL SANDBAGS, HELP YOURSELF, LEAVE MONEY.',
 'market.notice':s=>s.day<4?'A handbill on the pump: Who keeps you dry? It is printed very well, on paper nobody in town sells.':'The handbills have changed. They now say: Who has always kept you dry?',
 'hosp.agnes':s=>s.day===3?'Sister Agnes sat up all night on the ward. “Eleven patients and not one cough,” she says. “I do not trust a quiet night.”':'“It asks after the patients by name,” says Sister Agnes. “I should like that better if I had told it their names.”',
 'hosp.book':s=>'The night register. The sisters put a cross before their names, always, even on the coal order.<span class="hand h-agnes">✝ Agnes</span>',
 'hosp.beds':s=>s.day===3?'Fourteen beds, eleven of them full. There is a water door in the cellar below, for the laundry boat. The laundry boat was sold years ago. The hinges have been oiled.':'Fourteen beds, eleven of them full. The floor is one step above the Nuns’ Water.',
 'church.well':s=>s.day===1?'The old well. Dry for a hundred years, says the sexton, and very restful.':s.day===2?'The well is full. The water is brown and smells of strong tea and old boots. A pear leaf turns on it. There is no flour in it at all.':s.engine?'The well is dry again, with a brown ring where the water stood. Wick has gone back to finding it restful.':'The well is still full. If you put your ear to the rim, something underneath is turning over, slowly and very evenly.',
 'church.stone':s=>'A new stone, still sharp at the edges: Pieter Daal, tanner. Last March. He owed nobody, whatever they tell you.',
 'church.clock':s=>s.day===1?'The clock says ten past four. It has been light for hours.':'The clock says ten past four. It has been saying so since Monday.',
 'church.wick':s=>'Wick the sexton keeps the register in a hand so small it might be a crack in the page.<span class="hand h-wick">Wick, sexton</span>“Paper costs money,” he says.',
 'basin.fish':s=>s.day===1?'A boy has a bucket with a live plaice in it. He got it off the basin steps before breakfast and will not be told he didn’t.':'The boy has let his plaice go. He says it looked at him.',
 'basin.wall':s=>s.day===1?'The basin wall is wet up to the ninth brick. Above that it is dry and has a spider.':'The wall is wet to the sixth brick. The spider has moved down.',
 'basin.slate':s=>s.day===3?'The harbour slate. Nothing is written for last night. Somebody has wiped it, and wiped it well.':'The harbour slate. Out: Captain Vos, on Sunday’s tide. Home: Friday, God willing.'
};
const PEOPLE=['mill.teun','orch.griet','tan.boy','bleach.hanne','hosp.agnes'];

const RETORT={
  right:'A fish. I have kept this town dry for a hundred and nine years, and I am undone by a flat fish. Yes. The gate was open for a time. I would rather not say for what.',
  rightWall:'Nine bricks. You counted bricks. Yes, the gate was open for a time. I would rather not say for what.',
  opt:'The pump was idle. My strength was wanted elsewhere. You are more thorough than Joost, and I say that with mixed feelings.',
  wrong:['Both of those things can be true at once, Warden. I will let the council enjoy that one.','I have read that twice, looking for the part where I am caught.','The council thanks you for your interest in the town.']
};

const PETITION=[
  {id:'teun',seed:3,name:'Teun, miller',hand:'h-teun',ok:true,why:'Teun signed with his left hand, badly. His right is in a sling.'},
  {id:'griet',seed:1,name:'Griet Quill',hand:'h-griet',ok:false,why:'Griet Quill cannot write. She would have drawn a pear.'},
  {id:'baak',seed:4,name:'C. Baak, ten past four',hand:'h-baak',ok:true,why:'Baak signed, with the hour, by a clock that has stopped.'},
  {id:'vos',seed:6,name:'Capt. Joris Vos',hand:'h-vos',ok:false,why:'Captain Vos has been at sea since Sunday.'},
  {id:'agnes',seed:5,name:'✝ Agnes',hand:'h-agnes',ok:true,why:'Sister Agnes signed, cross first. She has patients who cannot swim.'},
  {id:'daal',seed:2,name:'Pieter Daal',hand:'h-daal2',ok:false,why:'Pieter Daal died in March. His grandson always adds “the younger.”'},
];
