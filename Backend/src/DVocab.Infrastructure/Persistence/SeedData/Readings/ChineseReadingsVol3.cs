using DVocab.Application.DTOs;
using DVocab.Domain.Entities;

namespace DVocab.Infrastructure.Persistence.SeedData.Readings;

public static class ChineseReadingsVol3
{
    public static List<ReadingPassage> Build() => new()
    {
        // ==================== HSK 1 (2 new) ====================
        ReadingCatalog.Build(
            "zh", "HSK 1", "Giới thiệu gia đình & Sở thích",
            "我的小家庭 (Gia đình nhỏ của tôi)",
            "大家好！我叫林明，今年二十岁，是大学生。我家有四口人：爸爸、妈妈、妹妹和我。\n\n爸爸是医生，在医院工作。妈妈是老师，她在学校教汉语。妹妹很喜欢看书和画画儿，我喜欢打篮球和听音乐。\n\n周末我们常在一起吃晚饭，聊天儿，非常开心！",
            "Dàjiā hǎo! Wǒ jiào Lín Míng, jīnnián èrshí suì, shì dàxuéshēng. Wǒ jiā yǒu sì kǒu rén: bàba, māma, mèimei hé wǒ. Bàba shì yīshēng, zài yīyuàn gōngzuò. Māma shì lǎoshī, tā zài xuéxiào jiāo Hànyǔ.",
            "Chào mọi người! Tôi tên Lâm Minh, năm nay 20 tuổi, là sinh viên đại học. Nhà tôi có bốn người: bố, mẹ, em gái và tôi.\n\nBố là bác sĩ, làm việc ở bệnh viện. Mẹ là giáo viên, dạy tiếng Trung ở trường. Em gái rất thích đọc sách và vẽ tranh, tôi thích chơi bóng rổ và nghe nhạc.\n\nCuối tuần chúng tôi thường ăn tối cùng nhau, trò chuyện, vô cùng vui vẻ!",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "口", Phonetic = "kǒu", MeaningVi = "Lượng từ cho nhân khẩu gia đình", PartOfSpeech = "量词" },
                new ReadingGlossaryEntryDto { Word = "医院", Phonetic = "yīyuàn", MeaningVi = "Bệnh viện", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "教", Phonetic = "jiāo", MeaningVi = "Dạy học", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "画画儿", Phonetic = "huà huàr", MeaningVi = "Vẽ tranh", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "聊天儿", Phonetic = "liáotiānr", MeaningVi = "Trò chuyện, tán gẫu", PartOfSpeech = "动词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh3-h1-1", Question = "林明的妈妈做什么工作？", Options = new() { "医生 (Bác sĩ)", "汉语老师 (Giáo viên tiếng Trung)", "司机 (Tài xế)", "服务员 (Nhân viên)" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '妈妈是老师，她在学校教汉语'." },
                new ReadingQuestionDto { Id = "zh3-h1-2", Question = "林明家有几口人？", Options = new() { "三口人 (3 người)", "四口人 (4 người)", "五口人 (5 người)", "六口人 (6 người)" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: '我家有四口人'." }
            }),

        ReadingCatalog.Build(
            "zh", "HSK 1", "Đi chợ mua trái cây",
            "去水果店买水果 (Đi cửa hàng mua hoa quả)",
            "今天天气很好，我和朋友一起去水果店。店里的水果都很新鲜，有红苹果、香蕉、西瓜和葡萄。\n\n苹果六块钱一斤，西瓜四块钱一斤。我买了两斤苹果和三个香蕉，一共十五块钱。\n\n水果又甜又便宜，我们都很喜欢这家水果店。",
            "Jīntiān tiānqì hěn hǎo, wǒ hé péngyou yìqǐ qù shuǐguǒdiàn. Diànlǐ de shuǐguǒ dōu hěn xīnxiān, yǒu hóng píngguǒ, xiāngjiāo, xīguā hé pútáo.",
            "Hôm nay thời tiết rất đẹp, tôi và bạn cùng đi cửa hàng trái cây. Hoa quả trong tiệm đều rất tươi, có táo đỏ, chuối, dưa hấu và nho.\n\nTáo 6 tệ một cân (500g), dưa hấu 4 tệ một cân. Tôi mua hai cân táo và ba quả chuối, tổng cộng 15 tệ.\n\nTrái cây vừa ngọt vừa rẻ, chúng tôi đều rất thích cửa hàng này.",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "新鲜", Phonetic = "xīnxiān", MeaningVi = "Tươi mới", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "西瓜", Phonetic = "xīguā", MeaningVi = "Dưa hấu", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "斤", Phonetic = "jīn", MeaningVi = "Cân Trung Quốc (500 gram)", PartOfSpeech = "量词" },
                new ReadingGlossaryEntryDto { Word = "一共", Phonetic = "yígòng", MeaningVi = "Tổng cộng", PartOfSpeech = "副词" },
                new ReadingGlossaryEntryDto { Word = "便宜", Phonetic = "piányi", MeaningVi = "Rẻ", PartOfSpeech = "形容词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh3-h1-3", Question = "苹果多少钱一斤？", Options = new() { "四块钱", "六块钱", "十块钱", "十五块钱" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '苹果六块钱一斤'." }
            }),

        // ==================== HSK 2 (2 new) ====================
        ReadingCatalog.Build(
            "zh", "HSK 2", "Thể thao & Sức khỏe cuối tuần",
            "周末去公园跑步 (Chạy bộ công viên cuối tuần)",
            "以前我每天早上都睡懒觉，很少运动，所以经常觉得很累。从上个月开始，我决定每天早起二十分钟去公园跑步。\n\n公园里空气特别清新，有很多老人打太极拳，也有年轻人一起骑自行车。跑完步以后，我再去旁边的小店喝一杯豆浆。\n\n现在我的身体比以前健康多了，上课也不再困了！",
            "Yǐqián wǒ měitiān zǎoshang dōu shuìlǎnjiào, hěn shǎo yùndòng. Cóng shàng gè yuè kāishǐ, wǒ juédìng měitiān zǎoqǐ èrshí fēnzhōng qù gōngyuán pǎobù.",
            "Trước đây sáng nào tôi cũng ngủ nướng, rất ít vận động nên thường xuyên thấy mệt. Từ tháng trước, tôi quyết định dậy sớm hơn 20 phút mỗi ngày ra công viên chạy bộ.\n\nKhông khí trong công viên cực kỳ trong lành, có nhiều người lớn tuổi tập Thái Cực Quyền, cũng có bạn trẻ đạp xe cùng nhau. Chạy xong tôi ghé quán nhỏ bên cạnh uống một ly sữa đậu nành.\n\nGiờ sức khỏe tôi tốt hơn trước nhiều, lên lớp cũng không còn buồn ngủ nữa!",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "运动", Phonetic = "yùndòng", MeaningVi = "Vận động, tập thể thao", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "决定", Phonetic = "juédìng", MeaningVi = "Quyết định", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "空气", Phonetic = "kōngqì", MeaningVi = "Không khí", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "豆浆", Phonetic = "dòujiāng", MeaningVi = "Sữa đậu nành", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "健康", Phonetic = "jiànkāng", MeaningVi = "Khỏe mạnh", PartOfSpeech = "形容词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh3-h2-1", Question = "作者跑完步以后去做什么？", Options = new() { "回家睡觉", "去小店喝一杯豆浆", "去超市买菜", "去图书馆看书" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '跑完步以后，我再去旁边的小店喝一杯豆浆'." }
            }),

        ReadingCatalog.Build(
            "zh", "HSK 2", "Đặt vé tàu cao tốc",
            "坐高铁去南京旅游 (Đi tàu cao tốc du lịch Nam Kinh)",
            "下个星期五放假，我打算和同学坐高铁去南京玩两天。我们在手机上提前买好了车票，从上海出发只需要一个半小时。\n\n南京是一座历史悠久的城市，有很多著名的名胜古迹，比如中山陵和夫子庙。晚上还可以坐船欣赏秦淮河的夜景，品尝当地的盐水鸭。\n\n我已经收拾好行李了，真期待这次旅行！",
            "Xià gè xīngqīwǔ fàngjià, wǒ dǎsuàn hé tóngxué zuò gāotiě qù Nánjīng wán liǎng tiān. Cóng Shànghǎi chūfā zhǐ xūyào yí gè bàn xiǎoshí.",
            "Thứ Sáu tuần sau được nghỉ lễ, tôi dự định cùng bạn học đi tàu cao tốc tới Nam Kinh chơi hai ngày. Chúng tôi đã mua vé trước trên điện thoại, xuất phát từ Thượng Hải chỉ mất một tiếng rưỡi.\n\nNam Kinh là thành phố có lịch sử lâu đời với nhiều danh thắng nổi tiếng như Lăng Tôn Trung Sơn và Phu Tử Miếu. Buổi tối còn có thể đi thuyền ngắm cảnh đêm sông Tần Hoài và thưởng thức vịt muối địa phương.\n\nTôi đã xếp hành lý xong rồi, thật mong chờ chuyến đi này!",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "高铁", Phonetic = "gāotiě", MeaningVi = "Tàu cao tốc", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "提前", Phonetic = "tíqián", MeaningVi = "Trước (thời hạn)", PartOfSpeech = "副词" },
                new ReadingGlossaryEntryDto { Word = "著名", Phonetic = "zhùmíng", MeaningVi = "Nổi tiếng", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "夜景", Phonetic = "yèjǐng", MeaningVi = "Cảnh đêm", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "期待", Phonetic = "qīdài", MeaningVi = "Mong đợi, kỳ vọng", PartOfSpeech = "动词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh3-h2-2", Question = "从上海坐高铁去南京需要多长时间？", Options = new() { "半个小时", "一个半小时", "三个小时", "一天" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: '只需要一个半小时'." }
            }),

        // ==================== HSK 3 (2 new) ====================
        ReadingCatalog.Build(
            "zh", "HSK 3", "Văn hóa trà đạo Trung Hoa",
            "中国的茶文化 (Văn hóa trà Trung Quốc)",
            "中国是茶的故乡，喝茶已经有几千年的历史了。中国人平时招待客人时，第一件事往往是先泡一壶热茶，表示热情和尊重。\n\n中国茶叶种类非常丰富，主要有绿茶、红茶、乌龙茶和普洱茶。不同季节适合喝不同的茶：夏天喝绿茶清爽解渴，冬天喝红茶暖胃舒服。\n\n对许多人来说，喝茶不仅是解渴，更是一种放慢脚步、品味生活的方式。",
            "Zhōngguó shì chá de gùxiāng, hēchá yǐjīng yǒu jǐ qiān nián de lìshǐ le. Zhōngguó cháyè zhǒnglèi fēicháng fēngfù.",
            "Trung Quốc là quê hương của trà, việc uống trà đã có lịch sử hàng nghìn năm. Khi tiếp khách, việc đầu tiên người Trung Quốc thường làm là pha một ấm trà nóng để bày tỏ lòng hiếu khách và sự tôn trọng.\n\nCác loại lá trà Trung Quốc vô cùng phong phú, chủ yếu gồm trà xanh, hồng trà, trà Ô Long và trà Phổ Nhĩ. Mỗi mùa hợp một loại trà: mùa hè uống trà xanh thanh mát giải khát, mùa đông uống hồng trà ấm bụng dễ chịu.\n\nVới nhiều người, uống trà không chỉ để giải khát mà còn là cách sống chậm lại và thưởng thức cuộc sống.",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "故乡", Phonetic = "gùxiāng", MeaningVi = "Quê hương, nơi khởi nguồn", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "招待", Phonetic = "zhāodài", MeaningVi = "Tiếp đãi (khách)", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "尊重", Phonetic = "zūnzhòng", MeaningVi = "Tôn trọng", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "丰富", Phonetic = "fēngfù", MeaningVi = "Phong phú", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "方式", Phonetic = "fāngshì", MeaningVi = "Phương thức, cách thức", PartOfSpeech = "名词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh3-h3-1", Question = "根据短文，冬天适合喝什么茶？", Options = new() { "冰绿茶", "红茶 (Hồng trà)", "果汁", "冰咖啡" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '冬天喝红茶暖胃舒服'." }
            }),

        ReadingCatalog.Build(
            "zh", "HSK 3", "Kinh nghiệm tự học ngoại ngữ",
            "把爱好变成学习的动力 (Biến sở thích thành động lực học)",
            "学一门新语言时，只背课本里的单词往往容易觉得枯燥。其实，把自己的兴趣爱好和语言学习结合起来，效果会好得多。\n\n如果你喜欢看电影，可以先看带双语字幕的短片，记下常用口语；如果你喜欢做饭，不妨试着读中文菜谱。每天听一首中文歌，也能在轻松的氛围里熟悉声调和节奏。\n\n只要找到让自己开心的方法，坚持下去就不再困难。",
            "Xué yì mén xīn yǔyán shí, bǎ zìjǐ de xìngqù àihào hé yǔyán xuéxí jiéhé qǐlái, xiàoguǒ huì hǎo de duō.",
            "Khi học một ngôn ngữ mới, chỉ học thuộc từ trong sách giáo khoa thường dễ thấy nhàm chán. Thực ra, kết hợp sở thích cá nhân với việc học ngôn ngữ sẽ mang lại hiệu quả cao hơn nhiều.\n\nNếu thích xem phim, bạn có thể xem clip ngắn có phụ đề song ngữ và ghi lại câu khẩu ngữ hay dùng; nếu thích nấu ăn, hãy thử đọc công thức tiếng Trung. Mỗi ngày nghe một bài hát cũng giúp quen thanh điệu và nhịp điệu thật nhẹ nhàng.\n\nChỉ cần tìm ra cách học khiến mình thấy vui, việc kiên trì sẽ không còn khó khăn nữa.",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "枯燥", Phonetic = "kūzào", MeaningVi = "Khô khan, nhàm chán", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "结合", Phonetic = "jiéhé", MeaningVi = "Kết hợp", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "字幕", Phonetic = "zìmù", MeaningVi = "Phụ đề", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "氛围", Phonetic = "fēnwéi", MeaningVi = "Bầu không khí", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "坚持", Phonetic = "jiānchí", MeaningVi = "Kiên trì", PartOfSpeech = "动词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh3-h3-2", Question = "作者认为怎样学语言效果更好？", Options = new() { "只背课本单词", "把兴趣爱好和语言学习结合起来", "完全不听音频", "只在考试前复习" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: kết hợp sở thích với việc học ngôn ngữ." }
            }),

        // ==================== HSK 4 (2 new) ====================
        ReadingCatalog.Build(
            "zh", "HSK 4", "Kinh tế chia sẻ & Đời sống đô thị",
            "共享经济改变了城市生活 (Kinh tế chia sẻ thay đổi đô thị)",
            "近十年来，共享单车、共享充电宝和网约车已成为中国大城市随处可见的服务。人们不再需要购买所有物品，只要用手机扫码，就能按实际使用时间付费。\n\n这种模式不仅降低了个人生活成本，也提高了社会资源的利用率。例如，原本可能停在车库里的私家车和空置房间，通过平台重新发挥了价值。\n\n当然，如何规范服务质量、保护用户隐私以及合理管理公共空间，仍然是共享经济健康发展必须解决的问题。",
            "Jìn shí nián lái, gòngxiǎng dānchē, gòngxiǎng chōngdiànbǎo hé wǎngyuēchē yǐ chéngwéi Zhōngguó dà chéngshì suíchù kějiàn de fúwù.",
            "Mười năm gần đây, xe đạp chia sẻ, pin sạc dự phòng cho thuê và xe công nghệ đã trở thành dịch vụ thấy ở khắp các thành phố lớn Trung Quốc. Mọi người không cần sở hữu mọi đồ vật mà chỉ cần quét mã điện thoại và trả tiền theo thời gian dùng thực tế.\n\nMô hình này không chỉ giảm chi phí sinh hoạt cá nhân mà còn nâng cao hiệu suất sử dụng tài nguyên xã hội. Tuy nhiên, việc chuẩn hóa chất lượng dịch vụ, bảo vệ quyền riêng tư và quản lý không gian công cộng vẫn là bài toán cần giải quyết để kinh tế chia sẻ phát triển bền vững.",
            6, 55,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "充电宝", Phonetic = "chōngdiànbǎo", MeaningVi = "Pin sạc dự phòng", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "成本", Phonetic = "chéngběn", MeaningVi = "Chi phí", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "利用率", Phonetic = "lìyònglǜ", MeaningVi = "Tỷ lệ sử dụng hiệu quả", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "隐私", Phonetic = "yǐnsī", MeaningVi = "Quyền riêng tư", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "规范", Phonetic = "guīfàn", MeaningVi = "Chuẩn hóa, quy chuẩn", PartOfSpeech = "动词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh3-h4-1", Question = "共享经济带来的主要好处是什么？", Options = new() { "让人买更多东西", "降低生活成本并提高资源利用率", "取消手机支付", "增加交通拥堵" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '降低了个人生活成本，也提高了社会资源的利用率'." }
            }),

        ReadingCatalog.Build(
            "zh", "HSK 4", "Tâm lý học & Cân bằng cảm xúc",
            "学会拒绝，减少精神内耗 (Học cách từ chối để giảm kiệt sức tinh thần)",
            "在工作和人际交往中，很多人因为害怕得罪别人，即使自己很忙也总是答应所有请求。久而久之，不仅耽误了自己的核心任务，还会感到身心疲惫。\n\n心理学研究表明，礼貌而清晰地表达界限并不会破坏真正健康的友谊。相反，说明自己当前的时间安排并提出替代方案，往往更能赢得同事的信任与尊重。\n\n懂得合理分配精力，才能把最重要的事情做到极致。",
            "Zài gōngzuò hé rénjì jiāowǎng zhōng, xīnlǐxué yánjiū biǎomíng, lǐmào ér qīngxī de biǎodá jièxiàn búhuì pòhuài zhēnzhèng jiànkāng de yǒuyì.",
            "Trong công việc và giao tiếp, nhiều người sợ làm mất lòng người khác nên dù rất bận vẫn đồng ý mọi lời nhờ vả. Lâu dần không chỉ ảnh hưởng công việc chính mà còn gây kiệt sức tinh thần.\n\nNghiên cứu tâm lý cho thấy bày tỏ ranh giới lịch sự và rõ ràng không làm hỏng tình bạn lành mạnh. Ngược lại, giải thích lịch trình hiện tại và đề xuất phương án thay thế còn giúp nhận được sự tin tưởng và tôn trọng từ đồng nghiệp.",
            6, 55,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "请求", Phonetic = "qǐngqiú", MeaningVi = "Yêu cầu, lời nhờ vả", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "耽误", Phonetic = "dānwu", MeaningVi = "Làm lỡ, chậm trễ", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "界限", Phonetic = "jièxiàn", MeaningVi = "Ranh giới, giới hạn", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "替代方案", Phonetic = "tìdài fāng'àn", MeaningVi = "Phương án thay thế", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "精力", Phonetic = "jīnglì", MeaningVi = "Tinh lực, năng lượng", PartOfSpeech = "名词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh3-h4-2", Question = "根据短文，礼貌拒绝时最好怎么做？", Options = new() { "直接不回复消息", "说明时间安排并提出替代方案", "答应后再临时取消", "责怪同事" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: giải thích lịch trình hiện tại và đưa ra phương án thay thế." }
            }),

        // ==================== HSK 5 (2 new) ====================
        ReadingCatalog.Build(
            "zh", "HSK 5", "Năng lượng sạch & Công nghiệp xanh",
            "光伏与新能源汽车的绿色转型 (Chuyển đổi xanh của điện mặt trời và xe điện)",
            "近年来，全球能源结构正加速向清洁化与低碳化迈进。随着光伏发电成本在十年内大幅下降，太阳能与风能已从昂贵的补充能源成长为主力电力来源之一。\n\n与此同时，新能源汽车在续航里程、快充技术及智能驾驶领域的持续突破，使越来越多家庭愿意放弃传统燃油车。绿色产业不仅创造了数以百万计的高技能岗位，也在重塑全球供应链格局。\n\n专家指出，电网储能技术与废旧电池循环利用将是决定下一阶段转型成败的关键。",
            "Jìnniánlái, quánqiú néngyuán jiégòu zhèng jiāsù xiàng qīngjiéhuà yǔ dītàuhuà màijìn.",
            "Những năm gần đây, cơ cấu năng lượng toàn cầu đang tăng tốc hướng tới sạch hóa và ít phát thải carbon. Khi chi phí điện mặt trời giảm mạnh trong một thập kỷ, năng lượng mặt trời và gió đã phát triển thành nguồn điện chủ lực.\n\nĐồng thời, những đột phá về quãng đường chạy, sạc nhanh và lái thông minh của xe điện khiến ngày càng nhiều gia đình rời bỏ xe xăng truyền thống. Chuyên gia chỉ ra công nghệ lưu trữ lưới điện và tái chế pin cũ sẽ quyết định thành bại giai đoạn tiếp theo.",
            7, 65,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "光伏", Phonetic = "guāngfú", MeaningVi = "Quang điện (điện mặt trời)", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "续航", Phonetic = "xùháng", MeaningVi = "Quãng đường di chuyển mỗi lần sạc", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "突破", Phonetic = "tūpò", MeaningVi = "Đột phá", PartOfSpeech = "动词/名词" },
                new ReadingGlossaryEntryDto { Word = "供应链", Phonetic = "gōngyìngliàn", MeaningVi = "Chuỗi cung ứng", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "储能", Phonetic = "chǔnéng", MeaningVi = "Lưu trữ năng lượng", PartOfSpeech = "名词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh3-h5-1", Question = "专家认为下一阶段绿色转型的关键是什么？", Options = new() { "继续增加燃油车产量", "电网储能技术与废旧电池循环利用", "减少风能发电", "提高电价" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: công nghệ lưu trữ điện lưới và tái chế pin cũ." }
            }),

        ReadingCatalog.Build(
            "zh", "HSK 5", "Di sản & Kiến trúc cổ",
            "古老胡同里的现代新生 (Sức sống mới trong những con ngõ cổ Hồ Đồng)",
            "北京的胡同与四合院承载着数百年市民生活的记忆。面对现代城市化浪潮，如何既改善居民居住条件，又保留历史街区的原貌，曾是一道棘手的难题。\n\n如今，许多更新项目摒弃了大拆大建的做法，转而采用“微更新”理念：在保留青砖灰瓦和古树的前提下，引入现代供暖、污水处理设施，并将部分闲置院落改造成社区书店、非遗工坊和微型博物馆。\n\n古老建筑由此重新融入当代生活，成为连接传统与现代的文化桥梁。",
            "Běijīng de hútòng yǔ sìhéyuàn chéngzài zhe shù bǎi nián shìmín shēnghuó de jìyì.",
            "Những con ngõ Hồ Đồng và Tứ Hợp Viện ở Bắc Kinh lưu giữ ký ức đời sống thị dân hàng trăm năm. Trước làn sóng đô thị hóa, làm sao vừa cải thiện điều kiện sống vừa giữ nguyên diện mạo lịch sử từng là bài toán hóc búa.\n\nNgày nay nhiều dự án bỏ cách phá dỡ xây mới ồ ạt, chuyển sang triết lý 'vi cải tạo': giữ nguyên gạch xanh ngói xám và cây cổ thụ, đồng thời bổ sung hệ thống sưởi, thoát nước hiện đại và biến sân cũ thành hiệu sách cộng đồng, xưởng di sản phi vật thể.",
            7, 65,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "承载", Phonetic = "chéngzài", MeaningVi = "Chứa đựng, mang theo", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "棘手", Phonetic = "jíshǒu", MeaningVi = "Hóc búa, nan giải", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "摒弃", Phonetic = "bìngqì", MeaningVi = "Loại bỏ, từ bỏ", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "非遗", Phonetic = "fēiyí", MeaningVi = "Di sản văn hóa phi vật thể", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "融入", Phonetic = "róngrù", MeaningVi = "Hòa nhập vào", PartOfSpeech = "动词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh3-h5-2", Question = "文中提到的“微更新”理念是指什么？", Options = new() { "全部拆除建高楼", "保留历史风貌的同时引入现代生活设施", "禁止居民继续居住", "只修复外墙不改水电" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: giữ gạch xanh ngói xám, bổ sung tiện ích hiện đại và không gian văn hóa." }
            }),

        // ==================== HSK 6 (2 new) ====================
        ReadingCatalog.Build(
            "zh", "HSK 6", "Khoa học vũ trụ & Thiên văn",
            "深空探测：人类探索宇宙边界的接力 (Thám hiểm không gian sâu)",
            "从月球背面采样返回到火星巡视探测，人类深空探索正迈入前所未有的黄金时代。深空任务不仅考验运载火箭与精密测控的工程极限，更要求在极端辐射和数分钟通信延迟下实现高度自主导航。\n\n在科学研究之外，航天工程催生的新材料、微电子与遥感技术广泛反哺于气象预报、精准农业及灾害救援等民生领域。正因宇宙尺度之浩瀚远超单一国家之力，跨国数据共享与联合科研已成为当代航天界的主流共识。",
            "Cóng yuèqiú bèimiàn cǎiyàng fǎnhuí dào Huǒxīng xúnshì tàncè, rénlèi shēnkōng tànsuǒ zhèng màirù qiánsuǒwèiyǒu de huángjīn shídài.",
            "Từ lấy mẫu mặt khuất Mặt Trăng trở về đến thám hiểm Sao Hỏa, hành trình chinh phục không gian sâu của nhân loại đang bước vào kỷ nguyên vàng chưa từng có. Nhiệm vụ không gian sâu đòi hỏi khả năng điều hướng tự chủ cao dưới bức xạ cực đoan và độ trễ tín hiệu nhiều phút.\n\nNgoài khoa học thuần túy, vật liệu mới, vi điện tử và viễn thám từ kỹ thuật vũ trụ còn quay ngược phục vụ dự báo thời tiết, nông nghiệp chính xác và cứu trợ thiên tai.",
            8, 80,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "采样", Phonetic = "cǎiyàng", MeaningVi = "Lấy mẫu vật", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "延迟", Phonetic = "yánchí", MeaningVi = "Độ trễ, chậm trễ", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "催生", Phonetic = "cuīshēng", MeaningVi = "Thúc đẩy ra đời", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "反哺", Phonetic = "fǎnbǔ", MeaningVi = "Quay lại phục vụ, đền đáp", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "共识", Phonetic = "gòngshí", MeaningVi = "Đồng thuận chung", PartOfSpeech = "名词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh3-h6-1", Question = "航天工程衍生技术如何造福普通民生？", Options = new() { "仅用于军事领域", "应用于气象预报、精准农业和灾害救援", "只降低机票价格", "替代所有学校教育" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: phục vụ dự báo thời tiết, nông nghiệp chính xác và cứu trợ thiên tai." }
            }),

        ReadingCatalog.Build(
            "zh", "HSK 6", "Triết lý kinh doanh & Đổi mới",
            "长期主义：在快节奏时代沉淀核心竞争力 (Chủ nghĩa dài hạn trong kỷ nguyên tốc độ)",
            "在流量瞬息万变、热点层出不穷的商业环境中，追逐短期风口固然能带来一时喧嚣，却往往因缺乏技术壁垒与品牌护城河而昙花一现。与之相对，秉持“长期主义”的企业宁可放缓扩张步伐，将持续研发与用户体验打磨置于核心位置。\n\n历史一再证明，真正跨越经济周期的卓越产品，无一不是在无数次细微迭代中厚积薄发的结果。无论对企业抑或个人成长而言，抵御浮躁、专注积累复利，方能行稳致远。",
            "Zài liúliàng shùnxīwànbiàn de shāngyè huánjìng zhōng, bǐngchí chángqī zhǔyì de qǐyè jiāng chíxù yánfā zhìyú héxīn wèizhì.",
            "Trong môi trường thương mại mà lưu lượng biến đổi từng giây, chạy theo xu hướng ngắn hạn có thể ồn ào nhất thời nhưng dễ sớm nở tối tàn vì thiếu rào cản công nghệ. Ngược lại, doanh nghiệp theo đuổi 'chủ nghĩa dài hạn' chấp nhận mở rộng chậm để đặt nghiên cứu phát triển bền bỉ và trải nghiệm người dùng lên hàng đầu.\n\nLịch sử chứng minh những sản phẩm xuất sắc vượt qua chu kỳ kinh tế đều là kết quả của sự tích lũy bền bỉ qua vô số lần cải tiến nhỏ.",
            8, 80,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "瞬息万变", Phonetic = "shùnxī wànbiàn", MeaningVi = "Biến đổi trong chớp mắt", PartOfSpeech = "成语" },
                new ReadingGlossaryEntryDto { Word = "昙花一现", Phonetic = "tánhuā yíxiàn", MeaningVi = "Sớm nở tối tàn", PartOfSpeech = "成语" },
                new ReadingGlossaryEntryDto { Word = "壁垒", Phonetic = "bìlěi", MeaningVi = "Rào cản, thành lũy", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "厚积薄发", Phonetic = "hòujī bófā", MeaningVi = "Tích lũy dày rồi bùng nổ vững chắc", PartOfSpeech = "成语" },
                new ReadingGlossaryEntryDto { Word = "行稳致远", Phonetic = "xíngwěn zhìyuǎn", MeaningVi = "Đi vững để vươn xa", PartOfSpeech = "成语" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh3-h6-2", Question = "文中“长期主义”的核心特点是什么？", Options = new() { "只追求短期流量", "重视持续研发、用户体验与长期复利积累", "拒绝任何产品迭代", "盲目快速扩张" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1 & 2: tập trung R&D bền bỉ, trải nghiệm người dùng và tích lũy lãi kép dài hạn." }
            }),
    };
}
