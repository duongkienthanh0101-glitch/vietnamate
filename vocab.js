(() => {
  const {units, clips, readProgress, progressKey} = window.VietnamateAcademy;
  const catalog = window.VietnamateLevelCatalog;
  const params = new URLSearchParams(location.search);
  const student = (params.get('s') || 'guest').slice(0, 40);
  const topics = [
    {title:'Cafés and markets', key:'food', units:['order','shop'], practice:['at-the-fruit-stall','wrong-order','check-a-double-charge']},
    {title:'Family and daily life', key:'family', units:['family','routines'], practice:['family-voice-note','tet-family-questions','vietnamese-at-home-and-away','share-a-photo-with-care','discuss-moving-with-parents']},
    {title:'Getting around', key:'directions', units:['directions','help'], practice:['find-the-pickup','weekend-street','when-a-place-goes-viral','pick-up-a-parcel','left-my-bag-in-the-car']},
    {title:'Time and plans', key:'plans', units:['time','likes'], practice:['change-plans','polite-maybe','book-a-haircut','switch-a-work-shift','give-honest-feedback-to-a-friend']},
    {title:'Places to stay', key:'rooms', units:['home'], practice:['leave-my-bag','room-over-the-street','talk-to-a-noisy-neighbor']},
    {title:'Meeting people', key:'introductions', units:['introduce'], practice:[]}
  ];
  const names = {A1:'A1 · First words', A2:'A2 · Everyday phrases', B1:'B1 · More specific phrases', B2:'B2 · Nuance and opinions'};
  const chooseTopic = document.querySelector('#topic');
  const chooseLevel = document.querySelector('#level');
  const list = document.querySelector('#word-list');
  const status = document.querySelector('#word-status');
  const use = document.querySelector('#use-words');
  let audio;

  function link(path) {
    const url = new URL(path, location.href);
    if (params.has('s')) url.searchParams.set('s', student);
    return url.href;
  }

  function entries(topic) {
    const rows = {};
    rows.A1 = topic.units.flatMap(id => {
      const unit = units.find(item => item.id === id);
      return unit.words.map(([vi, en]) => ({
        vi, en, source: 'learn.html#a1/' + id,
        audio: clips[vi] ? 'studio-media/course/' + clips[vi] + '.m4a' : ''
      }));
    });
    for (const group of catalog) {
      const lessons = group.lessons.filter(item => topic.practice.includes(item.id));
      if (!lessons.length) continue;
      rows[group.level] = lessons.flatMap(({id, vocab, words}) => vocab.map(([vi, en], index) => ({
        vi, en, source: 'lessons.html#practice-' + id,
        audio: words?.[index] || ''
      })));
    }
    return rows;
  }

  function button(text, action) {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = 'small-button';
    node.textContent = text;
    node.addEventListener('click', action);
    return node;
  }

  function wordCard(word, saved) {
    const item = document.createElement('li');
    const vietnamese = document.createElement('p');
    const meaning = document.createElement('p');
    const actions = document.createElement('div');
    vietnamese.lang = 'vi';
    vietnamese.textContent = word.vi;
    meaning.className = 'sub';
    meaning.textContent = word.en;
    actions.className = 'row';
    if (word.audio) {
      const hear = button('Listen', () => {
        audio?.pause();
        const take = new Audio(word.audio);
        audio = take;
        take.play().then(() => {
          if (audio === take) status.textContent = 'Playing ' + word.vi + '.';
        }).catch(() => {
          if (audio === take) status.textContent = 'Audio could not play. Try Listen again.';
        });
      });
      hear.setAttribute('aria-label','Listen to ' + word.vi);
      actions.append(hear);
    }
    const save = button('Save', () => {
      const progress = readProgress(student);
      const alreadySaved = Object.hasOwn(progress.words, word.vi);
      if (alreadySaved) delete progress.words[word.vi];
      else progress.words[word.vi] = word.en;
      try {
        localStorage.setItem(progressKey(student), JSON.stringify(progress));
        setSaved(!alreadySaved);
        status.textContent = alreadySaved ? 'Removed from your saved words.' : 'Added to your saved words.';
      } catch {
        status.textContent = 'This browser could not save the word.';
      }
    });
    function setSaved(on) {
      save.textContent = on ? 'Saved' : 'Save';
      save.setAttribute('aria-pressed',String(on));
      save.setAttribute('aria-label',(on ? 'Remove saved word ' : 'Save word ') + word.vi);
    }
    setSaved(saved);
    const context = document.createElement('a');
    context.href = link(word.source);
    context.textContent = 'In context';
    context.setAttribute('aria-label', 'See ' + word.vi + ' in context');
    actions.append(save, context);
    item.append(vietnamese, meaning, actions);
    return item;
  }

  function render() {
    audio?.pause();
    const topic = topics.find(item => item.key === chooseTopic.value);
    const rows = entries(topic);
    const selected = chooseLevel.value || params.get('level') || 'A1';
    chooseLevel.replaceChildren(...Object.keys(rows).map(level => new Option(names[level], level)));
    chooseLevel.value = Object.hasOwn(rows, selected) ? selected : 'A1';
    const words = rows[chooseLevel.value];
    const saved = readProgress(student).words;
    list.replaceChildren(...words.map(word => wordCard(word,Object.hasOwn(saved,word.vi))));
    status.textContent = words.length + (words.length === 1 ? ' word or phrase' : ' words and phrases');
    use.href = link(words[0].source);
  }

  chooseTopic.replaceChildren(...topics.map(topic => new Option(topic.title, topic.key)));
  if (topics.some(topic => topic.key === params.get('topic'))) chooseTopic.value = params.get('topic');
  document.querySelectorAll('[data-learner]').forEach(anchor => { anchor.href = link(anchor.getAttribute('href')); });
  chooseTopic.addEventListener('change',render);
  chooseLevel.addEventListener('change',render);
  addEventListener('pageshow',event => { if(event.persisted) render(); });
  render();
})();
