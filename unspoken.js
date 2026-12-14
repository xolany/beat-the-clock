'use strict';
const $=id=>document.getElementById(id);
const agree=['Strongly disagree','Disagree','Neither agree nor disagree','Agree','Strongly agree'];
const explore=['Definitely interested','Curious','Discuss first','Not interested'];
const truth=['Yes','No','Not sure'];
const likely=['Me','My partner','Both of us','Neither of us'];
const scale=Array.from({length:10},(_,i)=>String(i+1));
const topics={fun:'Funny truths',affection:'Attraction & chemistry',needs:'Unspoken · confessions & private wishes',explore:'Curiosity & adventure',talk:'Speaking freely',future:'Favourites & hidden talents',past:'Never have I ever',fantasy:'Imagine if…',taste:'This or that',character:'Unpopular opinions',memories:'Back in the day',wild:'Would you dare?'};
const bank=[];
function add(topic,text,opts,suggestion='',positive=[]){bank.push({topic,text,opts,suggestion,positive,relative:opts===likely})}
const A=(t,q)=>add(t,q,agree), N=(t,q)=>add(t,q,scale), E=(t,q,s)=>add(t,q,explore,s,[0]), M=(t,q,o,s='',p=[])=>add(t,q,o,s,p), W=(q)=>add('fun',q,likely);
M('fun','What is your most likely guilty pleasure?',['Reality TV','Midnight snacks','Gossip','Singing alone']);
W('Who is more likely to laugh at the wrong moment?');
W('Who is more likely to start dancing in a supermarket?');
W('Who is more likely to order food they cannot finish?');
W('Who is more likely to survive on a deserted island?');
W('Who is more likely to fall asleep during a movie?');
W('Who is more likely to accidentally reveal a surprise?');
W('Who is more likely to get lost even with GPS?');
M('fun','You find R1,000 in an old jacket. What do you do?',['Spend it on food','Save it','Buy something silly','Book an experience']);
M('fun','Which would make you laugh more?',['Impersonations','Terrible jokes']);
E('fun','Would you enjoy an outrageous dance-off at home?','Try a silly dance-off at home.');
E('fun','Would you enjoy a blind taste-test challenge?','Set up a blind taste test with favourite snacks.');
M('fun','Which embarrassing moment would you rather experience?',['Tripping in public','Calling someone the wrong name','Singing the wrong lyrics','Waving at a stranger']);
W('Who is more likely to talk to themselves out loud?');
M('fun','If you could be famous for something ridiculous, what would it be?',['A viral dance','A bizarre invention','A cooking disaster','A comedy catchphrase']);
M('affection','What do you find most naturally attractive?',['Confidence','A sense of humour','A beautiful voice','A mysterious personality']);
M('affection','Which romantic atmosphere appeals to you most?',['Soft lighting','Bright natural light','Music and candles','No special setup']);
M('affection','What is more appealing?',['Slow anticipation','Spontaneous excitement']);
M('affection','Which compliment would you most enjoy?',['You look incredible','You are fascinating','You make me laugh','You have irresistible confidence']);
A('affection','A little mystery makes someone more attractive to me.');
A('affection','I find prolonged eye contact exciting.');
A('affection','I enjoy being flirted with in unexpected moments.');
N('affection','How much do you enjoy being the centre of attention?');
N('affection','How much do you enjoy romantic surprises?');
E('affection','Would you enjoy a private slow dance?','Put on a favourite song and slow dance.');
E('affection','Would you enjoy dressing up for a glamorous evening at home?','Plan a glamorous dress-up evening.');
E('affection','Would you enjoy a candlelit massage evening?','If both still want to, plan a relaxing massage evening.');
M('affection','Which kind of flirting appeals to you most?',['Playful teasing','Sweet messages','A meaningful look','Direct compliments']);
M('affection','Which kind of romantic initiative feels most appealing to you?',['Taking the lead','Being invited to follow','Taking turns','Deciding together']);
M('affection','Have you ever been surprised by what you found attractive in someone?',truth);
A('needs','There are wishes I have never put into words.');
M('needs','Have you ever had a crush that you kept entirely to yourself?',truth);
M('needs','Have you ever felt attracted to someone who was completely different from your usual type?',truth);
M('needs','Have you ever pretended not to be curious about something that actually interested you?',truth);
N('needs','How much do you enjoy being adventurous when no one is watching?');
N('needs','How much do you enjoy a sense of mystery?');
M('needs','Which kind of secret wish would you find easiest to admit?',['A romantic wish','An adventure','A creative ambition','A funny guilty pleasure']);
M('needs','What would you most like to experience just once?',['Perform on stage','Travel somewhere alone','Be pampered all day','Try something completely unexpected']);
M('needs','Which feeling do you secretly enjoy most?',['Being admired','Being surprised','Feeling daring','Being completely relaxed']);
M('needs','Which hidden talent would you love to possess?',['Dancing','Singing','Acting','Reading people']);
M('needs','Have you ever had a romantic daydream that surprised you?',truth);
A('needs','I enjoy playful attention more than I usually admit.');
M('needs','Have you ever flirted your way out of an awkward situation?',truth);
M('needs','Which kind of personal story would you enjoy telling?',['A surprising first impression','An embarrassing confession','A secret ambition','A funny coincidence']);
M('needs','What would make a free day feel luxurious?',['No responsibilities','Being spoiled','Doing something unusual','Peace and privacy']);
E('explore','Would you enjoy going on a mystery date without knowing the destination?','Plan a mystery date with agreed limits.');
E('explore','Would you enjoy a weekend somewhere neither of you has visited?','Pick a new destination to explore.');
E('explore','Would you enjoy pretending to meet for the first time at a cafe?','Try a playful pretend first meeting at a cafe.');
E('explore','Would you enjoy a private themed evening with costumes and music?','Choose a theme and make a playlist.');
E('explore','Would you enjoy sending a surprising flirty voice note?','Try exchanging playful voice notes.');
E('explore','Would you enjoy a relaxing candlelit bath together?','Plan a candlelit bath if you both still want to.');
E('explore','Would you enjoy taking turns choosing mystery activities for an evening?','Each choose one surprise activity within agreed limits.');
E('explore','Would you enjoy a game where you share one surprising wish each?','Share one wish each, only if you still feel comfortable.');
E('explore','Would you enjoy dancing privately just for fun?','Choose a song each for a private dance evening.');
E('explore','Would you enjoy a private evening with all phones switched off?','Put phones away for an evening of your choice.');
E('explore','Would you enjoy a spontaneous day trip with no fixed itinerary?','Pick a day for an unplanned adventure.');
M('explore','How do you like to discover something unfamiliar?',['Research it first','Ease into it slowly','Let someone surprise me','Jump straight in']);
A('explore','I enjoy imagining possibilities even when I would not actually try them.');
N('explore','How much do you enjoy novelty for its own sake?');
M('explore','Which sounds more exciting?',['A familiar favourite','A completely new experience']);
M('talk','How would you ask someone about a private desire?',['Directly but gently','Through a playful question','By describing a hypothetical','By asking if they are open to talking']);
M('talk','Which opening line would you find easiest to respond to?',['Can I ask something curious?','Have you ever wondered about this?','Would you be interested in this?','Want to hear a confession?']);
M('talk','Which way of revealing a surprising truth feels most natural?',['Face to face','Through a game','With humour','In a quiet private moment']);
M('talk','When you say maybe to an unfamiliar idea, what do you usually mean?',['I need time','I need more information','I am curious but unsure','I have not decided']);
A('talk','A playful question can make an awkward topic easier to discuss.');
A('talk','I enjoy hearing a surprising opinion even when I disagree.');
A('talk','Being curious about something does not mean wanting to do it.');
A('talk','I sometimes find it easier to be honest through a game.');
N('talk','How much do you enjoy deep conversations late at night?');
N('talk','How comfortable are you sharing an unusual preference?');
E('talk','Would you enjoy a game of surprising confessions?','Try a confession game, with permission to pass.');
M('talk','Which kind of question do you find most interesting?',['Have you ever…','Would you rather…','What if…','How much do you…']);
M('talk','When you hear an unexpected answer, what is your first instinct?',['Ask a follow-up','Laugh if it is funny','Think quietly','Share my own answer']);
A('talk','I enjoy being asked questions I have never considered before.');
A('talk','I prefer honesty to an answer chosen just to please someone.');
M('future','Which era would you visit for one evening?',['1920s jazz club','1970s disco','1990s concert','A city in the future']);
M('future','Which private escape appeals to you most?',['A beach villa','A mountain cabin','A luxury hotel','A quiet countryside cottage']);
M('future','What would you choose for a whole day of indulgence?',['Spa day','Food tasting','Shopping','Sleeping and movies']);
M('future','Which skill would you learn instantly?',['Play an instrument','Speak another language','Dance beautifully','Cook like a chef']);
M('future','Which would be your dream invitation?',['A film premiere','A private concert','A luxury dinner','An exclusive adventure']);
M('future','Which music would you put on when alone?',['Soul or R&B','Dance music','Jazz','Pop or rock']);
M('future','Which would you rather have?',['More free time','More energy']);
N('future','How much do you enjoy being surprised?');
N('future','How much do you enjoy a little friendly competition?');
A('future','I enjoy revisiting things I loved when I was younger.');
A('future','I would enjoy learning a skill purely for fun.');
E('future','Would you enjoy recreating a night from a favourite decade?','Pick a decade and enjoy its music and style.');
E('future','Would you enjoy a night of blind food tasting and guessing?','Organise a tasting evening with foods you both like.');
M('future','Which would you choose for a surprise weekend?',['Live music','A food festival','A scenic road trip','A relaxing retreat']);
M('future','Which kind of compliment would you most remember?',['You are original','You are hilarious','You are courageous','You have great taste']);
M('past','Have you ever rehearsed a conversation in the mirror?',truth);
M('past','Have you ever pretended to understand something to avoid asking?',truth);
M('past','Have you ever given a fake name just for fun?',truth);
M('past','Have you ever laughed so hard you could not speak?',truth);
M('past','Have you ever had a completely unexpected crush?',truth);
M('past','Have you ever made an impulsive decision that turned out brilliantly?',truth);
M('past','Have you ever kept a harmless guilty pleasure secret for years?',truth);
M('past','Have you ever danced alone as if you were on stage?',truth);
M('past','Have you ever changed your opinion after trying something you thought you would hate?',truth);
M('past','Have you ever secretly enjoyed being mistaken for someone younger?',truth);
M('past','Have you ever wanted to disappear from a party without saying goodbye?',truth);
M('past','Have you ever bought something ridiculous just because it made you happy?',truth);
M('fantasy','If money and time were no obstacle, which would you try first?',['A month on a tropical island','A world food tour','A luxury train journey','A creative retreat']);
M('fantasy','If you could be anonymous for one evening, where would you go?',['A masquerade ball','A comedy club','A live concert','A quiet rooftop lounge']);
M('fantasy','If you could borrow one talent for a day, which would it be?',['Perfect singing','Brilliant dancing','Comedy genius','Master cooking']);
M('fantasy','Which fictional invitation would you accept?',['A royal banquet','A secret garden party','A moonlit cruise','A movie premiere']);
M('fantasy','Which life would you try for a week?',['Artist','Explorer','Celebrity','Chef']);
M('fantasy','If you could teleport tonight, where would you go?',['Paris','Zanzibar','New York','A secluded mountain lodge']);
M('fantasy','Which imaginary superpower would you choose?',['Speak every language','Stop time','Fly','Understand animals']);
M('fantasy','What would you choose for a surprise experience?',['A private concert','A mystery dinner','A scenic flight','A spa retreat']);
N('fantasy','How appealing is the idea of reinventing yourself for one day?');
A('fantasy','Some things are more fun to imagine than to actually do.');
M('fantasy','If you had a secret second career, what would it be?',['Actor','Author','DJ','Designer']);
M('fantasy','Which would make a better personal adventure?',['Follow a treasure map','Attend a masked party','Take a surprise trip','Learn a mysterious skill']);
M('taste','Which is more appealing?',['A handwritten note','An unexpected voice message']);
M('taste','Which sounds better?',['Breakfast in bed','Dinner under the stars']);
M('taste','Which kind of attraction is more intriguing?',['Instant chemistry','Slow discovery']);
M('taste','Which would you rather receive?',['A thoughtful surprise','A choice of experiences']);
M('taste','Which atmosphere do you prefer?',['Cosy and quiet','Lively and energetic']);
M('taste','Which would you rather be?',['Mysterious','An open book']);
M('taste','Which feels more luxurious?',['A beautiful outfit','An entire day of doing nothing']);
M('taste','Which feels more exciting?',['Being surprised','Planning the surprise']);
M('taste','Which would you choose?',['A private beach','A rooftop with city lights']);
M('taste','Which is more enjoyable?',['A long conversation','Comfortable silence']);
M('taste','Which compliment would you prefer?',['You are captivating','You are unforgettable']);
M('taste','Which would you rather do?',['Revisit a favourite place','Discover somewhere new']);
A('character','I enjoy a little mystery more than knowing every detail.');
A('character','I think people can enjoy a fantasy without ever wanting to act on it.');
A('character','I would rather be funny than glamorous.');
A('character','I secretly enjoy being underestimated.');
A('character','A spontaneous plan can be better than a perfectly organized one.');
A('character','I like being surprised by my own preferences.');
A('character','I enjoy a little friendly debate about silly things.');
A('character','I would rather receive an experience than an expensive gift.');
A('character','Getting older makes trying something new more appealing.');
A('character','I enjoy being dressed up even when nobody else will see me.');
A('character','A good sense of humour is more memorable than good looks.');
A('character','I prefer a few unusual experiences to a lot of predictable ones.');
M('memories','What do you most miss about your younger self?',['Fearlessness','Energy','Free time','Sense of adventure']);
M('memories','Which old memory would you most enjoy revisiting?',['A school adventure','A first crush','A legendary party','A family holiday']);
M('memories','Which music era brings back the strongest memories?',['1980s','1990s','2000s','2010s']);
M('memories','What would you tell your younger self to do more often?',['Travel','Take chances','Laugh','Rest']);
M('memories','What was your childhood dream job closest to?',['Performer','Scientist','Explorer','Business owner']);
M('memories','Which old trend would you bring back?',['Fashion','Music','Dance moves','Handwritten letters']);
M('memories','Which school experience is funniest to remember?',['A ridiculous hairstyle','A classroom misunderstanding','A sports mishap','A secret crush']);
M('memories','Have you ever rediscovered an old hobby and loved it again?',truth);
N('memories','How nostalgic do you get when an old favourite song comes on?');
M('memories','Which would you enjoy seeing again?',['Old photos','Old home videos','Old letters','Old playlists']);
M('memories','Which part of growing older has surprised you most?',['Confidence','Changing tastes','New interests','Caring less about opinions']);
M('memories','Which past adventure would you gladly repeat?',['A road trip','A music festival','A spontaneous outing','A lazy holiday']);
E('wild','Would you try a karaoke duet just for laughs?','Choose a karaoke duet and sing for fun.');
E('wild','Would you try ordering a completely unfamiliar dish?','Try an unfamiliar dish at a restaurant.');
E('wild','Would you enjoy a mystery picnic where the menu is a surprise?','Arrange a mystery picnic with favourite snacks.');
E('wild','Would you try taking a dance class for absolute beginners?','Book or follow a beginner dance lesson.');
E('wild','Would you enjoy a costume evening with silly characters?','Pick two characters for a costume evening.');
E('wild','Would you enjoy a photo challenge with ridiculous poses?','Try a playful photo challenge, keeping photos private if preferred.');
E('wild','Would you go to a live comedy show with no idea who is performing?','Choose a comedy show to discover together.');
E('wild','Would you enjoy recreating a favourite movie scene for laughs?','Recreate a funny film scene.');
E('wild','Would you enjoy an evening where every activity is picked by a coin toss?','Try a coin-toss evening with two agreed choices at each step.');
E('wild','Would you try a new hobby without worrying about being good at it?','Pick a beginner hobby to try for fun.');
E('wild','Would you enjoy making up glamorous secret identities for an evening?','Invent two fictional identities for a playful evening.');
E('wild','Would you enjoy a surprise playlist and a private dance party?','Choose favourite songs for a dance party.');
const version=3, SKIP='X';
const config={apiKey:'AIzaSyAk8nCYbY4mLszTYSRlgiSDIEMChhKO26A',authDomain:'beat-the-clock-ddeaa.firebaseapp.com',databaseURL:'https://beat-the-clock-ddeaa-default-rtdb.europe-west1.firebasedatabase.app',projectId:'beat-the-clock-ddeaa',storageBucket:'beat-the-clock-ddeaa.firebasestorage.app',messagingSenderId:'664006713225',appId:'1:664006713225:web:cc6f2b791eb553ea91cb58'};
let online=false,db,uid,api,code='',info=null,unsub=null,names=[],who=0,index=0,questions=[],answers=[[],[]],selected=null,view='setup',busy=false,submitted=false,localConsent=0;
function show(id){view=id;['setup','lobby','handoff','quiz','waiting','results'].forEach(x=>$(x).hidden=x!==id);$('exit').hidden=id==='setup';$('error').textContent='';window.scrollTo(0,0)}
function fail(e){$('error').textContent=e?.message||String(e);$('status').textContent='';}
function rng(seed){let h=2166136261;for(const x of seed)h=Math.imul(h^x.charCodeAt(0),16777619);return()=>{h=(h+0x6D2B79F5)|0;let t=Math.imul(h^(h>>>15),1|h);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
function makeDeck(deck,count,seed){const r=rng(seed),q=bank.filter(x=>deck==='mixed'||x.topic===deck);for(let i=q.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[q[i],q[j]]=[q[j],q[i]]}return q.slice(0,count)}
function randomCode(){const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';return Array.from(crypto.getRandomValues(new Uint8Array(12)),x=>a[x%32]).join('')}
function settings(){const deck=$('deck').value,max=bank.filter(q=>deck==='mixed'||q.topic===deck).length;return {deck,count:Math.min(max,$('count').value==='all'?max:Number($('count').value)),version}}
function adult(){if(!$('adult').checked)throw Error('Please confirm that both players are adults and choose to participate.')}
function myname(){return $('name').value.trim()||'Partner one'}
function resetQuiz(){index=0;selected=null;submitted=false;answers=[[],[]]}
function startLocal(){adult();online=false;const s=settings();questions=makeDeck(s.deck,s.count,randomCode());names=[myname(),$('partner').value.trim()||'Partner two'];who=0;localConsent=0;resetQuiz();handoff()}
function handoff(){$('handofftitle').textContent=online?names[who]+', ready?':'Pass to '+names[who];show('handoff')}
function quiz(){show('quiz');const q=questions[index];$('who').textContent=names[who]+' · Private answer';$('counter').textContent=(index+1)+' / '+questions.length;$('bar').style.width=100*index/questions.length+'%';$('topic').textContent=topics[q.topic];$('question').textContent=q.text;$('scalehint').textContent=q.opts===scale?'1 = very little / not comfortable · 10 = very much / very comfortable':'';const wrap=$('options');wrap.className='options'+(q.opts===scale?' numbers':'');wrap.replaceChildren();selected=answers[who][index]??null;q.opts.forEach((o,i)=>{const b=document.createElement('button');b.textContent=o;b.dataset.choice=String(i);b.onclick=()=>choose(String(i));wrap.append(b)});choose(selected);$('prev').disabled=index===0;$('next').textContent=index===questions.length-1?'Finish my answers':'Next'}
function choose(v){selected=v;document.querySelectorAll('#options button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.choice===v)));$('skip').setAttribute('aria-pressed',String(v===SKIP));$('skip').style.color=v===SKIP?'#efb8ce':'';$('next').disabled=v===null}
function waiting(title,text,reveal=false,retry=false){show('waiting');$('waittitle').textContent=title;$('waittext').textContent=text;$('reveal').hidden=!reveal;$('retry').hidden=!retry}
async function next(){if(selected===null||busy)return;answers[who][index]=selected;if(index<questions.length-1){index++;quiz();return}if(online){await submitOnline();return}if(who===0){who=1;index=0;handoff()}else{waiting(names[0]+', ready to reveal?','Both partners must agree before answers appear.',true)}}
function canon(q,v,p){if(v===SKIP)return SKIP;if(q.relative&&p===1&&['0','1'].includes(v))return v==='0'?'1':'0';return v}
function display(q,v,p){if(q.relative&&['0','1'].includes(v))return names[Number(canon(q,v,p))];return q.opts[Number(v)]}
function result(){show('results');let exact=0,compared=0,skipped=0;const suggestions=[],discussion=[],curiosity=[],byTopic={};const review=$('review');review.replaceChildren();questions.forEach((q,i)=>{const a=answers[0][i],b=answers[1][i];if(a===SKIP||b===SKIP||!/^\d$/.test(a)||!/^\d$/.test(b)||Number(a)>=q.opts.length||Number(b)>=q.opts.length){skipped++;return}compared++;const same=canon(q,a,0)===canon(q,b,1);if(same)exact++;byTopic[q.topic]??=[0,0];byTopic[q.topic][1]++;if(same)byTopic[q.topic][0]++;const x=display(q,a,0),y=display(q,b,1);if(q.opts===explore&&[a,b].every(v=>['0','1','2'].includes(v))&&!(a==='0'&&b==='0'))curiosity.push(q.text+' — both selected interest, curiosity or discuss first.');if(same&&q.opts!==agree&&q.opts!==scale&&q.opts!==likely&&q.opts!==explore){if(['future','affection','fun','explore','fantasy','taste','memories'].includes(q.topic))suggestions.push('Shared choice: '+x+' — both selected it for “'+q.text+'”' );}if(q.suggestion&&q.positive.includes(Number(a))&&q.positive.includes(Number(b)))suggestions.push(q.suggestion+' Both chose “'+x+'”.');if(!same&&discussion.length<5)discussion.push(q.text+' — '+names[0]+': '+x+'; '+names[1]+': '+y+'. If you both feel like it, swap stories about your choices.');const el=document.createElement('div');el.className='answer';const h=document.createElement('h3');h.textContent=q.text;el.append(h);const row=document.createElement('div');row.className='two';[x,y].forEach((v,p)=>{const c=document.createElement('div');c.className='chip';c.textContent=names[p]+': '+v;row.append(c)});el.append(row);const note=document.createElement('p');note.className='muted';note.textContent=same?'Exact match':q.opts===explore&&[a,b].includes('3')?'Different preferences':'Different answers · equally valid';el.append(note);review.append(el)});$('score').textContent=compared?Math.round(exact/compared*100)+'%':'—';$('scoretext').textContent=exact+' exact matches out of '+compared+' questions you both answered. This is only a count of identical choices, not a rating of either person.';$('stats').replaceChildren();[[exact,'Matching'],[compared-exact,'Different'],[skipped,'Left private']].forEach(([n,t])=>{let e=document.createElement('div');e.className='chip';e.textContent=n+' · '+t;$('stats').append(e)});fill('suggestions',suggestions.length?suggestions.slice(0,8):['No particular shared activity was selected in this round.']);fill('curiosity',curiosity.length?curiosity.slice(0,6):['No shared maybes in this round.']);fill('topicscores',Object.entries(byTopic).map(([t,[m,n]])=>topics[t]+': '+m+' of '+n+' exact matches'));fill('discussion',discussion.length?discussion:['Which answer made you laugh or surprised you? No explanation is required.']);if(skipped){let p=document.createElement('p');p.className='muted';p.textContent=skipped+' questions hidden because at least one partner skipped.';review.prepend(p)}}
function fill(id,items){$(id).replaceChildren();items.forEach(t=>{const p=document.createElement('p');p.textContent=t;$(id).append(p)})}
async function connect(){if(api)return;$('status').textContent='Connecting securely…';const base='https://www.gstatic.com/firebasejs/13.5.0/firebase-';const [app,auth,data]=await Promise.all([import(base+'app.js'),import(base+'auth.js'),import(base+'database.js')]);const instance=app.initializeApp(config);const a=auth.getAuth(instance);await a.authStateReady();if(!a.currentUser)await auth.signInAnonymously(a);uid=a.currentUser.uid;db=data.getDatabase(instance);api=data;$('status').textContent='Connected'}
const path=(s='')=>api.ref(db,'couplesRooms/'+code+s);
async function create(){adult();await connect();const s=settings();code=randomCode();await api.set(path('/info'),{hostUid:uid,hostName:myname(),deck:s.deck,count:s.count,version,started:false});attach()}
async function join(){adult();await connect();code=$('joincode').value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(!/^[A-Z0-9]{12}$/.test(code))throw Error('Enter the complete 12-character room code.');try{const snap=await api.get(path('/info'));if(snap.exists()){attach();return}}catch{}await api.set(path('/info/guest'),{uid,name:myname()});attach()}
function attach(){online=true;info=null;resetQuiz();unsub?.();unsub=api.onValue(path('/info'),s=>{if(!s.exists()){clearAll();fail('This room has been closed.');return}info=s.val();sync().catch(fail)},e=>fail(e));$('status').textContent='Room connected'}
function ids(){return [info.hostUid,info.guest?.uid]}
function host(){return uid===info.hostUid}
async function sync(){if(info.version!==version)throw Error('Both players need the latest game version.');names=[info.hostName,info.guest?.name||'Partner'];who=host()?0:1;if(!info.started){$('code').textContent=code.match(/.{1,4}/g).join('-');$('lobbystatus').textContent=info.guest?names.join(' & ')+' connected':'Waiting for your partner';$('launch').hidden=!(host()&&info.guest);show('lobby');return}questions=makeDeck(info.deck,info.count,code);if(info.done?.[uid]){submitted=true;const both=ids().every(x=>info.done?.[x]===true);if(both&&ids().every(x=>info.reveal?.[x]===true)){const snap=await api.get(path('/answers'));const a=snap.val();answers=ids().map(x=>a[x].split(''));result();return}waiting('Your answers are ready.',both?'Both have finished. Reveal only if you both agree.':'Waiting for your partner to finish.',both&&!info.reveal?.[uid]);return}if(busy||view==='quiz')return;index=0;handoff()}
async function submitOnline(){busy=true;try{const payload=answers[who].join('');await api.set(path('/answers/'+uid),payload);await api.set(path('/info/done/'+uid),true);submitted=true;waiting('Answers submitted','Waiting for your partner.');await sync()}catch(e){waiting('Could not finish submitting','Your answers are still on this screen. Retry to save them.',false,true);fail(e)}finally{busy=false}}
async function reveal(){if(online){await api.set(path('/info/reveal/'+uid),true);await sync()}else{localConsent++;if(localConsent===1)waiting(names[1]+', ready to reveal?','Only agree if you are comfortable sharing.',true);else result()}}
function clearAll(){unsub?.();unsub=null;online=false;code='';info=null;questions=[];names=[];resetQuiz();$('status').textContent='';$('review').replaceChildren();$('suggestions').replaceChildren();$('discussion').replaceChildren();$('curiosity').replaceChildren();$('topicscores').replaceChildren();show('setup')}
async function exit(){if(!confirm(online?'Delete this room and all stored answers for both players?':'Clear all answers and end the session?'))return;if(online&&code){await api.remove(path());}clearAll()}
function action(fn){return async()=>{try{await fn()}catch(e){fail(e)}}}
$('local').onclick=action(startLocal);$('create').onclick=action(create);$('join').onclick=action(join);$('launch').onclick=action(()=>api.set(path('/info/started'),true));$('copy').onclick=action(async()=>{const msg=location.origin+location.pathname+'?room='+code+'\nRoom code: '+code;try{await navigator.clipboard.writeText(msg);$('status').textContent='Invitation copied.'}catch{prompt('Copy invitation',msg)}});$('ready').onclick=quiz;$('skip').onclick=()=>choose(SKIP);$('next').onclick=action(next);$('prev').onclick=()=>{if(index>0){if(selected!==null)answers[who][index]=selected;index--;quiz()}};$('reveal').onclick=action(reveal);$('retry').onclick=action(submitOnline);$('finish').onclick=action(exit);$('exit').onclick=action(exit);$('home').onclick=action(async()=>{if(view!=='setup'){await exit();if(view!=='setup')return}location.href='./index.html'});const invite=new URLSearchParams(location.search).get('room');if(invite)$('joincode').value=invite;
