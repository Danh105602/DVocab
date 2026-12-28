using System.Text.Json;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;

namespace DVocab.Infrastructure.Persistence.SeedData.Exams;

public static class ChineseExams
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
        BuildHsk1(), BuildHsk2(), BuildHsk3(), BuildHsk4(), BuildHsk5(), BuildHsk6()
    };

    private static Exam BuildHsk1()
    {
        var e = new Exam
        {
            LanguageCode = "zh", LevelTag = "HSK 1", ExamType = "HSK 1 Chuẩn Hanban · Quốc tế",
            Title = "HSK 1 Quốc tế (一级) — Đề thi Chuẩn Hanban / CTI",
            Description = "Chuẩn cấu trúc HSK 1 quốc tế: 听力 (Hội thoại 2 lượt hỏi giờ/địa điểm/giá), 词汇语法 (Lượng từ & Trợ từ), 阅读 (Đọc hiểu ngắn) và 书写 cơ bản.",
            DurationMinutes = 15, PassScorePercent = 60, XpReward = 90
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "听力 (Nghe hội thoại HSK 1): 他们现在几点去学校？ (Họ đi trường lúc mấy giờ?)",
                new[]{"七点 (7:00)", "八点 (8:00)", "九点 (9:00)", "十点 (10:00)"}, "八点 (8:00)",
                "Hội thoại: '现在七点半了，我们八点去学校吧。' (Bây giờ 7h30 rồi, chúng ta 8h đi trường nhé).",
                audio: "现在七点半了，我们八点去学校吧。好的，没问题。"),
            Q(e.Id, 1, ExamSkillSection.Listening, "听力 (Nghe hội thoại HSK 1): 女的想喝什么？ (Người nữ muốn uống gì?)",
                new[]{"热茶 (Trà nóng)", "冰咖啡 (Cà phê đá)", "牛奶 (Sữa)", "果汁 (Nước ép)"}, "热茶 (Trà nóng)",
                "Người nữ nói: '外面很冷，我想喝一杯热茶。' (Bên ngoài rất lạnh, tôi muốn uống 1 ly trà nóng).",
                audio: "你想喝咖啡还是茶？外面很冷，我想喝一杯热茶，谢谢。"),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "选词填空 (Lượng từ chuẩn HSK 1): 桌子上有一___汉语书。",
                new[]{"个 (gè)", "本 (běn)", "杯 (bēi)", "岁 (suì)"}, "本 (běn)",
                "Lượng từ cho sách vở (书) luôn dùng 本 (běn): 一本汉语书."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "选词填空 (Ngữ pháp HSK 1): 明天是星期日，我___去工作。",
                new[]{"没 (méi)", "不 (bù)", "吗 (ma)", "呢 (ne)"}, "不 (bù)",
                "Phủ định hành động ở tương lai hoặc thói quen dùng 不 (bù): 明天我不去工作."),
            Q(e.Id, 4, ExamSkillSection.Reading, "阅读理解 (HSK 1): 问：王老师在哪里工作？ (Cô Vương làm việc ở đâu?)",
                new[]{"医院 (Bệnh viện)", "学校 (Trường học)", "饭店 (Nhà hàng)", "火车站 (Ga tàu)"}, "学校 (Trường học)",
                "Đoạn văn nêu rõ: '她在北京的一所学校教汉语' (Cô dạy tiếng Trung tại một trường học ở Bắc Kinh).",
                excerpt: "王老师是我的汉语老师。她今年三十岁，在北京的一所学校教汉语。她的学生都很喜欢她。"),
            Q(e.Id, 5, ExamSkillSection.Reading, "阅读判断: 根据上面短文，王老师的学生喜不喜欢她？",
                new[]{"很喜欢她", "不太喜欢她", "不认识她", "文章没说"}, "很喜欢她",
                "Câu cuối: '她的学生都很喜欢她' (Học sinh của cô đều rất thích cô)."),
            Q(e.Id, 6, ExamSkillSection.Writing, "选择正确句子 (Trật tự câu chuẩn HSK 1):",
                new[]{"我学习在学校汉语。", "我在学校学习汉语。", "在学校学习我汉语。", "汉语我学习在学校。"}, "我在学校学习汉语。",
                "Trật tự vàng tiếng Trung: Chủ ngữ (我) + Địa điểm (在学校) + Động từ (学习) + Tân ngữ (汉语)."),
            Q(e.Id, 7, ExamSkillSection.Writing, "对话搭配: A: 谢谢你帮我买书！ → B nên trả lời thế nào chuẩn HSK 1?",
                new[]{"对不起。", "不客气！", "再见。", "我不知道。"}, "不客气！",
                "'不客气！' (Bù kèqi — Không có gì!) là câu đáp lại lời cảm ơn chuẩn HSK 1.")
        };
        return e;
    }

    private static Exam BuildHsk2()
    {
        var e = new Exam
        {
            LanguageCode = "zh", LevelTag = "HSK 2", ExamType = "HSK 2 Chuẩn Hanban · Quốc tế",
            Title = "HSK 2 Quốc tế (二级) — Đề thi Chuẩn Hanban / CTI",
            Description = "Chuẩn cấu trúc HSK 2: 听力 hội thoại giao thông & kế hoạch, ngữ pháp câu chữ 比 / 虽然...但是... / 已经...了, 阅读 & 书写.",
            DurationMinutes = 18, PassScorePercent = 60, XpReward = 100
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "听力 (HSK 2): 男的今天为什么坐地铁上班？ (Tại sao người nam đi làm bằng tàu điện ngầm?)",
                new[]{"因为今天下雨，路上堵车", "因为他喜欢走路", "因为他要去机场", "因为公司放假"}, "因为今天下雨，路上堵车",
                "Đoạn nghe: '今天下雨，开车太堵了，所以我坐地铁去公司。'",
                audio: "你今天怎么没开车？今天下雨，路上太堵了，坐地铁比开车快得多。"),
            Q(e.Id, 1, ExamSkillSection.Listening, "听力 (HSK 2): 他们打算周末去做什么？",
                new[]{"在家睡觉", "去公园跑步和喝咖啡", "去医院看病", "去买手机"}, "去公园跑步和喝咖啡",
                "Hội thoại: '周末天气很好，我们早上先去公园跑步，然后一起喝咖啡吧！'",
                audio: "周末天气预报说是晴天，我们早上先去公园跑步，然后去旁边的咖啡馆坐坐吧！太好了！"),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "语法填空 (Câu so sánh 比 chuẩn HSK 2): 今天的天气___昨天冷一点儿。",
                new[]{"比 (bǐ)", "和 (hé)", "从 (cóng)", "向 (xiàng)"}, "比 (bǐ)",
                "Cấu trúc so sánh hơn HSK 2: A + 比 + B + Tính từ + 一点儿 (Hôm nay lạnh hơn hôm qua một chút)."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "语法填空 (Liên từ HSK 2): ___学汉字有点儿难，___我觉得很有意思。",
                new[]{"因为 ... 所以 ...", "虽然 ... 但是 ...", "如果 ... 就 ...", "不但 ... 而且 ..."}, "虽然 ... 但是 ...",
                "Hai vế đối lập (hơi khó ↔ rất thú vị) dùng cặp liên từ '虽然...但是...' (Tuy... nhưng...)."),
            Q(e.Id, 4, ExamSkillSection.Reading, "阅读理解 (HSK 2): 小李每天早上做什么运动？",
                new[]{"游泳 (Bơi lội)", "跑步 (Chạy bộ)", "踢足球 (Đá bóng)", "打篮球 (Bóng rổ)"}, "跑步 (Chạy bộ)",
                "Bài đọc ghi: '他每天早上六点起床，去公园跑步三十分钟。'",
                excerpt: "小李以前很少运动，经常觉得累。从上个月开始，他每天早上六点起床，去公园跑步三十分钟。现在他的身体比以前好多了。"),
            Q(e.Id, 5, ExamSkillSection.Reading, "根据短文，小李现在的身体怎么样？",
                new[]{"经常生病", "比以前好多了", "还是觉得很累", "没有变化"}, "比以前好多了",
                "Câu cuối: '现在他的身体比以前好多了' (Tốt hơn trước nhiều rồi)."),
            Q(e.Id, 6, ExamSkillSection.Writing, "补语语法 (Bổ ngữ trạng thái 得 chuẩn HSK 2): 她汉语说___非常流利。",
                new[]{"的 (de)", "地 (de)", "得 (de)", "了 (le)"}, "得 (de)",
                "Đứng sau động từ (说) để nối với bổ ngữ đánh giá mức độ (非常流利) bắt buộc dùng 得 (de)."),
            Q(e.Id, 7, ExamSkillSection.Writing, "选择正确句子 (Cấu trúc 已经...了):",
                new[]{"我已经准备好了参加考试。", "我已经了准备好参加考试。", "我准备已经好了考试。", "已经我准备考试了。"}, "我已经准备好了参加考试。",
                "Phó từ '已经' đứng trước động từ '准备好' và kết hợp trợ từ '了'.")
        };
        return e;
    }

    private static Exam BuildHsk3()
    {
        var e = new Exam
        {
            LanguageCode = "zh", LevelTag = "HSK 3", ExamType = "HSK 3 Chuẩn Hanban · Quốc tế",
            Title = "HSK 3 Quốc tế (三级) — Đề thi Chuẩn Hanban / CTI",
            Description = "Chuẩn cấu trúc HSK 3 quốc tế: 听力 hội thoại 3 lượt, 选词填空, 阅读 suy luận và 书写 连词成句 (Sắp xếp câu chữ 把 / 越...越...).",
            DurationMinutes = 20, PassScorePercent = 65, XpReward = 115
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "听力 (HSK 3): 关于这次HSK考试，男的觉得怎么样？",
                new[]{"听力很难，阅读很简单", "比想象中简单，准备得很充分", "完全没听懂", "忘记带护照了"}, "比想象中简单，准备得很充分",
                "Người nam nói: '其实比我想象中简单多了，因为我每天都用间隔重复法复习。'",
                audio: "你刚考完HSK三级，感觉怎么样？其实比我想象中简单多了，因为我这几个月每天都坚持复习生词和听力。"),
            Q(e.Id, 1, ExamSkillSection.Listening, "听力 (HSK 3): 这家图书馆有什么特点？",
                new[]{"离地铁很远", "环境安静，而且周末也开门", "只有英文书", "需要买门票"}, "环境安静，而且周末也开门",
                "Đoạn nghe: '新开的图书馆环境非常安静，而且周末也照常开门。'",
                audio: "我家附近新开了一家图书馆，环境非常安静，座位很多，而且周末也照常开门，我决定以后每周六都去那儿复习。"),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "选词填空 (HSK 3): 经过半年的努力，他___顺利通过了三级考试。",
                new[]{"终于 (cuối cùng cũng)", "刚才 (vừa mới)", "马上 (lập tức)", "从来 (từ trước tới giờ)"}, "终于 (cuối cùng cũng)",
                "'终于' biểu thị kết quả đạt được sau quá trình nỗ lực lâu dài (经过半年的努力)."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "语法填空 (Cấu trúc 越来越 / 越...越...): 你每天练习口语，发音就会___标准。",
                new[]{"越来越", "一边...一边", "除了...以外", "先...再"}, "越来越",
                "'越来越 + Tính từ' = càng ngày càng chuẩn (越来越标准)."),
            Q(e.Id, 4, ExamSkillSection.Reading, "阅读理解 (HSK 3): 作者为什么建议大家加入学习小组？",
                new[]{"因为不用背单词了", "因为可以互相鼓励、养成好习惯", "因为可以免费旅游", "因为老师要求"}, "因为可以互相鼓励、养成好习惯",
                "Đoạn văn nêu: '和朋友互相鼓励，能帮助你养成每天复习的好习惯。'",
                excerpt: "一个人学外语的时候，遇到困难很容易放弃。如果你加入一个学习小组，和志同道合的朋友互相鼓励、分享词表，就能更轻松地养成每天复习的好习惯。"),
            Q(e.Id, 5, ExamSkillSection.Reading, "根据短文，一个人学外语最大的缺点是什么？",
                new[]{"花钱太多", "遇到困难容易放弃", "没有教材", "时间太长"}, "遇到困难容易放弃",
                "Câu đầu: '遇到困难很容易放弃' (gặp khó khăn rất dễ bỏ cuộc)."),
            Q(e.Id, 6, ExamSkillSection.Writing, "书写 · 连词成句 (Sắp xếp câu chữ 把 chuẩn HSK 3): [把] [我] [今天的生词] [复习完了]",
                new[]{"我把今天的生词复习完了。", "把今天的生词我复习完了。", "我复习完了把今天的生词。", "今天的生词把我复习完了。"}, "我把今天的生词复习完了。",
                "Cấu trúc câu chữ 把 chuẩn HSK 3: Chủ ngữ (我) + 把 + Tân ngữ (今天的生词) + Động từ + Bổ ngữ kết quả (复习完了)."),
            Q(e.Id, 7, ExamSkillSection.Writing, "书写 · 连词成句 (HSK 3): [越] [他] [中文] [说得] [越流利]",
                new[]{"他中文说得越来越流利。", "他越说得中文越流利。", "中文他越说得流利越。", "他流利越说得越中文。"}, "他中文说得越来越流利。",
                "Đúng trật tự chủ đề–vị ngữ + bổ ngữ trạng thái: '他中文说得越来越流利。'")
        };
        return e;
    }

    private static Exam BuildHsk4()
    {
        var e = new Exam
        {
            LanguageCode = "zh", LevelTag = "HSK 4", ExamType = "HSK 4 Chuẩn Hanban · Quốc tế",
            Title = "HSK 4 Quốc tế (四级) — Đề thi Chuẩn Hanban / CTI",
            Description = "Chuẩn HSK 4 quốc tế: 听力 suy luận, 选词填空 (不仅...而且 / 既然...就), 排列顺序 A-B-C (sắp xếp đoạn văn chuẩn HSK 4) và 阅读.",
            DurationMinutes = 20, PassScorePercent = 65, XpReward = 130
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "听力 (HSK 4): 女的对新工作最满意哪一点？",
                new[]{"离家非常近", "团队交流氛围好，能积累丰富经验", "每天只工作三小时", "不需要开会"}, "团队交流氛围好，能积累丰富经验",
                "Người nữ nói: '最让我满意的是团队交流氛围特别好，能积累很多国际项目经验。'",
                audio: "你换到新公司一个月了，适应得怎么样？虽然工作节奏有点快，但最让我满意的是团队交流氛围特别好，能积累很多国际项目经验。"),
            Q(e.Id, 1, ExamSkillSection.Listening, "听力 (HSK 4): 这段话主要想告诉我们什么？",
                new[]{"学习只需要天赋", "制定合理计划并坚持执行，效率才会高", "熬夜学习效果最好", "不要参加模拟考试"}, "制定合理计划并坚持执行，效率才会高",
                "Đoạn nghe nhấn mạnh lập kế hoạch hợp lý và kiên trì thực hiện sẽ nâng cao hiệu suất.",
                audio: "很多人总觉得时间不够用，其实问题往往不在时间少，而在于缺少计划。只要提前合理安排任务并坚持执行，学习效率自然会大大提高。"),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "选词填空 (HSK 4): ___你已经决定参加四级考试，___应该从今天开始认真准备。",
                new[]{"既然 ... 就 ...", "即使 ... 也 ...", "无论 ... 都 ...", "尽管 ... 可是 ..."}, "既然 ... 就 ...",
                "'既然...就...' (Đã... thì...) đưa ra kết luận/khuyên nhủ dựa trên sự thật đã xác định."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "选词填空 (HSK 4): 手机移动支付___节省了时间，___让日常购物变得十分方便。",
                new[]{"不仅 ... 而且 ...", "与其 ... 不如 ...", "只有 ... 才 ...", "宁可 ... 也不 ..."}, "不仅 ... 而且 ...",
                "Quan hệ tăng tiến giữa 2 ưu điểm dùng '不仅...而且...' (Không những... mà còn...)."),
            Q(e.Id, 4, ExamSkillSection.Reading, "阅读 · 排列顺序 (Sắp xếp 3 câu chuẩn HSK 4): Chọn thứ tự logic đúng nhất:",
                new[]{"C - A - B", "A - C - B", "B - A - C", "C - B - A"}, "C - A - B",
                "C mở đầu đặt vấn đề ('Nhiều người sợ viết chữ Hán') → A chuyển ý ('Thật ra nắm bộ thủ & bút thuận sẽ dễ nhớ') → B kết quả ('Vì vậy kiên trì viết vài chữ mỗi ngày sẽ tiến bộ rõ').",
                excerpt: "A. 其实，只要掌握了常用部首和基本笔顺规律，汉字并没有那么难记。\nB. 因此，每天坚持练习写几个生字，几个月后就会看到明显进步。\nC. 很多刚开始学中文的留学生，一看到复杂的汉字就感到头疼。"),
            Q(e.Id, 5, ExamSkillSection.Reading, "阅读理解 (HSK 4): 根据短文，作者认为真正的“经验”来自哪里？",
                new[]{"只看别人的笔记", "亲身实践与不断总结反思", "害怕犯错", "运气"}, "亲身实践与不断总结反思",
                "Đoạn văn nêu rõ: '真正的经验不仅来自成功的喜悦，更来自亲身实践后的认真总结。'",
                excerpt: "在职场和学习中，我们常常羡慕那些经验丰富的人。但真正的经验不仅来自成功的喜悦，更来自亲身实践后的认真总结。每一次勇敢面对失误，都是成长的阶梯。"),
            Q(e.Id, 6, ExamSkillSection.Writing, "书写语法 (HSK 4): Chọn câu dùng đúng cấu trúc '无论...都...':",
                new[]{"无论天气多么冷，他每天早上都坚持锻炼。", "无论天气冷，但是他都锻炼。", "他无论天气冷，就坚持锻炼。", "因为无论天气冷，他都锻炼。"}, "无论天气多么冷，他每天早上都坚持锻炼。",
                "'无论' (Bất kể...) bắt buộc phối hợp với '都' (đều) và không đi kèm '但是'."),
            Q(e.Id, 7, ExamSkillSection.Writing, "选词准确 (HSK 4): '她对这个项目的每一个细节都非常___。'",
                new[]{"负责 (có trách nhiệm)", "方便 (thuận tiện)", "热闹 (náo nhiệt)", "紧张 (căng thẳng)"}, "负责 (có trách nhiệm)",
                "Cấu trúc chuẩn HSK 4: '对...负责' (chịu trách nhiệm / tận tâm với...).")
        };
        return e;
    }

    private static Exam BuildHsk5()
    {
        var e = new Exam
        {
            LanguageCode = "zh", LevelTag = "HSK 5", ExamType = "HSK 5 Chuẩn Hanban · Quốc tế",
            Title = "HSK 5 Quốc tế (五级) — Đề thi Chuẩn Hanban / CTI",
            Description = "Chuẩn HSK 5 (điều kiện học bổng Đại học Trung Quốc): 听力 bản tin kinh tế-giáo dục, 完形填空 văn viết, 阅读 suy luận báo chí & 书写.",
            DurationMinutes = 22, PassScorePercent = 70, XpReward = 145
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "听力 (HSK 5 访谈): 专家认为AI语音评测最大的价值是什么？",
                new[]{"完全取代人类教师", "让学习者随时获得客观、即时的发音反馈", "减少词汇学习量", "只适用于儿童"}, "让学习者随时获得客观、即时的发音反馈",
                "Chuyên gia nhấn mạnh giá trị lớn nhất là phản hồi phát âm khách quan, tức thì mọi lúc.",
                audio: "在传统课堂上，老师很难逐一纠正几十名学生的声调偏差。而AI语音评测技术的创新之处在于，它能让每位学习者随时获得客观、即时的发音反馈，从而迅速克服开口恐惧。"),
            Q(e.Id, 1, ExamSkillSection.Listening, "听力 (HSK 5 新闻): 根据报道，近年来全球学习者呈现什么趋势？",
                new[]{"越来越依赖死记硬背", "倾向于利用碎片化时间结合游戏化打卡学习", "不再重视听力训练", "只读纸质词典"}, "倾向于利用碎片化时间结合游戏化打卡学习",
                "Bản tin nêu rõ xu thế tận dụng thời gian mảnh vụn kết hợp cơ chế giữ chuỗi streak.",
                audio: "最新教育报告显示，当代年轻学习者更倾向于利用通勤等碎片化时间，借助游戏化打卡和科学复习曲线来维持长期学习动力，这一趋势正重塑在线教育行业。"),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "完形填空 (HSK 5): 只有深入___不同国家的文化背景，才能准确理解词汇背后的细微含义。",
                new[]{"体会 (cảm nhận sâu sắc)", "克服 (khắc phục)", "珍惜 (trân trọng)", "激励 (khích lệ)"}, "体会 (cảm nhận sâu sắc)",
                "'体会 + 文化背景/细微含义' (thấm thía, cảm nhận sâu sắc) chuẩn kết hợp từ HSK 5."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "完形填空 (HSK 5): 撰写学术论文时，各段落之间的论证___必须严密清晰。",
                new[]{"逻辑 (logic)", "趋势 (xu thế)", "效率 (hiệu suất)", "习惯 (thói quen)"}, "逻辑 (logic)",
                "'论证逻辑严密' (logic lập luận chặt chẽ) là cụm từ văn viết chuẩn HSK 5."),
            Q(e.Id, 4, ExamSkillSection.Reading, "阅读理解 (HSK 5): 这段文字最适合的标题是？ (Tiêu đề phù hợp nhất cho đoạn văn?)",
                new[]{"如何快速背完一本词典", "掌握汉字笔顺的科学意义", "古代书法的历史起源", "电子设备对视力的影响"}, "掌握汉字笔顺的科学意义",
                "Toàn đoạn xoay quanh ý nghĩa khoa học của việc viết đúng thứ tự nét chữ Hán (nhanh, cân đối, nhớ cấu trúc).",
                excerpt: "不少人误以为在打字时代练习汉字笔顺已无必要。事实上，科学的笔顺规则凝结了千百年来的书写经验：遵循从左到右、从上到下的顺序，不仅能加快书写速度、让字形更加匀称，更能通过肌肉记忆帮助大脑牢固掌握汉字的结构部件。"),
            Q(e.Id, 5, ExamSkillSection.Reading, "根据上文，遵循笔顺规则的好处不包括哪一项？",
                new[]{"加快书写速度", "让字形更匀称", "借助肌肉记忆记住字形结构", "彻底不用学习拼音"}, "彻底不用学习拼音",
                "Đoạn văn nêu 3 lợi ích đầu, KHÔNG hề nói 'không cần học Pinyin'."),
            Q(e.Id, 6, ExamSkillSection.Writing, "书面语表达 (HSK 5): Câu nào sử dụng chuẩn văn phong báo chí/nghị luận nhất?",
                new[]{"综上所述，间隔重复法在提升长期记忆方面具有显著优势。", "反正我觉得那个方法真的超级好用啦！", "间隔重复法好得不得了，大家都用它。", "用这个方法记单词肯定不会忘的吧。"}, "综上所述，间隔重复法在提升长期记忆方面具有显著优势。",
                "'综上所述...具有显著优势' (Tóm lại từ những phân tích trên... có ưu thế nổi bật) là văn phong chuẩn HSK 5."),
            Q(e.Id, 7, ExamSkillSection.Writing, "关联词搭配 (HSK 5): '___面对多么复杂的语言体系，___讲究方法，总能逐步攻克。'",
                new[]{"无论 ... 只要 ...", "既然 ... 所以 ...", "宁可 ... 也不 ...", "与其 ... 不如 ..."}, "无论 ... 只要 ...",
                "'无论... (bất kể...) + 只要... (chỉ cần...)' tạo câu điều kiện đa tầng sắc bén chuẩn HSK 5.")
        };
        return e;
    }

    private static Exam BuildHsk6()
    {
        var e = new Exam
        {
            LanguageCode = "zh", LevelTag = "HSK 6", ExamType = "HSK 6 Chuẩn Hanban · Quốc tế",
            Title = "HSK 6 Quốc tế (六级) — Đề thi Bậc Thầy (语病 · 成语 · 阅读)",
            Description = "Chuẩn cấu trúc HSK 6 quốc tế: 语病 (Tìm câu sai ngữ pháp đặc trưng HSK 6), 选词填空 thành ngữ 4 chữ, 听力 diễn thuyết & 阅读 bình luận chuyên sâu.",
            DurationMinutes = 25, PassScorePercent = 70, XpReward = 160
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "听力 (HSK 6 演讲): 演讲者用“水滴石穿”想强调什么道理？",
                new[]{"石头比水更脆弱", "微小的日常坚持在时间积累下会产生惊人质变", "必须每天学习十小时以上", "学习外语主要依靠短期冲刺"}, "微小的日常坚持在时间积累下会产生惊人质变",
                "Diễn giả nhấn mạnh sự kiên trì nhỏ bé mỗi ngày qua thời gian sẽ tạo biến đổi về chất.",
                audio: "常言道水滴石穿，并非水的力量有多大，而是贵在持之以恒。语言习得亦是如此，看似微小的每日积累，在时间的复利作用下终将引发质的飞跃。"),
            Q(e.Id, 1, ExamSkillSection.Listening, "听力 (HSK 6 评论): 评论员对跨文化交流持什么态度？",
                new[]{"认为文化差异无法沟通", "主张在尊重差异中洞察彼此思维逻辑，实现真正融会贯通", "建议所有语言统一为一种", "认为只需掌握专业术语即可"}, "主张在尊重差异中洞察彼此思维逻辑，实现真正融会贯通",
                "Bình luận viên đề cao việc tôn trọng khác biệt để thấu hiểu tư duy và kết nối thông suốt.",
                audio: "真正的跨文化交流绝非表层的词句互译，而是在尊重彼此差异的前提下，洞察对方语言背后的历史脉络与思维逻辑，最终达到融会贯通的境界。"),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "HSK 6 阅读第一部分 · 找语病 (Tìm câu CÓ LỖI NGỮ PHÁP chuẩn HSK 6):",
                new[]{"通过这次国际交流，使他深刻体会到了多语种的魅力。", "经过半年的系统训练，她的德语口语有了显著提升。", "这本词典对每个词条的词源考证都极为严谨。", "每天坚持阅读原版文章，能潜移默化地培养语感。"}, "通过这次国际交流，使他深刻体会到了多语种的魅力。",
                "Lỗi kinh điển HSK 6 (缺主语 — Thiếu chủ ngữ): dùng đồng thời '通过...' và '使...' khiến cả câu mất chủ ngữ! Sửa đúng: bỏ '通过' hoặc bỏ '使'."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "选词填空 (HSK 6 成语): 语言学习绝非一蹴而就，必须___，先打牢语音与核心词汇基础，再逐步挑战高阶阅读。",
                new[]{"循序渐进 (tuần tự tiến bước)", "半途而废 (bỏ dở giữa chừng)", "画蛇添足 (vẽ rắn thêm chân)", "掩耳盗铃 (bịt tai trộm chuông)"}, "循序渐进 (tuần tự tiến bước)",
                "'循序渐进' khớp tuyệt đối với ngữ cảnh 'xây móng trước rồi nâng bậc dần'."),
            Q(e.Id, 4, ExamSkillSection.Reading, "阅读理解 (HSK 6): 文中“潜移默化”形容的是哪一种现象？",
                new[]{"考前突击背诵带来的短暂记忆", "长期沉浸于母语语境中，语感在不知不觉间自然提升", "严格惩罚拼写错误", "使用机器翻译替代阅读"}, "长期沉浸于母语语境中，语感在不知不觉间自然提升",
                "Đoạn văn dùng '潜移默化' để mô tả quá trình thấm nhuần tự nhiên khi đắm mình trong ngữ cảnh bản xứ.",
                excerpt: "许多高阶学习者都有过类似的顿悟：当他们不再执着于逐字拆解语法，而是每天沉浸于播客、社论与真实对话之中时，原本生涩的表达竟在潜移默化间化为直觉。这种由量变催生的语感韧性，正是迈向六级的关键契机。"),
            Q(e.Id, 5, ExamSkillSection.Reading, "根据短文，作者认为迈向高阶语言能力的关键在于：",
                new[]{"放弃一切词汇复习", "结合长期真实语境沉浸，将知识转化为直觉语感", "只背诵生僻成语", "避免与母语者交谈"}, "结合长期真实语境沉浸，将知识转化为直觉语感",
                "Tác giả khẳng định đắm mình vào ngữ cảnh thực tế giúp biến tri thức thành trực giác ngôn ngữ."),
            Q(e.Id, 6, ExamSkillSection.Writing, "HSK 6 找语病 (Tìm câu SAI ngữ pháp — 搭配不当 / 重复):",
                new[]{"能否保持每日打卡的毅力，是取得优异成绩的关键。", "这份报告详尽分析了全球在线语言教育的发展契机。", "他对语音细节的打磨一向精益求精。", "中华文化博大精深，值得世界各地学者深入研究。"}, "能否保持每日打卡的毅力，是取得优异成绩的关键。",
                "Lỗi kinh điển HSK 6 (两面对一面): vế trước có 2 mặt '能否' (có thể hay không), vế sau chỉ có 1 mặt '取得优异成绩' (đạt thành tích tốt) → không tương xứng!"),
            Q(e.Id, 7, ExamSkillSection.Writing, "精准用词 (HSK 6): '面对科研瓶颈，团队凭借非凡的心理___最终实现了技术突破。'",
                new[]{"韧性 (sự bền bỉ, kiên cường)", "便利 (tiện lợi)", "气氛 (bầu không khí)", "礼貌 (lễ phép)"}, "韧性 (sự bền bỉ, kiên cường)",
                "'心理韧性' (sức bền tâm lý / resilience) là cụm từ học thuật chuẩn HSK 6.")
        };
        return e;
    }
}
