import type { GrammarLesson } from "./types";

export const EN_GRAMMAR_LESSONS: GrammarLesson[] = [
  // ==================== ENGLISH A1 (6 CHUYÊN ĐỀ) ====================
  {
    id: "en-a1-tobe-pronouns",
    languageCode: "en",
    levelTag: "A1",
    category: "Từ loại & Cơ bản",
    title: "Động từ To Be, Đại từ nhân xưng & Tính từ sở hữu",
    formula: "I am · You/We/They are · He/She/It is  |  my, your, his, her, its, our, their + N",
    summaryVi:
      "Nền tảng tạo câu đầu tiên trong tiếng Anh để giới thiệu tên, nghề nghiệp, quốc tịch, cảm xúc và quyền sở hữu.",
    subPoints: [
      { rule: "Khẳng định: S + am / is / are + N/Adj", noteVi: "I am a student. She is happy." },
      { rule: "Phủ định & Nghi vấn: thêm 'not' hoặc đảo am/is/are lên đầu", noteVi: "He isn't busy. Are they ready?" },
      { rule: "Đại từ sở hữu vs Tính từ sở hữu", noteVi: "my book (có danh từ) vs mine (đứng một mình)." },
    ],
    commonMistake: {
      wrong: "She a doctor and her is from Vietnam.",
      right: "She is a doctor and she is from Vietnam.",
      noteVi: "Câu tiếng Anh không có động từ thường bắt buộc phải có 'to be'; chủ ngữ dùng 'she', không dùng 'her'.",
    },
    examples: [
      { sentence: "I am a university student and my brother is an engineer.", phonetic: "/aɪ æm ə ˌjuːnɪˈvɜːrsəti ˈstjuːdənt/", meaningVi: "Tôi là sinh viên đại học còn anh trai tôi là kỹ sư." },
      { sentence: "Are these your keys on the kitchen table?", phonetic: "/ɑːr ðiːz jɔːr kiːz ɒn ðə ˈkɪtʃən ˈteɪbəl/", meaningVi: "Đây có phải chìa khóa của bạn trên bàn bếp không?" },
    ],
    quiz: [
      {
        question: "___ parents are very kind. ___ live in Da Nang.",
        options: ["They / Their", "Their / They", "Them / They", "Theirs / Their"],
        correctIndex: 1,
        explanationVi: "Trước danh từ 'parents' dùng tính từ sở hữu 'Their'; làm chủ ngữ câu sau dùng 'They'.",
      },
      {
        question: "Where ___ your best friend from?",
        options: ["am", "are", "is", "be"],
        correctIndex: 2,
        explanationVi: "'Your best friend' là ngôi thứ 3 số ít nên chia với 'is'.",
      },
    ],
  },
  {
    id: "en-a1-present",
    languageCode: "en",
    levelTag: "A1",
    category: "Thì & Động từ",
    title: "Thì Hiện tại đơn & Hiện tại tiếp diễn",
    formula: "S + V(s/es)  vs  S + am/is/are + V-ing",
    summaryVi:
      "Hiện tại đơn diễn tả thói quen, lịch trình cố định và sự thật hiển nhiên. Hiện tại tiếp diễn diễn tả hành động đang xảy ra ngay lúc nói hoặc kế hoạch tạm thời.",
    subPoints: [
      { rule: "Dấu hiệu Hiện tại đơn", noteVi: "always, usually, often, sometimes, every day, on Mondays." },
      { rule: "Dấu hiệu Hiện tại tiếp diễn", noteVi: "now, right now, at the moment, Look!, Listen!" },
      { rule: "Động từ trạng thái (Stative verbs)", noteVi: "know, like, love, want, believe, understand không chia -ing." },
    ],
    commonMistake: {
      wrong: "She go to work every day and I am knowing him.",
      right: "She goes to work every day and I know him.",
      noteVi: "Chủ ngữ ngôi thứ 3 số ít thêm -s/-es; động từ trạng thái (know) không dùng tiếp diễn.",
    },
    examples: [
      { sentence: "He studies English for thirty minutes every morning.", phonetic: "/hiː ˈstʌdiz ˈɪŋɡlɪʃ fɔːr ˈθɜːrti ˈmɪnɪts ˈevri ˈmɔːrnɪŋ/", meaningVi: "Anh ấy học tiếng Anh 30 phút mỗi sáng." },
      { sentence: "Listen! Someone is knocking at the front door.", phonetic: "/ˈlɪsən ˈsʌmwʌn ɪz ˈnɒkɪŋ æt ðə frʌnt dɔːr/", meaningVi: "Nghe kìa! Có ai đó đang gõ cửa trước." },
    ],
    quiz: [
      {
        question: "My sister usually ___ coffee, but today she ___ green tea.",
        options: ["drinks / is drinking", "is drinking / drinks", "drink / drinking", "drank / drinks"],
        correctIndex: 0,
        explanationVi: "'Usually' đi với hiện tại đơn (drinks); 'today' chỉ hành động tạm thời dùng hiện tại tiếp diễn (is drinking).",
      },
      {
        question: "Which sentence is grammatically correct?",
        options: ["I am understanding this lesson now.", "I understand this lesson now.", "I understands this lesson now.", "I understanding this lesson now."],
        correctIndex: 1,
        explanationVi: "'Understand' là động từ trạng thái, không chia tiếp diễn.",
      },
    ],
  },
  {
    id: "en-a1-articles-nouns",
    languageCode: "en",
    levelTag: "A1",
    category: "Từ loại & Cơ bản",
    title: "Mạo từ (a / an / the) & Danh từ đếm được / không đếm được",
    formula: "a + phụ âm âm thanh · an + nguyên âm âm thanh · the + xác định",
    summaryVi:
      "Phân biệt cách dùng a/an cho danh từ đếm được số ít lần đầu nhắc tới, 'the' khi cả người nói lẫn người nghe đều xác định được, và không dùng mạo từ với danh từ chung chung.",
    subPoints: [
      { rule: "a vs an dựa vào ÂM ĐỌC, không phải chữ viết", noteVi: "an hour (/aʊər/), a university (/juː-/)." },
      { rule: "Danh từ không đếm được", noteVi: "information, advice, furniture, water, luggage — KHÔNG thêm -s và không dùng a/an." },
    ],
    commonMistake: {
      wrong: "She gave me a useful advices and went to an university.",
      right: "She gave me useful advice and went to a university.",
      noteVi: "'Advice' không đếm được (không dùng a/s); 'university' đọc bắt đầu bằng phụ âm /j/ nên dùng 'a'.",
    },
    examples: [
      { sentence: "I waited for an hour at the train station.", meaningVi: "Tôi đã đợi một tiếng đồng hồ ở ga tàu." },
      { sentence: "The sun rises in the east.", meaningVi: "Mặt trời mọc ở hướng đông." },
    ],
    quiz: [
      {
        question: "He is ___ honest man who works at ___ European company.",
        options: ["a / an", "an / a", "an / an", "the / an"],
        correctIndex: 1,
        explanationVi: "'honest' có chữ h câm (đọc /ɒ/) → dùng 'an'; 'European' đọc bắt đầu bằng /j/ → dùng 'a'.",
      },
    ],
  },
  {
    id: "en-a1-prepositions",
    languageCode: "en",
    levelTag: "A1",
    category: "Giới từ & Trạng từ",
    title: "Giới từ chỉ thời gian & nơi chốn (in / on / at)",
    formula: "AT (giờ, điểm cụ thể) · ON (ngày, bề mặt) · IN (tháng/năm/mùa, không gian kín)",
    summaryVi:
      "Quy tắc tam giác ngược từ hẹp đến rộng giúp không bao giờ nhầm lẫn giữa at, on và in.",
    subPoints: [
      { rule: "AT (hẹp nhất)", noteVi: "at 7:30, at noon, at night, at the weekend, at home, at the bus stop." },
      { rule: "ON (trung bình)", noteVi: "on Monday, on June 5th, on my birthday, on the table, on the second floor." },
      { rule: "IN (rộng nhất)", noteVi: "in 2026, in July, in the morning, in summer, in Hanoi, in the box." },
    ],
    commonMistake: {
      wrong: "The meeting starts in Monday at the morning.",
      right: "The meeting starts on Monday in the morning.",
      noteVi: "Thứ/ngày luôn dùng 'on'; buổi trong ngày (morning/afternoon/evening) dùng 'in'.",
    },
    examples: [
      { sentence: "We always meet at 8 AM on Friday in room 204.", meaningVi: "Chúng tôi luôn gặp lúc 8 giờ sáng thứ Sáu tại phòng 204." },
      { sentence: "My birthday is in October, on the twelfth.", meaningVi: "Sinh nhật tôi vào tháng Mười, ngày mười hai." },
    ],
    quiz: [
      {
        question: "The flight lands ___ 6:45 PM ___ Tuesday ___ December.",
        options: ["at / on / in", "on / at / in", "in / on / at", "at / in / on"],
        correctIndex: 0,
        explanationVi: "Giờ dùng 'at', thứ dùng 'on', tháng dùng 'in'.",
      },
    ],
  },
  {
    id: "en-a1-modals-basic",
    languageCode: "en",
    levelTag: "A1",
    category: "Thì & Động từ",
    title: "Động từ khuyết thiếu cơ bản (can / must / have to) & There is/are",
    formula: "S + can/must + V(nguyên thể)  |  There is + N(ít) / There are + N(nhiều)",
    summaryVi:
      "Diễn tả khả năng (can), nghĩa vụ bắt buộc (must / have to) và sự tồn tại của người/vật tại một nơi (There is / There are).",
    subPoints: [
      { rule: "Sau Modal Verb luôn là V nguyên thể không 'to'", noteVi: "She can swim (KHÔNG: can to swim / can swims)." },
      { rule: "mustn't (cấm) khác don't have to (không cần)", noteVi: "You mustn't smoke here vs You don't have to hurry." },
    ],
    commonMistake: {
      wrong: "He can speaks four languages and there have many books.",
      right: "He can speak four languages and there are many books.",
      noteVi: "Động từ sau 'can' không chia -s; để nói 'có' dùng 'There is/are', không dùng 'There have'.",
    },
    examples: [
      { sentence: "There are two quiet cafés near our library.", meaningVi: "Có hai quán cà phê yên tĩnh gần thư viện của chúng tôi." },
      { sentence: "You don't have to bring a laptop today.", meaningVi: "Hôm nay bạn không cần phải mang theo máy tính xách tay." },
    ],
    quiz: [
      {
        question: "You ___ park here; there is a 'No Parking' sign.",
        options: ["don't have to", "mustn't", "can", "aren't"],
        correctIndex: 1,
        explanationVi: "Cấm đoán tuyệt đối dùng 'mustn't'; 'don't have to' chỉ nghĩa là không bắt buộc.",
      },
    ],
  },
  {
    id: "en-a1-past-simple",
    languageCode: "en",
    levelTag: "A1",
    category: "Thì & Động từ",
    title: "Thì Quá khứ đơn (Past Simple: V-ed / V2 & Did)",
    formula: "S + V2/ed  |  Phủ định: S + didn't + V(nguyên thể)  |  Nghi vấn: Did + S + V?",
    summaryVi:
      "Diễn tả sự việc đã xảy ra và kết thúc hoàn toàn tại một mốc thời gian xác định trong quá khứ (yesterday, last week, ago, in 2020).",
    subPoints: [
      { rule: "Động từ quy tắc thêm -ed", noteVi: "work → worked, study → studied, stop → stopped." },
      { rule: "Động từ bất quy tắc (V2)", noteVi: "go → went, buy → bought, see → saw, write → wrote, speak → spoke." },
      { rule: "To be ở quá khứ: was / were", noteVi: "I/He/She/It was · You/We/They were (KHÔNG dùng did với was/were)." },
    ],
    commonMistake: {
      wrong: "Did you went to the cinema yesterday?",
      right: "Did you go to the cinema yesterday?",
      noteVi: "Đã mượn trợ động từ 'did' thì động từ chính PHẢI trở về nguyên thể (go).",
    },
    examples: [
      { sentence: "We visited Hue last summer and tried local food.", meaningVi: "Chúng tôi đã thăm Huế mùa hè năm ngoái và thử đặc sản địa phương." },
      { sentence: "She didn't finish the report until midnight.", meaningVi: "Cô ấy đã không hoàn thành báo cáo mãi tới nửa đêm." },
    ],
    quiz: [
      {
        question: "Where ___ you ___ your new headphones last weekend?",
        options: ["did / bought", "did / buy", "were / buy", "do / bought"],
        correctIndex: 1,
        explanationVi: "Câu hỏi quá khứ đơn với động từ thường dùng 'Did + S + V(nguyên thể)'.",
      },
    ],
  },

  // ==================== ENGLISH A2 (6 CHUYÊN ĐỀ) ====================
  {
    id: "en-a2-past-continuous",
    languageCode: "en",
    levelTag: "A2",
    category: "Thì & Động từ",
    title: "Quá khứ tiếp diễn vs Quá khứ đơn (When & While)",
    formula: "S + was/were + V-ing (hành động đang diễn ra) + when + S + V2/ed (hành động xen vào)",
    summaryVi:
      "Kể lại bối cảnh đang diễn ra trong quá khứ thì có một sự kiện khác bất ngờ cắt ngang, hoặc hai hành động xảy ra song song.",
    subPoints: [
      { rule: "Hành động dài đang diễn ra → was/were + V-ing", noteVi: "I was cooking dinner..." },
      { rule: "Hành động ngắn cắt ngang → Quá khứ đơn", noteVi: "...when the phone rang." },
      { rule: "Hai hành động song song → While + V-ing, V-ing", noteVi: "While he was reading, she was writing notes." },
    ],
    commonMistake: {
      wrong: "When I walked home, it was starting to rain.",
      right: "While I was walking home, it started to rain.",
      noteVi: "Đi bộ là hành động nền kéo dài (was walking); trời đổ mưa là hành động cắt ngang (started).",
    },
    examples: [
      { sentence: "I was listening to a podcast when the bus arrived.", meaningVi: "Tôi đang nghe podcast thì xe buýt tới." },
      { sentence: "What were you doing at 9 PM last night?", meaningVi: "Tối qua lúc 9 giờ bạn đang làm gì?" },
    ],
    quiz: [
      {
        question: "While they ___ football in the park, it suddenly ___ to snow.",
        options: ["played / began", "were playing / began", "were playing / was beginning", "play / begins"],
        correctIndex: 1,
        explanationVi: "Hành động đang diễn ra dùng quá khứ tiếp diễn (were playing), hành động xen vào dùng quá khứ đơn (began).",
      },
    ],
  },
  {
    id: "en-a2-future-forms",
    languageCode: "en",
    levelTag: "A2",
    category: "Thì & Động từ",
    title: "Các thì Tương lai (will · be going to · Hiện tại tiếp diễn)",
    formula: "will + V (quyết định tức thì / hứa) · be going to + V (dự định / có bằng chứng)",
    summaryVi:
      "Phân biệt 3 cách nói về tương lai tự nhiên như người bản xứ tùy vào mức độ chắc chắn và thời điểm lên kế hoạch.",
    subPoints: [
      { rule: "Will + V", noteVi: "Quyết định ngay lúc nói, lời hứa, dự đoán chủ quan (I'll help you)." },
      { rule: "Be going to + V", noteVi: "Kế hoạch có sẵn từ trước hoặc dự đoán có dấu hiệu rõ (Look at those dark clouds — it's going to rain!)." },
      { rule: "Am/Is/Are + V-ing", noteVi: "Lịch hẹn đã chốt ngày giờ/địa điểm (I'm meeting Anna at 5 PM)." },
    ],
    commonMistake: {
      wrong: "Look at the black clouds! It will rain in a few minutes.",
      right: "Look at the black clouds! It is going to rain in a few minutes.",
      noteVi: "Dự đoán dựa trên bằng chứng mắt thấy ngay trước mắt phải dùng 'be going to'.",
    },
    examples: [
      { sentence: "Don't worry, I'll send you the slides tonight.", meaningVi: "Đừng lo, tối nay tôi sẽ gửi bạn bài trình chiếu." },
      { sentence: "We are flying to Tokyo next Thursday morning.", meaningVi: "Chúng tôi sẽ bay tới Tokyo vào sáng thứ Năm tới (đã đặt vé)." },
    ],
    quiz: [
      {
        question: "'The bag looks heavy.' — 'Wait, I ___ carry it for you.'",
        options: ["am going to", "will", "am carrying", "carry"],
        correctIndex: 1,
        explanationVi: "Lời đề nghị giúp đỡ / quyết định tức thì ngay tại thời điểm nói dùng 'will'.",
      },
    ],
  },
  {
    id: "en-a2-perfect",
    languageCode: "en",
    levelTag: "A2",
    category: "Thì & Động từ",
    title: "Hiện tại hoàn thành (Present Perfect) với since, for, already, yet",
    formula: "S + have/has + V3/ed (+ since mốc thời gian / for khoảng thời gian)",
    summaryVi:
      "Diễn tả trải nghiệm trong đời, hành động vừa mới xong có kết quả ở hiện tại, hoặc việc bắt đầu trong quá khứ và vẫn tiếp diễn tới nay.",
    subPoints: [
      { rule: "for + khoảng thời gian / since + mốc thời gian", noteVi: "for 3 years · since 2023 / since I was a child." },
      { rule: "just / already (khẳng định) · yet (phủ định & nghi vấn)", noteVi: "I have already eaten. Have you finished yet?" },
    ],
    commonMistake: {
      wrong: "I live in Ho Chi Minh City since 3 years.",
      right: "I have lived in Ho Chi Minh City for 3 years.",
      noteVi: "Dùng Hiện tại hoàn thành cho khoảng thời gian kéo dài tới hiện tại, và 'for' đi với khoảng thời gian (3 years).",
    },
    examples: [
      { sentence: "We have practiced vocabulary together since January.", meaningVi: "Chúng tôi đã cùng nhau luyện từ vựng từ tháng Một." },
      { sentence: "Have you ever visited an international book fair?", meaningVi: "Bạn đã bao giờ đi hội sách quốc tế chưa?" },
    ],
    quiz: [
      {
        question: "They have known each other ___ high school.",
        options: ["for", "since", "during", "ago"],
        correctIndex: 1,
        explanationVi: "'High school' là một mốc thời gian trong quá khứ nên dùng 'since'.",
      },
    ],
  },
  {
    id: "en-a2-comparisons",
    languageCode: "en",
    levelTag: "A2",
    category: "Từ loại & Cơ bản",
    title: "So sánh bằng, So sánh hơn & So sánh nhất",
    formula: "as + Adj + as  |  Adj-er / more + Adj + than  |  the + Adj-est / the most + Adj",
    summaryVi:
      "So sánh đặc điểm, tốc độ, mức độ giữa hai hay nhiều đối tượng với tính từ ngắn, tính từ dài và dạng bất quy tắc.",
    subPoints: [
      { rule: "Bất quy tắc bắt buộc nhớ", noteVi: "good → better → the best · bad → worse → the worst · far → farther/further." },
      { rule: "Nhấn mạnh mức độ so sánh hơn", noteVi: "much / far / a lot + taller (cao hơn nhiều); a bit / slightly + cheaper." },
    ],
    commonMistake: {
      wrong: "This laptop is more faster than my old one.",
      right: "This laptop is much faster than my old one.",
      noteVi: "Không dùng 'more' trước tính từ ngắn đã thêm '-er'; muốn nhấn mạnh hãy dùng 'much/far'.",
    },
    examples: [
      { sentence: "Learning with flashcards is much more effective than cramming.", meaningVi: "Học bằng thẻ ghi nhớ hiệu quả hơn nhiều so với học nhồi nhét." },
      { sentence: "She is the most dedicated speaker in our study group.", meaningVi: "Cô ấy là người luyện nói chăm chỉ nhất nhóm học của chúng tôi." },
    ],
    quiz: [
      {
        question: "Today's weather is significantly ___ than yesterday.",
        options: ["more bad", "badder", "worse", "worst"],
        correctIndex: 2,
        explanationVi: "Dạng so sánh hơn bất quy tắc của 'bad' là 'worse'.",
      },
    ],
  },
  {
    id: "en-a2-gerund-infinitive",
    languageCode: "en",
    levelTag: "A2",
    category: "Thì & Động từ",
    title: "Danh động từ (V-ing) & Động từ nguyên thể (to V)",
    formula: "enjoy/avoid/mind/suggest + V-ing  |  want/decide/plan/hope/agree + to V",
    summaryVi:
      "Chọn đúng dạng V-ing hoặc to V khi hai động từ đứng liền nhau và hiểu các động từ đổi nghĩa như remember, stop, try.",
    subPoints: [
      { rule: "Sau giới từ LUÔN dùng V-ing", noteVi: "interested in learning, good at writing, look forward to seeing you." },
      { rule: "Động từ đổi nghĩa", noteVi: "stop smoking (bỏ hẳn thuốc) vs stop to smoke (dừng lại để hút thuốc); remember locking (nhớ đã khóa) vs remember to lock (nhớ phải khóa)." },
    ],
    commonMistake: {
      wrong: "I look forward to hear from you and I enjoy to read novels.",
      right: "I look forward to hearing from you and I enjoy reading novels.",
      noteVi: "Trong 'look forward to', 'to' là giới từ nên đi với V-ing; 'enjoy' luôn cộng V-ing.",
    },
    examples: [
      { sentence: "He decided to practice shadowing for fifteen minutes daily.", meaningVi: "Anh ấy quyết định luyện nhại giọng 15 phút mỗi ngày." },
      { sentence: "Please remember to submit your essay before Friday.", meaningVi: "Hãy nhớ nộp bài luận trước thứ Sáu nhé." },
    ],
    quiz: [
      {
        question: "She suggested ___ a quiet room to practice for the speaking test.",
        options: ["to book", "booking", "book", "booked"],
        correctIndex: 1,
        explanationVi: "'Suggest' luôn đi với V-ing (hoặc mệnh đề that + S + should V).",
      },
    ],
  },
  {
    id: "en-a2-quantifiers",
    languageCode: "en",
    levelTag: "A2",
    category: "Từ loại & Cơ bản",
    title: "Lượng từ (some / any / much / many / a few / a little)",
    formula: "many / (a) few + N đếm được số nhiều  |  much / (a) little + N không đếm được",
    summaryVi:
      "Biểu đạt số lượng chính xác theo loại danh từ và phân biệt sắc thái tích cực 'a few / a little' với tiêu cực 'few / little'.",
    subPoints: [
      { rule: "a few / a little (một ít — đủ dùng)", noteVi: "We still have a little time (vẫn còn chút thời gian)." },
      { rule: "few / little (rất ít — hầu như không đủ)", noteVi: "Few people understood the complex theory." },
      { rule: "some dùng trong câu mời/đề nghị lịch sự", noteVi: "Would you like some tea?" },
    ],
    commonMistake: {
      wrong: "I don't have many information and only a few money.",
      right: "I don't have much information and only a little money.",
      noteVi: "Cả 'information' và 'money' đều không đếm được → dùng 'much' và 'a little'.",
    },
    examples: [
      { sentence: "Only a few students missed the pronunciation workshop.", meaningVi: "Chỉ có vài học viên vắng mặt trong buổi luyện phát âm." },
      { sentence: "Do you have any questions about this grammar rule?", meaningVi: "Bạn có câu hỏi nào về quy tắc ngữ pháp này không?" },
    ],
    quiz: [
      {
        question: "Hurry up! We have very ___ time left before the exam begins.",
        options: ["few", "a few", "little", "many"],
        correctIndex: 2,
        explanationVi: "'Time' không đếm được và ngữ cảnh gấp gáp (hầu như không còn) → dùng 'little'.",
      },
    ],
  },

  // ==================== ENGLISH B1 (6 CHUYÊN ĐỀ) ====================
  {
    id: "en-b1-conditionals",
    languageCode: "en",
    levelTag: "B1",
    category: "Câu & Mệnh đề",
    title: "Câu điều kiện Loại 0, Loại 1 & Loại 2",
    formula: "Type 1: If + V(hiện tại), will + V  |  Type 2: If + V2/were, would + V",
    summaryVi:
      "Loại 0 nêu quy luật tự nhiên; Loại 1 cho tình huống có thể xảy ra; Loại 2 cho giả định trái với thực tế hiện tại.",
    subPoints: [
      { rule: "Unless = If ... not", noteVi: "Unless you study (= If you don't study), you won't pass." },
      { rule: "Type 2 dùng 'were' cho mọi ngôi trong văn chuẩn", noteVi: "If I were you, I would start today." },
    ],
    commonMistake: {
      wrong: "If I will have more time, I would learn German.",
      right: "If I had more time, I would learn German.",
      noteVi: "Trong mệnh đề 'If' không dùng 'will/would'; ở loại 2 dùng quá khứ đơn (had / were).",
    },
    examples: [
      { sentence: "If you review 15 cards daily, you will pass B1 easily.", meaningVi: "Nếu bạn ôn 15 thẻ mỗi ngày, bạn sẽ đỗ B1 dễ dàng." },
      { sentence: "If I were you, I would join the evening speaking club.", meaningVi: "Nếu tôi là bạn, tôi sẽ tham gia câu lạc bộ nói buổi tối." },
    ],
    quiz: [
      {
        question: "If he ___ fluent in Korean, he would apply for the Seoul office.",
        options: ["is", "were", "will be", "has been"],
        correctIndex: 1,
        explanationVi: "Mệnh đề chính dùng 'would apply' (điều kiện loại 2) → mệnh đề If dùng 'were'.",
      },
    ],
  },
  {
    id: "en-b1-passive",
    languageCode: "en",
    levelTag: "B1",
    category: "Câu & Mệnh đề",
    title: "Câu Bị động (Passive Voice) qua các thì cốt lõi",
    formula: "S + be (chia theo thì) + V3/ed (+ by Agent)",
    summaryVi:
      "Dùng khi muốn nhấn mạnh đối tượng chịu tác động hoặc khi không biết/không cần nêu rõ người thực hiện hành động.",
    subPoints: [
      { rule: "Hiện tại đơn / Quá khứ đơn", noteVi: "is/are + V3  |  was/were + V3." },
      { rule: "Tiếp diễn / Hoàn thành / Modal", noteVi: "is being + V3  |  has been + V3  |  must be + V3." },
    ],
    commonMistake: {
      wrong: "This bridge was build in 1995 and is repairing now.",
      right: "This bridge was built in 1995 and is being repaired now.",
      noteVi: "Bị động bắt buộc dùng V3 (built) và thì tiếp diễn bị động có 'being + V3'.",
    },
    examples: [
      { sentence: "Over 50,000 words have been curated for DVocab learners.", meaningVi: "Hơn 50.000 từ vựng đã được biên soạn cho người học DVocab." },
      { sentence: "All exam papers must be submitted before 11 AM.", meaningVi: "Tất cả bài thi phải được nộp trước 11 giờ sáng." },
    ],
    quiz: [
      {
        question: "A new subway line ___ in the city center right now.",
        options: ["is building", "is being built", "has built", "was built"],
        correctIndex: 1,
        explanationVi: "Tuyến tàu điện ngầm 'đang được xây dựng' ở hiện tại → bị động hiện tại tiếp diễn (is being built).",
      },
    ],
  },
  {
    id: "en-b1-relative-clauses",
    languageCode: "en",
    levelTag: "B1",
    category: "Câu & Mệnh đề",
    title: "Mệnh đề quan hệ (who, whom, which, that, whose, where)",
    formula: "N + who/which/that/whose/where/when + mệnh đề bổ nghĩa",
    summaryVi:
      "Nối hai câu rời thành một câu mượt mà, phân biệt mệnh đề xác định (không dấu phẩy) và không xác định (có dấu phẩy, cấm dùng 'that').",
    subPoints: [
      { rule: "whose + N = chỉ sở hữu (của người/vật)", noteVi: "The student whose essay won first prize is from Hue." },
      { rule: "Không dùng 'that' sau dấu phẩy hoặc giới từ", noteVi: "Hanoi, which is the capital, is lively (KHÔNG dùng 'that')." },
    ],
    commonMistake: {
      wrong: "My teacher, that speaks five languages, inspired me a lot.",
      right: "My teacher, who speaks five languages, inspired me a lot.",
      noteVi: "Mệnh đề quan hệ không xác định (có dấu phẩy) tuyệt đối không dùng 'that'.",
    },
    examples: [
      { sentence: "That is the library where we prepare for IELTS together.", meaningVi: "Đó là thư viện nơi chúng tôi cùng nhau ôn thi IELTS." },
      { sentence: "The book whose cover is blue explains German cases clearly.", meaningVi: "Cuốn sách có bìa màu xanh giải thích các cách tiếng Đức rất rõ." },
    ],
    quiz: [
      {
        question: "Berlin, ___ is famous for its museums, attracts millions of visitors.",
        options: ["that", "which", "where", "what"],
        correctIndex: 1,
        explanationVi: "Sau dấu phẩy và làm chủ ngữ cho động từ 'is' nên bắt buộc dùng 'which'.",
      },
    ],
  },
  {
    id: "en-b1-reported-speech",
    languageCode: "en",
    levelTag: "B1",
    category: "Câu & Mệnh đề",
    title: "Câu tường thuật gián tiếp (Reported Speech)",
    formula: "S + said/told + (that) + S + V(lùi thì)  |  asked + if/wh- + S + V",
    summaryVi:
      "Thuật lại lời nói, câu hỏi và yêu cầu của người khác bằng cách lùi 1 thì, đổi đại từ và đổi trạng từ thời gian/nơi chốn.",
    subPoints: [
      { rule: "Lùi thì chuẩn", noteVi: "Present → Past · Past/Present Perfect → Past Perfect · will → would · can → could." },
      { rule: "Câu hỏi gián tiếp KHÔNG đảo trợ động từ", noteVi: "She asked where I lived (KHÔNG: where did I live)." },
      { rule: "Mệnh lệnh → told/asked + O + (not) to V", noteVi: "The coach told us to practice slowly." },
    ],
    commonMistake: {
      wrong: "He asked me where did I buy that dictionary.",
      right: "He asked me where I had bought that dictionary.",
      noteVi: "Trong câu hỏi tường thuật, giữ trật tự khẳng định S + V và lùi thì.",
    },
    examples: [
      { sentence: "She said that she would take the HSK 4 exam in July.", meaningVi: "Cô ấy nói rằng cô ấy sẽ thi HSK 4 vào tháng Bảy." },
      { sentence: "He asked whether I had finished the listening exercise.", meaningVi: "Anh ấy hỏi liệu tôi đã làm xong bài nghe chưa." },
    ],
    quiz: [
      {
        question: "She wanted to know ___ the train station was far from there.",
        options: ["did", "whether", "that", "what"],
        correctIndex: 1,
        explanationVi: "Tường thuật câu hỏi Yes/No dùng 'if' hoặc 'whether' + S + V.",
      },
    ],
  },
  {
    id: "en-b1-past-perfect-usedto",
    languageCode: "en",
    levelTag: "B1",
    category: "Thì & Động từ",
    title: "Quá khứ hoàn thành (Past Perfect) & used to / be used to",
    formula: "S + had + V3/ed (xảy ra trước mốc quá khứ)  |  used to + V vs be/get used to + V-ing",
    summaryVi:
      "Sắp xếp rõ trình tự 2 sự việc trong quá khứ bằng Past Perfect và tránh nhầm lẫn kinh điển giữa 'used to' và 'be used to'.",
    subPoints: [
      { rule: "used to + V (đã từng, nay không còn)", noteVi: "I used to be shy when speaking English." },
      { rule: "be / get used to + V-ing / N (quen với việc gì)", noteVi: "I am used to waking up at 6 AM." },
    ],
    commonMistake: {
      wrong: "I am used to study late at night now.",
      right: "I am used to studying late at night now.",
      noteVi: "Trong 'be/get used to', 'to' là giới từ nên bắt buộc theo sau bởi V-ing hoặc danh từ.",
    },
    examples: [
      { sentence: "By the time we arrived at the hall, the lecture had already started.", meaningVi: "Vào lúc chúng tôi tới hội trường, bài giảng đã bắt đầu rồi." },
      { sentence: "She quickly got used to speaking German at work.", meaningVi: "Cô ấy nhanh chóng quen với việc nói tiếng Đức ở chỗ làm." },
    ],
    quiz: [
      {
        question: "After living in Seoul for a year, he is finally used to ___ spicy food.",
        options: ["eat", "eating", "ate", "eaten"],
        correctIndex: 1,
        explanationVi: "'be used to' + V-ing diễn tả việc đã quen với thói quen nào đó.",
      },
    ],
  },
  {
    id: "en-b1-modal-deduction",
    languageCode: "en",
    levelTag: "B1",
    category: "Thì & Động từ",
    title: "Động từ khuyết thiếu suy luận (must / might / could / can't)",
    formula: "S + must / may / might / could / can't + V (hoặc be + V-ing)",
    summaryVi:
      "Suy đoán logic về hiện tại dựa trên chứng cứ từ chắc chắn 95% (must), có thể 50% (might/may/could) đến chắc chắn không thể (can't).",
    subPoints: [
      { rule: "Suy luận khẳng định chắc chắn → must", noteVi: "The lights are on; he must be home." },
      { rule: "Suy luận phủ định chắc chắn → can't (KHÔNG dùng mustn't)", noteVi: "She just ate lunch; she can't be hungry!" },
    ],
    commonMistake: {
      wrong: "That man mustn't be John because John is in London today.",
      right: "That man can't be John because John is in London today.",
      noteVi: "Phủ định của suy luận 'must be' là 'can't be', không phải 'mustn't be'.",
    },
    examples: [
      { sentence: "You have been studying for four hours; you must be exhausted.", meaningVi: "Bạn đã học 4 tiếng rồi; chắc hẳn bạn đang rất mệt." },
      { sentence: "Take an umbrella — it might rain later this afternoon.", meaningVi: "Hãy mang theo ô — chiều nay có thể sẽ mưa." },
    ],
    quiz: [
      {
        question: "Her car isn't in the driveway, so she ___ be at home right now.",
        options: ["mustn't", "can't", "shouldn't", "needn't"],
        correctIndex: 1,
        explanationVi: "Suy luận chắc chắn điều gì không đúng ở hiện tại dùng 'can't'.",
      },
    ],
  },

  // ==================== ENGLISH B2 (6 CHUYÊN ĐỀ) ====================
  {
    id: "en-b2-cond3-mixed",
    languageCode: "en",
    levelTag: "B2",
    category: "Câu & Mệnh đề",
    title: "Điều kiện Loại 3 & Điều kiện Hỗn hợp (Mixed Conditionals)",
    formula: "Type 3: If + had V3, would have V3  |  Mixed: If + had V3, would + V (hiện tại)",
    summaryVi:
      "Diễn tả giả định trái thực tế quá khứ (Type 3) hoặc nguyên nhân quá khứ dẫn đến kết quả ở hiện tại (Mixed Conditional).",
    subPoints: [
      { rule: "Quá khứ → Hiện tại (Mixed phổ biến nhất)", noteVi: "If I had studied harder in college, I would have a better job now." },
      { rule: "Hiện tại → Quá khứ (Mixed 2)", noteVi: "If she weren't afraid of flying, she would have joined us last week." },
    ],
    commonMistake: {
      wrong: "If I would have known earlier, I would help you.",
      right: "If I had known earlier, I would have helped you.",
      noteVi: "Mệnh đề If của loại 3 luôn dùng Quá khứ hoàn thành (had + V3), không dùng 'would have'.",
    },
    examples: [
      { sentence: "If they had booked earlier, they would have saved 40 percent.", meaningVi: "Nếu họ đặt sớm hơn, họ đã tiết kiệm được 40 phần trăm rồi." },
      { sentence: "If I had practiced speaking since 2022, I would be fluent today.", meaningVi: "Nếu tôi luyện nói từ năm 2022 thì hôm nay tôi đã nói trôi chảy rồi." },
    ],
    quiz: [
      {
        question: "If she had accepted that scholarship in 2023, she ___ in Munich now.",
        options: ["would live", "would have lived", "lived", "will live"],
        correctIndex: 0,
        explanationVi: "Có từ 'now' chỉ kết quả hiện tại → điều kiện hỗn hợp (If had V3, would + V).",
      },
    ],
  },
  {
    id: "en-b2-wish-wouldrather",
    languageCode: "en",
    levelTag: "B2",
    category: "Câu & Mệnh đề",
    title: "Câu ước (Wish / If only) & Cấu trúc Would rather",
    formula: "Wish + V2/were (hiện tại) · Wish + had V3 (quá khứ) · Wish + would V (phàn nàn)",
    summaryVi:
      "Bày tỏ điều ước trái hiện tại, sự nuối tiếc quá khứ hoặc mong muốn ai đó thay đổi thói quen gây khó chịu.",
    subPoints: [
      { rule: "Would rather + V (cùng chủ ngữ)", noteVi: "I'd rather stay home tonight." },
      { rule: "Would rather + S + V2 (khác chủ ngữ)", noteVi: "I'd rather you didn't tell anyone yet." },
    ],
    commonMistake: {
      wrong: "I wish I can speak Korean and I wish I didn't miss the train yesterday.",
      right: "I wish I could speak Korean and I wish I hadn't missed the train yesterday.",
      noteVi: "Ước hiện tại lùi về quá khứ đơn (could); ước cho quá khứ lùi về quá khứ hoàn thành (hadn't missed).",
    },
    examples: [
      { sentence: "If only I had revised those irregular verbs before the test!", meaningVi: "Giá như tôi đã ôn kỹ mấy động từ bất quy tắc đó trước kỳ thi!" },
      { sentence: "I'd rather you sent the feedback by email.", meaningVi: "Tôi muốn bạn gửi phản hồi qua email hơn." },
    ],
    quiz: [
      {
        question: "I really wish I ___ so much time scrolling last night.",
        options: ["didn't waste", "hadn't wasted", "wouldn't waste", "don't waste"],
        correctIndex: 1,
        explanationVi: "Có 'last night' (nuối tiếc quá khứ) → dùng Quá khứ hoàn thành 'hadn't wasted'.",
      },
    ],
  },
  {
    id: "en-b2-passive-relative",
    languageCode: "en",
    levelTag: "B2",
    category: "Câu & Mệnh đề",
    title: "Mệnh đề quan hệ rút gọn & Bị động khách quan",
    formula: "V-ing (chủ động) / V3-ed (bị động)  |  It is believed that... / S is believed to...",
    summaryVi:
      "Cấu trúc ghi điểm cao trong IELTS Writing & Reading giúp câu văn súc tích và mang sắc thái học thuật chuẩn mực.",
    subPoints: [
      { rule: "Rút gọn chủ động → V-ing / bị động → V3-ed", noteVi: "The report published yesterday... / Anyone applying for the grant..." },
      { rule: "Sau số thứ tự (the first/last/only) → to V", noteVi: "She was the first candidate to finish." },
    ],
    commonMistake: {
      wrong: "The students studied hard passed the exam with flying colors.",
      right: "The students studying hard passed the exam with flying colors.",
      noteVi: "Rút gọn mệnh đề quan hệ mang nghĩa chủ động dùng V-ing (studying), bị động dùng V3/ed.",
    },
    examples: [
      { sentence: "The report published yesterday highlights climate risks.", meaningVi: "Báo cáo được công bố hôm qua nhấn mạnh các rủi ro khí hậu." },
      { sentence: "Spaced repetition is widely believed to boost long-term memory.", meaningVi: "Lặp ngắt quãng được tin rộng rãi là giúp tăng cường trí nhớ dài hạn." },
    ],
    quiz: [
      {
        question: "The data ___ in the survey revealed a clear shift in consumer habits.",
        options: ["collecting", "collected", "collects", "to collect"],
        correctIndex: 1,
        explanationVi: "'The data' được thu thập (bị động) → rút gọn bằng quá khứ phân từ 'collected'.",
      },
    ],
  },
  {
    id: "en-b2-future-perfect",
    languageCode: "en",
    levelTag: "B2",
    category: "Thì & Động từ",
    title: "Tương lai tiếp diễn & Tương lai hoàn thành (By the time...)",
    formula: "will be + V-ing (đang diễn ra tại mốc TL)  |  will have + V3 (hoàn tất TRƯỚC mốc TL)",
    summaryVi:
      "Diễn tả kế hoạch dài hạn, cột mốc dự án và tiến độ mục tiêu học tập cực kỳ hữu ích trong công việc & IELTS.",
    subPoints: [
      { rule: "Dấu hiệu Tương lai hoàn thành", noteVi: "by next year, by 2027, by the time + hiện tại đơn." },
      { rule: "Dấu hiệu Tương lai tiếp diễn", noteVi: "at this time tomorrow, at 8 PM tonight." },
    ],
    commonMistake: {
      wrong: "By next month, I will finish all 3,000 IELTS words.",
      right: "By next month, I will have finished all 3,000 IELTS words.",
      noteVi: "Với cụm 'By + mốc tương lai' (tính tới thời điểm đó đã xong), dùng Tương lai hoàn thành.",
    },
    examples: [
      { sentence: "By December, she will have completed all six HSK levels.", meaningVi: "Tính tới tháng Mười Hai, cô ấy sẽ hoàn thành cả 6 cấp HSK." },
      { sentence: "This time next week, we will be attending a conference in Berlin.", meaningVi: "Vào giờ này tuần sau, chúng tôi sẽ đang dự hội nghị ở Berlin." },
    ],
    quiz: [
      {
        question: "By the time you arrive at the airport, the plane ___.",
        options: ["will take off", "will have taken off", "takes off", "took off"],
        correctIndex: 1,
        explanationVi: "'By the time + S + V(hiện tại)' đi cặp với Tương lai hoàn thành 'will have + V3'.",
      },
    ],
  },
  {
    id: "en-b2-causative",
    languageCode: "en",
    levelTag: "B2",
    category: "Câu & Mệnh đề",
    title: "Thể nhờ vả / sai khiến (Causative: have / get / make / let)",
    formula: "have/get + vật + V3/ed  |  have + người + V  |  get + người + to V",
    summaryVi:
      "Diễn đạt việc thuê/nhờ người khác làm dịch vụ (cắt tóc, sửa xe, dịch tài liệu) hoặc tác động khiến ai đó làm gì.",
    subPoints: [
      { rule: "Bị động nhờ vả: have/get + O(vật) + V3", noteVi: "I had my laptop repaired yesterday." },
      { rule: "make + O + V (bắt buộc) · let + O + V (cho phép)", noteVi: "The teacher made us rewrite the essay (bị động: We were made to rewrite)." },
    ],
    commonMistake: {
      wrong: "I cut my hair at the salon yesterday (ý là thuê thợ cắt).",
      right: "I had my hair cut at the salon yesterday.",
      noteVi: "Dùng 'have/get + sth + V3' để thể hiện người khác thực hiện dịch vụ cho mình.",
    },
    examples: [
      { sentence: "We got all our legal documents translated by a certified agency.", meaningVi: "Chúng tôi đã thuê đơn vị công chứng dịch toàn bộ giấy tờ pháp lý." },
      { sentence: "Good feedback makes learners improve much faster.", meaningVi: "Phản hồi tốt khiến người học tiến bộ nhanh hơn nhiều." },
    ],
    quiz: [
      {
        question: "She needs to ___ her passport ___ before booking the flight.",
        options: ["have / renew", "have / renewed", "get / renewing", "make / renewed"],
        correctIndex: 1,
        explanationVi: "Cấu trúc nhờ vả bị động: 'have/get + vật (her passport) + V3 (renewed)'.",
      },
    ],
  },
  {
    id: "en-b2-connectors",
    languageCode: "en",
    levelTag: "B2",
    category: "Liên kết & Học thuật",
    title: "Liên từ tương phản & điều kiện nâng cao (Although vs Despite, Provided that)",
    formula: "Although/Even though/Whereas + Mệnh đề  |  Despite/In spite of + N/V-ing",
    summaryVi:
      "Kết nối ý tưởng chặt chẽ, tránh lỗi cấu trúc phổ biến nhất trong bài viết B2–IELTS giữa liên từ và giới từ.",
    subPoints: [
      { rule: "Although / Though / Even though + S + V", noteVi: "Although it rained heavily, we went hiking." },
      { rule: "Despite / In spite of + N / V-ing / the fact that S + V", noteVi: "Despite the heavy rain, we went hiking." },
      { rule: "Provided that / As long as (miễn là) · In case (phòng khi)", noteVi: "Take notes in case you forget the details." },
    ],
    commonMistake: {
      wrong: "Despite it was raining, we still attended the seminar.",
      right: "Despite the rain (hoặc Despite the fact that it was raining), we still attended the seminar.",
      noteVi: "'Despite' là giới từ nên KHÔNG đi trực tiếp với mệnh đề S + V.",
    },
    examples: [
      { sentence: "Whereas spoken language is flexible, academic writing demands precision.", meaningVi: "Trong khi văn nói linh hoạt, văn viết học thuật đòi hỏi sự chuẩn xác." },
      { sentence: "You can borrow my notes provided that you return them tomorrow.", meaningVi: "Bạn có thể mượn vở ghi của tôi miễn là mai bạn trả lại." },
    ],
    quiz: [
      {
        question: "___ having very little experience, she handled the negotiation brilliantly.",
        options: ["Although", "Even though", "Despite", "However"],
        correctIndex: 2,
        explanationVi: "Theo sau là cụm V-ing ('having...') nên bắt buộc dùng giới từ 'Despite'.",
      },
    ],
  },

  // ==================== ENGLISH C1 (6 CHUYÊN ĐỀ) ====================
  {
    id: "en-c1-inversion",
    languageCode: "en",
    levelTag: "C1",
    category: "Liên kết & Học thuật",
    title: "Đảo ngữ phủ định & nhấn mạnh (Negative Inversion)",
    formula: "Not only / Rarely / Seldom / Hardly / Only after + Trợ động từ + S + V",
    summaryVi:
      "Đưa trạng từ phủ định hoặc giới hạn lên đầu câu và đảo trợ động từ lên trước chủ ngữ để tạo lực nhấn chuẩn IELTS 8.0+.",
    subPoints: [
      { rule: "Hardly / Scarcely + had + S + V3 + when + S + V2", noteVi: "Vừa mới... thì..." },
      { rule: "No sooner + had + S + V3 + than + S + V2", noteVi: "Ngay khi... thì..." },
      { rule: "Only after / Only when + mệnh đề 1 + ĐẢO NGỮ ở mệnh đề chính", noteVi: "Only after practicing daily did his accent improve." },
    ],
    commonMistake: {
      wrong: "Not only she speaks English, but she also masters German.",
      right: "Not only does she speak English, but she also masters German.",
      noteVi: "Sau 'Not only' đầu câu bắt buộc phải đảo trợ động từ (does/did/have/can) lên trước chủ ngữ.",
    },
    examples: [
      { sentence: "Rarely have linguists observed such rapid vocabulary evolution.", meaningVi: "Hiếm khi các nhà ngôn ngữ học quan sát thấy sự tiến hóa từ vựng nhanh như vậy." },
      { sentence: "Only after practicing daily did his pronunciation noticeably improve.", meaningVi: "Chỉ sau khi luyện tập hằng ngày, phát âm của anh ấy mới cải thiện rõ rệt." },
    ],
    quiz: [
      {
        question: "Hardly ___ the lecture begun when the power went out.",
        options: ["did", "had", "was", "has"],
        correctIndex: 1,
        explanationVi: "Cấu trúc chuẩn: 'Hardly + had + S + V3 + when + S + V2'.",
      },
    ],
  },
  {
    id: "en-c1-cleft",
    languageCode: "en",
    levelTag: "C1",
    category: "Câu & Mệnh đề",
    title: "Câu chẻ nhấn mạnh (Cleft Sentences: It is...that / What...is)",
    formula: "It is/was + [Thành phần nhấn mạnh] + that/who + ...  |  What + S + V + is/was + ...",
    summaryVi:
      "Tập trung sự chú ý của người đọc/nghe vào đúng một đối tượng, nguyên nhân hoặc thời điểm cụ thể trong câu.",
    subPoints: [
      { rule: "It-cleft nhấn mạnh chủ ngữ/tân ngữ/trạng ngữ", noteVi: "It was consistent daily practice that made the difference." },
      { rule: "Wh-cleft (What / All / The thing that)", noteVi: "What learners truly need is immediate pronunciation feedback." },
    ],
    commonMistake: {
      wrong: "What I need are more time to revise.",
      right: "What I need is more time to revise.",
      noteVi: "Mệnh đề 'What I need' đóng vai trò chủ ngữ đi với danh từ không đếm được 'more time' nên chia 'is'.",
    },
    examples: [
      { sentence: "It was her clarity of expression that impressed the examiners.", meaningVi: "Chính sự diễn đạt rõ ràng của cô ấy đã gây ấn tượng với giám khảo." },
      { sentence: "What sets great translators apart is cultural sensitivity.", meaningVi: "Điều tạo nên sự khác biệt của dịch giả giỏi là sự tinh tế về văn hóa." },
    ],
    quiz: [
      {
        question: "___ truly matters in language acquisition is daily exposure.",
        options: ["That", "Which", "What", "It"],
        correctIndex: 2,
        explanationVi: "Câu chẻ Wh-cleft dùng 'What (= The thing that) + V + is...'.",
      },
    ],
  },
  {
    id: "en-c1-participle-clauses",
    languageCode: "en",
    levelTag: "C1",
    category: "Câu & Mệnh đề",
    title: "Mệnh đề phân từ & Phân từ hoàn thành (Having + V3)",
    formula: "V-ing / V3-ed / Having + V3 / Having been + V3, S + V",
    summaryVi:
      "Nén hai mệnh đề cùng chủ ngữ thành một câu học thuật gọn gàng để diễn tả nguyên nhân, thời gian hoặc kết quả.",
    subPoints: [
      { rule: "Having + V3 (nhấn mạnh hành động xảy ra TRƯỚC)", noteVi: "Having finished the mock exam, she reviewed every mistake." },
      { rule: "Cảnh báo Dangling Participle (lệch chủ ngữ)", noteVi: "Chủ ngữ mệnh đề chính PHẢI là người thực hiện hành động của phân từ." },
    ],
    commonMistake: {
      wrong: "Walking through the campus, the old library caught my eye.",
      right: "Walking through the campus, I noticed the old library.",
      noteVi: "Thư viện không thể tự 'walking' — chủ ngữ ngay sau dấu phẩy phải là 'I'.",
    },
    examples: [
      { sentence: "Having lived in Berlin for five years, he speaks German effortlessly.", meaningVi: "Sau khi sống ở Berlin 5 năm, anh ấy nói tiếng Đức rất tự nhiên." },
      { sentence: "Faced with tight deadlines, the team prioritized essential features.", meaningVi: "Đối mặt với hạn chót gấp gáp, cả đội ưu tiên các tính năng cốt lõi." },
    ],
    quiz: [
      {
        question: "___ all the required modules, the candidates received their certificates.",
        options: ["Completing", "Having completed", "Completed", "Having been completed"],
        correctIndex: 1,
        explanationVi: "Hành động hoàn thành xảy ra TRƯỚC khi nhận chứng chỉ và mang nghĩa chủ động → 'Having completed'.",
      },
    ],
  },
  {
    id: "en-c1-past-modals",
    languageCode: "en",
    levelTag: "C1",
    category: "Thì & Động từ",
    title: "Động từ khuyết thiếu quá khứ (should have / must have / needn't have)",
    formula: "S + must / can't / might / should / could / needn't + have + V3",
    summaryVi:
      "Suy luận logic, phê bình, hối tiếc hoặc đánh giá lại những sự việc đã xảy ra trong quá khứ.",
    subPoints: [
      { rule: "should have V3 (lẽ ra nên làm nhưng đã không làm)", noteVi: "You should have checked the deadline." },
      { rule: "must have V3 (chắc hẳn đã) · can't have V3 (chắc chắn không thể đã)", noteVi: "The streets are wet; it must have rained." },
      { rule: "needn't have V3 (đã làm rồi nhưng thực ra không cần)", noteVi: "You needn't have printed the ticket (họ quét mã QR)." },
    ],
    commonMistake: {
      wrong: "He must forgot his wallet at home this morning.",
      right: "He must have forgotten his wallet at home this morning.",
      noteVi: "Suy luận về sự việc ĐÃ xảy ra trong quá khứ bắt buộc dùng 'must have + V3'.",
    },
    examples: [
      { sentence: "She can't have written that message; her phone was switched off.", meaningVi: "Chắc chắn cô ấy không thể đã nhắn tin đó; điện thoại cô ấy đã tắt nguồn." },
      { sentence: "You needn't have rushed because the meeting was postponed.", meaningVi: "Bạn đã vội vàng không cần thiết vì cuộc họp bị hoãn rồi." },
    ],
    quiz: [
      {
        question: "The ground is completely covered in leaves; there ___ a strong storm last night.",
        options: ["must be", "must have been", "should have been", "can't have been"],
        correctIndex: 1,
        explanationVi: "Suy luận chắc chắn về sự việc đã xảy ra đêm qua dùng 'must have + V3 (been)'.",
      },
    ],
  },
  {
    id: "en-c1-cond-inversion",
    languageCode: "en",
    levelTag: "C1",
    category: "Câu & Mệnh đề",
    title: "Đảo ngữ Câu điều kiện (Should / Were / Had) & But for",
    formula: "Should S + V · Were S + to V · Had S + V3  |  But for + N, S + would (have) V",
    summaryVi:
      "Lược bỏ 'If' và đảo trợ động từ lên đầu câu giúp câu điều kiện mang phong thái trang trọng, súc tích chuẩn C1.",
    subPoints: [
      { rule: "Loại 1: Should you need help, please contact us.", noteVi: "Thay cho 'If you should need help'." },
      { rule: "Loại 2: Were we to invest now, costs would drop.", noteVi: "Thay cho 'If we invested now'." },
      { rule: "Loại 3: Had he prepared earlier, he would have won.", noteVi: "Thay cho 'If he had prepared earlier'." },
    ],
    commonMistake: {
      wrong: "Hadn't she intervened, the project would have failed.",
      right: "Had she not intervened, the project would have failed.",
      noteVi: "Trong đảo ngữ điều kiện phủ định KHÔNG viết tắt 'Hadn't/Weren't', phải đặt 'not' sau chủ ngữ.",
    },
    examples: [
      { sentence: "Should any technical issues arise, our support desk will assist immediately.", meaningVi: "Nếu có bất kỳ sự cố kỹ thuật nào phát sinh, bộ phận hỗ trợ sẽ xử lý ngay." },
      { sentence: "But for your timely advice, I would have chosen the wrong track.", meaningVi: "Nếu không có lời khuyên kịp thời của bạn, tôi đã chọn sai lộ trình rồi." },
    ],
    quiz: [
      {
        question: "___ they known about the traffic jam, they would have taken the metro.",
        options: ["If", "Should", "Were", "Had"],
        correctIndex: 3,
        explanationVi: "Đảo ngữ điều kiện loại 3 thay cho 'If they had known...' là 'Had they known...'.",
      },
    ],
  },
  {
    id: "en-c1-ellipsis",
    languageCode: "en",
    levelTag: "C1",
    category: "Liên kết & Học thuật",
    title: "Tỉnh lược & Thay thế (Ellipsis, Substitution: so / one / do so)",
    formula: "one / ones · do so · so / neither + Aux + S · I hope so / I'm afraid not",
    summaryVi:
      "Tránh lặp từ rườm rà trong bài viết và hội thoại tự nhiên bằng các kỹ thuật tỉnh lược chuẩn học thuật.",
    subPoints: [
      { rule: "do so thay cho cả cụm động từ trước đó", noteVi: "Anyone wishing to reapply may do so online." },
      { rule: "so / neither + đảo ngữ đồng tình", noteVi: "She speaks Korean, and so does her sister." },
    ],
    commonMistake: {
      wrong: "I didn't attend the workshop, and neither didn't Mark.",
      right: "I didn't attend the workshop, and neither did Mark.",
      noteVi: "'Neither' đã mang nghĩa phủ định nên trợ động từ phía sau phải ở dạng khẳng định (did).",
    },
    examples: [
      { sentence: "Students who wish to retake the placement test may do so next Monday.", meaningVi: "Học viên muốn thi lại bài xếp lớp có thể làm vậy vào thứ Hai tới." },
      { sentence: "I asked if the seats were still available, and the clerk said he thought so.", meaningVi: "Tôi hỏi ghế còn trống không và nhân viên nói anh ấy nghĩ là còn." },
    ],
    quiz: [
      {
        question: "He promised to review the contract carefully, and he ___ before signing.",
        options: ["did so", "made so", "was so", "so did"],
        correctIndex: 0,
        explanationVi: "'did so' thay thế trang trọng cho cụm động từ 'reviewed the contract carefully'.",
      },
    ],
  },

  // ==================== ENGLISH C2 (6 CHUYÊN ĐỀ) ====================
  {
    id: "en-c2-subjunctive",
    languageCode: "en",
    levelTag: "C2",
    category: "Liên kết & Học thuật",
    title: "Thể Giả định (Subjunctive) & Nhượng bộ tinh tế (Albeit / Be that as it may)",
    formula: "insist/recommend/vital + that + S + (not) V(nguyên thể)  |  Albeit + Adj/Phrase",
    summaryVi:
      "Dùng trong văn bản pháp lý, nghiên cứu và bài luận C2 để nêu kiến nghị trang trọng hoặc diễn đạt sự nhượng bộ sắc bén.",
    subPoints: [
      { rule: "Phủ định giả định: thêm 'not' trước V nguyên thể", noteVi: "The board requested that the data not be leaked." },
      { rule: "Albeit (mặc dù) KHÔNG đi với mệnh đề S+V", noteVi: "Progress was steady, albeit slower than expected." },
    ],
    commonMistake: {
      wrong: "The committee recommended that every candidate submits a portfolio.",
      right: "The committee recommended that every candidate submit a portfolio.",
      noteVi: "Trong mệnh đề giả định sau recommend/insist/essential, động từ luôn ở dạng nguyên thể không '-s'.",
    },
    examples: [
      { sentence: "It is imperative that the methodology remain completely transparent.", meaningVi: "Điều tối quan trọng là phương pháp luận phải hoàn toàn minh bạch." },
      { sentence: "Be that as it may, empirical evidence still supports the hypothesis.", meaningVi: "Dù vậy đi nữa, bằng chứng thực nghiệm vẫn ủng hộ giả thuyết này." },
    ],
    quiz: [
      {
        question: "The dean insisted that the new curriculum ___ implemented next semester.",
        options: ["is", "be", "will be", "being"],
        correctIndex: 1,
        explanationVi: "Sau 'insist that', động từ chia ở thể giả định nguyên thể 'be'.",
      },
    ],
  },
  {
    id: "en-c2-nominalization",
    languageCode: "en",
    levelTag: "C2",
    category: "Liên kết & Học thuật",
    title: "Danh từ hóa học thuật (Nominalization) & Cụm danh từ phức",
    formula: "Động từ / Tính từ → Cụm Danh từ học thuật (The rapid expansion of...)",
    summaryVi:
      "Chuyển các câu kể dài dòng thành cụm danh từ cô đọng giàu thông tin — chìa khóa đạt điểm tuyệt đối bài viết C2 & xuất bản khoa học.",
    subPoints: [
      { rule: "Đổi mệnh đề thành cụm danh từ", noteVi: "Cities grew rapidly → The rapid urbanization of major cities." },
      { rule: "Kết hợp động từ học thuật trung tính", noteVi: "prompted, precipitated, underscored, mitigated, yielded." },
    ],
    commonMistake: {
      wrong: "Because people consume too much plastic, oceans are getting polluted very badly.",
      right: "Excessive plastic consumption has precipitated severe marine pollution.",
      noteVi: "Danh từ hóa giúp câu mang tính khách quan, súc tích và học thuật vượt trội.",
    },
    examples: [
      { sentence: "The proliferation of digital archives has transformed historical research.", meaningVi: "Sự bùng nổ của kho lưu trữ số đã làm thay đổi nghiên cứu lịch sử." },
      { sentence: "A failure to address income disparity may erode social cohesion.", meaningVi: "Việc không giải quyết chênh lệch thu nhập có thể làm xói mòn gắn kết xã hội." },
    ],
    quiz: [
      {
        question: "Which sentence demonstrates the strongest academic nominalization?",
        options: [
          "The city built more trains so traffic got better.",
          "The expansion of public transit significantly alleviated urban congestion.",
          "Because there were more trains, people drove less.",
          "Building trains made traffic really good.",
        ],
        correctIndex: 1,
        explanationVi: "Cụm danh từ 'The expansion of public transit' kết hợp động từ học thuật 'alleviated' đạt chuẩn C2.",
      },
    ],
  },
  {
    id: "en-c2-absolute-fronting",
    languageCode: "en",
    levelTag: "C2",
    category: "Câu & Mệnh đề",
    title: "Mệnh đề Độc lập (Absolute Clauses) & Đảo ngữ vị trí",
    formula: "[N + Participle/Adj], S + V  |  [Cụm giới từ vị trí] + V + S",
    summaryVi:
      "Tạo câu văn giàu nhịp điệu văn chương và mô tả cảnh/bối cảnh tinh tế bằng mệnh đề độc lập có chủ ngữ riêng.",
    subPoints: [
      { rule: "Absolute Clause (có chủ ngữ riêng trước phân từ)", noteVi: "Weather permitting, the ceremony will be held outdoors." },
      { rule: "Đảo ngữ cụm giới từ vị trí (không mượn do/did)", noteVi: "At the heart of the debate lies a fundamental ethical dilemma." },
    ],
    commonMistake: {
      wrong: "On the hilltop does stand an ancient observatory.",
      right: "On the hilltop stands an ancient observatory.",
      noteVi: "Đảo ngữ cụm giới từ vị trí đảo trực tiếp động từ chính (stands) lên trước chủ ngữ, không mượn 'does'.",
    },
    examples: [
      { sentence: "All things considered, the reform yielded remarkable outcomes.", meaningVi: "Xét trên mọi phương diện, cuộc cải cách đã mang lại kết quả đáng chú ý." },
      { sentence: "Beneath the calm surface lay decades of unresolved tension.", meaningVi: "Bên dưới vẻ bề ngoài êm ả ẩn chứa nhiều thập kỷ căng thẳng chưa giải quyết." },
    ],
    quiz: [
      {
        question: "___, the committee decided to adjourn until the following morning.",
        options: ["The hour being late", "Being the hour late", "The hour was late", "Late the hour"],
        correctIndex: 0,
        explanationVi: "Mệnh đề độc lập (Absolute clause) theo cấu trúc 'Chủ ngữ riêng (The hour) + V-ing (being late)'.",
      },
    ],
  },
  {
    id: "en-c2-hedging",
    languageCode: "en",
    levelTag: "C2",
    category: "Liên kết & Học thuật",
    title: "Ngôn ngữ giảm nhẹ học thuật (Hedging & Epistemic Modality)",
    formula: "tend to · appear to · arguably · ostensibly · to a considerable extent · it is plausible that",
    summaryVi:
      "Tránh khẳng định tuyệt đối thiếu căn cứ trong nghiên cứu bằng cách diễn đạt sắc thái thận trọng, cân bằng và thuyết phục.",
    subPoints: [
      { rule: "Động từ giảm nhẹ", noteVi: "suggest, indicate, appear to, tend to, seem likely to." },
      { rule: "Trạng từ sắc thái", noteVi: "arguably, ostensibly, predominantly, conceivably, by and large." },
    ],
    commonMistake: {
      wrong: "Remote work always destroys team creativity in every company.",
      right: "Remote work may, to some extent, inhibit spontaneous collaboration in certain teams.",
      noteVi: "Học thuật C2 tránh tuyệt đối hóa ('always', 'every') mà dùng hedging ('may', 'to some extent').",
    },
    examples: [
      { sentence: "The findings tentatively suggest a correlation rather than direct causation.", meaningVi: "Các phát hiện bước đầu gợi ý mối tương quan hơn là quan hệ nhân quả trực tiếp." },
      { sentence: "This policy is arguably the most consequential reform of the decade.", meaningVi: "Chính sách này có thể nói là cuộc cải cách có tầm ảnh hưởng lớn nhất thập kỷ." },
    ],
    quiz: [
      {
        question: "Which phrase best softens an overly absolute claim in an academic essay?",
        options: ["Undoubtedly proves forever", "It is plausible to suggest that", "Everyone knows that", "Obviously always"],
        correctIndex: 1,
        explanationVi: "'It is plausible to suggest that' là mẫu hedging chuẩn học thuật C2.",
      },
    ],
  },
  {
    id: "en-c2-archaic-concessive",
    languageCode: "en",
    levelTag: "C2",
    category: "Câu & Mệnh đề",
    title: "Cấu trúc trang trọng cố định (Much as · Lest · Were it not for · Try as one might)",
    formula: "Much as + S + V  |  lest + S + (should) V  |  Adj + as/though + S + V",
    summaryVi:
      "Làm chủ những cấu trúc cổ điển nhưng vẫn xuất hiện thường xuyên trong báo chí chất lượng cao (The Economist, Nature) và đề thi C2 Proficiency.",
    subPoints: [
      { rule: "Adj/Adv + as/though + S + V (mặc dù rất...)", noteVi: "Exhausted though he was, he completed the manuscript." },
      { rule: "Lest + S + (should) V (vì sợ rằng / để khỏi)", noteVi: "She double-checked the figures lest an error undermine her thesis." },
    ],
    commonMistake: {
      wrong: "He spoke quietly lest he wouldn't wake the child.",
      right: "He spoke quietly lest he (should) wake the child.",
      noteVi: "'Lest' bản thân đã mang nghĩa phủ định ('để không') nên phía sau dùng động từ khẳng định nguyên thể.",
    },
    examples: [
      { sentence: "Much as I admire his ambition, the timeline remains unrealistic.", meaningVi: "Dù tôi rất ngưỡng mộ tham vọng của anh ấy, tiến độ vẫn thiếu thực tế." },
      { sentence: "Try as they might, the negotiators could not bridge the gap.", meaningVi: "Dù họ có cố gắng đến mấy, các nhà đàm phán vẫn không thể thu hẹp bất đồng." },
    ],
    quiz: [
      {
        question: "___ she admired the proposal, she could not overlook its financial risks.",
        options: ["Much as", "Despite", "Lest", "Albeit"],
        correctIndex: 0,
        explanationVi: "'Much as + S + V' mang nghĩa 'Mặc dù rất...' đi trực tiếp với mệnh đề.",
      },
    ],
  },
  {
    id: "en-c2-cohesion-rhetoric",
    languageCode: "en",
    levelTag: "C2",
    category: "Liên kết & Học thuật",
    title: "Liên kết diễn ngôn & Nhấn mạnh tu từ (Notwithstanding · Thereby · Inasmuch as)",
    formula: "thereby + V-ing · inasmuch as + mệnh đề · notwithstanding + N · far from + V-ing",
    summaryVi:
      "Kết nối các đoạn lập luận dài mạch lạc ở cấp độ bản xứ học thuật cao nhất với các từ nối nguyên nhân, hệ quả và tương phản sắc bén.",
    subPoints: [
      { rule: "thereby + V-ing (qua đó dẫn đến việc...)", noteVi: "The tool automates grading, thereby freeing teachers to mentor students." },
      { rule: "far from + V-ing/Adj (không những không... mà trái lại)", noteVi: "Far from resolving the crisis, the decree exacerbated public anxiety." },
    ],
    commonMistake: {
      wrong: "The policy reduced costs, thereby it increased efficiency.",
      right: "The policy reduced costs, thereby increasing efficiency.",
      noteVi: "'Thereby' trong câu rút gọn kết quả thường đi trực tiếp với V-ing (increasing).",
    },
    examples: [
      { sentence: "Far from being obsolete, classical grammar remains vital to clear thinking.", meaningVi: "Không hề lỗi thời, ngữ pháp kinh điển vẫn tối quan trọng với tư duy mạch lạc." },
      { sentence: "The scheme succeeded inasmuch as it engaged rural communities.", meaningVi: "Chương trình thành công ở chỗ nó đã lôi cuốn được các cộng đồng nông thôn." },
    ],
    quiz: [
      {
        question: "The new algorithm compresses audio files, ___ reducing bandwidth usage by half.",
        options: ["thereby", "inasmuch", "albeit", "lest"],
        correctIndex: 0,
        explanationVi: "'thereby + V-ing' diễn tả hệ quả trực tiếp của hành động ngay trước đó.",
      },
    ],
  },
];
