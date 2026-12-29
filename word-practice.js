(() => {
  const sets = window.VietnamateWordSets;
  const root = document.querySelector('#topic-sets');
  const params = new URLSearchParams(location.search);
  const student = (params.get('s') || 'guest').slice(0, 40);
  const topic = sets.find(set => set.id === params.get('set'));
  const key = 'vietnamate:wordsets:' + student + ':' + (topic?.id || '');
  const state = {index:0, drafts:{}};
  try { Object.assign(state,JSON.parse(localStorage.getItem(key) || '{}')); } catch {}
  let player, round, position, missed, firstPass;
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const normalized = s => s.normalize('NFC').trim().toLocaleLowerCase('vi').replace(/[.!?,…]+$/,'').replace(/\s+/g,' ');
  const unaccented = s => s.normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d');
  const note = text => { root.querySelector('[role=status]').textContent = text; };
  const persist = () => { try { localStorage.setItem(key,JSON.stringify(state)); } catch { note('Your browser could not save this practice.'); } };
  const path = id => { const u=new URL(location.href); if(id) u.searchParams.set('set',id); else u.searchParams.delete('set'); u.hash='topic-sets'; return u.href; };
  const stop = () => { player?.pause(); player=null; };
  function picture(src,alt) {
    return src.startsWith('#') ? '<div class="colour-sample" role="img" aria-label="'+esc(alt)+'" style="background:'+src+'"></div>' : '<img loading="lazy" src="'+esc(src)+'" alt="'+esc(alt)+'">';
  }
  function listen(index,kind,slow=false) {
    stop(); const audio=new Audio('studio-media/vocabulary/'+topic.id+'-'+(index+1)+'-'+kind+'.mp3');
    player=audio; audio.playbackRate=slow?0.8:1; audio.preservesPitch=true;
    audio.play().catch(()=>{if(player===audio)note('Audio could not play. Please try again.');});
  }
  function studied() {
    const i=state.index, w=topic.words[i];
    const cap=topic.id==='feelings'?'Picture the situation in the example.':w.vi==='sinh tố bơ'?'The avocado is the main ingredient.':w.vi==='trời nóng'?'A hand fan for a hot day.':'';
    root.innerHTML=header()+'<div class="study-card"><figure>'+picture(w.picture,w.en)+(cap?'<figcaption>'+cap+'</figcaption>':'')+'</figure><div><small>Word '+(i+1)+' of '+topic.words.length+'</small><h3 lang="vi">'+esc(w.vi)+'</h3><p>'+esc(w.en)+'</p><div class="row"><button class="small-button" id="listen-word">Listen to word</button><button class="small-button" id="slow">Slow</button><button class="small-button" id="save-word"></button></div><p class="set-example" lang="vi">'+esc(w.example)+'</p><p class="sub">'+esc(w.translation)+'</p><button class="small-button" id="listen-example">Listen to sentence</button></div></div><div class="row practice-nav"><button class="button" id="prev" '+(i===0?'disabled':'')+'>Previous</button><button class="button primary" id="next">'+(i===7?'Test my recall':'Next word')+'</button></div><div class="word-writing"><label for="own"><b>Write your own sentence</b></label><p>'+esc(topic.prompt)+' Try using <span lang="vi">'+esc(w.vi)+'</span>.</p><textarea id="own" lang="vi" rows="2" maxlength="600">'+esc(state.drafts[i]||'')+'</textarea><button id="compare" class="small-button">Compare with the example</button><p id="compare-note"></p></div><p class="set-status" role="status"></p>';
    const get=s=>root.querySelector(s);
    get('#listen-word').onclick=()=>listen(i,'vi');get('#slow').onclick=()=>listen(i,'vi',true);get('#listen-example').onclick=()=>listen(i,'example');
    const {readProgress,progressKey}=window.VietnamateAcademy;
    const saved=get('#save-word');
    function labelSave(){const on=Object.hasOwn(readProgress(student).words,w.vi);saved.textContent=on?'Saved':'Save word';saved.setAttribute('aria-pressed',String(on));}
    labelSave();saved.onclick=()=>{const p=readProgress(student);if(Object.hasOwn(p.words,w.vi))delete p.words[w.vi];else p.words[w.vi]=w.en;try{localStorage.setItem(progressKey(student),JSON.stringify(p));labelSave();}catch{note('This browser could not save your word.');}};
    get('#own').oninput=e=>{state.drafts[i]=e.target.value;persist();get('#compare-note').textContent='';};
    get('#compare').onclick=()=>{const value=normalized(get('#own').value);get('#compare-note').textContent=!value?'Write a sentence first.':(value.includes(normalized(w.vi))?'You used the target expression. ':'Check the target expression in your sentence. ')+'One possible sentence is “'+w.example+'” How does yours differ?';};
    function step(delta){stop();state.index+=delta;persist();studied();}
    get('#prev').onclick=()=>step(-1);get('#next').onclick=()=>i===7?start():step(1);get('#recall').onclick=start;
  }
  function header(){return '<a href="'+esc(path(''))+'">← All topics</a><h2>'+esc(topic.title)+'</h2><p class="sub">'+esc(topic.goal)+'</p><div class="row"><button id="recall" class="small-button">Practise from memory</button></div>';}
  function shuffle(a){for(let j=a.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]];}return a;}
  function start(){stop();round=shuffle(topic.words.map((_,i)=>i));position=0;missed=[];firstPass=true;question();}
  function question(){
    stop();
    if(position===round.length){
      const mistakes=missed.length;
      root.innerHTML='<h2>'+esc(topic.title)+'</h2><p>'+ (firstPass?(8-mistakes)+' of 8 recalled on the first try.':(round.length-mistakes)+' of '+round.length+' recalled on this review.')+'</p><div class="row"><button class="button" id="study">Back to words</button><button class="button primary" id="again">'+(mistakes?'Retry tricky words':'Practise again')+'</button></div>';
      root.querySelector('#study').onclick=studied;root.querySelector('#again').onclick=()=>{if(!mistakes)return start();round=shuffle([...missed]);missed=[];position=0;firstPass=false;question();};return;
    }
    const i=round[position],w=topic.words[i],j=w.example.toLocaleLowerCase('vi').indexOf(w.vi);
    const gap=w.example.slice(0,j)+' _____ '+w.example.slice(j+w.vi.length);
    root.innerHTML='<button class="small-button" id="study">← Back to words</button><h2>'+esc(topic.title)+'</h2><div class="study-card"><figure>'+picture(w.picture,w.en)+'</figure><div><small>Recall '+(position+1)+' of '+round.length+'</small><h3>'+esc(w.en)+'</h3><p lang="vi">'+esc(gap)+'</p><form><label for="guess">Type the missing Vietnamese.</label><input id="guess" class="set-answer" autocomplete="off" lang="vi"><div class="row"><button class="button primary">Check answer</button><button type="button" id="show" class="button">Show answer</button></div></form><p role="status" class="set-status"></p><div class="row" id="after"></div></div></div>';
    root.querySelector('#study').onclick=()=>{stop();studied();};
    function answer(reveal){
      const typed=normalized(root.querySelector('#guess').value),expected=normalized(w.vi);
      if(!typed&&!reveal){note('Type your answer, or choose Show answer.');return;}
      const right=!reveal&&typed===expected;if(!right)missed.push(i);
      root.querySelector('form').hidden=true;
      note((right?'Exactly. ':!reveal&&unaccented(typed)===unaccented(expected)?'Right word. Check the Vietnamese marks. ':'Practise this one again. ')+w.example);
      const after=root.querySelector('#after');after.innerHTML='<button class="small-button">Hear the sentence</button><button class="button primary">Continue</button>';
      after.firstElementChild.onclick=()=>listen(i,'example');after.lastElementChild.onclick=()=>{position++;question();};
    }
    root.querySelector('form').onsubmit=e=>{e.preventDefault();answer(false);};root.querySelector('#show').onclick=()=>answer(true);
  }
  addEventListener('pagehide',stop);
  if(topic){if(!Number.isInteger(state.index)||state.index<0||state.index>7)state.index=0;if(!state.drafts||typeof state.drafts!=='object')state.drafts={};studied();}
  else root.innerHTML='<h2>Everyday word collections</h2><div class="set-grid">'+sets.map(t=>'<a class="set-link" href="'+esc(path(t.id))+'">'+picture(t.cover,'')+'<strong>'+esc(t.title)+'</strong><small lang="vi">'+esc(t.vi)+'</small></a>').join('')+'</div>';
})();
