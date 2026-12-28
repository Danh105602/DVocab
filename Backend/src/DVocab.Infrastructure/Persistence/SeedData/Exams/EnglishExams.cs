using System.Text.Json;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;

namespace DVocab.Infrastructure.Persistence.SeedData.Exams;

public static class EnglishExams
{
    private static readonly JsonSerializerOptions JsonOpts = new() { PropertyNamingPolicy = JsonNamingPolicy.CamelCase };
    private static string J(params string[] opts) => JsonSerializer.Serialize(opts, JsonOpts);

    private static ExamQuestion Q(Guid examId, int idx, ExamSkillSection sec, string prompt, string[] opts, string correct, string expVi, string? audio = null, string? excerpt = null, int pts = 10)
        => new()
        {
            ExamId = examId, OrderIndex = idx, Section = sec, Prompt = prompt,
            AudioText = audio, PassageExcerpt = excerpt, OptionsJson = J(opts),
            CorrectAnswer = correct, ExplanationVi = expVi, Points = pts
        };

    public static List<Exam> BuildAll() => new()
    {
        BuildA1(), BuildA2(), BuildB1(), BuildB2(), BuildC1(), BuildC2()
    };

    private static Exam BuildA1()
    {
        var e = new Exam
        {
            LanguageCode = "en", LevelTag = "A1", ExamType = "Cambridge A1 · Quốc tế",
            Title = "Cambridge CEFR A1 — Đề thi Chuẩn Quốc tế (4 Kỹ năng)",
            Description = "Cấu trúc chuẩn Cambridge A1: Listening (Hội thoại ngắn), Reading (Thông báo & Email), Grammar & Writing cơ bản.",
            DurationMinutes = 15, PassScorePercent = 65, XpReward = 90
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "Listen to the dialogue. What time does the English class start?",
                new[]{"At 8:30", "At 9:00", "At 9:30", "At 10:00"}, "At 9:00",
                "Đoạn nghe: 'Our English class starts at nine o'clock, so please arrive by eight forty-five.'",
                audio: "Hello Anna! Remember that our English class starts at nine o'clock tomorrow morning, so please arrive by eight forty-five."),
            Q(e.Id, 1, ExamSkillSection.Listening, "Listen to the customer in a café. What does he order?",
                new[]{"Two hot teas", "One iced coffee and a sandwich", "Orange juice and cake", "Only cold water"}, "One iced coffee and a sandwich",
                "Khách gọi: 'Can I have one iced coffee and a cheese sandwich, please?'",
                audio: "Good morning! Can I have one iced coffee and a cheese sandwich, please? Here is ten dollars."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "Complete the sentence: 'My brother ___ to school by bus every morning.'",
                new[]{"go", "goes", "going", "is go"}, "goes",
                "Thì Hiện tại đơn với chủ ngữ số ít 'My brother' (he) phải thêm '-es' → goes."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "Choose the correct preposition: 'My birthday is ___ October.'",
                new[]{"at", "on", "in", "to"}, "in",
                "Trước tháng (October), năm hoặc mùa luôn dùng giới từ 'in'."),
            Q(e.Id, 4, ExamSkillSection.Reading, "Read the notice. When is the library open on Saturday?",
                new[]{"From 8:00 to 17:00", "From 9:00 to 13:00", "All day until 20:00", "It is closed on Saturday"}, "From 9:00 to 13:00",
                "Thông báo ghi rõ: 'Saturday: 9:00 AM – 1:00 PM' (từ 9 giờ đến 13 giờ).",
                excerpt: "CITY LIBRARY OPENING HOURS — Monday to Friday: 8:00 AM – 6:00 PM | Saturday: 9:00 AM – 1:00 PM | Sunday: Closed."),
            Q(e.Id, 5, ExamSkillSection.Reading, "Read Tom's message. Why can't Tom meet Lisa today?",
                new[]{"He is on holiday", "He has to visit his grandmother", "He is sick at home", "He lost his phone"}, "He has to visit his grandmother",
                "Tin nhắn nêu: 'I have to visit my grandmother after work.'",
                excerpt: "Hi Lisa, sorry I can't meet you for dinner tonight. I have to visit my grandmother after work. Are you free on Friday? — Tom"),
            Q(e.Id, 6, ExamSkillSection.Writing, "Choose the grammatically correct question to ask about price:",
                new[]{"How many is this jacket?", "How much does this jacket cost?", "What cost this jacket?", "How much are this jacket?"}, "How much does this jacket cost?",
                "Hỏi giá 1 món đồ số ít dùng 'How much does + N + cost?' hoặc 'How much is + N?'."),
            Q(e.Id, 7, ExamSkillSection.Writing, "Choose the best reply to: 'Thank you very much for your help!'",
                new[]{"Yes, I do.", "You're welcome!", "No, thank you.", "See you yesterday."}, "You're welcome!",
                "'You're welcome!' (Không có gì!) là câu đáp lại lời cảm ơn chuẩn giao tiếp A1.")
        };
        return e;
    }

    private static Exam BuildA2()
    {
        var e = new Exam
        {
            LanguageCode = "en", LevelTag = "A2", ExamType = "Cambridge A2 Key (KET) · Quốc tế",
            Title = "Cambridge A2 Key (KET) — Đề thi Chuẩn Quốc tế",
            Description = "Chuẩn định dạng Cambridge A2 Key: Nghe thông báo sân ga & lịch hẹn, Đọc hiểu biển báo/bài ngắn, Ngữ pháp & Viết email A2.",
            DurationMinutes = 18, PassScorePercent = 65, XpReward = 100
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "Listen to the station announcement. Which platform does the train to Oxford leave from now?",
                new[]{"Platform 2", "Platform 4", "Platform 7", "Platform 9"}, "Platform 7",
                "Thông báo đổi sân ga: 'will now depart from Platform 7 instead of Platform 4.'",
                audio: "Attention passengers. The ten fifteen train to Oxford will now depart from Platform 7 instead of Platform 4. Please check the screens."),
            Q(e.Id, 1, ExamSkillSection.Listening, "Listen to Sarah talking about her weekend. What did she enjoy most?",
                new[]{"The rainy weather", "Visiting the modern art museum", "Waiting for the delayed bus", "Working on Sunday"}, "Visiting the modern art museum",
                "Sarah nói: 'the best part was definitely visiting the modern art museum.'",
                audio: "Last weekend I went to Manchester. It rained on Saturday morning, so we stayed indoors, and the best part was definitely visiting the modern art museum."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "Complete the sentence: 'This suitcase is much ___ than the one I used last year.'",
                new[]{"light", "lighter", "lightest", "more light"}, "lighter",
                "So sánh hơn của tính từ ngắn 'light' là 'lighter' (+ than)."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "Choose the right verb: 'We ___ to Berlin three years ago and loved the food.'",
                new[]{"travel", "have travelled", "travelled", "are travelling"}, "travelled",
                "Có mốc thời gian xác định trong quá khứ 'three years ago' → chia Quá khứ đơn 'travelled'."),
            Q(e.Id, 4, ExamSkillSection.Reading, "Read the sign. What does it mean?",
                new[]{"Students can park here for free", "Only staff cars are allowed here", "The car park closes at noon", "Visitors must pay at the gate"}, "Only staff cars are allowed here",
                "'Staff Only' nghĩa là chỉ dành cho nhân viên; 'Unauthorized vehicles will be towed' = xe không phép sẽ bị kéo đi.",
                excerpt: "PARKING NOTICE: Staff Only. Please display your company permit clearly. Unauthorized vehicles will be towed."),
            Q(e.Id, 5, ExamSkillSection.Reading, "Read the short text. Why did Ben start cycling to work?",
                new[]{"His car broke down", "To save money and get more exercise", "His office moved closer", "He dislikes trains"}, "To save money and get more exercise",
                "Đoạn văn nêu rõ: 'to save money on fuel and get daily exercise.'",
                excerpt: "Six months ago, Ben decided to stop driving to his office downtown. He bought a second-hand bicycle to save money on fuel and get daily exercise. Now the 20-minute ride is his favourite part of the day."),
            Q(e.Id, 6, ExamSkillSection.Writing, "Which sentence correctly invites a friend to the cinema?",
                new[]{"Would you like to go to the cinema this Saturday?", "Do you like go cinema Saturday?", "Want going to cinema with me?", "Shall we to go to the cinema?"}, "Would you like to go to the cinema this Saturday?",
                "Cấu trúc mời lịch sự chuẩn A2: 'Would you like to + V(nguyên mẫu)?'."),
            Q(e.Id, 7, ExamSkillSection.Writing, "Complete the polite email closing: 'I look forward to ___ from you soon.'",
                new[]{"hear", "hearing", "heard", "be hear"}, "hearing",
                "Cụm cố định 'look forward to + V-ing' → hearing.")
        };
        return e;
    }

    private static Exam BuildB1()
    {
        var e = new Exam
        {
            LanguageCode = "en", LevelTag = "B1", ExamType = "Cambridge B1 Preliminary (PET) · Quốc tế",
            Title = "Cambridge B1 Preliminary (PET) — Đề thi Chuẩn Quốc tế",
            Description = "Chuẩn Cambridge B1 PET: Nghe hiểu hội thoại & thông báo, Cloze ngữ pháp B1, Đọc hiểu bài báo và Biến đổi câu.",
            DurationMinutes = 20, PassScorePercent = 70, XpReward = 115
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "Listen to the podcast host. What advice does she give for learning new vocabulary?",
                new[]{"Study 5 hours only on Sunday", "Review words in short daily sessions", "Avoid listening to audio", "Memorize dictionary pages alphabetically"}, "Review words in short daily sessions",
                "Người dẫn khuyên: 'fifteen minutes of active review every day is far more effective than cramming once a week.'",
                audio: "Welcome back to Language Hacks. Many learners ask how to remember more words. Research proves that fifteen minutes of active review every day is far more effective than cramming once a week."),
            Q(e.Id, 1, ExamSkillSection.Listening, "Listen to two colleagues. Why is Mark worried about the presentation?",
                new[]{"The projector is broken", "He hasn't received the final sales figures yet", "He forgot the meeting room", "His flight was cancelled"}, "He hasn't received the final sales figures yet",
                "Mark nói: 'I still haven't received the final sales figures from the finance team.'",
                audio: "Hi Claire, the slides look great, but I'm slightly worried because I still haven't received the final sales figures from the finance team, and we present at two o'clock."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "Choose the correct connector: '___ it was raining heavily, they decided to hike up the mountain.'",
                new[]{"Despite", "Although", "Because of", "However"}, "Although",
                "'Although' đứng trước một mệnh đề đầy đủ (S + V: it was raining); 'Despite' chỉ đi với danh từ/V-ing."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "Choose the right phrasal verb: 'We had to ___ the outdoor concert until next month due to the storm.'",
                new[]{"put off", "give in", "look after", "turn up"}, "put off",
                "'put off' = postpone (trì hoãn sự kiện sang thời điểm sau)."),
            Q(e.Id, 4, ExamSkillSection.Reading, "Read the passage. What is the main advantage of working in a study group?",
                new[]{"It guarantees no homework", "Members motivate each other to stay consistent", "It replaces textbooks completely", "It costs less than self-study"}, "Members motivate each other to stay consistent",
                "Bài đọc nhấn mạnh: 'knowing your peers expect you to show up keeps your motivation steady.'",
                excerpt: "Self-study gives learners flexibility, yet many people lose focus after the first two weeks. Joining a small study group solves this problem: knowing your peers expect you to show up keeps your motivation steady and makes difficult grammar topics easier to discuss."),
            Q(e.Id, 5, ExamSkillSection.Reading, "Read the review. How did the writer feel about the hotel?",
                new[]{"Completely disappointed with everything", "Impressed by the location and staff, despite small rooms", "Angry about the breakfast quality", "Unhappy with the Wi-Fi speed"}, "Impressed by the location and staff, despite small rooms",
                "Tác giả khen vị trí & nhân viên thân thiện dù phòng hơi nhỏ ('Even though the rooms were compact...').",
                excerpt: "Even though the rooms were compact, the hotel's central location near the station and the remarkably helpful staff made our stay truly enjoyable. The fresh breakfast buffet was an added bonus."),
            Q(e.Id, 6, ExamSkillSection.Writing, "Sentence transformation (PET Writing): 'It's a pity I don't live closer to the beach.' → 'I wish ___.'",
                new[]{"I live closer to the beach", "I lived closer to the beach", "I will live closer to the beach", "I have lived closer to the beach"}, "I lived closer to the beach",
                "Câu ước không có thật ở hiện tại: 'wish + S + V2/ed' → 'I wish I lived...'."),
            Q(e.Id, 7, ExamSkillSection.Writing, "Choose the best conditional sentence (Type 2):",
                new[]{"If I would have more time, I learn German.", "If I had more time, I would learn German.", "If I have more time, I would learn German.", "If I had more time, I will learn German."}, "If I had more time, I would learn German.",
                "Câu điều kiện loại 2 giả định ở hiện tại: If + S + V2/ed, S + would + V(nguyên mẫu).")
        };
        return e;
    }

    private static Exam BuildB2()
    {
        var e = new Exam
        {
            LanguageCode = "en", LevelTag = "B2", ExamType = "IELTS 6.5 / Cambridge B2 First · Quốc tế",
            Title = "IELTS 6.5 & Cambridge B2 First (FCE) — Đề chuẩn Quốc tế",
            Description = "Chuẩn IELTS Academic & FCE B2: Nghe bài giảng ngắn, Use of English (Collocations & Word Formation), Đọc hiểu True/False/Not Given và Viết luận.",
            DurationMinutes = 20, PassScorePercent = 70, XpReward = 130
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "Listen to the environmental report. What measure reduced urban temperatures the most?",
                new[]{"Building taller glass towers", "Expanding tree canopies and rooftop gardens", "Banning all bicycles", "Increasing highway lanes"}, "Expanding tree canopies and rooftop gardens",
                "Bản tin nhấn mạnh: 'expanding urban tree canopies and rooftop gardens lowered peak summer street temperatures by up to three degrees.'",
                audio: "In a five-year study across twelve European cities, researchers found that expanding urban tree canopies and rooftop gardens lowered peak summer street temperatures by up to three degrees Celsius."),
            Q(e.Id, 1, ExamSkillSection.Listening, "Listen to the university advisor. What should applicants submit before March 15?",
                new[]{"Only a passport copy", "Both their personal statement and two academic references", "Their flight tickets", "A housing deposit"}, "Both their personal statement and two academic references",
                "Cố vấn nhắc nộp cả 'personal statement and two academic references before March fifteenth.'",
                audio: "To be considered for the autumn scholarship, please ensure you upload both your personal statement and two academic references before March fifteenth. Late files cannot be reviewed."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "Use of English (Collocation): 'Governments must take decisive steps to ___ the risks of coastal flooding.'",
                new[]{"mitigate", "fabricate", "hesitate", "fluctuate"}, "mitigate",
                "'mitigate risks' (giảm nhẹ rủi ro) là collocation học thuật chuẩn B2/IELTS."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "Use of English (Word Formation): 'Consistent daily practice leads to remarkable ___ in spoken fluency.'",
                new[]{"improve", "improved", "improvement", "improvingly"}, "improvement",
                "Sau tính từ 'remarkable' cần một Danh từ → 'improvement' (sự tiến bộ)."),
            Q(e.Id, 4, ExamSkillSection.Reading, "IELTS Reading (TRUE / FALSE / NOT GIVEN): Statement: 'Remote work eliminated the need for clear team communication.'",
                new[]{"TRUE", "FALSE", "NOT GIVEN", "Cannot be determined from grammar"}, "FALSE",
                "Đoạn văn khẳng định ngược lại: 'it made structured, written communication even more essential than before' → FALSE.",
                excerpt: "While remote work acted as a catalyst for flexible schedules and reduced commuting stress, it did not make teamwork effortless. On the contrary, distributed teams quickly discovered that remote work made structured, written communication even more essential than before."),
            Q(e.Id, 5, ExamSkillSection.Reading, "According to the passage above, what was ONE benefit of remote work?",
                new[]{"Higher office rent", "Reduced commuting stress", "Eliminating written reports", "Mandatory overtime"}, "Reduced commuting stress",
                "Câu đầu đề cập trực tiếp: 'flexible schedules and reduced commuting stress'."),
            Q(e.Id, 6, ExamSkillSection.Writing, "IELTS Task 2 Cohesion: Which sentence uses 'Despite' grammatically correctly?",
                new[]{"Despite it is expensive, renewable energy is vital.", "Despite the high initial cost, renewable energy offers long-term savings.", "Despite of the high cost, solar power grows.", "Despite that costs are high, we invest."}, "Despite the high initial cost, renewable energy offers long-term savings.",
                "'Despite' đi thẳng với cụm danh từ ('the high initial cost'), không có 'of' và không đi với mệnh đề S+V."),
            Q(e.Id, 7, ExamSkillSection.Writing, "Choose the correct Passive Reporting structure (FCE B2): 'People believe that bilingualism delays cognitive decline.'",
                new[]{"Bilingualism is believed to delay cognitive decline.", "Bilingualism believes to delay cognitive decline.", "Bilingualism is believing to delay cognitive decline.", "It believes that bilingualism delays cognitive decline."}, "Bilingualism is believed to delay cognitive decline.",
                "Cấu trúc bị động khách quan chuẩn B2: 'S + is believed + to + V(nguyên mẫu)'.")
        };
        return e;
    }

    private static Exam BuildC1()
    {
        var e = new Exam
        {
            LanguageCode = "en", LevelTag = "C1", ExamType = "IELTS 8.0 / Cambridge C1 Advanced · Quốc tế",
            Title = "IELTS 8.0 & Cambridge C1 Advanced (CAE) — Đề chuẩn Quốc tế",
            Description = "Chuẩn CAE C1 & IELTS Band 8.0+: Suy luận bài giảng, Lexical Cloze học thuật, Đảo ngữ C1 và Đọc hiểu tư duy phản biện.",
            DurationMinutes = 22, PassScorePercent = 75, XpReward = 145
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "Listen to the cognitive scientist. What is her primary critique of passive rereading?",
                new[]{"It takes too little time", "It creates an illusion of mastery without strengthening recall", "It only works for children", "It requires expensive software"}, "It creates an illusion of mastery without strengthening recall",
                "Nhà khoa học giải thích: 'highlighting and rereading foster an illusion of fluency while barely engaging active retrieval pathways.'",
                audio: "A common trap among ambitious students is passive review. Highlighting and rereading foster an illusion of fluency while barely engaging active retrieval pathways. Testing yourself before you feel ready is what truly consolidates memory."),
            Q(e.Id, 1, ExamSkillSection.Listening, "Listen to the economics panelist. Why does he advocate a 'pragmatic' policy?",
                new[]{"To avoid all regulation", "Because incremental, measurable steps outperform idealistic overhauls", "Because budgets are unlimited", "To delay transition by a decade"}, "Because incremental, measurable steps outperform idealistic overhauls",
                "Diễn giả nhấn mạnh: 'incremental, measurable steps consistently outperform sweeping idealistic overhauls.'",
                audio: "Rather than promising sweeping idealistic overhauls that stall in parliament, policymakers should adopt a pragmatic framework where incremental, measurable steps consistently deliver results."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "CAE Lexical Cloze: 'Independent clinical trials failed to ___ the manufacturer's bold claims.'",
                new[]{"corroborate", "deteriorate", "proliferate", "fluctuate"}, "corroborate",
                "'corroborate claims/evidence' (củng cố, xác nhận bằng chứng cứ) là từ vựng học thuật trọng tâm C1."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "Choose the precise C1 inversion structure: '___ had the new policy been announced than public debate erupted.'",
                new[]{"Hardly", "No sooner", "Scarcely", "Not only"}, "No sooner",
                "Cấu trúc đảo ngữ cố định C1: 'No sooner + had + S + V3 + THAN ...' (còn Hardly/Scarcely đi với 'when')."),
            Q(e.Id, 4, ExamSkillSection.Reading, "Read the academic excerpt. What does the author imply about algorithmic translation?",
                new[]{"It will immediately make human language learning obsolete", "It excels at literal transfer yet misses subtle cultural resonance", "It cannot translate technical manuals", "It slows down global commerce"}, "It excels at literal transfer yet misses subtle cultural resonance",
                "Đoạn văn nêu rõ: 'transmits literal propositions effortlessly, yet often flattens cultural nuance and interpersonal trust.'",
                excerpt: "Neural translation engines have become ubiquitous in international business, transmitting literal propositions with unprecedented speed. Nevertheless, seasoned negotiators note that automated translation often flattens cultural nuance, irony, and the subtle rapport built only by speaking a partner's tongue."),
            Q(e.Id, 5, ExamSkillSection.Reading, "In the excerpt above, the word 'flattens' is used metaphorically to mean:",
                new[]{"Compresses file sizes", "Strips away depth and subtle emotional layers", "Improves grammatical accuracy", "Translates faster"}, "Strips away depth and subtle emotional layers",
                "'flatten nuance' = làm phẳng đi / đánh mất chiều sâu và sắc thái tinh tế."),
            Q(e.Id, 6, ExamSkillSection.Writing, "Academic Hedging (IELTS 8.0): Which sentence maintains the most objective academic tone?",
                new[]{"Everyone knows social media obviously ruins teenagers' attention.", "Empirical evidence suggests that excessive screen exposure may impair sustained attention.", "Social media is 100% the worst thing ever invented.", "Clearly, phones always destroy every student's grades."}, "Empirical evidence suggests that excessive screen exposure may impair sustained attention.",
                "Văn phong học thuật C1 tránh tuyệt đối hóa ('always', '100%'), dùng hedging ('Empirical evidence suggests... may impair...')."),
            Q(e.Id, 7, ExamSkillSection.Writing, "Choose the grammatically flawless C1 participle clause:",
                new[]{"Having reviewed the quarterly data, several discrepancies were noticed by the board.", "Having reviewed the quarterly data, the board identified several discrepancies.", "Reviewed the quarterly data, the board noticing discrepancies.", "After reviewing the data, discrepancies identified the board."}, "Having reviewed the quarterly data, the board identified several discrepancies.",
                "Mệnh đề phân từ hoàn thành ('Having reviewed...') phải có cùng chủ ngữ thực hiện hành động ở mệnh đề chính ('the board').")
        };
        return e;
    }

    private static Exam BuildC2()
    {
        var e = new Exam
        {
            LanguageCode = "en", LevelTag = "C2", ExamType = "Cambridge C2 Proficiency (CPE) · Quốc tế",
            Title = "Cambridge C2 Proficiency (CPE) — Đề thi Bậc Thầy Quốc tế",
            Description = "Chuẩn CPE C2 / IELTS 9.0: Phân tích sắc thái ẩn ý, Ngữ pháp đảo ngữ điều kiện, Idioms tinh tế và Đọc hiểu bình luận chuyên sâu.",
            DurationMinutes = 25, PassScorePercent = 75, XpReward = 160
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "Listen to the literary critic. What is her subtle criticism of the bestselling novel?",
                new[]{"Its vocabulary is too simple", "Its ornate prose conceals a lack of emotional authenticity", "It is too short to be published", "Its ending is historically inaccurate"}, "Its ornate prose conceals a lack of emotional authenticity",
                "Nhà phê bình nhận xét: 'beneath the dazzling verbal fireworks lies a strangely hollow emotional core.'",
                audio: "One cannot help admiring the author's command of rhythm and metaphor; yet beneath the dazzling verbal fireworks lies a strangely hollow emotional core that leaves the reader impressed rather than moved."),
            Q(e.Id, 1, ExamSkillSection.Listening, "Listen to the historian. What does he mean by calling the treaty 'a Pyrrhic diplomatic triumph'?",
                new[]{"A victory achieved at such heavy cost that it undermined future stability", "A secret agreement signed at night", "A unanimous peace celebrated for centuries", "A minor local trade pact"}, "A victory achieved at such heavy cost that it undermined future stability",
                "'Pyrrhic triumph/victory' = chiến thắng phải trả giá quá đắt đến mức gây hại ngược về lâu dài.",
                audio: "At the time, newspapers hailed the accord as a masterstroke. In hindsight, however, it proved a Pyrrhic diplomatic triumph whose punitive clauses sowed the seeds of the next crisis."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "CPE Use of English: '___ it not for her meticulous archival work, the manuscript would have been lost forever.'",
                new[]{"Was", "Were", "Had", "Should"}, "Were",
                "Đảo ngữ điều kiện loại 2 trang trọng C2: 'Were it not for + N' (= If it were not for...)."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "Choose the exact C2 verb: 'Excessive legalese often serves only to ___ straightforward obligations.'",
                new[]{"ameliorate", "obfuscate", "corroborate", "vindicate"}, "obfuscate",
                "'obfuscate' = cố tình làm rối rắm, che mờ ý nghĩa đơn giản."),
            Q(e.Id, 4, ExamSkillSection.Reading, "Read the editorial excerpt. Which statement best captures the writer's thesis?",
                new[]{"Ephemeral viral trends deserve permanent museum archives", "True intellectual mastery resists instant gratification and thrives on deliberate friction", "Speed reading eliminates the need for critical reflection", "Modern readers have superior focus compared to past centuries"}, "True intellectual mastery resists instant gratification and thrives on deliberate friction",
                "Đoạn xã luận khẳng định: 'durable comprehension is forged through deliberate friction, not frictionless consumption.'",
                excerpt: "In an era engineered for frictionless consumption, we mistakenly equate effortless skimming with genuine understanding. Yet durable comprehension is forged through deliberate friction—the slow, sometimes recalcitrant labor of wrestling with an unfamiliar syntax until it yields its architecture."),
            Q(e.Id, 5, ExamSkillSection.Reading, "In this passage, 'recalcitrant' most closely conveys the idea of material that is:",
                new[]{"Effortlessly memorized", "Stubbornly resistant to quick comprehension", "Outdated and irrelevant", "Humorous and lighthearted"}, "Stubbornly resistant to quick comprehension",
                "'recalcitrant' = ngoan cố, kháng cự, đòi hỏi nỗ lực bền bỉ mới chinh phục được."),
            Q(e.Id, 6, ExamSkillSection.Writing, "Choose the sentence demonstrating flawless C2 stylistic precision:",
                new[]{"Seldom have linguistic shifts occurred with such startling velocity.", "Seldom linguistic shifts have occurred with startling velocity.", "Seldom did linguistic shifts occurred so fastly.", "Seldom have occurred linguistic shifts so velocity."}, "Seldom have linguistic shifts occurred with such startling velocity.",
                "Trạng từ phủ định đứng đầu câu ('Seldom') bắt buộc đảo trợ động từ lên trước chủ ngữ: 'Seldom have + S + V3'."),
            Q(e.Id, 7, ExamSkillSection.Writing, "Select the most natural C2 idiomatic completion: 'The committee refused to ___ when pressed on the budget shortfall.'",
                new[]{"equivocate", "magnanimous", "ephemeral", "serendipity"}, "equivocate",
                "'refuse to equivocate' (từ chối nói nước đôi/lấp lửng) — đúng từ loại động từ sau 'to'.")
        };
        return e;
    }
}
