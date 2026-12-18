const journeys=[["family", "Reconnect with family", "Come home to dinner", "Listen for the difference between calling Mom and asking what she’s cooking.", "com-tam", "Broken rice · cơm tấm", "Má nấu gì vậy?", "What are you cooking, Mom?", "Explore Heritage Vietnamese", "learn.html#heritage"], ["culture", "Explore language & culture", "Read between the words", "At the dinner table, asking about a meal can be a way to check in. Learn when you might answer differently.", "pho", "Phở · a bowl of noodle soup", "Ba ăn cơm chưa?", "Dad, have you eaten yet?", "Explore greetings", "#hello"], ["travel", "Prepare for a trip", "Find your way in Vietnam", "Book a ride, read a price and order for yourself. Choose Hanoi or Saigon when you open the travel guide.", "hanoi", "Hà Nội · street scene", "ngon", "delicious", "Open the travel guide", "travel.html"], ["first", "Start from zero", "Say your first hello", "Start with who you’re speaking to. Try greeting an older woman, then a friend.", "cho", "At the market · chợ", "dạ", "a polite acknowledgement", "Start the A1 course", "learn.html#a1"], ["deeper", "Go beyond the basics", "Read the room", "Hear a short exchange and practise replying with a different intention.", "ca-phe", "Vietnamese coffee · cà phê", "Con ăn no rồi.", "I’m full already.", "Choose an A2, B1 or B2 practice", "#levels"], ["class", "Practise after a 1–1 lesson", "Your practice desk", "Pick up your class topic, save a reminder from Thành and practise it again before your next lesson.", "saigon", "Sài Gòn · city view", "Dạ, con nghe.", "Yes, I’m listening.", "Open your practice desk", "#desk"]];
let activeJourney=0;
let samplePlayer;
function stopSample(){if(samplePlayer){samplePlayer.pause();samplePlayer=null}}
const storageRead=(key)=>{try{return localStorage.getItem(key)||''}catch{return ''}};
function storeValue(key,value){try{localStorage.setItem(key,value);return true}catch{return false}}
const deskKey='vietnamate:desk:'+encodeURIComponent(NAME||'guest');
function routeLink(path){
  if(!NAME||!path.includes('.html'))return path;
  const url=new URL(path,location.href);
  url.searchParams.set('s',NAME);
  return url.href;
}
function showStudio(){
 app.innerHTML='<header class="studio-head"><p>Southern Vietnamese with Thành</p><h1>What brings you<br>to <em>Vietnamese?</em></h1></header><section class="finder" aria-label="Choose your learning goal"><div class="intent"></div><article id="feature" aria-live="polite"></article></section><section class="library"><h2>Explore the lessons</h2><div id="shelf"></div></section>';
 journeys.forEach((p,i)=>{const b=document.createElement('button');b.textContent=p[1];b.onclick=()=>openJourney(i);document.querySelector('.intent').append(b)});
 const lessons=[['A1 course','learn.html#a1'],['Heritage Vietnamese','learn.html#heritage'],['How to address people','#who'],['Hello & thank you','#hello'],['Numbers & prices','#numbers'],['Order a meal','#food'],['Before your trip','#visit'],['A2–B2 practice','#levels'],['Sound Lab','sound-lab.html']];
 document.querySelector('#shelf').innerHTML=lessons.map(([t,h])=>'<a href="'+routeLink(h)+'">'+t+' ↗</a>').join('');
 openJourney(activeJourney)
}
function openJourney(i){
 stopSample();activeJourney=i;const p=journeys[i];
 document.querySelectorAll('.intent button').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));
 const f=document.querySelector('#feature');f.innerHTML='<figure><img class="scene" src="studio-media/'+p[0]+'.jpg" alt="'+p[5]+'"><figcaption>'+p[5]+'</figcaption></figure><div class="feature-body"><h2>'+p[2]+'</h2><p>'+p[3]+'</p><button class="sample" aria-label="Play Thành’s recording"><span class="speaker">▶</span><span><b lang="vi">'+p[6]+'</b><small>'+p[7]+'</small></span></button><span class="audio-msg" role="status"></span><a class="launch" href="'+routeLink(p[9])+'">'+p[8]+' →</a></div>';
 const btn=f.querySelector('.sample');
 btn.onclick=async()=>{const icon=btn.querySelector('.speaker');if(samplePlayer&&!samplePlayer.paused){stopSample();icon.textContent='▶';btn.style.setProperty('--progress','0%');return}
 const a=new Audio('studio-media/'+p[0]+'.m4a');samplePlayer=a;icon.textContent='■';const end=()=>{icon.textContent='▶';btn.style.setProperty('--progress','0%')};a.onended=end;a.ontimeupdate=()=>{if(a.duration)btn.style.setProperty('--progress',(100*a.currentTime/a.duration)+'%')};try{await a.play()}catch{end();f.querySelector('.audio-msg').textContent='Audio couldn’t play. Try opening this page in your browser.'}};
}
function practiceDesk(){
 const options=[['#who','Addressing people'],['#food','Ordering'],['#numbers','Prices'],['sound-lab.html','Pronunciation'],['kitchen-preview.html','Family conversation'],['#reply','Speaking challenge']];
 app.innerHTML=head('Your practice desk','1–1 with Thành')+'<p>Keep the topic and reminder from your last lesson on this browser.</p><div class="desk"><label>My focus<select id="focus"></select></label><label>Note from class<textarea id="reminder" rows="3" placeholder="Practise asking the price without reading."></textarea></label><button class="launch" id="saveDesk">Save my practice</button><p role="status" id="saved"></p><a id="continue">Open practice →</a></div>';
 const select=document.querySelector('#focus'),note=document.querySelector('#reminder');
 options.forEach(([v,t])=>select.add(new Option(t,v)));let saved={};try{saved=JSON.parse(storageRead(deskKey)||'{}')}catch{}
 if(options.some(o=>o[0]===saved.topic))select.value=saved.topic;note.value=saved.note||'';
 const sync=()=>document.querySelector('#continue').href=routeLink(select.value);sync();select.onchange=sync;
 document.querySelector('#saveDesk').onclick=()=>document.querySelector('#saved').textContent=storeValue(deskKey,JSON.stringify({topic:select.value,note:note.value}))?'Saved on this browser.':'Your browser couldn’t save this reminder.';
}
function replyWorkshop(){
 app.innerHTML=head('A second helping','Speaking challenge')+'<div class="workshop"><p>Má offers you more rice. You’re full. Decline warmly, then add a detail that keeps the conversation going.</p><button class="launch" id="model">Hear one possible opening ▶</button><p role="status" id="replyStatus"></p><details><summary>Check the opening</summary><b lang="vi">Con ăn no rồi.</b><p>I’m full already.</p><p>Rồi makes it clear that you have already eaten enough. Add a compliment or ask about the dish in your own words.</p></details><h3>Change the situation</h3><p>Now you want a little more rice. Try again without using “no rồi”.</p><details><summary>Compare a possible reply</summary><p lang="vi">Dạ, cho con thêm chút cơm nha má.</p><p>A little more rice, please, Mom.</p><p>Chút makes the amount small. Nha softens the request in this family setting.</p></details></div>';
 document.querySelector('#model').onclick=()=>{stopSample();samplePlayer=new Audio('studio-media/deeper.m4a');samplePlayer.play().catch(()=>document.querySelector('#replyStatus').textContent='Audio couldn’t play. Try again in your browser.')};
}
V.home=showStudio;V.desk=practiceDesk;V.reply=replyWorkshop;addEventListener('hashchange',stopSample);
