import type { LanguageCode } from "@/lib/types";
import { VIDEO_LESSONS_EXTRA } from "./videoLessonsExtra";

export interface VideoTranscriptLine {
  id: string;
  timeLabel: string;
  speaker: string;
  text: string;
  phonetic: string;
  translationVi: string;
  keyWord: string;
}

export interface VideoQuizQuestion {
  id: string;
  questionVi: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface VideoLesson {
  id: string;
  languageCode: LanguageCode;
  levelTag: string;
  category: string;
  title: string;
  durationLabel: string;
  accentColor: string;
  summaryVi: string;
  lines: VideoTranscriptLine[];
  quiz: VideoQuizQuestion[];
}

const BASE_VIDEO_LESSONS: VideoLesson[] = [
  // ==================== ENGLISH ====================
  {
    id: "vid-en-coffee",
    languageCode: "en",
    levelTag: "A2",
    category: "Đời sống · Giao tiếp",
    title: "Ordering Specialty Coffee in London",
    durationLabel: "01:45",
    accentColor: "#3b66f5",
    summaryVi: "Hội thoại thực tế tại quán cà phê: gọi đồ uống, chọn sữa hạt, hỏi Wi-Fi và thanh toán thẻ.",
    lines: [
      {
        id: "l1",
        timeLabel: "0:00",
        speaker: "Barista",
        text: "Good morning! What can I get started for you today?",
        phonetic: "/ɡʊd ˈmɔːrnɪŋ! wɒt kæn aɪ ɡet ˈstɑːrtɪd fɔːr juː təˈdeɪ?/",
        translationVi: "Chào buổi sáng! Hôm nay mình có thể làm món gì cho bạn?",
        keyWord: "get started",
      },
      {
        id: "l2",
        timeLabel: "0:08",
        speaker: "Linh",
        text: "Hi! Could I have a medium iced latte with oat milk, please?",
        phonetic: "/haɪ! kʊd aɪ hæv ə ˈmiːdiəm aɪst ˈlɑːteɪ wɪð oʊt mɪlk, pliːz?/",
        translationVi: "Chào bạn! Cho mình một ly latte đá cỡ vừa với sữa yến mạch nhé?",
        keyWord: "oat milk",
      },
      {
        id: "l3",
        timeLabel: "0:17",
        speaker: "Barista",
        text: "Sure thing. Would you like any syrup or less ice in that?",
        phonetic: "/ʃʊər θɪŋ. wʊd juː laɪk ˈeni ˈsɪrəp ɔːr les aɪs ɪn ðæt?/",
        translationVi: "Được ngay. Bạn có muốn thêm si-rô hay ít đá không?",
        keyWord: "less ice",
      },
      {
        id: "l4",
        timeLabel: "0:26",
        speaker: "Linh",
        text: "Less ice would be great, and no sugar, thanks.",
        phonetic: "/les aɪs wʊd biː ɡreɪt, ænd noʊ ˈʃʊɡər, θæŋks./",
        translationVi: "Ít đá thì tuyệt quá, và không đường nhé, cảm ơn bạn.",
        keyWord: "would be great",
      },
      {
        id: "l5",
        timeLabel: "0:35",
        speaker: "Barista",
        text: "No problem. That comes to four pounds fifty. Card or contactless?",
        phonetic: "/noʊ ˈprɒbləm. ðæt kʌmz tuː fɔːr paʊndz ˈfɪfti. kɑːrd ɔːr ˈkɒntæktləs?/",
        translationVi: "Không vấn đề gì. Tổng cộng hết 4 bảng 50 xu. Bạn quẹt thẻ hay chạm không tiếp xúc?",
        keyWord: "contactless",
      },
      {
        id: "l6",
        timeLabel: "0:45",
        speaker: "Linh",
        text: "Contactless, please. By the way, is there Wi-Fi upstairs?",
        phonetic: "/ˈkɒntæktləs, pliːz. baɪ ðə weɪ, ɪz ðeər ˈwaɪfaɪ ˌʌpˈsteərz?/",
        translationVi: "Chạm thẻ nhé. Nhân tiện, trên lầu có Wi-Fi không ạ?",
        keyWord: "By the way",
      },
    ],
    quiz: [
      {
        id: "q1",
        questionVi: "Linh đã gọi loại sữa nào cho ly latte đá?",
        options: ["Sữa tươi nguyên kem", "Sữa yến mạch (oat milk)", "Sữa hạnh nhân", "Không dùng sữa"],
        correctIndex: 1,
        explanationVi: "Linh nói: 'a medium iced latte with oat milk, please'.",
      },
      {
        id: "q2",
        questionVi: "Linh yêu cầu lượng đá và đường như thế nào?",
        options: ["Nhiều đá, nhiều đường", "Ít đá, không đường", "Không đá, ít đường", "Bình thường"],
        correctIndex: 1,
        explanationVi: "Linh trả lời: 'Less ice would be great, and no sugar, thanks.'",
      },
      {
        id: "q3",
        questionVi: "Tổng số tiền ly cà phê là bao nhiêu?",
        options: ["£3.50", "£4.00", "£4.50", "£5.50"],
        correctIndex: 2,
        explanationVi: "Barista nói: 'That comes to four pounds fifty.'",
      },
    ],
  },
  {
    id: "vid-en-interview",
    languageCode: "en",
    levelTag: "B2",
    category: "Công sở · Phỏng vấn",
    title: "Acing a Tech Product Manager Interview",
    durationLabel: "02:10",
    accentColor: "#6366f1",
    summaryVi: "Đoạn phỏng vấn thực chiến B2–IELTS về điểm mạnh, xử lý deadline gấp và làm việc nhóm.",
    lines: [
      {
        id: "i1",
        timeLabel: "0:00",
        speaker: "Interviewer",
        text: "Thanks for joining us today. Could you briefly walk me through your background?",
        phonetic: "/θæŋks fɔːr ˈdʒɔɪnɪŋ ʌs təˈdeɪ. kʊd juː ˈbriːfli wɔːk miː θruː jɔːr ˈbækɡraʊnd?/",
        translationVi: "Cảm ơn bạn đã tham gia hôm nay. Bạn có thể điểm qua ngắn gọn kinh nghiệm của mình không?",
        keyWord: "walk me through",
      },
      {
        id: "i2",
        timeLabel: "0:12",
        speaker: "Minh",
        text: "Certainly. Over the past three years, I have led cross-functional teams to launch mobile apps.",
        phonetic: "/ˈsɜːrtnli. ˈoʊvər ðə pæst θriː jɪərz, aɪ hæv led ˌkrɒsˈfʌŋkʃənl tiːmz tuː lɔːntʃ ˈmoʊbaɪl æps./",
        translationVi: "Chắc chắn rồi. Trong ba năm qua, tôi đã dẫn dắt các nhóm liên phòng ban ra mắt ứng dụng di động.",
        keyWord: "cross-functional",
      },
      {
        id: "i3",
        timeLabel: "0:25",
        speaker: "Interviewer",
        text: "How do you prioritize tasks when multiple urgent deadlines collide?",
        phonetic: "/haʊ duː juː praɪˈɒrətaɪz tæsks wen ˈmʌltɪpl ˈɜːrdʒənt ˈdedlaɪnz kəˈlaɪd?/",
        translationVi: "Bạn ưu tiên công việc thế nào khi nhiều hạn chót khẩn cấp trùng nhau?",
        keyWord: "prioritize",
      },
      {
        id: "i4",
        timeLabel: "0:38",
        speaker: "Minh",
        text: "I focus on customer impact first, communicate trade-offs early, and keep stakeholders aligned.",
        phonetic: "/aɪ ˈfoʊkəs ɒn ˈkʌstəmər ˈɪmpækt fɜːrst, kəˈmjuːnɪkeɪt ˈtreɪdɒfs ˈɜːrli, ænd kiːp ˈsteɪkhoʊldərz əˈlaɪnd./",
        translationVi: "Tôi ưu tiên tác động đến khách hàng trước, trao đổi sớm về sự đánh đổi và giữ các bên liên quan đồng bộ.",
        keyWord: "stakeholders",
      },
    ],
    quiz: [
      {
        id: "q1",
        questionVi: "Minh có bao nhiêu năm kinh nghiệm dẫn dắt nhóm ra mắt ứng dụng di động?",
        options: ["1 năm", "2 năm", "3 năm", "5 năm"],
        correctIndex: 2,
        explanationVi: "Minh nói: 'Over the past three years, I have led cross-functional teams...'",
      },
      {
        id: "q2",
        questionVi: "Khi nhiều deadline trùng nhau, yếu tố đầu tiên Minh ưu tiên là gì?",
        options: ["Làm việc dễ nhất", "Tác động đến khách hàng (customer impact)", "Làm theo cảm tính", "Xin hoãn mọi việc"],
        correctIndex: 1,
        explanationVi: "Minh nhấn mạnh: 'I focus on customer impact first...'",
      },
    ],
  },

  // ==================== CHINESE ====================
  {
    id: "vid-zh-beijing",
    languageCode: "zh",
    levelTag: "HSK 2",
    category: "Du lịch · Hỏi đường",
    title: "Hỏi đường đi tàu điện ngầm tại Bắc Kinh (北京地铁)",
    durationLabel: "01:30",
    accentColor: "#ef4444",
    summaryVi: "Luyện nghe nói tự nhiên khi hỏi đường, chuyển tuyến tàu điện ngầm và mua thẻ giao thông.",
    lines: [
      {
        id: "z1",
        timeLabel: "0:00",
        speaker: "Du khách",
        text: "请问，去天安门坐几号线地铁？",
        phonetic: "Qǐngwèn, qù Tiān'ānmén zuò jǐ hào xiàn dìtiě?",
        translationVi: "Xin hỏi, đi Thiên An Môn thì đi tàu điện ngầm tuyến số mấy ạ?",
        keyWord: "几号线",
      },
      {
        id: "z2",
        timeLabel: "0:10",
        speaker: "Người dân",
        text: "坐一号线就可以，直接到天安门东站下车。",
        phonetic: "Zuò yī hào xiàn jiù kěyǐ, zhíjiē dào Tiān'ānmén Dōng zhàn xiàchē.",
        translationVi: "Đi tuyến số 1 là được, xuống thẳng ở ga Thiên An Môn Đông.",
        keyWord: "下车",
      },
      {
        id: "z3",
        timeLabel: "0:22",
        speaker: "Du khách",
        text: "从这里过去大概要多长时间？",
        phonetic: "Cóng zhèlǐ guòqù dàgài yào duō cháng shíjiān?",
        translationVi: "Từ đây đi sang đó mất khoảng bao lâu ạ?",
        keyWord: "多长时间",
      },
      {
        id: "z4",
        timeLabel: "0:32",
        speaker: "Người dân",
        text: "不远，坐四站，大概十五分钟就到了。",
        phonetic: "Bù yuǎn, zuò sì zhàn, dàgài shíwǔ fēnzhōng jiù dào le.",
        translationVi: "Không xa đâu, đi bốn trạm, khoảng 15 phút là tới rồi.",
        keyWord: "大概",
      },
    ],
    quiz: [
      {
        id: "zq1",
        questionVi: "Để đến Thiên An Môn cần đi tuyến tàu điện ngầm số mấy?",
        options: ["Tuyến số 1", "Tuyến số 2", "Tuyến số 4", "Tuyến số 10"],
        correctIndex: 0,
        explanationVi: "Người dân trả lời: '坐一号线就可以' (Đi tuyến số 1 là được).",
      },
      {
        id: "zq2",
        questionVi: "Đi từ đó tới ga Thiên An Môn Đông mất bao lâu?",
        options: ["5 phút", "15 phút", "30 phút", "45 phút"],
        correctIndex: 1,
        explanationVi: "Câu trả lời là: '坐四站，大概十五分钟就到了' (4 trạm, khoảng 15 phút).",
      },
    ],
  },

  // ==================== KOREAN ====================
  {
    id: "vid-ko-seoul",
    languageCode: "ko",
    levelTag: "TOPIK 2",
    category: "Đời sống · Ẩm thực Seoul",
    title: "Gọi đồ ăn tại nhà hàng truyền thống Seoul (한국 식당)",
    durationLabel: "01:40",
    accentColor: "#ec4899",
    summaryVi: "Hội thoại nhà hàng chuẩn Hàn Quốc: chọn món nổi tiếng, hỏi độ cay và thanh toán.",
    lines: [
      {
        id: "k1",
        timeLabel: "0:00",
        speaker: "Nhân viên",
        text: "어서 오세요! 몇 분이세요?",
        phonetic: "Eoseo oseyo! Myeot buniseyo?",
        translationVi: "Xin chào quý khách! Quý khách đi mấy người ạ?",
        keyWord: "몇 분",
      },
      {
        id: "k2",
        timeLabel: "0:09",
        speaker: "Khách",
        text: "두 명이에요. 창가 자리로 주세요.",
        phonetic: "Du myeongieyo. Changga jariro juseyo.",
        translationVi: "Chúng tôi đi hai người. Cho chúng tôi bàn cạnh cửa sổ nhé.",
        keyWord: "창가 자리",
      },
      {
        id: "k3",
        timeLabel: "0:19",
        speaker: "Khách",
        text: "여기에서 제일 맛있는 메뉴가 뭐예요?",
        phonetic: "Yeogieseo jeil masinneun menyuga mwoyeyo?",
        translationVi: "Ở đây món ngon nhất là món nào vậy ạ?",
        keyWord: "제일 맛있는",
      },
      {
        id: "k4",
        timeLabel: "0:29",
        speaker: "Nhân viên",
        text: "비빔밥하고 불고기가 인기가 많아요. 맵지 않아요.",
        phonetic: "Bibimbaphago bulgogiga ingiga manayo. Maepji anayo.",
        translationVi: "Cơm trộn Bibimbap và thịt bò nướng Bulgogi rất được yêu thích. Không cay đâu ạ.",
        keyWord: "인기가 많아요",
      },
    ],
    quiz: [
      {
        id: "kq1",
        questionVi: "Khách muốn ngồi ở vị trí nào trong nhà hàng?",
        options: ["Bàn gần cửa ra vào", "Bàn cạnh cửa sổ (창가 자리)", "Phòng riêng", "Quầy bar"],
        correctIndex: 1,
        explanationVi: "Khách nói: '창가 자리로 주세요' (Cho bàn cạnh cửa sổ).",
      },
      {
        id: "kq2",
        questionVi: "Nhân viên gợi ý hai món nổi tiếng nào?",
        options: ["Kimchi & Mì lạnh", "Bibimbap & Bulgogi", "Tteokbokki & Gà rán", "Canh rong biển & Cơm cuộn"],
        correctIndex: 1,
        explanationVi: "Nhân viên nói: '비빔밥하고 불고기가 인기가 많아요.'",
      },
    ],
  },

  // ==================== GERMAN ====================
  {
    id: "vid-de-berlin",
    languageCode: "de",
    levelTag: "A2",
    category: "Du lịch · Ga tàu Berlin",
    title: "Mua vé tàu ICE đi Munich tại Berlin Hauptbahnhof",
    durationLabel: "01:50",
    accentColor: "#f59e0b",
    summaryVi: "Hội thoại thực tế tại nhà ga trung tâm Berlin: hỏi giờ tàu chạy, đặt chỗ ngồi và kiểm tra sân ga.",
    lines: [
      {
        id: "d1",
        timeLabel: "0:00",
        speaker: "Hành khách",
        text: "Guten Tag! Wann fährt der nächste ICE nach München ab?",
        phonetic: "/ˈɡuːtn̩ taːk! van fɛːɐ̯t deːɐ̯ ˈnɛːçstə iːt͡seːˈeː naːx ˈmʏnçn̩ ap?/",
        translationVi: "Xin chào! Chuyến tàu cao tốc ICE tiếp theo đi Munich khởi hành lúc mấy giờ ạ?",
        keyWord: "fährt ... ab",
      },
      {
        id: "d2",
        timeLabel: "0:12",
        speaker: "Nhân viên DB",
        text: "Der nächste Zug fährt um vierzehn Uhr zwanzig von Gleis sieben.",
        phonetic: "/deːɐ̯ ˈnɛːçstə t͡suːk fɛːɐ̯t ʊm ˈfɪʁt͡seːn uːɐ̯ ˈt͡svant͡sɪç fɔn ɡlaɪ̯s ˈziːbn̩./",
        translationVi: "Chuyến tàu tiếp theo khởi hành lúc 14 giờ 20 từ sân ga số 7.",
        keyWord: "Gleis sieben",
      },
      {
        id: "d3",
        timeLabel: "0:24",
        speaker: "Hành khách",
        text: "Ich hätte gern eine Fahrkarte hin und zurück, zweite Klasse.",
        phonetic: "/ɪç ˈhɛtə ɡɛʁn ˈaɪ̯nə ˈfaːɐ̯kaʁtə hɪn ʊnt t͡suˈʁʏk, ˈt͡svaɪ̯tə ˈklasə./",
        translationVi: "Cho tôi một vé khứ hồi, hạng hai nhé.",
        keyWord: "hin und zurück",
      },
      {
        id: "d4",
        timeLabel: "0:36",
        speaker: "Nhân viên DB",
        text: "Gerne! Möchten Sie auch einen Sitzplatz am Fenster reservieren?",
        phonetic: "/ˈɡɛʁnə! ˈmœçtn̩ ziː aʊ̯x ˈaɪ̯nən ˈzɪt͡splat͡s am ˈfɛnstɐ ʁezɛʁˈviːʁən?/",
        translationVi: "Rất sẵn lòng! Ngài có muốn đặt thêm một chỗ ngồi cạnh cửa sổ không?",
        keyWord: "reservieren",
      },
    ],
    quiz: [
      {
        id: "dq1",
        questionVi: "Chuyến tàu ICE đi Munich khởi hành từ sân ga (Gleis) số mấy?",
        options: ["Sân ga 3", "Sân ga 5", "Sân ga 7", "Sân ga 12"],
        correctIndex: 2,
        explanationVi: "Nhân viên nói: '...um vierzehn Uhr zwanzig von Gleis sieben.'",
      },
      {
        id: "dq2",
        questionVi: "Hành khách mua loại vé nào?",
        options: ["Vé một chiều hạng nhất", "Vé khứ hồi hạng hai", "Vé tháng toàn quốc", "Vé sinh viên"],
        correctIndex: 1,
        explanationVi: "'eine Fahrkarte hin und zurück, zweite Klasse' = vé khứ hồi, hạng hai.",
      },
    ],
  },
];

export const VIDEO_LESSONS: VideoLesson[] = [
  ...BASE_VIDEO_LESSONS.filter((v) => v.languageCode === "en"),
  ...VIDEO_LESSONS_EXTRA.filter((v) => v.languageCode === "en"),
  ...BASE_VIDEO_LESSONS.filter((v) => v.languageCode === "zh"),
  ...VIDEO_LESSONS_EXTRA.filter((v) => v.languageCode === "zh"),
  ...BASE_VIDEO_LESSONS.filter((v) => v.languageCode === "ko"),
  ...VIDEO_LESSONS_EXTRA.filter((v) => v.languageCode === "ko"),
  ...BASE_VIDEO_LESSONS.filter((v) => v.languageCode === "de"),
  ...VIDEO_LESSONS_EXTRA.filter((v) => v.languageCode === "de"),
];
