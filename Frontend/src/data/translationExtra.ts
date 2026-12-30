import type { TranslationArticle } from "./translationCatalog";

export const TRANSLATION_ARTICLES_EXTRA: TranslationArticle[] = [
  // ==================== ENGLISH (+4 -> 6 total) ====================
  {
    id: "tr-en-travel",
    languageCode: "en",
    levelTag: "A1–A2",
    category: "Du lịch · Hằng ngày",
    title: "Lên kế hoạch cho chuyến du lịch cuối tuần",
    summaryVi: "Luyện dịch thì tương lai gần (be going to), đặt vé tàu và chuẩn bị hành lý.",
    sentences: [
      { id: "tret1", vi: "Cuối tuần này gia đình tôi dự định đi du lịch Đà Nẵng.", target: "This weekend my family is going to travel to Da Nang.", phonetic: "/ðɪs ˈwiːkend maɪ ˈfæməli ɪz ˈɡoʊɪŋ tuː ˈtrævl tuː Da Nang./", alternatives: ["My family plans to travel to Da Nang this weekend."], grammarHint: "Dùng 'be going to + V' để diễn tả kế hoạch đã dự định trước." },
      { id: "tret2", vi: "Chúng tôi đã đặt hai phòng khách sạn gần bãi biển.", target: "We have booked two hotel rooms near the beach.", phonetic: "/wiː hæv bʊkt tuː hoʊˈtel ruːmz nɪər ðə biːtʃ./", alternatives: ["We booked two hotel rooms close to the beach."], grammarHint: "Động từ 'book' nghĩa là đặt trước (phòng, vé máy bay, bàn ăn)." },
      { id: "tret3", vi: "Đừng quên mang theo kem chống nắng và máy ảnh nhé.", target: "Don't forget to bring sunscreen and a camera.", phonetic: "/doʊnt fərˈɡet tuː brɪŋ ˈsʌnskriːn ænd ə ˈkæmrə./", alternatives: ["Remember to bring sunscreen and a camera."], grammarHint: "'forget to V' = quên phải làm việc gì đó." },
    ],
  },
  {
    id: "tr-en-office",
    languageCode: "en",
    levelTag: "B1–TOEIC",
    category: "Công sở · Email",
    title: "Viết email xác nhận lịch họp với đối tác",
    summaryVi: "Luyện dịch văn phong email công sở chuyên nghiệp chuẩn TOEIC Writing.",
    sentences: [
      { id: "treo1", vi: "Cảm ơn bạn đã gửi báo cáo dự án sớm hơn dự kiến.", target: "Thank you for sending the project report ahead of schedule.", phonetic: "/θæŋk juː fɔːr ˈsendɪŋ ðə ˈprɒdʒekt rɪˈpɔːrt əˈhed əv ˈʃedjuːl./", alternatives: ["Thanks for sending the project report earlier than expected."], grammarHint: "Cụm từ TOEIC kinh điển: 'ahead of schedule' (sớm hơn kế hoạch)." },
      { id: "treo2", vi: "Tôi viết email này để xác nhận cuộc họp của chúng ta vào sáng thứ Năm.", target: "I am writing to confirm our meeting on Thursday morning.", phonetic: "/aɪ æm ˈraɪtɪŋ tuː kənˈfɜːrm ˈaʊər ˈmiːtɪŋ ɒn ˈθɜːrzdeɪ ˈmɔːrnɪŋ./", alternatives: ["I am writing this email to confirm our meeting on Thursday morning."], grammarHint: "Giới từ 'on' đi với thứ trong tuần kèm buổi: 'on Thursday morning'." },
      { id: "treo3", vi: "Vui lòng cho tôi biết nếu bạn cần điều chỉnh thời gian.", target: "Please let me know if you need to reschedule the time.", phonetic: "/pliːz let miː noʊ ɪf juː niːd tuː ˌriːˈʃedjuːl ðə taɪm./", alternatives: ["Please let me know if you need to adjust the time."], grammarHint: "'let someone know' = báo cho ai biết (rất lịch sự và tự nhiên trong email)." },
    ],
  },
  {
    id: "tr-en-health",
    languageCode: "en",
    levelTag: "B1–B2",
    category: "Sức khỏe · Đời sống",
    title: "Tại sao giấc ngủ sâu quan trọng với trí nhớ?",
    summaryVi: "Luyện dịch bài báo khoa học phổ thông về sức khỏe và cấu trúc bị động.",
    sentences: [
      { id: "treh1", vi: "Ngủ đủ tám tiếng mỗi đêm giúp não bộ củng cố trí nhớ.", target: "Sleeping eight hours every night helps the brain consolidate memory.", phonetic: "/ˈsliːpɪŋ eɪt ˈaʊərz ˈevri naɪt helps ðə breɪn kənˈsɒlɪdeɪt ˈmeməri./", alternatives: ["Getting eight hours of sleep each night helps the brain strengthen memory."], grammarHint: "Danh động từ 'Sleeping...' làm chủ ngữ số ít → động từ chia 'helps'." },
      { id: "treh2", vi: "Sử dụng màn hình quá khuya có thể làm giảm chất lượng giấc ngủ.", target: "Using screens late at night can reduce sleep quality.", phonetic: "/ˈjuːzɪŋ skriːnz leɪt æt naɪt kæn rɪˈdjuːs sliːp ˈkwɒləti./", alternatives: ["Using digital screens too late can lower the quality of sleep."], grammarHint: "Collocation chuẩn: 'sleep quality' (chất lượng giấc ngủ), 'late at night' (khuya)." },
    ],
  },
  {
    id: "tr-en-env",
    languageCode: "en",
    levelTag: "C1–IELTS",
    category: "Môi trường · Báo chí",
    title: "Đô thị xanh và giao thông công cộng bền vững",
    summaryVi: "Luyện dịch bài viết C1–IELTS về đầu tư hạ tầng xanh và giảm phát thải đô thị.",
    sentences: [
      { id: "tree1", vi: "Đầu tư vào đường sắt đô thị giúp giảm đáng kể lượng khí thải carbon.", target: "Investing in urban rail significantly reduces carbon emissions.", phonetic: "/ɪnˈvestɪŋ ɪn ˈɜːrbən reɪl sɪɡˈnɪfɪkəntli rɪˈdjuːsɪz ˈkɑːrbən ɪˈmɪʃnz./", alternatives: ["Investing in city railways greatly lowers carbon emissions."], grammarHint: "Trạng từ học thuật 'significantly' kết hợp động từ 'reduce' cực chuẩn IELTS." },
      { id: "tree2", vi: "Cả chính phủ và người dân đều cần chung tay để bảo vệ hành tinh.", target: "Both governments and citizens must work together to protect the planet.", phonetic: "/boʊθ ˈɡʌvərnmənts ænd ˈsɪtɪznz mʌst wɜːrk təˈɡeðər tuː prəˈtekt ðə ˈplænɪt./", alternatives: ["Both the government and people need to cooperate to protect our planet."], grammarHint: "Cặp liên từ 'Both A and B' luôn đi với động từ chia số nhiều." },
    ],
  },

  // ==================== CHINESE (+5 -> 6 total) ====================
  {
    id: "tr-zh-food",
    languageCode: "zh",
    levelTag: "HSK 1–2",
    category: "Ẩm thực · Đời sống",
    title: "Bữa tối ấm cúng cùng gia đình (温暖的家庭晚餐)",
    summaryVi: "Luyện dịch câu đơn giản với 一起 (cùng nhau), 喜欢 và cảm thán 太…了.",
    sentences: [
      { id: "tzf1", vi: "Tối cuối tuần cả nhà tôi thường cùng nhau nấu cơm.", target: "周末晚上我们全家经常一起做饭。", phonetic: "Zhōumò wǎnshang wǒmen quánjiā jīngcháng yìqǐ zuòfàn.", alternatives: ["周末晚上我家人常常一起做饭。"], grammarHint: "'全家' (cả nhà) + '经常' (thường xuyên) + '一起' (cùng nhau) + Động từ." },
      { id: "tzf2", vi: "Món sủi cảo mẹ làm thật sự quá ngon!", target: "妈妈做的饺子真的太好吃了！", phonetic: "Māma zuò de jiǎozi zhēnde tài hǎochī le!", alternatives: ["妈妈包的饺子太好吃了！"], grammarHint: "Cụm định ngữ '妈妈做的' (mà mẹ làm) đứng TRƯỚC danh từ '饺子'." },
    ],
  },
  {
    id: "tr-zh-travel",
    languageCode: "zh",
    levelTag: "HSK 3",
    category: "Du lịch · Khám phá",
    title: "Chuyến du lịch đầu tiên tới Hàng Châu (第一次去杭州)",
    summaryVi: "Luyện dịch với trợ từ trải nghiệm 过, so sánh và cảm xúc.",
    sentences: [
      { id: "tzt1", vi: "Năm ngoái tôi đã từng đi du lịch Hàng Châu một lần.", target: "去年我去杭州旅游过一次。", phonetic: "Qùnián wǒ qù Hángzhōu lǚyóu guo yí cì.", alternatives: ["去年我去过一次杭州旅游。"], grammarHint: "Trợ từ '过' đứng ngay sau động từ diễn tả trải nghiệm đã từng xảy ra trong quá khứ." },
      { id: "tzt2", vi: "Phong cảnh Tây Hồ đẹp như một bức tranh vậy.", target: "西湖的风景美得像一幅画一样。", phonetic: "Xīhú de fēngjǐng měi de xiàng yì fú huà yíyàng.", alternatives: ["西湖的风景像画一样美丽。"], grammarHint: "Lượng từ cho bức tranh là '幅' (yì fú huà). Cấu trúc '像…一样' = giống như..." },
    ],
  },
  {
    id: "tr-zh-work",
    languageCode: "zh",
    levelTag: "HSK 4",
    category: "Công việc · Hiệu suất",
    title: "Quản lý thời gian thông minh nơi công sở (高效时间管理)",
    summaryVi: "Luyện dịch văn phong công sở HSK 4 với 先…再… và 不仅…而且…",
    sentences: [
      { id: "tzw1", vi: "Mỗi sáng tôi đều lập danh sách công việc trước rồi mới bắt đầu làm.", target: "每天早上我都会先列任务清单，再开始工作。", phonetic: "Měitiān zǎoshang wǒ dōu huì xiān liè rènwu qīngdān, zài kāishǐ gōngzuò.", alternatives: ["我每天早上先写工作计划，然后再开始上班。"], grammarHint: "Cấu trúc '先…再…' (trước tiên… rồi mới…) diễn tả trình tự hành động." },
      { id: "tzw2", vi: "Làm việc tập trung không chỉ nâng cao hiệu suất mà còn giảm áp lực.", target: "专注工作不仅能提高效率，而且还能减轻压力。", phonetic: "Zhuānzhù gōngzuò bùjǐn néng tígāo xiàolǜ, érqiě hái néng jiǎnqīng yālì.", alternatives: ["集中精力工作不但提高效率，而且减少压力。"], grammarHint: "Collocation HSK 4 cực chuẩn: '提高效率' (nâng cao hiệu suất), '减轻压力' (giảm áp lực)." },
    ],
  },
  {
    id: "tr-zh-tech",
    languageCode: "zh",
    levelTag: "HSK 5",
    category: "Công nghệ · Thương mại điện tử",
    title: "Thanh toán di động và mua sắm trực tuyến (移动支付)",
    summaryVi: "Luyện dịch bài báo kinh tế số HSK 5 với 随着 (cùng với sự...).",
    sentences: [
      { id: "tzte1", vi: "Cùng với sự phát triển của Internet, mua sắm trực tuyến ngày càng tiện lợi.", target: "随着互联网的发展，网上购物越来越方便。", phonetic: "Suízhe hùliánwǎng de fāzhǎn, wǎngshàng gòuwù yuèláiyuè fāngbiàn.", alternatives: ["随着网络的发展，网购变得越来越方便。"], grammarHint: "Cấu trúc mở bài báo cực hay: '随着 + Danh từ + 的发展' (Cùng với sự phát triển của...)." },
      { id: "tzte2", vi: "Hiện nay ra ngoài chỉ cần mang theo một chiếc điện thoại là đủ.", target: "现在出门只需要带一部手机就够了。", phonetic: "Xiànzài chūmén zhǐ xūyào dài yí bù shǒujī jiù gòu le.", alternatives: ["现在出去只要带一台手机就行了。"], grammarHint: "Lượng từ chuẩn cho điện thoại là '部' (yí bù shǒujī)." },
    ],
  },
  {
    id: "tr-zh-culture",
    languageCode: "zh",
    levelTag: "HSK 5–6",
    category: "Văn hóa · Giáo dục",
    title: "Giá trị của việc đọc sách giấy trong kỷ nguyên số (纸质书的价值)",
    summaryVi: "Luyện dịch văn nghị luận HSK 5–6 với 尽管…但是… và 不可替代.",
    sentences: [
      { id: "tzc1", vi: "Mặc dù sách điện tử rất tiện lợi nhưng nhiều người vẫn yêu thích mùi giấy.", target: "尽管电子书很方便，但是许多人依然喜欢纸张的味道。", phonetic: "Jǐnguǎn diànzǐshū hěn fāngbiàn, dànshì xǔduō rén yīrán xǐhuan zhǐzhāng de wèidào.", alternatives: ["虽然电子书很方便，但很多人还是喜欢纸质书。"], grammarHint: "'尽管…依然…' là biến thể trang trọng bậc cao của '虽然…但是…'." },
      { id: "tzc2", vi: "Đọc sách sâu mang lại sự bình yên khó có thể thay thế.", target: "深度阅读带来一种不可替代的宁静。", phonetic: "Shēndù yuèdú dàilái yì zhǒng bùkě tìdài de níngjìng.", alternatives: ["深入读书能带来无法替代的平静。"], grammarHint: "Thành ngữ 4 chữ ghi điểm HSK 6: '不可替代' (không thể thay thế)." },
    ],
  },

  // ==================== KOREAN (+5 -> 6 total) ====================
  {
    id: "tr-ko-daily",
    languageCode: "ko",
    levelTag: "TOPIK 1",
    category: "Đời sống · Hằng ngày",
    title: "Một ngày bình thường của sinh viên (대학생의 하루)",
    summaryVi: "Luyện dịch câu cơ bản TOPIK 1 với thời gian (-에), địa điểm (-에서) và -고.",
    sentences: [
      { id: "tkd1", vi: "Sáng nào tôi cũng thức dậy lúc bảy giờ và uống một cốc nước.", target: "저는 매일 아침 일곱 시에 일어나서 물 한 잔을 마셔요.", phonetic: "Jeoneun maeil achim ilgop sie ireonaseo mul han janeul masyeoyo.", alternatives: ["저는 매일 아침 7시에 일어나고 물을 마셔요."], grammarHint: "Đuôi '-아/어서' nối hai hành động xảy ra nối tiếp theo trình tự thời gian." },
      { id: "tkd2", vi: "Buổi chiều tôi học bài cùng bạn ở thư viện trường.", target: "오후에는 학교 도서관에서 친구와 같이 공부해요.", phonetic: "Ohueneun hakgyo doseogwaneseo chinguwa gachi gongbuhaeyo.", alternatives: ["오후에 학교 도서관에서 친구랑 공부해요."], grammarHint: "'친구와 같이' (cùng với bạn), '도서관에서' (tại thư viện)." },
    ],
  },
  {
    id: "tr-ko-food",
    languageCode: "ko",
    levelTag: "TOPIK 2",
    category: "Ẩm thực · Văn hóa Hàn",
    title: "Khám phá ẩm thực đường phố Hàn Quốc (한국 길거리 음식)",
    summaryVi: "Luyện dịch ẩm thực với tính từ vị giác (맵다, 달콤하다) và -(으)ㄹ 수 있다.",
    sentences: [
      { id: "tkf1", vi: "Bánh gạo cay Tteokbokki hơi cay nhưng rất ngon.", target: "떡볶이는 조금 맵지만 아주 맛있어요.", phonetic: "Tteokbokkineun jogeum maepjiman aju masisseoyo.", alternatives: ["떡볶이가 약간 맵지만 정말 맛있어요."], grammarHint: "Đuôi tương phản '-지만' (nhưng): 맵다 → 맵지만." },
      { id: "tkf2", vi: "Bạn có thể dễ dàng tìm thấy chợ đêm ở khắp Seoul.", target: "서울 곳곳에서 야시장을 쉽게 찾을 수 있어요.", phonetic: "Seoul gotgoseseo yasijangeul swipge chajeul su isseoyo.", alternatives: ["서울에서 야시장을 쉽게 찾을 수 있어요."], grammarHint: "Biến tính từ thành trạng từ bằng '-게': 쉽다 → 쉽게 (một cách dễ dàng)." },
    ],
  },
  {
    id: "tr-ko-work",
    languageCode: "ko",
    levelTag: "TOPIK 3–4",
    category: "Công việc · Phỏng vấn",
    title: "Giao tiếp chuyên nghiệp nơi công sở Hàn Quốc (직장 예절)",
    summaryVi: "Luyện dịch văn hóa công sở Hàn Quốc với -(으)려면 và -는 것이 좋다.",
    sentences: [
      { id: "tkw1", vi: "Để làm việc tốt với đồng nghiệp, giao tiếp rõ ràng rất quan trọng.", target: "동료와 잘 협업하려면 명확하게 소통하는 것이 중요해요.", phonetic: "Dongnyowa jal hyeobeoparyeomyeon myeonghwakhage sotonghaneun geosi jungyohaeyo.", alternatives: ["동료들과 잘 일하려면 분명하게 소통해야 해요."], grammarHint: "Cấu trúc '-(으)려면' = nếu muốn làm gì đó thì..." },
      { id: "tkw2", vi: "Trước khi họp nên chuẩn bị trước tài liệu và câu hỏi.", target: "회의 전에 자료와 질문을 미리 준비하는 것이 좋아요.", phonetic: "Hoeui jeone jaryowa jilmuneul miri junbihaneun geosi joayo.", alternatives: ["회의하기 전에 자료를 미리 준비하면 좋아요."], grammarHint: "Cấu trúc khuyên nhủ lịch sự: 'V-는 것이 좋다' (nên làm gì)." },
    ],
  },
  {
    id: "tr-ko-tech",
    languageCode: "ko",
    levelTag: "TOPIK 4–5",
    category: "Công nghệ · Xã hội",
    title: "Thói quen dùng điện thoại thông minh lành mạnh (스마트폰 습관)",
    summaryVi: "Luyện dịch bài báo xã hội TOPIK II với -기 위해 và -(으)ㅁ에 따라.",
    sentences: [
      { id: "tkt1", vi: "Điện thoại thông minh giúp cuộc sống của chúng ta tiện lợi hơn rất nhiều.", target: "스마트폰은 우리의 생활을 훨씬 더 편리하게 만들어 주었어요.", phonetic: "Seumateuponeun uriui saenghwareul hwolssin deo pyeollihage mandeureo jueosseoyo.", alternatives: ["스마트폰 덕분에 우리 생활이 매우 편리해졌어요."], grammarHint: "'A-게 만들다' = làm cho trở nên như thế nào." },
      { id: "tkt2", vi: "Tuy nhiên chúng ta cần giảm thời gian nhìn màn hình trước khi đi ngủ.", target: "하지만 잠들기 전에는 화면을 보는 시간을 줄일 필요가 있어요.", phonetic: "Hajiman jamdeulgi jeoneneun hwamyeoneul boneun siganeul juril piryoga isseoyo.", alternatives: ["그러나 자기 전에 스마트폰 보는 시간을 줄여야 해요."], grammarHint: "Cụm từ văn viết TOPIK II: '-(으)ㄹ 필요가 있다' (cần thiết phải...)." },
    ],
  },
  {
    id: "tr-ko-env",
    languageCode: "ko",
    levelTag: "TOPIK 5–6",
    category: "Môi trường · Viết luận",
    title: "Bảo vệ môi trường từ những hành động nhỏ (작은 환경 보호)",
    summaryVi: "Luyện dịch văn nghị luận TOPIK 5–6 với -뿐만 아니라 và -아/어야 한다.",
    sentences: [
      { id: "tke1", vi: "Giảm dùng nhựa một lần không chỉ bảo vệ đại dương mà còn bảo vệ sức khỏe.", target: "일회용 플라스틱을 줄이는 것은 바다뿐만 아니라 건강도 지키는 일이다.", phonetic: "Ilhoeyong peullaseutigeul jurineun geoseun badappunman anira geongangdo jikineun irida.", alternatives: ["일회용품을 줄이면 바다와 건강을 모두 지킬 수 있어요."], grammarHint: "Cấu trúc 'N1뿐만 아니라 N2도' (không chỉ N1 mà cả N2)." },
    ],
  },

  // ==================== GERMAN (+5 -> 6 total) ====================
  {
    id: "tr-de-daily",
    languageCode: "de",
    levelTag: "A1",
    category: "Đời sống · Hằng ngày",
    title: "Cuối tuần thư giãn tại công viên (Ein ruhiges Wochenende)",
    summaryVi: "Luyện dịch tiếng Đức A1 với động từ tách, thời gian và sở thích.",
    sentences: [
      { id: "tdd1", vi: "Vào thứ Bảy tôi thường ngủ dậy muộn và ăn sáng cùng bạn bè.", target: "Am Samstag stehe ich oft spät auf und frühstücke mit Freunden.", phonetic: "/am ˈzamstaːk ˈʃteːə ɪç ɔft ʃpɛːt aʊ̯f ʊnt ˈfʁyːʃtʏkə mɪt ˈfʁɔɪ̯ndn̩./", alternatives: ["Samstags stehe ich spät auf und frühstücke mit meinen Freunden."], grammarHint: "'Am + thứ trong tuần' (Am Samstag). Đảo lên đầu → động từ 'stehe' ở vị trí 2, 'auf' ở cuối vế 1." },
      { id: "tdd2", vi: "Buổi chiều chúng tôi đi dạo trong công viên và uống cà phê.", target: "Am Nachmittag gehen wir im Park spazieren und trinken Kaffee.", phonetic: "/am ˈnaːxmɪtaːk ˈɡeːən viːɐ̯ ɪm paʁk ʃpaˈt͡siːʁən ʊnt ˈtʁɪŋkn̩ ˈkafe./", alternatives: ["Nachmittags spazieren wir im Park und trinken Kaffee."], grammarHint: "Cụm động từ tự nhiên chuẩn Đức: 'spazieren gehen' (đi dạo)." },
    ],
  },
  {
    id: "tr-de-travel",
    languageCode: "de",
    levelTag: "A2",
    category: "Du lịch · Tàu hỏa Đức",
    title: "Đi du lịch bằng tàu hỏa khắp nước Đức (Mit dem Zug reisen)",
    summaryVi: "Luyện dịch chủ đề du lịch tàu hỏa, đặt vé sớm và phong cảnh.",
    sentences: [
      { id: "tdt1", vi: "Nếu đặt vé tàu sớm, bạn có thể tiết kiệm được rất nhiều tiền.", target: "Wenn man die Fahrkarte früh bucht, kann man viel Geld sparen.", phonetic: "/vɛn man diː ˈfaːɐ̯kaʁtə fʁyː buːxt, kan man fiːl ɡɛlt ˈʃpaːʁən./", alternatives: ["Wenn du das Zugticket früh buchst, kannst du viel Geld sparen."], grammarHint: "Khi mệnh đề 'Wenn...' đứng đầu câu, vế chính bắt đầu ngay bằng động từ chia ('kann man...')." },
      { id: "tdt2", vi: "Trong suốt chuyến đi bạn có thể ngắm cảnh đẹp qua cửa sổ.", target: "Während der Reise kann man die schöne Landschaft aus dem Fenster sehen.", phonetic: "/ˈvɛːʁənt deːɐ̯ ˈʁaɪ̯zə kan man diː ˈʃøːnə ˈlantʃaft aʊ̯s deːm ˈfɛnstɐ ˈzeːən./", alternatives: ["Auf der Fahrt kann man schöne Natur durch das Fenster sehen."], grammarHint: "Giới từ 'während + Genitiv' (während der Reise = trong suốt chuyến đi)." },
    ],
  },
  {
    id: "tr-de-study",
    languageCode: "de",
    levelTag: "B1",
    category: "Du học · Giáo dục",
    title: "Học đại học miễn học phí tại Đức (Studieren in Deutschland)",
    summaryVi: "Luyện dịch bài báo giáo dục Goethe B1 với mệnh đề phụ dass và um... zu.",
    sentences: [
      { id: "tds1", vi: "Nhiều sinh viên quốc tế đến Đức để theo học ngành kỹ thuật.", target: "Viele internationale Studierende kommen nach Deutschland, um Ingenieurwissenschaften zu studieren.", phonetic: "/ˈfiːlə ɪntɐnat͡si̯oˈnaːlə ʃtuˈdiːʁəndə ˈkɔmən naːx ˈdɔɪ̯t͡ʃlant.../", alternatives: ["Viele ausländische Studenten kommen nach Deutschland, um Technik zu studieren."], grammarHint: "Cấu trúc chỉ mục đích cùng chủ ngữ: 'um ... zu + Infinitiv' (để làm gì)." },
      { id: "tds2", vi: "Tôi nghĩ rằng học tiếng Đức mở ra rất nhiều cơ hội nghề nghiệp.", target: "Ich denke, dass Deutschlernen viele berufliche Chancen eröffnet.", phonetic: "/ɪç ˈdɛŋkə, das ˈdɔɪ̯t͡ʃlɛʁnən ˈfiːlə bəˈʁuːflɪçə ˈʃɑ̃ːsn̩ ɛɐ̯ˈœfnət./", alternatives: ["Ich glaube, dass Deutsch viele Karrierechancen bietet."], grammarHint: "Mệnh đề phụ với 'dass' luôn đẩy động từ chia ('eröffnet') xuống cuối câu." },
    ],
  },
  {
    id: "tr-de-work",
    languageCode: "de",
    levelTag: "B2",
    category: "Công sở · Làm việc từ xa",
    title: "Xu hướng làm việc tại nhà tại châu Âu (Homeoffice in Europa)",
    summaryVi: "Luyện dịch văn bản B2 với Einerseits..., andererseits... và bị động.",
    sentences: [
      { id: "tdw1", vi: "Một mặt làm việc tại nhà tiết kiệm thời gian đi lại, mặt khác cần kỷ luật cao.", target: "Einerseits spart Homeoffice Fahrzeit, andererseits erfordert es hohe Disziplin.", phonetic: "/ˈaɪ̯nɐzaɪ̯t͡s ʃpaːɐ̯t ˈhoʊ̯mɔfɪs ˈfaːɐ̯t͡saɪ̯t, ˈandəʁɐzaɪ̯t͡s ɛɐ̯ˈfɔʁdɐt ɛs ˈhoːə dɪst͡siˈpliːn./", alternatives: ["Einerseits spart man Zeit im Homeoffice, andererseits braucht man viel Disziplin."], grammarHint: "Cặp nối lập luận B2 cực mạnh: 'Einerseits + V + S, andererseits + V + S'." },
    ],
  },
  {
    id: "tr-de-ai",
    languageCode: "de",
    levelTag: "C1",
    category: "Công nghệ · TestDaF",
    title: "Trí tuệ nhân tạo trong giáo dục hiện đại (KI in der Bildung)",
    summaryVi: "Luyện dịch bài báo C1 chuẩn TestDaF với danh từ hóa và câu phức.",
    sentences: [
      { id: "tda1", vi: "Công nghệ kỹ thuật số hỗ trợ cá nhân hóa lộ trình học cho từng học viên.", target: "Digitale Technologien ermöglichen eine individuelle Anpassung des Lernwegs.", phonetic: "/diɡiˈtaːlə tɛçnoloˈɡiːən ɛɐ̯ˈmøːklɪçn̩ ˈaɪ̯nə ɪndividuˈɛlə ˈanpasʊŋ dɛs ˈlɛʁnveːks./", alternatives: ["Digitale Tools helfen, den Lernplan für jeden Lernenden anzupassen."], grammarHint: "Văn phong danh từ hóa C1: 'eine individuelle Anpassung + Genitiv (des Lernwegs)'." },
    ],
  },
];
