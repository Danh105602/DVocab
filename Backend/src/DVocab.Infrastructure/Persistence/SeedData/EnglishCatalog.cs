using System.Text.Json;
using DVocab.Application.DTOs;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;

namespace DVocab.Infrastructure.Persistence.SeedData;

public static class EnglishCatalog
{
    private static readonly JsonSerializerOptions JsonOpts = new() { PropertyNamingPolicy = JsonNamingPolicy.CamelCase };
    private static string J(object o) => JsonSerializer.Serialize(o, JsonOpts);

    private record EnWord(
        string Word, string Ipa, string Pos, string MeaningVi,
        string Example, string ExampleVi,
        string[]? Collocations = null, string[]? Family = null, string[]? Synonyms = null, string? Mnemonic = null);

    public static List<VocabularyDeck> BuildDecks() => new()
    {
        BuildDeck("Tiếng Anh A1 — Giao tiếp Nền tảng", "Từ vựng sơ cấp thiết yếu hàng ngày theo chuẩn CEFR A1: chào hỏi, gia đình, thời gian và sinh hoạt.", "A1", "CEFR A1", "#3b82f6", new EnWord[]
        {
            new("morning", "/ˈmɔːr.nɪŋ/", "noun", "Buổi sáng", "I drink coffee every morning before work.", "Tôi uống cà phê mỗi buổi sáng trước khi đi làm.", new[]{"good morning", "early morning"}, new[]{"morn (n)"}, new[]{"dawn"}),
            new("family", "/ˈfæm.əl.i/", "noun", "Gia đình", "My family has dinner together on Sundays.", "Gia đình tôi ăn tối cùng nhau vào các ngày Chủ nhật.", new[]{"close family", "family member"}, new[]{"familiar (adj)"}, new[]{"household"}),
            new("friend", "/frend/", "noun", "Bạn bè", "She is my best friend from university.", "Cô ấy là bạn thân nhất của tôi từ thời đại học.", new[]{"best friend", "make friends"}, new[]{"friendly (adj)", "friendship (n)"}, new[]{"companion"}),
            new("study", "/ˈstʌd.i/", "verb / noun", "Học tập, nghiên cứu", "I study English for thirty minutes every day.", "Tôi học tiếng Anh ba mươi phút mỗi ngày.", new[]{"study hard", "study abroad"}, new[]{"student (n)", "studious (adj)"}, new[]{"learn"}),
            new("water", "/ˈwɔː.tər/", "noun", "Nước uống, nước", "Could I have a glass of cold water, please?", "Cho tôi xin một ly nước lạnh nhé?", new[]{"drinking water", "mineral water"}, new[]{"watery (adj)"}, null),
            new("happy", "/ˈhæp.i/", "adjective", "Vui vẻ, hạnh phúc", "They look very happy in their wedding photo.", "Họ trông rất hạnh phúc trong ảnh cưới.", new[]{"feel happy", "happy ending"}, new[]{"happiness (n)", "happily (adv)"}, new[]{"glad", "joyful"}),
            new("travel", "/ˈtræv.əl/", "verb / noun", "Du lịch, đi lại", "We love to travel by train across Europe.", "Chúng tôi thích đi du lịch bằng tàu hỏa khắp châu Âu.", new[]{"travel abroad", "business travel"}, new[]{"traveler (n)"}, new[]{"journey"}),
            new("important", "/ɪmˈpɔːr.tənt/", "adjective", "Quan trọng", "Sleep is very important for your memory.", "Giấc ngủ rất quan trọng cho trí nhớ của bạn.", new[]{"very important", "important decision"}, new[]{"importance (n)", "importantly (adv)"}, new[]{"essential", "key"}),
            new("question", "/ˈkwes.tʃən/", "noun / verb", "Câu hỏi, thắc mắc", "Please raise your hand if you have a question.", "Vui lòng giơ tay nếu bạn có câu hỏi.", new[]{"ask a question", "answer a question"}, new[]{"questionable (adj)"}, new[]{"inquiry"}),
            new("today", "/təˈdeɪ/", "adverb / noun", "Hôm nay", "Today is a great day to keep your streak alive.", "Hôm nay là ngày tuyệt vời để giữ chuỗi streak của bạn.", new[]{"today's news", "starting today"}, null, new[]{"nowadays"})
        }),

        BuildDeck("Tiếng Anh A2 — Đời sống & Du lịch", "Mở rộng giao tiếp tự tin trong nhà hàng, mua sắm, công việc và mô tả trải nghiệm chuẩn CEFR A2.", "A2", "CEFR A2", "#2563eb", new EnWord[]
        {
            new("schedule", "/ˈskedʒ.uːl/", "noun / verb", "Lịch trình, thời gian biểu", "My study schedule is busy on weekdays.", "Lịch học của tôi khá bận vào các ngày trong tuần.", new[]{"tight schedule", "on schedule"}, new[]{"scheduled (adj)"}, new[]{"timetable"}),
            new("experience", "/ɪkˈspɪr.i.əns/", "noun / verb", "Kinh nghiệm, trải nghiệm", "Living abroad was an unforgettable experience.", "Sống ở nước ngoài là một trải nghiệm khó quên.", new[]{"work experience", "gain experience"}, new[]{"experienced (adj)"}, new[]{"background"}),
            new("convenient", "/kənˈviː.ni.ənt/", "adjective", "Thuận tiện, tiện lợi", "The subway station is very convenient for commuters.", "Ga tàu điện ngầm rất thuận tiện cho người đi làm.", new[]{"convenient location", "convenient time"}, new[]{"convenience (n)", "conveniently (adv)"}, new[]{"handy", "practical"}),
            new("recommend", "/ˌrek.əˈmend/", "verb", "Gợi ý, giới thiệu, khuyên dùng", "Can you recommend a good local restaurant?", "Bạn có thể gợi ý một nhà hàng địa phương ngon không?", new[]{"highly recommend", "recommend a book"}, new[]{"recommendation (n)"}, new[]{"suggest", "advise"}),
            new("improve", "/ɪmˈpruːv/", "verb", "Cải thiện, nâng cao", "Daily practice will quickly improve your speaking.", "Luyện tập hằng ngày sẽ nhanh chóng cải thiện kỹ năng nói.", new[]{"improve skills", "improve quality"}, new[]{"improvement (n)"}, new[]{"enhance", "upgrade"}),
            new("prepare", "/prɪˈper/", "verb", "Chuẩn bị", "She is preparing for her job interview tomorrow.", "Cô ấy đang chuẩn bị cho buổi phỏng vấn ngày mai.", new[]{"prepare for", "well prepared"}, new[]{"preparation (n)"}, new[]{"get ready"}),
            new("decision", "/dɪˈsɪʒ.ən/", "noun", "Sự quyết định", "Learning four languages was a bold decision.", "Học bốn ngoại ngữ là một quyết định táo bạo.", new[]{"make a decision", "final decision"}, new[]{"decide (v)", "decisive (adj)"}, new[]{"choice"}),
            new("environment", "/ɪnˈvaɪ.rən.mənt/", "noun", "Môi trường", "A quiet environment helps you focus better.", "Môi trường yên tĩnh giúp bạn tập trung tốt hơn.", new[]{"learning environment", "protect the environment"}, new[]{"environmental (adj)"}, new[]{"surroundings"}),
            new("communicate", "/kəˈmjuː.nɪ.keɪt/", "verb", "Giao tiếp, truyền đạt", "They communicate clearly in both English and German.", "Họ giao tiếp rõ ràng bằng cả tiếng Anh và tiếng Đức.", new[]{"communicate effectively", "communicate with"}, new[]{"communication (n)", "communicative (adj)"}, new[]{"interact"}),
            new("celebrate", "/ˈsel.ə.breɪt/", "verb", "Ăn mừng, kỷ niệm", "Let's celebrate reaching a 30-day learning streak!", "Hãy ăn mừng cột mốc chuỗi học 30 ngày nhé!", new[]{"celebrate success", "celebrate a birthday"}, new[]{"celebration (n)"}, new[]{"commemorate"})
        }),

        BuildDeck("Tiếng Anh B1 — Trung cấp & Công sở", "Từ vựng giao tiếp độc lập trong công việc, thảo luận quan điểm và đọc báo chuẩn CEFR B1.", "B1", "CEFR B1", "#1d4ed8", new EnWord[]
        {
            new("milestone", "/ˈmaɪl.stoʊn/", "noun", "Cột mốc quan trọng", "Launching our web app is a major milestone.", "Ra mắt ứng dụng web là một cột mốc lớn.", new[]{"reach a milestone", "project milestone"}, null, new[]{"landmark", "turning point"}),
            new("negotiate", "/nəˈɡoʊ.ʃi.eɪt/", "verb", "Đàm phán, thương lượng", "They negotiated a fair salary package.", "Họ đã thương lượng một mức lương công bằng.", new[]{"negotiate a deal", "negotiate terms"}, new[]{"negotiation (n)", "negotiator (n)"}, new[]{"bargain"}),
            new("consistent", "/kənˈsɪs.tənt/", "adjective", "Kiên định, đều đặn, nhất quán", "Consistent habits beat occasional bursts of effort.", "Thói quen đều đặn luôn thắng những đợt nỗ lực nhất thời.", new[]{"consistent effort", "stay consistent"}, new[]{"consistency (n)", "consistently (adv)"}, new[]{"steady", "reliable"}),
            new("implement", "/ˈɪm.plə.ment/", "verb", "Triển khai, áp dụng thực tế", "The team implemented spaced repetition for vocabulary.", "Nhóm đã triển khai lặp ngắt quãng cho từ vựng.", new[]{"implement a plan", "implement changes"}, new[]{"implementation (n)"}, new[]{"execute", "apply"}),
            new("efficient", "/ɪˈfɪʃ.ənt/", "adjective", "Hiệu quả, tiết kiệm thời gian/công sức", "Flashcards are an efficient way to review words.", "Thẻ ghi nhớ là cách ôn từ rất hiệu quả.", new[]{"time-efficient", "highly efficient"}, new[]{"efficiency (n)", "efficiently (adv)"}, new[]{"productive", "effective"}),
            new("perspective", "/pərˈspek.tɪv/", "noun", "Góc nhìn, quan điểm", "Learning a new language gives you a fresh perspective.", "Học ngoại ngữ mới cho bạn một góc nhìn hoàn toàn mới.", new[]{"from my perspective", "broad perspective"}, null, new[]{"viewpoint", "outlook"}),
            new("overcome", "/ˌoʊ.vərˈkʌm/", "verb", "Vượt qua (khó khăn, nỗi sợ)", "She overcame her fear of speaking in public.", "Cô ấy đã vượt qua nỗi sợ nói trước đám đông.", new[]{"overcome challenges", "overcome fear"}, null, new[]{"conquer", "surmount"}),
            new("prioritize", "/praɪˈɔːr.ə.taɪz/", "verb", "Ưu tiên hàng đầu", "You should prioritize high-frequency words first.", "Bạn nên ưu tiên học các từ tần suất cao trước.", new[]{"prioritize tasks", "top priority"}, new[]{"priority (n)"}, new[]{"rank first"}),
            new("collaborate", "/kəˈlæb.ə.reɪt/", "verb", "Cộng tác, phối hợp nhóm", "Learners collaborate in study groups to stay motivated.", "Người học cộng tác trong nhóm để giữ động lực.", new[]{"collaborate closely", "collaborate on"}, new[]{"collaboration (n)", "collaborative (adj)"}, new[]{"cooperate"}),
            new("feedback", "/ˈfiːd.bæk/", "noun", "Phản hồi, nhận xét góp ý", "Instant pronunciation feedback accelerates fluency.", "Phản hồi phát âm tức thì giúp tăng tốc độ lưu loát.", new[]{"constructive feedback", "give feedback"}, null, new[]{"response", "critique"})
        }),

        BuildDeck("Tiếng Anh B2 — Trung Cao cấp & IELTS 6.5–7.5", "Từ vựng học thuật, tranh luận chuyên sâu và viết luận IELTS chuẩn CEFR B2.", "B2", "CEFR B2", "#4f46e5", new EnWord[]
        {
            new("catalyst", "/ˈkæt.əl.ɪst/", "noun", "Chất xúc tác, nhân tố thúc đẩy thay đổi", "AI tutoring acts as a catalyst for faster learning.", "Gia sư AI đóng vai trò chất xúc tác cho việc học nhanh hơn.", new[]{"catalyst for change", "act as a catalyst"}, new[]{"catalyze (v)", "catalytic (adj)"}, new[]{"spark", "stimulus"}),
            new("streamline", "/ˈstriːm.laɪn/", "verb", "Tinh giản, tối ưu hóa quy trình", "Automation helped streamline the onboarding process.", "Tự động hóa giúp tinh giản quy trình hội nhập.", new[]{"streamline operations", "streamline workflow"}, new[]{"streamlined (adj)"}, new[]{"simplify", "optimize"}),
            new("comprehensive", "/ˌkɒm.prɪˈhen.sɪv/", "adjective", "Toàn diện, đầy đủ chi tiết", "DVocab offers a comprehensive guide to four languages.", "DVocab cung cấp lộ trình toàn diện cho bốn ngôn ngữ.", new[]{"comprehensive guide", "comprehensive review"}, new[]{"comprehension (n)", "comprehend (v)"}, new[]{"thorough", "complete"}),
            new("sustainable", "/səˈsteɪ.nə.bəl/", "adjective", "Bền vững, duy trì được lâu dài", "Fifteen minutes a day is a sustainable study routine.", "Mười lăm phút mỗi ngày là lịch học bền vững lâu dài.", new[]{"sustainable growth", "sustainable habit"}, new[]{"sustainability (n)", "sustain (v)"}, new[]{"viable", "lasting"}),
            new("innovative", "/ˈɪn.ə.veɪ.tɪv/", "adjective", "Đổi mới, sáng tạo đột phá", "They built an innovative speech assessment platform.", "Họ xây dựng một nền tảng chấm phát âm sáng tạo.", new[]{"innovative solution", "innovative approach"}, new[]{"innovation (n)", "innovate (v)"}, new[]{"creative", "pioneering"}),
            new("ambiguous", "/æmˈbɪɡ.ju.əs/", "adjective", "Mơ hồ, đa nghĩa, chưa rõ ràng", "Avoid ambiguous phrasing in technical documents.", "Tránh diễn đạt mơ hồ trong tài liệu kỹ thuật.", new[]{"ambiguous statement", "remain ambiguous"}, new[]{"ambiguity (n)"}, new[]{"vague", "unclear"}),
            new("proficiency", "/prəˈfɪʃ.ən.si/", "noun", "Sự thông thạo, trình độ thành thạo", "She achieved C1 proficiency in both English and German.", "Cô ấy đạt trình độ thông thạo C1 cả tiếng Anh và Đức.", new[]{"language proficiency", "high proficiency"}, new[]{"proficient (adj)"}, new[]{"mastery", "competence"}),
            new("retain", "/rɪˈteɪn/", "verb", "Lưu giữ, ghi nhớ lâu dài", "Spaced repetition helps you retain 90% of new words.", "Lặp ngắt quãng giúp bạn ghi nhớ 90% từ mới.", new[]{"retain information", "retain memory"}, new[]{"retention (n)"}, new[]{"preserve", "keep"}),
            new("fluctuate", "/ˈflʌk.tʃu.eɪt/", "verb", "Dao động, lên xuống thất thường", "Motivation may fluctuate, so rely on daily habits.", "Động lực có thể lên xuống, nên hãy dựa vào thói quen hằng ngày.", new[]{"fluctuate wildly", "price fluctuations"}, new[]{"fluctuation (n)"}, new[]{"vary", "oscillate"}),
            new("accountability", "/əˌkaʊn.təˈbɪl.ə.ti/", "noun", "Tinh thần trách nhiệm giải trình", "Study groups create accountability that protects your streak.", "Nhóm học tạo tinh thần trách nhiệm giúp bảo vệ chuỗi streak.", new[]{"mutual accountability", "take accountability"}, new[]{"accountable (adj)"}, new[]{"responsibility"})
        }),

        BuildDeck("Tiếng Anh C1 — Cao cấp & Học thuật IELTS 8.0+", "Từ vựng sắc bén, giàu sắc thái dùng trong thuyết trình, nghiên cứu và IELTS C1.", "C1", "CEFR C1", "#6d28d9", new EnWord[]
        {
            new("resilient", "/rɪˈzɪl.jənt/", "adjective", "Kiên cường, phục hồi nhanh sau khó khăn", "Small businesses proved remarkably resilient during the crisis.", "Các doanh nghiệp nhỏ chứng tỏ sự kiên cường đáng kinh ngạc trong khủng hoảng.", new[]{"resilient economy", "emotionally resilient"}, new[]{"resilience (n)", "resiliently (adv)"}, new[]{"adaptable", "tough"}, "Re (lại) + silire (bật nhảy) → Bị ép xuống vẫn bật lên được."),
            new("articulate", "/ɑːrˈtɪk.jə.lət/", "adjective / verb", "Lưu loát, diễn đạt mạch lạc rõ ý", "She is an articulate speaker who captivates every audience.", "Cô ấy là diễn giả lưu loát luôn thu hút mọi khán giả.", new[]{"articulate a vision", "highly articulate"}, new[]{"articulation (n)"}, new[]{"eloquent", "coherent"}),
            new("mitigate", "/ˈmɪt.ɪ.ɡeɪt/", "verb", "Giảm nhẹ, làm dịu bớt rủi ro/tác hại", "Planting urban forests helps mitigate climate change.", "Trồng rừng đô thị giúp giảm nhẹ biến đổi khí hậu.", new[]{"mitigate risk", "mitigating factor"}, new[]{"mitigation (n)"}, new[]{"alleviate", "lessen"}),
            new("pragmatic", "/præɡˈmæt.ɪk/", "adjective", "Thực tế, thực tiễn hướng tới hiệu quả", "We need a pragmatic approach to solve traffic jams.", "Chúng ta cần cách tiếp cận thực tế để giải quyết ùn tắc.", new[]{"pragmatic approach", "pragmatic solution"}, new[]{"pragmatism (n)"}, new[]{"practical", "realistic"}),
            new("ubiquitous", "/juːˈbɪk.wɪ.təs/", "adjective", "Phổ biến khắp mọi nơi", "Smartphones have become ubiquitous in modern daily life.", "Smartphone đã trở nên phổ biến khắp mọi nơi ngày nay.", new[]{"ubiquitous presence", "become ubiquitous"}, new[]{"ubiquity (n)"}, new[]{"omnipresent", "pervasive"}),
            new("meticulous", "/məˈtɪk.jə.ləs/", "adjective", "Tỉ mỉ, chính xác đến từng chi tiết nhỏ", "The architect is famous for her meticulous planning.", "Nữ kiến trúc sư nổi tiếng nhờ kế hoạch vô cùng tỉ mỉ.", new[]{"meticulous attention to detail", "meticulous research"}, new[]{"meticulously (adv)"}, new[]{"thorough", "scrupulous"}),
            new("corroborate", "/kəˈrɒb.ə.reɪt/", "verb", "Củng cố, xác nhận bằng chứng cứ", "Recent neuroscience studies corroborate the power of spaced repetition.", "Các nghiên cứu thần kinh gần đây xác nhận sức mạnh của lặp ngắt quãng.", new[]{"corroborate evidence", "corroborate a claim"}, new[]{"corroboration (n)"}, new[]{"confirm", "verify"}),
            new("discrepancy", "/dɪˈskrep.ən.si/", "noun", "Sự chênh lệch, khác biệt bất thường", "There was a slight discrepancy between the two reports.", "Có sự chênh lệch nhẹ giữa hai bản báo cáo.", new[]{"major discrepancy", "explain a discrepancy"}, null, new[]{"mismatch", "inconsistency"}),
            new("unprecedented", "/ʌnˈpres.ɪ.den.tɪd/", "adjective", "Chưa từng có tiền lệ", "Digital tools offer unprecedented access to native audio.", "Công cụ số mang lại khả năng tiếp cận âm thanh bản xứ chưa từng có.", new[]{"unprecedented scale", "unprecedented growth"}, null, new[]{"unparalleled", "novel"}),
            new("nuance", "/ˈnjuː.ɑːns/", "noun", "Sắc thái tinh tế (ngữ nghĩa, cảm xúc)", "Mastering C1 means sensing every nuance of tone.", "Chinh phục C1 nghĩa là cảm nhận được từng sắc thái giọng điệu.", new[]{"subtle nuance", "cultural nuance"}, new[]{"nuanced (adj)"}, new[]{"subtlety", "shade"})
        }),

        BuildDeck("Tiếng Anh C2 — Thành thạo như Bản xứ (Mastery)", "Từ vựng đỉnh cao CEFR C2: tinh tế, học thuật chuyên sâu, văn phong sắc sảo và thành ngữ bậc thầy.", "C2", "CEFR C2", "#7c3aed", new EnWord[]
        {
            new("perspicacious", "/ˌpɜː.spɪˈkeɪ.ʃəs/", "adjective", "Sắc sảo, tinh tường, thấu hiểu sâu sắc", "Her perspicacious critique uncovered the root cause immediately.", "Nhận xét sắc sảo của cô ấy lập tức phơi bày nguyên nhân gốc.", new[]{"perspicacious observer", "perspicacious insight"}, new[]{"perspicacity (n)"}, new[]{"astute", "shrewd"}),
            new("ephemeral", "/ɪˈfem.ər.əl/", "adjective", "Phù du, ngắn ngủi, chóng qua", "Crammed vocabulary is ephemeral without active recall.", "Từ vựng học nhồi nhét rất chóng quên nếu thiếu chủ động gợi nhớ.", new[]{"ephemeral trend", "ephemeral nature"}, null, new[]{"fleeting", "transient"}),
            new("equivocate", "/ɪˈkwɪv.ə.keɪt/", "verb", "Nói nước đôi, lấp lửng tránh cam kết", "Politicians often equivocate when pressed for hard numbers.", "Chính trị gia hay nói nước đôi khi bị hỏi con số cụ thể.", new[]{"refuse to equivocate"}, new[]{"equivocation (n)", "equivocal (adj)"}, new[]{"prevaricate", "hedge"}),
            new("magnanimous", "/mæɡˈnæn.ɪ.məs/", "adjective", "Hào hiệp, rộng lượng, bao dung", "He was magnanimous in victory and praised his rival.", "Anh ấy rất rộng lượng khi chiến thắng và khen ngợi đối thủ.", new[]{"magnanimous gesture", "be magnanimous"}, new[]{"magnanimity (n)"}, new[]{"generous", "chivalrous"}),
            new("recalcitrant", "/rɪˈkæl.sɪ.trənt/", "adjective", "Bướng bỉnh, ngoan cố khó thuyết phục", "Even recalcitrant learners enjoyed the streak leaderboard.", "Ngay cả những người học lười biếng nhất cũng thích bảng xếp hạng streak.", new[]{"recalcitrant attitude"}, new[]{"recalcitrance (n)"}, new[]{"obstinate", "unruly"}),
            new("quintessential", "/ˌkwɪn.tɪˈsen.ʃəl/", "adjective", "Điển hình nhất, tinh túy nhất", "Coffee shops are the quintessential workspace for digital nomads.", "Quán cà phê là không gian làm việc điển hình nhất của dân làm tự do.", new[]{"quintessential example"}, new[]{"quintessence (n)"}, new[]{"archetypal", "classic"}),
            new("ameliorate", "/əˈmiː.li.ə.reɪt/", "verb", "Cải thiện làm tốt lên (tình trạng xấu)", "Targeted mentorship can ameliorate educational inequality.", "Cố vấn đúng trọng tâm có thể cải thiện bất bình đẳng giáo dục.", new[]{"ameliorate conditions", "ameliorate suffering"}, new[]{"amelioration (n)"}, new[]{"improve", "mitigate"}),
            new("obfuscate", "/ˈɒb.fʌs.keɪt/", "verb", "Làm rối rắm, che mờ sự thật/ý nghĩa", "Excessive jargon only serves to obfuscate simple ideas.", "Lạm dụng thuật ngữ chỉ làm rối rắm những ý tưởng đơn giản.", new[]{"obfuscate the truth"}, new[]{"obfuscation (n)"}, new[]{"obscure", "muddle"}),
            new("serendipity", "/ˌser.ənˈdɪp.ə.ti/", "noun", "Cơ duyên tình cờ mang lại điều tốt đẹp", "Meeting my study partner online was pure serendipity.", "Gặp được bạn đồng hành học ngoại ngữ trực tuyến thật là cơ duyên đẹp.", new[]{"pure serendipity", "happy serendipity"}, new[]{"serendipitous (adj)"}, new[]{"fortuity", "fluke"}),
            new("zeitgeist", "/ˈzaɪt.ɡaɪst/", "noun", "Tinh thần thời đại (mượn từ tiếng Đức)", "Remote collaboration captures the zeitgeist of the 2020s.", "Cộng tác từ xa phản ánh đúng tinh thần thời đại thập niên 2020.", new[]{"capture the zeitgeist"}, null, new[]{"spirit of the age"}, "Từ mượn nguyên gốc tiếng Đức: Zeit (thời gian) + Geist (tinh thần)!")
        })
    };

    private static VocabularyDeck BuildDeck(string title, string desc, string level, string category, string color, EnWord[] words)
    {
        var deck = new VocabularyDeck
        {
            Title = title,
            Description = desc,
            LanguageCode = "en",
            Category = category,
            LevelTag = level,
            Visibility = DeckVisibility.Official,
            TagsCsv = $"English,{level},CEFR,IPA,Examples",
            AuthorName = "DVocab Official",
            CoverColor = color,
            CloneCount = 60 + level[1] % 5 * 19
        };

        for (int i = 0; i < words.Length; i++)
        {
            var w = words[i];
            deck.Items.Add(new VocabularyItem
            {
                DeckId = deck.Id,
                OrderIndex = i,
                Word = w.Word,
                Phonetic = w.Ipa,
                PartOfSpeech = w.Pos,
                LevelTag = level,
                MeaningVi = w.MeaningVi,
                Mnemonic = w.Mnemonic,
                ExamplesJson = J(new[] { new VocabExampleDto { Sentence = w.Example, Reading = "", TranslationVi = w.ExampleVi } }),
                LanguageMetaJson = J(new LanguageMetaDto
                {
                    Collocations = w.Collocations?.ToList(),
                    WordFamily = w.Family?.ToList(),
                    Synonyms = w.Synonyms?.ToList()
                })
            });
        }
        return deck;
    }
}
