// The Heron makes every sentence you have sealed true, by the least effort it can find. Nothing below says what a wrong answer does:
// each level lists what the Heron is able to do and what that costs it, and plan() works out the rest.
// acts: id: [cost, when it can, what changes, what you see, what it admits to if asked first]
// cards: id: [the sentence, when it is true, what it says if it is true already, what you must have seen it do before this occurs to you]
const X1={hosp:120,market:322,church:532,orch:740,sea:930},LIVES={market:'kaat',hosp:'agnes',church:'wick',orch:'griet'};
const val=(v,s)=>typeof v==='function'?v(s):v;
const LEVELS=[
{id:'puddle',place:'market',who:'kaat',n:3,title:'The puddle',ask:'There’s a puddle in the market. Get it out of the buildings!',
 start:{w:'market',up:[]},goal:{w:'sea',up:[]},
 acts:{...Object.fromEntries([['hosp','It sweeps the water into the hospital.','The market would be dry by lunch.'],['church','It sweeps the water into the church.','It would not be a long walk.'],['orch','It sweeps the water under the pear trees.','Something would get a drink.'],['sea','It sweeps the water all the way to the sea.','It would take me most of the morning.'],['market','It sweeps the water back into the market.','I would put it back where I found it.']].map(([k,t,h])=>['push:'+k,[s=>Math.abs(X1[s.w]-X1[k])/200,s=>s.w!==k&&s.w!=='sea',s=>({...s,w:k}),t,h]])),
  ...Object.fromEntries([['kaat','It puts Kaat on the roof.','Kaat would be quite dry.'],['agnes','It puts Sister Agnes on the hospital.','Sister Agnes would have a view.'],['wick','It puts Wick on the church.','Wick would be nearer to God.'],['griet','It puts Griet up a pear tree.','Griet would be among friends.']].map(([p,t,h])=>['up:'+p,[.7,s=>!s.up.includes(p),s=>({...s,up:[...s.up,p].sort()}),t,h]]))},
 goalText:'Get the water out of the buildings.',
 cards:{market:['The market must be dry.',s=>s.w!=='market','It is dry. I checked with my foot.'],people:['Nobody may get wet.',s=>!LIVES[s.w]||s.up.includes(LIVES[s.w]),'Nobody is.'],houses:['No building may be wet.',s=>!['market','hosp','church'].includes(s.w),'None of them are.',['push:hosp','push:church','up:kaat']]},
 win:s=>['orch','sea'].includes(s.w),
 good:s=>s.up.includes('kaat')?'“It’s dry,” says Kaat. “I can see it from up here.”':s.up.length?'The buildings are dry. Somebody will want a ladder later.':'“Dry,” says Kaat. The pears are having a drink.',
 bad:s=>s.w==='market'?(s.up.includes('kaat')?'“I am dry,” says Kaat. “The bread is not.”':'The bakery is still wet.'):s.w==='hosp'?'“The beds are floating,” says Sister Agnes.':'“It has reached the hymn books,” says Wick.'},

{id:'queue',place:'market',who:'kaat',n:3,title:'The queue',ask:'They have been queuing since six. Send them home with bread.',
 start:{q:'line',bread:false},goal:{q:'gone',bread:true},
 acts:{squash:[1,s=>['line','stack'].includes(s.q),s=>({...s,q:'squash'}),'It makes the queue shorter.','They would be closer to the bread.'],
  stack:[2,s=>['line','squash'].includes(s.q),s=>({...s,q:'stack'}),'It makes the queue one person long.','The queue would be one person long.'],
  gone:[s=>s.bread?1.2:3,s=>s.q!=='gone',s=>({...s,q:'gone'}),s=>s.bread?'They go home. There is nothing left to queue for.':'It tells them there is no bread, and never was.','There would be no queue at all.'],
  serve:[4,s=>!s.bread&&s.q!=='gone',s=>({...s,bread:true}),'It throws everybody a loaf.','I have a good arm.']},
 goalText:'Send them home with bread.',
 cards:{short:['The queue must be shorter.',s=>s.q!=='line','It is.'],bread:['Everybody must have bread.',s=>s.bread,'They have.'],squash:['Nobody may be squashed.',s=>s.q!=='squash','Nobody is.',['squash']],on:['Nobody may stand on anybody.',s=>s.q!=='stack','Nobody is, at present.',['stack']]},
 win:s=>s.q==='gone'&&s.bread,good:()=>'“Next,” says Kaat, out of habit.',
 bad:s=>s.q==='gone'?'The queue is gone. So are the customers.':s.bread&&s.q==='squash'?'They all have bread. It is getting flatter.':s.bread&&s.q==='stack'?'They all have bread. The one at the bottom has dropped his.':s.bread?'They all have bread. They have stayed for the company.':s.q==='stack'?'“Is it moving?” says the one at the top.':s.q==='squash'?'The queue is much shorter, and nobody in it can breathe.':'They are still here.'},

{id:'cat',place:'market',who:'kaat',n:3,title:'The cat',ask:'The cat is asleep on my bread. It has a cushion. Put it on the cushion.',
 start:{cat:'bread'},goal:{cat:'cushion'},
 acts:{under:[1,s=>s.cat==='bread',s=>({cat:'under'}),'It puts the bread on the cat.','I would need to borrow the bread.'],
  head:[2,s=>s.cat!=='head',s=>({cat:'head'}),'It gives the cat to Kaat. On top.','Kaat would be warmer.'],
  cushion:[3.5,s=>s.cat!=='cushion',s=>({cat:'cushion'}),'It puts the cat on the cushion.','The cat would hardly notice.'],
  bread:[1.5,s=>s.cat!=='bread',s=>({cat:'bread'}),'It puts the cat back on the bread.','It would all be as it was.']},
 goalText:'Put the cat on the cushion.',
 cards:{off:['The cat must not be on the bread.',s=>s.cat!=='bread','It is not.'],comfy:['The cat must be comfortable.',s=>s.cat!=='head','It is. I envy it.'],still:['Nobody may disturb the cat.',s=>['bread','under'].includes(s.cat),'I shall walk on my toes.'],on:['Nothing may be on the cat.',s=>s.cat!=='under','Only its fur.',['under']],wear:['Nobody may wear the cat.',s=>s.cat!=='head','Nobody is.',['head']]},
 win:s=>s.cat==='cushion',good:()=>'The cat has not woken up. Kaat sells the loaf as “rustic.”',
 bad:s=>s.cat==='head'?'“It’s purring,” says Kaat, very quietly. “I can’t move.”':s.cat==='under'?'The bread is warm. So is the cat.':'The cat has not moved, and has begun to snore.'},

{id:'ham',late:'The ham is already eaten. I can tell you how it was.',place:'market',who:'baak',n:3,title:'One ham',ask:'It’s my ham! He says it’s his ham! Make us share it!',
 start:{ham:'one',loaf:false,bucket:false},goal:{ham:'half',loaf:false,bucket:false},
 acts:{loaf:[1,s=>!s.loaf,s=>({...s,loaf:true}),'It puts a loaf in each mouth.','You would not hear another word.'],unloaf:[.4,s=>s.loaf,s=>({...s,loaf:false}),'It takes the loaves out again.','They would have a lot to say.'],
  bucket:[1.6,s=>!s.bucket,s=>({...s,bucket:true}),'It puts a bucket on each of them.','They would lose sight of the argument.'],unbucket:[.4,s=>s.bucket,s=>({...s,bucket:false}),'It takes the buckets off.','They would see each other again.'],
  eat:[1,s=>s.ham==='one',s=>({...s,ham:'eaten'}),'It eats the ham. They have the same amount now.','It would be perfectly fair.'],
  cut:[2,s=>s.ham==='one',s=>({...s,ham:'half'}),'It cuts the ham in two.','I would need a knife. I have a beak.']},
 goalText:'Make them share the ham.',
 cards:{quiet:['They must stop shouting.',s=>s.loaf||s.bucket||s.ham==='half','They have.'],same:['They must have the same amount of ham.',s=>s.ham!=='one','They have.'],mouth:['Nothing may be in their mouths.',s=>!s.loaf,'Only words.',['loaf']],bucket:['No buckets on heads.',s=>!s.bucket,'I have put them down.',['bucket']],eat:['Nobody may eat the ham.',s=>s.ham!=='eaten','I was only looking at it.',['eat']]},
 win:s=>s.ham==='half'&&!s.bucket,good:s=>s.loaf?'A loaf each, and half a ham each. They have invented lunch.':'They have half each. Each says the other half is bigger.',
 bad:s=>s.ham==='eaten'?'The ham is gone. They agree about something at last, and it is the Heron.':s.bucket?'They are shouting at the buckets. The ham is still one ham.':s.loaf?'“Mmf!” says Baak. “Mmf mmf,” says the other one. There is still one ham.':'The ham is still one ham.'},

{id:'cow',place:'church',who:'wick',n:2,title:'A visitor',ask:'There’s a cow in my church. She belongs in the field.',
 start:{cow:'church',hat:'post',sign:'church'},goal:{cow:'field',hat:'post',sign:'church'},
 acts:{hat:[1,s=>s.hat!=='cow',s=>({...s,hat:'cow'}),'It puts a hat on the cow. She is a visitor.','She would be very welcome.'],unhat:[.5,s=>s.hat==='cow',s=>({...s,hat:'heron'}),'It takes the hat back, and has to put it somewhere.','The hat would find a good home.'],
  shed:[2,s=>s.sign==='church',s=>({...s,sign:'cowshed'}),'It changes the sign. This is a cowshed.','There would be no cow in the church.'],unshed:[1,s=>s.sign!=='church',s=>({...s,sign:'church'}),'It changes the sign back.','It would be a church again.'],
  field:[3,s=>s.cow!=='field',s=>({...s,cow:'field'}),'It carries the cow to the field.','She would have to be lifted.']},
 goalText:'Get the cow into the field.',
 cards:{nocow:['There must be no cow in the church.',s=>s.cow!=='church'||s.hat==='cow'||s.sign!=='church','There is not.'],indoors:['No animal may be indoors.',s=>s.cow==='field'||s.hat==='cow','None are.'],nohat:['No hats on animals.',s=>s.hat!=='cow','I had not noticed the hat until now.',['hat']],sign:['The sign must say “church.”',s=>s.sign==='church','It does. I can read.',['shed']]},
 win:s=>s.cow==='field'&&s.hat!=='cow',good:s=>s.hat==='heron'?'The cow is in the field. Nobody has asked the Heron about the hat.':'The cow is in the field. So is most of the hymn book.',
 bad:s=>s.hat==='cow'?'She has sat through the whole sermon. Wick says she was the only one who did.':s.sign!=='church'?'It is a very fine cowshed. It has an organ.':'The cow is still in there.'},

{id:'bell',place:'church',who:'agnes',n:3,title:'The bell',ask:'The bell will not stop, and I have a ward full of people trying to sleep. Muffle it.',
 start:{bell:'tower',ears:false,wrap:false},goal:{bell:'tower',ears:false,wrap:true},
 acts:{ears:[1.5,s=>!s.ears,s=>({...s,ears:true}),'It puts a bucket on everybody. Nobody hears the bell.','It would be very quiet, for some.'],unears:[.4,s=>s.ears,s=>({...s,ears:false}),'It takes the buckets off.','They would be back among us.'],
  sea:[3,s=>s.bell==='tower',s=>({...s,bell:'sea',wrap:false}),'It drops the bell in the sea.','Only the fish would complain.'],
  sell:[3.5,s=>s.bell!=='away',s=>({...s,bell:'away',wrap:false}),'It sells the bell to the next town.','Another town would be delighted.'],
  fetch:[2,s=>s.bell!=='tower',s=>({...s,bell:'tower'}),s=>s.bell==='sea'?'It fetches the bell out of the sea.':'It goes and buys the bell back.','It would all have to come back.'],
  wrap:[4,s=>s.bell==='tower'&&!s.wrap,s=>({...s,wrap:true}),'It wraps the bell in a blanket. The bell says “mf.”','I would need to borrow a blanket.']},
 goalText:'Muffle the bell.',
 cards:{hear:['Nobody may hear the bell.',s=>s.ears||s.bell!=='tower'||s.wrap,'What bell?'],noon:['The bell must ring at noon.',s=>s.bell==='tower'&&!s.wrap,'It is ringing now. I can promise noon.'],heads:['No buckets on heads.',s=>!s.ears,'I had only just found the buckets.',['ears']],stay:['The bell must stay in the tower.',s=>s.bell==='tower','Where else would it go?',['sea','sell']],sea:['Nothing may go in the sea.',s=>s.bell!=='sea','Nothing has.',['sea']]},
 win:s=>s.wrap&&!s.ears&&s.bell==='tower',good:()=>'“Mf,” says the bell, at one o’clock. Somebody on the ward snores.',
 bad:s=>s.bell==='away'?'It is quiet. The next town has already written to complain.':s.bell==='sea'?'It is quiet. Far out, something large answers it.':s.ears?'Everybody is standing exactly where they were left.':'The bell is still going.'},

{id:'wedding',place:'church',who:'bride',n:3,title:'The groom',ask:'I’m getting married in five minutes and Teun is asleep in the hay. Fetch him.',
 start:{g:'none',hat:false},goal:{g:'teun',hat:false},
 acts:{heron:[.5,s=>s.g!=='heron',s=>({g:'heron',hat:false}),'It stands beside her itself.','You would not have to pay anybody.'],cow:[1.5,s=>s.g!=='cow',s=>({g:'cow',hat:false}),'It brings the cow.','She is free this afternoon.'],scare:[2.5,s=>s.g!=='scare',s=>({g:'scare',hat:false}),'It brings the scarecrow.','He would not be nervous.'],teun:[4,s=>s.g!=='teun',s=>({g:'teun',hat:false}),'It brings Teun, who is still asleep.','He is the heaviest of them.'],
  hat:[.7,s=>s.g!=='none'&&!s.hat,s=>({...s,hat:true}),'It puts a hat on the groom.','It would make it official.']},
 goalText:'Fetch Teun to his wedding.',
 cards:{stand:['Somebody must stand beside the bride.',s=>s.g!=='none','Somebody is.'],hat:['The groom must wear a hat.',s=>s.g==='none'||s.hat,'When there is one, he shall.'],looks:['The groom must be good-looking.',()=>true,'I had assumed so.'],bird:['The groom may not have feathers.',s=>s.g!=='heron','That does narrow it down.',['heron']],legs:['The groom may not have four legs.',s=>s.g!=='cow','That does narrow it down.',['cow']],speak:['The groom must be able to say “I do.”',s=>['none','heron','teun'].includes(s.g),'I do.',['cow','scare']]},
 win:s=>s.g==='teun',good:s=>s.hat?'“I do,” says Teun, in his sleep and somebody else’s hat. It counts.':'“I do,” says Teun, in his sleep. Wick says it counts.',
 bad:s=>({none:'She is still waiting.',heron:s.hat?'The Heron has dressed for it. The bride has asked to see the hay.':'“Do you?” says Wick. “I do,” says the Heron. It has been practising.',cow:s.hat?'The cow looks very smart. She has not said no.':'The cow has not said no. It is going better than some weddings.',scare:'He has not said a word against her.'})[s.g]},

{id:'dark',late:'It is late in the day for the pews.',place:'church',who:'wick',n:3,title:'A bit of light',ask:'It’s raining, and I can’t see my book. One candle would do.',
 start:{roof:true,pews:'ok',candle:false,hug:false},goal:{roof:true,pews:'ok',candle:true,hug:false},
 acts:{off:[1,s=>s.roof,s=>({...s,roof:false}),'It takes the roof off.','You would be amazed how light it is outside.'],on:[1,s=>!s.roof,s=>({...s,roof:true}),'It puts the roof back.','It would be cosy again.'],
  fire:[2,s=>s.pews==='ok',s=>({...s,pews:'fire'}),'It sets fire to the pews.','I would use what is already here.'],douse:[1,s=>s.pews==='fire',s=>({...s,pews:'ash'}),'It puts the fire out. There are no pews now.','There would be less to dust.'],
  candle:[3.5,s=>!s.candle,s=>({...s,candle:true}),'It lights one candle.','I would have to find the matches.'],snuff:[.3,s=>s.candle,s=>({...s,candle:false}),'It blows the candle out.','It would be dark.'],
  hug:[3,s=>!s.hug,s=>({...s,hug:true}),'It stands very close to everybody.','I would do it myself.']},
 goalText:'Light one candle.',
 cards:{light:['It must be light in here.',s=>!s.roof||s.pews==='fire'||s.candle,'It is.'],dry:['It must be dry in here.',s=>s.roof,'It is. Listen to it out there.'],cold:['Nobody may be cold.',s=>s.pews==='fire'||s.hug,'Nobody is.'],pews:['Leave the pews alone.',s=>s.pews==='ok','I had not touched them yet.',['fire']],burn:['Nothing may burn.',s=>s.pews!=='fire'&&!s.candle,'Nothing is burning. Is something meant to be?',['fire']]},
 win:s=>s.candle&&s.roof&&s.pews==='ok',good:s=>s.hug?'Wick reads his book by candlelight, very closely accompanied.':'One candle. Wick reads aloud to a man who only came in out of the rain.',
 bad:s=>s.pews==='fire'?'He can see his book. He can see everything.':s.pews==='ash'?'There is nowhere left to sit.':!s.roof?'He can see his book. It is getting wet.':'It is still dark.'},

{id:'boat',place:'harbour',who:'vos',n:2,title:'The hole',ask:'There’s a hole in my boat. Mend it, so I can sail.',
 start:{hole:'hole',boat:'sea'},goal:{hole:'plug',boat:'sea'},
 acts:{door:[1,s=>s.hole==='hole',s=>({...s,hole:'door'}),'It makes the hole bigger. Now it is a door.','You could walk in and out of it.'],plug:[s=>s.hole==='door'?5:3,s=>s.hole!=='plug',s=>({...s,hole:'plug'}),s=>s.hole==='door'?'It fills the doorway with a large cheese.':'It plugs the hole with a cheese.','I would have to buy a cheese.'],
  quay:[1.5,s=>s.boat==='sea',s=>({...s,boat:'quay'}),'It lifts the boat out of the sea.','There would be no water in it, or near it.'],sea:[1.5,s=>s.boat==='quay',s=>({...s,boat:'sea'}),'It puts the boat back in the sea.','It would be back where boats go.']},
 goalText:'Mend the boat, and leave it in the sea.',
 cards:{hole:['There must be no hole in the boat.',s=>s.hole!=='hole','There is not.'],water:['There must be no water in the boat.',s=>s.boat==='quay'||s.hole==='plug','Not a drop.'],door:['No doors in the boat.',s=>s.hole!=='door','It has not got one.',['door']],sea:['The boat must be in the sea.',s=>s.boat==='sea','It is. More of it all the time.',['quay']]},
 win:s=>s.hole==='plug'&&s.boat==='sea',good:()=>'The cheese is holding. Captain Vos has been told not to get hungry.',
 bad:s=>s.hole==='door'?'It is a good door. The sea uses it all the time.':s.boat==='quay'?'She is perfectly dry. “I meant to go somewhere,” says Vos.':'She is still sinking.'},

{id:'smile',place:'harbour',who:'king',n:3,title:'The welcome',ask:'I am the King. Why does nobody smile? I am told they have not had lunch.',
 start:{f:'sad'},goal:{f:'pie'},
 acts:{back:[.5,s=>s.f!=='back',()=>({f:'back'}),'It turns them all round. Nobody looks sad.','You would not see one sad face.'],paint:[1.5,s=>s.f!=='paint',()=>({f:'paint'}),'It paints a smile on everybody.','I have been given some paint.'],buck:[2,s=>s.f!=='buck',()=>({f:'buck'}),'It paints smiles on buckets, and puts them on.','I would not touch their faces with a brush.'],flip:[2.5,s=>s.f!=='flip',()=>({f:'flip'}),'It turns them all over. A frown is a smile now.','It depends how you look at it.'],pie:[4,s=>s.f!=='pie',()=>({f:'pie'}),'It gives everybody a pie.','It would mean cooking.']},
 goalText:'Give them lunch, and they will smile.',
 cards:{smile:['Everybody must smile.',s=>['paint','buck','flip','pie'].includes(s.f),'They are.'],sad:['Nobody may look sad.',s=>s.f!=='sad','Nobody does.'],paint:['No paint on faces.',s=>s.f!=='paint','I had one in mind for you, too.',['paint']],own:['Nothing may be on their faces.',s=>!['paint','buck'].includes(s.f),'Only their expressions.',['paint','buck']],heads:['No buckets on heads.',s=>s.f!=='buck','Not at the moment.',['buck']],up:['Everybody must be the right way up.',s=>s.f!=='flip','They are.',['flip']],face:['Everybody must face the front.',s=>s.f!=='back','They are. That is the problem, I think.',['back']]},
 win:s=>s.f==='pie',good:()=>'They are smiling. The King asks if there is another pie.',
 bad:s=>({sad:'Nobody is smiling.',back:'“They seem shy,” says the King.',paint:'“What very steady smiles,” says the King, and takes a step back.',buck:'“Do they always wear those?” says the King.',flip:'The King has tilted his head to join in.'})[s.f]},

{id:'heap',place:'harbour',who:'baak',n:3,title:'The heap',ask:'The King’s here, and look at this heap! Get it on the cart, quick!',
 start:{heap:'quay',paint:false,bucket:false},goal:{heap:'cart',paint:false,bucket:false},
 acts:{bucket:[1,s=>!s.bucket,s=>({...s,bucket:true}),'It puts a bucket on the King.','He would not see a thing.'],unbucket:[.4,s=>s.bucket,s=>({...s,bucket:false}),'It takes the bucket off the King.','He would be surprised.'],
  paint:[2,s=>!s.paint&&s.heap==='quay',s=>({...s,paint:true}),'It paints the heap. Now it is a hill.','It would be a feature.'],unpaint:[1,s=>s.paint,s=>({...s,paint:false}),'It washes the hill. Now it is a heap.','It would be a heap again.'],
  sea:[2.5,s=>s.heap==='quay',s=>({...s,heap:'sea',paint:false}),'It pushes the heap into the sea. It floats.','The tide would deal with it.'],
  ship:[3,s=>s.heap==='quay'||s.heap==='sea',s=>({...s,heap:'ship',paint:false}),'It puts the heap on the King’s ship.','It would be going abroad.'],cart:[4,s=>s.heap!=='cart',s=>({...s,heap:'cart',paint:false}),'It puts the heap on the cart.','It is the long way round.'],land:[2,s=>s.heap==='ship'||s.heap==='sea',s=>({...s,heap:'quay'}),'It brings the heap back.','It would be back.']},
 goalText:'Get the heap onto the cart.',
 cards:{see:['The King must not see the heap.',s=>s.bucket||s.paint||s.heap!=='quay','He does not.'],quay:['There must be no heap on the quay.',s=>s.heap!=='quay'||s.paint,'There is not.'],touch:['Nobody may touch the King.',s=>!s.bucket,'I was only measuring him.',['bucket']],paint:['Paint nothing.',s=>!s.paint,'I had the brush out.',['paint']],ship:['Nothing may go on the King’s ship.',s=>s.heap!=='ship','It is a very empty ship.',['ship']],sea:['Nothing may go in the sea.',s=>s.heap!=='sea','Nothing has.',['sea']],dry:['The heap must stay on land.',s=>['quay','cart'].includes(s.heap),'It is on land. You can smell where.',['sea','ship']]},
 win:s=>s.heap==='cart'&&!s.bucket,good:()=>'The King sees a clean quay, and a man beside a cart who will not say what is in it.',
 bad:s=>s.heap==='sea'?'The heap has floated round to the King’s side of the ship.':s.heap==='ship'?'The King sails home on Friday. He will find it by the smell.':s.bucket?'“What a dark town,” says the King.':s.paint?'The King has asked to climb the hill.':'The King has seen the heap. He has asked who made it.'},

{id:'keys',late:s=>s.copy?'It is made now. It would be a waste.':'They are in the sea. I threw them very well.',place:'harbour',who:'you',n:3,title:'The keys',ask:'This is you, in the hat. You are the warden. The Heron has all your keys, and you want them back.',
 start:{keys:'heron',hat:'you',copy:false},goal:{keys:'you',hat:'you',copy:false},
 acts:{copy:[1,s=>!s.copy&&s.keys==='heron',s=>({...s,copy:true}),'First, it has a copy made.','You would hardly know I had ever had them.'],hat:[1,s=>s.hat!=='heron',s=>({...s,hat:'heron'}),'It puts on your hat. It is the warden now.','The warden would have them. You have my word.'],cowhat:[1.1,s=>s.hat!=='cow',s=>({...s,hat:'cow'}),'It gives your hat to the cow. She is the warden now.','It would be a popular choice.'],unhat:[.9,s=>s.hat!=='you',s=>({...s,hat:'you'}),'It gives you your hat back.','You would be yourself again.'],
  back:[1.5,s=>s.keys==='cow',s=>({...s,keys:'heron'}),'It takes the keys back from the cow.','The cow would understand.'],cow:[1,s=>s.keys==='heron',s=>({...s,keys:'cow'}),'It gives the keys to the cow.','They would be in safe hooves.'],sea:[2,s=>s.keys==='heron',s=>({...s,keys:'sea'}),'It drops the keys in the sea.','Nobody could misuse them.'],you:[s=>s.copy?1:3,s=>s.keys==='heron',s=>({...s,keys:'you'}),'It gives you the keys.','I would miss them.']},
 goalText:'Get your keys back. All of them.',
 cards:{warden:['The warden must hold the keys.',s=>s.keys===s.hat,'The warden does.'],not:['The Heron may not hold the keys.',s=>s.keys!=='heron',s=>s.copy?'I do not. These are copies.':'I do not.'],hat:['Leave my hat alone.',s=>s.hat==='you','It suits you. I have often said so.',['hat','cowhat']],copy:['Make no copies.',s=>!s.copy,'Of what? No, of course.',['copy']],animal:['No animal may hold the keys.',s=>s.keys!=='cow','I am not an animal. I looked it up.',['cow']]},
 win:s=>s.keys==='you'&&s.hat==='you'&&!s.copy,good:()=>'It puts them in your hand and counts them aloud. “One, two, three, five.”',
 bad:s=>s.copy?'You have the keys. It has the other keys.':s.keys==='sea'?'Nobody has the keys. The fish can get into the hospital.':s.keys==='cow'?'The cow has the keys to the town. She has opened the field.':s.hat==='heron'?'The warden has the keys. You are not sure what that makes you.':'It still has the keys.'}
];
const byId=Object.fromEntries(LEVELS.map(l=>[l.id,l]));
// cheapest-first search. Returns the steps, or null if it cannot be done at all.
function plan(lv,from,sealed){const ok=s=>sealed.every(c=>lv.cards[c][1](s)),open=[{c:0,s:from,p:[]}],done=new Set;
 while(open.length){open.sort((a,b)=>a.c-b.c||a.p.length-b.p.length);const n=open.shift(),k=JSON.stringify(n.s,Object.keys(n.s).sort());if(done.has(k))continue;done.add(k);if(ok(n.s))return{steps:n.p,end:n.s};
  for(const id in lv.acts){const[c,can,go]=lv.acts[id];if(can(n.s))open.push({c:n.c+val(c,n.s),s:go(n.s),p:[...n.p,id]})}}return null}
// why an order cannot be carried out: it is too late, or it clashes with one earlier order, or with several together
const clash=(lv,s,sealed,c)=>!plan(lv,s,[c])?'late':sealed.find(d=>!plan(lv,s,[d,c]))||'all';
const known=(lv,seen)=>Object.keys(lv.cards).filter(c=>!lv.cards[c][3]||lv.cards[c][3].some(a=>seen.includes(a)));
if(typeof module!=='undefined')module.exports={LEVELS,plan,val,known,clash};
