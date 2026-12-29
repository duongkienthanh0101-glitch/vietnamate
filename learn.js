(() => {
  const {units, heritage, clips, photos, finalListen, finalReading, progressKey, readProgress, nextUnit} = window.VietnamateAcademy;
  const main = document.querySelector('#main');
  const status = document.querySelector('#audio-status');
  const params = new URLSearchParams(location.search);
  const student = (params.get('s') || 'guest').slice(0,40);
  const storageKey = progressKey(student);
  const esc = value => String(value).replace(/[&<>"']/g,char => '&#' + char.charCodeAt(0) + ';');
  const progress=readProgress(student);
  function save() {
    try {localStorage.setItem(storageKey,JSON.stringify(progress));return true;}
    catch {return false;}
  }
  function shuffle(list) {
    const copy=[...list];
    for(let i=copy.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [copy[i],copy[j]]=[copy[j],copy[i]];
    }
    return copy;
  }
  function carryName(path) {
    const url=new URL(path,location.href);
    if (params.get('s')) url.searchParams.set('s',params.get('s'));
    return esc(url.href);
  }
  document.querySelectorAll('.site-head a, .site-foot a').forEach(link => {
    const href = link.getAttribute('href');
    if (href.startsWith('#')) return;
    const url = new URL(href, location.href);
    if (params.has('s')) url.searchParams.set('s', student);
    link.href = url.href;
  });
  const setAudio = new Map();
  for (const topic of window.VietnamateWordSets || []) {
    topic.words.forEach((word,index)=>setAudio.set(word.vi,'studio-media/vocabulary/'+topic.id+'-'+(index+1)+'-vi.mp3'));
  }
  const wordAudio = text => setAudio.get(text) || (Object.hasOwn(clips,text) ? 'studio-media/course/'+clips[text]+'.m4a' : '');
  let player;
  function play(text, slow=false) {
    if (!wordAudio(text)) return;
    if (player) player.pause();
    const audio=new Audio(wordAudio(text));
    player=audio;
    audio.preservesPitch=true;
    audio.playbackRate=slow?.78:1;
    status.textContent='Playing Vietnamese audio.';
    audio.play().catch(()=>{if(audio===player)status.textContent='Audio could not start. Try Listen again.';});
  }
  function voice(text,slow=false,label=slow?'Slow':'Listen'){
    if (!wordAudio(text)) return '';
    return `<button type="button" class="small-button" data-voice="${esc(text)}"${slow?' data-slow':''} aria-label="${esc((slow?'Listen slowly to ':'Listen to ')+text)}">${esc(label)}</button>`;
  }
  function saveWord(vi,en) {
    const saved=Object.hasOwn(progress.words,vi);
    return `<button type="button" class="small-button" data-save-word="${esc(vi)}" data-gloss="${esc(en)}" aria-pressed="${saved}">${saved?'Saved':'Save'}</button>`;
  }
  function wordsList(words) {
    return `<ul class="word-list">${words.map(([vi,en])=>`<li>
      <div><b lang="vi">${esc(vi)}</b><span class="sub">${esc(en)}</span></div>
      <div class="row">${voice(vi)}${saveWord(vi,en)}</div></li>`).join('')}</ul>`;
  }
  function example([vi,en]) {
    return `<div class="example"><strong lang="vi">${esc(vi)}</strong><span class="sub">${esc(en)}</span>
      <div class="row">${voice(vi)}${voice(vi,true)}</div></div>`;
  }
  function photo(key, eager=false) {
    const item=photos[key];
    return `<img src="photos/academy/${key}.jpg" alt="${esc(item.alt)}" ${eager?'fetchpriority="high"':'loading="lazy"'} width="720" height="540">`;
  }
  function fill(html) {
    main.innerHTML=html;
  }
  function a1Home() {
    const complete=units.filter(u=>progress.done.includes(u.id)).length;
    const next=nextUnit(progress);
    fill(`<section class="hero">
      <div><p class="overline">A1 · Start from zero</p><h1>Speak your first Vietnamese.</h1>
      <p>Start with a few words. Put them into a useful sentence, then try it in a real situation.</p>
      <div class="row">${next?`<a class="button primary" href="#a1/${next.id}">${progress.last?'Continue learning':'Start the first lesson'} →</a>`:''}
      <a class="button ${next?'':'primary'}" href="#check">Try the A1 check</a>
      <a class="button" href="${carryName('sound-lab.html')}">Practise sounds first</a></div></div>
      <figure>${photo('academy-market',true)}</figure></section>
      <div class="progress"><strong>${complete} of ${units.length} lessons complete</strong><progress value="${complete}" max="${units.length}" aria-label="A1 lesson progress"></progress></div>
      <h2>Course contents</h2>
      <ol class="unit-list">${units.map((u,i)=>`<li><a href="#a1/${u.id}">
        <span class="number">${String(i+1).padStart(2,'0')}</span><span><strong>${esc(u.title)}</strong><small>${esc(u.goal)}</small></span>
        <span class="status">${progress.done.includes(u.id)?'✓ Complete':'→'}</span></a></li>`).join('')}</ol>
      <div class="row" style="margin-top:18px"><a class="button" href="#review">Review saved words (${Object.keys(progress.words).length})</a>
      <a class="button" href="${carryName('travel.html')}">Practise travel situations</a></div>`);
  }
  function practiceMarkup(q,key,clip='') {
    const [prompt,choices] = q;
    return `<section class="section quiz" data-practice="${key}"><h3>${esc(prompt)}</h3>
      ${clip?`<div class="row">${voice(clip)}${voice(clip,true)}</div>`:''}
      ${choices.map((choice,i)=>`<div class="choice-voice">
        <button type="button" class="option" data-choice="${i}">${esc(choice)}</button>${clip?'':voice(choice)}</div>`).join('')}
      <p class="feedback" role="status"></p></section>`;
  }
  function installQuestion(key,q,passed) {
    const block=main.querySelector('[data-practice="'+key+'"]');
    const buttons=[...block.querySelectorAll('[data-choice]')];
    const feedback=block.querySelector('[role="status"]');
    for(const button of buttons){
      button.onclick=()=>{
        if(Number(button.dataset.choice)===q[2]){
          button.classList.add('correct');
          buttons.forEach(item=>{item.disabled=true;});
          feedback.textContent='Correct. '+q[3];
          passed();
        }else{
          button.classList.add('wrong');
          button.disabled=true;
          feedback.textContent='Try another answer. You can replay the example.';
        }
      };
    }
  }
  const extraPractice={
    family:['Practise forms of address','lessons.html#who'],
    time:['Practise numbers and prices','lessons.html#numbers'],
    order:['Build your own order','lessons.html#food'],
    directions:['Try the Travel guide','travel.html'],
    shop:['Hear a price and try paying','lessons.html#numbers'],
    home:['Find more Travel situations','travel.html'],
    help:['Train your ear in the Sound Lab','sound-lab.html']
  };
  function showUnit(unit,index) {
    progress.last=unit.id;save();
    const next=units[index+1];
    const related=extraPractice[unit.id];
    fill(`<a class="breadcrumb" href="#a1">← All A1 lessons</a>
      <div class="intro"><p class="overline">A1 · Lesson ${index+1} of ${units.length}</p><h1>${esc(unit.title)}</h1><p>${esc(unit.goal)}</p></div>
      <section class="section"><h2>1. Learn the words</h2>${wordsList(unit.words)}</section>
      <section class="section"><h2>2. Use a sentence pattern</h2>
        <span class="pattern">${esc(unit.pattern)}</span><p>${esc(unit.note)}</p>${unit.examples.map(example).join('')}
        <details><summary>How you might hear it in Vietnam</summary><p>${esc(unit.culture)}</p></details>
      </section>
      <section class="section"><h2>3. Put the pieces in order</h2><p class="sub">Build “${esc(unit.examples[0][1])}” in Vietnamese.</p>
        <div class="row builder" data-answer aria-label="Your sentence"></div><div class="row" data-pieces aria-label="Sentence pieces"></div>
        <div class="row"><button type="button" class="button" data-build>Check sentence</button><button type="button" class="small-button" data-reset>Clear</button></div>
        <p class="feedback" role="status" data-builder-status></p></section>
      ${practiceMarkup(unit.reading,'reading')}
      ${practiceMarkup(unit.listening,'listening',unit.examples[2][0])}
      <section class="section"><h2>4. Say it yourself</h2><p>${esc(unit.speak)}</p>
      <details><summary>Listen to an example again</summary>${example(unit.examples[0])}</details>
      <button type="button" class="button primary" data-finish>Mark lesson complete</button>
      <p class="feedback" role="status" data-finish-status>${progress.done.includes(unit.id)?'✓ Already completed. You can practise again.':''}</p>
      <div class="row"><a class="button" href="${next?'#a1/'+next.id:'#check'}">${next?'Next lesson':'A1 progress check'} →</a>
      ${related?`<a class="button" href="${carryName(related[1])}">${related[0]} →</a>`:''}</div></section>`);
    const indices=shuffle(unit.order.map((_,i)=>i));
    const picked=[];
    const done=new Set();
    const builder=main.querySelector('[data-answer]');
    const pieces=main.querySelector('[data-pieces]');
    const feedback=main.querySelector('[data-builder-status]');
    function drawBuilder() {
      builder.replaceChildren(...picked.map(i=>chip(i,()=>{
        picked.splice(picked.indexOf(i),1);drawBuilder();
      })));
      pieces.replaceChildren(...indices.filter(i=>!picked.includes(i)).map(i=>chip(i,()=>{
        picked.push(i);drawBuilder();
      })));
    }
    function chip(i,onClick) {
      const b=document.createElement('button');
      b.type='button';b.className='chip';b.lang='vi';
      b.textContent=unit.order[i];b.onclick=onClick;
      return b;
    }
    drawBuilder();
    main.querySelector('[data-build]').onclick=()=>{
      if(picked.length===indices.length&&picked.every((index,i)=>index===i)){
        done.add('sentence');feedback.textContent='Correct. Listen and repeat.';
        play(unit.examples[0][0]);
      } else {feedback.textContent='Check the order. You can move the pieces or clear your sentence.';}
    };
    main.querySelector('[data-reset]').onclick=()=>{picked.length=0;feedback.textContent='';drawBuilder();};
    installQuestion('reading',unit.reading,()=>done.add('reading'));
    installQuestion('listening',unit.listening,()=>done.add('listening'));
    main.querySelector('[data-finish]').onclick=()=>{
      const message=main.querySelector('[data-finish-status]');
      if(done.size!==3){
        message.textContent='Complete the sentence and both questions first.';return;
      }
      progress.done=[...new Set([...progress.done,unit.id])];
      message.textContent=save()?'✓ Lesson complete. Saved on this device.':'✓ Lesson complete. This browser could not save progress.';
    };
  }
  function showHeritage() {
    fill(`<div class="intro"><p class="overline">Heritage Vietnamese</p><h1>Vietnamese, across generations.</h1>
      <p>Put words you already hear at home into context. Try the alternatives you might meet in Vietnam, and bring one new question to your next family call.</p></div>
      <div class="heritage-list">${heritage.map(entry=>`<a href="#heritage/${entry.id}">${photo(entry.image)}
        <div class="card-body"><h2>${esc(entry.title)}</h2><p>${esc(entry.description)}</p>
        <span class="sub">${progress.heritageDone.includes(entry.id)?'✓ Completed':'Explore →'}</span></div></a>`).join('')}</div>
      <div class="row" style="margin-top:18px"><a class="button" href="${carryName('kitchen-preview.html')}">Try a family conversation</a><a class="button" href="${carryName('sound-lab.html')}">Find sounds that feel difficult</a><a class="button" href="${carryName('lessons.html#levels')}">Find a longer conversation</a></div>`);
  }
  function showHeritageLesson(entry) {
    const terms = part => part.split(' / ').map(vi=>`<strong lang="vi">${esc(vi)}</strong><div class="row">${voice(vi)}${saveWord(vi,entry.pairs.find(p=>p[0].split(' / ').includes(vi)||p[1].split(' / ').includes(vi))[2])}</div>`).join('');
    const termPairs=entry.pairs.map(([a,b,why])=>`<div class="pair"><div>${terms(a)}</div><div>${terms(b)}</div></div><p class="sub">${esc(why)}</p>`).join('');
    fill(`<a class="breadcrumb" href="#heritage">← Heritage Vietnamese</a><div class="intro"><h1>${esc(entry.title)}</h1><p>${esc(entry.description)}</p></div>
      <div class="split"><section class="section"><h2>Hear the words and what changes</h2><p>${esc(entry.note)}</p>${termPairs}</section>
      <figure class="feature-photo">${photo(entry.image,true)}<figcaption class="sub photo-note">${esc(photos[entry.image].alt)}</figcaption></figure></div>
      <section class="section"><h2>Listen to the context</h2>
        ${entry.examples.map(([vi,en],i)=>`<div class="example"><div class="row">${voice(vi,false,'Listen to line '+(i+1))}${voice(vi,true)}</div>
          <details><summary>Show Vietnamese and English</summary><strong lang="vi">${esc(vi)}</strong><span class="sub">${esc(en)}</span></details></div>`).join('')}
      </section>
      ${practiceMarkup(entry.quiz,'heritage')}
      <section class="section"><h2>Ask someone in your family</h2>${example(entry.ask)}
      <p class="sub">Try to remember one detail they tell you in Vietnamese. You can ask them to repeat a word and say where they first heard it.</p>
      ${[entry.source,entry.source2].filter(Boolean).map(([title,url])=>`<p class="photo-note"><a href="${esc(url)}">${esc(title)}</a></p>`).join('')}
      </section>`);
    installQuestion('heritage',entry.quiz,()=>{
      progress.heritageDone=[...new Set([...progress.heritageDone,entry.id])];save();
    });
  }
  let reviewIndex=0;
  let reviewDirection='speak';
  function showReview() {
    const entries=Object.entries(progress.words);
    if(!entries.length){
      fill('<div class="intro"><h1>Saved words</h1><p>Use Save in Vocabulary or next to a word in your course to practise it here later.</p></div><a class="button primary" href="#a1">Open the A1 course</a>');
      return;
    }
    reviewIndex %= entries.length;
    const [vi,en]=entries[reviewIndex];
    const speak=reviewDirection==='speak';
    fill(`<div class="intro"><h1>Saved words</h1></div>
      <section class="section review-card" aria-label="Saved word practice">
      <div class="row" aria-label="Review direction" role="group">
        <button class="chip" type="button" data-review-mode="speak" aria-pressed="${speak}">Say the Vietnamese</button>
        <button class="chip" type="button" data-review-mode="understand" aria-pressed="${!speak}">Recall the meaning</button>
      </div>
      <p class="overline">Word ${reviewIndex+1} of ${entries.length}</p>
      <strong lang="${speak?'en':'vi'}">${esc(speak?en:vi)}</strong>
      ${speak?'':`<div class="row">${voice(vi)}${voice(vi,true)}</div>`}
      <details><summary>${speak?'Show Vietnamese':'Show English meaning'}</summary>
        <p lang="${speak?'vi':'en'}">${esc(speak?vi:en)}</p>
        ${speak?`<div class="row">${voice(vi)}${voice(vi,true)}</div>`:''}</details>
      <div class="row"><button class="button primary" type="button" data-review-next>Next word</button>
      <button class="button" type="button" data-review-remove>Remove from saved words</button></div></section>`);
    for(const button of main.querySelectorAll('[data-review-mode]')){
      button.onclick=()=>{
        if(player)player.pause();
        reviewDirection=button.dataset.reviewMode;
        showReview();
        main.querySelector('[data-review-mode][aria-pressed=true]').focus();
      };
    }
    main.querySelector('[data-review-next]').onclick=()=>{
      if(player)player.pause();
      reviewIndex++;
      showReview();
      main.querySelector('[data-review-next]').focus();
    };
    main.querySelector('[data-review-remove]').onclick=()=>{
      if(player)player.pause();
      delete progress.words[vi];save();showReview();
      (main.querySelector('[data-review-remove]')||main.querySelector('a')).focus();
    };
  }
  const canDo=[
    'Introduce myself and say where I live.',
    'Ask and answer a very simple question about my family.',
    'Understand an everyday time, price or direction when it’s spoken clearly.',
    'Order a drink, ask the price and ask someone to speak more slowly.',
    'Read a short message about a meeting or directions.',
    'Write a short message with my name, where I live and a time to meet.'
  ];
  let test, testIndex;
  function checkIntro() {
    fill(`<div class="intro assessment-layout"><p class="overline">A1 · Progress check</p><h1>What can you do now?</h1>
      <p>Try 20 short listening and reading questions. You can replay the audio. A score of 16/20 shows you met this course’s target.</p>
      ${progress.best?`<p><strong>Best on this device</strong> · ${progress.best}/20</p>`:''}
      <button class="button primary" type="button" data-start-test>Start the 20-question check</button></div>
      <section class="section assessment-layout"><h2>Speaking and writing self-check</h2><p>Try these out loud or in writing, then tick what you can do on your own.</p>
        <div class="checklist">${canDo.map((item,i)=>`<label><input type="checkbox" data-can-do="${i}" ${progress.canDo.includes(i)?'checked':''}> ${esc(item)}</label>`).join('')}</div>
        <p class="sub">For a writing sample, send a teacher three short lines about yourself and your plan for tomorrow.</p>
      </section>
      <p class="sub">This is a practice check for the course. It doesn’t assess live conversation or award a certificate. <a href="https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors-search">CEFR skills reference</a></p>`);
    main.querySelector('[data-start-test]').onclick=()=>{
      test=shuffle(units.flatMap((unit,i)=>[
        {id:unit.id,title:unit.title,clip:unit.examples[1][0],q:finalListen[i].slice(1)},
        {id:unit.id,title:unit.title,clip:'',q:finalReading[i]}
      ]));
      testIndex=0;showQuestion();
    };
    for(const box of main.querySelectorAll('[data-can-do]')){
      box.onchange=()=>{
        const n=Number(box.dataset.canDo);
        progress.canDo=box.checked?[...new Set([...progress.canDo,n])]:progress.canDo.filter(i=>i!==n);
        save();
      };
    }
  }
  function showQuestion(){
    const item=test[testIndex];
    if(!item){showTestResult();return;}
    const [prompt,choices]=item.q;
    fill(`<div class="assessment-layout"><a class="breadcrumb" href="#a1">← A1 course</a>
      <div class="intro"><p class="overline">${item.clip?'Listening':'Reading'} · ${testIndex+1} of ${test.length}</p><h1>A1 progress check</h1></div>
      <section class="section quiz"><h2>${esc(prompt)}</h2>
      ${item.clip?`<div class="row">${voice(item.clip)}${voice(item.clip,true)}</div>`:''}
      ${shuffle(choices.map((label,i)=>[label,i])).map(([label,i])=>`<button class="option" type="button" data-test-choice="${i}" aria-pressed="false">${esc(label)}</button>`).join('')}
      <div class="row"><button class="button primary" type="button" data-test-next disabled>${testIndex+1===test.length?'See results':'Next question →'}</button></div></section></div>`);
    const options=[...main.querySelectorAll('[data-test-choice]')];
    const next=main.querySelector('[data-test-next]');
    for(const option of options) option.onclick=()=>{
      item.answer=Number(option.dataset.testChoice);
      for(const other of options){
        other.classList.toggle('correct',other===option);
        other.setAttribute('aria-pressed',String(other===option));
      }
      next.disabled=false;
    };
    next.onclick=()=>{if(player)player.pause();testIndex++;showQuestion();main.focus();};
  }
  function showTestResult(){
    const missed=test.filter(item=>item.answer!==item.q[2]);
    const total=test.length;
    const score=total-missed.length;
    progress.best=Math.max(progress.best,score);save();
    const topics=[...new Map(missed.map(item=>[item.id,item.title]))];
    fill(`<div class="intro"><p class="overline">A1 · Progress check</p><h1>${score}/${total} correct.</h1>
      <p>${score>=16?'You met the course target. Try the speaking and writing self-check next.':'Review the lessons below, then try the check again.'}</p></div>
      ${topics.length?`<section class="section"><h2>Lessons to revisit</h2><ul class="unit-list">${topics.map(([id,title])=>`<li><a href="#a1/${id}"><span>→</span><strong>${esc(title)}</strong></a></li>`).join('')}</ul></section>
      <section class="section"><h2>Review missed questions</h2>${missed.map(item=>`<div class="example"><strong>${esc(item.q[0])}</strong><p class="sub">${esc(item.q[3])}</p>${item.clip?voice(item.clip):''}</div>`).join('')}</section>`:''}
      <div class="row"><button class="button primary" type="button" data-check-home>Back to the progress check</button><a href="#a1" class="button">A1 course</a></div>`);
    main.querySelector('[data-check-home]').onclick=checkIntro;
  }
  function credits(){
    fill(`<div class="intro"><h1>Photo and lesson sources</h1><p>The course photographs below are sourced from Pexels and cropped for each lesson.</p></div>
      <section class="section"><h2>Photography</h2><ul>${Object.values(photos).map(({url,alt})=>`<li><a href="${esc(url)}">${esc(alt)}</a></li>`).join('')}</ul></section>
      <section class="section"><h2>Language and learning</h2>
      <p><a href="https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors-search">Council of Europe CEFR descriptors</a></p>
      <p><a href="https://thanhnien.vn/lat-leo-chu-nghia-phi-truong-san-bay-cang-hang-khong-185764191.htm">Usage of phi trường and sân bay</a></p>
      <p><a href="https://github.com/pnnbao97/VieNeu-TTS">VieNeu-TTS</a> generated the new Vietnamese audio.</p></section>`);
  }
  main.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button)return;
    if(button.hasAttribute('data-voice'))play(button.dataset.voice,button.hasAttribute('data-slow'));
    if(button.hasAttribute('data-save-word')){
      const term=button.dataset.saveWord;
      if(Object.hasOwn(progress.words,term)){delete progress.words[term];}
      else {progress.words[term]=button.dataset.gloss;}
      const saved=Object.hasOwn(progress.words,term);
      button.setAttribute('aria-pressed',String(saved));
      button.textContent=saved?'Saved':'Save';
      if(!save())status.textContent='Your browser could not save the word.';
    }
  });
  function route(){
    if(player)player.pause();
    const [section='a1',id]=location.hash.slice(1).split('/');
    const screens={'heritage':showHeritage,'review':showReview,'check':checkIntro,'credits':credits};
    document.querySelectorAll('.site-head nav a').forEach(a=>{
      if(a.getAttribute('href')==='#'+(section||'a1'))a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
    if(section==='a1'&&id){
      const i=units.findIndex(u=>u.id===id);
      if(i>=0){showUnit(units[i],i);}else{a1Home();}
    }else if(section==='heritage'&&id){
      const entry=heritage.find(item=>item.id===id);
      if(entry)showHeritageLesson(entry);else showHeritage();
    }else{(Object.hasOwn(screens,section)?screens[section]:a1Home)();}
    scrollTo(0,0);main.focus({preventScroll:true});
  }
  addEventListener('hashchange',route);
  route();
})();