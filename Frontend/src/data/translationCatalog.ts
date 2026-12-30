import type { LanguageCode } from "@/lib/types";
import { TRANSLATION_ARTICLES_EXTRA } from "./translationExtra";

export interface TranslationSentence {
  id: string;
  vi: string;
  target: string;
  phonetic: string;
  alternatives?: string[];
  grammarHint: string;
}

export interface TranslationArticle {
  id: string;
  languageCode: LanguageCode;
  levelTag: string;
  category: string;
  title: string;
  summaryVi: string;
  sentences: TranslationSentence[];
}

const BASE_TRANSLATION_ARTICLES: TranslationArticle[] = [
  // ==================== ENGLISH ====================
  {
    id: "tr-en-morning",
    languageCode: "en",
    levelTag: "A2–B1",
    category: "Đời sống · Báo song ngữ",
    title: "Thói quen buổi sáng giúp làm việc hiệu quả hơn",
    summaryVi: "Luyện dịch bài viết ngắn về thói quen buổi sáng, thì hiện tại đơn và cấu trúc chỉ mục đích.",
    sentences: [
      {
        id: "te1",
        vi: "Một thói quen buổi sáng tốt giúp bạn bắt đầu ngày mới tràn đầy năng lượng.",
        target: "A good morning routine helps you start the day full of energy.",
        phonetic: "/ə ɡʊd ˈmɔːrnɪŋ ruːˈtiːn helps juː stɑːrt ðə deɪ fʊl əv ˈenərdʒi./",
        alternatives: [
          "A good morning habit helps you begin a new day with full energy.",
          "A healthy morning routine helps you start your day full of energy.",
        ],
        grammarHint: "Cấu trúc 'help + O + V-nguyên thể' (helps you start). Chủ ngữ số ít 'A good morning routine' → chia 'helps'.",
      },
      {
        id: "te2",
        vi: "Thay vì kiểm tra điện thoại ngay lập tức, bạn nên uống một cốc nước ấm.",
        target: "Instead of checking your phone immediately, you should drink a glass of warm water.",
        phonetic: "/ɪnˈsted əv ˈtʃekɪŋ jɔːr foʊn ɪˈmiːdiətli, juː ʃʊd drɪŋk ə ɡlæs əv wɔːrm ˈwɔːtər./",
        alternatives: [
          "Instead of checking the phone right away, you should drink a cup of warm water.",
        ],
        grammarHint: "Sau giới từ 'Instead of' phải dùng V-ing ('checking'), không dùng 'to check'.",
      },
      {
        id: "te3",
        vi: "Dành mười lăm phút đọc sách hoặc đi bộ giúp đầu óc minh mẫn hơn.",
        target: "Spending fifteen minutes reading or walking makes your mind clearer.",
        phonetic: "/ˈspendɪŋ ˌfɪfˈtiːn ˈmɪnɪts ˈriːdɪŋ ɔːr ˈwɔːkɪŋ meɪks jɔːr maɪnd ˈklɪərər./",
        alternatives: [
          "Spending 15 minutes reading books or walking helps your mind become clearer.",
        ],
        grammarHint: "Cấu trúc 'spend + thời gian + V-ing' (spending 15 minutes reading).",
      },
      {
        id: "te4",
        vi: "Những thay đổi nhỏ mỗi ngày sẽ tạo ra kết quả lớn về lâu dài.",
        target: "Small daily changes will create big results in the long run.",
        phonetic: "/smɔːl ˈdeɪli ˈtʃeɪndʒɪz wɪl kriˈeɪt bɪɡ rɪˈzʌlts ɪn ðə lɒŋ rʌn./",
        alternatives: [
          "Small changes every day will produce great results in the long term.",
        ],
        grammarHint: "Cụm từ tự nhiên ghi điểm IELTS: 'in the long run' / 'in the long term' (về lâu dài).",
      },
    ],
  },
  {
    id: "tr-en-tech",
    languageCode: "en",
    levelTag: "B2–IELTS",
    category: "Công nghệ · Học thuật",
    title: "Trí tuệ nhân tạo đang thay đổi cách chúng ta học ngoại ngữ",
    summaryVi: "Luyện dịch bài báo công nghệ theo văn phong IELTS Writing / Báo chí quốc tế.",
    sentences: [
      {
        id: "tet1",
        vi: "Trí tuệ nhân tạo đang làm thay đổi nhanh chóng cách con người học ngoại ngữ.",
        target: "Artificial intelligence is rapidly transforming the way people learn foreign languages.",
        phonetic: "/ˌɑːrtɪˈfɪʃl ɪnˈtelɪdʒəns ɪz ˈræpɪdli trænsˈfɔːrmɪŋ ðə weɪ ˈpiːpl lɜːrn ˈfɒrən ˈlæŋɡwɪdʒɪz./",
        alternatives: [
          "AI is quickly changing how people study foreign languages.",
        ],
        grammarHint: "Thì hiện tại tiếp diễn 'is rapidly transforming' nhấn mạnh xu hướng đang diễn ra mạnh mẽ.",
      },
      {
        id: "tet2",
        vi: "Người học ngày nay có thể luyện phát âm và hội thoại bất cứ lúc nào.",
        target: "Learners today can practice pronunciation and conversation at any time.",
        phonetic: "/ˈlɜːrnərz təˈdeɪ kæn ˈpræktɪs prəˌnʌnsiˈeɪʃn ænd ˌkɒnvərˈseɪʃn æt ˈeni taɪm./",
        alternatives: [
          "Today's learners can practice speaking and pronunciation anytime.",
        ],
        grammarHint: "Động từ khuyết thiếu 'can' đi với V-nguyên thể ('practice').",
      },
      {
        id: "tet3",
        vi: "Tuy nhiên, sự kiên trì hằng ngày vẫn là chìa khóa quan trọng nhất để thành thạo.",
        target: "However, daily consistency remains the most important key to fluency.",
        phonetic: "/haʊˈevər, ˈdeɪli kənˈsɪstənsi rɪˈmeɪnz ðə moʊst ɪmˈpɔːrtnt kiː tuː ˈfluːənsi./",
        alternatives: [
          "However, practicing consistently every day is still the most important key to mastery.",
        ],
        grammarHint: "Từ 'remains' nâng văn phong trang trọng hơn nhiều so với 'is still'.",
      },
    ],
  },

  // ==================== CHINESE ====================
  {
    id: "tr-zh-daily",
    languageCode: "zh",
    levelTag: "HSK 2–3",
    category: "Đời sống · Học tập",
    title: "Bí quyết ghi nhớ chữ Hán hiệu quả (高效记汉字)",
    summaryVi: "Luyện dịch Việt ↔ Trung chủ đề học tập, lượng từ và cấu trúc 只要…就…",
    sentences: [
      {
        id: "tz1",
        vi: "Nhiều bạn cảm thấy viết chữ Hán rất khó lúc mới bắt đầu.",
        target: "很多朋友刚开始觉得写汉字很难。",
        phonetic: "Hěn duō péngyou gāng kāishǐ juéde xiě Hànzì hěn nán.",
        alternatives: ["很多人一开始觉得写汉字很难。"],
        grammarHint: "'刚开始' / '一开始' (lúc mới bắt đầu) đứng trước động từ cảm nghĩ '觉得'.",
      },
      {
        id: "tz2",
        vi: "Nhưng nếu mỗi ngày bạn dành hai mươi phút ôn tập, bạn sẽ tiến bộ rất nhanh.",
        target: "但是只要每天复习二十分钟，你就会进步很快。",
        phonetic: "Dànshì zhǐyào měitiān fùxí èrshí fēnzhōng, nǐ jiù huì jìnbù hěn kuài.",
        alternatives: ["不过如果你每天花二十分钟复习，就会进步得很快。"],
        grammarHint: "Cấu trúc '只要…就…' (Chỉ cần … thì sẽ …) rất hay gặp trong HSK 3–4.",
      },
      {
        id: "tz3",
        vi: "Đọc thành tiếng câu ví dụ giúp chúng ta nhớ từ vựng lâu hơn.",
        target: "大声朗读例句能帮助我们更久地记住生词。",
        phonetic: "Dàshēng lǎngdú lìjù néng bāngzhù wǒmen gèng jiǔ de jìzhù shēngcí.",
        alternatives: ["大声读例句可以帮助我们记住更多单词。"],
        grammarHint: "'大声朗读' (đọc to thành tiếng) + '例句' (câu ví dụ) + '记住' (ghi nhớ chắc).",
      },
    ],
  },

  // ==================== KOREAN ====================
  {
    id: "tr-ko-travel",
    languageCode: "ko",
    levelTag: "TOPIK 2–3",
    category: "Du lịch · Văn hóa",
    title: "Chuyến du lịch mùa thu tuyệt đẹp ở Seoul (서울의 가을 여행)",
    summaryVi: "Luyện dịch Việt ↔ Hàn với thì quá khứ -았/었어요 và cấu trúc nguyên nhân -아서/어서.",
    sentences: [
      {
        id: "tk1",
        vi: "Mùa thu ở Hàn Quốc thời tiết rất mát mẻ và bầu trời trong xanh.",
        target: "한국의 가을은 날씨가 아주 시원하고 하늘이 맑아요.",
        phonetic: "Hangugui gaeureun nalssiga aju siwonhago haneuri malgayo.",
        alternatives: ["한국 가을은 날씨가 시원하고 하늘이 파래요."],
        grammarHint: "Nối hai vế tính từ song song bằng đuôi liên kết '-고' (시원하고 = mát mẻ và...).",
      },
      {
        id: "tk2",
        vi: "Cuối tuần trước tôi đã đi dạo ở công viên Namsan cùng bạn bè.",
        target: "지난 주말에 친구들과 남산공원에서 산책했어요.",
        phonetic: "Jinan jumare chingudeulgwa Namsangongwoneseo sanchaekhaesseoyo.",
        alternatives: ["지난 주말에 친구들이랑 남산공원에서 산책했어요."],
        grammarHint: "Thì quá khứ của 산책하다 là 산책했어요. Địa điểm diễn ra hành động gắn '-에서'.",
      },
      {
        id: "tk3",
        vi: "Vì cảnh đẹp quá nên chúng tôi đã chụp rất nhiều ảnh kỷ niệm.",
        target: "경치가 너무 예뻐서 기념사진을 많이 찍었어요.",
        phonetic: "Gyeongchiga neomu yeppeoseo ginyeomsajineul mani jjigeosseoyo.",
        alternatives: ["풍경이 너무 아름다워서 사진을 많이 찍었어요."],
        grammarHint: "Cấu trúc nguyên nhân '-아/어서' (예쁘다 → 예뻐서 = vì đẹp nên...).",
      },
    ],
  },

  // ==================== GERMAN ====================
  {
    id: "tr-de-green",
    languageCode: "de",
    levelTag: "A2–B1",
    category: "Đời sống · Xanh",
    title: "Đi xe đạp đi làm tại các thành phố Đức (Mit dem Fahrrad zur Arbeit)",
    summaryVi: "Luyện dịch Việt ↔ Đức với động từ khuyết thiếu, cách Dativ (mit dem Fahrrad) và mệnh đề weil.",
    sentences: [
      {
        id: "td1",
        vi: "Ở Đức, rất nhiều người đi làm bằng xe đạp mỗi ngày.",
        target: "In Deutschland fahren viele Menschen jeden Tag mit dem Fahrrad zur Arbeit.",
        phonetic: "/ɪn ˈdɔɪ̯t͡ʃlant ˈfaːʁən ˈfiːlə ˈmɛnʃn̩ ˈjeːdn̩ taːk mɪt deːm ˈfaːɐ̯ʁaːt t͡suːɐ̯ ˈaʁbaɪ̯t./",
        alternatives: ["Viele Leute in Deutschland fahren täglich mit dem Fahrrad zur Arbeit."],
        grammarHint: "Đảo trạng ngữ 'In Deutschland' lên đầu câu → động từ 'fahren' vẫn phải giữ nguyên ở vị trí số 2!",
      },
      {
        id: "td2",
        vi: "Đi xe đạp vừa tiết kiệm tiền vừa tốt cho sức khỏe.",
        target: "Radfahren spart nicht nur Geld, sondern ist auch gut für die Gesundheit.",
        phonetic: "/ˈʁaːtfaːʁən ʃpaːɐ̯t nɪçt nuːɐ̯ ɡɛlt, ˈzɔndɐn ɪst aʊ̯x ɡuːt fyːɐ̯ diː ɡəˈzʊnthaɪ̯t./",
        alternatives: ["Fahrradfahren spart Geld und ist gesund."],
        grammarHint: "Cặp liên từ cực hay cho Goethe B1: 'nicht nur..., sondern auch...' (không chỉ... mà còn...).",
      },
      {
        id: "td3",
        vi: "Tôi thích đi xe đạp vì nó thân thiện với môi trường.",
        target: "Ich fahre gern Fahrrad, weil es umweltfreundlich ist.",
        phonetic: "/ɪç ˈfaːʁə ɡɛʁn ˈfaːɐ̯ʁaːt, vaɪ̯l ɛs ˈʊmvɛltˌfʁɔɪ̯ntlɪç ɪst./",
        alternatives: ["Ich fahre gerne mit dem Fahrrad, weil es gut für die Umwelt ist."],
        grammarHint: "Trong mệnh đề phụ bắt đầu bằng 'weil', động từ chia ('ist') BẮT BUỘC đẩy xuống cuối câu!",
      },
    ],
  },
];

export const TRANSLATION_ARTICLES: TranslationArticle[] = [
  ...BASE_TRANSLATION_ARTICLES.filter((a) => a.languageCode === "en"),
  ...TRANSLATION_ARTICLES_EXTRA.filter((a) => a.languageCode === "en"),
  ...BASE_TRANSLATION_ARTICLES.filter((a) => a.languageCode === "zh"),
  ...TRANSLATION_ARTICLES_EXTRA.filter((a) => a.languageCode === "zh"),
  ...BASE_TRANSLATION_ARTICLES.filter((a) => a.languageCode === "ko"),
  ...TRANSLATION_ARTICLES_EXTRA.filter((a) => a.languageCode === "ko"),
  ...BASE_TRANSLATION_ARTICLES.filter((a) => a.languageCode === "de"),
  ...TRANSLATION_ARTICLES_EXTRA.filter((a) => a.languageCode === "de"),
];
