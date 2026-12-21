(() => {
  const cards = [
  {
    "id": "order-coffee",
    "title": "Order a coffee to go",
    "level": "A1",
    "mode": "Build the line",
    "kind": "build",
    "photo": "photos/ca-phe-sua-da.jpg",
    "alt": "Vietnamese iced coffee with condensed milk",
    "scene": "You’re at a coffee shop. Listen to the customer order and say where they’ll drink it.",
    "instruction": "Listen to the exchange, then put the customer’s first line in order.",
    "vi": "Chị ơi, cho em một ly cà phê sữa đá.",
    "en": "Excuse me, I’d like an iced coffee with condensed milk, please.",
    "audio": "studio-media/levels-approved/quick-order-coffee/dialogue.m4a",
    "parts": [
      "một ly cà phê sữa đá.",
      "Chị ơi,",
      "cho em"
    ],
    "order": [
      1,
      2,
      0
    ],
    "success": "Chị ơi gets her attention. Cho em is the request, followed by what you’d like.",
    "retry": "Listen for who the customer calls first, then the request.",
    "say": "Switch roles. Ask Em uống ở đây hay mang đi? like the server. Then order again and swap cà phê sữa đá for trà đá.",
    "followUp": {
      "prompt": "The server asks where you’ll drink it. You want it to go. What do you say?",
      "options": ["Dạ, ở đây chị.", "Dạ, mang đi chị.", "Dạ, em tính tiền."],
      "answer": 1
    },
    "destination": "learn.html#a1/order",
    "note": [
      "Why is em “I” here?",
      "In this exchange, the customer calls the older woman chị and refers to themself as em. Those words can mark the relationship between the speakers even when they aren’t related.",
      "https://www.cambridge.org/core/journals/language-variation-and-change/article/shifting-rules-across-generations-variable-subject-expression-in-the-canberra-vietnamese-heritage-language/4BEC843B095A980D6D8FB0522B235BA0"
    ],
    "transcript": "Chị ơi, cho em một ly cà phê sữa đá.\nEm uống ở đây hay mang đi?\nDạ, mang đi chị."
  },
  {
    "id": "cafe-price",
    "title": "Catch the café price",
    "level": "A2",
    "mode": "Listen for a detail",
    "kind": "choice",
    "photo": "photos/ca-phe.jpg",
    "alt": "Vietnamese coffee",
    "scene": "At the register, the customer asks how much a drink costs.",
    "instruction": "Listen to the exchange. How much does the drink cost?",
    "vi": "Ba mươi lăm ngàn em.",
    "en": "Thirty-five thousand đồng.",
    "audio": "studio-media/levels-approved/quick-cafe-price/dialogue.m4a",
    "options": [
      "15,000 đồng",
      "35,000 đồng",
      "50,000 đồng"
    ],
    "answer": 1,
    "success": "Ba mươi lăm means thirty-five. Ngàn means thousand.",
    "retry": "Listen for ba mươi lăm in the seller’s reply.",
    "say": "Confirm the price out loud. Ba mươi lăm ngàn hả anh?",
    "destination": "lessons.html#numbers",
    "note": [
      "Why is it lăm here?",
      "In ba mươi lăm (35), you hear lăm for the last digit. On its own, five is năm.",
      "https://openbooks.lib.msu.edu/vietnamese/open/download?type=pdf#page=313"
    ],
    "transcript": "Anh ơi, ly này bao nhiêu vậy anh?\nBa mươi lăm ngàn em.\nDạ, em gửi anh."
  },
  {
    "id": "family-check-in",
    "title": "Reply when Má checks in",
    "level": "A2",
    "mode": "Choose a reply",
    "kind": "choice",
    "photo": "photos/academy/heritage-meal.jpg",
    "alt": "A Vietnamese family meal",
    "scene": "Má calls around dinnertime. You’ve already eaten and want to keep talking.",
    "instruction": "Listen to Má, then choose a reply you could say.",
    "audio": "studio-media/levels-approved/quick-family-check-in/line-1.m4a",
    "replyAudio": "studio-media/levels-approved/quick-family-check-in/line-2.m4a",
    "vi": "Con ăn cơm chưa? Má có để phần cho con.",
    "en": "Have you eaten yet? I saved you a portion.",
    "vietnameseOptions": true,
    "options": [
      "Dạ, con ăn rồi. Má ăn chưa?",
      "Dạ, con chưa ăn. Má ăn chưa?",
      "Dạ, con chưa biết mấy giờ."
    ],
    "answer": 0,
    "success": "Con ăn rồi answers Má’s question. Má ăn chưa? turns the conversation back to her.",
    "retry": "You’ve already eaten. Which reply says that before asking Má about her meal?",
    "replyText": "Dạ, con ăn rồi. Má ăn chưa?",
    "replyEnglish": "Yes, I’ve eaten. Have you eaten, Mom?",
    "say": "Now answer again and add what you ate.",
    "destination": "lessons.html#practice-family-voice-note",
    "note": [
      "A meal question can open a conversation",
      "Ăn cơm chưa? can be a way to check in with someone. Here Má also says she saved a portion, so it’s worth answering the meal question as well.",
      "https://js.vnu.edu.vn/FS/article/download/2439/2256#page=7"
    ]
  },
  {
    "id": "polite-maybe",
    "title": "What’s still undecided?",
    "level": "B2",
    "mode": "Read the tone",
    "kind": "choice",
    "photo": "photos/academy/level-maybe.jpg",
    "alt": "A woman looking at her phone in a café",
    "scene": "You’re booking a table. You ask Mai whether she can come.",
    "instruction": "Listen to Mai’s reply. What has she actually agreed to?",
    "audio": "studio-media/levels-approved/polite-maybe/line-2.m4a",
    "vi": "Để chị coi lại nha. Dạo này má chị hay mệt, nên chị chưa dám hứa. Mấy đứa cứ đặt trước đi.",
    "en": "Let me check. My mom hasn’t been feeling great lately, so I can’t promise yet. Go ahead and book.",
    "options": [
      "She’s coming and wants you to book a seat.",
      "She’s unsure and says to go ahead with the booking.",
      "She wants everyone to wait until she decides."
    ],
    "answer": 1,
    "success": "Chưa dám hứa leaves her answer open. Cứ đặt trước tells you what you can do now.",
    "retry": "Listen for chưa dám hứa and what she asks you to do with the booking.",
    "say": "Reply as the organizer. Tell her you’ll book for people who have confirmed and ask when she might know.",
    "destination": "lessons.html#practice-polite-maybe",
    "note": [
      "A maybe can come with a clear next step",
      "Để chị coi lại can mean Mai genuinely needs to check. In this exchange, the next sentences give the clues. She is undecided, and you have permission to book."
    ]
  }
];
  const byId = id => document.getElementById(id);
  const picker = byId('activity-picker');
  const exercise = byId('exercise');
  const feedback = byId('feedback');
  const player = byId('scene-audio');
  const audioStatus = byId('audio-status');
  const slow = byId('slow');
  const reply = byId('reply');
  const notes = byId('note-list');
  const params = new URLSearchParams(location.search);
  const student = (params.get('s') || 'guest').slice(0, 40);
  const reviewKey = 'vietnamate:quick-review:v1:' + encodeURIComponent(student);
  let current = 0;
  let change = 0;
  const mistakes = readMistakes();

  function readMistakes() {
    try {
      const entries = JSON.parse(localStorage.getItem(reviewKey) || '[]');
      return new Set(Array.isArray(entries) ? entries.filter(id => cards.some(card => card.id === id)) : []);
    } catch {
      return new Set();
    }
  }

  function renderReview() {
    const options = byId('review-options');
    options.replaceChildren();
    byId('review-mistakes').hidden = !mistakes.size;
    cards.forEach((card, i) => {
      if (!mistakes.has(card.id)) return;
      const retry = button(card.title, 'button');
      retry.onclick = () => {
        showCard(i, true);
        byId('activity-title').scrollIntoView({block:'start'});
      };
      options.append(retry);
    });
  }

  function saveReview() {
    try { localStorage.setItem(reviewKey, JSON.stringify([...mistakes])); }
    catch { /* The current page can still show this session’s mistakes. */ }
    renderReview();
  }

  function button(text, css) {
    const result = document.createElement('button');
    result.type = 'button';
    result.className = css;
    result.textContent = text;
    return result;
  }

  function linkInSite(path) {
    const url = new URL(path, location.href);
    if (params.has('s')) url.searchParams.set('s', student);
    return url.href;
  }

  function playClip(file) {
    const ticket = ++change;
    if (player.getAttribute('src') !== file) player.src = file;
    if (player.ended) player.currentTime = 0;
    player.play().catch(() => {
      if (ticket === change) audioStatus.textContent = 'Audio could not play. Try the player again.';
    });
  }

  function showCard(index, focus) {
    current = index;
    const card = cards[index];
    let madeMistake = false;
    change++;
    exercise.replaceChildren();
    feedback.textContent = '';
    byId('answer-panel').hidden = true;
    byId('activity-title').textContent = card.title;
    byId('situation').textContent = card.scene;
    byId('instruction').textContent = card.instruction;
    byId('transcript').textContent = card.transcript || card.vi;
    const hasAudio = Boolean(card.audio);
    byId('transcript').closest('details').open = !hasAudio;
    byId('listen-title').textContent = hasAudio ? 'Listen' : 'Read the line';
    player.hidden = slow.hidden = !hasAudio;
    byId('scene-photo').alt = card.alt;
    byId('scene-photo').src = card.photo;
    byId('sample').textContent = card.replyText || card.vi;
    byId('translation').textContent = card.replyEnglish || card.en;
    byId('speaking').textContent = card.say;
    const fullLesson = byId('deeper');
    fullLesson.href = linkInSite(card.destination);
    fullLesson.textContent = card.id === 'family-check-in' ? 'Record a family reply' : 'Open the full lesson';
    byId('price-note').hidden = card.id !== 'cafe-price';
    byId('next').textContent = card.id === 'order-coffee' ? 'Go to the register' : 'Try another exchange';
    player.pause();
    if (hasAudio) player.src = card.audio;
    else {
      player.removeAttribute('src');
      player.load();
    }
    player.playbackRate = 1;
    slow.setAttribute('aria-pressed', 'false');
    slow.textContent = 'Listen slowly';
    audioStatus.textContent = '';
    reply.hidden = true;
    reply.textContent = 'Hear the reply';
    reply.onclick = card.replyAudio ? () => {
      const playingReply = player.getAttribute('src') === card.replyAudio;
      playClip(playingReply ? card.audio : card.replyAudio);
      reply.textContent = playingReply ? 'Hear the reply' : 'Hear Má’s question';
    } : null;
    [...picker.children].forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)));

    function rememberMistake() {
      madeMistake = true;
      mistakes.add(card.id);
      saveReview();
    }

    function correct() {
      const cleared = !madeMistake && mistakes.delete(card.id);
      if (cleared) saveReview();
      feedback.textContent = card.success + (cleared ? ' Cleared from your review list.' : '');
      byId('answer-panel').hidden = false;
      if (card.replyAudio) reply.hidden = false;
      byId('next').focus({ preventScroll: true });
    }

    function checkReply() {
      const followUp = card.followUp;
      if (!followUp) {
        correct();
        return;
      }
      const field = document.createElement('fieldset');
      field.id = 'follow-up';
      const caption = document.createElement('legend');
      caption.textContent = followUp.prompt;
      field.append(caption);
      const choices = followUp.options.map((text, i) => {
        const choice = button(text, 'option');
        choice.lang = 'vi';
        choice.onclick = () => {
          if (i !== followUp.answer) {
            choice.classList.add('wrong');
            rememberMistake();
            feedback.textContent = 'Listen again for the difference between ở đây and mang đi.';
            return;
          }
          choice.classList.add('correct');
          choices.forEach(item => { item.disabled = true; });
          correct();
        };
        return choice;
      });
      field.append(...choices);
      exercise.append(field);
      feedback.textContent = 'Order complete. Now answer the server’s question.';
      choices[0].focus({preventScroll:true});
    }

    if (card.kind === 'build') {
      const chosen = [];
      const output = document.createElement('div');
      const tiles = document.createElement('div');
      const actions = document.createElement('div');
      output.className = 'row builder';
      output.setAttribute('aria-label', 'Your sentence');
      output.lang = tiles.lang = 'vi';
      tiles.className = 'row tiles';
      tiles.setAttribute('aria-label', 'Sentence pieces');
      actions.className = 'row';
      const check = button('Check my line', 'button primary');
      const reset = button('Reset', 'button');
      const parts = card.parts.map((part, partIndex) => {
        const chip = button(part, 'chip');
        chip.onclick = () => {
          chosen.push(partIndex);
          render();
          const nextPart = parts.find(item => !item.disabled);
          (nextPart || check).focus({ preventScroll: true });
        };
        return chip;
      });
      function render() {
        output.replaceChildren();
        chosen.forEach((part, i) => {
          const tile = button(card.parts[part], 'chip');
          tile.setAttribute('aria-label', 'Move back: ' + card.parts[part]);
          tile.onclick = () => {
            chosen.splice(i, 1);
            render();
            parts[part].focus({ preventScroll: true });
          };
          output.append(tile);
        });
        parts.forEach((part, i) => { part.disabled = chosen.includes(i); });
        check.disabled = chosen.length !== card.order.length;
        reset.disabled = chosen.length === 0;
      }
      tiles.append(...parts);
      actions.append(check, reset);
      exercise.append(output, tiles, actions);
      render();
      reset.onclick = () => { chosen.length = 0; feedback.textContent = ''; render(); parts[0].focus(); };
      check.onclick = () => {
        if (!card.order.every((part, i) => part === chosen[i])) {
          rememberMistake();
          feedback.textContent = card.retry;
          return;
        }
        exercise.querySelectorAll('button').forEach(item => { item.disabled = true; });
        checkReply();
      };
    } else {
      const choices = card.options.map((text, i) => {
        const choice = button(text, 'option');
        if (card.vietnameseOptions) choice.lang = 'vi';
        choice.onclick = () => {
          if (i !== card.answer) {
            choice.classList.add('wrong');
            rememberMistake();
            feedback.textContent = card.retry;
            return;
          }
          choice.classList.add('correct');
          choices.forEach(item => { item.disabled = true; });
          correct();
        };
        return choice;
      });
      exercise.append(...choices);
    }
    if (focus) {
      const heading = byId('activity-title');
      heading.tabIndex = -1;
      heading.focus({preventScroll: true});
    }
  }

  cards.forEach((card, i) => {
    const item = button(card.title, '');
    const label = document.createElement('small');
    label.textContent = card.level + ' · ' + card.mode;
    item.append(label);
    item.onclick = () => showCard(i, true);
    picker.append(item);
    const detail = document.createElement('details');
    const summary = document.createElement('summary');
    const description = document.createElement('p');
    summary.textContent = card.note[0];
    description.textContent = card.note[1];
    detail.append(summary, description);
    if (card.note[2]) {
      const source = document.createElement('a');
      source.href = card.note[2];
      source.textContent = 'Read the language source';
      const credit = document.createElement('p');
      credit.className = 'photo-note';
      credit.append(source);
      detail.append(credit);
    }
    notes.append(detail);
  });

  slow.onclick = () => {
    const slower = slow.getAttribute('aria-pressed') !== 'true';
    player.playbackRate = slower ? .8 : 1;
    slow.setAttribute('aria-pressed', String(slower));
    slow.textContent = slower ? 'Use original speed' : 'Listen slowly';
    if (player.paused) playClip(player.getAttribute('src'));
  };
  player.addEventListener('loadedmetadata', () => {
    player.playbackRate = slow.getAttribute('aria-pressed') === 'true' ? .8 : 1;
  });
  player.addEventListener('playing', () => { audioStatus.textContent = ''; });
  player.addEventListener('error', () => { audioStatus.textContent = 'Audio could not load. Open the Vietnamese line below.'; });
  document.querySelectorAll('.site-head a[href]:not([href^="#"])').forEach(anchor => {
    anchor.href = linkInSite(anchor.getAttribute('href'));
  });
  byId('next').onclick = () => showCard((current + 1) % cards.length, true);
  const requested = cards.findIndex(card => card.id === params.get('practice'));
  renderReview();
  showCard(requested < 0 ? 0 : requested, false);
})();
