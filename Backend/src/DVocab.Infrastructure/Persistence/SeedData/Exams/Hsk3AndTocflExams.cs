using System.Text.Json;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;

namespace DVocab.Infrastructure.Persistence.SeedData.Exams;

/// <summary>
/// HSK 3.0 Advanced (Band 7–9, ChineseTest.cn) and TOCFL Traditional Chinese
/// (Novice, Band A, Band B, Band C — SC-TOP Taiwan) structured mock exams.
/// </summary>
public static class Hsk3AndTocflExams
{
    private static readonly JsonSerializerOptions JsonOpts = new() { PropertyNamingPolicy = JsonNamingPolicy.CamelCase };
    private static string J(params string[] opts) => JsonSerializer.Serialize(opts, JsonOpts);

    private static ExamQuestion Q(
        Guid examId, int idx, ExamSkillSection sec, string prompt,
        string[] opts, string correct, string expVi,
        string? audio = null, string? excerpt = null, int pts = 10)
        => new()
        {
            ExamId = examId, OrderIndex = idx, Section = sec, Prompt = prompt,
            AudioText = audio, PassageExcerpt = excerpt, OptionsJson = J(opts),
            CorrectAnswer = correct, ExplanationVi = expVi, Points = pts
        };

    public static List<Exam> BuildAll() => new()
    {
        BuildHsk79Set1(),
        BuildHsk79Set2(),
        BuildTocflNovice(),
        BuildTocflBandA(),
        BuildTocflBandB(),
        BuildTocflBandC()
    };

    private static Exam BuildHsk79Set1()
    {
        var e = new Exam
        {
            LanguageCode = "zh",
            LevelTag = "HSK 7-9",
            ExamType = "HSK 3.0 (7–9级) · Bộ 1 (Chuẩn ChineseTest.cn)",
            Title = "HSK 3.0 Cao cấp (7–9级) Mock 01 — Học thuật, Kinh tế & Dịch thuật",
            Description = "Chuẩn cấu trúc HSK 3.0 bậc 7–9 (ChineseTest.cn): 听力 thời sự & tọa đàm chuyên sâu, 词汇成语 phân biệt sắc thái, 阅读 phân tích học thuật và 翻译/书面表达.",
            DurationMinutes = 40,
            PassScorePercent = 70,
            XpReward = 200
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "[HSK 7-9 · 听力] 根据访谈内容，专家认为人工智能对翻译行业最大的影响是什么？",
                new[]{"彻底取代所有人工译员", "促使译员从机械翻译转向跨文化润色与审校", "导致外语学习完全失去意义", "使专业术语翻译变得不再重要"},
                "促使译员从机械翻译转向跨文化润色与审校",
                "Chuyên gia nhận định: AI giúp xử lý phần thô, thúc đẩy biên dịch viên chuyển sang vai trò hiệu đính, tinh chỉnh sắc thái văn hóa sâu (跨文化润色与审校).",
                audio: "很多人担心人工智能会彻底取代翻译人员，但业内专家指出，机器目前仅擅长处理标准化文本，真正的影响在于促使译员从机械翻译转向跨文化润色与审校工作。"),
            Q(e.Id, 1, ExamSkillSection.Listening, "[HSK 7-9 · 听力] 这段经济新闻主要说明了什么现象？",
                new[]{"新能源产业链正在推动区域制造业转型升级", "传统汽车销量翻倍增长", "全球石油储备迅速增加", "物流成本大幅上升"},
                "新能源产业链正在推动区域制造业转型升级",
                "Bản tin kinh tế nhấn mạnh chuỗi cung ứng năng lượng mới (新能源产业链) đang kéo theo sự chuyển đổi nâng cấp ngành sản xuất khu vực.",
                audio: "最新季度统计显示，随着电池研发与智能网联技术的突破，新能源产业链正在强有力地推动整个区域制造业向绿色化、智能化转型升级。"),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "[HSK 7-9 · 成语辨析] 面对瞬息万变的国际市场，企业若不能及时调整战略，就很容易陷入___的被动局面。",
                new[]{"进退维谷 (tiến thoái lưỡng nan)", "锦上添花 (dệt hoa trên gấm)", "喜出望外 (mừng rỡ ngoài sức tưởng tượng)", "门庭若市 (nhà đông như chợ)"},
                "进退维谷 (tiến thoái lưỡng nan)",
                "Ngữ cảnh 'rơi vào thế bị động' cần thành ngữ '进退维谷' (tiến thoái lưỡng nan, tiến không được lùi cũng chẳng xong)."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "[HSK 7-9 · 近义词] 这项历史档案的发现，为研究古代海上丝绸之路提供了___的实证材料。",
                new[]{"无可厚非 (không có gì đáng trách)", "弥足珍贵 (vô cùng quý giá)", "异想天开 (mơ mộng hão huyền)", "微不足道 (nhỏ bé không đáng kể)"},
                "弥足珍贵 (vô cùng quý giá)",
                "'弥足珍贵' (mí zú zhēnguì) mang nghĩa 'vô cùng quý báu', chuyên kết hợp với '实证材料 / 历史文物'."),
            Q(e.Id, 4, ExamSkillSection.Reading, "[HSK 7-9 · 阅读] 根据短文，“数字游民”群体兴起的核心前提条件是什么？",
                new[]{"各地机票全部免费", "远程办公技术成熟与灵活用工制度普及", "传统写字楼全面关闭", "所有行业不再需要团队协作"},
                "远程办公技术成熟与灵活用工制度普及",
                "Đoạn văn chỉ rõ hai tiền đề cốt lõi: công nghệ làm việc từ xa chín muồi (远程办公技术成熟) và cơ chế tuyển dụng linh hoạt phổ cập (灵活用工制度普及).",
                excerpt: "近年来，“数字游民”在全球范围内迅速壮大。依托日益成熟的远程办公技术与不断普及的灵活用工制度，越来越多年轻从业者得以打破地理边界，在旅居不同城市的同时完成高附加值的知识型工作。"),
            Q(e.Id, 5, ExamSkillSection.Reading, "[HSK 7-9 · 病句辨析] 下列哪一个句子没有语病，表达最为规范？",
                new[]{"通过这次深入调研，使团队发现了供应链中的关键瓶颈。", "本次深入调研使团队精准识别了供应链中的关键瓶颈。", "能否保持持续创新，是企业赢得长期竞争优势的唯一决定因素。", "随着城市绿化率的提高，让居民的幸福感显著增强。"},
                "本次深入调研使团队精准识别了供应链中的关键瓶颈。",
                "Câu A và D mắc lỗi thiếu chủ ngữ ('通过...使...', '随着...让...'); câu C mắc lỗi 'một mặt vs hai mặt' ('能否' ↔ '唯一'); chỉ câu B chuẩn mực hoàn toàn."),
            Q(e.Id, 6, ExamSkillSection.Writing, "[HSK 7-9 · 翻译表达] Chọn bản dịch Hán ngữ văn viết chuẩn nhất cho câu: 'Phát triển bền vững không đồng nghĩa với việc hy sinh tăng trưởng kinh tế.'",
                new[]{"可持续发展并不意味着牺牲经济增长。", "可持续发展不是一样吃掉经济增长。", "可持续发展没有意思牺牲经济增长。", "可持续发展不等于让经济长大。"},
                "可持续发展并不意味着牺牲经济增长。",
                "Cấu trúc văn viết HSK 7–9 chuẩn mực: '并不意味着 + Tân ngữ' (không đồng nghĩa với việc...) kết hợp '可持续发展' và '牺牲经济增长'."),
            Q(e.Id, 7, ExamSkillSection.Writing, "[HSK 7-9 · 书面语连接] Chọn cặp liên từ văn viết chính xác: '___前期研发投入巨大，___从长远来看，该技术将为行业带来可观回报。'",
                new[]{"尽管 ... 然而 ...", "既然 ... 所以 ...", "无论 ... 还是 ...", "与其 ... 不如 ..."},
                "尽管 ... 然而 ...",
                "Hai vế tương phản ở văn phong nghị luận học thuật dùng cặp '尽管...然而...' (Mặc dù... tuy nhiên...).")
        };
        return e;
    }

    private static Exam BuildHsk79Set2()
    {
        var e = new Exam
        {
            LanguageCode = "zh",
            LevelTag = "HSK 7-9",
            ExamType = "HSK 3.0 (7–9级) · Bộ 2 (Văn hóa, Môi trường & Nghị luận)",
            Title = "HSK 3.0 Cao cấp (7–9级) Mock 02 — Văn hóa Cổ kim & Sinh thái",
            Description = "Bộ đề HSK 3.0 bậc 7–9 nâng cao về văn hóa Trung Hoa, kiến trúc cổ, bảo tồn sinh thái và diễn đạt Hán ngữ học thuật.",
            DurationMinutes = 40,
            PassScorePercent = 70,
            XpReward = 205
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "[HSK 7-9 · 听力] 这段文化讲座主要介绍了传统榫卯结构（sǔnmǎo）的哪项特点？",
                new[]{"必须使用大量钢钉固定", "不用一钉一铁即可实现稳固抗震", "只适用于小型家具", "建造成本远低于混凝土"},
                "不用一钉一铁即可实现稳固抗震",
                "Bài giảng nhấn mạnh kỹ thuật mộng gỗ truyền thống (榫卯结构) không cần một chiếc đinh sắt nào vẫn cực kỳ vững chắc và chịu động đất tốt.",
                audio: "中国古代木构建筑之所以能历经数百年风雨而不倒，很大程度上归功于精妙的榫卯结构。这种工艺无需使用一钉一铁，依靠构件之间的凹凸咬合，既稳固又具备极佳的抗震缓冲性能。"),
            Q(e.Id, 1, ExamSkillSection.Vocabulary, "[HSK 7-9 · 书面语词汇] 保护非物质文化遗产需要薪火相传，绝不能___。",
                new[]{"急功近利 (nóng vội cầu lợi trước mắt)", "精益求精 (càng tinh tế càng hoàn hảo)", "循序渐进 (tiến từng bước tuần tự)", "持之以恒 (kiên trì bền bỉ)"},
                "急功近利 (nóng vội cầu lợi trước mắt)",
                "Ngữ cảnh bảo tồn di sản văn hóa cần kế thừa bền bỉ, tuyệt đối không được '急功近利' (nóng vội cầu lợi trước mắt)."),
            Q(e.Id, 2, ExamSkillSection.Reading, "[HSK 7-9 · 阅读] 根据短文，“海绵城市”理念的核心作用是什么？",
                new[]{"在下雨时蓄水渗水，在干旱时释放利用水资源", "用海绵材料修建高楼大厦", "完全禁止城市建设道路", "将所有雨水直接排入大海"},
                "在下雨时蓄水渗水，在干旱时释放利用水资源",
                "Đoạn văn giải thích rõ 'thành phố bọt biển': mùa mưa thấm và tích nước, mùa khô giải phóng tái sử dụng nước.",
                excerpt: "“海绵城市”是一种新一代城市雨洪管理概念。通过透水铺装、下沉式绿地和人工湿地，城市能像海绵一样，在下雨时吸水、蓄水、渗水、净水，需要时再将蓄存的水释放并加以利用，有效缓解城市内涝与缺水问题。"),
            Q(e.Id, 3, ExamSkillSection.Writing, "[HSK 7-9 · 书面表达] Chọn câu kết luận nghị luận súc tích và tự nhiên nhất:",
                new[]{"综上所述，唯有兼顾效率与公平，城市治理才能行稳致远。", "所以我觉得效率公平都很不错。", "因为城市治理，所以大家要努力。", "总结就是效率好公平也好。"},
                "综上所述，唯有兼顾效率与公平，城市治理才能行稳致远。",
                "'综上所述，唯有...才能行稳致远' là mẫu câu kết bài chuẩn HSK 9 điểm tuyệt đối.")
        };
        return e;
    }

    private static Exam BuildTocflNovice()
    {
        var e = new Exam
        {
            LanguageCode = "zh",
            LevelTag = "TOCFL Novice",
            ExamType = "TOCFL 準備級 (Novice) · Bộ 1 (Phồn thể Đài Loan)",
            Title = "TOCFL 華語文能力測驗 準備級 (Novice) — Đề thi Phồn thể Đài Loan",
            Description = "Chuẩn kỳ thi TOCFL Đài Loan cấp Nhập môn (繁體字): 聽力 giọng Đài Loan (zh-TW) có Transcript & 閱讀 biển hiệu, giao tiếp đời sống hằng ngày.",
            DurationMinutes = 20,
            PassScorePercent = 60,
            XpReward = 110
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "[TOCFL 準備級 · 聽力] 請聽對話：小姐想買幾杯珍珠奶茶？ (Cô gái muốn mua mấy ly trà sữa trân châu?)",
                new[]{"一杯 (1 ly)", "兩杯 (2 ly)", "三杯 (3 ly)", "四杯 (4 ly)"},
                "兩杯 (2 ly)",
                "Hội thoại Đài Loan: '我要兩杯珍珠奶茶，微糖少冰，謝謝！' (Cho tôi 2 ly trà sữa trân châu, ít đường ít đá!).",
                audio: "請問你要點什麼？我要兩杯珍珠奶茶，微糖少冰，謝謝！好的，總共一百二十塊。"),
            Q(e.Id, 1, ExamSkillSection.Listening, "[TOCFL 準備級 · 聽力] 請聽對話：他們明天幾點在捷運站見面？ (Ngày mai họ gặp nhau ở ga MRT lúc mấy giờ?)",
                new[]{"早上八點", "早上九點半", "下午兩點", "晚上七點"},
                "早上九點半",
                "Đoạn nghe: '明天早上九點半在台北車站捷運出口見面好嗎？' (9h30 sáng mai gặp ở lối ra MRT Ga Đài Bắc nhé!).",
                audio: "明天早上九點半在台北車站捷運出口見面好嗎？好啊，我不會遲到的！"),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "[TOCFL 繁體詞彙] 台灣常用的「捷運」(jiéyùn) 在越南語是什麼意思？",
                new[]{"Tàu điện ngầm / MRT", "Xe đạp", "Máy bay", "Thuyền buồm"},
                "Tàu điện ngầm / MRT",
                "Tại Đài Loan, tàu điện ngầm gọi là 捷運 (jiéyùn), tương đương 地铁 ở Đại lục."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "[TOCFL 繁體語法] 請選擇正確的量詞：這家便利商店裡有好多___好吃的麵包。",
                new[]{"種 (zhǒng - loại)", "本 (běn - quyển)", "輛 (liàng - chiếc xe)", "位 (wèi - vị)"},
                "種 (zhǒng - loại)",
                "'好多種麵包' = rất nhiều loại bánh mì (種 là chữ Phồn thể của 种)."),
            Q(e.Id, 4, ExamSkillSection.Reading, "[TOCFL 準備級 · 閱讀] 請看便利商店公告，咖啡買一送一活動在哪一天？",
                new[]{"星期一", "星期三", "星期五", "星期天"},
                "星期一",
                "Thông báo ghi rõ: '每週一美式咖啡買一送一' (Thứ Hai hằng tuần mua 1 tặng 1 cà phê Americano).",
                excerpt: "【超商優惠通知】每週一早上七點到十一點，大杯美式咖啡買一送一！歡迎大家來買早餐。"),
            Q(e.Id, 5, ExamSkillSection.Reading, "[TOCFL 準備級 · 閱讀] 請看簡訊，小美今天為什麼不能去吃晚飯？",
                new[]{"她要去台北旅遊", "她感冒了，想在家休息", "她忘了帶錢包", "她要去買新鞋"},
                "她感冒了，想在家休息",
                "Tin nhắn Phồn thể ghi: '我今天有點感冒，想早點回家休息。'",
                excerpt: "阿明，不好意思！我今天有點感冒，頭有點痛，想早點回家休息。我們下週末再一起去夜市吃飯吧！——小美"),
            Q(e.Id, 6, ExamSkillSection.Writing, "[TOCFL 繁體句子] 請選出最自然的台灣日常點餐說法：",
                new[]{"請問這道菜可以外帶嗎？", "請問這道菜外帶可以嗎帶？", "外帶這道菜請問嗎？", "這道菜可以嗎外帶請？"},
                "請問這道菜可以外帶嗎？",
                "Ở Đài Loan, 'mua mang về' nói là 外帶 (wàidài), 'ăn tại quán' là 內用 (nèiyòng)."),
            Q(e.Id, 7, ExamSkillSection.Vocabulary, "[TOCFL 繁體字辨識] 繁體字「學校」對應的簡體字和意思是什麼？",
                new[]{"学校 — Trường học", "学习 — Học tập", "学生 — Học sinh", "学院 — Học viện"},
                "学校 — Trường học",
                "學校 (Phồn thể) = 学校 (Giản thể) — Trường học.")
        };
        return e;
    }

    private static Exam BuildTocflBandA()
    {
        var e = new Exam
        {
            LanguageCode = "zh",
            LevelTag = "TOCFL Band A",
            ExamType = "TOCFL 基礎級 (Band A · A1–A2) · Bộ 1",
            Title = "TOCFL Band A (入門基礎級) — Nghe & Đọc hiểu Phồn thể Đài Loan",
            Description = "Chuẩn cấu trúc TOCFL Band A (tương đương CEFR A1–A2, ~1.000 từ Phồn thể): 聽力 đời sống, giao thông, mua sắm và 閱讀 đoạn văn Phồn thể.",
            DurationMinutes = 25,
            PassScorePercent = 65,
            XpReward = 135
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "[TOCFL Band A · 聽力] 女生為什麼推薦搭高鐵去高雄？",
                new[]{"因為高鐵票最便宜", "因為速度很快，不到兩個小時就能到", "因為高鐵站就在她家樓下", "因為開車去不安全"},
                "因為速度很快，不到兩個小時就能到",
                "Đoạn nghe: '搭高鐵最快，從台北到高雄不到兩個小時就到了，很方便！'",
                audio: "下個禮拜我要去高雄出差，搭客運還是搭高鐵比較好？如果時間趕的話，搭高鐵最快，從台北到高雄不到兩個小時就到了，既舒服又準時。"),
            Q(e.Id, 1, ExamSkillSection.Listening, "[TOCFL Band A · 聽力] 關於新開的圖書館，男生最喜歡哪一點？",
                new[]{"可以帶寵物進去", "座位很多而且光線很明亮", "書全部都免費送給大家", "離夜市非常近"},
                "座位很多而且光線很明亮",
                "Người nam nhận xét: '裡面的座位很多，窗戶又大，光線非常明亮，在那裡看書很舒服。'",
                audio: "你去過公園旁邊新開的圖書館了嗎？去過了！裡面的座位很多，窗戶又大，光線非常明亮，週末去那裡複習功課真的很棒。"),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "[TOCFL Band A · 詞彙] 租房子以前，一定要仔細看清楚___上面的每一條規定。",
                new[]{"合約 (hợp đồng)", "地圖 (bản đồ)", "菜單 (thực đơn)", "名片 (danh thiếp)"},
                "合約 (hợp đồng)",
                "Khi thuê nhà ở Đài Loan cần xem kỹ 合約 (héyuē — hợp đồng)."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "[TOCFL Band A · 語法] 他不但會說國語和英語，___還會說一點台語。",
                new[]{"而且 (hơn nữa)", "但是 (nhưng)", "或者 (hoặc là)", "否則 (nếu không thì)"},
                "而且 (hơn nữa)",
                "Cặp liên từ tăng tiến chuẩn Band A: '不但...而且...' (Không những... mà còn...)."),
            Q(e.Id, 4, ExamSkillSection.Reading, "[TOCFL Band A · 閱讀] 根據這段介紹，到台南旅遊為什麼特別受到歡迎？",
                new[]{"因為冬天常常下大雪", "因為有很多歷史古蹟和道地小吃", "因為是台灣最高的山", "因為只能搭飛機去"},
                "因為有很多歷史古蹟和道地小吃",
                "Đoạn văn nêu rõ Đài Nam nổi tiếng với nhiều di tích cổ (歷史古蹟) và ẩm thực đường phố đậm đà (道地小吃).",
                excerpt: "台南是台灣歷史最悠久的城市之一。走在老街上，隨處可見保存完整的紅磚古蹟與廟宇。除此之外，牛肉湯、擔仔麵等道地小吃更是吸引無數國內外旅客一來再來。"),
            Q(e.Id, 5, ExamSkillSection.Reading, "[TOCFL Band A · 閱讀] 這封電子郵件的主要目的是什麼？",
                new[]{"取消整個語言課程", "通知學生週四的華語課改到三樓教室上課", "要求學生補繳學費", "徵求圖書館工讀生"},
                "通知學生週四的華語課改到三樓教室上課",
                "Email thông báo lớp tiếng Hoa thứ Năm tuần này chuyển từ phòng 201 lên phòng 305 tầng 3 do sửa điều hòa.",
                excerpt: "各位同學好：因為二樓201教室本週四需要維修冷氣，當天的中級華語課將暫時改到三樓305教室上課，上課時間不變。造成不便，敬請見諒！華語中心敬上"),
            Q(e.Id, 6, ExamSkillSection.Writing, "[TOCFL Band A · 句型] Chọn câu viết đúng bằng chữ Phồn thể dùng câu chữ 把:",
                new[]{"請你把護照和車票準備好。", "請你準備好把護照和車票。", "把你請護照準備好。", "請把準備好護照你。"},
                "請你把護照和車票準備好。",
                "Trật tự chuẩn câu chữ 把: Chủ ngữ + 把 + Tân ngữ (護照和車票) + Động từ + Bổ ngữ kết quả (準備好)."),
            Q(e.Id, 7, ExamSkillSection.Vocabulary, "[TOCFL Band A · 台灣用語] 在台灣，「計程車」和「垃圾桶」分别是什么意思？",
                new[]{"Xe taxi và thùng rác", "Xe buýt và hòm thư", "Tàu hỏa và tủ lạnh", "Xe máy và bàn học"},
                "Xe taxi và thùng rác",
                "Từ vựng đặc trưng Đài Loan rất hay ra thi TOCFL: 計程車 (taxi, Đại lục gọi 出租车), 垃圾桶 (thùng rác, đọc lèsètǒng ở Đài Loan).")
        };
        return e;
    }

    private static Exam BuildTocflBandB()
    {
        var e = new Exam
        {
            LanguageCode = "zh",
            LevelTag = "TOCFL Band B",
            ExamType = "TOCFL 進階高階級 (Band B · B1–B2) · Bộ 1",
            Title = "TOCFL Band B (進階高階級) — Đề thi chuẩn B1–B2 Phồn thể",
            Description = "Chuẩn cấu trúc TOCFL Band B (~2.500–5.000 từ Phồn thể): 聽力 phỏng vấn/tin tức Đài Loan, 閱讀 xã hội/kinh tế/môi trường & Ngữ pháp trung-cao cấp.",
            DurationMinutes = 30,
            PassScorePercent = 65,
            XpReward = 165
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "[TOCFL Band B · 聽力] 根據廣播內容，推行「自備環保杯折五元」政策後產生了什麼效果？",
                new[]{"飲料店銷售量大幅下降", "一次性塑膠杯的使用量明顯減少", "民眾不再喝手搖飲", "杯子價格漲價兩倍"},
                "一次性塑膠杯的使用量明顯減少",
                "Bản tin Đài Loan cho biết chính sách giảm 5 Đài tệ khi mang ly cá nhân giúp giảm rõ rệt lượng ly nhựa dùng một lần.",
                audio: "根據環保署最新統計，自從連鎖飲料店與超商全面實施「自備環保杯折五元」以來，民眾攜帶隨行杯的比例提升了一倍以上，一次性塑膠杯的使用量明顯減少。"),
            Q(e.Id, 1, ExamSkillSection.Listening, "[TOCFL Band B · 聽力] 關於遠距工作，受訪的工程師提出了哪一項挑戰？",
                new[]{"網路速度太慢", "工作與私人生活的界線變得模糊", "薪水被減少一半", "無法使用電子郵件"},
                "工作與私人生活的界線變得模糊",
                "Kỹ sư được phỏng vấn nêu thách thức lớn nhất là ranh giới giữa công việc và đời sống riêng trở nên mờ nhạt (工作與私人生活的界線變得模糊).",
                audio: "遠距工作雖然省下了每天來回一小時的通勤時間，但老實說，最大的挑戰在於工作與私人生活的界線變得模糊，有時候晚上十點還會忍不住打開電腦回訊息。"),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "[TOCFL Band B · 詞彙] 面對高齡化社會的趨勢，政府正積極___長期照護資源的分配。",
                new[]{"改善 (cải thiện)", "誇張 (phóng đại)", "耽誤 (trì hoãn làm lỡ)", "模仿 (bắt chước)"},
                "改善 (cải thiện)",
                "'改善資源分配' (cải thiện việc phân bổ nguồn lực) là kết hợp từ chuẩn Band B."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "[TOCFL Band B · 語法] ___這次專案遇到了不少突發狀況，團隊成員依然冷靜合作，如期完成了任務。",
                new[]{"儘管 (mặc dù)", "既然 (đã... thì)", "除非 (trừ phi)", "以免 (để tránh)"},
                "儘管 (mặc dù)",
                "'儘管...依然...' (Mặc dù gặp nhiều sự cố phát sinh, cả nhóm vẫn bình tĩnh hoàn thành đúng hạn)."),
            Q(e.Id, 4, ExamSkillSection.Reading, "[TOCFL Band B · 閱讀] 根據這篇文章，社區型獨立書店如何在網路購書時代找到生存之道？",
                new[]{"靠大幅降價與電商競爭", "結合咖啡空間、主題講座與個人化選書服務", "只賣二手教科書", "全面停止販售紙本書"},
                "結合咖啡空間、主題講座與個人化選書服務",
                "Bài đọc nêu hiệu sách độc lập tồn tại bằng trải nghiệm: không gian cà phê, tọa đàm tác giả và dịch vụ chọn sách cá nhân hóa.",
                excerpt: "在網路書店折扣戰的衝擊下，許多傳統書店紛紛歇業，但也有不少社區獨立書店成功轉型。他們不與大型電商比拚價格，而是結合手沖咖啡、作者座談會與店長精選書單，打造出具有溫度的文化交流空間。"),
            Q(e.Id, 5, ExamSkillSection.Reading, "[TOCFL Band B · 閱讀推論] 作者對「數位斷捨離」(Digital Detox) 抱持什麼態度？",
                new[]{"認為現代人應該徹底放棄智慧型手機", "支持適度減少無意義滑手機，以找回專注力與睡眠品質", "認為這完全沒有科學根據", "只適合退休長輩嘗試"},
                "支持適度減少無意義滑手機，以找回專注力與睡眠品質",
                "Tác giả ủng hộ việc tiết chế có chủ đích (適度減少) để lấy lại sự tập trung và giấc ngủ sâu, chứ không cực đoan bỏ hẳn điện thoại.",
                excerpt: "所謂「數位斷捨離」並非要求現代人徹底告別科技，而是有意識地設定螢幕使用上限。研究顯示，每天睡前一小時遠離社群媒體推播，不僅能顯著提升睡眠品質，也能讓白天的專注力大幅回升。"),
            Q(e.Id, 6, ExamSkillSection.Writing, "[TOCFL Band B · 進階表達] Chọn câu diễn đạt quan hệ điều kiện cần ('Chỉ có... mới...') chuẩn Phồn thể:",
                new[]{"唯有持續投入教育，才能培育出具備國際視野的人才。", "只有教育，所以人才多。", "只要投入教育，但是沒有人才。", "除非投入教育，就會有人才。"},
                "唯有持續投入教育，才能培育出具備國際視野的人才。",
                "Cấu trúc '唯有...才能...' (Chỉ có... mới có thể...) rất giàu tính học thuật ở TOCFL Band B.")
        };
        return e;
    }

    private static Exam BuildTocflBandC()
    {
        var e = new Exam
        {
            LanguageCode = "zh",
            LevelTag = "TOCFL Band C",
            ExamType = "TOCFL 流利精通級 (Band C · C1–C2) · Bộ 1",
            Title = "TOCFL Band C (流利精通級) — Đề thi chuẩn C1–C2 Phồn thể",
            Description = "Cấp độ cao nhất của TOCFL Đài Loan (~8.000+ từ Phồn thể): 聽力 thời sự chuyên sâu & học thuật, 成語 văn viết và 閱讀 nghị luận phức hợp.",
            DurationMinutes = 35,
            PassScorePercent = 70,
            XpReward = 200
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "[TOCFL Band C · 聽力] 演講者提到「循環經濟」與傳統線性經濟最根本的差異為何？",
                new[]{"循環經濟從產品設計源頭即考量再利用與零廢棄", "循環經濟只專注於降低包裝紙箱重量", "傳統經濟完全不使用再生能源", "循環經濟禁止所有跨境貿易"},
                "循環經濟從產品設計源頭即考量再利用與零廢棄",
                "Diễn giả phân tích: kinh tế tuần hoàn (循環經濟) khác căn bản ở chỗ tính đến khả năng tái sử dụng ngay từ khâu thiết kế ban đầu (設計源頭).",
                audio: "過去的線性經濟遵循「開採、製造、丟棄」的單向模式，導致資源迅速枯竭。而循環經濟的核心理念，則是在產品設計的源頭便納入易拆解、可修復與再生利用的思維，讓廢棄物重新成為下一輪生產的養分。"),
            Q(e.Id, 1, ExamSkillSection.Vocabulary, "[TOCFL Band C · 成語精辨] 這項跨領域研究___，成功打破了長久以來人文與科技分庭抗禮的藩籬。",
                new[]{"別開生面 (mở ra diện mạo mới độc đáo)", "畫蛇添足 (vẽ rắn thêm chân)", "坐井觀天 (ếch ngồi đáy giếng)", "敷衍了事 (làm qua loa cho xong)"},
                "別開生面 (mở ra diện mạo mới độc đáo)",
                "'別開生面' (bié kāi shēngmiàn) ca ngợi cách tiếp cận sáng tạo mở ra một cục diện hoàn toàn mới mẻ."),
            Q(e.Id, 2, ExamSkillSection.Reading, "[TOCFL Band C · 深度閱讀] 根據短文，作者為何指出演算法推薦系統可能帶來「同溫層效應」(Echo Chamber)？",
                new[]{"因為演算法只推送符合使用者既有偏好的資訊，削弱接觸多元觀點的機會", "因為演算法完全無法辨識繁體中文", "因為使用者每天只看新聞五分鐘", "因為新聞媒體不再報導國際新聞"},
                "因為演算法只推送符合使用者既有偏好的資訊，削弱接觸多元觀點的機會",
                "Đoạn văn giải thích rõ cơ chế 'buồng vang thông tin' (同溫層效應): thuật toán liên tục đẩy nội dung hợp thị hiếu sẵn có khiến người đọc ít tiếp xúc quan điểm trái chiều.",
                excerpt: "社群平臺的個人化推薦演算法雖大幅提升了資訊擷取效率，卻也潛藏「同溫層效應」的隱憂。當系統反覆推送迎合使用者既有立場的內容時，人們容易誤以為自身觀點即是社會主流，進而削弱跨立場對話與批判思考的空間。"),
            Q(e.Id, 3, ExamSkillSection.Writing, "[TOCFL Band C · 評論寫作] Chọn câu nghị luận sắc bén và chuẩn mực nhất theo văn phong Phồn thể học thuật:",
                new[]{"技術革新固然勢不可擋，然則制度規範與倫理思辨亦須同步並進，方能確保科技造福全體社會。", "科技一直進步很快，大家都要小心不要出錯。", "雖然技術很好，但是倫理也是很重要的東西。", "制度跟科技要一起跑，這樣才會變好。"},
                "技術革新固然勢不可擋，然則制度規範與倫理思辨亦須同步並進，方能確保科技造福全體社會。",
                "Câu sử dụng cặp văn ngôn kết hợp bạch thoại tinh tế '固然...然則...方能...' đạt chuẩn trình độ TOCFL 流利精通級 (C1–C2).")
        };
        return e;
    }
}
