import type { GrammarLesson } from "./types";

export const KO_GRAMMAR_LESSONS: GrammarLesson[] = [
  // ==================== KOREAN TOPIK 1 (6 CHUYÊN ĐỀ) ====================
  {
    id: "ko-t1-sov-endings",
    languageCode: "ko",
    levelTag: "TOPIK 1",
    category: "Trật tự câu & Đuôi câu",
    title: "Trật tự câu SOV & Đuôi câu lịch sự -(으)ㅂ니다 / -아/어요 / 이다",
    formula: "Chủ ngữ + Tân ngữ + Động từ/Tính từ (cuối câu)  |  N + 이에요 / 예요",
    summaryVi:
      "Khác với tiếng Việt (S-V-O), tiếng Hàn LUÔN đặt động từ/tính từ ở CUỐI CÂU và chia đuôi theo mức độ lịch sự.",
    subPoints: [
      { rule: "N + 이에요 (có Batchim) / 예요 (không Batchim)", noteVi: "학생이에요 (là học sinh) vs 의사예요 (là bác sĩ)." },
      { rule: "Gốc có ㅏ/ㅗ → -아요 · Khác → -어요 · 하다 → 해요", noteVi: "가다 → 가요, 먹다 → 먹어요, 공부하다 → 공부해요." },
      { rule: "Trang trọng -(으)ㅂ니다 (gặp đối tác, phát biểu)", noteVi: "먹습니다 (có Batchim) · 갑니다 (không Batchim)." },
    ],
    commonMistake: {
      wrong: "저는 마셔요 커피를. / 저는 학생예요.",
      right: "저는 커피를 마셔요. / 저는 학생이에요.",
      noteVi: "Động từ (마셔요) đứng cuối câu; '학생' có phụ âm cuối ㅇ nên phải dùng '이에요'.",
    },
    examples: [
      { sentence: "안녕하세요! 저는 베트남 사람이에요.", phonetic: "An-nyeong-ha-se-yo! Jeo-neun Be-teu-nam sa-ram-i-e-yo.", meaningVi: "Xin chào! Tôi là người Việt Nam." },
      { sentence: "매일 아침 한국어를 공부해요.", phonetic: "Mae-il a-chim Han-gu-geo-reul gong-bu-hae-yo.", meaningVi: "Mỗi sáng tôi đều học tiếng Hàn." },
    ],
    quiz: [
      {
        question: "Chọn cách chia đuôi -아/어요 ĐÚNG cho động từ '보다 (xem)' và '공부하다 (học)':",
        options: ["보어요 / 공부하요", "봐요 / 공부해요", "봐어요 / 공부하어요", "보아요 / 공부하에요"],
        correctIndex: 1,
        explanationVi: "보 + 아요 rút gọn thành '봐요'; mọi động từ đuôi 하다 luôn chia thành '해요'.",
      },
    ],
  },
  {
    id: "ko-t1-particles-core",
    languageCode: "ko",
    levelTag: "TOPIK 1",
    category: "Trợ từ & Danh từ",
    title: "Trợ từ Chủ đề (은/는), Chủ ngữ (이/가) & Tân ngữ (을/를)",
    formula: "Có Batchim: 은 · 이 · 을  |  Không Batchim: 는 · 가 · 를",
    summaryVi:
      "Trợ từ gắn trực tiếp sau danh từ để xác định vai trò trong câu, đồng thời phân biệt sắc thái nhấn mạnh giữa 은/는 và 이/가.",
    subPoints: [
      { rule: "은/는: giới thiệu chủ đề chung, so sánh tương phản", noteVi: "사과는 좋아하지만 바나나는 안 좋아해요." },
      { rule: "이/가: nêu thông tin mới, nhấn mạnh chủ thể hành động", noteVi: "누가 왔어요? — 민수 씨가 왔어요." },
      { rule: "을/를: gắn sau tân ngữ trực tiếp của ngoại động từ", noteVi: "책을 읽어요, 음악을 들어요." },
    ],
    commonMistake: {
      wrong: "저는 책이 읽어요. / 친구을 만나요.",
      right: "저는 책을 읽어요. / 친구를 만나요.",
      noteVi: "Tân ngữ của động từ '읽다' dùng '을/를'; '친구' không có Batchim nên gắn '를'.",
    },
    examples: [
      { sentence: "오늘 날씨가 정말 따뜻해요.", phonetic: "O-neul nal-ssi-ga jeong-mal tta-tteut-hae-yo.", meaningVi: "Thời tiết hôm nay thật sự ấm áp." },
      { sentence: "저는 영화를 보지만 동생은 게임을 해요.", phonetic: "Jeo-neun yeong-hwa-reul bo-ji-man dong-saeng-eun ge-im-eul hae-yo.", meaningVi: "Tôi thì xem phim còn em tôi thì chơi game." },
    ],
    quiz: [
      {
        question: "Điền trợ từ đúng: '저는 매일 도서관에서 책___ 읽고 커피___ 마셔요.'",
        options: ["을 / 를", "를 / 을", "이 / 가", "은 / 는"],
        correctIndex: 0,
        explanationVi: "'책' có Batchim ㄱ → 을; '커피' không có Batchim → 를.",
      },
    ],
  },
  {
    id: "ko-t1-location-time",
    languageCode: "ko",
    levelTag: "TOPIK 1",
    category: "Trợ từ & Danh từ",
    title: "Trợ từ Địa điểm & Thời gian (에 · 에서 · 부터~까지 · 하고/와/과)",
    formula: "에 (tồn tại / đích đến / giờ)  |  에서 (nơi diễn ra hành động / xuất phát từ)",
    summaryVi:
      "Phân biệt cực kỳ quan trọng giữa 에 và 에서 cùng cách nối danh từ và khoảng thời gian/địa điểm.",
    subPoints: [
      { rule: "에: đứng với 있다/없다 (có ở đâu), 가다/오다 (đi/đến đâu), và mốc thời gian (9시에)", noteVi: "학교에 가요. 집에 있어요. 8시에 일어나요." },
      { rule: "에서: nơi diễn ra hành động cụ thể (ăn, học, làm việc...)", noteVi: "식당에서 밥을 먹어요. 카페에서 공부해요." },
      { rule: "Thời gian không gắn 에", noteVi: "오늘, 내일, 어제, 지금, 언제 KHÔNG gắn 에!" },
    ],
    commonMistake: {
      wrong: "저는 도서관에 한국어를 공부해요. / 내일에 만나요.",
      right: "저는 도서관에서 한국어를 공부해요. / 내일 만나요.",
      noteVi: "'Học' là hành động diễn ra tại thư viện → dùng '에서'; trước '내일' không thêm '에'.",
    },
    examples: [
      { sentence: "아침 9시부터 오후 6시까지 회사에서 일해요.", phonetic: "A-chim a-hop-si-bu-teo o-hu yeo-seot-si-kka-ji hoe-sa-e-seo il-hae-yo.", meaningVi: "Tôi làm việc ở công ty từ 9 giờ sáng đến 6 giờ chiều." },
      { sentence: "서울에서 부산까지 KTX로 두 시간 반 걸려요.", phonetic: "Seo-ul-e-seo Bu-san-kka-ji KTX-ro du si-gan ban geol-lyeo-yo.", meaningVi: "Từ Seoul đến Busan đi tàu KTX mất 2 tiếng rưỡi." },
    ],
    quiz: [
      {
        question: "Chọn trợ từ đúng: '어제 친구하고 공원___ 산책했어요.'",
        options: ["에", "에서", "을", "로"],
        correctIndex: 1,
        explanationVi: "'Đi dạo' (산책하다) là hành động diễn ra tại công viên → dùng '에서'.",
      },
    ],
  },
  {
    id: "ko-t1-negation",
    languageCode: "ko",
    levelTag: "TOPIK 1",
    category: "Thì & Động từ",
    title: "Phủ định ý chí (안 / -지 않다) vs Phủ định khả năng (못 / -지 못하다)",
    formula: "안 + V/Adj = V/Adj + 지 않다 (không làm)  |  못 + V = V + 지 못하다 (không thể làm)",
    summaryVi:
      "Phân biệt rõ 'không làm vì không muốn' (안) với 'muốn nhưng không thể làm được' (못), và vị trí đặc biệt với động từ đuôi 하다.",
    subPoints: [
      { rule: "Động từ N + 하다: tách 안/못 vào TRƯỚC 하다", noteVi: "공부 안 해요 (KHÔNG: 안 공부해요!); 운동 못 해요." },
      { rule: "Phủ định của 있다 là 없다 · 알다 là 모르다", noteVi: "Không nói 안 있다 hay 안 알다!" },
    ],
    commonMistake: {
      wrong: "저는 어제 안 운동했어요 và 저는 수영을 안 할 수 있어요.",
      right: "저는 어제 운동을 안 했어요 và 저는 수영을 못 해요.",
      noteVi: "Với danh từ + 하다 (운동하다), đặt '안/못' ngay trước '하다'; không biết bơi (khả năng) dùng '못'.",
    },
    examples: [
      { sentence: "오늘은 피곤해서 외출하지 않을 거예요.", phonetic: "O-neu-reun pi-gon-hae-seo oe-chul-ha-ji a-neul geo-ye-yo.", meaningVi: "Hôm nay mệt nên tôi sẽ không ra ngoài." },
      { sentence: "시간이 없어서 아침을 못 먹었어요.", phonetic: "Si-ga-ni eop-seo-seo a-chi-meul mot meo-geo-sseo-yo.", meaningVi: "Vì không có thời gian nên tôi không ăn sáng được." },
    ],
    quiz: [
      {
        question: "Diễn đạt 'Vì đau chân nên tôi không thể chạy được' dùng cách nào chuẩn nhất?",
        options: ["다리가 아파서 안 뛰어요.", "다리가 아파서 못 뛰어요.", "다리가 아파서 뛰지 않아요.", "다리가 아파서 없어요."],
        correctIndex: 1,
        explanationVi: "Do hoàn cảnh bất khả kháng (đau chân) không thể chạy → dùng phủ định khả năng '못'.",
      },
    ],
  },
  {
    id: "ko-t1-tenses",
    languageCode: "ko",
    levelTag: "TOPIK 1",
    category: "Thì & Động từ",
    title: "Thì Quá khứ (-았/었어요) & Thì Tương lai (-(으)ㄹ 거예요)",
    formula: "Quá khứ: V/Adj + 았/었/했어요  |  Tương lai: V + (으)ㄹ 거예요",
    summaryVi:
      "Chia đúng quá khứ và tương lai cho mọi động từ, tính từ để kể lại kỷ niệm hôm qua và lên kế hoạch cuối tuần.",
    subPoints: [
      { rule: "Quá khứ theo nguyên âm gốc: ㅏ/ㅗ → -았어요 · Khác → -었어요 · 하다 → 했어요", noteVi: "가다 → 갔어요, 먹다 → 먹었어요, 공부하다 → 공부했어요." },
      { rule: "Tương lai: Có Batchim → -을 거예요 · Không Batchim / ㄹ → -ㄹ 거예요", noteVi: "먹을 거예요 · 갈 거예요 · 만들 거예요." },
    ],
    commonMistake: {
      wrong: "내일 친구를 만났을 거예요. (ý là sẽ gặp)",
      right: "내일 친구를 만날 거예요.",
      noteVi: "Dự định tương lai chỉ gắn -(으)ㄹ 거예요 trực tiếp vào gốc động từ '만나-'.",
    },
    examples: [
      { sentence: "지난 주말에 가족과 함께 영화를 봤어요.", phonetic: "Ji-nan ju-ma-re ga-jok-gwa ham-kke yeong-hwa-reul bwa-sseo-yo.", meaningVi: "Cuối tuần trước tôi đã xem phim cùng gia đình." },
      { sentence: "다음 달에 제주도로 여행을 갈 거예요.", phonetic: "Da-eum da-re Je-ju-do-ro yeo-haeng-eul gal geo-ye-yo.", meaningVi: "Tháng sau tôi sẽ đi du lịch đảo Jeju." },
    ],
    quiz: [
      {
        question: "Chia quá khứ cho '마시다 (uống)' và tương lai cho '읽다 (đọc)':",
        options: ["마셨어요 / 읽을 거예요", "마쌌어요 / 읽ㄹ 거예요", "마시었어요 / 읽는 거예요", "마싰어요 / 읽을 거예요"],
        correctIndex: 0,
        explanationVi: "마시 + 었어요 rút thành '마셨어요'; '읽다' có Batchim nên tương lai là '읽을 거예요'.",
      },
    ],
  },
  {
    id: "ko-t1-numbers",
    languageCode: "ko",
    levelTag: "TOPIK 1",
    category: "Trợ từ & Danh từ",
    title: "Hai hệ thống Số đếm: Thuần Hàn (하나, 둘) & Hán Hàn (일, 이)",
    formula: "Thuần Hàn + giờ/tuổi/cái/người (한 시, 두 개)  |  Hán Hàn + phút/ngày/tháng/tiền/tầng (삼십 분, 오천 원)",
    summaryVi:
      "Nắm chắc khi nào dùng số Thuần Hàn và khi nào dùng số Hán Hàn, đặc biệt cách kết hợp 'Giờ Thuần Hàn + Phút Hán Hàn' khi xem đồng hồ!",
    subPoints: [
      { rule: "4 số Thuần Hàn rút gọn trước đơn vị", noteVi: "하나 → 한 · 둘 → 두 · 셋 → 세 · 넷 → 네 · 스물 → 스무 (VD: 한 개, 두 명, 세 시, 네 살)." },
      { rule: "Đọc giờ chuẩn Hàn Quốc", noteVi: "3:25 = 세 시 이십오 분 (Giờ dùng Thuần Hàn, Phút dùng Hán Hàn!)." },
    ],
    commonMistake: {
      wrong: "지금 삼 시 둘십 분이에요. / 커피 하나 잔 주세요.",
      right: "지금 세 시 이십 분이에요. / 커피 한 잔 주세요.",
      noteVi: "Giờ dùng Thuần Hàn (세 시), phút dùng Hán Hàn (이십 분), và 하나 đứng trước đơn vị rút thành '한'.",
    },
    examples: [
      { sentence: "사과 세 개하고 오렌지 두 개 주세요.", phonetic: "Sa-gwa se gae-ha-go o-ren-ji du gae ju-se-yo.", meaningVi: "Cho tôi 3 quả táo và 2 quả cam ạ." },
      { sentence: "지금은 오후 다섯 시 삼십 분이에요.", phonetic: "Ji-geu-meun o-hu da-seot si sam-sip bun-i-e-yo.", meaningVi: "Bây giờ là 5 giờ 30 phút chiều." },
    ],
    quiz: [
      {
        question: "Cách đọc đúng cho '2 giờ 15 phút' trong tiếng Hàn là:",
        options: ["이 시 십오 분", "두 시 십오 분", "둘 시 열다섯 분", "두 시 열다섯 분"],
        correctIndex: 1,
        explanationVi: "Giờ dùng Thuần Hàn rút gọn (두 시), phút dùng Hán Hàn (십오 분).",
      },
    ],
  },

  // ==================== KOREAN TOPIK 2 (6 CHUYÊN ĐỀ) ====================
  {
    id: "ko-t2-causes",
    languageCode: "ko",
    levelTag: "TOPIK 2",
    category: "Liên kết & Mệnh đề",
    title: "Biểu đạt Nguyên nhân: -아/어서 vs -(으)니까 vs 때문에",
    formula: "V/Adj + 아/어서 (nguyên nhân tự nhiên)  |  V/Adj + (으)니까 (đi với mệnh lệnh/rủ rê)  |  N + 때문에",
    summaryVi:
      "Phân biệt 3 cấu trúc 'vì... nên...' quan trọng nhất sơ-trung cấp — tránh lỗi sai mất điểm nặng trong TOPIK I & II.",
    subPoints: [
      { rule: "-아/어서: KHÔNG chia quá khứ trước 서 và KHÔNG dùng với mệnh lệnh -(으)세요 / rủ rê -(으)ㅂ시다", noteVi: "비가 와서 집에 있어요 (KHÔNG: 비가 왔어서 / 비가 와서 우산을 쓰세요)." },
      { rule: "-(으)니까: ĐƯỢC phép chia quá khứ (-았/었으니까) và đi với mệnh lệnh/đề nghị!", noteVi: "비가 오니까 우산을 쓰세요 (Trời mưa nên hãy che ô đi)." },
    ],
    commonMistake: {
      wrong: "어제 배가 아팠어서 병원에 갔어요. / 추워서 창문을 닫으세요.",
      right: "어제 배가 아파서 병원에 갔어요. / 추우니까 창문을 닫으세요.",
      noteVi: "Trước -아/어서 không chia quá khứ; vế sau là mệnh lệnh (닫으세요) phải dùng -(으)니까.",
    },
    examples: [
      { sentence: "길이 많이 막히니까 지하철을 타고 갑시다.", phonetic: "Gi-ri ma-ni ma-ki-ni-kka ji-ha-cheo-reul ta-go gap-si-da.", meaningVi: "Đường đang tắc lắm nên chúng ta đi tàu điện ngầm nhé." },
      { sentence: "감기 때문에 오늘 수업에 못 갔어요.", phonetic: "Gam-gi ttae-mu-ne o-neul su-eo-be mot ga-sseo-yo.", meaningVi: "Vì bị cảm nên hôm nay tôi không đi học được." },
    ],
    quiz: [
      {
        question: "Chọn cấu trúc đúng: '내일 일찍 일어나야 ___ 오늘 밤에 일찍 자세요.'",
        options: ["해서", "하니까", "했어서", "하기 때문에"],
        correctIndex: 1,
        explanationVi: "Vế sau là câu mệnh lệnh '자세요' → bắt buộc dùng '-(으)니까' (하니까).",
      },
    ],
  },
  {
    id: "ko-t2-intention-ability",
    languageCode: "ko",
    levelTag: "TOPIK 2",
    category: "Thì & Động từ",
    title: "Mong muốn (-고 싶다), Dự định (-(으)려고 하다) & Khả năng (-(으)ㄹ 수 있다/없다)",
    formula: "V + 고 싶다 (muốn)  |  V + (으)려고 하다 (định làm)  |  V + (으)ㄹ 수 있다/없다 (có thể/không thể)",
    summaryVi:
      "Diễn tả mục tiêu học tập, dự định tương lai và khả năng thực hiện công việc hằng ngày.",
    subPoints: [
      { rule: "Ngôi thứ 3 dùng -고 싶어하다 (không dùng -고 싶다)", noteVi: "저는 가고 싶어요 vs 민수 씨는 가고 싶어해요." },
      { rule: "-(으)ㄹ 줄 알다/모르다 (biết/không biết cách làm kỹ năng)", noteVi: "운전할 줄 알아요 (Tôi biết lái xe)." },
    ],
    commonMistake: {
      wrong: "동생이 한국에 가고 싶어요.",
      right: "동생이 한국에 가고 싶어해요.",
      noteVi: "Khi nói về mong muốn của ngôi thứ 3 (em tôi, anh ấy), đổi '-고 싶다' thành '-고 싶어하다'.",
    },
    examples: [
      { sentence: "올해 안에 TOPIK 4급을 따려고 해요.", phonetic: "Ol-hae a-ne TOPIK sa-geu-beul tta-ryeo-go hae-yo.", meaningVi: "Tôi dự định thi đỗ TOPIK 4 trong năm nay." },
      { sentence: "이 앱으로 네 개 언어를 모두 배울 수 있어요.", phonetic: "I ae-beu-ro ne gae eo-neo-reul mo-du bae-ul su i-sseo-yo.", meaningVi: "Với ứng dụng này bạn có thể học cả bốn ngôn ngữ." },
    ],
    quiz: [
      {
        question: "Điền vào chỗ trống: '저는 아직 김치를 만들 ___ 몰라요.' (Tôi vẫn chưa biết cách làm kim chi)",
        options: ["수", "줄", "것", "때"],
        correctIndex: 1,
        explanationVi: "Biết hay không biết CÁCH làm một kỹ năng dùng '-(으)ㄹ 줄 알다/모르다'.",
      },
    ],
  },
  {
    id: "ko-t2-permission-request",
    languageCode: "ko",
    levelTag: "TOPIK 2",
    category: "Trật tự câu & Đuôi câu",
    title: "Đề nghị (-(으)세요 / -(으)ㄹ까요?) · Xin phép (-아/어도 되다) · Cấm đoán (-(으)면 안 되다)",
    formula: "V + 아/어도 되다 (làm cũng được)  |  V + (으)면 안 되다 (không được làm)  |  V + 아/어야 되다 (phải làm)",
    summaryVi:
      "Bộ tứ cấu trúc giao tiếp thiết yếu ở lớp học, sân bay, nhà hàng và nơi công cộng.",
    subPoints: [
      { rule: "-(으)ㄹ까요? (Chúng ta làm nhé? / Tôi làm giúp nhé?)", noteVi: "창문을 좀 열까요? (Tôi mở cửa sổ nhé?)" },
      { rule: "-아/어야 되다/하다 (Nghĩa vụ bắt buộc phải làm)", noteVi: "내일까지 보고서를 제출해야 돼요." },
    ],
    commonMistake: {
      wrong: "여기에서 사진을 찍어면 안 돼요.",
      right: "여기에서 사진을 찍으면 안 돼요.",
      noteVi: "Gắn trực tiếp -(으)면 vào gốc động từ '찍-' → '찍으면', không chia -아/어 trước 면.",
    },
    examples: [
      { sentence: "실례지만 여기에 앉아도 될까요?", phonetic: "Sil-lye-ji-man yeo-gi-e an-ja-do doel-kka-yo?", meaningVi: "Xin lỗi, tôi ngồi ở đây có được không ạ?" },
      { sentence: "도서관에서는 큰 소리로 통화하면 안 됩니다.", phonetic: "Do-seo-gwa-ne-seo-neun keun so-ri-ro tong-hwa-ha-myeon an doem-ni-da.", meaningVi: "Trong thư viện không được gọi điện nói chuyện to tiếng." },
    ],
    quiz: [
      {
        question: "Chọn câu xin phép lịch sự 'Tôi mở cửa sổ một chút có được không?':",
        options: ["창문을 좀 열면 안 돼요?", "창문을 좀 열어도 돼요?", "창문을 좀 열어야 돼요?", "창문을 좀 열지 마세요."],
        correctIndex: 1,
        explanationVi: "Xin phép làm gì có được không dùng '-아/어도 돼요?'.",
      },
    ],
  },
  {
    id: "ko-t2-modifiers",
    languageCode: "ko",
    levelTag: "TOPIK 2",
    category: "Trợ từ & Danh từ",
    title: "Định ngữ bổ nghĩa danh từ (-는 · -(으)ㄴ · -(으)ㄹ)",
    formula: "Động từ: Hiện tại -는 · Quá khứ -(으)ㄴ · Tương lai -(으)ㄹ  |  Tính từ: -(으)ㄴ + N",
    summaryVi:
      "Tạo cụm danh từ phong phú như 'món ăn tôi đã nấu', 'cuốn sách đang đọc', 'cảnh đẹp' — xương sống của câu dài tiếng Hàn.",
    subPoints: [
      { rule: "Tính từ + -(으)ㄴ + N (chú ý 있다/없다 đi với -는!)", noteVi: "예쁜 꽃 (hoa đẹp), 맛있는 음식 (đồ ăn ngon), 재미있는 영화." },
      { rule: "Động từ 3 thì định ngữ", noteVi: "읽는 책 (sách đang đọc) · 읽은 책 (sách đã đọc) · 읽을 책 (sách sẽ đọc)." },
    ],
    commonMistake: {
      wrong: "맛있은 음식 và 어제 본는 영화.",
      right: "맛있는 음식 và 어제 본 영화.",
      noteVi: "Tính từ kết thúc bằng 있다/없다 (맛있다, 재미있다) luôn gắn '-는'; quá khứ của 보다 là '본'.",
    },
    examples: [
      { sentence: "제가 어제 산 책이 정말 재미있어요.", phonetic: "Je-ga eo-je san chae-gi jeong-mal jae-mi-i-sseo-yo.", meaningVi: "Cuốn sách tôi mua hôm qua thực sự rất thú vị." },
      { sentence: "주말에 만날 친구에게 문자를 보냈어요.", phonetic: "Ju-ma-re man-nal chin-gu-e-ge mun-ja-reul bo-nae-sseo-yo.", meaningVi: "Tôi đã gửi tin nhắn cho người bạn sẽ gặp vào cuối tuần." },
    ],
    quiz: [
      {
        question: "Điền định ngữ đúng cho câu 'Người đang đứng kia là giáo sư của tôi': '저기 서 ___ 분이 제 교수님이에요.'",
        options: ["있은", "있는", "있을", "있던"],
        correctIndex: 1,
        explanationVi: "'있다' khi làm định ngữ hiện tại luôn gắn '-는' → '서 있는 분'.",
      },
    ],
  },
  {
    id: "ko-t2-irregulars",
    languageCode: "ko",
    levelTag: "TOPIK 2",
    category: "Thì & Động từ",
    title: "7 Bất quy tắc chia động từ/tính từ (ㅂ · ㄷ · 르 · ㅎ · ㄹ · ㅡ · ㅅ)",
    formula: "ㅂ→우 (춥다→추워요) · ㄷ→ㄹ (듣다→들어요) · 르→ㄹ라/ㄹ러 (모르다→몰라요) · ㅡ rút gọn (쓰다→써요)",
    summaryVi:
      "Hệ thống hóa trọn bộ 7 quy tắc biến âm gốc động/tính từ khi kết hợp nguyên âm để chia đúng 100% không bao giờ vấp.",
    subPoints: [
      { rule: "Bất quy tắc ㅂ (chú ý 돕다→도와요, 곱다→고와요; ngoại lệ 입다→입어요)", noteVi: "어렵다 → 어려워요, 덥다 → 더워요, 가깝다 → 가까워요." },
      { rule: "Bất quy tắc ㄷ (nghe, đi bộ, hỏi) vs ngoại lệ 닫다, 받다, 믿다", noteVi: "듣다 → 들어요, 걷다 → 걸어요, 묻다 → 물어요." },
      { rule: "Bất quy tắc 르 (nhân đôi ㄹ) & ㄹ (rụng trước ㄴ, ㅂ, ㅅ)", noteVi: "빠르다 → 빨라요 · 살다 → 사는 / 삽니다." },
    ],
    commonMistake: {
      wrong: "음악을 듣어요 và 날씨가 춥어요 và 한국어가 어려버요.",
      right: "음악을 들어요 và 날씨가 추워요 và 한국어가 어려워요.",
      noteVi: "ㄷ đổi thành ㄹ trước nguyên âm (들어요); ㅂ đổi thành 우 (추워요, 어려워요).",
    },
    examples: [
      { sentence: "겨울에는 날씨가 추워서 따뜻한 차를 자주 마셔요.", phonetic: "Gyeo-u-re-neun nal-ssi-ga chu-wo-seo tta-tteu-tan cha-reul ja-ju ma-syeo-yo.", meaningVi: "Vào mùa đông trời lạnh nên tôi hay uống trà nóng." },
      { sentence: "이 노래를 들을 때마다 고향 생각이 나요.", phonetic: "I no-rae-reul deu-reul ttae-ma-da go-hyang saeng-ga-gi na-yo.", meaningVi: "Mỗi lần nghe bài hát này tôi lại nhớ quê nhà." },
    ],
    quiz: [
      {
        question: "Cách chia -아/어요 ĐÚNG của bộ 3 từ '고르다 (chọn) / 짓다 (xây) / 돕다 (giúp)' là:",
        options: ["골라요 / 지어요 / 도와요", "고르어요 / 짓어요 / 도워요", "골러요 / 지서요 / 돕아요", "고라요 / 지어요 / 도와요"],
        correctIndex: 0,
        explanationVi: "고르다 (르→ㄹ라) = 골라요; 짓다 (ㅅ rụng) = 지어요; 돕다 (ㅂ→오) = 도와요.",
      },
    ],
  },
  {
    id: "ko-t2-comparison-limits",
    languageCode: "ko",
    levelTag: "TOPIK 2",
    category: "Trợ từ & Danh từ",
    title: "Trợ từ so sánh & giới hạn (보다 · 처럼 · 만 · 밖에 · 도 · 마다)",
    formula: "A보다 B가 더 (hơn) · N처럼 (như) · N만 (chỉ) · N + 밖에 + Phủ định (chỉ còn mỗi)",
    summaryVi:
      "Mở rộng khả năng so sánh và diễn đạt sắc thái giới hạn tinh tế giữa 만 (trung tính) và 밖에 (nhấn mạnh ít ỏi, luôn đi với phủ định).",
    subPoints: [
      { rule: "N + 밖에 LUÔN bắt buộc đi cùng động từ PHỦ ĐỊNH (없다, 못, 안)", noteVi: "시간이 5분밖에 없어요 (Chỉ còn vỏn vẹn 5 phút thôi!)." },
      { rule: "N + 마다 (mỗi...): 날마다, 주말마다, 사람마다", noteVi: "주말마다 등산을 가요 (Mỗi cuối tuần tôi đều đi leo núi)." },
    ],
    commonMistake: {
      wrong: "교실에 학생이 세 명밖에 있어요.",
      right: "교실에 학생이 세 명밖에 없어요. (hoặc 세 명만 있어요.)",
      noteVi: "Đã dùng '밖에' thì cuối câu BẮT BUỘC phải ở thể phủ định (없어요 / 못 / 안).",
    },
    examples: [
      { sentence: "지하철이 버스보다 훨씬 빠르고 편리해요.", phonetic: "Ji-ha-cheo-ri beo-seu-bo-da hwol-ssin ppa-reu-go pyeol-li-hae-yo.", meaningVi: "Tàu điện ngầm nhanh và tiện hơn xe buýt nhiều." },
      { sentence: "지갑에 천 원밖에 안 남았어요.", phonetic: "Ji-ga-be cheon won-ba-kke an na-ma-sseo-yo.", meaningVi: "Trong ví chỉ còn lại đúng 1.000 won thôi." },
    ],
    quiz: [
      {
        question: "Chọn câu dùng trợ từ '밖에' ĐÚNG ngữ pháp:",
        options: ["한국어 책이 한 권밖에 있어요.", "한국어 책이 한 권밖에 없어요.", "한국어 책만 없어요.", "한국어 책밖에 많아요."],
        correctIndex: 1,
        explanationVi: "'밖에' luôn kết hợp với dạng phủ định '없어요' để mang nghĩa 'chỉ có mỗi...'.",
      },
    ],
  },

  // ==================== KOREAN TOPIK 3 (6 CHUYÊN ĐỀ) ====================
  {
    id: "ko-t3-indirect",
    languageCode: "ko",
    levelTag: "TOPIK 3",
    category: "Liên kết & Mệnh đề",
    title: "Câu gián tiếp / Tường thuật trọn bộ (-다고 / -(느)냐고 / -(으)라고 / -자고 하다)",
    formula: "Trần thuật: -(ㄴ/는)다고 · Hỏi: -(느)냐고 · Mệnh lệnh: -(으)라고 · Rủ rê: -자고 + 하다",
    summaryVi:
      "Tường thuật đầy đủ 4 loại câu trong tiếng Hàn (kể lại, hỏi lại, truyền đạt mệnh lệnh, thuật lại lời rủ rê) chuẩn TOPIK 3.",
    subPoints: [
      { rule: "Trần thuật: Động từ hiện tại -(ㄴ/는)다고 · Tính từ -다고 · Quá khứ -았/었다고 · Danh từ -(이)라고", noteVi: "간다고 해요 · 바쁘다고 해요 · 학생이라고 해요." },
      { rule: "Chú ý đặc biệt với 주다 trong mệnh lệnh gián tiếp", noteVi: "Làm cho người nói → 달라고 하다; làm cho người thứ 3 → 주라고 하다." },
    ],
    commonMistake: {
      wrong: "친구가 저에게 좀 도와주라고 했어요. (khi bạn nhờ giúp chính bạn đó)",
      right: "친구가 저에게 좀 도와달라고 했어요.",
      noteVi: "Khi người ra lệnh yêu cầu làm việc gì cho CHÍNH HỌ, dùng '-아/어 달라고 하다', không dùng '주라고'.",
    },
    examples: [
      { sentence: "일기예보에서 내일 오후에 눈이 온다고 했어요.", phonetic: "Il-gi-ye-bo-e-seo nae-il o-hu-e nu-ni on-da-go hae-sseo-yo.", meaningVi: "Dự báo thời tiết nói chiều mai trời sẽ có tuyết." },
      { sentence: "선생님께서 내일까지 숙제를 꼭 내라고 하셨어요.", phonetic: "Seon-saeng-nim-kke-seo nae-il-kka-ji suk-je-reul kkok nae-ra-go ha-syeo-sseo-yo.", meaningVi: "Thầy giáo bảo nhất định phải nộp bài tập trước ngày mai." },
    ],
    quiz: [
      {
        question: "Thuật lại câu rủ rê '같이 점심을 먹읍시다' (Chúng ta cùng ăn trưa đi):",
        options: ["같이 점심을 먹는다고 했어요.", "같이 점심을 먹으라고 했어요.", "같이 점심을 먹자고 했어요.", "같이 점심을 먹느냐고 했어요."],
        correctIndex: 2,
        explanationVi: "Tường thuật câu rủ rê luôn dùng '-자고 하다'.",
      },
    ],
  },
  {
    id: "ko-t3-honorifics",
    languageCode: "ko",
    levelTag: "TOPIK 3",
    category: "Kính ngữ & Sắc thái",
    title: "Hệ thống Kính ngữ hoàn chỉnh (-(으)시- · 께서 · 께 · Từ vựng kính ngữ)",
    formula: "Chủ thể tôn kính + 께서 + ... + V-(으)시-  |  Khiêm nhường: 드리다, 여쭙다, 뵙다",
    summaryVi:
      "Sử dụng thành thạo kính ngữ chủ thể, kính ngữ đối tượng và các cặp từ đặc biệt trong môi trường công sở & giao tiếp với người lớn tuổi Hàn Quốc.",
    subPoints: [
      { rule: "Kính ngữ chủ thể đặc biệt", noteVi: "먹다→드시다/잡수시다 · 자다→주무시다 · 말하다→말씀하시다 · 있다→계시다 · 나이→연세." },
      { rule: "Khiêm nhường với đối tượng nhận (께 + động từ khiêm nhường)", noteVi: "주다→드리다 · 묻다→여쭙다 · 만나다→뵙다 · 데리다→모시다." },
    ],
    commonMistake: {
      wrong: "할아버지가 밥을 먹으세요 và 선생님에게 질문을 물었어요.",
      right: "할아버지께서 진지를 드세요 và 선생님께 질문을 여쭤봤어요.",
      noteVi: "Dùng đúng từ kính ngữ chuyên biệt '께서 / 진지 / 드시다' và từ khiêm nhường '께 / 여쭙다'.",
    },
    examples: [
      { sentence: "부장님께서는 지금 회의실에 계십니다.", phonetic: "Bu-jang-nim-kke-seo-neun ji-geum hoe-ui-si-re gye-sim-ni-da.", meaningVi: "Trưởng phòng hiện đang ở trong phòng họp ạ." },
      { sentence: "어머니께 생신 선물을 드렸어요.", phonetic: "Eo-meo-ni-kke saeng-sin seon-mu-reul deu-ryeo-sseo-yo.", meaningVi: "Tôi đã tặng quà sinh nhật cho mẹ." },
    ],
    quiz: [
      {
        question: "Điền đúng cặp kính ngữ: '할머니___ 지금 방에서 ___.' (Bà hiện đang ngủ trong phòng)",
        options: ["가 / 자세요", "께서 / 주무세요", "께서 / 자으세요", "께 / 주무세요"],
        correctIndex: 1,
        explanationVi: "Chủ ngữ tôn kính gắn '께서' và động từ kính ngữ của '자다' là '주무시다' → '주무세요'.",
      },
    ],
  },
  {
    id: "ko-t3-background-contrast",
    languageCode: "ko",
    levelTag: "TOPIK 3",
    category: "Liên kết & Mệnh đề",
    title: "Bối cảnh & Tương phản (-는데 / -(으)ㄴ데 · -지만 · -(으)면서 · -거나)",
    formula: "Động từ + 는데 / Tính từ + (으)ㄴ데 (dẫn bối cảnh)  |  V + (으)면서 (đồng thời)  |  V + 거나 (hoặc)",
    summaryVi:
      "Kết nối hai vế câu mượt mà tự nhiên nhất trong khẩu ngữ Hàn — đặc biệt -는데/-(으)ㄴ데 được người Hàn dùng gần như trong mọi cuộc hội thoại!",
    subPoints: [
      { rule: "-는데 / -(으)ㄴ데: đặt nền bối cảnh trước khi hỏi, nhờ vả hoặc tương phản nhẹ", noteVi: "배가 고픈데 같이 밥 먹을래요? (Tôi đói rồi, đi ăn cùng không?)" },
      { rule: "-(으)면서: CÙNG một chủ ngữ làm hai hành động cùng lúc", noteVi: "음악을 들으면서 운동해요." },
    ],
    commonMistake: {
      wrong: "날씨가 춥는데 외투를 입으세요.",
      right: "날씨가 추운데 외투를 입으세요.",
      noteVi: "'춥다' là tính từ bất quy tắc ㅂ → gắn '-(으)ㄴ데' thành '추운데' (không gắn -는데!).",
    },
    examples: [
      { sentence: "한국에 온 지 1년이 되었는데 아직 모르는 게 많아요.", phonetic: "Han-gu-ge on ji il-lyeo-ni doe-eon-neun-de a-jik mo-reu-neun ge ma-na-yo.", meaningVi: "Tôi sang Hàn đã được 1 năm rồi nhưng vẫn còn nhiều điều chưa biết." },
      { sentence: "주말에는 보통 책을 읽거나 친구를 만나요.", phonetic: "Ju-ma-re-neun bo-tong chae-geul il-kkeo-na chin-gu-reul man-na-yo.", meaningVi: "Cuối tuần tôi thường đọc sách hoặc gặp gỡ bạn bè." },
    ],
    quiz: [
      {
        question: "Chọn dạng chia ĐÚNG của '바쁘다 (bận)' và '가다 (đi)' với -는데/-(으)ㄴ데:",
        options: ["바쁘는데 / 간데", "바쁜데 / 가는데", "바쁜는데 / 가은데", "바쁘은데 / 가는데"],
        correctIndex: 1,
        explanationVi: "Tính từ '바쁘다' gắn '-ㄴ데' (바쁜데); động từ '가다' gắn '-는데' (가는데).",
      },
    ],
  },
  {
    id: "ko-t3-change-try-keep",
    languageCode: "ko",
    levelTag: "TOPIK 3",
    category: "Thì & Động từ",
    title: "Biến đổi trạng thái (-아/어지다 · -게 되다) & Thử / Làm sẵn (-아/어 보다 · -아/어 놓다)",
    formula: "Adj + 아/어지다 (trở nên) · V + 게 되다 (rơi vào/đạt được trạng thái) · V + 아/어 놓다/두다 (làm sẵn để đó)",
    summaryVi:
      "Bốn trợ động từ cốt lõi diễn tả sự thay đổi tự nhiên, kết quả khách quan, trải nghiệm thử và hành động chuẩn bị trước.",
    subPoints: [
      { rule: "Adj + 아/어지다 (tính từ trở nên...)", noteVi: "날씨가 따뜻해졌어요 (Trời trở nên ấm hơn rồi)." },
      { rule: "V + 게 되다 (nhờ hoàn cảnh khách quan mà đi đến việc...)", noteVi: "한국 회사에서 일하게 되었어요 (Tôi được vào làm ở công ty Hàn)." },
      { rule: "V + 아/어 놓다/두다 (làm sẵn và duy trì kết quả)", noteVi: "회의 자료를 미리 준비해 놓았어요." },
    ],
    commonMistake: {
      wrong: "한국어를 잘 하게 졌어요.",
      right: "한국어를 잘 하게 되었어요. (hoặc 한국어 실력이 좋아졌어요.)",
      noteVi: "'-아/어지다' đi với TÍNH TỪ; với ĐỘNG TỪ dùng '-게 되다'.",
    },
    examples: [
      { sentence: "매일 연습하니까 발음이 점점 자연스러워졌어요.", phonetic: "Mae-il yeon-seu-pa-ni-kka ba-reu-mi jeom-jeom ja-yeon-seu-reo-wo-jyeo-sseo-yo.", meaningVi: "Vì luyện mỗi ngày nên phát âm dần trở nên tự nhiên hơn." },
      { sentence: "손님이 오시기 전에 방을 깨끗이 청소해 두었어요.", phonetic: "Son-ni-mi o-si-gi jeo-ne bang-eul kkae-kkeu-si cheong-so-hae du-eo-sseo-yo.", meaningVi: "Trước khi khách tới tôi đã dọn sẵn phòng sạch sẽ." },
    ],
    quiz: [
      {
        question: "Chọn câu diễn đạt đúng 'Nhờ bạn giới thiệu mà tôi đã bắt đầu thích nhạc cổ điển':",
        options: ["친구 소개로 클래식을 좋아해졌어요.", "친구 소개로 클래식을 좋아하게 되었어요.", "친구 소개로 클래식을 좋아해 보았어요.", "친구 소개로 클래식을 좋아해 놓았어요."],
        correctIndex: 1,
        explanationVi: "Chuyển sang thích nhờ hoàn cảnh bên ngoài với động từ '좋아하다' dùng '-게 되었어요'.",
      },
    ],
  },
  {
    id: "ko-t3-conditions",
    languageCode: "ko",
    levelTag: "TOPIK 3",
    category: "Liên kết & Mệnh đề",
    title: "Điều kiện & Nhượng bộ (-(으)면 · -더라도 · -아/어야 · -는다면)",
    formula: "-(으)면 (nếu) · -아/어야 (chỉ khi... mới) · -더라도 (cho dù... đi nữa)",
    summaryVi:
      "Mở rộng câu điều kiện từ cơ bản sang điều kiện bắt buộc (-아/어야) và giả định nhượng bộ mạnh (-더라도).",
    subPoints: [
      { rule: "-아/어야 (phải có điều kiện A thì mới có kết quả B)", noteVi: "꾸준히 복습해야 단어를 안 잊어버려요." },
      { rule: "-더라도 / -아/어도 (cho dù A xảy ra thì B vẫn không đổi)", noteVi: "아무리 바쁘더라도 건강을 챙겨야 해요." },
    ],
    commonMistake: {
      wrong: "비가 오더라도 우산을 쓰고 갈 거예요. (đúng) vs 비가 왔더라도 내일 갈 거예요. (sai thì)",
      right: "내일 비가 오더라도 등산은 예정대로 진행합니다.",
      noteVi: "Giả định tương lai dùng gốc động từ trực tiếp + -더라도.",
    },
    examples: [
      { sentence: "단어를 문장 속에서 써 봐야 오래 기억할 수 있어요.", phonetic: "Da-neo-reul mun-jang so-ge-seo sseo bwa-ya o-rae gi-eo-kal su i-sseo-yo.", meaningVi: "Phải đặt thử từ vựng vào trong câu thì mới nhớ lâu được." },
      { sentence: "실수하더라도 포기하지 말고 끝까지 도전하세요.", phonetic: "Sil-su-ha-deo-ra-do po-gi-ha-ji mal-go kkeut-kka-ji do-jeon-ha-se-yo.", meaningVi: "Cho dù có mắc lỗi cũng đừng bỏ cuộc mà hãy thử thách tới cùng." },
    ],
    quiz: [
      {
        question: "Điền liên kết đúng: '표가 ___ 공연장에 들어갈 수 있습니다.' (Phải có vé mới vào được rạp)",
        options: ["있더라도", "있어야", "있지만", "있으면서"],
        correctIndex: 1,
        explanationVi: "Điều kiện cần thiết bắt buộc ('chỉ khi có A mới được B') dùng '-아/어야' (있어야).",
      },
    ],
  },
  {
    id: "ko-t3-guessing-exclam",
    languageCode: "ko",
    levelTag: "TOPIK 3",
    category: "Kính ngữ & Sắc thái",
    title: "Suy đoán (-는/-(으)ㄴ/-(으)ㄹ 것 같다 · -겠-) & Cảm thán (-네요 · -군요)",
    formula: "V/Adj + 것 같다 (có vẻ như)  |  V/Adj + 네요 / 군요 (Ồ, hóa ra... thật!)",
    summaryVi:
      "Làm câu nói tự nhiên, mềm mại giàu cảm xúc như người bản xứ khi phỏng đoán nhẹ nhàng hoặc ngạc nhiên phát hiện điều mới.",
    subPoints: [
      { rule: "-네요 (cảm thán trực tiếp ngay khoảnh khắc tự mình chứng kiến)", noteVi: "오늘 바람이 시원하네요! (Hôm nay gió mát thật đấy!)" },
      { rule: "-군요 / -는군요 (ồ, hóa ra vậy — thường sau khi nghe người khác kể hoặc suy ra)", noteVi: "한국어를 3년이나 공부하셨군요!" },
    ],
    commonMistake: {
      wrong: "내일 비가 오는 것 같아요. (ý là ngày mai có vẻ sẽ mưa)",
      right: "내일 비가 올 것 같아요.",
      noteVi: "Suy đoán về sự việc TƯƠNG LAI (내일) phải dùng định ngữ tương lai '-(으)ㄹ 것 같다'.",
    },
    examples: [
      { sentence: "하늘에 먹구름이 끼었네요. 곧 비가 올 것 같아요.", phonetic: "Ha-neu-re meok-gu-reu-mi kki-eon-ne-yo. Got bi-ga ol geot ga-ta-yo.", meaningVi: "Trời kéo mây đen rồi kìa. Có vẻ sắp mưa đấy." },
      { sentence: "생각보다 시험 문제가 어렵지 않았군요!", phonetic: "Saeng-gak-bo-da si-heom mun-je-ga eo-ryeop-ji a-nat-gun-yo!", meaningVi: "Hóa ra đề thi không khó như mình nghĩ!" },
    ],
    quiz: [
      {
        question: "Chọn câu suy đoán đúng về quá khứ 'Có vẻ như hôm qua trời đã mưa rất to':",
        options: ["어제 비가 많이 올 것 같아요.", "어제 비가 많이 온 것 같아요.", "어제 비가 많이 오는 것 같아요.", "어제 비가 많이 오겠어요."],
        correctIndex: 1,
        explanationVi: "Suy đoán việc ĐÃ xảy ra với động từ '오다' dùng định ngữ quá khứ '-(으)ㄴ 것 같다' → '온 것 같아요'.",
      },
    ],
  },

  // ==================== KOREAN TOPIK 4 (6 CHUYÊN ĐỀ) ====================
  {
    id: "ko-t4-passive-causative",
    languageCode: "ko",
    levelTag: "TOPIK 4",
    category: "Thì & Động từ",
    title: "Thể Bị động (피동: -이/히/리/기-) & Thể Sai khiến (사동: -이/히/리/기/우/구/추-)",
    formula: "Bị động: 보다→보이다 · 닫다→닫히다 · 듣다→들리다 · 안다→안기다  |  Sai khiến: 먹다→먹이다 · 입다→입히다 · -게 하다",
    summaryVi:
      "Chuyên đề trọng tâm TOPIK II giúp phân biệt rạch ròi giữa 'cánh cửa tự đóng lại' (닫히다) với 'ai đó đóng cửa' (닫다), và 'cho em bé ăn' (먹이다).",
    subPoints: [
      { rule: "Bị động không có tân ngữ 을/를 (tác nhân dùng 에게 / 에 의해)", noteVi: "도둑이 경찰에게 잡혔어요 (Tên trộm bị cảnh sát bắt)." },
      { rule: "Sai khiến trực tiếp (먹이다 = đút cho ăn) vs gián tiếp (먹게 하다 = bảo/để cho tự ăn)", noteVi: "엄마가 아기에게 우유를 먹여요 vs 선생님이 학생들에게 발표하게 했어요." },
    ],
    commonMistake: {
      wrong: "창문이 바람에 의해 열었어요.",
      right: "창문이 바람에 열렸어요.",
      noteVi: "Cửa sổ 'bị mở ra' bởi gió phải chia bị động '열리다' → '열렸어요'.",
    },
    examples: [
      { sentence: "멀리서 아름다운 피아노 소리가 들려요.", phonetic: "Meol-li-seo a-reum-da-un pi-a-no so-ri-ga deul-lyeo-yo.", meaningVi: "Từ đằng xa vang lại tiếng đàn piano tuyệt đẹp." },
      { sentence: "그 뉴스는 많은 사람들을 놀라게 했어요.", phonetic: "Geu nyu-seu-neun ma-neun sa-ram-deu-reul nol-la-ge hae-sseo-yo.", meaningVi: "Tin tức đó đã khiến rất nhiều người bất ngờ." },
    ],
    quiz: [
      {
        question: "Điền dạng bị động đúng: '갑자기 정전이 돼서 엘리베이터 문이 ___.' (đóng lại)",
        options: ["닫았어요", "닫혔어요", "닫겼어요", "닫게 했어요"],
        correctIndex: 1,
        explanationVi: "Bị động của '닫다' là '닫히다' → quá khứ '닫혔어요'.",
      },
    ],
  },
  {
    id: "ko-t4-causes-nuance",
    languageCode: "ko",
    levelTag: "TOPIK 4",
    category: "Liên kết & Mệnh đề",
    title: "Sắc thái Nguyên nhân nâng cao (덕분에 · 탓에 · -느라고 · -는 바람에)",
    formula: "덕분에 (nhờ ơn — tích cực) · 탓에 (tại lỗi — tiêu cực) · -느라고 (vì mải làm) · -는 바람에 (tình huống bất ngờ → tiêu cực)",
    summaryVi:
      "Bốn mẫu nguyên nhân ra đề liên tục ở Câu 1–4 và Câu 16–18 TOPIK II — chỉ cần nhìn sắc thái tích cực/tiêu cực là chọn trúng 100%!",
    subPoints: [
      { rule: "덕분에 (chỉ dùng cho kết quả TỐT) vs 탓에 / -는 바람에 (chỉ dùng cho kết quả XẤU)", noteVi: "선생님 덕분에 합격했어요 vs 늦잠을 자는 바람에 지각했어요." },
      { rule: "-느라고: CÙNG chủ ngữ, vế sau thường tiêu cực (quên, trễ, không làm được)", noteVi: "시험 공부를 하느라고 밤을 새웠어요." },
    ],
    commonMistake: {
      wrong: "교통사고 덕분에 지각했어요. / 친구가 전화하느라고 공부를 못 했어요.",
      right: "교통사고 때문에(탓에) 지각했어요. / 친구와 통화하느라고 공부를 못 했어요.",
      noteVi: "'덕분에' không dùng cho tai nạn/đi trễ; '-느라고' bắt buộc 2 vế phải cùng chủ ngữ!",
    },
    examples: [
      { sentence: "갑자기 비가 쏟아지는 바람에 옷이 다 젖었어요.", phonetic: "Gap-ja-gi bi-ga sso-da-ji-neun ba-ra-me o-si da jeo-jeo-sseo-yo.", meaningVi: "Bất ngờ trời đổ mưa như trút nên quần áo ướt sạch." },
      { sentence: "꾸준히 도와주신 선배님 덕분에 프로젝트가 성공했습니다.", phonetic: "Kku-jun-hi do-wa-ju-sin seon-bae-nim deok-bu-ne peu-ro-jek-teu-ga seong-gong-haet-seum-ni-da.", meaningVi: "Nhờ tiền bối kiên trì giúp đỡ mà dự án đã thành công." },
    ],
    quiz: [
      {
        question: "Điền cấu trúc phù hợp: '밤늦게까지 게임을 ___ 오늘 아침에 못 일어났어요.'",
        options: ["하는 덕분에", "하느라고", "하기 위해서", "하자마자"],
        correctIndex: 1,
        explanationVi: "Cùng chủ ngữ 'tôi', mải làm việc A nên dẫn tới hậu quả tiêu cực B → dùng '-느라고'.",
      },
    ],
  },
  {
    id: "ko-t4-purpose-sequence",
    languageCode: "ko",
    levelTag: "TOPIK 4",
    category: "Liên kết & Mệnh đề",
    title: "Mục đích & Trình tự hành động (-기 위해서 · -(으)ㄹ 겸 · -자마자 · -는 길에)",
    formula: "-기 위해서 (để nhằm) · -(으)ㄹ 겸 (tiện thể kết hợp 2 mục đích) · -자마자 (ngay sau khi) · -는 길에 (trên đường đi)",
    summaryVi:
      "Diễn đạt rõ mục đích hành động và mối liên hệ thời gian tức thì giữa hai sự việc.",
    subPoints: [
      { rule: "-자마자 (vừa xong A là ngay lập tức làm B — không chia quá khứ trước 자마자)", noteVi: "집에 도착하자마자 샤워했어요." },
      { rule: "-(으)ㄹ 겸 (kết hợp 2 mục đích song song)", noteVi: "운동도 할 겸 산책도 할 겸 공원에 갔어요." },
    ],
    commonMistake: {
      wrong: "아침에 일어났자마자 물을 마셨어요.",
      right: "아침에 일어나자마자 물을 마셨어요.",
      noteVi: "Gắn trực tiếp '-자마자' vào gốc động từ (일어나-), không chia thì quá khứ trước nó.",
    },
    examples: [
      { sentence: "퇴근하는 길에 마트에 들러서 과일을 샀어요.", phonetic: "Toe-geun-ha-neun gi-re ma-teu-e deul-leo-seo gwa-i-reul sa-sseo-yo.", meaningVi: "Trên đường tan làm tôi ghé siêu thị mua trái cây." },
      { sentence: "건강을 지키기 위해서 매일 30분씩 걷고 있어요.", phonetic: "Geon-gang-eul ji-ki-gi wi-hae-seo mae-il sam-sip-bun-ssik geot-go i-sseo-yo.", meaningVi: "Để giữ gìn sức khỏe tôi đang đi bộ 30 phút mỗi ngày." },
    ],
    quiz: [
      {
        question: "Chọn câu đúng nghĩa 'Tôi đến quán cà phê nhân tiện gặp bạn và làm bài tập luôn':",
        options: ["친구도 만날 겸 숙제도 할 겸 카페에 갔어요.", "친구를 만나자마자 숙제를 했어요.", "친구를 만나느라고 숙제를 못 했어요.", "친구를 만나는 바람에 카페에 갔어요."],
        correctIndex: 0,
        explanationVi: "Kết hợp 2 mục đích song song dùng '-(으)ㄹ 겸 ... -(으)ㄹ 겸'.",
      },
    ],
  },
  {
    id: "ko-t4-regret-addition",
    languageCode: "ko",
    levelTag: "TOPIK 4",
    category: "Kính ngữ & Sắc thái",
    title: "Suýt nữa & Hối tiếc (-(으)ㄹ 뻔하다 · -(으)ㄹ걸 그랬다) & Bổ sung (-(으)ㄹ 뿐만 아니라 · -(으)ㄴ/는 데다가)",
    formula: "-(으)ㄹ 뻔했다 (suýt nữa thì) · -(으)ㄹ걸 그랬다 (lẽ ra nên) · -(으)ㄹ 뿐만 아니라 (không chỉ... mà còn)",
    summaryVi:
      "Thể hiện cảm xúc hú vía/hối tiếc sâu sắc và kỹ năng liệt kê bổ sung thông tin điểm cao trong TOPIK II.",
    subPoints: [
      { rule: "-(으)ㄹ 뻔했다 (luôn chia quá khứ — sự việc chưa xảy ra thật)", noteVi: "계단에서 넘어질 뻔했어요 (Suýt nữa thì ngã cầu thang)." },
      { rule: "-(으)ㄴ/는 데다가 (đã thế lại còn thêm — cùng chiều tích cực hoặc cùng chiều tiêu cực)", noteVi: "이 식당은 맛있는 데다가 가격도 저렴해요." },
    ],
    commonMistake: {
      wrong: "이 집은 넓은 데다가 교통이 불편해요. (trái chiều)",
      right: "이 집은 넓지만 교통이 불편해요. (hoặc 좁은 데다가 교통도 불편해요.)",
      noteVi: "'-(으)ㄴ/는 데다가' chỉ nối hai ý CÙNG CHIỀU (cùng tốt hoặc cùng xấu).",
    },
    examples: [
      { sentence: "우산을 챙겨 나올걸 그랬어요. 갑자기 소나기가 오네요.", phonetic: "U-sa-neul chaeng-gyeo na-ol-geol geu-rae-sseo-yo.", meaningVi: "Biết thế mình đã mang ô theo rồi. Tự dưng lại đổ mưa rào." },
      { sentence: "그녀는 영어뿐만 아니라 중국어와 독일어도 유창하게 구사해요.", phonetic: "Geu-nyeo-neun yeong-eo-ppun-man a-ni-ra Jung-gu-geo-wa Do-gi-reo-do yu-chang-ha-ge gu-sa-hae-yo.", meaningVi: "Cô ấy không chỉ sử dụng trôi chảy tiếng Anh mà còn cả tiếng Trung và tiếng Đức." },
    ],
    quiz: [
      {
        question: "Chọn câu diễn đạt đúng 'Lúc sáng tôi suýt nữa thì lỡ chuyến tàu':",
        options: ["아침에 기차를 놓칠걸 그랬어요.", "아침에 기차를 놓칠 뻔했어요.", "아침에 기차를 놓칠 뿐만 아니라.", "아침에 기차를 놓치는 데다가."],
        correctIndex: 1,
        explanationVi: "Tình huống nguy hiểm gần như đã xảy ra nhưng may mắn thoát được dùng '-(으)ㄹ 뻔했다'.",
      },
    ],
  },
  {
    id: "ko-t4-short-indirect",
    languageCode: "ko",
    levelTag: "TOPIK 4",
    category: "Trật tự câu & Đuôi câu",
    title: "Tường thuật rút gọn tự nhiên trong đời sống (-대요 · -냬요 · -래요 · -재요)",
    formula: "-다고 해요 → -대요 · -(느)냐고 해요 → -냬요 · -(으)라고 해요 → -래요 · -자고 해요 → -재요",
    summaryVi:
      "Chìa khóa nghe hiểu phim Hàn, hội thoại thực tế và phần Nghe TOPIK II — người Hàn dùng dạng rút gọn này nhiều gấp 5 lần dạng đầy đủ!",
    subPoints: [
      { rule: "Trần thuật rút gọn", noteVi: "간대요 (bảo là đi), 예쁘대요 (bảo là đẹp), 했대요 (bảo là đã làm), 학생이래요 (bảo là học sinh)." },
      { rule: "Hỏi / Mệnh lệnh / Rủ rê rút gọn", noteVi: "어디 가냬요 (hỏi đi đâu) · 빨리 오래요 (bảo mau đến) · 같이 먹재요 (rủ cùng ăn)." },
    ],
    commonMistake: {
      wrong: "민수 씨가 한국 사람대요.",
      right: "민수 씨가 한국 사람이래요.",
      noteVi: "Danh từ + -(이)라고 해요 rút gọn thành '-(이)래요', KHÔNG phải '-대요'!",
    },
    examples: [
      { sentence: "유진 씨가 다음 주에 서울로 이사한대요.", phonetic: "Yu-jin ssi-ga da-eum ju-e Seo-ul-lo i-sa-han-dae-yo.", meaningVi: "Nghe nói tuần sau Yujin sẽ chuyển lên Seoul." },
      { sentence: "엄마가 저녁 먹기 전에 손 씻으래요.", phonetic: "Eom-ma-ga jeo-nyeok meok-gi jeo-ne son ssi-seu-rae-yo.", meaningVi: "Mẹ bảo rửa tay trước khi ăn tối đấy." },
    ],
    quiz: [
      {
        question: "Dạng rút gọn đúng của '친구가 내일 같이 영화를 보자고 해요' là:",
        options: ["친구가 내일 같이 영화를 본대요.", "친구가 내일 같이 영화를 보래요.", "친구가 내일 같이 영화를 보재요.", "친구가 내일 같이 영화를 보냬요."],
        correctIndex: 2,
        explanationVi: "Rủ rê '-자고 해요' rút gọn chuẩn thành '-재요' → '보재요'.",
      },
    ],
  },
  {
    id: "ko-t4-contrast-instead",
    languageCode: "ko",
    levelTag: "TOPIK 4",
    category: "Liên kết & Mệnh đề",
    title: "Đối lập & Thay thế (-(으)ㄴ/는 대신에 · -(으)ㄴ/는 반면에 · -기는 하지만 · -아/어 봤자)",
    formula: "대신에 (thay vì / bù lại) · 반면에 (ngược lại, mặt khác) · -아/어 봤자 (dù có làm cũng vô ích)",
    summaryVi:
      "So sánh hai mặt ưu-nhược điểm rõ ràng trong bài viết nghị luận TOPIK II Câu 54 và diễn tả sự phản biện sắc bén.",
    subPoints: [
      { rule: "-(으)ㄴ/는 반면에 (so sánh hai mặt đối lập hoặc 2 đối tượng)", noteVi: "도시는 편리한 반면에 생활비가 비쌉니다." },
      { rule: "-아/어 봤자 (vế sau thường mang ý 'vô ích / không thay đổi được gì')", noteVi: "지금 출발해 봤자 차가 막혀서 늦을 거예요." },
    ],
    commonMistake: {
      wrong: "지금 열심히 공부해 봤자 꼭 합격할 거예요.",
      right: "지금부터 열심히 공부하면 꼭 합격할 거예요.",
      noteVi: "'-아/어 봤자' chỉ mang sắc thái 'dù có làm cũng chẳng ích gì', không dùng cho kết quả tích cực.",
    },
    examples: [
      { sentence: "온라인 수업은 시간 활용이 자유로운 반면에 집중력을 유지하기 어렵습니다.", phonetic: "On-la-in su-eo-beun si-gan hwa-ryong-i ja-yu-ro-un ban-myeo-ne jip-jung-nyeok-eul yu-ji-ha-gi eo-ryeop-seum-ni-da.", meaningVi: "Học trực tuyến tự do thời gian, ngược lại khó duy trì sự tập trung." },
      { sentence: "이번 주말에 제가 요리하는 대신에 설거지는 형이 해 주세요.", phonetic: "I-beon ju-ma-re je-ga yo-ri-ha-neun dae-si-ne seol-geo-ji-neun hyeong-i hae ju-se-yo.", meaningVi: "Cuối tuần này thay vì anh nấu thì em nấu, bù lại anh rửa bát giúp em nhé." },
    ],
    quiz: [
      {
        question: "Chọn liên kết đối lập 2 mặt chuẩn cho văn viết TOPIK II: '종이책은 눈이 편안한 ___ 전자책은 휴대하기 간편하다.'",
        options: ["바람에", "반면에", "덕분에", "느라고"],
        correctIndex: 1,
        explanationVi: "So sánh ưu điểm đối chiếu giữa sách giấy và sách điện tử dùng '-(으)ㄴ/는 반면에'.",
      },
    ],
  },

  // ==================== KOREAN TOPIK 5 (6 CHUYÊN ĐỀ) ====================
  {
    id: "ko-t5-writing-frames",
    languageCode: "ko",
    levelTag: "TOPIK 5",
    category: "Liên kết & Mệnh đề",
    title: "Khung văn viết TOPIK II Câu 53–54 (-(으)ㅁ에 따라 · -기 마련이다 · -(으)ㄹ 따름이다)",
    formula: "-(으)ㅁ에 따라 (theo sự biến đổi của...) · -기 마련이다 (tất yếu sẽ) · -(으)ㄹ 따름이다 (chỉ còn biết...)",
    summaryVi:
      "Bộ công thức vàng giúp phân tích biểu đồ (Câu 53) và viết luận học thuật (Câu 54) đạt band 5–6 dễ dàng.",
    subPoints: [
      { rule: "N + 에 따라 / V-(으)ㅁ에 따라 (khi A biến đổi thì B biến đổi theo)", noteVi: "인공지능 기술이 발전함에 따라 교육 방식도 변화하고 있다." },
      { rule: "-기 마련이다 (quy luật tự nhiên không thể khác)", noteVi: "노력하면 언젠가 좋은 결과를 얻기 마련이다." },
    ],
    commonMistake: {
      wrong: "시간이 지남에 따라서 내일 비가 올 것이다. (không có quan hệ kéo theo)",
      right: "시간이 지남에 따라 소비자들의 선호도도 달라지고 있다.",
      noteVi: "'-(으)ㅁ에 따라' dùng khi hai biến số thay đổi tương ứng theo nhau.",
    },
    examples: [
      { sentence: "1인 가구가 증가함에 따라 소형 주택 수요가 급증했다.", phonetic: "Il-in ga-gu-ga jeung-ga-ha-me tta-ra so-hyeong ju-taek su-yo-ga geup-jeung-haet-da.", meaningVi: "Cùng với sự gia tăng hộ gia đình 1 người, nhu cầu nhà ở nhỏ tăng vọt." },
      { sentence: "기초가 탄탄하면 고급 단계에서도 흔들리지 않기 마련이다.", phonetic: "Gi-cho-ga tan-tan-ha-myeon go-geup dan-gye-e-seo-do heun-deul-li-ji an-ki ma-ryeo-ni-da.", meaningVi: "Nếu nền tảng vững chắc thì lên cấp cao cũng tất yếu không bị lung lay." },
    ],
    quiz: [
      {
        question: "Chọn mẫu ngữ pháp chuẩn cho bài phân tích biểu đồ Câu 53: '온라인 쇼핑이 ___ 오프라인 매장 매출이 감소했다.'",
        options: ["확대됨에 따라", "확대되는 바람에", "확대되느라고", "확대될 뻔해서"],
        correctIndex: 0,
        explanationVi: "'-(으)ㅁ에 따라' (확대됨에 따라) là cấu trúc trang trọng chuẩn văn viết thống kê.",
      },
    ],
  },
  {
    id: "ko-t5-degree-proportion",
    languageCode: "ko",
    levelTag: "TOPIK 5",
    category: "Liên kết & Mệnh đề",
    title: "Tỷ lệ & Mức độ (-(으)ㄹ수록 · -는 만큼 · -(으)ㄹ 정도로 · -다시피)",
    formula: "-(으)ㄹ수록 (càng... càng) · -(으)ㄹ 정도로 (đến mức độ) · -다시피 (gần như / như đã biết)",
    summaryVi:
      "Diễn đạt mối tương quan tăng tiến và mức độ ấn tượng với độ chính xác cao cấp.",
    subPoints: [
      { rule: "(V-(으)면) V-(으)ㄹ수록", noteVi: "알면 알수록 흥미로운 언어입니다 (Càng biết càng thấy thú vị)." },
      { rule: "보시다시피 / 아시다시피 (như quý vị thấy/biết) · V-다시피 하다 (gần như làm)", noteVi: "매일 도서관에서 살다시피 공부했어요." },
    ],
    commonMistake: {
      wrong: "한국어를 공부할수록에 재미있어요.",
      right: "한국어를 공부할수록 재미있어요.",
      noteVi: "Sau '-(으)ㄹ수록' không gắn thêm trợ từ '에'.",
    },
    examples: [
      { sentence: "단어를 소리 내어 읽을수록 기억에 오래 남습니다.", phonetic: "Da-neo-reul so-ri nae-eo il-geul-su-rok gi-eo-ge o-rae nam-seum-ni-da.", meaningVi: "Càng đọc to từ vựng thành tiếng thì càng đọng lại lâu trong trí nhớ." },
      { sentence: "목이 쉴 정도로 열심히 발표 연습을 했다.", phonetic: "Mo-gi swil jeong-do-ro yeol-sim-hi bal-pyo yeon-seu-beul haet-da.", meaningVi: "Tôi đã luyện thuyết trình chăm chỉ đến mức khản cả giọng." },
    ],
    quiz: [
      {
        question: "Điền vào chỗ trống: '그래프에서 보시___ 2020년 이후 이용자 수가 두 배로 늘었습니다.'",
        options: ["다시피", "수록", "만큼", "정도로"],
        correctIndex: 0,
        explanationVi: "'보시다시피' (như quý vị thấy trên biểu đồ) là cụm mở bài cực kỳ chuẩn trong thuyết trình & TOPIK 5.",
      },
    ],
  },
  {
    id: "ko-t5-strict-conditions",
    languageCode: "ko",
    levelTag: "TOPIK 5",
    category: "Liên kết & Mệnh đề",
    title: "Điều kiện nghiêm ngặt & Phủ định tăng cấp (-지 않는 한 · -(으)ㄴ/는 이상 · -기는커녕)",
    formula: "-지 않는 한 (trừ phi không) · -(으)ㄴ/는 이상 (một khi đã...) · -기는커녕 (đừng nói là A, ngay cả B cũng không)",
    summaryVi:
      "Cấu trúc lập luận cực mạnh trong đề Đọc hiểu & Viết luận TOPIK 5 giúp phản biện và đặt ranh giới điều kiện rõ ràng.",
    subPoints: [
      { rule: "-기는커녕 (A đã không đạt được, huống hồ / ngay cả điều dễ hơn cũng không)", noteVi: "칭찬은커녕 오히려 야단만 맞았어요." },
      { rule: "-(으)ㄴ/는 이상 (một khi đã quyết định/trở thành thì phải...)", noteVi: "약속을 한 이상 끝까지 지켜야 한다." },
    ],
    commonMistake: {
      wrong: "휴가를 가기는커녕 여행도 재미있게 다녀왔어요.",
      right: "휴가를 가기는커녕 주말에도 출근해야 했어요.",
      noteVi: "Sau '-기는커녕' phải là một thực tế còn kém/ngược hẳn với điều được nêu trước đó.",
    },
    examples: [
      { sentence: "근본적인 대책을 마련하지 않는 한 문제는 반복될 것입니다.", phonetic: "Geun-bon-jeo-gin dae-chae-geul ma-ryeon-ha-ji an-neun han mun-je-neun ban-bok-doel geo-sim-ni-da.", meaningVi: "Trừ phi xây dựng giải pháp căn cơ, vấn đề sẽ còn tiếp tục lặp lại." },
      { sentence: "시작하기로 결심한 이상 중간에 포기하지 않겠다.", phonetic: "Si-jak-ha-gi-ro gyeol-sim-han i-sang jung-ga-ne po-gi-ha-ji an-ket-da.", meaningVi: "Một khi đã quyết tâm bắt đầu thì tôi sẽ không bỏ cuộc giữa chừng." },
    ],
    quiz: [
      {
        question: "Chọn cấu trúc đúng: '너무 바빠서 점심을 먹___ 물 한 잔 마실 시간도 없었다.'",
        options: ["기는커녕", "는 이상", "지 않는 한", "기 마련이고"],
        correctIndex: 0,
        explanationVi: "'Đừng nói tới ăn trưa, ngay cả thời gian uống một ngụm nước cũng không có' → '-기는커녕'.",
      },
    ],
  },
  {
    id: "ko-t5-citation-tendency",
    languageCode: "ko",
    levelTag: "TOPIK 5",
    category: "Liên kết & Mệnh đề",
    title: "Dẫn chứng & Đánh giá tương đối (-에 따르면 · -(으)ㄴ/는 편이다 · -(으)ㄴ/는 셈이다)",
    formula: "N에 따르면 (theo nguồn...) · -(으)ㄴ/는 편이다 (thuộc diện/khá là) · -(으)ㄴ/는 셈이다 (coi như là)",
    summaryVi:
      "Trích dẫn số liệu báo cáo khách quan và diễn đạt nhận định chừng mực không cực đoan trong tiếng Hàn học thuật.",
    subPoints: [
      { rule: "N에 따르면 ... -(ㄴ/는)다고 한다 (Theo báo cáo A thì...)", noteVi: "통계청 발표에 따르면 청년 창업이 늘었다고 한다." },
      { rule: "-(으)ㄴ/는 셈이다 (tính ra / coi như tương đương với...)", noteVi: "할인 쿠폰을 써서 반값에 산 셈이에요." },
    ],
    commonMistake: {
      wrong: "저는 매운 음식을 아주 잘 먹는 편이에요. (dư '아주')",
      right: "저는 매운 음식을 비교적 잘 먹는 편이에요.",
      noteVi: "'-(으)ㄴ/는 편이다' diễn đạt mức độ tương đối ('thuộc diện khá') nên hợp với '비교적/꽤', tránh dùng cùng '아주/매우'.",
    },
    examples: [
      { sentence: "최근 설문 조사에 따르면 응답자의 78%가 매일 모바일로 외국어를 학습한다고 답했다.", phonetic: "Choe-geun seol-mun jo-sa-e tta-reu-myeon...", meaningVi: "Theo khảo sát gần đây, 78% người trả lời cho biết họ học ngoại ngữ hằng ngày trên di động." },
      { sentence: "1년 만에 3천 단어를 외웠으니 대단히 빨리 성장한 셈이다.", phonetic: "Il-lyeon ma-ne sam-cheon da-neo-reul oe-wo-sseu-ni dae-dan-hi ppal-li seong-jang-han se-mi-da.", meaningVi: "Chỉ trong 1 năm thuộc 3.000 từ thì coi như tiến bộ cực kỳ nhanh rồi." },
    ],
    quiz: [
      {
        question: "Chọn câu mở đầu trích dẫn số liệu chuẩn báo chí:",
        options: ["연구 결과에 따르면...", "연구 결과 덕분에...", "연구 결과 탓에...", "연구 결과 대신에..."],
        correctIndex: 0,
        explanationVi: "'N + 에 따르면' là mẫu chuẩn dẫn nguồn nghiên cứu/báo cáo/khảo sát.",
      },
    ],
  },
  {
    id: "ko-t5-evaluation",
    languageCode: "ko",
    levelTag: "TOPIK 5",
    category: "Kính ngữ & Sắc thái",
    title: "Đánh giá & Quy luật (-(으)ㄹ 만하다 · -기 나름이다 · -는 법이다 · -는가 하면)",
    formula: "-(으)ㄹ 만하다 (đáng để...) · -기 나름이다 (tùy thuộc vào cách...) · -는가 하면 (trong khi có mặt này thì cũng có mặt kia)",
    summaryVi:
      "Bốn mẫu câu đưa ra góc nhìn đa chiều và lời khuyên sâu sắc cực kỳ ăn điểm ở phần Đọc và Viết TOPIK 5.",
    subPoints: [
      { rule: "-(으)ㄹ 만하다 (xứng đáng để làm)", noteVi: "그 박물관은 꼭 한 번 가 볼 만해요." },
      { rule: "-기 나름이다 (kết quả ra sao hoàn toàn tùy thuộc cách mình làm)", noteVi: "같은 도구도 사용하기 나름입니다." },
    ],
    commonMistake: {
      wrong: "이 책은 너무 어려워서 읽을 만해요. (mâu thuẫn nghĩa)",
      right: "이 책은 조금 어렵지만 충분히 읽을 만해요.",
      noteVi: "'-(으)ㄹ 만하다' mang nghĩa tích cực 'xứng đáng để thử/đọc/xem'.",
    },
    examples: [
      { sentence: "성공과 실패는 결국 마음먹기 나름이다.", phonetic: "Seong-gong-gwa sil-pae-neun gyeol-guk ma-eum-meok-gi na-reu-mi-da.", meaningVi: "Thành công hay thất bại rốt cuộc tùy thuộc vào tâm thế quyết tâm của mỗi người." },
      { sentence: "도시 생활을 선호하는 사람이 있는가 하면 자연 속 삶을 꿈꾸는 사람도 있다.", phonetic: "Do-si saeng-hwa-reul seon-ho-ha-neun sa-ra-mi in-neun-ga ha-myeon...", meaningVi: "Trong khi có người ưa thích cuộc sống đô thị thì cũng có người mơ ước cuộc sống giữa thiên nhiên." },
    ],
    quiz: [
      {
        question: "Điền vào chỗ trống: '인공지능도 결국 사람이 어떻게 활용하___ 결과는 완전히 달라진다.'",
        options: ["기 나름이라서", "ㄹ 뻔해서", "기는커녕", "느라고"],
        correctIndex: 0,
        explanationVi: "'Tùy vào cách con người khai thác' dùng '-기 나름이다'.",
      },
    ],
  },
  {
    id: "ko-t5-outcomes",
    languageCode: "ko",
    levelTag: "TOPIK 5",
    category: "Thì & Động từ",
    title: "Kết quả bất ngờ & Hồi tưởng (-고 말다 · -다 보니까 · -더니 · -았/었더니)",
    formula: "-고 말다 (cuối cùng lại lỡ/đạt được) · -다 보니까 (cứ làm mãi rồi nhận ra) · -더니 (hồi tưởng quan sát)",
    summaryVi:
      "Phân biệt cực kỳ sắc nét giữa -더니 (quan sát ngôi thứ 2/3 hoặc thời tiết thay đổi) và -았/었더니 (chủ ngữ ngôi thứ 1 tự làm rồi thấy kết quả).",
    subPoints: [
      { rule: "-더니: chủ ngữ ngôi 3/thiên nhiên thay đổi đối lập", noteVi: "아침에는 맑더니 오후부터 비가 내렸어요." },
      { rule: "-았/었더니: chủ ngữ NGÔI 1 (Tôi) làm hành động A rồi phát hiện kết quả B", noteVi: "창문을 열었더니 시원한 바람이 들어왔어요." },
    ],
    commonMistake: {
      wrong: "친구가 약을 먹었더니 감기가 나았어요. (chủ ngữ ngôi 3 không dùng -았/었더니)",
      right: "내가 약을 먹었더니 감기가 나았어요. / 친구가 약을 먹더니 감기가 나았어요.",
      noteVi: "'-았/었더니' chỉ dùng khi chủ ngữ vế 1 là NGÔI THỨ NHẤT (Tôi).",
    },
    examples: [
      { sentence: "매일 10분씩 녹음해서 들어 보니까 내 발음 습관이 보이기 시작했다.", phonetic: "Mae-il sip-bun-ssik no-geu-mae-seo deu-reo bo-ni-kka...", meaningVi: "Cứ ghi âm nghe lại 10 phút mỗi ngày rồi tôi bắt đầu nhận ra thói quen phát âm của mình." },
      { sentence: "끝까지 포기하지 않고 도전한 끝에 결국 목표를 이루고 말았다.", phonetic: "Kkeut-kka-ji po-gi-ha-ji an-ko do-jeon-han kkeu-te gyeol-guk mok-pyo-reul i-ru-go ma-rat-da.", meaningVi: "Kiên trì thử thách đến cùng, rốt cuộc tôi đã chinh phục được mục tiêu." },
    ],
    quiz: [
      {
        question: "Chọn câu chia đúng chủ ngữ với -더니 / -았/었더니:",
        options: ["동생이 도서관에 갔더니 사람이 많았어요.", "제가 도서관에 갔더니 사람이 많았어요.", "제가 어제 공부하더니 오늘 피곤해요.", "날씨가 추웠더니 눈이 왔어요."],
        correctIndex: 1,
        explanationVi: "Chủ ngữ ngôi 1 '제가' tự làm hành động đi tới thư viện và chứng kiến kết quả → dùng '-았/었더니'.",
      },
    ],
  },

  // ==================== KOREAN TOPIK 6 (6 CHUYÊN ĐỀ) ====================
  {
    id: "ko-t6-high-concessive",
    languageCode: "ko",
    levelTag: "TOPIK 6",
    category: "Liên kết & Mệnh đề",
    title: "Cấu trúc cấp cao (-(으)ㄴ/는 나머지 · -(으)ㄹ지언정 · -(으)ㄹ망정 · -(으)ㄴ/는 한이 있더라도)",
    formula: "-(으)ㄴ/는 나머지 (vì quá... đến mức) · -(으)ㄹ지언정 (thà chấp nhận A chứ tuyệt đối không B)",
    summaryVi:
      "Chinh phục đỉnh cao TOPIK 6 với các cấu trúc biểu đạt nguyên nhân cảm xúc cực độ và lập trường đạo đức/ý chí kiên định.",
    subPoints: [
      { rule: "-(으)ㄴ/는 나머지: cảm xúc hoặc hành động thái quá dẫn tới kết quả ngoài ý muốn", noteVi: "너무 긴장한 나머지 준비한 대사를 잊어버렸다." },
      { rule: "-(으)ㄹ지언정 / -(으)ㄹ망정 (dù có phải chịu A đi nữa thì tuyệt đối không làm B)", noteVi: "가난하게 살지언정 양심을 팔지는 않겠다." },
    ],
    commonMistake: {
      wrong: "열심히 공부한 나머지 장학금을 받았다. (kết quả tốt ít dùng 나머지)",
      right: "너무 무리한 나머지 건강을 해치고 말았다.",
      noteVi: "'-(으)ㄴ/는 나머지' mang sắc thái quá độ dẫn tới kết quả không mong muốn hoặc bất ngờ mạnh.",
    },
    examples: [
      { sentence: "기쁨을 감추지 못한 나머지 그녀는 자리에서 벌떡 일어났다.", phonetic: "Gi-ppeu-meul gam-chu-ji mo-tan na-meo-ji...", meaningVi: "Vì quá không giấu nổi niềm vui, cô ấy bật dậy khỏi chỗ ngồi." },
      { sentence: "밤을 새우는 한이 있더라도 이 보고서를 완벽하게 마감하겠다.", phonetic: "Ba-meul sae-u-neun ha-ni it-deo-ra-do...", meaningVi: "Dù có phải thức trắng đêm đi nữa tôi cũng sẽ hoàn thiện xuất sắc báo cáo này." },
    ],
    quiz: [
      {
        question: "Chọn mẫu ngữ pháp TOPIK 6 chuẩn nghĩa 'Thà thất bại một lần chứ nhất quyết không gian lận':",
        options: ["실패할지언정 부정행위는 하지 않겠다.", "실패한 나머지 부정행위를 했다.", "실패하는 바람에 부정행위를 안 했다.", "실패할 뻔해서 부정행위를 했다."],
        correctIndex: 0,
        explanationVi: "'-(으)ㄹ지언정' thể hiện lập trường kiên quyết chấp nhận vế 1 chứ không bao giờ làm vế 2.",
      },
    ],
  },
  {
    id: "ko-t6-double-negation",
    languageCode: "ko",
    levelTag: "TOPIK 6",
    category: "Kính ngữ & Sắc thái",
    title: "Phủ định kép & Nhấn mạnh tuyệt đối (-지 않을 수 없다 · -(으)ㄹ 수밖에 없다 · -기 짝이 없다)",
    formula: "-지 않을 수 없다 (không thể không) · -(으)ㄹ 수밖에 없다 (chỉ còn cách) · -기 짝이 없다 (vô cùng cực kỳ)",
    summaryVi:
      "Nhấn mạnh tính tất yếu và cảm xúc mạnh mẽ trong các bài xã luận, phê bình văn học và bài thi Đọc hiểu TOPIK 6.",
    subPoints: [
      { rule: "-지 않을 수 없다 (nhấn mạnh mức độ chắc chắn cao hơn khẳng định thường)", noteVi: "그의 헌신적인 태도에 감탄하지 않을 수 없었다." },
      { rule: "-기 짝이 없다 / -기 그지없다 (chỉ đi với TÍNH TỪ)", noteVi: "초보자에게는 이 설명이 유용하기 짝이 없다." },
    ],
    commonMistake: {
      wrong: "매일 공부하기 짝이 없다. (sai từ loại)",
      right: "그의 성실함은 놀랍기 짝이 없다.",
      noteVi: "'-기 짝이 없다' chỉ kết hợp với TÍNH TỪ, không kết hợp với động từ hành động.",
    },
    examples: [
      { sentence: "객관적인 데이터를 보면 이 결론에 동의하지 않을 수 없다.", phonetic: "Gaek-gwan-jeo-gin de-i-teo-reul bo-myeon i gyeol-lo-ne dong-ui-ha-ji a-neul su eop-da.", meaningVi: "Nhìn vào dữ liệu khách quan thì không thể không đồng ý với kết luận này." },
      { sentence: "오랜 노력이 헛수고로 돌아가니 안타깝기 짝이 없다.", phonetic: "O-raen no-ryeo-gi heot-su-go-ro do-ra-ga-ni an-ta-kkap-gi jja-gi eop-da.", meaningVi: "Nỗ lực bấy lâu đổ sông đổ biển nên thật đáng tiếc vô cùng." },
    ],
    quiz: [
      {
        question: "Điền cấu trúc phủ định kép chuẩn: '그 장면을 보고 눈물을 흘리___.' (không thể không rơi nước mắt)",
        options: ["지 않을 수 없었다", "기 짝이 없었다", "기는커녕이었다", "ㄹ지언정이었다"],
        correctIndex: 0,
        explanationVi: "'-지 않을 수 없다' mang nghĩa 'không thể nào không làm gì'.",
      },
    ],
  },
  {
    id: "ko-t6-refined-relations",
    languageCode: "ko",
    levelTag: "TOPIK 6",
    category: "Liên kết & Mệnh đề",
    title: "Quan hệ nhân quả & lựa chọn tinh tế (-느니 차라리 · -다 못해 · -(으)ㄴ/는 마당에 · -기로서니)",
    formula: "-느니 차라리 (thà... còn hơn) · -다 못해 (chịu/làm hết nổi nên cuối cùng...) · -(으)ㄴ/는 마당에 (trong tình cảnh đã...)",
    summaryVi:
      "Bốn mẫu ngữ pháp tinh tế đặc trưng của văn phong nghị luận và truyện ngắn Hàn Quốc cấp độ 6.",
    subPoints: [
      { rule: "-다 못해 (cố gắng hoặc chịu đựng đến giới hạn rồi bùng phát hành động khác)", noteVi: "참다 못해 결국 한마디 했다 (Nhịn hết nổi cuối cùng cũng lên tiếng)." },
      { rule: "-느니 차라리 (so sánh 2 lựa chọn đều không lý tưởng, chọn cái đỡ tệ hơn)", noteVi: "대충 제출하느니 차라리 하루 더 투자해서 완성도를 높이자." },
    ],
    commonMistake: {
      wrong: "행복하다 못해 울었다. (dùng với tính từ trạng thái tĩnh kém tự nhiên)",
      right: "기다리다 못해 직접 사무실로 찾아갔다.",
      noteVi: "'-다 못해' kết hợp tự nhiên nhất với động từ kéo dài tới giới hạn chịu đựng (기다리다, 참다, 보다).",
    },
    examples: [
      { sentence: "이미 계약서에 서명한 마당에 이제 와서 조건을 바꿀 수는 없다.", phonetic: "I-mi gye-yak-seo-e seo-myeong-han ma-dang-e...", meaningVi: "Trong tình thế đã ký hợp đồng rồi thì giờ không thể thay đổi điều kiện được nữa." },
      { sentence: "아무리 바쁘기로서니 부모님께 안부 전화 한 통 못 드리겠는가?", phonetic: "A-mu-ri ba-ppeu-gi-ro-seo-ni...", meaningVi: "Dù có bận đến mấy đi chăng nữa lẽ nào một cuộc gọi hỏi thăm bố mẹ cũng không gọi được?" },
    ],
    quiz: [
      {
        question: "Chọn câu đúng nghĩa 'Đợi lâu hết nổi nên tôi đã gọi điện trực tiếp':",
        options: ["기다리다 못해 직접 전화했다.", "기다리느니 차라리 전화했다.", "기다리기로서니 전화했다.", "기다리는 마당에 전화했다."],
        correctIndex: 0,
        explanationVi: "Chờ đợi vượt quá sức chịu đựng rồi thực hiện hành động khác dùng '-다 못해'.",
      },
    ],
  },
  {
    id: "ko-t6-formal-written",
    languageCode: "ko",
    levelTag: "TOPIK 6",
    category: "Liên kết & Mệnh đề",
    title: "Liên kết văn bản học thuật & hành chính (-고자 · -(으)므로 · -거니와 · -(으)며 · -기에)",
    formula: "-고자 (nhằm mục đích = -(으)려고) · -(으)므로 (do đó = -(으)니까) · -거니와 (không những thế lại còn)",
    summaryVi:
      "Thay thế các đuôi nối văn nói sang phiên bản văn viết học thuật chuẩn chỉnh để bài thi viết TOPIK II đạt 80+/100 điểm.",
    subPoints: [
      { rule: "Văn nói → Văn viết tương ứng", noteVi: "-(으)려고 → -고자 · -아/어서/-(으)니까 → -(으)므로 · -고 → -(으)며 · -지만 → -(으)나." },
      { rule: "-거니와 (vừa thừa nhận vế 1 vừa bổ sung lý do mạnh hơn ở vế 2)", noteVi: "가격도 합리적이거니와 품질 또한 우수하다." },
    ],
    commonMistake: {
      wrong: "날씨가 추우므로 따뜻하게 입으세요. (lệch sắc thái với mệnh lệnh khẩu ngữ)",
      right: "본 규정은 내일부터 시행되므로 유의하시기 바랍니다.",
      noteVi: "'-(으)므로' mang văn phong trang trọng nên kết thúc bằng '-하시기 바랍니다 / -야 한다'.",
    },
    examples: [
      { sentence: "본 연구는 다국어 학습자의 기억 유지율을 규명하고자 수행되었다.", phonetic: "Bon yeon-gu-neun da-gu-geo hak-seup-ja-ui gi-eok yu-ji-yu-reul gyu-myeong-ha-go-ja su-haeng-doe-eot-da.", meaningVi: "Nghiên cứu này được thực hiện nhằm làm sáng tỏ tỷ lệ duy trì trí nhớ của người học đa ngôn ngữ." },
      { sentence: "이 제도는 비용을 절감할 수 있거니와 환경 보호에도 기여한다.", phonetic: "I je-do-neun bi-yong-eul jeol-gam-hal su it-geo-ni-wa hwan-gyeong bo-ho-e-do gi-yeo-han-da.", meaningVi: "Cơ chế này không chỉ tiết kiệm chi phí mà còn góp phần bảo vệ môi trường." },
    ],
    quiz: [
      {
        question: "Trong bài luận TOPIK 6, liên từ trang trọng thay cho '-(으)려고' (nhằm mục đích) là:",
        options: ["-고자", "-느라고", "-거니와", "-더니"],
        correctIndex: 0,
        explanationVi: "'-고자' là dạng văn viết học thuật chuẩn của '-(으)려고'.",
      },
    ],
  },
  {
    id: "ko-t6-confusable-groups",
    languageCode: "ko",
    levelTag: "TOPIK 6",
    category: "Kính ngữ & Sắc thái",
    title: "Phân biệt nhóm ngữ pháp dễ nhầm cấp 6 (-는 바람에 vs -는 통에 vs -는 탓에)",
    formula: "-는 바람에 (tác động đột ngột) · -는 통에 (hỗn loạn/ồn ào xung quanh) · -는 탓에 (quy lỗi nguyên nhân)",
    summaryVi:
      "Giải phẫu sắc thái tinh vi giữa các cụm nguyên nhân gần nghĩa mà ngay cả thí sinh TOPIK 5 cũng hay chọn nhầm.",
    subPoints: [
      { rule: "-는 통에 (bối cảnh ồn ào, rối ren, tác động mạnh liên tiếp)", noteVi: "아이들이 떠드는 통에 집중할 수 없었다." },
      { rule: "-(으)ㄴ/는 탓에 (đổ lỗi / phân tích nguyên nhân tiêu cực, đi được với Tính từ & Danh từ)", noteVi: "준비가 부족했던 탓에 실수가 잦았다." },
    ],
    commonMistake: {
      wrong: "성격이 급한 바람에 실수를 했다. (tính từ tĩnh không đi với -는 바람에)",
      right: "성격이 급한 탓에 실수를 했다.",
      noteVi: "'-는 바람에' chỉ đi với ĐỘNG TỪ xảy ra bất ngờ; tính từ/đặc tính dùng '-(으)ㄴ 탓에'.",
    },
    examples: [
      { sentence: "공사장 소음이 울려 퍼지는 통에 회의 내용을 제대로 듣지 못했다.", phonetic: "Gong-sa-jang so-eu-mi ul-lyeo peo-ji-neun tong-e...", meaningVi: "Giữa lúc tiếng ồn công trường vang ầm ĩ nên tôi không nghe rõ nội dung cuộc họp." },
      { sentence: "겨울 가뭄이 길어진 탓에 농작물 수확량이 크게 줄었다.", phonetic: "Gyeo-ul ga-mu-mi gi-reo-jin ta-se...", meaningVi: "Do đợt hạn hán mùa đông kéo dài nên sản lượng nông sản giảm mạnh." },
    ],
    quiz: [
      {
        question: "Chọn mẫu chính xác khi trước đó là tính từ '부주의하다 (bất cẩn)': '운전자가 부주의한 ___ 사고가 발생했다.'",
        options: ["바람에", "통에", "탓에", "덕분에"],
        correctIndex: 2,
        explanationVi: "Tính từ + nguyên nhân tiêu cực bắt buộc dùng '-(으)ㄴ 탓에' (바람에/통에 chỉ đi với động từ).",
      },
    ],
  },
  {
    id: "ko-t6-essay-architecture",
    languageCode: "ko",
    levelTag: "TOPIK 6",
    category: "Liên kết & Mệnh đề",
    title: "Kiến trúc văn phong '-ㄴ/는다' (해라체) & Cụm lập luận Nghị luận 700 chữ TOPIK 6",
    formula: "Động từ: -ㄴ/는다 · Tính từ: -다 · Danh từ: -(이)다  |  Mở → Thực trạng → Phản biện → Giải pháp → Kết",
    summaryVi:
      "Chuẩn hóa tuyệt đối văn phong trần thuật trung tính (-ㄴ/는다) và các cụm chuyển đoạn học thuật giúp bài luận Câu 54 sắc sảo như báo Hàn Quốc.",
    subPoints: [
      { rule: "Chia đuôi văn viết -ㄴ/는다 (KHÔNG trộn -아요/-습니다 trong bài luận!)", noteVi: "가다 → 간다 · 먹다 → 먹는다 · 중요하다 → 중요하다 · 이유이다." },
      { rule: "Cụm chuyển đoạn vàng TOPIK 6", noteVi: "우선 (Trước hết) · 반면 (Ngược lại) · 나아가 (Hơn thế nữa) · 따라서 (Do đó) · 결론적으로 (Tóm lại)." },
    ],
    commonMistake: {
      wrong: "현대 사회에서 외국어 교육은 중요합니다. 그래서 매일 공부한다.",
      right: "현대 사회에서 외국어 교육은 중요하다. 따라서 매일 꾸준히 학습할 필요가 있다.",
      noteVi: "Thống nhất 100% đuôi văn viết trung tính '-ㄴ/는다 / -다' từ đầu tới cuối bài nghị luận.",
    },
    examples: [
      { sentence: "따라서 개인의 노력뿐만 아니라 제도적 지원이 병행되어야 할 것이다.", phonetic: "Tta-ra-seo gae-i-nui no-ryeok-ppun-man a-ni-ra je-do-jeok ji-wo-ni byeong-haeng-doe-eo-ya hal geo-si-da.", meaningVi: "Do đó không chỉ nỗ lực cá nhân mà hỗ trợ thể chế cũng cần phải song hành." },
    ],
    quiz: [
      {
        question: "Cách chia văn viết trung tính (해라체) ĐÚNG cho '배우다 (học) / 필요하다 (cần thiết) / 문제이다 (là vấn đề)':",
        options: ["배운다 / 필요하다 / 문제이다", "배우다 / 필요한다 / 문제다", "배우는 / 필요한다 / 문제예요", "배워요 / 필요해요 / 문제입니다"],
        correctIndex: 0,
        explanationVi: "Động từ không Batchim gắn '-ㄴ다' (배운다); tính từ giữ nguyên nguyên mẫu '-다' (필요하다); danh từ '-(이)다'.",
      },
    ],
  },
];
