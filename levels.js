(() => {
  const levels = [
  {
    "level": "A2",
    "goal": "Handle everyday plans",
    "description": "Catch a time, place or change of plan, then reply in one or two short sentences.",
    "lessons": [
      {
        "id": "change-plans",
        "title": "Can we meet a little later?",
        "subtitle": "A change of plans in Sài Gòn",
        "image": "photos/academy/level-meet.jpg",
        "imageAlt": "Café Central seen from a Ho Chi Minh City street",
        "lines": [
          [
            "Lan",
            "Mai mình gặp lúc sáu giờ ở quán cũ nha?",
            "Shall we meet at six tomorrow at our usual café?"
          ],
          [
            "Nam",
            "Sáu giờ mình còn làm. Bảy giờ được hông?",
            "I’ll still be working at six. Is seven okay?"
          ],
          [
            "Lan",
            "Được. Vẫn quán cũ, gần chợ đó nha.",
            "Sure. Same café, the one near the market."
          ],
          [
            "Nam",
            "Ừ, tới nơi mình nhắn cho bạn.",
            "Okay, I’ll text you when I get there."
          ]
        ],
        "vocab": [
          [
            "quán cũ",
            "our usual café"
          ],
          [
            "bảy giờ được hông?",
            "is seven okay?"
          ],
          [
            "tới nơi",
            "arrive"
          ]
        ],
        "quiz": [
          [
            "What needs to change?",
            [
              "The meeting time",
              "The café",
              "The day"
            ],
            0,
            "Nam will still be at work at six, so he suggests seven."
          ],
          [
            "Where will they meet?",
            [
              "At work",
              "At their usual café near the market",
              "At Nam’s home"
            ],
            1,
            "Vẫn quán cũ means they are keeping the same café."
          ]
        ],
        "prompt": "You can’t meet at seven. Suggest eight and check that the place is still the same.",
        "model": [
          "Bảy giờ mình bận. Tám giờ được hông? Vẫn quán cũ nha?",
          "I’m busy at seven. Is eight okay? Same café, right?"
        ]
      },
      {
        "id": "find-the-pickup",
        "title": "Where should I wait?",
        "subtitle": "Find your driver on a busy street",
        "image": "photos/academy/level-pickup.jpg",
        "imageAlt": "Motorbike traffic in Ho Chi Minh City",
        "lines": [
          [
            "Lan",
            "Anh ơi, em đang đứng trước tiệm thuốc. Anh tới chưa?",
            "Hi, I’m outside the pharmacy. Have you arrived yet?"
          ],
          [
            "Nam",
            "Anh đang ở bên kia đường, ngay trước tiệm bánh mì.",
            "I’m across the street, right in front of the bánh mì shop."
          ],
          [
            "Lan",
            "Bên đó đông xe quá. Anh chạy qua bên này được hông?",
            "There’s a lot of traffic over there. Could you come over to this side?"
          ],
          [
            "Nam",
            "Được em. Đứng chờ ở đó, anh qua liền.",
            "Sure. Wait right there, I’ll come over now."
          ]
        ],
        "vocab": [
          [
            "bên kia đường",
            "across the street"
          ],
          [
            "đứng chờ",
            "stand and wait"
          ],
          [
            "qua liền",
            "come over right away"
          ]
        ],
        "quiz": [
          [
            "Where is the driver at first?",
            [
              "In front of the bánh mì shop",
              "Beside the pharmacy",
              "Inside the market"
            ],
            0,
            "He says he’s across the street, in front of the bánh mì shop."
          ],
          [
            "What does Lan ask the driver to do?",
            [
              "Cancel the ride",
              "Come to her side of the street",
              "Wait inside the shop"
            ],
            1,
            "Qua bên này means come over to this side."
          ]
        ],
        "prompt": "Tell the driver you are in front of a café and ask whether they can come over.",
        "model": [
          "Anh ơi, em đứng trước quán cà phê. Anh qua bên này được hông?",
          "Hi, I’m standing in front of the café. Could you come over to this side?"
        ]
      }
    ]
  },
  {
    "level": "B1",
    "goal": "Explain what happened",
    "description": "Follow what went wrong, then explain the situation and suggest what to do next.",
    "lessons": [
      {
        "id": "wrong-order",
        "title": "I think this is the wrong order",
        "subtitle": "Explain a mix-up without blame",
        "image": "photos/academy/level-order.jpg",
        "imageAlt": "A Vietnamese meal on an outdoor table",
        "lines": [
          [
            "Lan",
            "Chị ơi, hồi nãy em gọi cơm sườn không trứng. Dĩa này có trứng, chắc là của bàn khác rồi.",
            "Hi, I ordered grilled pork rice without an egg. This plate has an egg, so I think it’s for another table."
          ],
          [
            "Mai",
            "Để chị coi lại nha. Ờ, đúng rồi, chị đem nhầm. Em đợi thêm chừng năm phút được không?",
            "Let me check. Oh, you’re right, I brought the wrong plate. Can you wait about five more minutes?"
          ],
          [
            "Lan",
            "Dạ được. Mà nếu lâu hơn thì chị cho em mang về giùm nha. Em có hẹn lúc một giờ.",
            "Sure. If it takes longer, could you pack it to go? I have an appointment at one."
          ],
          [
            "Mai",
            "Ừ, chị hỏi bếp liền. Nếu làm không kịp thì chị báo em trước.",
            "Okay, I’ll ask the kitchen now. If it won’t be ready in time, I’ll let you know first."
          ]
        ],
        "vocab": [
          [
            "đem nhầm",
            "bring the wrong thing"
          ],
          [
            "chừng năm phút",
            "about five minutes"
          ],
          [
            "không kịp",
            "not have enough time"
          ]
        ],
        "quiz": [
          [
            "Why does Lan think the plate belongs to another table?",
            [
              "It has an egg",
              "The pork is cold",
              "She ordered noodles"
            ],
            0,
            "She ordered không trứng, but the plate has an egg."
          ],
          [
            "When does Lan want the food packed to go?",
            [
              "Right away",
              "If the wait takes longer",
              "After her appointment"
            ],
            1,
            "She can wait a little. Nếu lâu hơn introduces her backup plan."
          ]
        ],
        "prompt": "Explain that you ordered a hot drink and received an iced one. Say what you want them to do and give a reason.",
        "model": [
          "Chị ơi, em gọi cà phê nóng mà ly này có đá. Chị đổi giùm em được hông? Hôm nay em hơi đau họng.",
          "Hi, I ordered hot coffee, but this glass has ice in it. Could you swap it for me? My throat is a bit sore today."
        ]
      },
      {
        "id": "family-voice-note",
        "title": "A voice note to Má",
        "subtitle": "Retell what happened on the way home",
        "image": "photos/academy/level-voice.jpg",
        "imageAlt": "A woman uses her phone outside in Da Nang",
        "lines": [
          [
            "Lan",
            "Má ơi, chiều nay con tính về ăn cơm với má. Mà lúc tan làm thì trời mưa lớn quá, xe con lại không nổ máy.",
            "Mom, I was planning to come home for dinner. But when I got off work it was pouring, and my motorbike wouldn’t start."
          ],
          [
            "Lan",
            "Con đem xe qua tiệm sửa gần công ty. Chú thợ nói phải đợi tới tối mới lấy được, nên con đặt xe về trước.",
            "I took it to a repair shop near work. The mechanic said it wouldn’t be ready until tonight, so I booked a ride home first."
          ],
          [
            "Mai",
            "Vậy con về thẳng nhà đi. Cơm má để phần rồi, về tới thì hâm lại ăn nha.",
            "Then come straight home. I saved you some dinner. Heat it up when you get here."
          ],
          [
            "Lan",
            "Dạ, chắc chừng nửa tiếng nữa con tới. Má ăn trước đi, khỏi chờ con.",
            "Okay, I should be there in about half an hour. Go ahead and eat, Mom. No need to wait for me."
          ]
        ],
        "vocab": [
          [
            "không nổ máy",
            "won’t start (an engine)"
          ],
          [
            "để phần",
            "save a portion for someone"
          ],
          [
            "khỏi chờ",
            "there’s no need to wait"
          ]
        ],
        "quiz": [
          [
            "Why does Lan book a ride?",
            [
              "She wants to avoid working late",
              "Her motorbike won’t be ready until later",
              "Her mother asks her to"
            ],
            1,
            "The mechanic can’t finish the repair until that evening."
          ],
          [
            "What has Má already done?",
            [
              "Booked Lan a ride",
              "Eaten all the food",
              "Saved some dinner for Lan"
            ],
            2,
            "Cơm má để phần rồi means Má has already set a portion aside."
          ]
        ],
        "prompt": "Leave your own voice note. Say what you had planned, explain what happened, and give a new arrival time.",
        "model": [
          "Má ơi, con tính về lúc sáu giờ mà đường kẹt xe quá. Con đang kiếm đường khác. Chắc chừng bảy giờ con tới nha má.",
          "Mom, I meant to be home at six, but traffic is really bad. I’m looking for another way. I’ll probably be there around seven."
        ]
      }
    ]
  },
  {
    "level": "B2",
    "goal": "Weigh trade-offs and read tone",
    "description": "Follow two points of view, pick up on what is implied, then give a nuanced reply.",
    "lessons": [
      {
        "id": "weekend-street",
        "title": "Should this street go car-free?",
        "subtitle": "Discuss what the neighbourhood gains and loses",
        "image": "photos/academy/level-walk.jpg",
        "imageAlt": "Nguyen Hue Walking Street in Ho Chi Minh City",
        "lines": [
          [
            "Lan",
            "Em ủng hộ thử cấm xe trên đoạn này vào tối cuối tuần. Giờ người đi bộ phải né xe suốt. Có thêm chỗ đi dạo thì quán xá cũng có thể đông khách hơn.",
            "I support trying a car-free stretch on weekend evenings. Right now pedestrians have to dodge vehicles all the time. With more space to walk, shops could attract more customers too."
          ],
          [
            "Nam",
            "Anh cũng muốn đường bớt xe, nhưng nhà trong hẻm vẫn cần chỗ ra vô. Với lại, xe giao hàng mà phải vòng xa thì mấy quán nhỏ chịu thêm tiền.",
            "I’d like less traffic too, but people in the alleys still need to get in and out. And if deliveries have to go a long way around, smaller businesses will face extra costs."
          ],
          [
            "Lan",
            "Vậy mình thử hai tối mỗi tuần thôi, chừa lối cho người trong khu, rồi hỏi cả người dân lẫn chủ quán xem có vướng gì.",
            "Then let’s try just two nights a week, leave access for residents, and ask both residents and business owners what problems come up."
          ],
          [
            "Nam",
            "Ừ, nếu có giờ giao hàng rõ ràng với chỗ gửi xe gần đó thì anh thấy đáng thử. Chứ đóng nguyên ngày thì hơi khó.",
            "Yes, if there are clear delivery hours and parking nearby, I think it’s worth trying. Closing it all day would be trickier."
          ]
        ],
        "vocab": [
          [
            "chừa lối",
            "leave a way through"
          ],
          [
            "chịu thêm tiền",
            "have to pay more"
          ],
          [
            "đáng thử",
            "worth trying"
          ]
        ],
        "quiz": [
          [
            "What changes Nam’s position?",
            [
              "Lan drops the idea completely",
              "The trial addresses access, deliveries and parking",
              "Lan says shop owners have already agreed"
            ],
            1,
            "Nam’s support is conditional. He names practical changes that would make the trial feasible."
          ],
          [
            "How does Lan respond to the cost and access concerns?",
            [
              "She denies that the costs exist",
              "She proposes a limited trial and asks affected people for feedback",
              "She agrees to close the street all day"
            ],
            1,
            "She narrows the trial, protects resident access and suggests consulting both groups."
          ]
        ],
        "prompt": "Give your position in 45–60 seconds. Acknowledge one drawback and set one condition for trying the plan.",
        "model": [
          "Em nghiêng về phương án thử trước, vì khu này thiếu chỗ đi bộ. Tuy vậy, nếu giao hàng khó hơn thì mấy quán nhỏ sẽ bị ảnh hưởng. Em chỉ ủng hộ khi có giờ giao hàng cố định và lối riêng cho người dân.",
          "I lean toward a trial because the neighbourhood lacks walking space. Still, making deliveries harder would affect small businesses. I’d support it only with fixed delivery hours and a route for residents."
        ]
      },
      {
        "id": "polite-maybe",
        "title": "Is that a yes?",
        "subtitle": "Clarify a tentative reply without pushing",
        "image": "photos/academy/level-maybe.jpg",
        "imageAlt": "A woman looks at her phone in a Hanoi café",
        "lines": [
          [
            "Lan",
            "Chị ơi, thứ Bảy tụi em tính ăn tối chung. Nếu chị rảnh thì qua chơi nha. Tụi em đặt bàn chiều nay.",
            "We’re getting together for dinner on Saturday. Come if you’re free. We’re booking a table this afternoon."
          ],
          [
            "Mai",
            "Để chị coi lại nha. Dạo này má chị hay mệt, nên chị chưa dám hứa. Mấy đứa cứ đặt trước đi.",
            "Let me check, okay? My mom hasn’t been feeling great lately, so I can’t promise yet. Go ahead and book."
          ],
          [
            "Lan",
            "Dạ, vậy em đặt cho những người đã xác nhận trước. Nếu mai chị đi được thì nhắn em, em hỏi quán xem còn thêm chỗ hông.",
            "Okay, I’ll book for the people who’ve confirmed. If you find out tomorrow that you can come, text me and I’ll ask if they can add a seat."
          ],
          [
            "Mai",
            "Ừ, vậy chị đỡ ngại. Mai chị nhắn em, đi được hay không chị cũng báo.",
            "Thanks, that takes the pressure off. I’ll text you tomorrow and let you know either way."
          ]
        ],
        "vocab": [
          [
            "chưa dám hứa",
            "can’t promise just yet"
          ],
          [
            "đã xác nhận",
            "have confirmed"
          ],
          [
            "đỡ ngại",
            "feel less awkward or under less pressure"
          ]
        ],
        "quiz": [
          [
            "What is clear from Mai’s first reply?",
            [
              "She has confirmed that she will come",
              "She has refused the invitation",
              "She cannot commit yet and tells them to book anyway"
            ],
            2,
            "Chưa dám hứa signals uncertainty. Cứ đặt trước gives Lan permission to proceed."
          ],
          [
            "How does Lan make the booking without pressuring Mai?",
            [
              "She books only for confirmed guests and leaves a possible later option",
              "She tells Mai to decide immediately",
              "She cancels the dinner"
            ],
            0,
            "Lan keeps the booking moving and lets Mai decide when she knows more."
          ]
        ],
        "prompt": "Reply to a colleague who says “Để em coi lại nha” about joining an event. Set a deadline gently and offer a backup.",
        "model": [
          "Ừ, em cứ coi lại nha. Nếu trước trưa mai em biết thì nhắn chị giùm. Còn nếu chưa chắc, chị cứ đăng ký phần chị trước rồi tính sau.",
          "Sure, take a look. If you know by noon tomorrow, please text me. If you’re still unsure, I’ll register myself first and we can figure it out later."
        ]
      }
    ]
  }
];
  const passedKey = 'vietnamate:levels:' + encodeURIComponent(NAME || 'guest');

  function completedLessons() {
    try {
      const saved = JSON.parse(storageRead(passedKey) || '[]');
      return Array.isArray(saved) ? saved.filter(id => typeof id === 'string') : [];
    } catch {
      return [];
    }
  }

  const lessonLink = lesson => '#practice-' + lesson.id;
  const lessonImage = lesson => `<img class="level-image" src="${lesson.image}" alt="${esc(lesson.imageAlt)}" width="640" height="480" loading="lazy">`;

  function showLevels() {
    const completed = completedLessons();
    app.innerHTML = head('Choose your level','Southern Vietnamese listening and speaking') +
      `<p class="lead">Pick a situation. Listen, check what you understood, then try a reply in your own words.</p>
      <div class="level-list">
        ${levels.map(level => `<section aria-labelledby="level-${level.level}">
          <h2 id="level-${level.level}">${level.level} · ${level.goal}</h2>
          <p class="mut">${level.description}</p>
          <div class="level-grid">${level.lessons.map(lesson => `
            <a class="card level-link" href="${lessonLink(lesson)}">
              ${lessonImage(lesson)}
              <div><b>${esc(lesson.title)}</b><p>${esc(lesson.subtitle)}</p>
              <p class="level-link-action">${completed.includes(lesson.id) ? '✓ Completed · Practise again' : 'Start practice →'}</p></div>
            </a>`).join('')}</div>
        </section>`).join('')}
      </div>
      <p class="mut" style="margin-top:24px">New to Vietnamese? <a class="level-text-link" href="${routeLink('learn.html#a1')}">Start the A1 course</a>.</p>`;
  }

  function showPractice(level, lesson, nextLesson) {
    const base = 'studio-media/levels/' + lesson.id + '/';
    const passed = completedLessons().includes(lesson.id);
    app.innerHTML = `<a class="level-text-link level-back" href="#levels">← All levels</a>` +
      head(esc(lesson.title), level.level + ' · ' + esc(lesson.subtitle)) +
      `<div class="level-intro">
        <section class="big level-section" aria-labelledby="dialogue-title">
          <h3 id="dialogue-title">Listen to the conversation</h3>
          <p class="mut">Listen once without reading. Replay at a slower speed if needed.</p>
          <audio class="level-audio" controls preload="metadata" src="${base}dialogue.m4a" aria-label="Conversation audio"></audio>
          <div class="row" role="group" aria-label="Audio controls">
            <button class="chip" type="button" data-clip="dialogue" data-label="Conversation">▶ Play conversation</button>
            <button class="chip on" type="button" data-rate="1" aria-pressed="true">Original speed</button>
            <button class="chip" type="button" data-rate="0.8" aria-pressed="false">Listen slowly</button>
          </div>
          <p class="mut" data-audio-message role="status"></p>
        </section>
        ${lessonImage(lesson)}
      </div>
      <section class="level-section">
        <details>
          <summary>Show transcript and translation</summary>
          <ol class="level-transcript">
          ${lesson.lines.map(([speaker,vi,en],i) => `<li>
            <strong>${esc(speaker)} <span class="mut">· Line ${i+1}</span></strong>
            <p lang="vi">${esc(vi)}</p><p class="mut">${esc(en)}</p>
            <button class="chip" type="button" data-clip="line-${i+1}" data-label="Line ${i+1}">▶ Listen to line ${i+1}</button>
          </li>`).join('')}</ol>
        </details>
        <details>
          <summary>Useful Vietnamese phrases</summary>
          <ul class="level-phrases">
            ${lesson.vocab.map(([vi,en],i) => `<li><button class="li" type="button" data-clip="word-${i+1}" data-label="Phrase ${i+1}">
              <span><b lang="vi">${esc(vi)}</b><span>${esc(en)}</span></span><i aria-hidden="true">▶</i>
            </button></li>`).join('')}
          </ul>
        </details>
      </section>
      <section class="level-section" aria-labelledby="check-title">
        <h3 id="check-title">Check your understanding</h3>
        ${lesson.quiz.map(([question,options],i) => `<fieldset class="level-question">
          <legend>${i+1}. ${esc(question)}</legend>
          ${options.map((option,j) => `<button class="opt" type="button" data-question="${i}" data-choice="${j}">${esc(option)}</button>`).join('')}
          <p class="mut" role="status" data-feedback="${i}"></p>
        </fieldset>`).join('')}
      </section>
      <section class="level-section" aria-labelledby="say-title">
        <h3 id="say-title">Your turn to speak</h3><p>${esc(lesson.prompt)}</p>
        <details><summary>Show one possible reply</summary>
          <p lang="vi">${esc(lesson.model[0])}</p><p class="mut">${esc(lesson.model[1])}</p>
          <button class="chip" type="button" data-clip="example" data-label="Sample reply">▶ Listen to the sample reply</button>
        </details>
        <button class="btn" type="button" data-finish>Mark practice complete</button>
        <p class="mut" role="status" data-progress>${passed?'✓ Already completed on this device.':''}</p>
        ${nextLesson ? `<a class="btn lite" href="${lessonLink(nextLesson)}">Next practice →</a>` : '<a class="btn lite" href="#levels">Back to all levels</a>'}
      </section>`;

    const player = app.querySelector('.level-audio');
    const message = app.querySelector('[data-audio-message]');
    const speeds = [...app.querySelectorAll('[data-rate]')];
    let selectedRate = 1;
    let activeClip = 'dialogue';

    player.preservesPitch = true;
    player.addEventListener('loadedmetadata', () => { player.playbackRate = selectedRate; });
    player.addEventListener('error', () => { message.textContent = 'Audio could not load. Reopen the lesson and try again.'; });
    for (const speed of speeds) {
      speed.onclick = () => {
        selectedRate = Number(speed.dataset.rate);
        player.playbackRate = selectedRate;
        for (const option of speeds) {
          option.classList.toggle('on', option === speed);
          option.setAttribute('aria-pressed', String(option === speed));
        }
      };
    }
    for (const button of app.querySelectorAll('[data-clip]')) {
      button.onclick = () => {
        const { clip, label } = button.dataset;
        if (clip !== activeClip) {
          activeClip = clip;
          player.src = base + clip + '.m4a';
        } else {
          player.currentTime = 0;
        }
        player.playbackRate = selectedRate;
        message.textContent = 'Playing · ' + label;
        player.play().catch(() => { message.textContent = 'Audio could not start. Tap Play to try again.'; });
      };
    }
    const correctChoices = new Set();
    for (const button of app.querySelectorAll('[data-question]')) {
      button.onclick = () => {
        const index = Number(button.dataset.question);
        const [, , expected, explanation] = lesson.quiz[index];
        const feedback = app.querySelector('[data-feedback="' + index + '"]');
        if (Number(button.dataset.choice) === expected) {
          correctChoices.add(index);
          button.classList.add('r');
          button.closest('fieldset').querySelectorAll('button').forEach(choice => { choice.disabled = true; });
          feedback.textContent = 'Correct. ' + explanation;
        } else {
          button.classList.add('w');
          feedback.textContent = 'Listen once more and try another answer.';
        }
      };
    }
    app.querySelector('[data-finish]').onclick = () => {
      const feedback = app.querySelector('[data-progress]');
      if (correctChoices.size !== lesson.quiz.length) {
        feedback.textContent = 'Complete both listening questions first.';
        return;
      }
      const progress = [...new Set([...completedLessons(),lesson.id])];
      feedback.textContent = storeValue(passedKey,JSON.stringify(progress))
        ? '✓ Practice complete. Saved on this device.'
        : '✓ Practice complete. Your browser could not save progress.';
    };
  }

  V.levels = showLevels;
  for (const level of levels) {
    level.lessons.forEach((lesson,i) => {
      V['practice-' + lesson.id] = () => showPractice(level,lesson,level.lessons[i+1]);
    });
  }
  addEventListener('hashchange', () => {
    const player = app.querySelector('.level-audio');
    if (player) player.pause();
  });
})();
