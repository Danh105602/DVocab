import type { GrammarLesson } from "./types";

export const ZH_GRAMMAR_LESSONS: GrammarLesson[] = [
  // ==================== CHINESE HSK 1 (6 CHUYÊN ĐỀ) ====================
  {
    id: "zh-hsk1-order",
    languageCode: "zh",
    levelTag: "HSK 1",
    category: "Trật tự câu & Cơ bản",
    title: "Trật tự câu (Chủ + Thời gian + Nơi chốn + Động từ) & Câu chữ 是",
    formula: "S + Thời gian + 在 Nơi chốn + V + O  |  A + 是 / 不是 + B",
    summaryVi:
      "Khác với tiếng Việt đặt thời gian và địa điểm ở cuối câu, tiếng Trung luôn đặt Thời gian và '在 + Nơi chốn' TRƯỚC động từ chính.",
    subPoints: [
      { rule: "Trong câu tính từ KHÔNG dùng 是", noteVi: "我很高兴 (Tôi rất vui — KHÔNG nói 我是很高兴)." },
      { rule: "Thời gian có thể đứng trước hoặc ngay sau Chủ ngữ", noteVi: "今天我在家学习 / 我今天在家学习 đều đúng." },
    ],
    commonMistake: {
      wrong: "我学习汉语在学校今天。",
      right: "我今天在学校学习汉语。",
      noteVi: "Luôn đưa thời gian (今天) và nơi chốn (在学校) lên TRƯỚC động từ (学习).",
    },
    examples: [
      { sentence: "我每天晚上八点在房间里听音乐。", phonetic: "Wǒ měitiān wǎnshang bā diǎn zài fángjiān lǐ tīng yīnyuè.", meaningVi: "Mỗi tối 8 giờ tôi nghe nhạc trong phòng." },
      { sentence: "她不是老师，她是医生。", phonetic: "Tā bú shì lǎoshī, tā shì yīshēng.", meaningVi: "Cô ấy không phải giáo viên, cô ấy là bác sĩ." },
    ],
    quiz: [
      {
        question: "Chọn câu sắp xếp đúng chuẩn ngữ pháp tiếng Trung:",
        options: ["我明天喝咖啡在咖啡馆。", "明天我在咖啡馆喝咖啡。", "在咖啡馆明天我喝咖啡。", "我喝咖啡明天在咖啡馆。"],
        correctIndex: 1,
        explanationVi: "Trật tự vàng: Thời gian (明天) + Chủ ngữ (我) + 在 Địa điểm (在咖啡馆) + Động từ (喝咖啡).",
      },
    ],
  },
  {
    id: "zh-hsk1-questions",
    languageCode: "zh",
    levelTag: "HSK 1",
    category: "Câu hỏi & Phủ định",
    title: "Câu hỏi Yes/No (吗 / Chính phản) & Đại từ nghi vấn (什么 / 哪儿 / 几)",
    formula: "Câu trần thuật + 吗？ |  V 不 V？ |  S + V + 什么/谁/哪儿？",
    summaryVi:
      "Tiếng Trung KHÔNG đảo trật tự câu khi đặt câu hỏi: chỉ cần thêm 吗 ở cuối, lặp V不V, hoặc đặt từ để hỏi đúng vào vị trí của thông tin cần hỏi.",
    subPoints: [
      { rule: "Câu hỏi chính phản (V不V / Adj不Adj)", noteVi: "你去不去？(Bạn đi không?) — KHÔNG thêm 吗 ở cuối!" },
      { rule: "几 (dưới 10, cần lượng từ) vs 多少 (số lớn)", noteVi: "你有几本书？ vs 你们班有多少学生？" },
    ],
    commonMistake: {
      wrong: "你去不去北京吗？",
      right: "你去不去北京？ / 你去北京吗？",
      noteVi: "Đã dùng câu hỏi chính phản (去不去) hoặc đại từ nghi vấn (什么/哪儿) thì TUYỆT ĐỐI không thêm '吗'.",
    },
    examples: [
      { sentence: "请问，你叫什么名字？", phonetic: "Qǐngwèn, nǐ jiào shénme míngzi?", meaningVi: "Xin hỏi, bạn tên là gì?" },
      { sentence: "这件衣服多少钱？", phonetic: "Zhè jiàn yīfu duōshao qián?", meaningVi: "Chiếc áo này bao nhiêu tiền?" },
    ],
    quiz: [
      {
        question: "Câu nào dưới đây ĐÚNG ngữ pháp?",
        options: ["你喜欢不喜欢喝茶吗？", "你什么名字叫？", "你是哪国人？", "你有几个钱？"],
        correctIndex: 2,
        explanationVi: "'你是哪国人？' đặt từ nghi vấn '哪国' đúng vị trí tân ngữ và không thừa chữ '吗'.",
      },
    ],
  },
  {
    id: "zh-hsk1-you-de",
    languageCode: "zh",
    levelTag: "HSK 1",
    category: "Từ loại & Trợ từ",
    title: "Câu chữ 有 (sở hữu & tồn tại) & Trợ từ sở hữu 的",
    formula: "S + 有 / 没有 + O  |  Nơi chốn + 有 + Vật  |  Định ngữ + 的 + Danh từ trung tâm",
    summaryVi:
      "Dùng 有 để nói sở hữu hoặc 'ở đâu có cái gì', phủ định luôn là 没有 (KHÔNG dùng 不有!), và dùng 的 để nối định ngữ bổ nghĩa.",
    subPoints: [
      { rule: "Định ngữ đứng TRƯỚC danh từ (ngược tiếng Việt)", noteVi: "我的汉语书 (sách tiếng Trung của tôi)." },
      { rule: "Có thể lược 的 với quan hệ thân thuộc", noteVi: "我妈妈, 我朋友, 我们学校." },
    ],
    commonMistake: {
      wrong: "我不有时间，这是书我的。",
      right: "我没有时间，这是我的书。",
      noteVi: "Phủ định của 有 luôn là 没有; từ sở hữu (我的) đứng TRƯỚC danh từ (书).",
    },
    examples: [
      { sentence: "桌子上有一台电脑和两本书。", phonetic: "Zhuōzi shàng yǒu yì tái diànnǎo hé liǎng běn shū.", meaningVi: "Trên bàn có một chiếc máy tính và hai quyển sách." },
      { sentence: "他没有兄弟姐妹。", phonetic: "Tā méiyǒu xiōngdì jiěmèi.", meaningVi: "Anh ấy không có anh chị em." },
    ],
    quiz: [
      {
        question: "Phủ định đúng của câu '我有中文词典' là:",
        options: ["我不有中文词典。", "我没有中文词典。", "我不是有中文词典。", "我没中文词典有。"],
        correctIndex: 1,
        explanationVi: "Động từ 有 chỉ đi với phó từ phủ định 没 → 没有.",
      },
    ],
  },
  {
    id: "zh-hsk1-classifiers",
    languageCode: "zh",
    levelTag: "HSK 1",
    category: "Từ loại & Trợ từ",
    title: "Số từ, Lượng từ cơ bản (个, 本, 杯, 张, 只) & 二 vs 两",
    formula: "Số từ / 这 / 那 / 几 + Lượng từ + Danh từ",
    summaryVi:
      "Trong tiếng Trung, giữa số đếm (hoặc 这/那) và danh từ BẮT BUỘC phải có lượng từ phù hợp với hình dáng/loại vật.",
    subPoints: [
      { rule: "二 (đếm số, thứ tự, ngày tháng) vs 两 (đứng trước lượng từ)", noteVi: "二月 (tháng 2), 第二 (thứ 2) vs 两个人 (2 người), 两本书 (2 cuốn sách)." },
      { rule: "Lượng từ phổ biến nhất", noteVi: "个 (người/chung), 本 (sách), 杯 (cốc), 张 (bàn/giấy/vé), 件 (áo/việc), 辆 (xe)." },
    ],
    commonMistake: {
      wrong: "我买了二书和三咖啡。",
      right: "我买了两本书和三杯咖啡。",
      noteVi: "Trước lượng từ dùng 两 (không dùng 二) và bắt buộc chèn lượng từ (本, 杯).",
    },
    examples: [
      { sentence: "请给我两杯热茶和一张地图。", phonetic: "Qǐng gěi wǒ liǎng bēi rè chá hé yì zhāng dìtú.", meaningVi: "Làm ơn cho tôi hai cốc trà nóng và một tấm bản đồ." },
      { sentence: "我家有三口人。", phonetic: "Wǒ jiā yǒu sān kǒu rén.", meaningVi: "Nhà tôi có ba người." },
    ],
    quiz: [
      {
        question: "Điền đúng số từ và lượng từ: '我妹妹有 ___ 汉语书。'",
        options: ["二本", "两本", "两个", "二个"],
        correctIndex: 1,
        explanationVi: "Lượng từ của sách (书) là 本, và số 2 đứng trước lượng từ dùng 两 → 两本.",
      },
    ],
  },
  {
    id: "zh-hsk1-modals-time",
    languageCode: "zh",
    levelTag: "HSK 1",
    category: "Thì & Động từ",
    title: "Động từ năng nguyện (会 / 能 / 想 / 要) & Biểu đạt Ngày Giờ",
    formula: "S + 会/能/想/要 + V  |  Năm → Tháng → Ngày → Thứ → Buổi → Giờ",
    summaryVi:
      "Phân biệt 4 động từ năng nguyện gặp mỗi ngày và cách nói thời gian đi từ đơn vị lớn nhất xuống nhỏ nhất.",
    subPoints: [
      { rule: "会 (biết qua học tập / sẽ) vs 能 (có năng lực / điều kiện cho phép)", noteVi: "我会说汉语 (học được) vs 我今天不能去 (điều kiện không cho phép)." },
      { rule: "想 (muốn nhẹ nhàng / nhớ) vs 要 (cần, muốn dứt khoát / sắp)", noteVi: "我想喝茶 vs 我要买这张票." },
    ],
    commonMistake: {
      wrong: "明天 8 点上午，2026年5月10日。",
      right: "2026年5月10日上午8点。",
      noteVi: "Tiếng Trung xếp thời gian từ LỚN đến NHỎ: Năm → Tháng → Ngày → Buổi → Giờ → Phút.",
    },
    examples: [
      { sentence: "我会写汉字，也会说一点儿德语。", phonetic: "Wǒ huì xiě Hànzì, yě huì shuō yìdiǎnr Déyǔ.", meaningVi: "Tôi biết viết chữ Hán, cũng biết nói một chút tiếng Đức." },
      { sentence: "现在是下午三点半。", phonetic: "Xiànzài shì xiàwǔ sān diǎn bàn.", meaningVi: "Bây giờ là 3 giờ rưỡi chiều." },
    ],
    quiz: [
      {
        question: "Diễn đạt 'Tôi biết lái ô tô (do đã học)' dùng động từ nào chuẩn nhất?",
        options: ["想", "会", "是", "有"],
        correctIndex: 1,
        explanationVi: "Kỹ năng đạt được thông qua học tập dùng '会' (我会开车).",
      },
    ],
  },
  {
    id: "zh-hsk1-bu-mei-le",
    languageCode: "zh",
    levelTag: "HSK 1",
    category: "Câu hỏi & Phủ định",
    title: "Phủ định 不 vs 没(有) & Trợ từ 了 cơ bản",
    formula: "不 + V (hiện tại/tương lai/thói quen)  |  没(有) + V (chưa xảy ra quá khứ)  |  V + 了",
    summaryVi:
      "Phân biệt cực kỳ quan trọng giữa 不 và 没, cùng cách dùng 了 để báo hiệu hành động đã hoàn thành hoặc tình huống đã thay đổi.",
    subPoints: [
      { rule: "Không dùng 了 khi đã phủ định bằng 没", noteVi: "昨天我没去 (KHÔNG: 昨天我没去了)." },
      { rule: "了 cuối câu chỉ sự thay đổi trạng thái", noteVi: "下雨了 (Trời đổ mưa rồi); 天气冷了 (Trời lạnh rồi)." },
    ],
    commonMistake: {
      wrong: "昨天我没买了那本书。",
      right: "昨天我没买那本书。",
      noteVi: "Đã dùng '没' phủ định quá khứ thì BỎ '了' đi!",
    },
    examples: [
      { sentence: "昨天我买了三本中文书。", phonetic: "Zuótiān wǒ mǎile sān běn Zhōngwén shū.", meaningVi: "Hôm qua tôi đã mua ba quyển sách tiếng Trung." },
      { sentence: "他平时不喝咖啡，只喝绿茶。", phonetic: "Tā píngshí bù hē kāfēi, zhǐ hē lǜchá.", meaningVi: "Bình thường anh ấy không uống cà phê, chỉ uống trà xanh." },
    ],
    quiz: [
      {
        question: "Chọn câu phủ định đúng cho quá khứ 'Hôm qua tôi không ăn sáng':",
        options: ["昨天我不吃早饭。", "昨天我没吃早饭。", "昨天我没吃了早饭。", "昨天我不吃了早饭。"],
        correctIndex: 1,
        explanationVi: "Phủ định hành động đã không xảy ra trong quá khứ dùng '没 + V' và không có '了'.",
      },
    ],
  },

  // ==================== CHINESE HSK 2 (6 CHUYÊN ĐỀ) ====================
  {
    id: "zh-hsk2-zhengzai-zhe",
    languageCode: "zh",
    levelTag: "HSK 2",
    category: "Thì & Động từ",
    title: "Đang diễn ra (正在 / 在...呢) & Trạng thái duy trì (V + 着)",
    formula: "S + (正)在 + V + O (+ 呢)  |  S + V + 着 (+ O)",
    summaryVi:
      "Phân biệt hành động đang động (正在 + V) với trạng thái tĩnh đang duy trì (V + 着 như đang mặc áo, cửa đang mở).",
    subPoints: [
      { rule: "V1着 + V2 (làm V2 trong trạng thái V1)", noteVi: "他笑着说 (Anh ấy vừa cười vừa nói)." },
      { rule: "Phủ định của 正在 là 没(在)", noteVi: "我没在看电视，我在学习呢。" },
    ],
    commonMistake: {
      wrong: "门正在开。(ý muốn nói cánh cửa đang ở trạng thái mở)",
      right: "门开着。",
      noteVi: "Diễn tả trạng thái duy trì (cửa đang mở, đèn đang sáng, đang mặc áo) phải dùng 'V + 着'.",
    },
    examples: [
      { sentence: "我正准备明天的汉语考试呢。", phonetic: "Wǒ zhèng zhǔnbèi míngtiān de Hànyǔ kǎoshì ne.", meaningVi: "Tôi đang chuẩn bị cho kỳ thi tiếng Trung ngày mai." },
      { sentence: "她穿着一件红色的裙子。", phonetic: "Tā chuānzhe yí jiàn hóngsè de qúnzi.", meaningVi: "Cô ấy đang mặc một chiếc váy màu đỏ." },
    ],
    quiz: [
      {
        question: "Điền vào chỗ trống: '老师站___给我们讲课。'",
        options: ["了", "过", "着", "的"],
        correctIndex: 2,
        explanationVi: "Đứng trong trạng thái duy trì để giảng bài dùng 'V1 + 着 + V2' (站着讲课).",
      },
    ],
  },
  {
    id: "zh-hsk2-bi",
    languageCode: "zh",
    levelTag: "HSK 2",
    category: "So sánh & Cấu trúc",
    title: "Câu so sánh 比, 没有 & 跟...一样",
    formula: "A + 比 + B + Adj (+ 一点儿 / 得多 / Cụm số)  |  A + 没有 + B + Adj",
    summaryVi:
      "Diễn tả so sánh hơn (比), không bằng (没有) và ngang bằng (跟...一样) mà không mắc lỗi thêm phó từ mức độ sai chỗ.",
    subPoints: [
      { rule: "CẤM dùng 很, 非常 trước tính từ trong câu 比", noteVi: "Muốn nói 'hơn nhiều' dùng 得多 / 多了 ĐỨNG SAU tính từ." },
      { rule: "Đứng trước tính từ chỉ dùng 更 (càng) hoặc 还 (còn)", noteVi: "今天比昨天更冷 (Hôm nay còn lạnh hơn hôm qua)." },
    ],
    commonMistake: {
      wrong: "今天比昨天很冷。",
      right: "今天比昨天冷得多。",
      noteVi: "Tuyệt đối không dùng '很' trong câu chữ 比; hãy đặt '得多 / 多了' ở sau tính từ.",
    },
    examples: [
      { sentence: "坐高铁比坐公共汽车快得多。", phonetic: "Zuò gāotiě bǐ zuò gōnggòng qìchē kuài de duō.", meaningVi: "Đi tàu cao tốc nhanh hơn đi xe buýt rất nhiều." },
      { sentence: "他的发音跟中国人一样标准。", phonetic: "Tā de fāyīn gēn Zhōngguórén yíyàng biāozhǔn.", meaningVi: "Phát âm của anh ấy chuẩn như người Trung Quốc." },
    ],
    quiz: [
      {
        question: "Chọn câu so sánh chuẩn nhất:",
        options: ["我比他非常高。", "我比他高一点儿。", "我比他很高。", "我高比他。"],
        correctIndex: 1,
        explanationVi: "Mức độ chênh lệch (一点儿, 得多, 5厘米) luôn đứng SAU tính từ trong câu chữ 比.",
      },
    ],
  },
  {
    id: "zh-hsk2-result-comp",
    languageCode: "zh",
    levelTag: "HSK 2",
    category: "Bổ ngữ & Cấu trúc",
    title: "Bổ ngữ kết quả (看完, 听懂, 买到, 做好, 找见)",
    formula: "S + V + Bổ ngữ kết quả (完/懂/到/好/见/错/对/清楚) + (了) + O",
    summaryVi:
      "Gắn ngay sau động từ để báo kết quả cụ thể của hành động: xem XONG (看完), nghe HIỂU (听懂), tìm THẤY (找到).",
    subPoints: [
      { rule: "Phủ định dùng 没(有) + V + Kết quả (không dùng 了)", noteVi: "我还没看完这本书。" },
      { rule: "Tân ngữ đứng SAU cả cụm V + Kết quả", noteVi: "听懂老师的话 (KHÔNG: 听老师的话懂)." },
    ],
    commonMistake: {
      wrong: "我听老师的话懂了。",
      right: "我听懂老师的话了。",
      noteVi: "Bổ ngữ kết quả (懂) gắn chặt ngay sau động từ (听), không được chen tân ngữ vào giữa.",
    },
    examples: [
      { sentence: "你今天的作业做完了吗？", phonetic: "Nǐ jīntiān de zuòyè zuòwán le ma?", meaningVi: "Bài tập hôm nay của bạn đã làm xong chưa?" },
      { sentence: "我找了半天，终于找到钥匙了。", phonetic: "Wǒ zhǎole bàntiān, zhōngyú zhǎodào yàoshi le.", meaningVi: "Tôi tìm mãi cuối cùng cũng tìm thấy chìa khóa rồi." },
    ],
    quiz: [
      {
        question: "Để nói 'Tôi không nghe rõ lời anh ấy nói', chọn câu đúng:",
        options: ["我没听他的话清楚。", "我没听清楚他的话。", "我不听清楚了他的话。", "我听不清楚了。"],
        correctIndex: 1,
        explanationVi: "Bổ ngữ kết quả 清楚 đứng sát sau 听 và phủ định quá khứ dùng 没 (không có 了).",
      },
    ],
  },
  {
    id: "zh-hsk2-de-triplets",
    languageCode: "zh",
    levelTag: "HSK 2",
    category: "Từ loại & Trợ từ",
    title: "Phân biệt chuẩn 3 trợ từ kết cấu 的 · 地 · 得",
    formula: "Định ngữ + 的 + Danh từ  |  Trạng ngữ + 地 + Động từ  |  Động từ + 得 + Bổ ngữ",
    summaryVi:
      "Ba chữ đều đọc thanh nhẹ 'de' nhưng chức năng ngữ pháp hoàn toàn khác nhau — nắm vững mẹo này là hết sạch lỗi viết HSK!",
    subPoints: [
      { rule: "的 (bạch thược) + DANH TỪ", noteVi: "漂亮的衣服 (bộ đồ đẹp), 认真的人 (người chăm chỉ)." },
      { rule: "地 (thổ dã) + ĐỘNG TỪ", noteVi: "认真地学习 (học tập một cách chăm chỉ), 高兴地说 (vui vẻ nói)." },
      { rule: "ĐỘNG TỪ + 得 (song nhân) + MỨC ĐỘ", noteVi: "说得很流利 (nói rất trôi chảy), 跑得很快 (chạy rất nhanh)." },
    ],
    commonMistake: {
      wrong: "他说汉语的很好，我认真得复习。",
      right: "他说汉语说得很好，我认真地复习。",
      noteVi: "Trước động từ (复习) dùng 地; sau động từ đánh giá mức độ (说...很好) dùng 得 (và lặp lại động từ nếu có tân ngữ).",
    },
    examples: [
      { sentence: "他每天都认真地练习发音，所以说得很标准。", phonetic: "Tā měitiān dōu rènzhēn de liànxí fāyīn, suǒyǐ shuō de hěn biāozhǔn.", meaningVi: "Anh ấy mỗi ngày đều chăm chỉ luyện phát âm nên nói rất chuẩn." },
      { sentence: "这是一本非常有用的语法书。", phonetic: "Zhè shì yì běn fēicháng yǒuyòng de yǔfǎ shū.", meaningVi: "Đây là một cuốn sách ngữ pháp cực kỳ hữu ích." },
    ],
    quiz: [
      {
        question: "Chọn đúng thứ tự 3 chữ cho câu: '她高兴___写汉字，写___非常漂亮，大家都喜欢她___字。'",
        options: ["的 / 得 / 地", "地 / 得 / 的", "得 / 地 / 的", "地 / 的 / 得"],
        correctIndex: 1,
        explanationVi: "Trước động từ 写 dùng 地; sau động từ đánh giá 写...漂亮 dùng 得; trước danh từ 字 dùng 的.",
      },
    ],
  },
  {
    id: "zh-hsk2-shi-de",
    languageCode: "zh",
    levelTag: "HSK 2",
    category: "So sánh & Cấu trúc",
    title: "Cấu trúc nhấn mạnh 是...的 (Thời gian, Địa điểm, Cách thức quá khứ)",
    formula: "S + 是 + [Thời gian / Địa điểm / Cách thức / Người thực hiện] + V + 的",
    summaryVi:
      "Dùng cho sự việc ĐÃ xảy ra khi muốn nhấn mạnh cụ thể LÀ KHI NÀO, Ở ĐÂU, BẰNG CÁCH NÀO hoặc DO AI làm.",
    subPoints: [
      { rule: "Phủ định: 不是 + ... + V + 的", noteVi: "我不是坐飞机来的，我是坐火车来的。" },
      { rule: "Vị trí tân ngữ", noteVi: "Nếu có tân ngữ là danh từ, 的 có thể đặt trước hoặc sau tân ngữ (我是去年来的北京 / 来北京的)." },
    ],
    commonMistake: {
      wrong: "我是明天去上海的。",
      right: "我明天去上海。(hoặc quá khứ: 我是昨天去上海的。)",
      noteVi: "Cấu trúc nhấn mạnh thời gian/phương tiện '是...的' chỉ dùng cho hành động ĐÃ xảy ra trong quá khứ.",
    },
    examples: [
      { sentence: "我们是在大学图书馆认识的。", phonetic: "Wǒmen shì zài dàxué túshūguǎn rènshi de.", meaningVi: "Chúng tôi quen nhau chính là ở thư viện đại học." },
      { sentence: "这杯咖啡是她亲手做的。", phonetic: "Zhè bēi kāfēi shì tā qīnshǒu zuò de.", meaningVi: "Ly cà phê này là do chính tay cô ấy pha." },
    ],
    quiz: [
      {
        question: "Hỏi 'Bạn đến Bắc Kinh bằng phương tiện gì?' dùng mẫu câu chuẩn:",
        options: ["你是怎么来北京的？", "你是怎么来北京了？", "你怎么来北京是的？", "你是来怎么北京的？"],
        correctIndex: 0,
        explanationVi: "Đặt '是' ngay trước từ cần nhấn mạnh (怎么 — bằng cách nào) và '的' ở cuối.",
      },
    ],
  },
  {
    id: "zh-hsk2-guo-redup",
    languageCode: "zh",
    levelTag: "HSK 2",
    category: "Thì & Động từ",
    title: "Trợ từ kinh nghiệm 过 & Lặp lại động từ (看看 / 休息休息)",
    formula: "S + V + 过 + O (đã từng)  |  AA / A一A / ABAB (thử làm nhẹ nhàng)",
    summaryVi:
      "Dùng 过 để kể trải nghiệm trong đời và lặp lại động từ để làm lời nói mềm mại, lịch sự hoặc chỉ hành động ngắn.",
    subPoints: [
      { rule: "Phủ định của 过: 没(有) + V + 过 (GIỮ NGUYÊN 过!)", noteVi: "我没去过德国 (khác với 了 bị bỏ khi có 没)." },
      { rule: "Lặp lại 1 âm tiết: 看看 / 看一看 · 2 âm tiết: 休息休息", noteVi: "Tính từ 2 âm tiết lặp kiểu AABB (高高兴兴), còn động từ lặp ABAB (学习学习)." },
    ],
    commonMistake: {
      wrong: "我们应该休休息息一下。",
      right: "我们应该休息休息。",
      noteVi: "Động từ 2 âm tiết lặp theo kiểu ABAB (休息休息, 讨论讨论), không lặp AABB.",
    },
    examples: [
      { sentence: "我从来没去过哈尔滨，但很想去看看雪。", phonetic: "Wǒ cónglái méi qùguo Hā'ěrbīn, dàn hěn xiǎng qù kànkan xuě.", meaningVi: "Tôi chưa bao giờ đến Cáp Nhĩ Tân, nhưng rất muốn đi ngắm tuyết thử." },
      { sentence: "这个问题我们再讨论讨论吧。", phonetic: "Zhège wèntí wǒmen zài tǎolùn tǎolùn ba.", meaningVi: "Vấn đề này chúng ta bàn thêm một chút nhé." },
    ],
    quiz: [
      {
        question: "Chọn câu phủ định đúng 'Tôi chưa từng ăn món này':",
        options: ["我没吃这个菜。", "我没吃过这个菜。", "我不吃过这个菜。", "我没吃了过这个菜。"],
        correctIndex: 1,
        explanationVi: "Diễn tả trải nghiệm 'chưa từng' giữ nguyên 过: '没 + V + 过'.",
      },
    ],
  },

  // ==================== CHINESE HSK 3 (6 CHUYÊN ĐỀ) ====================
  {
    id: "zh-hsk3-ba",
    languageCode: "zh",
    levelTag: "HSK 3",
    category: "Bổ ngữ & Cấu trúc",
    title: "Câu chữ 把 (Xử lý & làm thay đổi đối tượng xác định)",
    formula: "S + (Phủ định / Năng nguyện) + 把 + O(xác định) + V + Thành phần khác (了/bổ ngữ)",
    summaryVi:
      "Đưa tân ngữ xác định lên trước động từ để nhấn mạnh hành động đã xử lý, di chuyển hoặc làm thay đổi trạng thái của vật đó.",
    subPoints: [
      { rule: "Động từ sau 把 KHÔNG được đứng trơ trụi", noteVi: "Phải có 了, bổ ngữ kết quả/xu hướng/địa điểm (把门关上, 把作业写完)." },
      { rule: "Phủ định & Năng nguyện đứng TRƯỚC 把", noteVi: "别把手机忘了 (KHÔNG: 把手机别忘了)." },
    ],
    commonMistake: {
      wrong: "请你把书放在桌子。(thiếu địa điểm cụ thể/bổ ngữ) / 请把书不放那儿。",
      right: "请你把书放在桌子上。 / 请别把书放在那儿。",
      noteVi: "Đặt 别/没/想 TRƯỚC 把 và động từ phải có thành phần kết quả/vị trí đầy đủ (放在桌子上).",
    },
    examples: [
      { sentence: "请把桌上的词典递给我。", phonetic: "Qǐng bǎ zhuō shàng de cídiǎn dì gěi wǒ.", meaningVi: "Làm ơn đưa giúp tôi cuốn từ điển trên bàn." },
      { sentence: "我已经把所有的生词都背熟了。", phonetic: "Wǒ yǐjīng bǎ suǒyǒu de shēngcí dōu bèishú le.", meaningVi: "Tôi đã học thuộc nhuần nhuyễn tất cả từ mới rồi." },
    ],
    quiz: [
      {
        question: "Chọn câu chữ 把 đúng chuẩn HSK 3:",
        options: ["我把作业没做完。", "我没把作业做完。", "我把作业做。", "我把做完作业了。"],
        correctIndex: 1,
        explanationVi: "Phó từ phủ định '没' đứng trước '把', và động từ có bổ ngữ kết quả '做完'.",
      },
    ],
  },
  {
    id: "zh-hsk3-direction",
    languageCode: "zh",
    levelTag: "HSK 3",
    category: "Bổ ngữ & Cấu trúc",
    title: "Bổ ngữ xu hướng đơn & kép (来 / 去 · 上来 / 进去 / 出来)",
    formula: "V + 来 (hướng về người nói) / 去 (ra xa người nói)  |  V + 上/下/进/出/回/过/起 + 来/去",
    summaryVi:
      "Miêu tả rõ hướng chuyển động của hành động và nghĩa mở rộng bóng bẩy cực hay dùng trong giao tiếp (想起来 = nhớ ra, 坚持下去 = kiên trì tiếp).",
    subPoints: [
      { rule: "Tân ngữ là ĐỊA ĐIỂM → bắt buộc đứng TRƯỚC 来/去", noteVi: "走进教室来 (KHÔNG: 走进来教室)." },
      { rule: "Nghĩa mở rộng vàng cần thuộc", noteVi: "V起来 (bắt đầu / nhớ ra: 笑起来, 想起来) · V下去 (tiếp tục: 学下去) · V出来 (nhận ra/tạo ra: 听出来)." },
    ],
    commonMistake: {
      wrong: "老师走进来教室了。",
      right: "老师走进教室来了。",
      noteVi: "Khi tân ngữ chỉ nơi chốn (教室, 家), phải kẹp nó vào giữa 进 và 来/去.",
    },
    examples: [
      { sentence: "外面太冷了，快进屋里来吧！", phonetic: "Wàimiàn tài lěng le, kuài jìn wūlǐ lái ba!", meaningVi: "Bên ngoài lạnh quá, mau vào trong nhà đi!" },
      { sentence: "只要坚持学下去，你一定会进步。", phonetic: "Zhǐyào jiānchí xué xiàqù, nǐ yídìng huì jìnbù.", meaningVi: "Chỉ cần kiên trì học tiếp, bạn nhất định sẽ tiến bộ." },
    ],
    quiz: [
      {
        question: "Chọn câu dùng đúng nghĩa mở rộng của bổ ngữ xu hướng:",
        options: ["我终于想下去他的名字了。", "我终于想起来他的名字了。", "我终于想过去他的名字了。", "我终于想进来他的名字了。"],
        correctIndex: 1,
        explanationVi: "'想起来' mang nghĩa mở rộng là 'nhớ ra (từ trong ký ức)'.",
      },
    ],
  },
  {
    id: "zh-hsk3-potential",
    languageCode: "zh",
    levelTag: "HSK 3",
    category: "Bổ ngữ & Cấu trúc",
    title: "Bổ ngữ khả năng (V得 / 不 + Kết quả / Xu hướng)",
    formula: "Khẳng định: V + 得 + Bổ ngữ (看得懂)  |  Phủ định: V + 不 + Bổ ngữ (看不懂)",
    summaryVi:
      "Diễn tả có đủ khả năng hoặc điều kiện để đạt tới một kết quả nào đó hay không (nghe có hiểu không, ăn có hết không, vào có lọt không).",
    subPoints: [
      { rule: "V得了 (liǎo) / V不了 (bùliǎo)", noteVi: "Có làm nổi / xong được hay không (吃不了 = ăn không hết, 去不了 = không đi được)." },
      { rule: "Không dùng cùng câu chữ 把", noteVi: "Dùng bổ ngữ khả năng thì không đặt trong câu chữ 把." },
    ],
    commonMistake: {
      wrong: "这本书太难了，我不能看得懂。",
      right: "这本书太难了，我看不懂。",
      noteVi: "Bổ ngữ khả năng '看不懂' bản thân đã mang nghĩa 'không thể hiểu', không lặp thêm '不能'.",
    },
    examples: [
      { sentence: "黑板上的字太小了，我看不清楚。", phonetic: "Hēibǎn shàng de zì tài xiǎo le, wǒ kàn bu qīngchu.", meaningVi: "Chữ trên bảng nhỏ quá, tôi nhìn không rõ." },
      { sentence: "这么多菜，我们两个人肯定吃不完。", phonetic: "Zhème duō cài, wǒmen liǎng ge rén kěndìng chī bu wán.", meaningVi: "Nhiều món thế này, hai đứa mình chắc chắn ăn không hết." },
    ],
    quiz: [
      {
        question: "Diễn đạt 'Hôm nay tôi bận quá, không thể đi dự tiệc được' tự nhiên nhất:",
        options: ["今天我太忙，去不了。", "今天我太忙，不去得。", "今天我太忙，去没了。", "今天我太忙，得不去。"],
        correctIndex: 0,
        explanationVi: "'V + 不了 (bùliǎo)' là mẫu bổ ngữ khả năng chuẩn để nói không thể làm việc gì do hoàn cảnh.",
      },
    ],
  },
  {
    id: "zh-hsk3-bei",
    languageCode: "zh",
    levelTag: "HSK 3",
    category: "Bổ ngữ & Cấu trúc",
    title: "Câu bị động chữ 被 / 让 / 叫",
    formula: "S(chịu tác động) + 被/让/叫 + (Người gây ra) + V + Thành phần khác",
    summaryVi:
      "Nhấn mạnh chủ ngữ chịu tác động từ bên ngoài (thường dùng cho việc ngoài ý muốn, nhưng tiếng Trung hiện đại cũng dùng trung tính).",
    subPoints: [
      { rule: "Sau 被 có thể lược bỏ người gây ra", noteVi: "我的钱包被偷了 (Ví tôi bị trộm rồi)." },
      { rule: "Sau 让 / 叫 BẮT BUỘC phải nêu người gây ra", noteVi: "蛋糕让弟弟吃光了 (KHÔNG nói 蛋糕让吃光了)." },
    ],
    commonMistake: {
      wrong: "我的手机让摔坏了。",
      right: "我的手机被摔坏了。(hoặc 让弟弟摔坏了)",
      noteVi: "Nếu không nhắc tới đối tượng gây ra hành động, chỉ được dùng '被', không dùng '让/叫'.",
    },
    examples: [
      { sentence: "我的雨伞被朋友不小心拿走了。", phonetic: "Wǒ de yǔsǎn bèi péngyou bù xiǎoxīn názǒu le.", meaningVi: "Chiếc ô của tôi bị bạn vô tình cầm nhầm đi mất rồi." },
      { sentence: "这道难题终于被大家解决了。", phonetic: "Zhè dào nántí zhōngyú bèi dàjiā jiějué le.", meaningVi: "Bài toán khó này cuối cùng đã được mọi người giải quyết." },
    ],
    quiz: [
      {
        question: "Chọn câu bị động ĐÚNG:",
        options: ["蛋糕叫吃完了。", "蛋糕被我吃了。", "蛋糕被我吃。", "我没被蛋糕吃了。"],
        correctIndex: 1,
        explanationVi: "Câu chữ 被 có đầy đủ thành phần sau động từ (了) và đúng trật tự bị động.",
      },
    ],
  },
  {
    id: "zh-hsk3-conjunctions",
    languageCode: "zh",
    levelTag: "HSK 3",
    category: "Liên kết & Học thuật",
    title: "Bộ 4 cặp liên từ cốt lõi (因为...所以 · 虽然...但是 · 如果...就 · 不但...而且)",
    formula: "因为 A，所以 B  |  虽然 A，但是 B  |  如果 A，就 B  |  不但 A，而且 B",
    summaryVi:
      "Khác với tiếng Anh (không dùng cùng lúc because + so hay although + but), tiếng Trung RẤT THƯỜNG dùng đủ cả hai vế của cặp liên từ!",
    subPoints: [
      { rule: "Vị trí Chủ ngữ với 不但...而且", noteVi: "Cùng chủ ngữ: S đặt TRƯỚC 不但 (他不但会英语，而且会韩语); Khác chủ ngữ: đặt SAU 不但." },
      { rule: "一边...一边... (vừa... vừa...)", noteVi: "她喜欢一边听歌一边散步." },
    ],
    commonMistake: {
      wrong: "不但他喜欢看书，而且喜欢运动。",
      right: "他不但喜欢看书，而且喜欢运动。",
      noteVi: "Hai vế có cùng một chủ ngữ '他' thì chủ ngữ phải đứng TRƯỚC '不但'.",
    },
    examples: [
      { sentence: "虽然汉字有点儿难，但是非常有趣。", phonetic: "Suīrán Hànzì yǒudiǎnr nán, dànshì fēicháng yǒuqù.", meaningVi: "Tuy chữ Hán hơi khó nhưng lại vô cùng thú vị." },
      { sentence: "如果你每天复习，成绩就会提高很快。", phonetic: "Rúguǒ nǐ měitiān fùxí, chéngjì jiù huì tígāo hěn kuài.", meaningVi: "Nếu bạn ôn tập mỗi ngày, điểm số sẽ tăng rất nhanh." },
    ],
    quiz: [
      {
        question: "Chọn cặp liên từ phù hợp: '___ 天气不太好，___ 我们还是按计划出发了。'",
        options: ["因为...所以", "虽然...但是", "不但...而且", "如果...就"],
        correctIndex: 1,
        explanationVi: "Hai vế mang nghĩa tương phản nhượng bộ → dùng '虽然...但是'.",
      },
    ],
  },
  {
    id: "zh-hsk3-duration",
    languageCode: "zh",
    levelTag: "HSK 3",
    category: "Bổ ngữ & Cấu trúc",
    title: "Bổ ngữ thời lượng & động lượng (学了两年 · 去过三次)",
    formula: "S + V + 了 + Thời lượng (+ 的) + O  |  S + V + O + V + 了 + Thời lượng",
    summaryVi:
      "Nói chính xác mình đã làm việc gì trong bao lâu (2 năm, nửa tiếng) hoặc bao nhiêu lần (3 lần, 1 lượt).",
    subPoints: [
      { rule: "Động từ ly hợp (睡觉, 游泳, 毕业) phải chèn thời lượng vào giữa", noteVi: "睡了八个小时觉 · 游了一个小时泳." },
      { rule: "Hành động vẫn đang tiếp diễn dùng 2 chữ 了", noteVi: "我学汉语学了两年了 (Đã học 2 năm và vẫn đang học)." },
    ],
    commonMistake: {
      wrong: "我昨天睡觉了八个小时。",
      right: "我昨天睡了八个小时觉。",
      noteVi: "'睡觉' là động từ ly hợp (睡 động từ + 觉 tân ngữ) → thời lượng đặt giữa 睡 và 觉.",
    },
    examples: [
      { sentence: "我在北京住了三年，去过长城两次。", phonetic: "Wǒ zài Běijīng zhùle sān nián, qùguo Chángchéng liǎng cì.", meaningVi: "Tôi đã sống ở Bắc Kinh 3 năm và đi Vạn Lý Trường Thành 2 lần." },
      { sentence: "她等了你半个小时了。", phonetic: "Tā děngle nǐ bàn ge xiǎoshí le.", meaningVi: "Cô ấy đã đợi bạn nửa tiếng rồi (vẫn đang đợi)." },
    ],
    quiz: [
      {
        question: "Chọn câu nói đúng 'Tôi đã bơi một tiếng đồng hồ':",
        options: ["我游泳了一个小时。", "我游了一个小时泳。", "我一个小时游泳了。", "我游了泳一个小时。"],
        correctIndex: 1,
        explanationVi: "'游泳' là động từ ly hợp nên thời lượng '一个小时' kẹp giữa 游 và 泳.",
      },
    ],
  },

  // ==================== CHINESE HSK 4 (6 CHUYÊN ĐỀ) ====================
  {
    id: "zh-hsk4-zhiyao-zhiyou",
    languageCode: "zh",
    levelTag: "HSK 4",
    category: "Liên kết & Học thuật",
    title: "Điều kiện Đủ & Cần: 只要...就... vs 只有...才...",
    formula: "只要 A，就 B (Chỉ cần A là đủ để B)  |  只有 A，才 B (Chỉ có A mới có thể B)",
    summaryVi:
      "Cặp cấu trúc điều kiện trọng tâm HSK 4 giúp diễn đạt lập luận chặt chẽ khi nói về điều kiện đủ và điều kiện duy nhất bắt buộc.",
    subPoints: [
      { rule: "只要 luôn đi cặp với 就", noteVi: "Điều kiện tương đối dễ đạt, đủ điều kiện đó là có kết quả." },
      { rule: "只有 luôn đi cặp với 才", noteVi: "Điều kiện duy nhất, thiếu nó thì không thể xảy ra kết quả." },
    ],
    commonMistake: {
      wrong: "只有你努力，就会成功。",
      right: "只有你努力，才会成功。(hoặc 只要你努力，就会成功。)",
      noteVi: "Đừng trộn cặp! 只要 đi với 就; 只有 đi với 才.",
    },
    examples: [
      { sentence: "只要每天坚持听二十分钟，听力就会明显提高。", phonetic: "Zhǐyào měitiān jiānchí tīng èrshí fēnzhōng, tīnglì jiù huì míngxiǎn tígāo.", meaningVi: "Chỉ cần kiên trì nghe 20 phút mỗi ngày, kỹ năng nghe sẽ cải thiện rõ rệt." },
      { sentence: "只有多开口说，才能真正克服害羞。", phonetic: "Zhǐyǒu duō kāikǒu shuō, cái néng zhēnzhèng kèfú hàixiū.", meaningVi: "Chỉ có mở miệng nói nhiều mới thực sự vượt qua được sự ngại ngùng." },
    ],
    quiz: [
      {
        question: "Điền cặp từ phù hợp: '___ 通过这场面试，___ 有机会进入决赛。'",
        options: ["只要...才", "只有...才", "只有...就", "虽然...才"],
        correctIndex: 1,
        explanationVi: "Điều kiện duy nhất/bắt buộc dùng cặp chuẩn '只有...才'.",
      },
    ],
  },
  {
    id: "zh-hsk4-lian-ye-dou",
    languageCode: "zh",
    levelTag: "HSK 4",
    category: "So sánh & Cấu trúc",
    title: "Nhấn mạnh phủ định toàn diện (连...也/都 · 一 + Lượng từ + 也/都不)",
    formula: "连 + [Trường hợp cực đoan] + 也/都 + V  |  一 + Lượng từ + (N) + 也/都 + 不/没 + V",
    summaryVi:
      "Nhấn mạnh mức độ tuyệt đối: 'ngay cả ... cũng...' và 'một chút / một cái cũng không...'.",
    subPoints: [
      { rule: "连 + O + 也/都 + 不/没 + V", noteVi: "他忙得连午饭都没吃 (Bận đến mức ngay cả cơm trưa cũng không ăn)." },
      { rule: "一点儿也/都不 + Adj/V", noteVi: "我一点儿也不累 (Tôi không mệt chút nào)." },
    ],
    commonMistake: {
      wrong: "他连一个汉字不认识。",
      right: "他连一个汉字也不认识。",
      noteVi: "Sau '连...' BẮT BUỘC phải có '也' hoặc '都' trước động từ.",
    },
    examples: [
      { sentence: "这道题太简单了，连小学生都会做。", phonetic: "Zhè dào tí tài jiǎndān le, lián xiǎoxuéshēng dōu huì zuò.", meaningVi: "Câu này dễ quá, ngay cả học sinh tiểu học cũng biết làm." },
      { sentence: "房间里安静极了，一点儿声音也没有。", phonetic: "Fángjiān lǐ ānjìng jíle, yìdiǎnr shēngyīn yě méiyǒu.", meaningVi: "Trong phòng cực kỳ yên tĩnh, một chút tiếng động cũng không có." },
    ],
    quiz: [
      {
        question: "Chọn câu đúng nghĩa 'Anh ấy một tách cà phê cũng chưa từng uống':",
        options: ["他一杯咖啡没喝过。", "他一杯咖啡也没喝过。", "他连一杯咖啡没喝过。", "他没喝过一杯咖啡也。"],
        correctIndex: 1,
        explanationVi: "Mẫu nhấn mạnh phủ định toàn diện bắt buộc có '也' hoặc '都': '一杯咖啡也没喝过'.",
      },
    ],
  },
  {
    id: "zh-hsk4-yue-yue",
    languageCode: "zh",
    levelTag: "HSK 4",
    category: "So sánh & Cấu trúc",
    title: "Cấu trúc tăng tiến 越...越... & 越来越...",
    formula: "越来越 + Adj/V(tâm lý)  |  越 + A + 越 + B",
    summaryVi:
      "Diễn tả sự biến đổi tăng dần theo thời gian ('ngày càng...') hoặc mối quan hệ tỷ lệ thuận ('càng A càng B').",
    subPoints: [
      { rule: "越来越 không dùng chung với 很/非常", noteVi: "天气越来越暖和了 (KHÔNG: 越来越很暖和)." },
      { rule: "越 A 越 B có thể khác chủ ngữ", noteVi: "雨越下越大 (Mưa càng rơi càng to)." },
    ],
    commonMistake: {
      wrong: "她的汉语越来越很流利了。",
      right: "她的汉语越来越流利了。",
      noteVi: "Bản thân '越来越' đã mang sắc thái mức độ tăng tiến nên không thêm '很'.",
    },
    examples: [
      { sentence: "这本书我越看越觉得有意思。", phonetic: "Zhè běn shū wǒ yuè kàn yuè juéde yǒuyìsi.", meaningVi: "Cuốn sách này tôi càng đọc càng thấy thú vị." },
      { sentence: "现在学习外语的工具越来越方便了。", phonetic: "Xiànzài xuéxí wàiyǔ de gōngjù yuèláiyuè fāngbiàn le.", meaningVi: "Hiện nay công cụ học ngoại ngữ ngày càng tiện lợi." },
    ],
    quiz: [
      {
        question: "Chọn câu đúng nghĩa 'Càng luyện tập nhiều thì càng tự tin':",
        options: ["越练习多越自信。", "练习得越多，就越自信。", "越来越练习，越自信。", "多越练习，越自信。"],
        correctIndex: 1,
        explanationVi: "Cấu trúc 'V得越多，(就)越 + Adj' diễn đạt tự nhiên và chuẩn ngữ pháp HSK 4.",
      },
    ],
  },
  {
    id: "zh-hsk4-nuances",
    languageCode: "zh",
    levelTag: "HSK 4",
    category: "Từ loại & Trợ từ",
    title: "Phân biệt cặp phó từ dễ nhầm: 刚 vs 刚才 · 就 vs 才 · 又 vs 再",
    formula: "刚 (phó từ, trước V) vs 刚才 (danh từ thời gian) · 就 (sớm/nhanh) vs 才 (muộn/chậm) · 又 (đã lặp) vs 再 (sẽ lặp)",
    summaryVi:
      "Ba cặp từ kinh điển xuất hiện dày đặc trong đề đọc hiểu và điền từ HSK 4–5.",
    subPoints: [
      { rule: "就 (sớm, nhanh, dễ) vs 才 (muộn, lâu, khó — KHÔNG dùng 了 cuối câu)", noteVi: "我七点就到了 vs 他九点才到." },
      { rule: "又 (đã xảy ra lần nữa) vs 再 (chưa xảy ra, sẽ làm lại)", noteVi: "昨天又下雨了 vs 明天再来吧." },
    ],
    commonMistake: {
      wrong: "他十点才来了。 / 我明天又去北京。",
      right: "他十点才来。 / 我明天再去北京。",
      noteVi: "Câu có '才' nhấn mạnh sự muộn màng không thêm '了' cuối câu; lặp lại trong tương lai dùng '再'.",
    },
    examples: [
      { sentence: "我刚到公司，刚才还在路上堵车呢。", phonetic: "Wǒ gāng dào gōngsī, gāngcái hái zài lùshang dǔchē ne.", meaningVi: "Tôi vừa mới tới công ty, vừa nãy còn đang kẹt xe trên đường." },
      { sentence: "这道菜太好吃了，我明天想再来吃。", phonetic: "Zhè dào cài tài hǎochī le, wǒ míngtiān xiǎng zài lái chī.", meaningVi: "Món này ngon quá, mai tôi muốn lại tới ăn nữa." },
    ],
    quiz: [
      {
        question: "Điền vào chỗ trống: '电影八点开始，他八点半___到，错过了开头。'",
        options: ["就", "才", "再", "刚"],
        correctIndex: 1,
        explanationVi: "Đến muộn hơn dự kiến (8:30 mới tới) dùng phó từ '才'.",
      },
    ],
  },
  {
    id: "zh-hsk4-rhetorical-jiran",
    languageCode: "zh",
    levelTag: "HSK 4",
    category: "Câu hỏi & Phủ định",
    title: "Câu phản vấn (难道...吗？ / 不是...吗？) & 既然...就...",
    formula: "难道 + Mệnh đề + 吗？  |  既然 A (sự thật đã rõ)，就 B (suy luận/đề nghị)",
    summaryVi:
      "Tăng cảm xúc thuyết phục khi nhấn mạnh điều hiển nhiên bằng câu hỏi tu từ và lập luận dựa trên sự thật đã biết với 既然...就.",
    subPoints: [
      { rule: "难道 + Khẳng định + 吗？ = Ý phủ định mạnh", noteVi: "难道你不知道吗？(= 你应该知道！)" },
      { rule: "既然 (đã... rồi thì) khác 因为 (chỉ nguyên nhân khách quan)", noteVi: "既然下雨了，我们就改天再去吧。" },
    ],
    commonMistake: {
      wrong: "因为你既然来了，就多坐一会儿吧。",
      right: "既然你来了，就多坐一会儿吧。",
      noteVi: "Không dùng trùng lặp '因为' và '既然' trong cùng một vế câu.",
    },
    examples: [
      { sentence: "既然大家都准备好了，那我们就开始吧。", phonetic: "Jìrán dàjiā dōu zhǔnbèi hǎo le, nà wǒmen jiù kāishǐ ba.", meaningVi: "Đã thấy mọi người đều chuẩn bị xong rồi thì chúng ta bắt đầu thôi." },
      { sentence: "你不是说今天要早睡吗？怎么还在熬夜？", phonetic: "Nǐ bú shì shuō jīntiān yào zǎoshuì ma? Zěnme hái zài áoyè?", meaningVi: "Không phải bạn nói hôm nay đi ngủ sớm sao? Sao vẫn còn thức khuya?" },
    ],
    quiz: [
      {
        question: "Chọn câu phản vấn nhấn mạnh 'Chẳng lẽ bạn quên cuộc hẹn hôm nay rồi sao?':",
        options: ["难道你忘了今天的约会吗？", "既然你忘了今天的约会吗？", "你忘了今天的约会难道吗？", "虽然你忘了约会吗？"],
        correctIndex: 0,
        explanationVi: "Cấu trúc phản vấn chuẩn: '难道 + S + V + 吗？'.",
      },
    ],
  },
  {
    id: "zh-hsk4-prepositions",
    languageCode: "zh",
    levelTag: "HSK 4",
    category: "Từ loại & Trợ từ",
    title: "Giới từ học thuật trọng tâm (对 / 对于 / 关于 / 按照 / 除了...以外)",
    formula: "对/对于 + Đối tượng  |  关于 + Chủ đề  |  按照 + Quy định  |  除了 A 以外，还/都 B",
    summaryVi:
      "Phân biệt rạch ròi Đối tượng chịu tác động (对/对于) với Phạm vi chủ đề (关于), và hai nghĩa 'ngoài ra còn' vs 'ngoại trừ' của 除了...以外.",
    subPoints: [
      { rule: "关于 đứng đầu câu làm chủ đề (hoặc làm định ngữ + 的)", noteVi: "关于这个问题，我有两个建议。" },
      { rule: "除了 A 以外，都 B (loại trừ A) vs 除了 A 以外，还/也 B (bao gồm cả A)", noteVi: "除了他以外，大家都来了 vs 除了英语以外，她还会德语。" },
    ],
    commonMistake: {
      wrong: "我对这个问题没有意见。(đúng) vs 我关于这个问题很感兴趣。(sai)",
      right: "我对这个问题很感兴趣。",
      noteVi: "Cụm cố định 'có hứng thú với' luôn là '对...感兴趣', không dùng '关于'.",
    },
    examples: [
      { sentence: "除了汉语以外，我还正在自学韩语和德语。", phonetic: "Chúle Hànyǔ yǐwài, wǒ hái zhèngzài zìxué Hányǔ hé Déyǔ.", meaningVi: "Ngoài tiếng Trung ra, tôi còn đang tự học tiếng Hàn và tiếng Đức." },
      { sentence: "请大家严格按照考试要求填写答题卡。", phonetic: "Qǐng dàjiā yángé ànzhào kǎoshì yāoqiú tiánxiě dátíkǎ.", meaningVi: "Mời mọi người điền phiếu trả lời đúng theo yêu cầu kỳ thi." },
    ],
    quiz: [
      {
        question: "Chọn giới từ đúng: '___ 中国传统建筑，我读过很多研究资料。'",
        options: ["按照", "关于", "把", "被"],
        correctIndex: 1,
        explanationVi: "Nêu phạm vi chủ đề ở đầu câu ('Về lĩnh vực kiến trúc truyền thống Trung Quốc') dùng '关于'.",
      },
    ],
  },

  // ==================== CHINESE HSK 5 (6 CHUYÊN ĐỀ) ====================
  {
    id: "zh-hsk5-jinguan-wulun",
    languageCode: "zh",
    levelTag: "HSK 5",
    category: "Liên kết & Học thuật",
    title: "Liên từ nâng cao: 尽管...还是 · 无论...都 · 与其...不如 · 宁可...也",
    formula: "尽管 A，还是/但是 B  |  无论 + Nghi vấn，都/也 B  |  与其 A，不如 B (Thà B còn hơn A)",
    summaryVi:
      "Bốn cặp liên từ xương sống của bài đọc & viết luận HSK 5 để thể hiện lập trường lựa chọn, điều kiện vô điều kiện và nhượng bộ mạnh.",
    subPoints: [
      { rule: "无论 / 不管 + 谁/什么/多么/怎么 + 都/也", noteVi: "无论遇到什么困难，我们都要保持乐观。" },
      { rule: "与其 A，不如 B (chọn B) vs 宁可 A，也不 B (chấp nhận A để tránh B)", noteVi: "与其在家玩手机，不如出去跑跑步。" },
    ],
    commonMistake: {
      wrong: "无论明天不下雨，我们都去。",
      right: "无论明天是不是下雨，我们都去。",
      noteVi: "Sau '无论/不管' phải là lựa chọn mở (A还是B, V不V, hoặc từ nghi vấn 什么/怎么).",
    },
    examples: [
      { sentence: "尽管工作非常繁忙，她还是每天抽出半小时阅读。", phonetic: "Jǐnguǎn gōngzuò fēicháng fánmáng, tā háishi měitiān chōuchū bàn xiǎoshí yuèdú.", meaningVi: "Mặc dù công việc rất bận rộn, cô ấy vẫn dành nửa tiếng đọc sách mỗi ngày." },
      { sentence: "与其盲目背单词，不如结合例句反复练习。", phonetic: "Yǔqí mángmù bèi dāncí, bùrú jiéhé lìjù fǎnfù liànxí.", meaningVi: "Thà kết hợp câu ví dụ luyện đi luyện lại còn hơn học vẹt từ đơn mù quáng." },
    ],
    quiz: [
      {
        question: "Chọn cặp từ chuẩn nghĩa 'Thà đi tàu cao tốc còn hơn ngồi xe khách 8 tiếng':",
        options: ["宁可...也不", "与其...不如", "尽管...还是", "只有...才"],
        correctIndex: 1,
        explanationVi: "Cấu trúc so sánh hai phương án và chọn phương án sau là '与其 A，不如 B'.",
      },
    ],
  },
  {
    id: "zh-hsk5-emphasis-adv",
    languageCode: "zh",
    levelTag: "HSK 5",
    category: "Từ loại & Trợ từ",
    title: "Phó từ sắc thái cao cấp (甚至 · 何况 · 反而 · 居然 / 竟然)",
    formula: "A，甚至 B (thậm chí) · A，反而 B (trái lại) · 居然/竟然 (không ngờ lại)",
    summaryVi:
      "Thổi hồn tự nhiên và sắc thái bình luận vào bài viết bằng các phó từ tăng cấp, đảo ngược kỳ vọng và bất ngờ.",
    subPoints: [
      { rule: "居然 / 竟然 (bất ngờ, nằm ngoài dự đoán)", noteVi: "他自学了一年，竟然考过了HSK五级！" },
      { rule: "反而 (kết quả đi ngược lại suy đoán thông thường)", noteVi: "吃了药以后，他的头反而更疼了。" },
    ],
    commonMistake: {
      wrong: "连大人都搬不动，反而小孩更搬不动。",
      right: "连大人都搬不动，何况小孩呢？",
      noteVi: "Dùng '何况' (huống chi) để suy luận tăng cấp, không dùng '反而' (trái lại).",
    },
    examples: [
      { sentence: "这次失误不但没让他灰心，反而激发了他的斗志。", phonetic: "Zhè cì shīwù búdàn méi ràng tā huīxīn, fǎn'ér jīfāle tā de dòuzhì.", meaningVi: "Sai lầm lần này không những không làm anh ấy nản lòng mà trái lại còn khơi dậy ý chí." },
      { sentence: "他精通四种语言，甚至能用德语写诗歌。", phonetic: "Tā jīngtōng sì zhǒng yǔyán, shènzhì néng yòng Déyǔ xiě shīgē.", meaningVi: "Anh ấy thông thạo 4 ngôn ngữ, thậm chí còn viết được thơ bằng tiếng Đức." },
    ],
    quiz: [
      {
        question: "Điền phó từ phù hợp: '我以为这次考试很难，没想到他___拿了满分！'",
        options: ["反而", "居然", "何况", "宁可"],
        correctIndex: 1,
        explanationVi: "Thể hiện sự ngạc nhiên nằm ngoài dự đoán dùng '居然' (hoặc '竟然').",
      },
    ],
  },
  {
    id: "zh-hsk5-written-frames",
    languageCode: "zh",
    levelTag: "HSK 5",
    category: "Liên kết & Học thuật",
    title: "Khung câu văn viết chuẩn (以...为... · 在...下 · 由...组成 · 为...所...)",
    formula: "以 A 为 B (lấy A làm B) · 在 + Điều kiện + 下 · 由 A 组成 (gồm A tạo nên)",
    summaryVi:
      "Chuyển từ văn nói khẩu ngữ sang văn phong báo chí, thuyết trình và luận văn chuẩn HSK 5–6.",
    subPoints: [
      { rule: "在...的支持下 / 影响下 / 带领下", noteVi: "在老师的耐心指导下，我取得了很大进步。" },
      { rule: "为 A 所 V (bị động trang trọng)", noteVi: "他的作品为全世界读者所喜爱。" },
    ],
    commonMistake: {
      wrong: "在朋友帮助，我找到了这份工作。",
      right: "在朋友的帮助下，我找到了这份工作。",
      noteVi: "Khung '在...下' bắt buộc giữ chữ '下' ở cuối cụm điều kiện.",
    },
    examples: [
      { sentence: "现代教育应当以培养独立思考能力为核心。", phonetic: "Xiàndài jiàoyù yīngdāng yǐ péiyǎng dúlì sīkǎo nénglì wéi héxīn.", meaningVi: "Giáo dục hiện đại nên lấy việc rèn luyện tư duy độc lập làm cốt lõi." },
      { sentence: "汉字系统由偏旁部首有机组成。", phonetic: "Hànzì xìtǒng yóu piānpáng bùshǒu yǒujī zǔchéng.", meaningVi: "Hệ thống chữ Hán được cấu tạo hữu cơ từ các bộ thủ." },
    ],
    quiz: [
      {
        question: "Hoàn thành khung văn viết: '___ 团队的共同努力 ___，项目提前顺利完成了。'",
        options: ["以...为", "在...下", "由...组成", "从...到"],
        correctIndex: 1,
        explanationVi: "Khung '在...的努力下' diễn đạt 'dưới sự nỗ lực chung của...'.",
      },
    ],
  },
  {
    id: "zh-hsk5-degree-comp",
    languageCode: "zh",
    levelTag: "HSK 5",
    category: "Bổ ngữ & Cấu trúc",
    title: "Bổ ngữ trình độ cực đại (极了 · 不得了 · 要命 · 慌)",
    formula: "Adj/V + 极了  |  Adj + 得不得了 / 得要命 / 得不行 / 得很",
    summaryVi:
      "Diễn đạt cảm xúc và mức độ cực điểm tự nhiên như người bản xứ (vui cực kỳ, nóng chết đi được, bận không chịu nổi).",
    subPoints: [
      { rule: "极了 gắn trực tiếp (KHÔNG cần 得)", noteVi: "高兴极了, 漂亮极了." },
      { rule: "不得了 / 要命 / 不行 bắt buộc có 得 ở giữa", noteVi: "急得不得了, 累得不行, 热得要命." },
    ],
    commonMistake: {
      wrong: "今天天气热得极了。",
      right: "今天天气热极了。(hoặc 热得不得了)",
      noteVi: "Trước '极了' không chèn '得'; ngược lại trước '不得了' phải có '得'.",
    },
    examples: [
      { sentence: "听说自己获得了奖学金，她高兴极了。", phonetic: "Tīngshuō zìjǐ huòdéle jiǎngxuéjīn, tā gāoxìng jíle.", meaningVi: "Nghe tin mình nhận được học bổng, cô ấy vui mừng cực kỳ." },
      { sentence: "考试前一天晚上，我紧张得不得了。", phonetic: "Kǎoshì qián yì tiān wǎnshang, wǒ jǐnzhāng de bùdéliǎo.", meaningVi: "Tối hôm trước ngày thi, tôi căng thẳng không chịu nổi." },
    ],
    quiz: [
      {
        question: "Chọn cách dùng bổ ngữ trình độ ĐÚNG:",
        options: ["他忙得极了。", "他忙不得了。", "他忙得不得了。", "他极了忙。"],
        correctIndex: 2,
        explanationVi: "Công thức chuẩn là 'Adj + 得不得了' (hoặc 'Adj + 极了' không có 得).",
      },
    ],
  },
  {
    id: "zh-hsk5-existential",
    languageCode: "zh",
    levelTag: "HSK 5",
    category: "Trật tự câu & Cơ bản",
    title: "Câu Tồn hiện (Nơi chốn + V着/了 + Đối tượng không xác định)",
    formula: "Địa điểm (không có 在) + V + 着 (tồn tại) / 了 (xuất hiện/biến mất) + Số lượng + N",
    summaryVi:
      "Miêu tả bức tranh không gian sống động: trên tường treo một bức tranh, ngoài cửa chạy tới một chú chó nhỏ.",
    subPoints: [
      { rule: "Địa điểm đứng đầu câu KHÔNG dùng 在", noteVi: "墙上挂着一幅画 (KHÔNG: 在墙上挂着一幅画)." },
      { rule: "Tân ngữ phía sau thường là vật CHƯA xác định (có số lượng)", noteVi: "屋里走出来两位教授。" },
    ],
    commonMistake: {
      wrong: "在桌子上放着一本词典。",
      right: "桌子上放着一本词典。",
      noteVi: "Câu tồn hiện lấy thẳng từ chỉ vị trí làm chủ ngữ, bỏ chữ '在' đi.",
    },
    examples: [
      { sentence: "教室后面的墙上贴着一张世界地图。", phonetic: "Jiàoshì hòumiàn de qiáng shàng tiēzhe yì zhāng shìjiè dìtú.", meaningVi: "Trên bức tường cuối lớp có dán một tấm bản đồ thế giới." },
      { sentence: "远处慢慢走过来一位白发老人。", phonetic: "Yuǎnchù mànmàn zǒu guòlái yí wèi báifà lǎorén.", meaningVi: "Từ đằng xa chậm rãi đi tới một cụ già tóc bạc." },
    ],
    quiz: [
      {
        question: "Chọn câu tồn hiện đúng chuẩn:",
        options: ["在门外站着三个人。", "门外站着三个人。", "三个人门外站着。", "门外在站着三个人。"],
        correctIndex: 1,
        explanationVi: "Câu tồn hiện đặt thẳng địa điểm '门外' ở đầu câu (không có '在') + 'V着' + số lượng danh từ.",
      },
    ],
  },
  {
    id: "zh-hsk5-interrogative-indef",
    languageCode: "zh",
    levelTag: "HSK 5",
    category: "Câu hỏi & Phủ định",
    title: "Đại từ nghi vấn dùng phiếm chỉ & hô ứng (谁都 · 哪儿也 · 怎么...怎么...)",
    formula: "谁/什么/哪儿 + 都/也 + V  |  Từ nghi vấn A ... 就 ... Từ nghi vấn A",
    summaryVi:
      "Dùng từ để hỏi nhưng KHÔNG phải để hỏi mà để nói 'ai cũng', 'đâu cũng', hoặc hô ứng cực kỳ tự nhiên ('cái gì ngon thì mua cái đó').",
    subPoints: [
      { rule: "Phiếm chỉ toàn bộ: 谁都知道 / 哪儿也不想去", noteVi: "Ai cũng biết / Chẳng muốn đi đâu cả." },
      { rule: "Hô ứng: 哪儿便宜就在哪儿买", noteVi: "Chỗ nào rẻ thì mua ở chỗ đó." },
    ],
    commonMistake: {
      wrong: "你什么时候有空，我就来找你。",
      right: "你什么时候有空，我什么时候就来找你。",
      noteVi: "Mẫu hô ứng lặp lại đúng đại từ nghi vấn (什么时候...什么时候...) để hai vế đối xứng chặt chẽ.",
    },
    examples: [
      { sentence: "周末我哪儿也没去，就在家整理笔记。", phonetic: "Zhōumò wǒ nǎr yě méi qù, jiù zài jiā zhěnglǐ bǐjì.", meaningVi: "Cuối tuần tôi chẳng đi đâu cả, chỉ ở nhà sắp xếp lại ghi chú." },
      { sentence: "谁先到达终点，谁就能赢得奖杯。", phonetic: "Shéi xiān dàodá zhōngdiǎn, shéi jiù néng yíngdé jiǎngbēi.", meaningVi: "Ai tới đích trước thì người đó giành cúp." },
    ],
    quiz: [
      {
        question: "Hoàn thành câu hô ứng: '这本书你想看多久，就看___。'",
        options: ["什么", "多久", "哪里", "怎么"],
        correctIndex: 1,
        explanationVi: "Cấu trúc hô ứng lặp lại đúng đại từ nghi vấn '多久' ở cả hai vế.",
      },
    ],
  },

  // ==================== CHINESE HSK 6 (6 CHUYÊN ĐỀ) ====================
  {
    id: "zh-hsk6-classical-particles",
    languageCode: "zh",
    levelTag: "HSK 6",
    category: "Liên kết & Học thuật",
    title: "Hư từ Văn ngôn trong tiếng Trung hiện đại (之 · 其 · 而 · 于 · 以 · 所)",
    formula: "A 之 B (= A的B) · 其 (= 他的/它的) · 而 (và/nhưng) · 于 (= 在/比/向) · 所 + V",
    summaryVi:
      "Giải mã 6 hư từ văn ngôn xuất hiện dày đặc trong báo chí, hợp đồng, văn học và đề thi HSK 6–9.",
    subPoints: [
      { rule: "之: 三分之一 (1/3), 换言之 (nói cách khác), 随之 (theo đó)", noteVi: "Thay thế 的 hoặc đại từ tân ngữ trong cấu trúc cố định." },
      { rule: "于: 毕业于 (tốt nghiệp tại), 来源于 (bắt nguồn từ), 大于 (lớn hơn)", noteVi: "Thay cho 在, 从, 比 trong văn trang trọng." },
    ],
    commonMistake: {
      wrong: "他毕业在北京大学。(văn phong chưa chuẩn)",
      right: "他毕业于北京大学。",
      noteVi: "Trong văn viết chuẩn, '毕业' đi trực tiếp với '于 + tên trường'.",
    },
    examples: [
      { sentence: "这项研究不仅具有理论意义，而且富含实用价值。", phonetic: "Zhè xiàng yánjiū bùjǐn jùyǒu lǐlùn yìyì, érqiě fùhán shíyòng jiàzhí.", meaningVi: "Nghiên cứu này không chỉ có ý nghĩa lý luận mà còn giàu giá trị thực tiễn." },
      { sentence: "正如专家所言，语言学习贵在持之以恒。", phonetic: "Zhèngrú zhuānjiā suǒ yán, yǔyán xuéxí guìzài chízhīyǐhéng.", meaningVi: "Đúng như chuyên gia đã nói, học ngôn ngữ quý ở sự bền bỉ." },
    ],
    quiz: [
      {
        question: "Chọn hư từ phù hợp: '这部纪录片取材___真实的乡村教育故事。'",
        options: ["之", "于", "其", "所"],
        correctIndex: 1,
        explanationVi: "'取材于' (lấy chất liệu từ) dùng giới từ văn ngôn '于'.",
      },
    ],
  },
  {
    id: "zh-hsk6-formal-pairs",
    languageCode: "zh",
    levelTag: "HSK 6",
    category: "Liên kết & Học thuật",
    title: "Cấu trúc liên hợp trang trọng (非但...反而 · 与其说...不如说 · 尚且...何况 · 鉴于)",
    formula: "非但 A，反而 B  |  与其说 A，不如说 B (Nói là A thì đúng hơn là B)  |  鉴于 A，因此 B",
    summaryVi:
      "Nâng tầm nghị luận sắc bén để phân tích bản chất vấn đề, lập luận phản biện và nêu căn cứ quyết định.",
    subPoints: [
      { rule: "与其说 A，不如说 B", noteVi: "Điều chỉnh cách định nghĩa sao cho chính xác hơn (与其说他聪明，不如说他极度自律)." },
      { rule: "鉴于 + tình hình thực tế，... (Xét thấy...)", noteVi: "Dùng nhiều trong thông báo, chính sách và báo cáo." },
    ],
    commonMistake: {
      wrong: "鉴于天气太好，我们取消了活动。(sai logic)",
      right: "鉴于极端天气预警，主办方决定延期举行活动。",
      noteVi: "'鉴于' luôn dẫn ra một căn cứ hợp lý, mang sắc thái nghiêm túc cho quyết định phía sau.",
    },
    examples: [
      { sentence: "与其说这是一次竞争，不如说是一场互相学习的交流。", phonetic: "Yǔqí shuō zhè shì yí cì jìngzhēng, bùrú shuō shì yì chǎng hùxiāng xuéxí de jiāoliú.", meaningVi: "Thay vì nói đây là một cuộc cạnh tranh, đúng hơn là một buổi giao lưu học hỏi lẫn nhau." },
      { sentence: "成年人尚且感到吃力，何况刚入门的孩子呢？", phonetic: "Chéngniánrén shàngqiě gǎndào chīlì, hékuàng gāng rùmén de háizi ne?", meaningVi: "Người lớn còn thấy vất vả, huống chi là trẻ nhỏ mới nhập môn?" },
    ],
    quiz: [
      {
        question: "Hoàn thành câu: '___ 说他运气好，___ 说他早就做好了万全准备。'",
        options: ["不仅...而且", "与其...不如", "非但...反而", "尚且...何况"],
        correctIndex: 1,
        explanationVi: "'与其说 A，不如说 B' diễn đạt sắc thái 'nói là A thì thà nói là B còn chuẩn xác hơn'.",
      },
    ],
  },
  {
    id: "zh-hsk6-chengyu-syntax",
    languageCode: "zh",
    levelTag: "HSK 6",
    category: "Từ loại & Trợ từ",
    title: "Chức năng ngữ pháp của Thành ngữ 4 chữ (成语) trong câu phức",
    formula: "Thành ngữ làm Vị ngữ / Định ngữ (+ 的) / Trạng ngữ (+ 地) / Bổ ngữ",
    summaryVi:
      "Sử dụng chính xác thành ngữ HSK 6 theo đúng từ loại và tránh lỗi trùng nghĩa (病句) rất hay bị bẫy trong phần Đọc 1 HSK 6.",
    subPoints: [
      { rule: "Tránh trùng lặp nghĩa với thành ngữ", noteVi: "KHÔNG viết '忍俊不禁地笑起来' (vì 忍俊不禁 đã có nghĩa là bật cười rồi!)." },
      { rule: "Tránh dùng sai đối tượng", noteVi: "美轮美奂 chỉ dùng khen kiến trúc đẹp lộng lẫy, không khen quần áo hay cảnh thiên nhiên." },
    ],
    commonMistake: {
      wrong: "听完这个笑话，大家忍俊不禁地大笑起来。",
      right: "听完这个笑话，大家忍俊不禁。",
      noteVi: "Đây là lỗi câu sai (病句) kinh điển HSK 6: lặp nghĩa giữa thành ngữ và cụm động từ đi kèm.",
    },
    examples: [
      { sentence: "只要循序渐进地积累，外语水平定会显著提升。", phonetic: "Zhǐyào xúnxùjiànjìn de jīlěi, wàiyǔ shuǐpíng dìng huì xiǎnzhù tíshēng.", meaningVi: "Chỉ cần tích lũy từng bước theo trình tự, trình độ ngoại ngữ chắc chắn sẽ tăng rõ rệt." },
      { sentence: "这个方案既省时又高效，真是一举两得。", phonetic: "Zhège fāng'àn jì shěngshí yòu gāoxiào, zhēn shì yìjǔliǎngdé.", meaningVi: "Phương án này vừa tiết kiệm thời gian vừa hiệu quả, đúng là một công đôi việc." },
    ],
    quiz: [
      {
        question: "Câu nào KHÔNG mắc lỗi trùng lặp ngữ nghĩa với thành ngữ?",
        options: [
          "他心里非常感激，由衷地发自内心地道谢。",
          "面对突发状况，她依然从容不迫地完成了汇报。",
          "这个问题显而易见地很明显。",
          "游客们接踵而至地一个接一个赶来。",
        ],
        correctIndex: 1,
        explanationVi: "Các đáp án A, C, D đều lặp nghĩa thừa; chỉ B dùng '从容不迫地' (bình tĩnh ung dung) chuẩn xác.",
      },
    ],
  },
  {
    id: "zh-hsk6-subtle-adverbs",
    languageCode: "zh",
    levelTag: "HSK 6",
    category: "Từ loại & Trợ từ",
    title: "Cặp phó từ sắc thái cao cấp (未免 vs 难免 · 何必 vs 何尝 · 无非 vs 莫非)",
    formula: "未免 (e rằng hơi quá) vs 难免 (khó tránh khỏi) · 何必 (cần gì phải) vs 何尝 (nào có từng)",
    summaryVi:
      "Phân biệt 3 cặp phó từ rất giống mặt chữ nhưng hoàn toàn khác ý nghĩa — trọng tâm phần Điền từ HSK 6.",
    subPoints: [
      { rule: "未免 + đánh giá hơi tiêu cực (e rằng hơi...)", noteVi: "这么点小事就发脾气，未免太冲动了。" },
      { rule: "难免 + sự việc khách quan khó tránh khỏi", noteVi: "刚开始说外语，难免会紧张出错。" },
      { rule: "无非 (chẳng qua chỉ là) vs 莫非 (chẳng lẽ nào?)", noteVi: "他来无非是想借书 vs 莫非你已经忘了？" },
    ],
    commonMistake: {
      wrong: "初学中文，未免会遇到声调问题。",
      right: "初学中文，难免会遇到声调问题。",
      noteVi: "'Khó tránh khỏi việc gặp vấn đề thanh điệu' là sự thật khách quan → dùng '难免', không dùng '未免'.",
    },
    examples: [
      { sentence: "只凭第一印象就下结论，未免显得有些武断。", phonetic: "Zhǐ píng dì yī yìnxiàng jiù xià jiélùn, wèimiǎn xiǎnde yǒuxiē wǔduàn.", meaningVi: "Chỉ dựa vào ấn tượng đầu tiên mà kết luận e rằng tỏ ra hơi võ đoán." },
      { sentence: "人生难免经历挫折，关键在于如何调整心态。", phonetic: "Rénshēng nánmiǎn jīnglì cuòzhé, guānjiàn zàiyú rúhé tiáozhěng xīntài.", meaningVi: "Cuộc đời khó tránh khỏi trắc trở, mấu chốt nằm ở cách điều chỉnh tâm thế." },
    ],
    quiz: [
      {
        question: "Chọn phó từ đúng: '这件事其实很简单，你___为此整夜失眠呢？'",
        options: ["难免", "何必", "无非", "莫非"],
        correctIndex: 1,
        explanationVi: "'何必' dùng trong câu phản vấn mang nghĩa 'cần gì phải...'.",
      },
    ],
  },
  {
    id: "zh-hsk6-bingju-diagnosis",
    languageCode: "zh",
    levelTag: "HSK 6",
    category: "Câu & Mệnh đề",
    title: "Chẩn đoán 4 lỗi Câu sai kinh điển (病句: Thiếu chủ ngữ · Phối hợp sai · Trùng khung)",
    formula: "Tránh: 通过...使... (mất chủ ngữ) · 能否...是 (2 mặt đối 1 mặt) · 避免不再 (phủ định thừa)",
    summaryVi:
      "Bốn công thức vàng giải nhanh phần 10 câu tìm lỗi sai (语病) nổi tiếng khó nhất trong đề thi HSK 6.",
    subPoints: [
      { rule: "Lỗi mất chủ ngữ: 通过/由于 + A + 使/让 + B", noteVi: "Phải bỏ '通过' HOẶC bỏ '使' để câu còn chủ ngữ!" },
      { rule: "Lỗi 2 mặt không khớp 1 mặt: 能否 / 是否 ↔ 关键 / 成功", noteVi: "能否取得成功，关键在于是否坚持 (cả hai vế đều có 2 mặt)." },
      { rule: "Lỗi phủ định kép ngược nghĩa: 切忌不要 / 避免不再", noteVi: "切忌 và 避免 đã mang nghĩa phủ định → bỏ 不要/不再." },
    ],
    commonMistake: {
      wrong: "通过这次培训，使我掌握了正确的学习方法。",
      right: "通过这次培训，我掌握了正确的学习方法。",
      noteVi: "Dùng cả '通过' lẫn '使' làm cả câu bị khuyết hoàn toàn chủ ngữ!",
    },
    examples: [
      { sentence: "切忌在考前熬夜，以免影响第二天的发挥。", phonetic: "Qièjì zài kǎoqián áoyè, yǐmiǎn yǐngxiǎng dì èr tiān de fāhuī.", meaningVi: "Tuyệt đối tránh thức khuya trước kỳ thi để khỏi ảnh hưởng phong độ hôm sau." },
      { sentence: "能否按期完成任务，取决于团队是否高效协作。", phonetic: "Néngfǒu ànqī wánchéng rènwu, qǔjuéyú tuánduì shìfǒu gāoxiào xiézuò.", meaningVi: "Có hoàn thành đúng hạn được hay không phụ thuộc vào việc nhóm có phối hợp hiệu quả hay không." },
    ],
    quiz: [
      {
        question: "Câu nào dưới đây ĐÚNG ngữ pháp (KHÔNG có lỗi 病句)?",
        options: [
          "由于天气原因，使航班推迟了两个小时。",
          "为了防止此类事故不再发生，公司加强了检查。",
          "这次跨文化交流活动让我开阔了眼界。",
          "学习成绩的好坏，关键在于努力程度很高。",
        ],
        correctIndex: 2,
        explanationVi: "A khuyết chủ ngữ (由于...使); B thừa phủ định (防止...不再); D lệch 2 mặt vs 1 mặt; chỉ C hoàn toàn chuẩn.",
      },
    ],
  },
  {
    id: "zh-hsk6-complex-analysis",
    languageCode: "zh",
    levelTag: "HSK 6",
    category: "Liên kết & Học thuật",
    title: "Cấu trúc câu phức dài chuẩn HSK 6–9 (Phân tách Chủ–Vị–Tân & Định ngữ đa tầng)",
    formula: "[Định ngữ thời gian/địa điểm/sở hữu/miêu tả] 的 + Chủ ngữ + [Trạng ngữ] + Vị ngữ + Tân ngữ",
    summaryVi:
      "Kỹ thuật 'rút xương sống câu' giúp đọc hiểu nhanh các đoạn văn báo chí, kinh tế và khoa học dài 40–60 chữ Hán.",
    subPoints: [
      { rule: "Thứ tự định ngữ đa tầng chuẩn", noteVi: "Sở hữu → Thời gian/Nơi chốn → Số lượng → Cụm động từ → Tính từ → Danh từ chính." },
      { rule: "Mẹo đọc nhanh câu dài", noteVi: "Tìm động từ vị ngữ chính trước, lược bỏ tạm các cụm '...的' để nắm ngay ý cốt lõi S–V–O." },
    ],
    commonMistake: {
      wrong: "那件刚买的很漂亮的我姐姐的蓝色大衣。",
      right: "我姐姐刚买的那件很漂亮的蓝色大衣。",
      noteVi: "Định ngữ sở hữu (我姐姐) luôn đứng đầu, tiếp đến cụm động từ (刚买的), chỉ thị số lượng (那件), rồi tính từ miêu tả (很漂亮的蓝色).",
    },
    examples: [
      { sentence: "该研究报告系统梳理了近十年来人工智能对语言教学模式的深远影响。", phonetic: "Gāi yánjiū bàogào xìtǒng shūlǐle jìn shí nián lái réngōng zhìnéng duì yǔyán jiàoxué móshì de shēnyuǎn yǐngxiǎng.", meaningVi: "Báo cáo nghiên cứu này hệ thống hóa ảnh hưởng sâu rộng của AI lên mô hình dạy ngôn ngữ trong 10 năm qua." },
    ],
    quiz: [
      {
        question: "Trong câu '由多国学者联合编写的这本词典收录了五万余条词汇', khung xương chính (S–V–O) là:",
        options: ["多国学者编写词典", "词典收录词汇", "学者收录词汇", "编写五万条词汇"],
        correctIndex: 1,
        explanationVi: "Lược bỏ định ngữ dài trước '词典', khung cốt lõi của câu là '词典 收录 词汇' (Từ điển thu thập từ vựng).",
      },
    ],
  },
];
