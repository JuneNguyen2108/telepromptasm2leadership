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
    "act": "June chỉ vào dòng \"Make yourself unnecessary\", xòe hai tay kiểu \"nghe lạ đúng không?\". Khanh Huyen chen vào thì June liếc sang cười.",
    "lines": [
     {
      "w": "J",
      "t": "So, Katharina, board: this is Beyond the Leader. And our goal sounds a bit weird. Make yourself unnecessary.",
      "p": "Ô 3 · tay PHẢI"
     },
     {
      "w": "H",
      "t": "Not gone!",
      "p": "Ô 1 · tay TRÁI",
      "x": 1
     },
     {
      "w": "J",
      "t": "Just not needed for the everyday stuff.",
      "p": "Ô 3 · tay PHẢI"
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
    "act": "Đếm ngón 1 đến 5 theo từng mục, nói nhanh.",
    "lines": [
     {
      "w": "A",
      "t": "And here's the route: your challenge, our framework, two real cases, the rollout, and our ask."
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
    "act": "Nhìn thẳng máy, giọng chậm lại một nhịp.",
    "lines": [
     {
      "w": "A",
      "t": "But let's start with your question,"
     }
    ],
    "side": "L"
   },
   {
    "id": "3.2",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Mở bàn tay về phía thẻ quote, không đọc lại quote.",
    "lines": [
     {
      "w": "A",
      "t": "the one you asked at the forum, that we couldn't stop thinking about."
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
    "act": "Đặt tay lên ngực ở \"honest\".",
    "lines": [
     {
      "w": "A",
      "t": "So here's our honest answer, built on what you told us."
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
    "act": "Giơ 1 ngón ở \"one shirt\", rồi chỉ lần lượt 3 ô số.",
    "lines": [
     {
      "w": "A",
      "t": "One shirt gets remade three, four, five times, yet a denim supplier won an order with zero samples, and at your two hubs, each factory still chooses whether to use 3D."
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
    "act": "Vuốt tay ngang theo timeline, từ 2016 đến 2025.",
    "lines": [
     {
      "w": "A",
      "t": "And you're hardly new to this, with pilots since 2016, a 3D centre, digital hubs and AI, so tech isn't the problem."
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
  "id": "ar1",
  "title": "AR1 · Bốn tín hiệu",
  "clicks": [
   {
    "id": "4.1",
    "place": "NGOÀI TRỜI",
    "ar": "AR1",
    "act": "AR1 (ngoài trời): kéo 4 thẻ khỏi slide rồi đi ra ngoài.",
    "lines": [
     {
      "w": "A",
      "t": "Now, what has to survive when you're not in the room? From what you told us, four things.",
      "m": [
       [
        0,
        "vươn tay gom 4 thẻ"
       ],
       [
        16,
        "hất 2 tay: 4 thẻ bung ra"
       ]
      ]
     }
    ],
    "side": "O"
   },
   {
    "id": "4.2",
    "place": "NGOÀI TRỜI",
    "ar": "AR1",
    "act": "AR1: chạm từng thẻ ở \"Trust\" và \"meaning\".",
    "lines": [
     {
      "w": "A",
      "t": "Trust, because you won't read every email, and meaning, because people need your why, not just your what.",
      "m": [
       [
        0,
        "chạm thẻ 1"
       ],
       [
        8,
        "chạm thẻ 2"
       ]
      ]
     }
    ],
    "side": "O"
   },
   {
    "id": "4.3",
    "place": "NGOÀI TRỜI",
    "ar": "AR1",
    "act": "AR1: chạm thẻ 3 và 4; ở \"disappear\" bước khỏi khung.",
    "lines": [
     {
      "w": "A",
      "t": "Then know-how, which pattern makers must pass on, and influence, since you can't make factories choose. You already coach, so don't change. Just don't disappear.",
      "m": [
       [
        1,
        "chạm thẻ 3"
       ],
       [
        9,
        "chạm thẻ 4"
       ],
       [
        24,
        "lùi nhanh khỏi khung"
       ]
      ]
     }
    ],
    "side": "O"
   },
   {
    "id": "5.1",
    "place": "NGOÀI TRỜI",
    "ar": "AR1",
    "act": "AR1: lao về chụp đỡ khi hỏi, rồi ném hai vòng xích vào ống kính ở \"hand over, stay close\".",
    "lines": [
     {
      "w": "A",
      "t": "So how do you step back without dropping the ball? That's actually our whole idea: hand over, stay close.",
      "m": [
       [
        0,
        "lao về chụp đỡ"
       ],
       [
        15,
        "NÉM vào ống kính"
       ]
      ]
     }
    ],
    "side": "O"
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
    "act": "Chỉ lần lượt D, E, S.",
    "lines": [
     {
      "w": "A",
      "t": "We call it DES, so Design, Empower, Sustain, over sixteen weeks,"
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
    "ar": "AR2",
    "act": "AR2 (tay thò vào slide): kéo biểu đồ ra, vẽ theo đường xanh, trả về.",
    "lines": [
     {
      "w": "A",
      "t": "and if you watch the blue, you decide every routine fault in week one, but by week fourteen your hub leads decide eighty percent, while the big calls are still yours.",
      "m": [
       [
        3,
        "kéo biểu đồ ra, dang 2 tay"
       ],
       [
        15,
        "vẽ đường đi lên"
       ],
       [
        24,
        "tay lên ngực, đẩy trả"
       ]
      ]
     }
    ],
    "side": "L"
   },
   {
    "id": "5.4",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Tay lên ngực ở \"not our vibes\", cười, rồi làm động tác mở cửa.",
    "lines": [
     {
      "w": "A",
      "t": "And that's theory, not our vibes. June, want to open it up for them?"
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
    "act": "Chỉ tiêu đề, làm động tác viết vào lòng bàn tay.",
    "lines": [
     {
      "w": "J",
      "t": "Happy to. Step one, Design: before anything moves, we decide who decides what, task by task."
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
      "t": "A new technician shouldn't get the same say as a thirty-year pattern maker, so you direct, then coach, then support, and only then delegate."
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
      "t": "Experienced people, fault cards and written rules can stand in for you too, so the team needs you less."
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
    "act": "Theo mũi tên trái → phải, làm động tác ký tên. Ở \"if we don't\" chỉ ô đỏ.",
    "lines": [
     {
      "w": "J",
      "t": "At week four we test it on a real fault. Four yeses and you sign the map, and if we don't get them, we coach again."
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
    "act": "Nhìn thẳng máy, xua nhẹ tay ở \"a title doesn't make anyone ready\".",
    "lines": [
     {
      "w": "J",
      "t": "With that signed, we Empower, and careful here, because a title doesn't make anyone ready."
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
    "act": "Chỉ cặp thanh Technical rồi Human.",
    "lines": [
     {
      "w": "J",
      "t": "Your hub leads mostly need technical and people skills, while the big picture stays with you,"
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
    "act": "Vẽ đường từ Director xuống hai hub.",
    "lines": [
     {
      "w": "J",
      "t": "and since people listen to pattern makers, they coach first, then the hubs teach each other."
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
    "ar": "AR3",
    "act": "AR3: gỡ chìa khoá khỏi slide, mỗi mức quyền một đèn, ném chìa về.",
    "lines": [
     {
      "w": "J",
      "t": "From there it's one rule: if you've seen it before, you decide, if it's new, you ask the other hub, and if it's safety, ethics or an angry buyer, you escalate. So nobody's guessing.",
      "m": [
       [
        3,
        "gỡ chìa khỏi slide"
       ],
       [
        10,
        "giơ chìa ngang mặt"
       ],
       [
        15,
        "đưa tay kia ra"
       ],
       [
        29,
        "giơ cao quá đầu"
       ],
       [
        31,
        "ném chìa về"
       ]
      ]
     }
    ],
    "side": "R"
   },
   {
    "id": "7.5",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Chỉ ô Week 14 rồi ô output.",
    "lines": [
     {
      "w": "J",
      "t": "By week fourteen, that should cover eighty percent, or we coach for four more weeks."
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
    "act": "Hai tay giữ một vật vô hình, không buông.",
    "lines": [
     {
      "w": "J",
      "t": "Step three is Sustain, because hype fades and good people leave,"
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
      "t": "so you stay active, since leaders who go missing get worse results."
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
    "act": "Hạ giọng ở câu Boeing, chỉ ô đỏ.",
    "lines": [
     {
      "w": "J",
      "t": "You go first on ethics too, because Boeing told staff to speak up and they were still scared to."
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
    "ar": "AR4",
    "act": "AR4: kéo vòng vô cực ra, \"chặt đôi\" ở \"half\", trả về.",
    "lines": [
     {
      "w": "J",
      "t": "Then every fix becomes a card for both hubs, which is how Toyota's suppliers cut defects in half,",
      "m": [
       [
        1,
        "móc vòng ra"
       ],
       [
        5,
        "mở 2 tay sang 2 bên"
       ],
       [
        17,
        "chém dọc, đẩy trả"
       ]
      ]
     }
    ],
    "side": "R"
   },
   {
    "id": "8.5",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Ba nhịp tay: thumbs up, bàn tay nghiêng, bàn tay chặn.",
    "lines": [
     {
      "w": "J",
      "t": "and at week sixteen, you call it: go, adjust or stop."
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
    "ar": "AR5",
    "act": "AR5 bắt đầu: tay phải túm cả bảng 4 bước, bưng ra ngoài.",
    "lines": [
     {
      "w": "J",
      "t": "So whatever the case, it's the same four questions:",
      "m": [
       [
        5,
        "bưng cả bảng ra"
       ]
      ]
     }
    ],
    "side": "R"
   }
  ]
 },
 {
  "id": "ar5",
  "title": "AR5 · Bốn câu hỏi",
  "clicks": [
   {
    "id": "9.2",
    "place": "NGOÀI TRỜI",
    "ar": "AR5",
    "act": "AR5 (ngoài trời): đi tới tấm bảng Design, ngửa tay giới thiệu.",
    "lines": [
     {
      "w": "J",
      "t": "who should decide this today,",
      "m": [
       [
        0,
        "đứng cạnh bảng 1"
       ]
      ]
     }
    ],
    "side": "O"
   },
   {
    "id": "9.3",
    "place": "NGOÀI TRỜI",
    "ar": "AR5",
    "act": "AR5: sang tấm Empower.",
    "lines": [
     {
      "w": "J",
      "t": "how do we hand it over safely,",
      "m": [
       [
        0,
        "sang bảng 2"
       ]
      ]
     }
    ],
    "side": "O"
   },
   {
    "id": "9.4",
    "place": "NGOÀI TRỜI",
    "ar": "AR5",
    "act": "AR5: sang tấm Sustain.",
    "lines": [
     {
      "w": "J",
      "t": "how does it become a habit,",
      "m": [
       [
        0,
        "sang bảng 3"
       ]
      ]
     }
    ],
    "side": "O"
   },
   {
    "id": "9.5",
    "place": "NGOÀI TRỜI",
    "ar": "AR5",
    "act": "AR5: sang tấm Prove.",
    "lines": [
     {
      "w": "J",
      "t": "and how will we know it worked?",
      "m": [
       [
        0,
        "sang bảng 4"
       ]
      ]
     }
    ],
    "side": "O"
   },
   {
    "id": "9.6",
    "place": "NGOÀI TRỜI",
    "ar": "AR5",
    "act": "AR5: đếm 4 ngón. Ở \"Khanh Huyen, show them\" đưa tay mời, Khanh Huyen bước vào với tấm bản đồ.",
    "lines": [
     {
      "w": "J",
      "t": "And before any handover, we check: is it correct, can they explain it, will they ask, and can we undo it? Cool theory, right? But does it survive a real Tuesday? Khanh Huyen, show them.",
      "m": [
       [
        6,
        "về giữa, đếm 4 ngón"
       ],
       [
        31,
        "đưa tay mời, Khanh Huyen bước vào"
       ]
      ]
     }
    ],
    "side": "O"
   }
  ]
 },
 {
  "id": "ar6",
  "title": "AR6 · Tuesday ở Dongguan",
  "clicks": [
   {
    "id": "10.1",
    "place": "NGOÀI TRỜI",
    "ar": "AR6",
    "act": "AR6 (ngoài trời): mở bản đồ, chạm Dongguan, nhấc áo mẫu ra, chỉ chỗ lỗi.",
    "lines": [
     {
      "w": "H",
      "t": "So it's Tuesday in Dongguan, and a technician spots a fault in a 3D sample.",
      "m": [
       [
        4,
        "chạm điểm Dongguan trên bản đồ"
       ],
       [
        8,
        "nhấc áo ra"
       ],
       [
        10,
        "chỉ chỗ lỗi"
       ]
      ]
     }
    ],
    "side": "O"
   },
   {
    "id": "10.2",
    "place": "NGOÀI TRỜI",
    "ar": "AR6",
    "act": "AR6: điện thoại thật một tay, áo tay kia, làm cái cân; cuối câu ném sơ đồ vào ống kính.",
    "lines": [
     {
      "w": "H",
      "t": "Do they fix it or call you? Call every time and you're the bottleneck, never call and quality slips,",
      "m": [
       [
        0,
        "lấy điện thoại, làm cái cân"
       ],
       [
        17,
        "tay cầm áo chùng xuống"
       ],
       [
        19,
        "cất máy, rút sơ đồ, NÉM vào ống kính"
       ]
      ]
     }
    ],
    "side": "O"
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
    "ar": "AR6",
    "act": "AR6 về đích: sơ đồ đáp xuống slide; Khanh Huyen (ô 1) chỉ theo 3 bước từ trên xuống.",
    "lines": [
     {
      "w": "H",
      "t": "so the hub fixes what it knows and sends up what it doesn't."
     }
    ],
    "side": "L"
   },
   {
    "id": "10.4",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Ở \"every email\" chỉ câu quote, rồi chỉ \"1 of 8\" và \"30%+\".",
    "lines": [
     {
      "w": "H",
      "t": "And it should suit you, since you told us you won't read every email: Google's best managers don't micromanage, and HUGO BOSS reports over thirty percent fewer samples."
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
      "t": "So can Dhaka and Dongguan do this without you, with the same quality?"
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
      "t": "We think so, starting on the fourth of January."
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
      "t": "First we map the fault types and sign who decides,"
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
    "act": "Chỉ hàng E. Ở \"disappear\" làm động tác biến mất.",
    "lines": [
     {
      "w": "H",
      "t": "then pattern makers coach on real faults, hub leads take over, and you disappear for two weeks, on purpose."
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
      "t": "After that, every fix goes into one shared library,"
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
    "act": "Chỉ 4 gate từ trên xuống, dừng ở ô đỏ.",
    "lines": [
     {
      "w": "H",
      "t": "with four gates along the way, and safety, ethics or buyer fights still come to you."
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
    "ar": "AR7",
    "act": "AR7: nhón chip AI khỏi slide, chip lượn quanh đầu, chộp lại, búng về.",
    "lines": [
     {
      "w": "H",
      "t": "Case B brings a new teammate. It never sleeps, and sometimes it just makes stuff up.",
      "m": [
       [
        4,
        "nhón con chip ra"
       ],
       [
        6,
        "mắt dõi một vòng quanh đầu"
       ],
       [
        13,
        "chộp, mở tay, búng trả"
       ]
      ]
     }
    ],
    "side": "L"
   },
   {
    "id": "12.2",
    "place": "Ô 1 · tay TRÁI",
    "ar": "",
    "act": "Bịt một bên tai ở \"loud\".",
    "lines": [
     {
      "w": "H",
      "t": "That's AI, and you told us the noise is incredibly loud. We agree."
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
    "act": "Đếm 3 ngón.",
    "lines": [
     {
      "w": "H",
      "t": "Your teams want it for concept drafts, document checks and pattern edits,"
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
    "act": "Chỉ 3 thẻ theo thứ tự. Ở \"fake references\" làm dấu ngoặc kép.",
    "lines": [
     {
      "w": "H",
      "t": "and they're not alone, since eighty-eight percent of firms use it already. But on tasks beyond it, people were nineteen points less likely to be right, and Deloitte refunded part of a fee over fake references."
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
    "act": "Gõ nhẹ ngón tay vào thái dương.",
    "lines": [
     {
      "w": "H",
      "t": "So how do you use it without switching your brain off?"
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
    "act": "Làm động tác khóa cửa.",
    "lines": [
     {
      "w": "H",
      "t": "And it's the same DES for this one, just with tighter locks."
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
    "act": "Giơ một ngón, chỉ hàng D.",
    "lines": [
     {
      "w": "H",
      "t": "We write one page on what AI can touch, who can veto, and when it stops,"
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
      "t": "then your pattern maker judges every single flag,"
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
    "act": "Chỉ hàng S.",
    "lines": [
     {
      "w": "H",
      "t": "and every miss gets logged and shared across both hubs."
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
    "act": "Đưa bàn tay chặn dứt khoát ở \"We stop\".",
    "lines": [
     {
      "w": "H",
      "t": "If one unchecked output ever reaches a factory, we stop."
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
    "act": "Nhún vai hỏi, rồi chỉ bảng.",
    "lines": [
     {
      "w": "H",
      "t": "So who actually gets to decide? Task by task, it looks like this."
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
    "act": "Chỉ từng hàng theo 4 ý. Ở \"Always\" khoanh tay.",
    "lines": [
     {
      "w": "H",
      "t": "Your designer picks drafts, a person judges document checks, your maker can veto pattern edits, and release stays human. Always."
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
    "ar": "AR8",
    "act": "AR8: gỡ khiên khỏi slide, đỡ con chip ở \"that veto?\", gắn khiên lại.",
    "lines": [
     {
      "w": "H",
      "t": "Then every flag gets judged, logged and shared, so the rule keeps getting better each month. And that veto? Nobody gets around it.",
      "m": [
       [
        4,
        "gỡ khiên, đeo lên tay"
       ],
       [
        19,
        "đỡ chip, rồi đẩy khiên trả"
       ]
      ]
     }
    ],
    "side": "L"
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
    "act": "Thumbs up với Khanh Huyen, rồi nhìn máy, xoa ngón tay kiểu \"tiền đâu\".",
    "lines": [
     {
      "w": "A",
      "t": "Love it. But board, you're thinking, where are the numbers?"
     }
    ],
    "side": "R"
   },
   {
    "id": "15.2",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Vuốt ngang: case → copy → KPI.",
    "lines": [
     {
      "w": "A",
      "t": "We've got five, and each one borrows from a real company,"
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
    "ar": "AR9",
    "act": "AR9: nhấc biểu đồ cột ra, ép xuống / nâng lên / bóp về 0, thổi trả về.",
    "lines": [
     {
      "w": "A",
      "t": "so we're aiming for thirty percent fewer samples, eighty percent of routine faults fixed locally and zero unchecked AI outputs,",
      "m": [
       [
        0,
        "nhấc biểu đồ cột ra"
       ],
       [
        4,
        "ép xuống"
       ],
       [
        8,
        "nâng lên"
       ],
       [
        16,
        "chụm tay, thổi trả"
       ]
      ]
     }
    ],
    "side": "R"
   },
   {
    "id": "15.4",
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Hai tay làm hàng rào. Chỉ 2 ô đỏ.",
    "lines": [
     {
      "w": "A",
      "t": "plus two guardrails, because Wells Fargo showed where chasing numbers goes. Quality can't drop, and people must feel safe to speak up."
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
    "act": "Gõ vào ô \"New Year\" và \"Eid\".",
    "lines": [
     {
      "w": "A",
      "t": "All of it fits into sixteen weeks, planned around Chinese New Year and Eid,"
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
    "act": "Nhảy tay qua 4 hình thoi theo 4 chữ.",
    "lines": [
     {
      "w": "A",
      "t": "with checkpoints for readiness, impact, autonomy and the final decision."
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
    "act": "Chỉ hàng điểm 9 rồi vuốt xuống 4 hàng còn lại.",
    "lines": [
     {
      "w": "A",
      "t": "We've scored the risks too, and the biggest is losing your sponsor, then ethics, job fears, silence and handing over too soon,"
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
    "act": "Đặt tay lên ngực ở \"Honest\". Chỉ 2 ô trade-off.",
    "lines": [
     {
      "w": "A",
      "t": "so nothing moves without two signatures. Honestly, it costs about eighty staff hours up front, and week sixteen might say adjust, which is why it's a pilot."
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
      "t": "So Katharina, back to your question, because we promised you an answer."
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
      "t": "And the answer is yes, because someone still has to design who decides, empower people and keep the habit alive, in both cases."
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
    "place": "Ô 3 · tay PHẢI",
    "ar": "",
    "act": "Hai tay mở rộng như vẽ một khung lớn.",
    "lines": [
     {
      "w": "A",
      "t": "And you go from fixing every fault to designing the system, so only exceptions reach you."
     }
    ],
    "side": "R",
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
    "act": "Giơ 3 ngón, đếm từng yes. Chỉ ô giữa.",
    "lines": [
     {
      "w": "A",
      "t": "Board, we need three yeses before January fourth: the rights map, your pilot teams, and our five measures. At week sixteen, it's your call."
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
  "id": "ar10",
  "title": "AR10 · Câu kết",
  "clicks": [
   {
    "id": "17.5",
    "place": "NGOÀI TRỜI",
    "ar": "AR10",
    "act": "AR10 (ngoài trời, kết): kéo quân vua khỏi slide 17, chuyền chìa, cả ba lùi một bước, cúi chào.",
    "lines": [
     {
      "w": "J",
      "t": "Because the best leader isn't the one the team always needs, it's the one whose team keeps winning, even when they're not in the room.",
      "m": [
       [
        0,
        "cả 3 kéo quân vua ra, June cầm chìa"
       ],
       [
        11,
        "chìa sang Khanh Huyen"
       ],
       [
        18,
        "chìa sang Ngoc Anh, cả 3 lùi một bước"
       ]
      ]
     },
     {
      "w": "ALL",
      "t": "Thank you!",
      "m": [
       [
        0,
        "cùng cúi chào"
       ]
      ]
     }
    ],
    "side": "O",
    "all": 1
   }
  ]
 }
];
window.AR = {
 "AR1": {
  "title": "Bước ra khỏi phòng: 4 tín hiệu phải sống sót",
  "out": true,
  "idea": "Slide nói \"what has to survive when you're not in the room\", nên Ngoc Anh bước ra khỏi phòng thật, mang theo 4 thẻ. Đến \"don't disappear\" Ngoc Anh lại biến khỏi khung, rồi lao về chụp đỡ mạng lưới đang rơi đúng lúc hỏi \"dropping the ball?\".",
  "shoot": [
   "Địa điểm: lối đi hoặc sân rộng, nền xa, ít người qua lại. Máy 16:9 ngang trên tripod, ngang ngực, Ngoc Anh cách máy 2,5 m.",
   "Ngoc Anh đi 2 bước chậm về phía máy, ngửa hai tay như đang xoè 4 lá bài.",
   "Ở \"four things\": hất nhẹ cả hai tay lên. Ở \"Trust\", \"meaning\", \"know-how\", \"influence\": ngón tay chạm vào 4 điểm trong không khí, mỗi điểm một góc (trái cao, phải cao, trái thấp, phải thấp).",
   "Ở \"don't disappear\": bước lùi nhanh ra khỏi khung bên trái. Máy không di chuyển.",
   "Lao trở lại vào khung, hụt một nhịp rồi chụp đỡ bằng hai tay, ngước lên máy hỏi \"So how do you step back without dropping the ball?\".",
   "Đứng thẳng lên, hai tay giữ hai đầu (hai vòng xích). \"hand over, stay close\": ném thẳng vào ống kính."
  ],
  "beats": [
   "KÉO: tay Ngoc Anh vào slide 4, gom 4 thẻ",
   "CHƠI: chạm thẻ nào thẻ đó phóng to",
   "\"Biến mất\", rồi lao về chụp đỡ",
   "NÉM VỀ: hai vòng xích bay vào ống kính"
  ]
 },
 "AR2": {
  "title": "Mở biểu đồ DES to ra bằng hai tay",
  "out": false,
  "idea": "Biểu đồ là thứ quan trọng nhất slide 5 nên nó được lôi ra, phóng to tràn qua cột người, và ngón tay vẽ lại đúng đường màu xanh.",
  "shoot": [
   "Quay như take bình thường trên phông trắng, Ngoc Anh ở ô 1, thân xoay 20° về phía slide.",
   "Ở \"watch the blue\": tay trái vươn ra mép phải cột, chụm ngón \"nắm\" rồi kéo về trước ngực, hai tay dang rộng bằng vai.",
   "Ở \"by week fourteen\": ngón trỏ vẽ một đường cong đi LÊN từ thấp bên trái sang cao bên phải.",
   "Ở \"still yours\": tay đặt lên ngực, sau đó hai tay đẩy tấm vô hình trả về bên phải."
  ],
  "beats": [
   "KÉO: nắm mép biểu đồ bằng tay trái",
   "Biểu đồ lớn tràn sang cột người",
   "CHƠI: ngón tay vẽ theo đường xanh",
   "NÉM VỀ: đẩy trả vào slide"
  ]
 },
 "AR3": {
  "title": "Cầm chìa khoá quyền quyết định",
  "out": false,
  "idea": "Chìa khoá = quyền quyết định. June lấy nó ra, mỗi mức quyền bật một đèn: xanh, vàng, đỏ.",
  "shoot": [
   "June ở ô 3, tay phải vươn sang mép trái cột ở \"one rule\", \"gỡ\" một vật nhỏ rồi cầm trước ngực.",
   "\"you decide\": giơ ngang mặt. \"ask the other hub\": đưa tay còn lại ra như hỏi người bên cạnh. \"escalate\": giơ cao quá đầu.",
   "Ở \"So nobody's guessing\": June gật, búng cổ tay ném chìa về phía slide."
  ],
  "beats": [
   "KÉO: tay phải gỡ chìa khỏi slide",
   "CHƠI: đèn xanh \"Decide\"",
   "Đủ 3 đèn, chìa giơ cao",
   "NÉM VỀ: chìa bay lại chỗ cũ"
  ]
 },
 "AR4": {
  "title": "Vòng lặp học hỏi: kéo ra, chẻ đôi lỗi",
  "out": false,
  "idea": "Vòng vô cực = bắt lỗi, chia sẻ, thành thói quen. June lấy vòng ra, thẻ fix tách làm hai (một cho Dhaka, một cho Dongguan), rồi \"chặt đôi\" đúng chữ \"half\".",
  "shoot": [
   "June ở ô 3. \"every fix\": tay phải móc ngón vào \"vòng\" ở mép trái cột, kéo về, hai tay giữ như cầm vô lăng.",
   "\"card for both hubs\": mở hai tay sang hai bên (một cho Dhaka, một cho Dongguan).",
   "\"in half\": tay phải chém dọc một nhát, rồi đẩy vòng trả lại."
  ],
  "beats": [
   "KÉO: móc vòng ra khỏi slide",
   "CHƠI: một thẻ fix, hai hub cùng có",
   "Chặt đôi ở chữ \"half\"",
   "NÉM VỀ chỗ cũ"
  ]
 },
 "AR5": {
  "title": "Bốn câu hỏi thành bốn tấm bảng ngoài đời",
  "out": true,
  "idea": "June bê cả bảng 4 bước ra ngoài. Mỗi câu hỏi dựng thành một tấm bảng cao bằng người, June đi ngang qua từng tấm. Cuối cảnh June gọi Khanh Huyen vào và giao lượt mà không cắt máy.",
  "shoot": [
   "Cùng địa điểm sẽ quay AR6. Cần lối đi thẳng dài khoảng 8 m. Máy ngang, đứng yên, góc rộng.",
   "Dán 4 mẩu băng keo cách đều trên lối đi. June đi từ trái sang phải, mỗi câu dừng ở một mẩu, ngửa tay \"giới thiệu\" tấm bảng phía trên.",
   "Câu \"correct, explain, ask, undo\": June về giữa khung, đếm 4 ngón.",
   "June nói thẳng vào máy \"Cool theory, right?…\". Ở \"Khanh Huyen, show them\": June đưa tay mời, Khanh Huyen bước vào từ phải, hai tay cầm tấm bản đồ (chưa nói).",
   "June lùi ra khỏi khung, máy vẫn quay: Khanh Huyen ở lại, chuyển thẳng sang AR6."
  ],
  "beats": [
   "KÉO: June bưng cả bảng ra khỏi slide 9",
   "CHƠI: đi qua từng tấm bảng",
   "Đếm 4 cái \"yes\"",
   "Giao lượt: Khanh Huyen bước vào với tấm bản đồ"
  ]
 },
 "AR6": {
  "title": "Đưa mọi người tới Dongguan",
  "out": true,
  "idea": "Câu \"So it's Tuesday in Dongguan\" đưa người xem đi thật: mở bản đồ hai hub, chạm vào Dongguan, áo mẫu 3D bung ra từ cái ghim với một chấm lỗi đỏ. Cân giữa điện thoại thật và cái áo cho câu \"call or don't call\".",
  "shoot": [
   "Khanh Huyen đứng giữa khung, cách máy 2 m. Cầm sẵn điện thoại thật trong túi.",
   "\"Tuesday in Dongguan\": tay trái đỡ tấm bản đồ, tay phải chạm vào điểm Dongguan (bên phải bản đồ).",
   "\"3D sample\": tay phải \"nhấc\" cái áo ra khỏi bản đồ, giữ ngang mặt. \"fault\": chỉ vào một chỗ trên áo, nheo mắt.",
   "\"Do they fix it or call you?\": lấy điện thoại, hai tay làm cái cân. \"quality slips\": tay cầm áo chùng xuống.",
   "Trước câu \"so the hub…\": cất điện thoại, hai tay rút ra một tấm vô hình rồi ném thẳng vào ống kính."
  ],
  "beats": [
   "CHƠI: mở bản đồ, chạm \"Dongguan\"",
   "Áo mẫu 3D bung ra, có chấm lỗi",
   "Cuộc gọi dồn dập = \"bottleneck\"",
   "NÉM VỀ: sơ đồ đáp xuống slide 10.3"
  ]
 },
 "AR7": {
  "title": "Đồng đội mới không bao giờ ngủ",
  "out": false,
  "idea": "Con chip được lôi ra khỏi slide, bay quanh đầu như con ruồi, rồi nhiễu sóng đỏ đúng chỗ \"makes stuff up\".",
  "shoot": [
   "Khanh Huyen ở ô 1. \"new teammate\": tay trái nhón một vật nhỏ ở mép phải cột, kéo về.",
   "\"It never sleeps\": thả tay, mắt và đầu dõi theo vật bay một vòng quanh mình.",
   "\"makes stuff up\": chộp nhanh, mở tay ra, nhăn mặt, búng trả về slide."
  ],
  "beats": [
   "KÉO: nhón con chip ra khỏi slide",
   "CHƠI: chip lượn quanh đầu",
   "Chộp lại, chip nhiễu sóng đỏ",
   "NÉM VỀ: búng chip trả slide"
  ]
 },
 "AR8": {
  "title": "Quyền phủ quyết: giơ khiên",
  "out": false,
  "idea": "\"Veto\" được diễn thành một cái khiên thật: chip AI bắn ra từ slide, Khanh Huyen đỡ, chip nảy đi.",
  "shoot": [
   "Khanh Huyen ở ô 1. \"judged\": tay trái lấy khiên từ mép phải cột, đeo lên cẳng tay.",
   "Ở \"that veto?\": xoay vai trái ra trước, giật nhẹ tay như bị va, mắt nhìn máy: \"Nobody gets around it.\"",
   "Sau câu: đẩy khiên trả về bên phải."
  ],
  "beats": [
   "KÉO: gỡ khiên khỏi slide",
   "\"And that veto?\", chip lao tới",
   "CHƠI: đỡ, chip nảy đi",
   "NÉM VỀ: khiên gắn lại slide"
  ]
 },
 "AR9": {
  "title": "Nặn biểu đồ cột theo ba mục tiêu",
  "out": false,
  "idea": "Ba con số được diễn bằng tay: ép xuống (−30% mẫu), nâng lên (80% xử lý tại chỗ), bóp về không (0 output chưa kiểm).",
  "shoot": [
   "Ngoc Anh ở ô 3 (đã đổi bên). \"aiming for\": tay phải nhấc vật ở mép trái cột, đỡ bằng hai tay.",
   "\"thirty percent fewer\": tay trên ép xuống. \"eighty percent\": hai tay nâng lên cao. \"zero\": chụm hai tay lại thành nắm.",
   "Mở tay, thổi nhẹ về phía slide."
  ],
  "beats": [
   "KÉO: nhấc biểu đồ cột khỏi slide",
   "CHƠI: ép xuống = −30% mẫu",
   "Nâng lên = 80% tại chỗ",
   "Bóp về 0, rồi NÉM VỀ"
  ]
 },
 "AR10": {
  "title": "Kết: chìa khoá chuyền tay, quân vua đứng sau",
  "out": true,
  "idea": "Ba người đứng ngoài trời, quân vua khổng lồ phía sau. June nói trọn câu kết, chìa khoá chuyền tay June → Khanh Huyen → Ngoc Anh, hai người kia chỉ diễn. Ở \"not in the room\" cả ba lùi lại một bước, quân vua và chìa vẫn sáng.",
  "shoot": [
   "Nơi quay: chỗ thoáng nhìn thấy trời (sân thượng, bãi cỏ), giờ 16:00–17:30 cho nắng ấm. Máy lùi xa thấy từ đầu gối trở lên cả 3 người.",
   "Đứng hàng ngang cách nhau 1 m: Khanh Huyen trái, June giữa, Ngoc Anh phải.",
   "Mở đầu: cả ba cùng vươn tay lên rồi kéo xuống (kéo quân vua ra).",
   "June đưa chìa sang Khanh Huyen ở \"always needs\". Khanh Huyen chuyền qua trước mặt June cho Ngoc Anh ở \"keeps winning\". Ngoc Anh giơ cao ở \"even when\". Cả đoạn chỉ June nói.",
   "\"not in the room\": cả ba lùi một bước. \"Thank you!\": cúi nhẹ cùng lúc, giữ 3 giây, cười."
  ],
  "beats": [
   "KÉO: cả ba đưa tay, quân vua rời slide 17",
   "June cầm chìa",
   "Chìa sang Khanh Huyen",
   "Ngoc Anh giơ cao, cả ba lùi một bước"
  ]
 }
};
window.CHECK = [
 [
  "Trước ngày quay",
  [
   "Đọc thử toàn bộ lời bằng đồng hồ bấm giờ.",
   "In trang ảnh vòng đỏ của phần mình hoặc mở trên điện thoại cạnh máy quay.",
   "Sạc pin, tripod, băng keo, mic cài áo, phông trắng.",
   "Chọn và xem trước địa điểm ngoài trời đúng giờ định quay.",
   "Cả nhóm xem AR_previz.mp4 một lượt.",
   "Trang phục cùng tông, không mặc trắng trùng phông, không sọc nhỏ."
  ]
 ],
 [
  "Khi quay",
  [
   "Quay theo người: June → Ngoc Anh → Khanh Huyen, sau đó các cảnh AR cần 2–3 người.",
   "Câu chen ngang của người khác: quay riêng, 2 take.",
   "Buổi ngoài trời quay theo thứ tự AR5 → AR6 → AR1 → AR10 (AR10 để cuối cho đúng nắng chiều).",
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
