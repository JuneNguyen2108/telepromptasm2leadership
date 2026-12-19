// Lời thoại của teleprompter. Sửa trực tiếp ở đây rồi tải lại trang.
// w: J = June, A = Ngoc Anh, H = Khanh Huyen, ALL = cả 3 · t: câu nói · m: [số thứ tự chữ, nhắc tay] · p: chỗ đứng riêng của câu · x: câu chen, quay riêng
window.SCRIPT = [
 {
  "id": "intro",
  "title": "Mở đầu · thu tiếng",
  "clicks": [
   {
    "id": "O2",
    "place": "Chỉ thu tiếng",
    "ar": "",
    "act": "Cả 3 đứng ngoài hình, đồng thanh một câu, tươi và dứt khoát. Đếm thầm \"1, 2\" rồi vào. Thu 3 take, chọn take đều nhất.",
    "side": "A",
    "lines": [
     {
      "w": "ALL",
      "t": "Yes. You are still needed!"
     }
    ]
   },
   {
    "id": "O3",
    "place": "Chỉ thu tiếng",
    "ar": "",
    "act": "June thu voice-over, giọng tự nhiên như đang nói chuyện. Không cần quay lại hình.",
    "side": "A",
    "lines": [
     {
      "w": "J",
      "t": "We are ThreadShift, and we are here to resolve it."
     }
    ]
   }
  ]
 },
 {
  "id": "cover",
  "title": "Cover",
  "clicks": [
   {
    "id": "1.1",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "June nhìn thẳng máy, hỏi chậm hai câu hỏi, xòe hai tay.",
    "lines": [
     {
      "w": "J",
      "t": "Imagine you've built a team so capable that it no longer needs you to make its everyday decisions. Have you made yourself less important? Or have you actually become a better leader? That's our question today, in Beyond the Leader."
     }
    ],
    "side": "R",
    "aim": [
     "Make yourself unnecessary",
     30,
     55
    ]
   }
  ]
 },
 {
  "id": "muc-luc",
  "title": "Mục lục + câu hỏi của Katharina",
  "clicks": [
   {
    "id": "2.1",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Lướt tay qua 5 mục theo thứ tự.",
    "lines": [
     {
      "w": "A",
      "t": "We'll explore Otto's leadership challenge, introduce our framework, apply it to two practical cases, and show how Otto can put it into action."
     }
    ],
    "side": "L",
    "aim": [
     "Who we help",
     19,
     52
    ]
   },
   {
    "id": "3.1",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Nhìn máy, mỉm cười, gọi tên Katharina.",
    "lines": [
     {
      "w": "A",
      "t": "During the Leadership Forum, Katharina,"
     }
    ],
    "side": "L"
   },
   {
    "id": "3.2",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ ảnh và tên Katharina.",
    "lines": [
     {
      "w": "A",
      "t": "you asked a question that really stood out to us:"
     }
    ],
    "side": "L",
    "aim": [
     "If I am empowering",
     62,
     33
    ]
   },
   {
    "id": "3.3",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Đọc chậm câu quote, chỉ khung quote.",
    "lines": [
     {
      "w": "A",
      "t": "“If I am empowering teams to be so self-sufficient, am I needed as a leader?”",
      "m": [
       [
        0,
        "đọc chậm"
       ]
      ]
     }
    ],
    "side": "L",
    "aim": [
     "If I am empowering",
     62,
     59
    ]
   },
   {
    "id": "3.4",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ lần lượt 3 ô số: 3–5×, 0, 2.",
    "lines": [
     {
      "w": "A",
      "t": "Consider Otto's digital transformation. Physical samples are remade 3 to 5 times for one garment, yet a denim supplier needed zero. And at your two hubs, each factory chooses whether to use 3D."
     }
    ],
    "side": "L",
    "aim": [
     "physical samples remade",
     23,
     85
    ]
   },
   {
    "id": "3.5",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Vuốt tay theo timeline 2016 → 2025, câu hỏi cuối nhìn thẳng máy.",
    "lines": [
     {
      "w": "A",
      "t": "You've come far since those 2016 pilots. Can Otto repeat that success across both hubs without depending on one leader?"
     }
    ],
    "side": "L",
    "aim": [
     "Pilots 3D software",
     10,
     80
    ]
   }
  ]
 },
 {
  "id": "signals",
  "title": "Bốn tín hiệu",
  "clicks": [
   {
    "id": "4.1",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Giơ 4 ngón, chỉ 4 thẻ từ trái sang phải.",
    "lines": [
     {
      "w": "A",
      "t": "Four things stood out from your experience: delegation and trust, meaning and alignment, expertise transfer, and continuity of influence."
     }
    ],
    "side": "L",
    "aim": [
     "Delegation and trust",
     15,
     32
    ]
   },
   {
    "id": "4.2",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ thẻ Delegation and trust ở \"decisions\", rồi thẻ Meaning and alignment ở \"why\".",
    "lines": [
     {
      "w": "A",
      "t": "Teams need to make decisions, fix locally or escalate, and understand why they matter."
     }
    ],
    "side": "L",
    "aim": [
     "Delegation and trust",
     17,
     42
    ]
   },
   {
    "id": "4.3",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ thẻ Expertise transfer, thẻ Continuity of influence, rồi dải phong cách lãnh đạo bên dưới.",
    "lines": [
     {
      "w": "A",
      "t": "They need to share technical knowledge, and build their own relationships with suppliers. We see individualised consideration and inspirational motivation in your approach. But empowering people shouldn't mean stepping away entirely."
     }
    ],
    "side": "L",
    "aim": [
     "Continuity of influence",
     85,
     47
    ]
   },
   {
    "id": "5.1",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ chữ \"Hand over. Stay close.\"",
    "lines": [
     {
      "w": "A",
      "t": "So how do we transfer responsibility without losing expertise, trust or accountability? Hand over, stay close."
     }
    ],
    "side": "L"
   }
  ]
 },
 {
  "id": "des",
  "title": "DES",
  "clicks": [
   {
    "id": "5.2",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Đếm D, E, S bằng 3 ngón.",
    "lines": [
     {
      "w": "A",
      "t": "We call it DES: Design, Empower and Sustain."
     }
    ],
    "side": "L",
    "aim": [
     "Hub leads decide",
     44,
     73
    ]
   },
   {
    "id": "5.3",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Vẽ theo đường xanh đi lên, dừng ở \"80%\".",
    "lines": [
     {
      "w": "A",
      "t": "As the graph shows, routine decisions shift to the hubs, at least 80% by week 14. Strategy, ethics and exceptional risks stay with the director."
     }
    ],
    "side": "L",
    "aim": [
     "Hub leads decide",
     40,
     69
    ]
   },
   {
    "id": "5.4",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ 3 thẻ D, E, S theo thứ tự. Câu cuối quay về phía June, đưa tay mời.",
    "lines": [
     {
      "w": "A",
      "t": "Design: who decides what, and why. Empower: hand over, with coaching. Sustain: make it routine. We're not removing leadership. We're changing where it creates value. June will explain how."
     }
    ],
    "side": "L",
    "aim": [
     "Set who decides what",
     33,
     29
    ]
   }
  ]
 },
 {
  "id": "design",
  "title": "Design",
  "clicks": [
   {
    "id": "6.1",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Chỉ tiêu đề slide, giơ 1 ngón.",
    "lines": [
     {
      "w": "J",
      "t": "First, Design: decide who decides what, task by task, before anything is handed over."
     }
    ],
    "side": "R",
    "aim": [
     "Decide who decides",
     50,
     19
    ]
   },
   {
    "id": "6.2",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Chỉ Direct → Coach → Support → Delegate như leo bậc thang.",
    "lines": [
     {
      "w": "J",
      "t": "Would you give a new technician and an experienced pattern maker the same authority? Probably not. Situational leadership says style follows readiness: Direct, Coach, Support, then Delegate."
     }
    ],
    "side": "R",
    "aim": [
     "Explain and guide",
     25,
     66
    ]
   },
   {
    "id": "6.3",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Đếm 3 ngón: People, Task, Organisation.",
    "lines": [
     {
      "w": "J",
      "t": "The more experienced pattern makers, fault cards and written decision rights we have, the less the team needs the director."
     }
    ],
    "side": "R",
    "aim": [
     "Experienced pattern makers",
     25,
     36
    ]
   },
   {
    "id": "6.4",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Theo mũi tên trái → phải, làm động tác ký tên. Ở \"If not\" chỉ ô đỏ.",
    "lines": [
     {
      "w": "J",
      "t": "At week four, the readiness check: four yeses, and the rights map is signed. If not, coach that gap and retest."
     }
    ],
    "side": "R",
    "aim": [
     "Signed rights map",
     85,
     75
    ]
   }
  ]
 },
 {
  "id": "empower",
  "title": "Empower",
  "clicks": [
   {
    "id": "7.1",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Giơ 2 ngón. Xua nhẹ tay ở \"doesn't automatically\".",
    "lines": [
     {
      "w": "J",
      "t": "Next, Empower. Giving someone authority doesn't automatically give them the ability to use it."
     }
    ],
    "side": "R",
    "aim": [
     "Hand decisions over",
     50,
     19
    ]
   },
   {
    "id": "7.2",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Chỉ các cặp thanh Technical, Human, Conceptual.",
    "lines": [
     {
      "w": "J",
      "t": "Katz's skills model helps identify who needs which skill."
     }
    ],
    "side": "R",
    "aim": [
     "Who needs which skill",
     33,
     23
    ]
   },
   {
    "id": "7.3",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Vẽ đường từ Director xuống hai hub, rồi nối Dhaka với Dongguan.",
    "lines": [
     {
      "w": "J",
      "t": "French and Raven's expert power puts pattern makers first as coaches, and through shared leadership, Dhaka and Dongguan learn from each other."
     }
    ],
    "side": "R",
    "aim": [
     "Suppliers choose for themselves",
     33,
     86
    ]
   },
   {
    "id": "7.4",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Ba nhịp tay theo 3 đèn: xanh, vàng, đỏ.",
    "lines": [
     {
      "w": "J",
      "t": "The rule is simple: decide on repeat faults, consult a peer hub on new ones, and escalate safety, ethics and buyer disputes."
     }
    ],
    "side": "R",
    "aim": [
     "Safety, ethics, buyer disputes",
     29,
     82
    ]
   },
   {
    "id": "7.5",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Chỉ ô Week 14, rồi ô đỏ ở \"If not\".",
    "lines": [
     {
      "w": "J",
      "t": "At week 14, the autonomy check: at least 80% alone? If not, four more coached weeks."
     }
    ],
    "side": "R",
    "aim": [
     "Hand-over rule",
     87,
     75
    ]
   }
  ]
 },
 {
  "id": "sustain",
  "title": "Sustain + bảng 4 bước",
  "clicks": [
   {
    "id": "8.1",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Hỏi thẳng vào máy, rồi chỉ tiêu đề.",
    "lines": [
     {
      "w": "J",
      "t": "But what happens when the excitement fades, or an experienced employee leaves? That's Sustain."
     }
    ],
    "side": "R",
    "aim": [
     "Stay active, not absent",
     19,
     34
    ]
   },
   {
    "id": "8.2",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Chỉ thanh đỏ âm, rồi hai thanh xanh.",
    "lines": [
     {
      "w": "J",
      "t": "Judge and Piccolo show the risk of laissez-faire leadership, so the director stays active."
     }
    ],
    "side": "R",
    "aim": [
     "Laissez-faire",
     21,
     72
    ]
   },
   {
    "id": "8.3",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Chỉ ô Moral manager, hạ giọng ở câu Boeing.",
    "lines": [
     {
      "w": "J",
      "t": "And sets the example. At Boeing, leaders said speak up, yet staff feared retaliation."
     }
    ],
    "side": "R",
    "aim": [
     "Leaders said speak up",
     33,
     80
    ]
   },
   {
    "id": "8.4",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Vẽ vòng Capture → Share → Embed, rồi chỉ −50%.",
    "lines": [
     {
      "w": "J",
      "t": "Nonaka's lesson: capture, share and embed. Toyota suppliers' defects fell 50% with Toyota, against 26% with their largest US customer."
     }
    ],
    "side": "R",
    "aim": [
     "Toyota suppliers",
     33,
     81
    ]
   },
   {
    "id": "8.5",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Chỉ ô Final decision W16.",
    "lines": [
     {
      "w": "J",
      "t": "At week 16 we decide, so independence becomes how Otto operates."
     }
    ],
    "side": "R",
    "aim": [
     "Go: extend delegation",
     87,
     75
    ]
   },
   {
    "id": "9.1",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Vuốt ngang qua 4 cột.",
    "lines": [
     {
      "w": "J",
      "t": "One method, four steps, for any case."
     }
    ],
    "side": "R",
    "aim": [
     "How do we hand it over",
     44,
     36
    ]
   }
  ]
 },
 {
  "id": "checks",
  "title": "Bốn câu hỏi trước khi giao",
  "clicks": [
   {
    "id": "9.2",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Giơ 1 ngón, chỉ cột Design.",
    "lines": [
     {
      "w": "J",
      "t": "Design asks: who should decide this, today?"
     }
    ],
    "side": "R",
    "aim": [
     "Who should decide this",
     33,
     38
    ]
   },
   {
    "id": "9.3",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Giơ 2 ngón, chỉ cột Empower.",
    "lines": [
     {
      "w": "J",
      "t": "Empower asks: how do we hand it over safely?"
     }
    ],
    "side": "R",
    "aim": [
     "How do we hand it over",
     33,
     38
    ]
   },
   {
    "id": "9.4",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Giơ 3 ngón, chỉ cột Sustain.",
    "lines": [
     {
      "w": "J",
      "t": "Sustain asks: how does it become a habit?"
     }
    ],
    "side": "R",
    "aim": [
     "How does it become a habit",
     32,
     38
    ]
   },
   {
    "id": "9.5",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Giơ 4 ngón, chỉ cột Prove.",
    "lines": [
     {
      "w": "J",
      "t": "And Prove asks: how do we know it worked?"
     }
    ],
    "side": "R",
    "aim": [
     "How do we know it worked",
     32,
     38
    ]
   },
   {
    "id": "9.6",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Đếm 4 câu hỏi trên dải tối: Correct, Explains, Escalates, Reversible. Câu cuối đưa tay mời Khanh Huyen.",
    "lines": [
     {
      "w": "J",
      "t": "Before every handover: correct? Explains? Escalates? Reversible? Four yeses, or the hub stays in Coach. Now let's apply DES to technical independence and AI adoption. Over to Khanh Huyen."
     }
    ],
    "side": "R",
    "aim": [
     "Four yeses",
     16,
     83
    ]
   }
  ]
 },
 {
  "id": "who",
  "title": "Case A: ai quyết định?",
  "clicks": [
   {
    "id": "10.1",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Đưa tay như cầm một mẫu 3D, hỏi \"Who decides?\" thẳng vào máy.",
    "lines": [
     {
      "w": "H",
      "t": "Case A: a 3D sample shows a fault. Who decides?"
     }
    ],
    "side": "L"
   },
   {
    "id": "10.2",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Hai tay làm cái cân: supervision và oversight.",
    "lines": [
     {
      "w": "H",
      "t": "A technician in Dongguan spots it. Should they fix it themselves or contact you, Katharina? Too much supervision creates bottlenecks. Too little oversight puts quality at risk."
     }
    ],
    "side": "L",
    "aim": [
     "A fault shows in the 3D sample",
     18,
     39
    ]
   }
  ]
 },
 {
  "id": "case-a",
  "title": "Case A",
  "clicks": [
   {
    "id": "10.3",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Vuốt tay từ trên xuống theo 3 bước.",
    "lines": [
     {
      "w": "H",
      "t": "The hub fixes it, or escalates a new type, and the sample is approved, or remade."
     }
    ],
    "side": "L",
    "aim": [
     "The hub fixes it",
     35,
     50
    ]
   },
   {
    "id": "10.4",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Ở \"every email\" chỉ câu quote, rồi chỉ \"1 of 8\" và \"30%+\".",
    "lines": [
     {
      "w": "H",
      "t": "You told us you will not read every email. Google's best managers don't micromanage, and HUGO BOSS reports over 30% fewer physical samples."
     }
    ],
    "side": "L",
    "aim": [
     "30%+",
     52,
     55
    ]
   },
   {
    "id": "10.5",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ dải câu hỏi, nhìn thẳng máy, ngừng 1 giây.",
    "lines": [
     {
      "w": "H",
      "t": "So can Dhaka and Dongguan decide routine faults without the director, and still keep quality?",
      "m": [
       [
        15,
        "ngừng 1 giây"
       ]
      ]
     }
    ],
    "side": "L",
    "aim": [
     "Can Dhaka and Dongguan",
     41,
     52
    ]
   },
   {
    "id": "11.1",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ nút \"Start 4 Jan\".",
    "lines": [
     {
      "w": "H",
      "t": "Here's how DES makes that possible, from the 4th of January."
     }
    ],
    "side": "L",
    "aim": [
     "4 Jan",
     14,
     27
    ]
   },
   {
    "id": "11.2",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ hàng D từ trái sang phải.",
    "lines": [
     {
      "w": "H",
      "t": "First, map who decides, and sign the rights map."
     }
    ],
    "side": "L",
    "aim": [
     "Sign the rights map",
     78,
     74
    ]
   },
   {
    "id": "11.3",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ hàng E. Ở \"away\" làm động tác biến mất.",
    "lines": [
     {
      "w": "H",
      "t": "Then pattern makers coach on real sample faults, and hub leads take over. The target is 80% fixed locally, with the director away for two weeks."
     }
    ],
    "side": "L",
    "aim": [
     "Hub leads first",
     56,
     74
    ]
   },
   {
    "id": "11.4",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Gom hai tay như gộp hai hub.",
    "lines": [
     {
      "w": "H",
      "t": "Successful fixes become fault cards in a shared library, so both hubs learn from each other."
     }
    ],
    "side": "L",
    "aim": [
     "Capture and share",
     27,
     74
    ]
   },
   {
    "id": "11.5",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ 4 gate từ trên xuống, dừng ở ô đỏ. Câu hỏi cuối nhìn thẳng máy.",
    "lines": [
     {
      "w": "H",
      "t": "Safety, ethics and buyer disputes still reach the director. But what happens when AI joins those decisions?"
     }
    ],
    "side": "L",
    "aim": [
     "Autonomy check",
     30,
     49
    ]
   }
  ]
 },
 {
  "id": "case-b",
  "title": "Case B",
  "clicks": [
   {
    "id": "12.1",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Nói chậm, chỉ chữ \"Fast AI. Real errors.\"",
    "lines": [
     {
      "w": "H",
      "t": "Case B: AI is arriving fast, and so are its errors."
     }
    ],
    "side": "L"
   },
   {
    "id": "12.2",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Nhìn máy, ngửa hai tay.",
    "lines": [
     {
      "w": "H",
      "t": "Otto is already exploring AI-driven workflows, but the risks are real."
     }
    ],
    "side": "L",
    "aim": [
     "Teams start using AI",
     18,
     27
    ]
   },
   {
    "id": "12.3",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Đếm 3 ngón theo 3 việc.",
    "lines": [
     {
      "w": "H",
      "t": "Teams start using AI for three jobs: concept drafts, document checks and pattern edits."
     }
    ],
    "side": "L",
    "aim": [
     "Pattern edits",
     28,
     59
    ]
   },
   {
    "id": "12.4",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ lần lượt 88%, −19 pts, A$440,000.",
    "lines": [
     {
      "w": "H",
      "t": "88% say their organisation uses AI. But Dell'Acqua found people were 19 points less likely to be correct beyond its ability. And Deloitte refunded part of a fee over invented references."
     }
    ],
    "side": "L",
    "aim": [
     "−19 pts",
     33,
     38
    ]
   },
   {
    "id": "12.5",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ dải câu hỏi, ngừng 1 giây.",
    "lines": [
     {
      "w": "H",
      "t": "AI mistakes can look incredibly convincing. So how can teams use AI without losing human judgement?"
     }
    ],
    "side": "L",
    "aim": [
     "How can teams use AI",
     41,
     52
    ]
   },
   {
    "id": "13.1",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ tiêu đề, giơ tay như cản lại ở \"veto\".",
    "lines": [
     {
      "w": "H",
      "t": "Same DES framework, stronger safeguards: teams use AI, humans keep the veto."
     }
    ],
    "side": "L",
    "aim": [
     "Map the AI tasks",
     26,
     25
    ]
   },
   {
    "id": "13.2",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ hàng D.",
    "lines": [
     {
      "w": "H",
      "t": "First, we sign the AI rule: where AI can help, who has authority, and when its use must stop."
     }
    ],
    "side": "L",
    "aim": [
     "Sign the AI rule",
     78,
     74
    ]
   },
   {
    "id": "13.3",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ ô \"Maker judges each flag\".",
    "lines": [
     {
      "w": "H",
      "t": "Then a controlled document-checking trial, where the pattern maker judges every AI flag."
     }
    ],
    "side": "L",
    "aim": [
     "Maker judges each flag",
     78,
     74
    ]
   },
   {
    "id": "13.4",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Vuốt tay theo hàng S.",
    "lines": [
     {
      "w": "H",
      "t": "Both hubs record errors, share lessons and update their rules."
     }
    ],
    "side": "L",
    "aim": [
     "Capture and share",
     27,
     74
    ]
   },
   {
    "id": "13.5",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ ô đỏ, lắc nhẹ đầu ở \"stop\".",
    "lines": [
     {
      "w": "H",
      "t": "AI can support decisions, but humans stay accountable. One unchecked output reaching a factory means stop."
     }
    ],
    "side": "L",
    "aim": [
     "Final decision",
     29,
     63
    ]
   }
  ]
 },
 {
  "id": "case-b2",
  "title": "Case B: ai quyết định",
  "clicks": [
   {
    "id": "14.1",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Ngửa tay giới thiệu slide.",
    "lines": [
     {
      "w": "H",
      "t": "Let's make this practical."
     }
    ],
    "side": "L",
    "aim": [
     "Who decides",
     24,
     19
    ]
   },
   {
    "id": "14.2",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Chỉ lần lượt 4 dòng trong bảng, dừng ở dòng đỏ.",
    "lines": [
     {
      "w": "H",
      "t": "Designers choose the concept drafts, the maker judges every document flag and can veto pattern edits, and release approval stays human."
     }
    ],
    "side": "L",
    "aim": [
     "Never delegated",
     56,
     88
    ]
   },
   {
    "id": "14.3",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Đi tay theo sơ đồ từ trái sang phải. Câu cuối đưa tay mời Ngoc Anh.",
    "lines": [
     {
      "w": "H",
      "t": "Every mistake is recorded, shared and used to improve the rules. How do we put this into action? Over to Ngoc Anh."
     }
    ],
    "side": "L",
    "aim": [
     "Monthly rule review",
     83,
     69
    ]
   }
  ]
 },
 {
  "id": "kpi",
  "title": "KPI",
  "clicks": [
   {
    "id": "15.1",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Nhìn máy, gật đầu.",
    "lines": [
     {
      "w": "A",
      "t": "Let's start with how we'll measure success."
     }
    ],
    "side": "R"
   },
   {
    "id": "15.2",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Vuốt ngang 3 cột: case, điều mình học, KPI.",
    "lines": [
     {
      "w": "A",
      "t": "Our five KPIs come from real cases."
     }
    ],
    "side": "R",
    "aim": [
     "What we copy",
     50,
     19
    ]
   },
   {
    "id": "15.3",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Đếm 3 ngón, chỉ 3 ô KPI.",
    "lines": [
     {
      "w": "A",
      "t": "Three targets: 30% fewer physical samples, informed by HUGO BOSS; at least 80% of routine faults fixed locally, our own pass mark; and zero unchecked AI outputs reaching factories."
     }
    ],
    "side": "R",
    "aim": [
     "Routine faults fixed locally",
     78,
     72
    ]
   },
   {
    "id": "15.4",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Chỉ 2 dòng guardrail, giọng nghiêm lại.",
    "lines": [
     {
      "w": "A",
      "t": "But faster isn't always better. Think of Wells Fargo's targets, or Boeing staff afraid to speak up. So quality and speaking up must not drop."
     }
    ],
    "side": "R",
    "aim": [
     "Speak-up pulse",
     79,
     86
    ]
   }
  ]
 },
 {
  "id": "plan",
  "title": "Roadmap và rủi ro",
  "clicks": [
   {
    "id": "16.1",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Chỉ roadmap, ngửa tay.",
    "lines": [
     {
      "w": "A",
      "t": "Rather than rolling this out organisation-wide, we'd start with a 16-week pilot."
     }
    ],
    "side": "R",
    "aim": [
     "New Year break",
     40,
     31
    ]
   },
   {
    "id": "16.2",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Chỉ 4 hình thoi từ trái sang phải.",
    "lines": [
     {
      "w": "A",
      "t": "Four checkpoints assess readiness, impact, autonomy and the final decision, planned around local holidays."
     }
    ],
    "side": "R",
    "aim": [
     "Autonomy check",
     77,
     88
    ]
   },
   {
    "id": "16.3",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Chỉ dòng Sponsor trước, rồi lướt xuống 4 dòng còn lại.",
    "lines": [
     {
      "w": "A",
      "t": "Our biggest risk is losing the sponsor, so a deputy with written authority is essential. Then ethics, job fears, silence and handing over too soon."
     }
    ],
    "side": "R",
    "aim": [
     "Sponsor leaves",
     14,
     68
    ]
   },
   {
    "id": "16.4",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Chỉ dải Highest priority. Ba nhịp tay ở Go, Adjust, Stop.",
    "lines": [
     {
      "w": "A",
      "t": "No handover without both signatures. It costs about 80 staff hours. And situational leadership has limits, so we trust demonstrated capability. At week 16, Otto decides: Go, Adjust or Stop. Expansion is earned, not automatic."
     }
    ],
    "side": "R",
    "aim": [
     "No handover without both signatures",
     26,
     89
    ]
   }
  ]
 },
 {
  "id": "ket",
  "title": "Kết luận",
  "clicks": [
   {
    "id": "17.1",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Ngừng 1 giây, nhìn thẳng máy, giọng chậm lại.",
    "lines": [
     {
      "w": "J",
      "t": "And that brings us back to where we started. Katharina, if your teams become self-sufficient, are you still needed as a leader? Absolutely yes.",
      "m": [
       [
        22,
        "ngừng 1 nhịp"
       ]
      ]
     }
    ],
    "side": "R",
    "aim": [
     "Yes.",
     10,
     22
    ]
   },
   {
    "id": "17.2",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Ba nhịp tay theo D, E, S.",
    "lines": [
     {
      "w": "H",
      "t": "We showed it with Design, Empower and Sustain, in both cases."
     }
    ],
    "side": "L",
    "aim": [
     "Empower",
     45,
     71
    ]
   },
   {
    "id": "17.3",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Hai tay mở rộng như vẽ một khung lớn.",
    "lines": [
     {
      "w": "H",
      "t": "But your role evolves: from solving problems to designing systems, from giving answers to developing people, and from everyday decisions to protecting strategy, quality and ethics."
     }
    ],
    "side": "L",
    "aim": [
     "Designs the system",
     87,
     89
    ]
   },
   {
    "id": "17.4",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Giơ 3 ngón, đếm từng việc. Chỉ ô giữa.",
    "lines": [
     {
      "w": "A",
      "t": "Before the 4th of January, we ask you to approve the decision-rights map, nominate the pilot teams, and agree three targets and two guardrails."
     }
    ],
    "side": "R",
    "aim": [
     "We ask you to",
     50,
     74
    ]
   }
  ]
 },
 {
  "id": "last",
  "title": "Câu kết",
  "clicks": [
   {
    "id": "17.5",
    "place": "CẢ 3 xếp dọc · ô 3",
    "ar": "",
    "act": "June nói chậm, ngừng 1 nhịp sau câu đầu. Cả ba đồng thanh \"Thank you\", cúi chào.",
    "lines": [
     {
      "w": "J",
      "t": "Because the greatest achievement of a leader isn't building a team that always needs them. It's building a team that continues to succeed when they're not in the room.",
      "m": [
       [
        15,
        "ngừng"
       ]
      ]
     },
     {
      "w": "ALL",
      "t": "Thank you.",
      "m": [
       [
        0,
        "cùng cúi chào"
       ]
      ]
     }
    ],
    "side": "R",
    "all": 1
   }
  ]
 }
];
window.AR = {};
window.CHECK = [
 [
  "Trước ngày quay",
  [
   "Đọc thử toàn bộ lời bằng đồng hồ bấm giờ.",
   "In trang ảnh vòng đỏ của phần mình hoặc mở trên điện thoại cạnh máy quay.",
   "Sạc pin, tripod, băng keo, mic cài áo, phông trắng.",
   "Trang phục cùng tông, không mặc trắng trùng phông, không sọc nhỏ."
  ]
 ],
 [
  "Khi quay",
  [
   "Quay theo người: June → Ngoc Anh → Khanh Huyen, mỗi người quay trọn phần của mình một mạch.",
   "Câu kết 17.5 và \"Thank you\": cả ba quay chung, 2 take.",
   "Nghe lại tiếng sau mỗi slide."
  ]
 ],
 [
  "Dựng",
  [
   "Thứ tự: opening.mp4 → yes.mp4 → team.mp4 → slide + người.",
   "Lời nói là trục chính: cắt theo lời, đặt click slide khớp chữ.",
   "Phụ đề tiếng Anh toàn bộ.",
   "Kiểm tra: dưới 10:00, cả 3 người đều nói, chữ trên slide đọc được trên điện thoại."
  ]
 ],
 [
  "Nộp",
  [
   "Video trên Canvas Studio.",
   "File slide PDF: 15 slide nội dung (slide 3–17), không tính bìa, mục lục, references.",
   "Bìa slide đang ghi ngày 18 December 2026: đổi nếu nhóm muốn ghi ngày mới.",
   "Mọi số liệu và trích dẫn giữ đúng như trên slide."
  ]
 ]
];
