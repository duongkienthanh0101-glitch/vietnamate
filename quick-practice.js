(() => {
  const cards = [
  {
    "title": "Order an iced tea",
    "level": "A1",
    "mode": "Build the line",
    "kind": "build",
    "photo": "photos/tra-da.jpg",
    "alt": "A glass of Vietnamese iced tea",
    "scene": "You’re ordering from a woman a little older than you.",
    "instruction": "Listen, then tap the pieces in the order you hear them.",
    "vi": "Chị ơi, cho em một ly trà đá.",
    "en": "Excuse me, could I have an iced tea?",
    "audio": "studio-media/course/0d20b5c41a1b433078.m4a",
    "parts": [
      "một ly trà đá.",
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
    "say": "Say it again and swap trà đá for cà phê sữa đá.",
    "destination": "learn.html#a1/order",
    "note": [
      "Why is em “I” here?",
      "In this exchange, the customer calls the older woman chị and refers to themself as em. Those words can mark the relationship between the speakers even when they aren’t related.",
      "https://www.cambridge.org/core/journals/language-variation-and-change/article/shifting-rules-across-generations-variable-subject-expression-in-the-canberra-vietnamese-heritage-language/4BEC843B095A980D6D8FB0522B235BA0"
    ]
  },
  {
    "title": "Catch the market price",
    "level": "A2",
    "mode": "Listen for a detail",
    "kind": "choice",
    "photo": "photos/trai-cay.jpg",
    "alt": "Fruit for sale",
    "scene": "You ask for half a kilo of ripe mangoes. The seller tells you the price.",
    "instruction": "Listen to the seller. What’s the total?",
    "vi": "Được em. Nửa ký là ba chục ngàn nha.",
    "en": "Sure. Half a kilo is thirty thousand đồng.",
    "audio": "studio-media/levels/at-the-fruit-stall/line-4.m4a",
    "options": [
      "3,000 đồng",
      "30,000 đồng",
      "60,000 đồng"
    ],
    "answer": 1,
    "success": "Ba chục is thirty. Ngàn is thousand. Together they make thirty thousand.",
    "retry": "Listen again for the words after là. Can you hear ngàn?",
    "say": "Confirm the price out loud. Ba chục ngàn hả chị?",
    "destination": "lessons.html#practice-at-the-fruit-stall",
    "note": [
      "Why did I only hear ba chục?",
      "In a price conversation, a seller may shorten ba chục ngàn to ba chục when the unit is clear. If you’re unsure, repeat the amount with ngàn to check.",
      "https://openbooks.lib.msu.edu/vietnamese/open/download?type=pdf#page=313"
    ]
  },
  {
    "title": "Reply when Má checks in",
    "level": "A2",
    "mode": "Choose a reply",
    "kind": "choice",
    "photo": "photos/academy/heritage-meal.jpg",
    "alt": "A Vietnamese family meal",
    "scene": "Má calls around dinnertime. You’ve already eaten and want to keep talking.",
    "instruction": "Listen to Má, then choose a reply you could say.",
    "vi": "Con ăn cơm chưa? Má có để phần cho con.",
    "en": "Have you eaten yet? I saved you a portion.",
    "audio": "studio-media/course/8d00451bf41c08942c.m4a",
    "vietnameseOptions": true,
    "options": [
      "Dạ, con ăn rồi. Má ăn chưa?",
      "Dạ, con chưa ăn. Má ăn chưa?",
      "Dạ, con chưa biết mấy giờ."
    ],
    "answer": 0,
    "success": "Con ăn rồi answers Má’s question. Má ăn chưa? turns the conversation back to her.",
    "retry": "You’ve already eaten. Which reply says that before asking Má about her meal?",
    "replyAudio": "studio-media/course/3254ce2922fed0e869.m4a",
    "replyText": "Dạ, con ăn rồi. Má ăn chưa?",
    "replyEnglish": "Yes, I’ve eaten. Have you eaten, Mom?",
    "say": "Now answer again and add what you ate.",
    "destination": "learn.html#heritage/a-meal-and-a-check-in",
    "note": [
      "A meal question can open a conversation",
      "Ăn cơm chưa? can be a way to check in with someone. Here Má also says she saved a portion, so it’s worth answering the meal question as well.",
      "https://js.vnu.edu.vn/FS/article/download/2439/2256#page=7"
    ]
  },
  {
    "title": "Hear what’s still undecided",
    "level": "B2",
    "mode": "Read the tone",
    "kind": "choice",
    "photo": "photos/academy/level-maybe.jpg",
    "alt": "A woman looking at her phone in a café",
    "scene": "You’re booking a table. You ask Mai whether she can come.",
    "instruction": "Listen for what Mai actually confirms.",
    "vi": "Để chị coi lại nha. Dạo này má chị hay mệt, nên chị chưa dám hứa. Mấy đứa cứ đặt trước đi.",
    "en": "Let me check. My mom hasn’t been feeling great lately, so I can’t promise yet. Go ahead and book.",
    "audio": "studio-media/levels/polite-maybe/line-2.m4a",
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
  let current = 0;
  let change = 0;

  function button(text, css) {
    const result = document.createElement('button');
    result.type = 'button';
    result.className = css;
    result.textContent = text;
    return result;
  }

  function linkInSite(path) {
    const url = new URL(path, location.href);
    const student = new URLSearchParams(location.search).get('s');
    if (student) url.searchParams.set('s', student);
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
    change++;
    exercise.replaceChildren();
    feedback.textContent = '';
    byId('answer-panel').hidden = true;
    byId('activity-title').textContent = card.title;
    byId('situation').textContent = card.scene;
    byId('instruction').textContent = card.instruction;
    byId('transcript').textContent = card.vi;
    byId('transcript').closest('details').open = false;
    byId('scene-photo').alt = card.alt;
    byId('scene-photo').src = card.photo;
    byId('sample').textContent = card.replyText || card.vi;
    byId('translation').textContent = card.replyEnglish || card.en;
    byId('speaking').textContent = card.say;
    byId('deeper').href = linkInSite(card.destination);
    player.pause();
    player.src = card.audio;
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

    function correct() {
      feedback.textContent = card.success;
      byId('answer-panel').hidden = false;
      if (card.replyAudio) reply.hidden = false;
      byId('next').focus({ preventScroll: true });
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
          feedback.textContent = card.retry;
          return;
        }
        exercise.querySelectorAll('button').forEach(item => { item.disabled = true; });
        correct();
      };
    } else {
      const choices = card.options.map((text, i) => {
        const choice = button(text, 'option');
        if (card.vietnameseOptions) choice.lang = 'vi';
        choice.onclick = () => {
          if (i !== card.answer) {
            choice.classList.add('wrong');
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
  byId('next').onclick = () => showCard((current + 1) % cards.length, true);
  showCard(0, false);
})();
