using DVocab.Application.DTOs;
using DVocab.Domain.Entities;

namespace DVocab.Infrastructure.Persistence.SeedData.Readings;

public static class EnglishReadings
{
    public static List<ReadingPassage> Build() => new()
    {
        // ==================== ENGLISH A1 ====================
        ReadingCatalog.Build(
            "en", "A1", "Tin nhắn & Lịch hẹn quán cà phê",
            "Saturday Coffee at Sunny Café",
            "Hi Minh! Are you free this Saturday morning? Let's meet at Sunny Café on Green Street at 9:30 AM. The café is right next to the central bus stop, so it is very easy to find.\n\nThey have fresh iced coffee, green tea, and warm croissants. On weekends, students get a 20% discount if they show their student card. After breakfast, we can walk to the bookstore nearby and buy notebooks for our English class.\n\nPlease reply before Friday evening so I can book a quiet table near the window!",
            "",
            "Chào Minh! Sáng thứ Bảy này bạn có rảnh không? Mình gặp nhau ở quán Sunny Café trên đường Green lúc 9:30 sáng nhé. Quán nằm ngay cạnh trạm xe buýt trung tâm nên rất dễ tìm.\n\nỞ đó có cà phê đá tươi, trà xanh và bánh sừng bò nóng. Vào cuối tuần, sinh viên được giảm 20% nếu xuất trình thẻ sinh viên. Sau bữa sáng, tụi mình có thể đi bộ sang hiệu sách gần đó mua vở cho lớp tiếng Anh.\n\nHãy nhắn lại trước tối thứ Sáu để mình đặt một bàn yên tĩnh gần cửa sổ nhé!",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "central", Phonetic = "/ˈsen.trəl/", MeaningVi = "Trung tâm", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "fresh", Phonetic = "/freʃ/", MeaningVi = "Tươi mới, vừa pha", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "discount", Phonetic = "/ˈdɪs.kaʊnt/", MeaningVi = "Giảm giá", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "nearby", Phonetic = "/ˌnɪəˈbaɪ/", MeaningVi = "Gần đó, lân cận", PartOfSpeech = "adv/adj" },
                new ReadingGlossaryEntryDto { Word = "reply", Phonetic = "/rɪˈplaɪ/", MeaningVi = "Trả lời, hồi âm", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "quiet", Phonetic = "/ˈkwaɪ.ət/", MeaningVi = "Yên tĩnh", PartOfSpeech = "adj" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-a1-1", Question = "Where is Sunny Café located?", Options = new() { "Inside the university library", "Next to the central bus stop", "Across from the train station", "On the second floor of a mall" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1 nêu rõ: 'The café is right next to the central bus stop'." },
                new ReadingQuestionDto { Id = "en-a1-2", Question = "How can students get a 20% discount?", Options = new() { "By ordering before 8 AM", "By coming on Mondays", "By showing their student card on weekends", "By buying two croissants" }, CorrectIndex = 2, ExplanationVi = "Đoạn 2: 'On weekends, students get a 20% discount if they show their student card'." },
                new ReadingQuestionDto { Id = "en-a1-3", Question = "Why should Minh reply before Friday evening?", Options = new() { "So the sender can reserve a window table", "Because the café closes on Saturday", "To cancel the English class", "To buy bus tickets online" }, CorrectIndex = 0, ExplanationVi = "Câu cuối: 'Please reply before Friday evening so I can book a quiet table near the window'." }
            }),

        // ==================== ENGLISH A2 ====================
        ReadingCatalog.Build(
            "en", "A2", "Email xác nhận đặt phòng khách sạn",
            "Booking Confirmation — Riverside Boutique Hotel",
            "Dear Guest,\n\nThank you for booking your stay at Riverside Boutique Hotel in Da Nang! Your reservation for a Deluxe Double Room from May 12 to May 15 (3 nights) is now confirmed. Check-in starts at 2:00 PM, and check-out is before 12:00 PM.\n\nYour room includes free high-speed Wi-Fi, daily buffet breakfast on the 5th floor, and free bicycles to explore the riverside. From the airport, a taxi takes about 15 minutes. If your flight arrives early, you can safely leave your luggage at our 24-hour reception desk at no extra charge.\n\nWe look forward to welcoming you soon!",
            "",
            "Kính chào Quý khách,\n\nCảm ơn quý khách đã đặt phòng tại Riverside Boutique Hotel ở Đà Nẵng! Đặt phòng Deluxe giường đôi từ ngày 12/5 đến 15/5 (3 đêm) của quý khách đã được xác nhận. Giờ nhận phòng bắt đầu từ 14:00 và trả phòng trước 12:00 trưa.\n\nPhòng của quý khách bao gồm Wi-Fi tốc độ cao miễn phí, bữa sáng buffet hằng ngày ở tầng 5 và xe đạp miễn phí để khám phá bờ sông. Từ sân bay đi taxi mất khoảng 15 phút. Nếu chuyến bay đến sớm, quý khách có thể gửi hành lý an toàn tại quầy lễ tân 24/24 hoàn toàn không tính phụ phí.\n\nChúng tôi rất mong được đón tiếp quý khách!",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "reservation", Phonetic = "/ˌrez.əˈveɪ.ʃən/", MeaningVi = "Việc đặt phòng / đặt chỗ", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "confirmed", Phonetic = "/kənˈfɜːmd/", MeaningVi = "Đã được xác nhận", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "explore", Phonetic = "/ɪkˈsplɔːr/", MeaningVi = "Khám phá", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "luggage", Phonetic = "/ˈlʌɡ.ɪdʒ/", MeaningVi = "Hành lý", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "reception", Phonetic = "/rɪˈsep.ʃən/", MeaningVi = "Quầy lễ tân", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "extra charge", Phonetic = "/ˈek.strə tʃɑːdʒ/", MeaningVi = "Phụ phí", PartOfSpeech = "noun phrase" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-a2-1", Question = "How many nights will the guest stay at the hotel?", Options = new() { "2 nights", "3 nights", "5 nights", "12 nights" }, CorrectIndex = 1, ExplanationVi = "Email ghi rõ: 'from May 12 to May 15 (3 nights)'." },
                new ReadingQuestionDto { Id = "en-a2-2", Question = "Which amenity is NOT mentioned as free in the email?", Options = new() { "High-speed Wi-Fi", "Bicycles", "Airport taxi transfer", "Luggage storage at reception" }, CorrectIndex = 2, ExplanationVi = "Email chỉ nói taxi từ sân bay mất khoảng 15 phút, không nói là miễn phí; Wi-Fi, xe đạp và gửi hành lý đều miễn phí." },
                new ReadingQuestionDto { Id = "en-a2-3", Question = "What can guests do if their flight lands before 2:00 PM?", Options = new() { "Pay a late fee", "Leave their luggage at the 24-hour reception for free", "Eat dinner on the 5th floor", "Wait at the airport" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'you can safely leave your luggage at our 24-hour reception desk at no extra charge'." }
            }),

        // ==================== ENGLISH B1 ====================
        ReadingCatalog.Build(
            "en", "B1", "Blog công sở & Làm việc từ xa",
            "How Hybrid Work Changed My Daily Routine",
            "Two years ago, I used to spend nearly ninety minutes commuting to the office every single weekday. By the time I arrived at my desk, I already felt exhausted and struggled to focus on complex tasks.\n\nWhen our company introduced a hybrid schedule—three days at home and two days in the office—my productivity improved dramatically. On remote days, I use the time I saved from traffic to jog in the park and study German for twenty minutes before logging in.\n\nOf course, remote work is not perfect. Without clear boundaries, it is easy to check work emails late at night. To avoid burnout, I shut down my laptop at 6:00 PM sharp and meet colleagues in person on Tuesdays and Thursdays for brainstorming sessions.",
            "",
            "Hai năm trước, tôi từng mất gần 90 phút đi lại đến văn phòng mỗi ngày làm việc. Lúc ngồi vào bàn, tôi đã cảm thấy kiệt sức và khó tập trung vào những nhiệm vụ phức tạp.\n\nKhi công ty áp dụng lịch làm việc kết hợp (hybrid) — ba ngày ở nhà và hai ngày tại văn phòng — năng suất của tôi cải thiện rõ rệt. Vào những ngày làm việc từ xa, tôi dùng thời gian tiết kiệm được từ kẹt xe để chạy bộ trong công viên và học tiếng Đức 20 phút trước khi đăng nhập làm việc.\n\nTất nhiên, làm việc từ xa không hoàn hảo. Nếu không có ranh giới rõ ràng, rất dễ rơi vào cảnh kiểm tra email công việc lúc đêm muộn. Để tránh kiệt sức (burnout), tôi tắt laptop đúng 6 giờ tối và gặp trực tiếp đồng nghiệp vào thứ Ba và thứ Năm cho các buổi động não ý tưởng.",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "commuting", Phonetic = "/kəˈmjuː.tɪŋ/", MeaningVi = "Di chuyển đi làm hằng ngày", PartOfSpeech = "verb/noun" },
                new ReadingGlossaryEntryDto { Word = "exhausted", Phonetic = "/ɪɡˈzɔː.stɪd/", MeaningVi = "Kiệt sức, mệt lử", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "productivity", Phonetic = "/ˌprɒd.ʌkˈtɪv.ə.ti/", MeaningVi = "Năng suất làm việc", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "boundaries", Phonetic = "/ˈbaʊn.dər.iz/", MeaningVi = "Ranh giới rõ ràng", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "burnout", Phonetic = "/ˈbɜːn.aʊt/", MeaningVi = "Kiệt quệ vì công việc", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "brainstorming", Phonetic = "/ˈbreɪn.stɔː.mɪŋ/", MeaningVi = "Động não tìm ý tưởng", PartOfSpeech = "noun" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-b1-1", Question = "What was the writer's biggest problem two years ago?", Options = new() { "Long daily travel made them tired before work even began", "Their laptop was too slow", "They had no colleagues to talk to", "They lived far from any park" }, CorrectIndex = 0, ExplanationVi = "Đoạn 1 cho biết mất gần 90 phút đi làm mỗi ngày khiến tác giả kiệt sức ngay khi vừa tới bàn." },
                new ReadingQuestionDto { Id = "en-b1-2", Question = "How does the writer spend the time saved on remote days?", Options = new() { "Sleeping until noon", "Jogging and studying German", "Answering late-night emails", "Visiting clients" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'to jog in the park and study German for twenty minutes before logging in'." },
                new ReadingQuestionDto { Id = "en-b1-3", Question = "What strategy helps the writer prevent burnout?", Options = new() { "Working five days from home", "Turning off the laptop strictly at 6:00 PM", "Avoiding team meetings completely", "Skipping lunch breaks" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: 'To avoid burnout, I shut down my laptop at 6:00 PM sharp'." }
            }),

        // ==================== ENGLISH B2 ====================
        ReadingCatalog.Build(
            "en", "B2", "Khoa học nhận thức & Học ngoại ngữ",
            "The Science Behind Daily Learning Streaks",
            "Consistency is often far more powerful than short bursts of intensity when mastering a foreign language. Research in cognitive psychology demonstrates that spending fifteen focused minutes every single day builds resilient neural pathways much more effectively than cramming for three hours once a week.\n\nSpaced repetition algorithms—such as SuperMemo-2—act as a catalyst for long-term retention. By scheduling each vocabulary review right before the forgetting curve dips too low, learners strengthen memory traces without feeling cognitively overwhelmed.\n\nEqually important is the social dimension of habit formation. When learners collaborate inside small accountability groups and track visible daily streaks, the fear of breaking momentum turns abstract long-term goals into tangible daily wins.",
            "",
            "Sự đều đặn thường mạnh mẽ hơn nhiều so với những đợt học dồn ngắn hạn khi chinh phục một ngoại ngữ. Nghiên cứu tâm lý học nhận thức chứng minh rằng dành 15 phút tập trung mỗi ngày xây dựng các đường dẫn thần kinh bền vững hiệu quả hơn hẳn so với học nhồi nhét 3 tiếng mỗi tuần một lần.\n\nCác thuật toán lặp ngắt quãng — như SuperMemo-2 — đóng vai trò chất xúc tác cho trí nhớ dài hạn. Bằng cách lên lịch ôn từng từ ngay trước khi đường cong lãng quên tụt sâu, người học củng cố dấu vết ký ức mà không bị quá tải nhận thức.\n\nQuan trọng không kém là yếu tố xã hội trong việc hình thành thói quen. Khi người học cộng tác trong các nhóm nhỏ có trách nhiệm chung và theo dõi chuỗi streak hằng ngày, tâm lý không muốn đứt chuỗi biến mục tiêu dài hạn trừu tượng thành những chiến thắng cụ thể mỗi ngày.",
            5, 50,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Consistency", Phonetic = "/kənˈsɪs.tən.si/", MeaningVi = "Sự kiên định, đều đặn", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "resilient", Phonetic = "/rɪˈzɪl.jənt/", MeaningVi = "Bền vững, dẻo dai", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "cramming", Phonetic = "/ˈkræm.ɪŋ/", MeaningVi = "Học nhồi nhét", PartOfSpeech = "noun/verb" },
                new ReadingGlossaryEntryDto { Word = "catalyst", Phonetic = "/ˈkæt.əl.ɪst/", MeaningVi = "Chất xúc tác", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "retention", Phonetic = "/rɪˈten.ʃən/", MeaningVi = "Khả năng ghi nhớ, lưu giữ", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "tangible", Phonetic = "/ˈtæn.dʒə.bəl/", MeaningVi = "Hữu hình, cụ thể", PartOfSpeech = "adj" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-b2-1", Question = "Why is 15 minutes of daily study superior to weekly cramming?", Options = new() { "It builds more resilient neural pathways", "It requires fewer textbooks", "It eliminates the need for listening practice", "It costs less money" }, CorrectIndex = 0, ExplanationVi = "Đoạn 1: 'spending fifteen focused minutes every single day builds resilient neural pathways much more effectively than cramming'." },
                new ReadingQuestionDto { Id = "en-b2-2", Question = "How does spaced repetition prevent cognitive overload?", Options = new() { "By removing difficult words from the deck", "By scheduling reviews right before memory fades sharply", "By translating every sentence automatically", "By limiting sessions to once a month" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'By scheduling each vocabulary review right before the forgetting curve dips too low'." },
                new ReadingQuestionDto { Id = "en-b2-3", Question = "In paragraph 3, what does 'tangible daily wins' imply?", Options = new() { "Cash prizes paid by schools", "Concrete, visible milestones achieved each day", "Long essays written every evening", "Expensive study certificates" }, CorrectIndex = 1, ExplanationVi = "'Tangible' nghĩa là cụ thể, thấy rõ được — biến mục tiêu xa vời thành thành quả nhỏ nhìn thấy mỗi ngày." }
            }),

        // ==================== ENGLISH C1 ====================
        ReadingCatalog.Build(
            "en", "C1", "Báo chí Kinh tế & Đô thị bền vững",
            "Reimagining Urban Life: The 15-Minute City Debate",
            "Over the past decade, urban planners from Paris to Melbourne have championed the '15-minute city'—a decentralized model in which residents can access groceries, healthcare, schools, and green spaces within a short walk or cycle from home. Proponents contend that curbing car dependency not only slashes carbon emissions but also revitalizes neighborhood commerce.\n\nYet critics caution against treating the concept as a universal panacea. In rapidly expanding megacities with pronounced socioeconomic divides, upgrading central districts with pedestrian plazas and bike lanes can inadvertently trigger gentrification, pricing lower-income families out of the very neighborhoods designed to serve them.\n\nConsequently, policy analysts argue that proximity alone is insufficient; sustainable urban reform must pair spatial redesign with affordable housing guarantees and reliable regional transit.",
            "",
            "Trong thập kỷ qua, các nhà quy hoạch đô thị từ Paris đến Melbourne đã ủng hộ mô hình 'thành phố 15 phút' — một mô hình phi tập trung nơi cư dân có thể tiếp cận cửa hàng thực phẩm, y tế, trường học và không gian xanh chỉ trong vài phút đi bộ hoặc đạp xe từ nhà. Những người ủng hộ cho rằng việc giảm phụ thuộc vào ô tô không chỉ cắt giảm mạnh khí thải carbon mà còn hồi sinh hoạt động thương mại khu phố.\n\nTuy nhiên, giới phê bình cảnh báo không nên coi khái niệm này là liều thuốc vạn năng. Tại các siêu đô thị phát triển nhanh có sự phân hóa kinh tế-xã hội rõ rệt, việc nâng cấp khu trung tâm với quảng trường đi bộ và làn xe đạp có thể vô tình kích hoạt quá trình chỉnh trang làm tăng giá nhà (gentrification), đẩy các gia đình thu nhập thấp ra khỏi chính khu phố được thiết kế để phục vụ họ.\n\nDo đó, các nhà phân tích chính sách lập luận rằng khoảng cách gần thôi là chưa đủ; cải cách đô thị bền vững phải kết hợp quy hoạch không gian với cam kết nhà ở giá phải chăng và giao thông công cộng vùng đáng tin cậy.",
            6, 60,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "decentralized", Phonetic = "/ˌdiːˈsen.trə.laɪzd/", MeaningVi = "Phi tập trung, phân tán", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "Proponents", Phonetic = "/prəˈpəʊ.nənts/", MeaningVi = "Những người ủng hộ", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "panacea", Phonetic = "/ˌpæn.əˈsiː.ə/", MeaningVi = "Thuốc chữa bách bệnh, giải pháp vạn năng", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "inadvertently", Phonetic = "/ˌɪn.ədˈvɜː.tənt.li/", MeaningVi = "Một cách vô tình, không chủ ý", PartOfSpeech = "adv" },
                new ReadingGlossaryEntryDto { Word = "gentrification", Phonetic = "/ˌdʒen.trɪ.fɪˈkeɪ.ʃən/", MeaningVi = "Sự đô thị hóa làm tăng giá nhà ở", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "proximity", Phonetic = "/prɒkˈsɪm.ə.ti/", MeaningVi = "Sự gần gũi về khoảng cách", PartOfSpeech = "noun" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-c1-1", Question = "What is the central goal of the '15-minute city' model?", Options = new() { "Building wider highways between suburbs", "Ensuring daily essentials are reachable on foot or by bike", "Replacing all schools with online campuses", "Relocating factories into residential areas" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: cư dân tiếp cận thực phẩm, y tế, trường học, công viên chỉ bằng đi bộ hoặc đạp xe ngắn." },
                new ReadingQuestionDto { Id = "en-c1-2", Question = "What unintended risk do critics highlight?", Options = new() { "Higher fuel consumption in city centers", "Rising living costs that displace lower-income residents", "A shortage of bicycles", "Slower internet speeds in suburbs" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'inadvertently trigger gentrification, pricing lower-income families out of the very neighborhoods'." },
                new ReadingQuestionDto { Id = "en-c1-3", Question = "What is the author's tone throughout the passage?", Options = new() { "Unconditionally enthusiastic", "Measured and analytical", "Sarcastic and dismissive", "Alarmist and emotional" }, CorrectIndex = 1, ExplanationVi = "Bài viết trình bày cân bằng cả lập luận ủng hộ, phản biện và kết luận giải pháp chính sách — giọng văn phân tích khách quan (measured and analytical)." }
            }),

        // ==================== ENGLISH C2 ====================
        ReadingCatalog.Build(
            "en", "C2", "Tiểu luận Ngôn ngữ học & AI",
            "The Paradox of Instant Translation and Cultural Nuance",
            "Never before in human history has cross-linguistic communication been so frictionless. Real-time neural translation engines now render technical manuals, legal contracts, and casual dialogue across dozens of tongues with astonishing grammatical fluency. Yet this very seamlessness harbors a subtle intellectual peril: the illusion that language is merely a transparent code of interchangeable labels.\n\nWhen speakers rely exclusively on automated mediation, they frequently miss the pragmatic undercurrents—irony, deference, historical allusion, and deliberate understatement—that animate authentic human rapport. To translate a Korean honorific shift or a German modal particle into flat English prose may preserve propositional truth while quietly erasing interpersonal warmth.\n\nParadoxically, then, the rise of machine translation does not render deep language acquisition obsolete; rather, it elevates multilingual fluency from a utilitarian tool to an irreplaceable form of cultural empathy.",
            "",
            "Chưa bao giờ trong lịch sử nhân loại giao tiếp xuyên ngôn ngữ lại trơn tru đến thế. Các bộ máy dịch thần kinh thời gian thực giờ đây chuyển ngữ tài liệu kỹ thuật, hợp đồng pháp lý và hội thoại thường nhật qua hàng chục thứ tiếng với độ trôi chảy ngữ pháp đáng kinh ngạc. Thế nhưng chính sự liền mạch đó lại tiềm ẩn một rủi ro trí tuệ tinh vi: ảo tưởng rằng ngôn ngữ chỉ đơn thuần là một bộ mã trong suốt gồm những nhãn dán có thể hoán đổi cho nhau.\n\nKhi người nói phụ thuộc hoàn toàn vào trung gian tự động, họ thường bỏ lỡ những mạch ngầm ngữ dụng — sự mỉa mai, lòng kính trọng, điển cố lịch sử và cách nói giảm có chủ ý — vốn làm nên sự gắn kết con người chân thực. Dịch sự chuyển đổi kính ngữ tiếng Hàn hay tiểu từ tình thái tiếng Đức sang văn xuôi tiếng Anh phẳng lặng có thể giữ nguyên sự thật mệnh đề nhưng âm thầm xóa nhòa hơi ấm giao tiếp.\n\nNghịch lý thay, sự trỗi dậy của dịch máy không khiến việc học sâu ngoại ngữ trở nên lỗi thời; trái lại, nó nâng tầm sự thông thạo đa ngữ từ một công cụ thực dụng thành một hình thức thấu cảm văn hóa không thể thay thế.",
            7, 70,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "frictionless", Phonetic = "/ˈfrɪk.ʃən.ləs/", MeaningVi = "Trơn tru, không trở ngại", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "peril", Phonetic = "/ˈper.əl/", MeaningVi = "Mối nguy hiểm tiềm ẩn", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "pragmatic", Phonetic = "/præɡˈmæt.ɪk/", MeaningVi = "Thuộc ngữ dụng học / thực tế", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "allusion", Phonetic = "/əˈluː.ʒən/", MeaningVi = "Điển cố, sự ám chỉ", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "rapport", Phonetic = "/ræpˈɔːr/", MeaningVi = "Sự gắn kết, thấu hiểu hòa hợp", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "obsolete", Phonetic = "/ˌɒb.səlˈiːt/", MeaningVi = "Lỗi thời, không còn dùng nữa", PartOfSpeech = "adj" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-c2-1", Question = "What 'intellectual peril' does the author warn against?", Options = new() { "Assuming language is just a set of interchangeable word labels", "Machine translation becoming too expensive for students", "Technical manuals losing grammatical accuracy", "People forgetting their native language" }, CorrectIndex = 0, ExplanationVi = "Đoạn 1: 'the illusion that language is merely a transparent code of interchangeable labels'." },
                new ReadingQuestionDto { Id = "en-c2-2", Question = "According to paragraph 2, what can flat translation lose even when facts remain accurate?", Options = new() { "Basic grammar rules", "Interpersonal warmth and pragmatic nuance", "Pronunciation clarity", "Contract deadlines" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'may preserve propositional truth while quietly erasing interpersonal warmth'." },
                new ReadingQuestionDto { Id = "en-c2-3", Question = "How does the author reframe the value of learning languages in the AI era?", Options = new() { "As an outdated hobby for historians", "As an irreplaceable form of cultural empathy rather than mere utility", "As useful only for translating legal contracts", "As slower than machine learning" }, CorrectIndex = 1, ExplanationVi = "Câu kết: 'elevates multilingual fluency from a utilitarian tool to an irreplaceable form of cultural empathy'." }
            })
    };
}
