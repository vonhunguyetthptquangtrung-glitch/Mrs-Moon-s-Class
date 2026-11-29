/* GLOBAL ENGLISH HUB, lesson content.
   Unit 1 "Family Life" is original material for Grade 10 students (A2+ to B1).
   Check vocabulary and grammar against your Global Success Grade 10 edition. */
window.HUB_UNITS = [
  {
    id: 1,
    available: true,
    title: "Family Life",
    vi: "Cuộc sống gia đình",
    blurb: {
      en: "Talk about your family, daily routines and housework with confidence.",
      vi: "Tự tin nói về gia đình, sinh hoạt hằng ngày và việc nhà."
    },
    skills: {
      listening: {
        title: "Listening: Tell me about your family",
        goal: {
          en: "Listen to a short conversation between two students, then answer the questions.",
          vi: "Nghe đoạn hội thoại ngắn giữa hai học sinh, sau đó trả lời câu hỏi."
        },
        lines: [
          ["Linh", "Hi Nam. Can you tell me about your family?"],
          ["Nam", "Sure. I live with my parents, my younger sister and my grandmother. We have a small house in Hanoi."],
          ["Linh", "That sounds lovely. Who does most of the housework?"],
          ["Nam", "My mom usually cooks dinner, but everyone helps. My dad is washing the car right now. My sister and I do the dishes after dinner, and on weekends I take out the rubbish."],
          ["Linh", "Do you have big family meals?"],
          ["Nam", "Yes! Every Sunday we have lunch together. My grandmother tells us funny stories about her childhood. We really enjoy it."]
        ],
        items: [
          { id: "l1", type: "mcq", prompt: "Who does Nam live with?",
            options: ["his parents, his younger sister and his grandmother", "his parents and his cousins", "his grandparents only", "his brother and his uncle"],
            answer: "his parents, his younger sister and his grandmother",
            exp: { en: "Nam says he lives with his parents, his younger sister and his grandmother.", vi: "Nam nói cậu ấy sống cùng bố mẹ, em gái và bà." } },
          { id: "l2", type: "mcq", prompt: "Who usually cooks dinner in Nam's family?",
            options: ["his dad", "his mom", "his grandmother", "Nam"],
            answer: "his mom",
            exp: { en: "\"My mom usually cooks dinner.\" The word \"usually\" shows a habit.", vi: "\"My mom usually cooks dinner.\" Từ \"usually\" cho thấy đây là thói quen." } },
          { id: "l3", type: "mcq", prompt: "When does the family have lunch together?",
            options: ["every day", "every Sunday", "on Saturdays", "on holidays"],
            answer: "every Sunday",
            exp: { en: "Nam says: \"Every Sunday we have lunch together.\"", vi: "Nam nói: \"Every Sunday we have lunch together.\" (Mỗi Chủ nhật cả nhà ăn trưa cùng nhau.)" } },
          { id: "l4", type: "tf", prompt: "Nam's dad is washing the car right now.",
            options: ["True", "False"], answer: "True",
            exp: { en: "\"My dad is washing the car right now.\" Right now means the action is happening at this moment.", vi: "\"Right now\" nghĩa là hành động đang diễn ra ngay lúc này." } },
          { id: "l5", type: "tf", prompt: "Nam's grandmother lives in another city.",
            options: ["True", "False"], answer: "False",
            exp: { en: "Nam says he lives with his grandmother, so she lives in the same house.", vi: "Nam nói cậu ấy sống cùng bà, nên bà sống chung nhà." } },
          { id: "l6", type: "tf", prompt: "Nam takes out the rubbish every weekday.",
            options: ["True", "False"], answer: "False",
            exp: { en: "He says \"on weekends\", not every weekday.", vi: "Cậu ấy nói \"on weekends\" (vào cuối tuần), không phải mỗi ngày trong tuần." } },
          { id: "l7", type: "gap", prompt: "Type the missing word: \"My mom usually ______ dinner, but everyone helps.\"",
            answer: ["cooks"],
            exp: { en: "Habits use the present simple. With he/she/it, add -s: she cooks, he cooks.", vi: "Thói quen dùng hiện tại đơn. Với he/she/it, thêm -s: she cooks." } },
          { id: "l8", type: "gap", prompt: "Type the missing word: \"My grandmother tells us funny ______ about her childhood.\"",
            answer: ["stories"],
            exp: { en: "\"Stories\" is the plural of \"story\".", vi: "\"Stories\" là số nhiều của \"story\" (câu chuyện)." } },
          { id: "l9", type: "gap", prompt: "Type the missing verb: \"We really ______ it.\" (enjoy)",
            answer: ["enjoy"],
            exp: { en: "After \"we\" (a plural subject), the verb stays in its base form: we enjoy.", vi: "Sau \"we\" (chủ ngữ số nhiều), động từ giữ dạng nguyên mẫu: we enjoy." } }
        ]
      },

      speaking: {
        title: "Speaking: Share about your family",
        goal: {
          en: "Practise three short talks, then work on your pronunciation of key sentences.",
          vi: "Luyện ba bài nói ngắn, sau đó luyện phát âm các câu quan trọng."
        },
        prompts: [
          { id: "s1", q: "Tell us about your family. Who lives with you?",
            must: ["how many people live with you", "who they are", "one thing you do together"],
            model: "I live with my parents and my younger brother in a small apartment in Hanoi. We are a close family. My mom is a teacher, and my dad is an engineer. On Sundays, we usually go to the market together." },
          { id: "s2", q: "Who does the housework in your family? Talk about two chores.",
            must: ["two chores", "who does each chore", "how often you do them"],
            model: "In my family, we all share the housework. My dad always cooks breakfast because he gets up early. I usually do the dishes after dinner, and on weekends I sweep the floor. My little brother waters the plants every morning." },
          { id: "s3", q: "Describe a family member you admire.",
            must: ["who the person is", "one personal quality", "a reason with \"because\""],
            model: "I admire my grandfather the most. He is very patient and generous, and he always listens to my problems. I admire him because he never gives up, even when life is difficult. He taught me to be kind to everyone." }
        ],
        pron: [
          { id: "p1", text: "My grandmother lives with us.",
            tip: { en: "Stress the first part of GRAND-mo-ther. End \"lives\" with a /z/ sound.", vi: "Nhấn âm đầu của GRAND-mo-ther. Kết thúc \"lives\" bằng âm /z/." } },
          { id: "p2", text: "We usually have dinner together.",
            tip: { en: "Stress the first part of USU-ally (/ˈjuː.ʒu.ə.li/). Link \"have\" and \"dinner\" smoothly.", vi: "Nhấn âm đầu của USU-ally (/ˈjuː.ʒu.ə.li/). Nối \"have\" và \"dinner\" thật mượt." } },
          { id: "p3", text: "I take out the rubbish on Sundays.",
            tip: { en: "\"Rubbish\" is /ˈrʌb.ɪʃ/, with a short middle sound. \"Sundays\" ends with /z/.", vi: "\"Rubbish\" đọc là /ˈrʌb.ɪʃ/ với âm giữa ngắn. \"Sundays\" kết thúc bằng /z/." } }
        ]
      },

      reading: {
        title: "Reading: A busy weekday for the Phams",
        goal: {
          en: "Read the text, then check your understanding and learn the key words.",
          vi: "Đọc bài, kiểm tra mức độ hiểu và học các từ quan trọng."
        },
        passage: [
          "The Pham family wakes up early every weekday. Mrs. Pham gets up at 5:30 to prepare breakfast, while Mr. Pham is usually the first to leave the house because he works in an office across town.",
          "Their son, Quan, is a Grade 10 student. He helps his little sister, Mai, get ready for school. In the evening, the whole family sits down for dinner together. They talk about their day, and Grandma often tells funny stories about the old days.",
          "On Saturdays, everyone does chores. Quan sweeps the floor, Mai waters the plants, and Mr. Pham cooks lunch. Everyone agrees that teamwork makes home a happy place."
        ],
        items: [
          { id: "r1", type: "tf", prompt: "Mr. Pham usually leaves the house before the others.", options: ["True", "False"], answer: "True",
            exp: { en: "The text says Mr. Pham is usually the first to leave the house.", vi: "Bài đọc nói ông Pham thường là người đầu tiên rời nhà." } },
          { id: "r2", type: "tf", prompt: "Quan helps his grandmother get ready for school.", options: ["True", "False"], answer: "False",
            exp: { en: "Quan helps his little sister, Mai, get ready for school.", vi: "Quan giúp em gái Mai chuẩn bị đi học, không phải bà." } },
          { id: "r3", type: "tf", prompt: "The family eats dinner together every evening.", options: ["True", "False"], answer: "True",
            exp: { en: "\"In the evening, the whole family sits down for dinner together.\"", vi: "Cả nhà cùng ngồi ăn tối vào buổi tối." } },
          { id: "r4", type: "tf", prompt: "Mrs. Pham goes to work at 5:30 in the morning.", options: ["True", "False"], answer: "False",
            exp: { en: "She gets up at 5:30 to prepare breakfast. The text does not say she goes to work.", vi: "Bà dậy lúc 5:30 để chuẩn bị bữa sáng. Bài không nói bà đi làm lúc đó." } },
          { id: "r5", type: "mcq", prompt: "What does Grandma often do at dinner?",
            options: ["helps with the chores", "tells funny stories about the old days", "waters the plants", "leaves for work"],
            answer: "tells funny stories about the old days",
            exp: { en: "The text says: \"Grandma often tells funny stories about the old days.\"", vi: "Bài đọc nói bà thường kể những câu chuyện vui về ngày xưa." } },
          { id: "r6", type: "mcq", prompt: "What does Mr. Pham do on Saturdays?",
            options: ["sweeps the floor", "waters the plants", "cooks lunch", "helps Mai get ready"],
            answer: "cooks lunch",
            exp: { en: "On Saturdays, \"Mr. Pham cooks lunch.\"", vi: "Vào thứ Bảy, ông Pham nấu bữa trưa." } },
          { id: "r7", type: "gap", prompt: "Type the missing word: \"Mr. Pham works in an ______ across town.\"",
            answer: ["office"],
            exp: { en: "An office is a place where people work at desks.", vi: "Office (văn phòng) là nơi mọi người làm việc tại bàn." } },
          { id: "r8", type: "gap", prompt: "Type the missing verb: \"Quan ______ the floor on Saturdays.\"",
            answer: ["sweeps"],
            exp: { en: "Quan is one person (he), so add -s: sweeps.", vi: "Quan là một người (he), nên thêm -s: sweeps." } },
          { id: "r9", type: "gap", prompt: "Type the missing noun: \"Everyone agrees that ______ makes home a happy place.\"",
            answer: ["teamwork"],
            exp: { en: "Teamwork means people working together. It is one word.", vi: "Teamwork (làm việc nhóm) là một từ." } }
        ]
      },

      writing: {
        title: "Writing: My family paragraph",
        task: {
          en: "Write a paragraph of 70 to 130 words about your family. Use the frame below, then check your draft.",
          vi: "Viết một đoạn văn 70 đến 130 từ về gia đình của bạn. Dùng khung gợi ý bên dưới rồi kiểm tra bài viết."
        },
        frame: [
          { en: "Topic sentence: I live with ... (who lives with you)", vi: "Câu chủ đề: I live with ... (ai sống cùng bạn)" },
          { en: "Describe one family member: My ... is ... because ...", vi: "Mô tả một người thân: My ... is ... because ..." },
          { en: "A routine or chore: Every ..., we usually ... / On weekends, I ...", vi: "Thói quen hoặc việc nhà: Every ..., we usually ... / On weekends, I ..." },
          { en: "A family value: I think it is important to ...", vi: "Giá trị gia đình: I think it is important to ..." },
          { en: "Conclusion: I love my family because ...", vi: "Kết luận: I love my family because ..." }
        ],
        model: "I live with my parents and my younger sister in a small house in Hanoi. My mom is a nurse, and she is very caring and patient. My dad is a driver, and he is funny and generous. Every evening, we usually have dinner together and talk about our day. On weekends, my sister and I help with the housework, because we want to support our parents. I think a close family is the most important thing in life. I love my family very much."
      },

      grammar: {
        title: "Grammar: Present simple or present continuous?",
        notes: [
          { en: "Present simple: habits, routines and facts. My mom cooks dinner every evening. Add -s or -es after he, she or it. Negative: do not or does not (don't, doesn't). Signal words: always, usually, every, on weekends.",
            vi: "Hiện tại đơn: thói quen, lịch sinh hoạt và sự thật. Thêm -s hoặc -es sau he, she hoặc it. Phủ định: do not hoặc does not. Từ tín hiệu: always, usually, every, on weekends." },
          { en: "Present continuous: actions happening now or around now. Dad is washing the car. Form: am, is or are + verb-ing. Signal words: now, right now, at the moment, look, listen.",
            vi: "Hiện tại tiếp diễn: hành động đang diễn ra ngay lúc nói. Cấu trúc: am, is hoặc are + động từ thêm -ing. Từ tín hiệu: now, right now, at the moment, look, listen." }
        ],
        items: [
          { id: "g1", type: "mcq", prompt: "My mother ______ dinner every evening.", options: ["cooks", "is cooking", "cook", "is cook"], answer: "cooks",
            exp: { en: "\"Every evening\" is a routine, so use the present simple. With she, add -s: cooks.", vi: "\"Every evening\" là thói quen, nên dùng hiện tại đơn. Với she, thêm -s: cooks." } },
          { id: "g2", type: "mcq", prompt: "Look! Dad ______ the car in the yard.", options: ["washes", "is washing", "washing", "wash"], answer: "is washing",
            exp: { en: "\"Look!\" shows the action is happening now, so use the present continuous: is washing.", vi: "\"Look!\" cho thấy hành động đang xảy ra, nên dùng hiện tại tiếp diễn: is washing." } },
          { id: "g3", type: "mcq", prompt: "We usually ______ lunch together on Sundays.", options: ["have", "are having", "has", "having"], answer: "have",
            exp: { en: "\"Usually\" and \"on Sundays\" show a habit. With \"we\", use the base form: have.", vi: "\"Usually\" và \"on Sundays\" chỉ thói quen. Với \"we\", dùng dạng nguyên mẫu: have." } },
          { id: "g4", type: "mcq", prompt: "Listen! Someone ______ the piano upstairs.", options: ["plays", "is playing", "play", "are playing"], answer: "is playing",
            exp: { en: "\"Listen!\" tells us the action is happening now: is playing.", vi: "\"Listen!\" cho biết hành động đang diễn ra: is playing." } },
          { id: "g5", type: "gap", prompt: "Type the negative form of \"go\": My sister ______ to the market on Sundays.", answer: ["doesn't go", "does not go"], rule: "norm",
            exp: { en: "After \"my sister\" (she), use does not + the base verb: does not go, or doesn't go.", vi: "Với \"my sister\" (she), dùng does not + động từ nguyên mẫu: does not go hoặc doesn't go." } },
          { id: "g6", type: "gap", prompt: "Type the present continuous of \"read\": Grandpa ______ the newspaper right now.", answer: ["is reading"],
            exp: { en: "\"Right now\" means the present continuous: is + reading.", vi: "\"Right now\" dùng hiện tại tiếp diễn: is + reading." } },
          { id: "g7", type: "transform", prompt: "Make the sentence negative: \"My brother does the dishes every night.\"",
            answer: ["My brother doesn't do the dishes every night.", "My brother does not do the dishes every night."],
            exp: { en: "For he/she/it in the present simple: does not (doesn't) + base verb. Do not use -s after doesn't.", vi: "Với he/she/it ở hiện tại đơn: does not (doesn't) + động từ nguyên mẫu. Không thêm -s sau doesn't." } },
          { id: "g8", type: "transform", prompt: "Rewrite to show the action is happening now: \"Mai cooks lunch.\"",
            answer: ["Mai is cooking lunch.", "Mai is cooking lunch now.", "Mai is cooking lunch right now."],
            exp: { en: "For an action happening now, use is + verb-ing: is cooking.", vi: "Hành động đang xảy ra dùng is + động từ -ing: is cooking." } }
        ]
      }
    }
  },
  { id: 2, available: false, title: "Unit 2", vi: "Bài 2" },
  { id: 3, available: false, title: "Unit 3", vi: "Bài 3" },
  { id: 4, available: false, title: "Unit 4", vi: "Bài 4" },
  { id: 5, available: false, title: "Unit 5", vi: "Bài 5" },
  { id: 6, available: false, title: "Unit 6", vi: "Bài 6" },
  { id: 7, available: false, title: "Unit 7", vi: "Bài 7" },
  { id: 8, available: false, title: "Unit 8", vi: "Bài 8" },
  { id: 9, available: false, title: "Unit 9", vi: "Bài 9" },
  { id: 10, available: false, title: "Unit 10", vi: "Bài 10" }
];
