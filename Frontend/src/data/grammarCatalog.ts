import type { LanguageCode } from "@/lib/types";

export interface GrammarExample {
  sentence: string;
  phonetic?: string;
  meaningVi: string;
}

export interface GrammarQuizItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface GrammarLesson {
  id: string;
  languageCode: LanguageCode;
  levelTag: string;
  title: string;
  formula: string;
  summaryVi: string;
  commonMistake: { wrong: string; right: string; noteVi: string };
  examples: GrammarExample[];
  quiz: GrammarQuizItem[];
}

export const GRAMMAR_CATALOG: GrammarLesson[] = [
  // ==================== ENGLISH A1 -> C2 ====================
  {
    id: "en-a1-present",
    languageCode: "en",
    levelTag: "A1",
    title: "Thì Hiện tại đơn & Hiện tại tiếp diễn",
    formula: "S + V(s/es)  vs  S + am/is/are + V-ing",
    summaryVi:
      "Hiện tại đơn diễn tả thói quen, lịch trình cố định và sự thật hiển nhiên. Hiện tại tiếp diễn diễn tả hành động đang xảy ra ngay lúc nói hoặc kế hoạch gần.",
    commonMistake: {
      wrong: "She go to work every day and I knowing him.",
      right: "She goes to work every day and I know him.",
      noteVi: "Chủ ngữ ngôi thứ 3 số ít thêm -s/-es; động từ trạng thái (know, like, want) không chia -ing.",
    },
    examples: [
      { sentence: "He studies English for thirty minutes every morning.", phonetic: "/hiː ˈstʌdiz ˈɪŋɡlɪʃ fɔːr ˈθɜːrti ˈmɪnɪts ˈevri ˈmɔːrnɪŋ/", meaningVi: "Anh ấy học tiếng Anh 30 phút mỗi sáng." },
      { sentence: "Listen! Someone is knocking at the front door.", phonetic: "/ˈlɪsən ˈsʌmwʌn ɪz ˈnɒkɪŋ æt ðə frʌnt dɔːr/", meaningVi: "Nghe kìa! Có ai đó đang gõ cửa trước." },
      { sentence: "The train leaves Hanoi station at 7:30 AM.", phonetic: "/ðə treɪn liːvz hæˈnɔɪ ˈsteɪʃən æt ˈsevən ˈθɜːrti/", meaningVi: "Chuyến tàu rời ga Hà Nội lúc 7:30 sáng." },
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
        explanationVi: "'Understand' là động từ trạng thái (stative verb), không dùng ở thì tiếp diễn.",
      },
    ],
  },
  {
    id: "en-a2-perfect",
    languageCode: "en",
    levelTag: "A2",
    title: "Hiện tại hoàn thành (Present Perfect) với since & for",
    formula: "S + have/has + V3/ed (+ since mốc thời gian / for khoảng thời gian)",
    summaryVi:
      "Diễn tả trải nghiệm trong đời hoặc hành động bắt đầu trong quá khứ và vẫn kéo dài tới hiện tại.",
    commonMistake: {
      wrong: "I live in Ho Chi Minh City since 3 years.",
      right: "I have lived in Ho Chi Minh City for 3 years.",
      noteVi: "Dùng 'for' + khoảng thời gian (3 years) và 'since' + mốc thời gian (2023).",
    },
    examples: [
      { sentence: "We have practiced vocabulary together since January.", meaningVi: "Chúng tôi đã cùng nhau luyện từ vựng từ tháng Một." },
      { sentence: "Have you ever visited an international book fair?", meaningVi: "Bạn đã bao giờ đi hội sách quốc tế chưa?" },
      { sentence: "She has just finished her A2 mock exam.", meaningVi: "Cô ấy vừa hoàn thành bài thi thử A2." },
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
    id: "en-b1-conditionals",
    languageCode: "en",
    levelTag: "B1",
    title: "Câu điều kiện Loại 1 & Loại 2",
    formula: "Type 1: If + V(hiện tại), will + V  |  Type 2: If + V2/were, would + V",
    summaryVi:
      "Loại 1 dùng cho tình huống có thật ở hiện tại/tương lai; Loại 2 dùng cho giả định trái với thực tế hiện tại.",
    commonMistake: {
      wrong: "If I will have more time, I would learn German.",
      right: "If I had more time, I would learn German.",
      noteVi: "Trong mệnh đề 'If' không dùng 'will/would'; ở loại 2 dùng quá khứ đơn (had / were).",
    },
    examples: [
      { sentence: "If you review 15 cards daily, you will pass B1 easily.", meaningVi: "Nếu bạn ôn 15 thẻ mỗi ngày, bạn sẽ đỗ B1 dễ dàng." },
      { sentence: "If I were you, I would join the evening speaking club.", meaningVi: "Nếu tôi là bạn, tôi sẽ tham gia câu lạc bộ nói buổi tối." },
      { sentence: "She would travel to Berlin if she got the scholarship.", meaningVi: "Cô ấy sẽ tới Berlin nếu nhận được học bổng." },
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
    id: "en-b2-passive-relative",
    languageCode: "en",
    levelTag: "B2",
    title: "Mệnh đề quan hệ rút gọn & Bị động khách quan",
    formula: "V-ing (chủ động) / V3-ed (bị động)  |  It is believed that... / S is believed to...",
    summaryVi:
      "Cấu trúc ghi điểm cao trong IELTS Writing & Reading giúp câu văn súc tích và mang sắc thái học thuật.",
    commonMistake: {
      wrong: "The students studied hard passed the exam with flying colors.",
      right: "The students studying hard passed the exam with flying colors.",
      noteVi: "Rút gọn mệnh đề quan hệ mang nghĩa chủ động dùng V-ing (studying), bị động dùng V3/ed.",
    },
    examples: [
      { sentence: "The report published yesterday highlights climate risks.", meaningVi: "Báo cáo được công bố hôm qua nhấn mạnh các rủi ro khí hậu." },
      { sentence: "Spaced repetition is widely believed to boost long-term memory.", meaningVi: "Lặp ngắt quãng được tin rộng rãi là giúp tăng cường trí nhớ dài hạn." },
      { sentence: "Anyone applying for the grant must submit two references.", meaningVi: "Bất kỳ ai nộp đơn xin tài trợ phải nộp hai thư giới thiệu." },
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
    id: "en-c1-inversion",
    languageCode: "en",
    levelTag: "C1",
    title: "Đảo ngữ nhấn mạnh học thuật (Negative Inversion)",
    formula: "Not only / Rarely / Seldom / Only after + Trợ động từ + S + V",
    summaryVi:
      "Đưa trạng từ phủ định hoặc giới hạn lên đầu câu và đảo trợ động từ lên trước chủ ngữ để tạo lực nhấn chuẩn IELTS 8.0+.",
    commonMistake: {
      wrong: "Not only she speaks English, but she also masters German.",
      right: "Not only does she speak English, but she also masters German.",
      noteVi: "Sau 'Not only' đầu câu bắt buộc phải đảo trợ động từ (does/did/have/can) lên trước chủ ngữ.",
    },
    examples: [
      { sentence: "Rarely have linguists observed such rapid vocabulary evolution.", meaningVi: "Hiếm khi các nhà ngôn ngữ học quan sát thấy sự tiến hóa từ vựng nhanh như vậy." },
      { sentence: "Only after practicing daily did his pronunciation noticeably improve.", meaningVi: "Chỉ sau khi luyện tập hằng ngày, phát âm của anh ấy mới cải thiện rõ rệt." },
      { sentence: "Little did they realize how effective peer learning would become.", meaningVi: "Họ ít ngờ rằng việc học cùng bạn bè lại hiệu quả đến thế." },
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
    id: "en-c2-subjunctive",
    languageCode: "en",
    levelTag: "C2",
    title: "Cấu trúc Giả định & Nhượng bộ nâng cao (Subjunctive & Albeit)",
    formula: "insist/recommend/vital + that + S + V(nguyên thể)  |  Albeit + Adj/Phrase",
    summaryVi:
      "Dùng trong văn bản pháp lý, nghiên cứu và bài luận C2 để nêu kiến nghị trang trọng hoặc diễn đạt sự nhượng bộ tinh tế.",
    commonMistake: {
      wrong: "The committee recommended that every candidate submits a portfolio.",
      right: "The committee recommended that every candidate submit a portfolio.",
      noteVi: "Trong mệnh đề giả định sau recommend/insist/essential, động từ luôn ở dạng nguyên thể không 's'.",
    },
    examples: [
      { sentence: "It is imperative that the methodology remain completely transparent.", meaningVi: "Điều tối quan trọng là phương pháp luận phải hoàn toàn minh bạch." },
      { sentence: "Progress was steady, albeit slower than initially projected.", meaningVi: "Tiến độ diễn ra đều đặn, mặc dù chậm hơn dự kiến ban đầu." },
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

  // ==================== CHINESE HSK 1 -> HSK 6 ====================
  {
    id: "zh-hsk1-shi-de",
    languageCode: "zh",
    levelTag: "HSK 1",
    title: "Cấu trúc 是 (shì), 的 (de) & Câu hỏi 吗 (ma)",
    formula: "A + 是 + B  |  Định ngữ + 的 + Danh từ  |  Câu trần thuật + 吗？",
    summaryVi:
      "Ba nền tảng quan trọng nhất của HSK 1 để giới thiệu bản thân, sở hữu và đặt câu hỏi Có/Không.",
    commonMistake: {
      wrong: "我的是老师。(dư 的) / 你是很高。(dùng 是 trước tính từ)",
      right: "我是老师。 / 你很高。",
      noteVi: "Trước tính từ dùng phó từ mức độ 很 (hěn), không dùng 是.",
    },
    examples: [
      { sentence: "我是越南学生，我在学习汉语。", phonetic: "Wǒ shì Yuènán xuéshēng, wǒ zài xuéxí Hànyǔ.", meaningVi: "Tôi là sinh viên Việt Nam, tôi đang học tiếng Hán." },
      { sentence: "这是我的中文词典。", phonetic: "Zhè shì wǒ de Zhōngwén cídiǎn.", meaningVi: "Đây là cuốn từ điển tiếng Trung của tôi." },
      { sentence: "你明天有空吗？", phonetic: "Nǐ míngtiān yǒu kòng ma?", meaningVi: "Ngày mai bạn có rảnh không?" },
    ],
    quiz: [
      {
        question: "Chọn câu đúng cho nghĩa 'Hôm nay thời tiết rất tốt':",
        options: ["今天天气是很好。", "今天天气很好。", "今天很好天气。", "今天天气的很好。"],
        correctIndex: 1,
        explanationVi: "Tính từ làm vị ngữ trong tiếng Trung dùng trực tiếp với 很 (今天天气很好), không thêm 是.",
      },
    ],
  },
  {
    id: "zh-hsk2-le-guo",
    languageCode: "zh",
    levelTag: "HSK 2",
    title: "Trợ từ động thái 了 (le) & 过 (guo)",
    formula: "S + V + 了 + O (đã hoàn thành)  |  S + V + 过 + O (đã từng trải qua)",
    summaryVi:
      "Phân biệt rạch ròi giữa hành động đã xảy ra/hoàn tất (了) và trải nghiệm từng có trong quá khứ (过).",
    commonMistake: {
      wrong: "我没去了北京。",
      right: "我没去北京。 / 我没去过北京。",
      noteVi: "Câu phủ định với 没 (méi) tuyệt đối KHÔNG giữ 了 ở sau động từ!",
    },
    examples: [
      { sentence: "我昨天买了一本汉字练习册。", phonetic: "Wǒ zuótiān mǎi le yī běn Hànzì liànxícè.", meaningVi: "Hôm qua tôi đã mua một quyển vở tập viết chữ Hán." },
      { sentence: "你去过上海吗？", phonetic: "Nǐ qù guo Shànghǎi ma?", meaningVi: "Bạn đã từng đi Thượng Hải chưa?" },
      { sentence: "我没吃早饭，现在很饿。", phonetic: "Wǒ méi chī zǎofàn, xiànzài hěn è.", meaningVi: "Tôi chưa ăn sáng, giờ đói quá." },
    ],
    quiz: [
      {
        question: "Dịch đúng câu 'Tôi chưa từng xem bộ phim này':",
        options: ["我没看了这部电影。", "我没看过这部电影。", "我不看过这部电影。", "我看没过这部电影。"],
        correctIndex: 1,
        explanationVi: "Phủ định trải nghiệm dùng '没 + V + 过' → 我没看过这部电影.",
      },
    ],
  },
  {
    id: "zh-hsk3-ba",
    languageCode: "zh",
    levelTag: "HSK 3",
    title: "Câu chữ 把 (bǎ) — Xử lý & Dịch chuyển đối tượng",
    formula: "S + 把 + Tân ngữ xác định + Động từ + Thành phần khác (了/完/到/在...)",
    summaryVi:
      "Nhấn mạnh tác động khiến đối tượng thay đổi vị trí hoặc trạng thái. Cực kỳ hay xuất hiện trong đề HSK 3–4.",
    commonMistake: {
      wrong: "我把作业写。(thiếu bổ ngữ kết quả sau động từ)",
      right: "我把作业写完了。",
      noteVi: "Động từ trong câu chữ 把 không được đứng trơ một mình; phải kèm 完, 好, 给, 在 hoặc 了.",
    },
    examples: [
      { sentence: "请把你的护照放在桌子上。", phonetic: "Qǐng bǎ nǐ de hùzhào fàng zài zhuōzi shàng.", meaningVi: "Xin hãy đặt hộ chiếu của bạn lên bàn." },
      { sentence: "他把今天的生词都记住了。", phonetic: "Tā bǎ jīntiān de shēngcí dōu jìzhù le.", meaningVi: "Anh ấy đã nhớ hết từ mới hôm nay rồi." },
      { sentence: "别忘了把门关上。", phonetic: "Bié wàng le bǎ mén guānshàng.", meaningVi: "Đừng quên đóng cửa lại nhé." },
    ],
    quiz: [
      {
        question: "Chọn câu dùng chữ 把 chuẩn ngữ pháp HSK 3:",
        options: ["我把书看。", "我把那本书看完了。", "我把一本书买。", "我没把知道这件事。"],
        correctIndex: 1,
        explanationVi: "Tân ngữ xác định (那本书) + động từ có bổ ngữ kết quả (看完了).",
      },
    ],
  },
  {
    id: "zh-hsk4-suiran-budan",
    languageCode: "zh",
    levelTag: "HSK 4",
    title: "Cặp liên từ ghép: 不仅…而且… / 尽管…还是…",
    formula: "不仅 (bùjǐn)… 而且 (érqiě)…  |  尽管 (jǐnguǎn)… 还是 (háishi)…",
    summaryVi:
      "Nâng cấp khả năng diễn đạt câu ghép tăng tiến và nhượng bộ chuẩn HSK 4 đọc hiểu & sắp xếp câu.",
    commonMistake: {
      wrong: "不仅他会说汉语，而且会写汉字。(đặt chủ ngữ sai khi cùng 1 chủ ngữ)",
      right: "他不仅会说汉语，而且会写汉字。",
      noteVi: "Khi 2 vế cùng chung chủ ngữ, chủ ngữ đứng TRƯỚC 不仅.",
    },
    examples: [
      { sentence: "这个方法不仅省时间，而且效果非常好。", phonetic: "Zhège fāngfǎ bùjǐn shěng shíjiān, érqiě xiàoguǒ fēicháng hǎo.", meaningVi: "Phương pháp này không chỉ tiết kiệm thời gian mà hiệu quả còn rất tốt." },
      { sentence: "尽管下着大雨，大家还是按时到了。", phonetic: "Jǐnguǎn xiàzhe dàyǔ, dàjiā háishi ànshí dào le.", meaningVi: "Dù trời đang mưa to, mọi người vẫn đến đúng giờ." },
      { sentence: "只要每天坚持复习，就一定能通过HSK。", phonetic: "Zhǐyào měitiān jiānchí fùxí, jiù yīdìng néng tōngguò HSK.", meaningVi: "Chỉ cần kiên trì ôn tập mỗi ngày thì nhất định sẽ đỗ HSK." },
    ],
    quiz: [
      {
        question: "Điền cặp liên từ đúng: '___ 遇到很多困难，他 ___ 没有放弃。'",
        options: ["不仅 … 而且", "尽管 … 还是", "只要 … 就", "因为 … 可是"],
        correctIndex: 1,
        explanationVi: "Hai vế mang nghĩa nhượng bộ 'Mặc dù gặp nhiều khó khăn, anh ấy vẫn không bỏ cuộc' → 尽管…还是…",
      },
    ],
  },
  {
    id: "zh-hsk5-zhiyu-yiji",
    languageCode: "zh",
    levelTag: "HSK 5",
    title: "Cấu trúc văn viết HSK 5: 与其…不如… & 既然…就…",
    formula: "与其 A，不如 B (thà B còn hơn A)  |  既然 A，就 B (đã A rồi thì B)",
    summaryVi:
      "Cấu trúc lập luận sắc bén dùng nhiều trong phần đọc hiểu báo chí và viết đoạn văn HSK 5.",
    commonMistake: {
      wrong: "与其去旅游，不如呆在家里 (nhầm vế ưu tiên)",
      right: "与其盲目刷题，不如先整理错题本。",
      noteVi: "Vế sau 不如 mới là phương án người nói KHUYÊN CHỌN.",
    },
    examples: [
      { sentence: "与其抱怨时间不够，不如制定合理的计划。", phonetic: "Yǔqí bàoyuàn shíjiān bùgòu, bùrú zhìdìng hélǐ de jìhuà.", meaningVi: "Thà lập kế hoạch hợp lý còn hơn là phàn nàn không đủ thời gian." },
      { sentence: "既然你已经决定了，我们就全力支持你。", phonetic: "Jìrán nǐ yǐjīng juédìng le, wǒmen jiù quánlì zhīchí nǐ.", meaningVi: "Nếu bạn đã quyết định rồi thì chúng tôi sẽ ủng hộ hết mình." },
      { sentence: "随着科技的发展，远程办公越来越普遍。", phonetic: "Suízhe kējì de fāzhǎn, yuǎnchéng bàngōng yuèláiyuè pǔbiàn.", meaningVi: "Cùng với sự phát triển của công nghệ, làm việc từ xa ngày càng phổ biến." },
    ],
    quiz: [
      {
        question: "Chọn nghĩa đúng của câu: '与其买贵的，不如买适合自己的。'",
        options: ["Mua đồ đắt tốt hơn đồ hợp mình", "Thà mua đồ hợp với mình còn hơn mua đồ đắt", "Vừa mua đồ đắt vừa mua đồ hợp", "Vì đồ đắt nên không mua"],
        correctIndex: 1,
        explanationVi: "与其 A，不如 B = Thà B còn hơn A.",
      },
    ],
  },
  {
    id: "zh-hsk6-chengyu",
    languageCode: "zh",
    levelTag: "HSK 6",
    title: "Cấu trúc câu văn học thuật & Thành ngữ 4 chữ (成语)",
    formula: "宁可 A，也不 B  |  无非是…  |  Thành ngữ 4 chữ làm vị ngữ/trạng ngữ",
    summaryVi:
      "Làm chủ sắc thái trang trọng, rút gọn ý chính khi làm bài tóm tắt 400 chữ của HSK 6.",
    commonMistake: {
      wrong: "他学习很半途而废。(dùng 很 trước thành ngữ đã mang nghĩa hoàn chỉnh)",
      right: "做任何事都不能半途而废。",
      noteVi: "Đa số thành ngữ động từ không đi kèm 很; dùng làm vị ngữ hoặc định ngữ trực tiếp.",
    },
    examples: [
      { sentence: "学外语贵在持之以恒，切忌半途而废。", phonetic: "Xué wàiyǔ guì zài chízhīyǐhéng, qièjì bàntú'érfèi.", meaningVi: "Học ngoại ngữ quý ở sự kiên trì bền bỉ, tuyệt đối tránh bỏ cuộc giữa chừng." },
      { sentence: "他宁可多花一倍的时间，也要把细节做到极致。", phonetic: "Tā nìngkě duō huā yībèi de shíjiān, yě yào bǎ xìjié zuò dào jízhì.", meaningVi: "Anh ấy thà bỏ gấp đôi thời gian chứ nhất quyết làm chi tiết thật hoàn hảo." },
      { sentence: "这个问题归根结底无非是沟通不足造成的。", phonetic: "Zhège wèntí guīgēnjiédǐ wúfēi shì gōutōng bùzú zàochéng de.", meaningVi: "Suy cho cùng vấn đề này chẳng qua do thiếu giao tiếp gây ra." },
    ],
    quiz: [
      {
        question: "Thành ngữ '循序渐进 (xúnxù jiànjìn)' có nghĩa là gì?",
        options: ["Bỏ cuộc giữa chừng", "Tiến bước tuần tự theo trình tự", "Nói một đằng làm một nẻo", "Một công đôi việc"],
        correctIndex: 1,
        explanationVi: "循序渐进 = tuần tự tiệm tiến, học từng bước vững chắc từ dễ đến khó.",
      },
    ],
  },

  // ==================== KOREAN TOPIK 1 -> TOPIK 6 ====================
  {
    id: "ko-topik1-particles",
    languageCode: "ko",
    levelTag: "TOPIK 1",
    title: "Tiểu từ chủ đề 은/는, chủ ngữ 이/가 & đuôi -아/어요",
    formula: "Danh từ + 은/는 (chủ đề)  |  이/가 (chủ ngữ)  |  Động/Tính từ + 아/어요",
    summaryVi:
      "Nắm chắc quy tắc có patchim (phụ âm cuối) hay không patchim để ghép tiểu từ và chia đuôi câu lịch sự thân mật.",
    commonMistake: {
      wrong: "저는 학생가 입니다. (ghép sai patchim)",
      right: "저는 학생입니다. / 이름이 민수예요.",
      noteVi: "Có patchim dùng 은/이/을; không patchim dùng 는/가/를.",
    },
    examples: [
      { sentence: "저는 매일 아침 한국어를 공부해요.", phonetic: "Jeoneun maeil achim Hangugeoreul gongbuhaeyo.", meaningVi: "Tôi học tiếng Hàn mỗi buổi sáng." },
      { sentence: "오늘 날씨가 정말 좋아요.", phonetic: "Oneul nalssiga jeongmal joayo.", meaningVi: "Thời tiết hôm nay thật sự rất đẹp." },
      { sentence: "카페에서 친구를 만나요.", phonetic: "Kapeeseo chingureul mannayo.", meaningVi: "Tôi gặp bạn ở quán cà phê." },
    ],
    quiz: [
      {
        question: "Chọn tiểu từ đúng: '책___ 책상 위에 있어요.' (Quyển sách ở trên bàn)",
        options: ["가", "이", "를", "는 (sai patchim)"],
        correctIndex: 1,
        explanationVi: "책 có patchim ㄱ nên đi với tiểu từ chủ ngữ 이 (책이).",
      },
    ],
  },
  {
    id: "ko-topik2-connectives",
    languageCode: "ko",
    levelTag: "TOPIK 2",
    title: "Liên kết nguyên nhân -아/어서 vs -(으)니까",
    formula: "V/A + 아/어서 (nguyên nhân tự nhiên)  |  V/A + (으)니까 (rủ rê/mệnh lệnh)",
    summaryVi:
      "Hai cấu trúc chỉ nguyên nhân phổ biến nhất TOPIK I nhưng có quy tắc khác nhau rõ rệt ở vế sau.",
    commonMistake: {
      wrong: "비가 와서 우산을 가져가세요. (không dùng -아/어서 với câu mệnh lệnh)",
      right: "비가 오니까 우산을 가져가세요.",
      noteVi: "Khi vế sau là câu mệnh lệnh (-세요) hoặc rủ rê (-읍시다), BẮT BUỘC dùng -(으)니까!",
    },
    examples: [
      { sentence: "시간이 없어서 택시를 탔어요.", phonetic: "Sigani eopseoseo taeksireul tasseoyo.", meaningVi: "Vì không có thời gian nên tôi đã đi taxi." },
      { sentence: "날씨가 추우니까 따뜻한 옷을 입으세요.", phonetic: "Nalssiga chuunikka ttatteuthan oseul ibeuseyo.", meaningVi: "Vì trời lạnh nên bạn hãy mặc áo ấm nhé." },
      { sentence: "한국 음식을 좋아해서 자주 만들어요.", phonetic: "Hanguk eumsigeul joahaeseo jaju mandeureoyo.", meaningVi: "Vì thích món Hàn nên tôi hay tự nấu." },
    ],
    quiz: [
      {
        question: "Điền vào chỗ trống: '내일 시험이 ___ 오늘 일찍 자세요.'",
        options: ["있어서", "있으니까", "있지만", "있고"],
        correctIndex: 1,
        explanationVi: "Vế sau là câu mệnh lệnh '자세요' (hãy ngủ sớm) → phải dùng '있으니까'.",
      },
    ],
  },
  {
    id: "ko-topik3-indirect",
    languageCode: "ko",
    levelTag: "TOPIK 3",
    title: "Câu gián tiếp (간접화법): -다고 / -(으)라고 / -자고 하다",
    formula: "Trần thuật: -ㄴ/는다고 하다  |  Mệnh lệnh: -(으)라고 하다  |  Rủ rê: -자고 하다",
    summaryVi:
      "Chìa khóa đọc hiểu tin tức và hội thoại TOPIK II cấp 3–4 khi tường thuật lại lời người khác.",
    commonMistake: {
      wrong: "친구가 내일 만나다고 했어요.",
      right: "친구가 내일 만나자고 했어요.",
      noteVi: "Động từ hành động ở câu trần thuật dùng -ㄴ/는다고; câu rủ rê dùng -자고.",
    },
    examples: [
      { sentence: "선생님께서 단어를 매일 복습하라고 하셨어요.", phonetic: "Seonsaengnimkkeseo daneoreul maeil bokseupharago hasyeosseoyo.", meaningVi: "Thầy giáo bảo hãy ôn từ vựng mỗi ngày." },
      { sentence: "일기예보에서 내일 눈이 온다고 했어요.", phonetic: "Ilgiyeboeseo naeil nuni ondago haesseoyo.", meaningVi: "Dự báo thời tiết nói ngày mai sẽ có tuyết rơi." },
      { sentence: "민수가 주말에 같이 공부하자고 했어요.", phonetic: "Minsuga jumare gachi gongbuhajago haesseoyo.", meaningVi: "Minsu rủ cuối tuần cùng nhau học bài." },
    ],
    quiz: [
      {
        question: "Tường thuật lời rủ rê 'Cùng đi ăn cơm nhé':",
        options: ["밥을 먹자고 했어요", "밥을 먹으라고 했어요", "밥을 먹냐고 했어요", "밥을 먹는다고 했어요"],
        correctIndex: 0,
        explanationVi: "Câu rủ rê tường thuật dùng '-자고 하다'.",
      },
    ],
  },
  {
    id: "ko-topik4-written",
    languageCode: "ko",
    levelTag: "TOPIK 4",
    title: "Văn phong viết TOPIK II (한다체) & -(으)ㅁ에 따라",
    formula: "Động từ + ㄴ/는다  |  Tính từ + 다  |  N + 에 따라 (tùy theo / kéo theo)",
    summaryVi:
      "Bắt buộc phải dùng đuôi văn viết -ㄴ/는다 trong bài viết câu 53–54 của kỳ thi TOPIK II.",
    commonMistake: {
      wrong: "스마트폰 사용자가 증가해요. (dùng văn nói trong bài thi viết TOPIK 53)",
      right: "스마트폰 사용자가 급격히 증가하고 있다.",
      noteVi: "Trong TOPIK 53–54 luôn thống nhất đuôi -다 / -ㄴ다 / -는다, không dùng -요.",
    },
    examples: [
      { sentence: "기술의 발전에 따라 생활 방식이 크게 달라졌다.", phonetic: "Gisurui baljeone ttara saenghwal bangsigi keuge dallajyeotda.", meaningVi: "Cùng với sự phát triển công nghệ, lối sống đã thay đổi lớn." },
      { sentence: "온라인 교육 시장이 매년 꾸준히 성장하고 있다.", phonetic: "Onlain gyoyuk sijangi maenyeon kkujunhi seongjanghago itda.", meaningVi: "Thị trường giáo dục trực tuyến tăng trưởng đều đặn hằng năm." },
      { sentence: "조사 결과에 따르면 응답자의 70%가 찬성했다.", phonetic: "Josa gyeolgwae ttareumyeon eungdapjaui 70%ga chanseonghaetda.", meaningVi: "Theo kết quả khảo sát, 70% người trả lời đã tán thành." },
    ],
    quiz: [
      {
        question: "Câu nào đúng văn phong viết chuẩn cho bài TOPIK Câu 53?",
        options: ["외국어 학습자가 늘어나고 있어요.", "외국어 학습자가 늘어나고 있다.", "외국어 학습자가 늘어나요.", "외국어 학습자가 늘어났습니까?"],
        correctIndex: 1,
        explanationVi: "Bài viết TOPIK 53–54 yêu cầu văn phong viết trang trọng kết thúc bằng -다.",
      },
    ],
  },
  {
    id: "ko-topik5-advanced",
    languageCode: "ko",
    levelTag: "TOPIK 5",
    title: "Ngữ pháp lập luận cao cấp: -는 반면에 & -(으)ㄹ 뿐만 아니라",
    formula: "A -는 반면에 B (trái lại)  |  A -(으)ㄹ 뿐만 아니라 B (không chỉ A mà còn B)",
    summaryVi:
      "Cặp cấu trúc đối lập và bổ sung cực kỳ hữu ích để đạt điểm cao trong bài nghị luận TOPIK 54.",
    commonMistake: {
      wrong: "장점이 있는 반면에 장점도 많다. (hai vế không đối lập)",
      right: "재택근무는 시간을 절약할 수 있는 반면에 소통이 어려울 수 있다.",
      noteVi: "-는 반면에 bắt buộc nối 2 vế mang tính đối lập (ưu điểm ↔ nhược điểm).",
    },
    examples: [
      { sentence: "독서는 지식을 넓혀 줄 뿐만 아니라 사고력도 키워 준다.", phonetic: "Dokseoneun jisigeul neolpyeo jul ppunman anira sagoryeokdo kiwo junda.", meaningVi: "Đọc sách không chỉ mở rộng tri thức mà còn rèn tư duy." },
      { sentence: "도시 생활은 편리한 반면에 생활비가 매우 높다.", phonetic: "Dosi saenghwareun pyeollihan banmyeone saenghwalbiga maeu nopda.", meaningVi: "Cuộc sống thành thị tiện lợi, trái lại chi phí sinh hoạt rất cao." },
      { sentence: "환경 보호를 위해 개인의 노력뿐만 아니라 제도적 지원이 필요하다.", phonetic: "Hwangyeong bohoreul wihae gaeinui noryeokppunman anira jedojeok jiwoni piryohada.", meaningVi: "Để bảo vệ môi trường, không chỉ cần nỗ lực cá nhân mà còn cần hỗ trợ chính sách." },
    ],
    quiz: [
      {
        question: "Chọn cấu trúc nối phù hợp cho 2 vế đối lập (nhanh nhưng đắt):",
        options: ["-는 반면에", "-기 때문에", "-(으)ㄹ 뿐만 아니라", "-도록"],
        correctIndex: 0,
        explanationVi: "'-는 반면에' diễn tả sự tương phản giữa hai đặc điểm đối lập.",
      },
    ],
  },
  {
    id: "ko-topik6-formal",
    languageCode: "ko",
    levelTag: "TOPIK 6",
    title: "Ngữ pháp học thuật TOPIK 6: -기 마련이다 & -지 않을 수 없다",
    formula: "V/A + 기 마련이다 (tất yếu là)  |  V/A + 지 않을 수 없다 (không thể không)",
    summaryVi:
      "Thể hiện lập luận chặt chẽ, sắc thái bản xứ cao cấp cho bài luận và đọc hiểu xã luận TOPIK 6.",
    commonMistake: {
      wrong: "노력하면 성공하기 마련이었다 (nhầm thì quy luật chung)",
      right: "꾸준히 노력하면 결국 결실을 맺기 마련이다.",
      noteVi: "-기 마련이다 diễn tả quy luật tất yếu nên thường chia ở thì hiện tại.",
    },
    examples: [
      { sentence: "어떤 제도든 시간이 지나면 보완이 필요하기 마련이다.", phonetic: "Eotteon jedodeun sigani jinamyeon bowani piryohagi maryeonida.", meaningVi: "Bất kỳ chính sách nào theo thời gian cũng tất yếu cần được bổ sung." },
      { sentence: "그 연구 결과를 보고 놀라지 않을 수 없었다.", phonetic: "Geu yeongu gyeolgwareul bogo nollaji aneul su eopseotda.", meaningVi: "Nhìn thấy kết quả nghiên cứu đó, tôi không thể không ngạc nhiên." },
      { sentence: "언어는 문화와 밀접하게 연결되어 있다고 해도 과언이 아니다.", phonetic: "Eoneoneun munhwawa miljeophage yeongyeoldoeeo itdago haedo gwaeoni anida.", meaningVi: "Nói ngôn ngữ gắn bó mật thiết với văn hóa cũng không hề quá lời." },
    ],
    quiz: [
      {
        question: "Cấu trúc '-(으)ㄹ 수밖에 없다 / -지 않을 수 없다' diễn tả sắc thái gì?",
        options: ["Sự lựa chọn tùy ý", "Không còn cách nào khác / Không thể không", "Giả định không có thật", "Mục đích tương lai"],
        correctIndex: 1,
        explanationVi: "Cả hai cấu trúc đều diễn tả điều tất yếu không thể tránh khỏi ('không thể không').",
      },
    ],
  },

  // ==================== GERMAN A1 -> C2 ====================
  {
    id: "de-a1-articles",
    languageCode: "de",
    levelTag: "A1",
    title: "Giống danh từ (der / die / das) & Vị trí động từ V2",
    formula: "der (đực) · die (cái/số nhiều) · das (trung)  |  Động từ chia luôn đứng VỊ TRÍ SỐ 2",
    summaryVi:
      "Quy tắc vàng của tiếng Đức: mọi danh từ đều viết hoa và có giống; trong câu trần thuật, động từ chia luôn nằm ở vị trí số 2.",
    commonMistake: {
      wrong: "Heute ich lerne Deutsch. (đặt động từ ở vị trí số 3)",
      right: "Heute lerne ich Deutsch.",
      noteVi: "Khi đưa trạng ngữ thời gian 'Heute' lên đầu câu (vị trí 1), động từ 'lerne' phải đứng ngay vị trí 2!",
    },
    examples: [
      { sentence: "Morgen fahre ich mit dem Zug nach München.", phonetic: "/ˈmɔʁɡn̩ ˈfaːʁə ɪç mɪt deːm tsuːk naːx ˈmʏnçn̩/", meaningVi: "Ngày mai tôi đi tàu tới Munich." },
      { sentence: "Die Übung ist einfach, aber der Text ist lang.", phonetic: "/diː ˈyːbʊŋ ɪst ˈaɪ̯nfax ˈaːbɐ deːɐ̯ tɛkst ɪst laŋ/", meaningVi: "Bài tập thì dễ, nhưng đoạn văn thì dài." },
      { sentence: "Das Wörterbuch liegt auf dem Tisch.", phonetic: "/das ˈvœʁtɐbuːx liːkt aʊ̯f deːm tɪʃ/", meaningVi: "Quyển từ điển nằm ở trên bàn." },
    ],
    quiz: [
      {
        question: "Sắp xếp đúng trật tự câu tiếng Đức (V2): 'Am Abend / wir / zusammen / lernen'",
        options: ["Am Abend wir lernen zusammen.", "Am Abend lernen wir zusammen.", "Wir am Abend lernen zusammen.", "Lernen am Abend wir zusammen."],
        correctIndex: 1,
        explanationVi: "Trạng ngữ 'Am Abend' ở vị trí 1 → động từ chia 'lernen' phải đứng ở vị trí 2.",
      },
    ],
  },
  {
    id: "de-a2-perfekt",
    languageCode: "de",
    levelTag: "A2",
    title: "Thì Quá khứ hội thoại (Perfekt) với haben & sein",
    formula: "S + haben/sein (vị trí 2) + ... + Partizip II (cuối câu)",
    summaryVi:
      "Thì quá khứ quan trọng nhất trong giao tiếp hằng ngày ở Đức. Dùng 'sein' cho động từ di chuyển/chuyển trạng thái, còn lại dùng 'haben'.",
    commonMistake: {
      wrong: "Ich habe nach Berlin gefahren.",
      right: "Ich bin nach Berlin gefahren.",
      noteVi: "'fahren' (đi xe), 'gehen' (đi bộ), 'fliegen' (bay) là động từ di chuyển → dùng trợ động từ 'sein'!",
    },
    examples: [
      { sentence: "Gestern habe ich zwanzig neue Wörter gelernt.", meaningVi: "Hôm qua tôi đã học 20 từ mới." },
      { sentence: "Am Wochenende sind wir an den See gefahren.", meaningVi: "Cuối tuần chúng tôi đã đi ra hồ." },
      { sentence: "Hast du die E-Mail schon geschrieben?", meaningVi: "Bạn đã viết xong email chưa?" },
    ],
    quiz: [
      {
        question: "Chọn trợ động từ đúng: 'Letztes Jahr ___ sie nach Deutschland geflogen.'",
        options: ["hat", "ist", "war", "wird"],
        correctIndex: 1,
        explanationVi: "'fliegen' là động từ chỉ sự di chuyển từ A đến B → chia Perfekt với 'sein' (ist geflogen).",
      },
    ],
  },
  {
    id: "de-b1-nebensatz",
    languageCode: "de",
    levelTag: "B1",
    title: "Mệnh đề phụ (Nebensatz) với weil, dass, obwohl",
    formula: "Hauptsatz, + weil / dass / obwohl + S + ... + Động từ chia (CUỐI CÂU)",
    summaryVi:
      "Trọng tâm thi Goethe B1: sau các liên từ phụ thuộc (weil, dass, obwohl, wenn), động từ chia bị đẩy xuống tận cuối mệnh đề.",
    commonMistake: {
      wrong: "Ich lerne Deutsch, weil ich will in Berlin arbeiten.",
      right: "Ich lerne Deutsch, weil ich in Berlin arbeiten will.",
      noteVi: "Trong mệnh đề 'weil', động từ chia (will) phải đứng cuối cùng sau động từ nguyên thể (arbeiten)!",
    },
    examples: [
      { sentence: "Ich freue mich, dass wir zusammen für B1 üben.", meaningVi: "Tôi rất vui vì chúng ta cùng nhau luyện thi B1." },
      { sentence: "Obwohl es stark regnet, geht er spazieren.", meaningVi: "Mặc dù trời mưa to, anh ấy vẫn đi dạo." },
      { sentence: "Sie macht jeden Tag Pausen, damit sie konzentriert bleibt.", meaningVi: "Cô ấy nghỉ ngắn mỗi ngày để giữ được sự tập trung." },
    ],
    quiz: [
      {
        question: "Chọn câu đúng chuẩn Goethe B1:",
        options: ["Er kommt nicht, weil er ist krank.", "Er kommt nicht, weil er krank ist.", "Er kommt nicht, weil krank er ist.", "Er nicht kommt, weil er krank ist."],
        correctIndex: 1,
        explanationVi: "Sau 'weil', động từ chia 'ist' đứng cuối mệnh đề phụ.",
      },
    ],
  },
  {
    id: "de-b2-konjunktiv2",
    languageCode: "de",
    levelTag: "B2",
    title: "Thức Giả định Konjunktiv II & Lời yêu cầu lịch sự",
    formula: "würde + Infinitiv  |  hätte / wäre / könnte / sollte",
    summaryVi:
      "Dùng để đưa ra đề xuất lịch sự nơi công sở Đức, bày tỏ mong ước hoặc câu điều kiện giả định.",
    commonMistake: {
      wrong: "Wenn ich mehr Zeit würde haben, würde ich öfter lesen.",
      right: "Wenn ich mehr Zeit hätte, würde ich öfter lesen.",
      noteVi: "Với haben/sein/modal verbs, luôn dùng trực tiếp hätte, wäre, könnte thay vì 'würde haben'.",
    },
    examples: [
      { sentence: "Könnten Sie mir bitte die Unterlagen bis Freitag schicken?", meaningVi: "Ông/Bà có thể gửi giúp tôi tài liệu trước thứ Sáu được không ạ?" },
      { sentence: "An deiner Stelle würde ich die Prüfung im Herbst ablegen.", meaningVi: "Ở vị trí của bạn, tôi sẽ thi vào mùa thu." },
      { sentence: "Es wäre sinnvoll, das Projekt in drei Phasen aufzuteilen.", meaningVi: "Sẽ rất hợp lý nếu chia dự án thành ba giai đoạn." },
    ],
    quiz: [
      {
        question: "Hoàn thành câu điều kiện lịch sự B2: 'Wenn ich ein Auto ___, würde ich dich abholen.'",
        options: ["habe", "hätte", "hatte", "würde haben"],
        correctIndex: 1,
        explanationVi: "Konjunktiv II của 'haben' là 'hätte'.",
      },
    ],
  },
  {
    id: "de-c1-nominalisierung",
    languageCode: "de",
    levelTag: "C1",
    title: "Danh từ hóa học thuật (Nominalisierung) & Bị động nâng cao",
    formula: "weil es regnet → wegen des Regens  |  lässt sich + Infinitiv (có thể được)",
    summaryVi:
      "Kỹ thuật then chốt của TestDaF & Goethe C1 giúp biến câu văn hội thoại thành văn phong báo cáo, khoa học súc tích.",
    commonMistake: {
      wrong: "Wegen dem schlechten Wetter (văn nói) trong bài luận C1",
      right: "Wegen des schlechten Wetters wurde die Veranstaltung verschoben.",
      noteVi: "Trong văn viết C1, 'wegen / trotz / während' đi với cách Genitiv (des / der).",
    },
    examples: [
      { sentence: "Trotz der hohen Kosten lässt sich dieses Konzept langfristig umsetzen.", meaningVi: "Bất chấp chi phí cao, mô hình này vẫn có thể triển khai dài hạn." },
      { sentence: "Durch die kontinuierliche Förderung steigen die Erfolgschancen.", meaningVi: "Nhờ sự bồi dưỡng liên tục, cơ hội thành công tăng lên." },
      { sentence: "Diese Entwicklung ist auf den demografischen Wandel zurückzuführen.", meaningVi: "Xu hướng này bắt nguồn từ sự biến đổi nhân khẩu học." },
    ],
    quiz: [
      {
        question: "Cấu trúc 'Das Problem lässt sich schnell lösen' tương đương nghĩa với:",
        options: ["Das Problem muss gelöst werden", "Das Problem kann schnell gelöst werden", "Das Problem wird nicht gelöst", "Jemand lässt das Problem liegen"],
        correctIndex: 1,
        explanationVi: "'sich lassen + Infinitiv' là dạng bị động thay thế mang nghĩa 'có thể được làm gì' (kann gelöst werden).",
      },
    ],
  },
  {
    id: "de-c2-partizipialattribut",
    languageCode: "de",
    levelTag: "C2",
    title: "Định ngữ phân từ mở rộng (Erweiterte Partizipialattribute)",
    formula: "Artikel + [cụm bổ nghĩa] + Partizip I (-end) / Partizip II + Danh từ",
    summaryVi:
      "Cấu trúc đặc trưng của báo chí Đức (FAZ, Die Zeit) và đề thi Goethe C2 GDS, nén cả mệnh đề quan hệ vào trước danh từ.",
    commonMistake: {
      wrong: "Die gestern veröffentlichte Studie hat überraschenden Ergebnissen.",
      right: "Die gestern von Forschern veröffentlichte Studie liefert überzeugende Ergebnisse.",
      noteVi: "Chia đuôi tính từ của phân từ theo giống & cách của danh từ đứng cuối cụm.",
    },
    examples: [
      { sentence: "Die weltweit rasant wachsende Nachfrage erfordert nachhaltige Lösungen.", meaningVi: "Nhu cầu đang tăng nhanh trên toàn cầu đòi hỏi những giải pháp bền vững." },
      { sentence: "Der im letzten Jahrzehnt deutlich gesunkene Energieverbrauch ist ermutigend.", meaningVi: "Mức tiêu thụ năng lượng đã giảm rõ rệt trong thập kỷ qua thật đáng khích lệ." },
      { sentence: "Eine nicht zu unterschätzende Herausforderung bleibt die Fachkräftesicherung.", meaningVi: "Một thách thức không thể xem nhẹ vẫn là việc đảm bảo nguồn nhân lực tay nghề." },
    ],
    quiz: [
      {
        question: "'Ein nicht zu unterschätzendes Risiko' mang nghĩa chuẩn là:",
        options: ["Một rủi ro đã bị bỏ qua", "Một rủi ro không thể/không nên đánh giá thấp", "Một rủi ro không tồn tại", "Một rủi ro dễ xử lý"],
        correctIndex: 1,
        explanationVi: "Gerundiv 'zu + Partizip I' (zu unterschätzend) mang nghĩa bị động kèm khả năng/nghĩa vụ ('không nên bị đánh giá thấp').",
      },
    ],
  },
];
