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
      },
      {
        "id": "at-the-fruit-stall",
        "title": "Can I buy half a kilo?",
        "subtitle": "Buy fruit by weight and check the total",
        "image": "photos/trai-cay.jpg",
        "imageAlt": "Fruit for sale",
        "focus": "Listen for the amount, the price and which fruit you can eat today.",
        "note": "In many Southern markets, a price such as “sáu chục” can mean sixty thousand đồng when the context is clear. If you aren’t sure, ask “Sáu chục ngàn hả chị?”",
        "lines": [
          [
            "Lan",
            "Chị ơi, xoài này bao nhiêu một ký vậy chị?",
            "How much are these mangoes per kilo?"
          ],
          [
            "Mai",
            "Sáu chục ngàn một ký em. Em mua ăn liền hay để mai ăn?",
            "Sixty thousand a kilo. Do you want to eat them now or tomorrow?"
          ],
          [
            "Lan",
            "Em ăn hôm nay. Chị lựa giùm em nửa ký trái chín nha.",
            "I’ll eat them today. Could you pick half a kilo of ripe ones for me?"
          ],
          [
            "Mai",
            "Được em. Nửa ký là ba chục ngàn nha.",
            "Sure. Half a kilo is thirty thousand."
          ]
        ],
        "vocab": [
          [
            "nửa ký",
            "half a kilo"
          ],
          [
            "trái chín",
            "ripe fruit"
          ],
          [
            "lựa giùm em",
            "pick some for me, please"
          ]
        ],
        "quiz": [
          [
            "How much fruit does Lan buy?",
            [
              "Half a kilo",
              "One kilo",
              "Two kilos"
            ],
            0,
            "Nửa ký is half a kilo."
          ],
          [
            "How much does she pay?",
            [
              "Six thousand đồng",
              "Sixty thousand đồng",
              "Thirty thousand đồng"
            ],
            2,
            "Ba chục ngàn means thirty thousand."
          ]
        ],
        "prompt": "Ask for half a kilo of ripe fruit to eat today. Confirm that the total is thirty thousand đồng.",
        "model": [
          "Chị lựa giùm em nửa ký trái chín để ăn hôm nay nha. Tổng cộng ba chục ngàn hả chị?",
          "Could you pick half a kilo of ripe fruit for me to eat today? Is it thirty thousand in total?"
        ],
        "checklist": [
          "Say how much you want.",
          "Check the total aloud."
        ]
      },
      {
        "id": "leave-my-bag",
        "title": "Can I leave my bag here?",
        "subtitle": "Ask what you can do before hotel check-in",
        "image": "photos/vali.jpg",
        "imageAlt": "Luggage ready for a trip",
        "focus": "Listen for when the room is ready and where the guest can go in the meantime.",
        "note": "“Gửi đồ” can mean leaving your things with someone for safekeeping. “Lát em quay lại” gives an approximate plan. A specific time helps when arranging pickup.",
        "lines": [
          [
            "Lan",
            "Anh ơi, em tới sớm. Mấy giờ em nhận phòng được vậy anh?",
            "Hi, I got here early. What time can I check in?"
          ],
          [
            "Nam",
            "Hai giờ chiều mới có phòng em. Em gửi va li ở đây được nha.",
            "The room will be ready at two in the afternoon. You can leave your suitcase here."
          ],
          [
            "Lan",
            "Dạ, vậy em gửi một cái va li. Gần đây có quán ăn hông anh?",
            "Okay, I’ll leave one suitcase. Is there somewhere to eat nearby?"
          ],
          [
            "Nam",
            "Có quán cơm ngay đầu hẻm đó em. Lát quay lại, em đưa anh cái thẻ này nha.",
            "There’s a rice place at the entrance to the alley. Show me this tag when you come back."
          ]
        ],
        "vocab": [
          [
            "nhận phòng",
            "check in"
          ],
          [
            "gửi va li",
            "leave a suitcase for safekeeping"
          ],
          [
            "ngay đầu hẻm",
            "right at the entrance to the alley"
          ]
        ],
        "quiz": [
          [
            "When can Lan check in?",
            [
              "At noon",
              "At two in the afternoon",
              "When she gets back from lunch, regardless of time"
            ],
            1,
            "Hai giờ chiều is two in the afternoon."
          ],
          [
            "What should Lan show when she returns?",
            [
              "The luggage tag",
              "Her lunch receipt",
              "A new booking"
            ],
            0,
            "The receptionist says to show cái thẻ này, this tag."
          ]
        ],
        "prompt": "You got there early. Ask to leave two bags and say you’ll come back at three.",
        "model": [
          "Anh ơi, em tới sớm. Em gửi hai cái túi ở đây được hông? Ba giờ em quay lại nha.",
          "Hi, I got here early. Can I leave two bags here? I’ll come back at three."
        ],
        "checklist": [
          "Ask politely if you can leave the bags.",
          "Say when you’ll return."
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
      },
      {
        "id": "room-over-the-street",
        "title": "Could we move to a quieter room?",
        "subtitle": "Explain a noise problem and agree on a workable solution",
        "image": "photos/phong.jpg",
        "imageAlt": "A room for travellers",
        "focus": "Listen for what happened last night, what is available now and when the guest can move.",
        "note": "“Hơi khó ngủ” softens the complaint while giving the listener something concrete to address. “Nếu có … thì …” lets you ask for a solution without assuming it is available.",
        "lines": [
          [
            "Nam",
            "Chị ơi, tối qua phòng em ồn tới gần mười hai giờ. Phòng nhìn ra đường nên em nghe xe chạy suốt.",
            "Hi, last night my room was noisy until almost midnight. It faces the road, so I kept hearing traffic."
          ],
          [
            "Mai",
            "Chị hiểu rồi. Bên trong có phòng yên hơn, mà tới chiều khách mới trả phòng.",
            "I see. There’s a quieter room farther inside, but the guest won’t check out until this afternoon."
          ],
          [
            "Nam",
            "Dạ, em đợi được. Em phải ra ngoài lúc hai giờ. Em để đồ ở lễ tân trước rồi chuyển phòng sau được hông chị?",
            "I can wait. I need to go out at two. Could I leave my things at reception and move rooms later?"
          ],
          [
            "Mai",
            "Được. Tầm ba giờ bên chị dọn xong. Chị nhắn em trước khi em quay lại nha.",
            "Sure. We’ll finish cleaning around three. I’ll text you before you come back."
          ],
          [
            "Nam",
            "Dạ, vậy tốt quá. Nếu phòng mới vẫn cùng giá thì chị giữ giùm em nha.",
            "Great. If the new room is the same price, could you hold it for me?"
          ]
        ],
        "vocab": [
          [
            "nhìn ra đường",
            "face the street"
          ],
          [
            "tầm ba giờ",
            "around three o’clock"
          ],
          [
            "giữ giùm em",
            "hold it for me, please"
          ]
        ],
        "quiz": [
          [
            "Why can’t Nam move immediately?",
            [
              "The quieter room is still occupied",
              "The hotel is closed",
              "He has lost his room key"
            ],
            0,
            "The other guest checks out in the afternoon."
          ],
          [
            "What will reception do after getting the room ready?",
            [
              "Raise the price",
              "Text Nam",
              "Move him without telling him"
            ],
            1,
            "Mai offers to send a message."
          ],
          [
            "What does Nam want to confirm before accepting?",
            [
              "Whether breakfast is ready",
              "Whether the new room is the same price",
              "Whether the guest will return"
            ],
            1,
            "Nếu phòng mới vẫn cùng giá is his condition."
          ]
        ],
        "prompt": "Explain why you couldn’t sleep, offer to wait, and ask whether there is an extra charge for moving rooms.",
        "model": [
          "Chị ơi, tối qua ngoài đường ồn quá nên em khó ngủ. Nếu chiều mới có phòng yên hơn thì em đợi được. Đổi phòng vậy có tính thêm tiền hông chị?",
          "Hi, it was so noisy outside last night that I had trouble sleeping. I can wait until the afternoon if that’s when a quieter room is ready. Is there an extra charge for switching rooms?"
        ],
        "checklist": [
          "Give one concrete detail about the problem.",
          "Offer a time you can work with.",
          "Confirm whether the change costs extra."
        ]
      },
      {
        "id": "tet-family-questions",
        "title": "When family asks what you’re doing next",
        "subtitle": "Answer a personal question and steer a Tết conversation",
        "image": "photos/academy/heritage-meal.jpg",
        "imageAlt": "A Vietnamese family meal",
        "focus": "Listen for how Lan gives a little information, then gently changes the subject.",
        "note": "“Chừng nào có tin vui con kể” gives a warm answer without committing to a date. Follow it with a genuine question to make the change of topic feel natural.",
        "lines": [
          [
            "Mai",
            "Tết này con về được mấy bữa? Nghe má con nói con đang tính đổi việc hả?",
            "How many days are you home for Tết? Your mom said you might be changing jobs?"
          ],
          [
            "Lan",
            "Dạ, con về được tới mùng bốn. Chuyện công việc thì con mới tìm hiểu thôi, chưa quyết định gì hết cô.",
            "I’m here through the fourth day of Tết. I’ve only just started looking into jobs. I haven’t decided anything yet."
          ],
          [
            "Mai",
            "Ờ, vậy từ từ tính. Cô hỏi để biết thôi. Bên đó công việc chắc bận lắm hả con?",
            "Take your time. I was just curious. Work over there must be busy, right?"
          ],
          [
            "Lan",
            "Dạ, cũng có lúc bận. Chừng nào có tin vui con kể cô nghe nha. Còn Tết năm nay cô có gói bánh tét hông?",
            "It gets busy sometimes. I’ll tell you when I have good news. Did you wrap bánh tét this Tết?"
          ],
          [
            "Mai",
            "Có chứ. Hồi sáng cô mới cắt một đòn. Lát con ăn thử nghe.",
            "Of course. I just cut one open this morning. Try some later, okay?"
          ]
        ],
        "vocab": [
          [
            "tới mùng bốn",
            "through the fourth day of Tết"
          ],
          [
            "mới tìm hiểu thôi",
            "have only started looking into it"
          ],
          [
            "chừng nào có tin vui",
            "when there’s good news"
          ]
        ],
        "quiz": [
          [
            "Has Lan decided to change jobs?",
            [
              "Yes, she has signed a contract",
              "No, she’s only looking into it",
              "Yes, she already left her job"
            ],
            1,
            "Mới tìm hiểu thôi and chưa quyết định tell us she has not made a decision."
          ],
          [
            "How does Lan move the conversation on?",
            [
              "She asks about making bánh tét",
              "She asks her aunt about changing jobs",
              "She says she has to leave"
            ],
            0,
            "Lan asks her aunt a new question about Tết."
          ],
          [
            "Why does Mai say 'Cô hỏi để biết thôi'?",
            [
              "To insist on a date",
              "To make clear she is only asking out of curiosity",
              "To say she already knows the answer"
            ],
            1,
            "Để biết thôi softens the earlier question."
          ]
        ],
        "prompt": "An older relative asks when you’ll move back to Vietnam. Say you’re considering it, avoid making a promise, and ask a friendly question about their plans.",
        "model": [
          "Dạ, con cũng có nghĩ tới chuyện đó, mà con chưa chốt được thời gian. Khi nào có kế hoạch rõ hơn con kể cô nghe nha. Còn cô, năm nay cô có tính đi đâu chơi hông?",
          "I’ve thought about it, but I haven’t settled on a time. When I have a clearer plan, I’ll tell you. How about you, are you planning to go anywhere this year?"
        ],
        "checklist": [
          "Give a brief answer.",
          "Leave the timing open.",
          "Ask a related, friendly question."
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
      },
      {
        "id": "when-a-place-goes-viral",
        "title": "What happens when a place goes viral?",
        "subtitle": "Discuss who benefits from travel videos and who carries the cost",
        "image": "photos/saigon.jpg",
        "imageAlt": "An urban scene in Saigon",
        "focus": "Listen for the difference between sharing a useful tip and encouraging everyone to visit at the same time.",
        "note": "“Vấn đề nằm ở chỗ…” shifts a discussion from a broad yes-or-no question to a specific sticking point. Pair it with a condition that both sides could agree on.",
        "lines": [
          [
            "Lan",
            "Em thấy mấy video giới thiệu chỗ ăn cũng có ích. Hồi trước khách du lịch chỉ quanh quẩn ở vài khu, giờ họ biết tới mấy quán nhỏ trong hẻm nữa.",
            "Food videos can be helpful. Tourists used to stick to a few areas, but now they hear about small places in the alleys too."
          ],
          [
            "Nam",
            "Có ích cho quán, nhưng chưa chắc có lợi cho cả xóm. Quán đông đột ngột, xe đậu kín lối, người sống trong hẻm đi làm về lại không vô nhà được.",
            "It helps the shop, but that may not help the whole neighbourhood. If crowds come suddenly and vehicles block the alley, people can’t get home from work."
          ],
          [
            "Lan",
            "Vậy vấn đề nằm ở chỗ ai cũng tới cùng một giờ, chứ bản thân việc chia sẻ địa chỉ đâu có sai. Mình có thể dặn khách tránh giờ cao điểm.",
            "Then the issue is everyone turning up at once. There’s nothing wrong with sharing an address in itself. We could ask people to avoid peak hours."
          ],
          [
            "Nam",
            "Được, nhưng nếu quán chỉ mở hai tiếng mỗi ngày thì lời dặn đó đâu giải quyết được hết. Anh muốn người làm video hỏi chủ quán trước xem họ có muốn đón thêm khách không.",
            "Okay, but if the shop is only open two hours a day, that advice won’t solve everything. I’d like video creators to first ask whether the owner wants more customers."
          ],
          [
            "Lan",
            "Ừ, vậy bài giới thiệu nên ghi giờ mở cửa, chỗ gửi xe, với nhắc người ta đừng chắn cửa nhà. Nếu chủ quán không muốn ghi địa chỉ cụ thể thì mình tôn trọng.",
            "Then the post should include opening hours, parking, and a reminder not to block people’s doors. If the owner doesn’t want the exact address shared, we should respect that."
          ]
        ],
        "vocab": [
          [
            "đậu kín lối",
            "park so that the passage is blocked"
          ],
          [
            "vấn đề nằm ở chỗ",
            "the sticking point is"
          ],
          [
            "giờ cao điểm",
            "peak hours"
          ]
        ],
        "quiz": [
          [
            "Where do Lan and Nam agree by the end?",
            [
              "Every video should be removed",
              "Sharing can work with limits and the owner’s agreement",
              "Only large places can be recommended"
            ],
            1,
            "Lan gives practical guidance and agrees to respect what the owner wants."
          ],
          [
            "Why is avoiding peak hours only a partial answer?",
            [
              "Visitors do not watch videos",
              "Short opening hours can still concentrate visits",
              "There is no street parking anywhere"
            ],
            1,
            "Nam gives a concrete case: the shop may only open for a two-hour window."
          ],
          [
            "What perspective does Nam introduce?",
            [
              "The impact on residents as well as the business",
              "The effect of weather on filming",
              "The best camera angle"
            ],
            0,
            "He asks who benefits and who has to deal with overcrowding."
          ]
        ],
        "prompt": "Give a 45–60 second view about posting a hidden local spot online. Acknowledge a benefit, explain a downside, and suggest one condition for sharing it.",
        "model": [
          "Em thấy chia sẻ có thể giúp một quán nhỏ có thêm khách. Tuy vậy, nếu đường vô quá hẹp thì người trong xóm có thể bị ảnh hưởng. Em sẽ hỏi chủ quán trước, và chỉ đăng địa chỉ khi họ đồng ý. Em cũng ghi rõ khách nên gửi xe ở đâu.",
          "Sharing can bring a small business more customers. Still, if the access road is very narrow, people who live there could be affected. I’d ask the owner first and post the address only if they agree. I’d also explain where visitors should park."
        ],
        "checklist": [
          "State where you stand.",
          "Acknowledge another person’s concern.",
          "Propose a concrete condition."
        ]
      },
      {
        "id": "vietnamese-at-home-and-away",
        "title": "Which Vietnamese feels like home?",
        "subtitle": "Respond when someone questions the words your family uses",
        "image": "photos/academy/heritage-family.jpg",
        "imageAlt": "A family spending time together",
        "focus": "Notice how each speaker separates being easy to understand from sounding like the people they grew up with.",
        "note": "When discussing regional or family vocabulary, “nhà em hay nói…” describes your own experience without making a rule for everyone. “Tuỳ người nghe” introduces the idea of adapting to context.",
        "lines": [
          [
            "Mai",
            "Hồi mới về Việt Nam, có người nghe em nói rồi hỏi sao em xài mấy chữ giống ba má hồi xưa. Lúc đó em tưởng mình nói sai nên cứ ráng đổi hết.",
            "When I first came back to Vietnam, someone asked why I used the same words my parents used years ago. I thought I’d been getting it wrong and tried to change everything."
          ],
          [
            "Nam",
            "Đổi cách nói đôi khi tiện, nhất là khi người nghe không hiểu. Nhưng nghe khác với cách người ta quen đâu có nghĩa là sai.",
            "Changing how you speak can be convenient, especially if the listener doesn’t understand. But sounding different from what people are used to doesn’t make it wrong."
          ],
          [
            "Mai",
            "Ừ. Nhà em hay nói xe hơi, còn đồng nghiệp có người nói ô tô. Em muốn biết cả hai, chứ về nhà nói chuyện với ba thì em vẫn nói xe hơi, nghe quen hơn.",
            "At home we usually say xe hơi; some colleagues say ô tô. I want to know both, but I still say xe hơi when I talk to Dad because it feels more familiar."
          ],
          [
            "Nam",
            "Vậy em có thêm lựa chọn thôi. Tuỳ người nghe, em có thể đổi từ, hoặc giải thích một câu rồi nói tiếp. Đâu cần sửa giọng của mình cho giống ai.",
            "That gives you more choices. Depending on who you’re talking to, you can switch words or give a quick explanation and keep going. There’s no need to change your accent to sound like someone else."
          ],
          [
            "Mai",
            "Đúng. Cái em cần là nói chuyện được với nhiều người hơn, mà lúc gọi về nhà vẫn thấy đó là giọng của mình.",
            "Exactly. I want to talk to more people while still sounding like myself when I call home."
          ]
        ],
        "vocab": [
          [
            "ráng đổi hết",
            "try hard to change everything"
          ],
          [
            "tuỳ người nghe",
            "depending on who’s listening"
          ],
          [
            "thấy đó là giọng của mình",
            "feel that it still sounds like you"
          ]
        ],
        "quiz": [
          [
            "What did Mai assume when someone commented on her vocabulary?",
            [
              "That she had spoken incorrectly",
              "That everyone knew the same words",
              "That her colleague wanted to learn a new accent"
            ],
            0,
            "She says she thought she had spoken incorrectly, so she tried to change everything."
          ],
          [
            "What does Nam recommend when a word is unfamiliar?",
            [
              "Stop speaking Vietnamese",
              "Use another word or give a short explanation",
              "Ask everyone to learn your family’s words first"
            ],
            1,
            "He suggests two ways to keep the conversation moving."
          ],
          [
            "What does Mai want to keep when she learns new forms?",
            [
              "Only a fixed list of words",
              "A sense that she still sounds like herself with family",
              "The same vocabulary in every setting"
            ],
            1,
            "Her final sentence balances broad communication and speaking naturally with family."
          ]
        ],
        "prompt": "A friend calls a word your family uses old-fashioned. Explain the value of knowing more than one form, and say when you’d use each.",
        "model": [
          "Em hiểu là mỗi chỗ quen xài từ khác nhau. Nếu nói với người mới gặp, em có thể dùng từ họ dễ hiểu hơn. Còn nói với gia đình, em thích dùng từ em nghe từ nhỏ. Với em, biết thêm một cách nói giúp mình linh hoạt hơn.",
          "I understand that people in different places are used to different words. With someone new, I can use the term they’re more likely to understand. With family, I like using the words I grew up hearing. Knowing another way to say it gives me more flexibility."
        ],
        "checklist": [
          "Describe one family or regional habit without generalizing.",
          "Explain how you’d adapt to a listener.",
          "Say what you’d like to keep about your speech."
        ]
      }
    ]
  }
];
  for (const group of levels) {
    group.lessons.push(...(window.VietnamateNewLessons?.[group.level] || []));
    for (const lesson of group.lessons) {
      lesson.audio = window.VietnamateApprovedAudio?.[lesson.id];
    }
  }
  if (typeof V === 'undefined') {
    window.VietnamateLevelCatalog = levels.map(({level, lessons}) => ({
      level, ids: lessons.map(lesson => lesson.id),
      lessons: lessons.map(({id, vocab, audio}) => ({id, vocab, words: audio?.words}))
    }));
    return;
  }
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
  const lessonImage = lesson => lesson.image
    ? `<img class="level-image" src="${esc(lesson.image)}" alt="${esc(lesson.imageAlt)}" width="640" height="480" loading="lazy" decoding="async" data-scene="${esc(lesson.id)}">`
    : '';

  function showLevels(selected) {
    const completed = completedLessons();
    const visible = selected ? levels.filter(level => level.level === selected) : levels;
    const choices = [[null,'All levels'],...levels.map(level => [level.level,level.level])];
    app.innerHTML = head('Choose your level','Everyday Southern Vietnamese') +
      `<p class="lead">Pick a situation, check what each person means, and try a reply in your own words.</p>
      <nav class="level-filter" aria-label="Filter practice by level">
        ${choices.map(([value,label]) => `<a class="chip ${value===selected?'on':''}" href="#${value?'levels-'+value.toLowerCase():'levels'}"${value===selected?' aria-current="page"':''}>${label}</a>`).join('')}
      </nav>
      <div class="level-list">
        ${visible.map(level => `<section aria-labelledby="level-${level.level}">
          <h2 id="level-${level.level}">${level.level} · ${level.goal}</h2>
          <p class="mut">${level.description}</p>
          <p class="level-count">${level.lessons.filter(lesson => completed.includes(lesson.id)).length} of ${level.lessons.length} complete</p>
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

  let stopPracticeAudio;

  function responseRecorder(panel, pauseExamples) {
    const toggle=panel.querySelector('[data-record]');
    const status=panel.querySelector('[data-record-status]');
    const reply=panel.querySelector('audio');
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return null;
    panel.hidden=false;
    let enabled=true;
    let microphone;
    let take;
    let recordingUrl;

    function stopMicrophone() {
      microphone?.getTracks().forEach(track => track.stop());
      microphone=undefined;
    }
    function stopTake() {
      if (take?.state==='recording') take.stop();
      stopMicrophone();
    }
    reply.addEventListener('play',pauseExamples);
    toggle.onclick=async()=>{
      if (take?.state==='recording') {
        stopTake();
        return;
      }
      pauseExamples();
      reply.pause();
      toggle.disabled=true;
      status.textContent='Waiting for microphone access…';
      try {
        const stream=await navigator.mediaDevices.getUserMedia({audio:true});
        if (!enabled) {
          stream.getTracks().forEach(track=>track.stop());
          return;
        }
        microphone=stream;
        take=new MediaRecorder(stream);
        const chunks=[];
        take.ondataavailable=event=>{if(event.data.size)chunks.push(event.data);};
        take.onstop=()=>{
          toggle.textContent='Record my reply';
          if (!enabled) return;
          if (!chunks.length) {
            status.textContent='No audio was recorded. Try again.';
            return;
          }
          if (recordingUrl) URL.revokeObjectURL(recordingUrl);
          recordingUrl=URL.createObjectURL(new Blob(chunks,{type:chunks[0].type || take.mimeType}));
          reply.src=recordingUrl;
          reply.hidden=false;
          status.textContent='Play your reply back and compare it with the sample.';
        };
        take.onerror=()=>{
          stopMicrophone();
          toggle.textContent='Record my reply';
          status.textContent='Recording was interrupted. Try again.';
        };
        take.start();
        toggle.textContent='Stop recording';
        status.textContent='Recording. Say your reply, then tap Stop recording.';
      } catch {
        stopMicrophone();
        status.textContent='Microphone unavailable. You can still say your reply out loud and check it against the example.';
      } finally {
        if (enabled) toggle.disabled=false;
      }
    };
    return {
      pause() {reply.pause();stopTake();},
      dispose() {
        enabled=false;
        reply.pause();
        stopTake();
        if (recordingUrl) URL.revokeObjectURL(recordingUrl);
      }
    };
  }

  function showPractice(level, lesson, nextLesson) {
    const audioFiles = lesson.audio || {};
    const canListen = Boolean(audioFiles.dialogue);
    const listenButton = (file, label) => file
      ? `<button class="chip" type="button" data-clip="${esc(file)}" data-label="${esc(label)}">▶ Listen to ${esc(label.toLowerCase())}</button>`
      : '';
    const passed = completedLessons().includes(lesson.id);
    app.innerHTML = `<div class="top level-heading"><a class="back" href="#levels-${level.level.toLowerCase()}" aria-label="Back to ${level.level} practice">←</a>
      <div><h2>${esc(lesson.title)}</h2><p class="mut">${level.level} · ${esc(lesson.subtitle)}</p></div></div>
      <div class="level-intro${lesson.image ? '' : ' level-intro-full'}">
        <section class="big level-section" aria-labelledby="dialogue-title">
          <h3 id="dialogue-title">${canListen ? 'Listen to the conversation' : 'Read the conversation'}</h3>
          <p class="mut">${esc(lesson.focus ? (canListen ? lesson.focus : lesson.focus.replace(/^Listen for /, 'Look for ')) : (canListen ? 'Listen once before opening the transcript.' : 'Read the Vietnamese exchange first. Show English for a line when you need it.'))}</p>
          ${canListen ? `<audio class="level-audio" controls preload="metadata" src="${esc(audioFiles.dialogue)}" aria-label="Conversation audio"></audio>
          <div class="row" role="group" aria-label="Audio controls">
            <button class="chip on" type="button" data-rate="1" aria-pressed="true">Original speed</button>
            <button class="chip" type="button" data-rate="0.8" aria-pressed="false">Listen slowly</button>
          </div>` : ''}
          <details${canListen ? '' : ' open'}>
            <summary>Vietnamese conversation</summary>
            <ol class="level-transcript">
            ${lesson.lines.map(([speaker,vi,en],i) => `<li>
              <strong>${esc(speaker)}</strong>
              <p lang="vi">${esc(vi)}</p>
              <details><summary>Show English</summary><p class="mut">${esc(en)}</p></details>
              ${listenButton(audioFiles.lines?.[i], 'Line ' + (i+1))}
            </li>`).join('')}</ol>
          </details>
          <p class="mut" data-audio-message role="status"></p>
        </section>
        ${lesson.image ? `<figure class="level-visual">${lessonImage(lesson)}
          ${lesson.imageSource ? `<figcaption><a href="${esc(lesson.imageSource)}" class="level-text-link">${lesson.imageCredit ? 'Photo by ' + esc(lesson.imageCredit) : 'Photo on Pexels'}</a></figcaption>` : ''}
        </figure>` : ''}
      </div>
      <section class="level-section">
        <details>
          <summary>Useful Vietnamese phrases</summary>
          <ul class="level-phrases">
            ${lesson.vocab.map(([vi,en],i) => `<li class="level-gloss"><b lang="vi">${esc(vi)}</b>
              <span class="mut">${esc(en)}</span> ${listenButton(audioFiles.words?.[i], 'Phrase ' + (i+1))}</li>`).join('')}
          </ul>
        </details>
        ${lesson.note ? `<details>
          <summary>How people say it</summary>
          <p>${esc(lesson.note)}</p>
        </details>` : ''}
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
        ${lesson.checklist ? `<ul class="level-speaking">${lesson.checklist.map(item => `<li>${esc(item)}</li>`).join('')}</ul>` : ''}
        <details><summary>Show one possible reply</summary>
          <p lang="vi">${esc(lesson.model[0])}</p><p class="mut">${esc(lesson.model[1])}</p>
          ${listenButton(audioFiles.example, 'Sample reply')}
        </details>
        ${lesson.followUp ? `<details class="level-follow-up">
          <summary>Try a second turn</summary>
          <p lang="vi"><strong>${esc(lesson.followUp[0])}</strong></p>
          <p class="mut">${esc(lesson.followUp[1])}</p>
          ${listenButton(audioFiles.followUp, 'Follow-up question')}
          <p>${esc(lesson.followUp[2])}</p>
          <details><summary>Show a possible reply</summary>
            <p lang="vi">${esc(lesson.followUp[3])}</p><p class="mut">${esc(lesson.followUp[4])}</p>
            ${listenButton(audioFiles.followUpReply, 'Follow-up reply')}
          </details>
        </details>` : ''}
        <div class="level-recording" data-response hidden>
          <button class="chip" type="button" data-record>Record my reply</button>
          <p class="mut">Your recording stays in this lesson on this device.</p>
          <p class="mut" role="status" data-record-status></p>
          <audio controls class="level-audio" aria-label="Your recorded reply" hidden></audio>
        </div>
        <button class="btn" type="button" data-finish>Mark practice complete</button>
        <p class="mut" role="status" data-progress>${passed?'✓ Already completed on this device.':''}</p>
        ${nextLesson ? `<a class="btn lite" href="${lessonLink(nextLesson)}">Next practice →</a>` : '<a class="btn lite" href="#levels">Back to all levels</a>'}
        <p class="mut level-note">Want feedback on your reply? <a class="level-text-link" href="study-with.html#goals">Ask Thành about private lessons</a>. <a class="level-text-link" href="https://docs.google.com/forms/d/e/1FAIpQLSf6m58kWdK7_lp_xDzCUMQeTFoxDa_ER4xdjAjz6DM5VcdTPA/viewform?hl=en&amp;usp=pp_url&amp;entry.513181119=A2%E2%80%93B2%20practice">Give feedback on this practice</a>.</p>
      </section>`;

    const player = app.querySelector('audio[aria-label="Conversation audio"]');
    const clipPlayer = new Audio();
    const message = app.querySelector('[data-audio-message]');
    const speeds = [...app.querySelectorAll('[data-rate]')];
    let selectedRate = 1;
    let activeClip = '';
    let request = 0;

    function pauseExamples() {
      request++;
      player?.pause();
      clipPlayer.pause();
    }
    const response = responseRecorder(app.querySelector('[data-response]'),pauseExamples);
    stopPracticeAudio = () => {
      pauseExamples();
      response?.dispose();
    };
    for (const audio of [player, clipPlayer].filter(Boolean)) {
      audio.preservesPitch = true;
      audio.addEventListener('loadedmetadata', () => { audio.playbackRate = selectedRate; });
      audio.addEventListener('error', () => {
        message.textContent = 'Audio could not load. Try again or reopen the practice.';
      });
    }
    player?.addEventListener('play', () => {
      request++;
      clipPlayer.pause();
      response?.pause();
      message.textContent = 'Playing the full conversation.';
    });
    clipPlayer.addEventListener('ended', () => { message.textContent = 'Clip finished.'; });
    for (const speed of speeds) {
      speed.onclick = () => {
        selectedRate = Number(speed.dataset.rate);
        player.playbackRate = selectedRate;
        clipPlayer.playbackRate = selectedRate;
        for (const option of speeds) {
          option.classList.toggle('on', option === speed);
          option.setAttribute('aria-pressed', String(option === speed));
        }
        if (speed.dataset.rate !== '1' && player.paused) {
          if (player.ended) player.currentTime = 0;
          player.play().catch(() => {
            message.textContent = 'Audio could not start. Tap Play to try again.';
          });
        }
      };
    }
    for (const button of app.querySelectorAll('[data-clip]')) {
      button.onclick = () => {
        const currentRequest = ++request;
        const { clip, label } = button.dataset;
        player?.pause();
        response?.pause();
        if (clip !== activeClip) {
          activeClip = clip;
          clipPlayer.src = clip;
        } else {
          clipPlayer.currentTime = 0;
        }
        clipPlayer.playbackRate = selectedRate;
        message.textContent = 'Playing · ' + label;
        clipPlayer.play().catch(() => {
          if (currentRequest === request) message.textContent = 'Audio could not start. Tap the clip again.';
        });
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
          feedback.textContent = 'Check the exchange for a clue, then try another answer.';
        }
      };
    }
    app.querySelector('[data-finish]').onclick = () => {
      const feedback = app.querySelector('[data-progress]');
      if (correctChoices.size !== lesson.quiz.length) {
        feedback.textContent = 'Complete the understanding questions first.';
        return;
      }
      const progress = [...new Set([...completedLessons(),lesson.id])];
      feedback.textContent = storeValue(passedKey,JSON.stringify(progress))
        ? '✓ Practice complete. Saved on this device.'
        : '✓ Practice complete. Your browser could not save progress.';
    };
  }

  V.levels = () => showLevels(null);
  for (const level of levels) {
    V['levels-' + level.level.toLowerCase()] = () => showLevels(level.level);
    level.lessons.forEach((lesson,i) => {
      V['practice-' + lesson.id] = () => showPractice(level,lesson,level.lessons[i+1]);
    });
  }
  addEventListener('hashchange', () => {
    stopPracticeAudio?.();
    stopPracticeAudio = undefined;
  });
})();
