using DVocab.Application.DTOs;
using DVocab.Domain.Entities;

namespace DVocab.Infrastructure.Persistence.SeedData.Readings;

public static class ChineseReadings
{
    public static List<ReadingPassage> Build() => new()
    {
        // ==================== CHINESE HSK 1 ====================
        ReadingCatalog.Build(
            "zh", "HSK 1", "Thực đơn & Gọi món quán trà sữa",
            "周末在奶茶店点单",
            "服务员：你好！欢迎光临！请问你想喝什么？\n\n小兰：你好！我要一杯热奶茶，少糖，不要冰。请问多少钱？\n\n服务员：一杯十五块钱。今天有苹果蛋糕，很好吃，你要一块吗？\n\n小兰：好的，我也要一块蛋糕。我的朋友十分钟后到，我们坐窗户旁边，谢谢！",
            "Fúwùyuán: Nǐ hǎo! Huānyíng guānglín! Qǐngwèn nǐ xiǎng hē shénme?\nXiǎolán: Nǐ hǎo! Wǒ yào yī bēi rè nǎichá, shǎo táng, bùyào bīng. Qǐngwèn duōshao qián?\nFúwùyuán: Yī bēi shíwǔ kuài qián. Jīntiān yǒu píngguǒ dàngāo, hěn hǎochī, nǐ yào yī kuài ma?\nXiǎolán: Hǎo de, wǒ yě yào yī kuài dàngāo. Wǒ de péngyou shí fēnzhōng hòu dào, wǒmen zuò chuānghu pángbiān, xièxie!",
            "Nhân viên: Xin chào! Chào mừng quý khách! Xin hỏi bạn muốn uống gì?\n\nTiểu Lan: Chào bạn! Cho mình một ly trà sữa nóng, ít đường, không đá. Xin hỏi bao nhiêu tiền?\n\nNhân viên: Một ly 15 tệ ạ. Hôm nay có bánh táo rất ngon, bạn có muốn lấy một miếng không?\n\nTiểu Lan: Được ạ, cho mình thêm một miếng bánh. Bạn mình 10 phút nữa sẽ tới, tụi mình ngồi cạnh cửa sổ nhé, cảm ơn!",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "欢迎光临", Phonetic = "huānyíng guānglín", MeaningVi = "Chào mừng quý khách", PartOfSpeech = "短语" },
                new ReadingGlossaryEntryDto { Word = "奶茶", Phonetic = "nǎichá", MeaningVi = "Trà sữa", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "少糖", Phonetic = "shǎo táng", MeaningVi = "Ít đường", PartOfSpeech = "短语" },
                new ReadingGlossaryEntryDto { Word = "苹果蛋糕", Phonetic = "píngguǒ dàngāo", MeaningVi = "Bánh ngọt vị táo", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "窗户", Phonetic = "chuānghu", MeaningVi = "Cửa sổ", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "旁边", Phonetic = "pángbiān", MeaningVi = "Bên cạnh", PartOfSpeech = "方位词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-1-1", Question = "小兰想喝什么饮料？ (Tiểu Lan muốn uống đồ uống gì?)", Options = new() { "冰咖啡", "热奶茶，少糖", "苹果汁", "热茶，多糖" }, CorrectIndex = 1, ExplanationVi = "Tiểu Lan nói: '我要一杯热奶茶，少糖，不要冰' (trà sữa nóng, ít đường, không đá)." },
                new ReadingQuestionDto { Id = "zh-1-2", Question = "一杯奶茶多少钱？", Options = new() { "十块钱", "十二块钱", "十五块钱", "二十块钱" }, CorrectIndex = 2, ExplanationVi = "Nhân viên trả lời: '一杯十五块钱' (15 tệ)." },
                new ReadingQuestionDto { Id = "zh-1-3", Question = "小兰的朋友什么时候到？", Options = new() { "已经到了", "十分钟后到", "明天到", "下午五点到" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: '我的朋友十分钟后到' (10 phút nữa tới)." }
            }),

        // ==================== CHINESE HSK 2 ====================
        ReadingCatalog.Build(
            "zh", "HSK 2", "Tin nhắn WeChat hẹn đi công viên",
            "微信留言：星期天去公园骑车",
            "大卫，你好！我刚才看了天气预报，明天星期天天气很晴朗，不冷也不热，非常适合去外面玩。\n\n我想上午九点和你一起去西湖公园骑自行车。公园门口可以租车，一个小时只要十块钱。中午我们可以在附近的面馆吃牛肉面，听说那家的味道特别好。\n\n记得穿一双舒服的运动鞋，再带一瓶水。你看到这条消息后给我回个电话吧！",
            "Dàwèi, nǐ hǎo! Wǒ gāngcái kàn le tiānqì yùbào, míngtiān xīngqītiān tiānqì hěn qínglǎng, bù lěng yě bù rè, fēicháng shìhé qù wàimiàn wán.\nWǒ xiǎng shàngwǔ jiǔ diǎn hé nǐ yīqǐ qù Xīhú gōngyuán qí zìxíngchē. Gōngyuán ménkǒu kěyǐ zū chē, yī gè xiǎoshí zhǐyào shí kuài qián. Zhōngwǔ wǒmen kěyǐ zài fùjìn de miànguǎn chī niúròumiàn, tīngshuō nà jiā de wèidào tèbié hǎo.\nJìde chuān yī shuāng shūfu de yùndòngxié, zài dài yī píng shuǐ. Nǐ kàndào zhè tiáo xiāoxi hòu gěi wǒ huí gè diànhuà ba!",
            "Chào David! Mình vừa xem dự báo thời tiết, ngày mai Chủ nhật trời rất quang đãng, không lạnh cũng không nóng, cực kỳ thích hợp ra ngoài chơi.\n\nMình muốn 9 giờ sáng cùng bạn đi công viên Tây Hồ đạp xe đạp. Cổng công viên có cho thuê xe, một tiếng chỉ mất 10 tệ. Buổi trưa tụi mình có thể ăn mì bò ở quán mì gần đó, nghe nói hương vị quán đó ngon đặc biệt.\n\nNhớ mang một đôi giày thể thao thoải mái và đem thêm chai nước nhé. Thấy tin nhắn này thì gọi lại cho mình nha!",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "天气预报", Phonetic = "tiānqì yùbào", MeaningVi = "Dự báo thời tiết", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "晴朗", Phonetic = "qínglǎng", MeaningVi = "Quang đãng, nắng đẹp", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "适合", Phonetic = "shìhé", MeaningVi = "Thích hợp, phù hợp", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "租车", Phonetic = "zū chē", MeaningVi = "Thuê xe", PartOfSpeech = "动宾" },
                new ReadingGlossaryEntryDto { Word = "牛肉面", Phonetic = "niúròumiàn", MeaningVi = "Mì thịt bò", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "运动鞋", Phonetic = "yùndòngxié", MeaningVi = "Giày thể thao", PartOfSpeech = "名词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-2-1", Question = "星期天的天气怎么样？", Options = new() { "下雨很冷", "很晴朗，不冷也不热", "刮大风", "非常热" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: '明天星期天天气很晴朗，不冷也不热'." },
                new ReadingQuestionDto { Id = "zh-2-2", Question = "在公园门口租自行车一个小时多少钱？", Options = new() { "五块钱", "十块钱", "十五块钱", "免费" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '一个小时只要十块钱'." },
                new ReadingQuestionDto { Id = "zh-2-3", Question = "发消息的人提醒大卫带什么？", Options = new() { "雨伞和书", "运动鞋和一瓶水", "相机和帽子", "电脑和地图" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: '记得穿一双舒服的运动鞋，再带一瓶水'." }
            }),

        // ==================== CHINESE HSK 3 ====================
        ReadingCatalog.Build(
            "zh", "HSK 3", "Nhật ký du lịch Thượng Hải bằng tàu cao tốc",
            "坐高铁去上海旅行",
            "上个月，我第一次坐高铁从杭州去上海玩。以前我以为两个城市离得很远，没想到高铁只用了不到一个小时就把我们送到了上海虹桥站，车厢里既安静又干净。\n\n到达上海后，我们先把行李放到酒店，然后坐地铁去了外滩。傍晚时分，黄浦江两岸的灯光渐渐亮起来，高楼大厦倒映在水面上，景色美极了。我还勇敢地用汉语问路，并跟当地人聊了几句。\n\n这次旅行不仅让我看到了美丽的风景，而且让我对学好汉语更有信心了。",
            "Shàng gè yuè, wǒ dì yī cì zuò gāotiě cóng Hángzhōu qù Shànghǎi wán. Yǐqián wǒ yǐwéi liǎng gè chéngshì lí de hěn yuǎn, méi xiǎngdào gāotiě zhǐ yòng le bù dào yī gè xiǎoshí jiù bǎ wǒmen sòng dào le Shànghǎi Hóngqiáo zhàn, chēxiāng lǐ jì ānjìng yòu gānjìng.\nDàodá Shànghǎi hòu, wǒmen xiān bǎ xíngli fàng dào jiǔdiàn, ránhòu zuò dìtiě qù le Wàitān. Bàngwǎn shífēn, Huángpǔ Jiāng liǎng'àn de dēngguāng jiànjiàn liàng qǐlái, gāolóu dàshà dàoyìng zài shuǐmiàn shàng, jǐngsè měi jí le. Wǒ hái yǒnggǎn de yòng Hànyǔ wènlù, bìng gēn dāngdìrén liáo le jǐ jù.\nZhè cì lǚxíng bùjǐn ràng wǒ kàndào le měilì de fēngjǐng, érqiě ràng wǒ duì xuéhǎo Hànyǔ gèng yǒu xìnxīn le.",
            "Tháng trước, lần đầu tiên tôi đi tàu cao tốc từ Hàng Châu đến Thượng Hải du lịch. Trước đây tôi cứ tưởng hai thành phố cách nhau rất xa, không ngờ tàu cao tốc chỉ mất chưa đầy một tiếng đã đưa chúng tôi tới ga Hồng Kiều Thượng Hải, bên trong toa tàu vừa yên tĩnh vừa sạch sẽ.\n\nSau khi đến Thượng Hải, chúng tôi cất hành lý ở khách sạn trước rồi đi tàu điện ngầm ra Bến Thượng Hải. Lúc chạng vạng tối, ánh đèn hai bên bờ sông Hoàng Phố dần sáng lên, những tòa nhà chọc trời phản chiếu trên mặt nước, phong cảnh đẹp tuyệt vời. Tôi còn mạnh dạn hỏi đường bằng tiếng Trung và trò chuyện vài câu với người dân địa phương.\n\nChuyến đi này không chỉ cho tôi ngắm cảnh đẹp mà còn giúp tôi tự tin hơn trong việc học tốt tiếng Trung.",
            4, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "高铁", Phonetic = "gāotiě", MeaningVi = "Tàu cao tốc", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "没想到", Phonetic = "méi xiǎngdào", MeaningVi = "Không ngờ rằng", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "车厢", Phonetic = "chēxiāng", MeaningVi = "Toa tàu", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "外滩", Phonetic = "Wàitān", MeaningVi = "Bến Thượng Hải (The Bund)", PartOfSpeech = "专有名词" },
                new ReadingGlossaryEntryDto { Word = "勇敢", Phonetic = "yǒnggǎn", MeaningVi = "Dũng cảm, mạnh dạn", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "信心", Phonetic = "xìnxīn", MeaningVi = "Sự tự tin", PartOfSpeech = "名词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-3-1", Question = "从杭州坐高铁到上海大概需要多长时间？", Options = new() { "不到一个小时", "三个小时", "半天", "一整天" }, CorrectIndex = 0, ExplanationVi = "Đoạn 1: '高铁只用了不到一个小时就把我们送到了上海虹桥站'." },
                new ReadingQuestionDto { Id = "zh-3-2", Question = "作者到达上海后，先做了什么？", Options = new() { "直接去买衣服", "先把行李放到酒店", "在车站吃饭", "立刻坐飞机回家" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '我们先将/把行李放到酒店，然后坐地铁去了外滩'." },
                new ReadingQuestionDto { Id = "zh-3-3", Question = "这次旅行给作者带来了什么收获？", Options = new() { "学会了开车", "看到了美景并对学好汉语更有信心", "买到了便宜的高铁票", "决定搬到杭州" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: '不仅让我看到了美丽的风景，而且让我对学好汉语更有信心了'." }
            }),

        // ==================== CHINESE HSK 4 ====================
        ReadingCatalog.Build(
            "zh", "HSK 4", "Thông báo & Kinh nghiệm luyện thi HSK 4",
            "校园通知：汉语角交流活动与备考经验",
            "各位同学：为了帮助大家提高汉语口语和阅读能力，国际教育学院将于本周五晚上七点在图书馆三楼举办“汉语角”交流活动。无论你是刚入门的新生，还是正在准备HSK四级考试的同学，都非常欢迎报名参加。\n\n在往期的活动中，顺利通过四级的学长分享过一条实用经验：不要只靠死记硬背来背单词，而应该把生词放进真实的对话和短文里反复运用。每天坚持阅读一篇短新闻，并且养成记录错题的习惯，阅读速度就会明显提高。\n\n本次活动免费提供茶点，请于周四下午五点前扫码登记，名额限四十人。",
            "Gèwèi tóngxué: Wèile bāngzhù dàjiā tígāo Hànyǔ kǒuyǔ hé yuèdú nénglì, Guójì Jiàoyù Xuéyuàn jiāng yú běn zhōuwǔ wǎnshang qī diǎn zài túshūguǎn sānlóu jǔbàn 'Hànyǔjiǎo' jiāoliú huódòng. Wúlùn nǐ shì gāng rùmén de xīnshēng, háishì zhèngzài zhǔnbèi HSK sìjí kǎoshì de tóngxué, dōu fēicháng huānyíng bàomíng cānjiā.\nZài wǎngqī de huódòng zhōng, shùnlì tōngguò sìjí de xuézhǎng fēnxiǎng guò yī tiáo shíyòng jīngyàn: bùyào zhǐ kào sǐjì yìngbèi lái bèi dāncí, ér yīnggāi bǎ shēngcí fàngjìn zhēnshí de duìhuà hé duǎnwén lǐ fǎnfù yùnyòng. Měitiān jiānchí yuèdú yī piān duǎn xīnwén, bìngqiě yǎngchéng jìlù cuòtí de xíguàn, yuèdú sùdù jiù huì míngxiǎn tígāo.\nBěncì huódòng miǎnfèi tígōng chádiǎn, qǐng yú zhōusì xiàwǔ wǔ diǎn qián sǎomǎ dēngjì, míng'é xiàn sìshí rén.",
            "Thân gửi các bạn sinh viên: Nhằm giúp mọi người nâng cao kỹ năng nói và đọc tiếng Trung, Khoa Giáo dục Quốc tế sẽ tổ chức buổi giao lưu 'Góc Tiếng Trung' vào 7 giờ tối thứ Sáu tuần này tại tầng 3 thư viện. Dù bạn là tân sinh viên mới nhập môn hay đang ôn thi HSK 4 đều rất hoan nghênh đăng ký tham gia.\n\nTrong các kỳ trước, đàn anh đã đỗ HSK 4 chia sẻ một kinh nghiệm thực tế: đừng chỉ dựa vào học thuộc lòng máy móc để nhớ từ vựng, mà hãy đặt từ mới vào hội thoại và đoạn văn thực tế để vận dụng lặp lại. Kiên trì đọc một bản tin ngắn mỗi ngày và rèn thói quen ghi chép câu sai thì tốc độ đọc sẽ tăng rõ rệt.\n\nSự kiện phục vụ trà bánh miễn phí, vui lòng quét mã đăng ký trước 5 giờ chiều thứ Năm, giới hạn 40 suất.",
            5, 50,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "举办", Phonetic = "jǔbàn", MeaningVi = "Tổ chức (sự kiện)", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "无论", Phonetic = "wúlùn", MeaningVi = "Bất kể, dù cho", PartOfSpeech = "连词" },
                new ReadingGlossaryEntryDto { Word = "死记硬背", Phonetic = "sǐjì yìngbèi", MeaningVi = "Học vẹt, học thuộc lòng máy móc", PartOfSpeech = "成语" },
                new ReadingGlossaryEntryDto { Word = "运用", Phonetic = "yùnyòng", MeaningVi = "Vận dụng, áp dụng", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "养成", Phonetic = "yǎngchéng", MeaningVi = "Hình thành (thói quen)", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "名额", Phonetic = "míng'é", MeaningVi = "Chỉ tiêu, suất đăng ký", PartOfSpeech = "名词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-4-1", Question = "这次“汉语角”活动在哪里举行？", Options = new() { "教学楼一楼", "图书馆三楼", "学校操场", "学生食堂" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: '于本周五晚上七点在图书馆三楼举办'." },
                new ReadingQuestionDto { Id = "zh-4-2", Question = "学长认为记忆生词更好的方法是什么？", Options = new() { "只靠死记硬背", "放进真实对话和短文中反复运用", "考前一天通宵背诵", "不用做阅读练习" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '不要只靠死记硬背... 而应该把生词放进真实的对话和短文里反复运用'." },
                new ReadingQuestionDto { Id = "zh-4-3", Question = "关于报名要求，哪一项是正确的？", Options = new() { "需要交五十元费用", "只允许四级学生参加", "周四下午五点前扫码登记，限四十人", "不需要提前报名" }, CorrectIndex = 2, ExplanationVi = "Đoạn 3: '免费提供茶点，请于周四下午五点前扫码登记，名额限四十人'." }
            }),

        // ==================== CHINESE HSK 5 ====================
        ReadingCatalog.Build(
            "zh", "HSK 5", "Bản tin Kinh tế số & Đời sống hiện đại",
            "移动支付如何重塑中国都市生活",
            "如今走进中国任何一座大城市，从高档商场到街边早点摊，几乎随处可见二维码。出门不带现金甚至不带钱包，仅凭一部智能手机就能完成坐公交、点餐、挂号看病和缴纳水电费，已经成为普通市民习以为常的日常。\n\n移动支付的普及极大地降低了交易成本，也催生了外卖、共享单车和社区团购等新业态，为小微商户带来了前所未有的经营效率。数据显示，快捷的数字化结算让餐饮小店的高峰期翻台率提升了近两成。\n\n然而，技术便利的背后也存在值得关注的现实问题：部分不熟悉智能设备的老年人以及初来乍到的外国游客，在消费时容易面临“数字鸿沟”。为此，多地已出台政策，明确规定商家不得拒收现金，并推动外卡绑定功能升级，让科技进步真正惠及每一个群体。",
            "Rújīn zǒujìn Zhōngguó rènhé yī zuò dà chéngshì, cóng gāodàng shāngchǎng dào jiēbiān zǎodiǎntān, jīhū suíchù kějiàn èrwéimǎ. Chūmén bù dài xiànjīn shènzhì bù dài qiánbāo, jǐn píng yī bù zhìnéng shǒujī jiù néng wánchéng zuò gōngjiāo, diǎncān, guàhào kànbìng hé jiǎonà shuǐdiànfèi, yǐjīng chéngwéi pǔtōng shìmín xíyǐwéicháng de rìcháng.\nYídòng zhīfù de pǔjí jídà de jiàngdī le jiāoyì chéngběn, yě cuīshēng le wàimài, gòngxiǎng dānchē hé shèqū tuángòu děng xīn yètài... Rán'ér, bùfèn lǎoniánrén hé wàiguó yóukè róngyì miànlín 'shùzì hónggōu'.",
            "Ngày nay bước vào bất kỳ thành phố lớn nào của Trung Quốc, từ trung tâm thương mại cao cấp đến sạp ăn sáng vỉa hè, hầu như đi đâu cũng thấy mã QR. Ra ngoài không mang tiền mặt thậm chí không mang ví, chỉ cần một chiếc điện thoại thông minh để đi xe buýt, gọi món, đăng ký khám bệnh và đóng tiền điện nước đã trở thành chuyện quá quen thuộc với người dân.\n\nSự phổ cập thanh toán di động làm giảm mạnh chi phí giao dịch, đồng thời thúc đẩy ra đời hàng loạt mô hình mới như giao đồ ăn, xe đạp chia sẻ và mua chung khu dân cư, mang lại hiệu quả kinh doanh chưa từng có cho tiểu thương. Số liệu cho thấy thanh toán số nhanh chóng giúp quán ăn nhỏ tăng tốc độ xoay vòng bàn giờ cao điểm gần 20%.\n\nTuy nhiên, đằng sau sự tiện lợi công nghệ vẫn tồn tại vấn đề thực tế đáng lưu tâm: một bộ phận người cao tuổi không rành thiết bị thông minh và du khách nước ngoài mới đến dễ gặp phải 'khoảng cách số'. Vì vậy, nhiều địa phương đã ban hành chính sách cấm cửa hàng từ chối tiền mặt và nâng cấp tính năng liên kết thẻ quốc tế để tiến bộ công nghệ thực sự phục vụ mọi nhóm người.",
            6, 60,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "二维码", Phonetic = "èrwéimǎ", MeaningVi = "Mã QR", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "习以为常", Phonetic = "xíyǐwéicháng", MeaningVi = "Quen thuộc như lẽ thường", PartOfSpeech = "成语" },
                new ReadingGlossaryEntryDto { Word = "普及", Phonetic = "pǔjí", MeaningVi = "Phổ cập, lan rộng", PartOfSpeech = "动词/名词" },
                new ReadingGlossaryEntryDto { Word = "催生", Phonetic = "cuīshēng", MeaningVi = "Thúc đẩy sự ra đời của...", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "数字鸿沟", Phonetic = "shùzì hónggōu", MeaningVi = "Khoảng cách số (digital divide)", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "惠及", Phonetic = "huìjí", MeaningVi = "Mang lại lợi ích cho", PartOfSpeech = "动词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-5-1", Question = "根据第二段，移动支付对小微商户有什么积极作用？", Options = new() { "取消了所有房租", "降低了交易成本并提升了经营效率", "减少了外卖订单", "替代了厨师工作" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '极大地降低了交易成本... 为小微商户带来了前所未有的经营效率'." },
                new ReadingQuestionDto { Id = "zh-5-2", Question = "文中提到的“数字鸿沟”主要影响哪些群体？", Options = new() { "大学生和程序员", "不熟悉智能设备的老年人和外国游客", "银行员工", "商场经理" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: '部分不熟悉智能设备的老年人以及初来乍到的外国游客'." },
                new ReadingQuestionDto { Id = "zh-5-3", Question = "为了解决上述问题，多地采取了什么措施？", Options = new() { "禁止使用二维码", "规定商家不得拒收现金并升级外卡绑定功能", "停止发展共享单车", "向游客收取额外费用" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: '明确规定商家不得拒收现金，并推动外卡绑定功能升级'." }
            }),

        // ==================== CHINESE HSK 6 ====================
        ReadingCatalog.Build(
            "zh", "HSK 6", "Bình luận Văn hóa & Toàn cầu hóa",
            "“和而不同”：跨文化对话中的东方智慧",
            "在信息瞬息万变的全球化时代，不同文明之间的接触前所未有地频繁，却也时常因价值观念和表达习惯的差异而产生误解。两千多年前，《论语》中提出“君子和而不同”的命题，恰恰为当代跨文化交流提供了一把发人深省的钥匙。\n\n所谓“和”，并非要求各方消弭个性、趋于单一的“同”，而是在充分尊重差异的前提下寻求互补与共生。正如交响乐团中不同乐器各具音色，唯有彼此倾听、恰如其分地配合，方能奏出和谐悦耳的乐章；若强求所有乐器发出完全一致的声响，音乐便失去了层次与生命力。\n\n在学习外语的过程中，这种胸怀尤为珍贵。真正高阶的语言使用者，不仅熟稔语法规则与词汇搭配，更能透过字里行间体察他者的历史语境与审美情趣，从而在多元世界中游刃有余地搭建理解之桥。",
            "Zài xìnxī shùnxī wànbiàn de quánqiúhuà shídài, bùtóng wénmíng zhījiān de jiēchù qiánsuǒwèiyǒu de pínfán... Liǎngqiān duō nián qián, 'Lúnyǔ' zhōng tíchū 'jūnzǐ hé ér bùtóng' de mìngtí, qiàqià wèi dāngdài kuàwénhuà jiāoliú tígōng le yī bǎ fārénshēnxǐng de yàoshi.",
            "Trong kỷ nguyên toàn cầu hóa với thông tin biến đổi từng giây, sự tiếp xúc giữa các nền văn minh trở nên dày đặc chưa từng thấy, nhưng cũng thường nảy sinh hiểu lầm do khác biệt về hệ giá trị và thói quen diễn đạt. Hơn hai nghìn năm trước, 'Luận Ngữ' đã nêu ra mệnh đề 'Quân tử hòa nhi bất đồng', quả thực mang lại một chiếc chìa khóa sâu sắc cho giao lưu liên văn hóa đương đại.\n\nCái gọi là 'hòa' tuyệt nhiên không phải đòi hỏi các bên xóa bỏ cá tính để trở nên đơn điệu giống hệt nhau ('đồng'), mà là tìm kiếm sự bổ trợ và cộng sinh trên tiền đề tôn trọng đầy đủ sự khác biệt. Cũng như trong dàn nhạc giao hưởng, mỗi nhạc cụ có âm sắc riêng, chỉ khi biết lắng nghe và phối hợp đúng mực mới tạo nên bản hòa tấu du dương; nếu ép mọi nhạc cụ phát ra cùng một âm thanh, âm nhạc sẽ đánh mất chiều sâu và sức sống.\n\nTrong hành trình học ngoại ngữ, tâm thế ấy càng quý giá. Người sử dụng ngôn ngữ ở trình độ cao không chỉ thông thạo quy tắc ngữ pháp và kết hợp từ, mà còn cảm nhận được bối cảnh lịch sử và mỹ cảm của nền văn hóa khác đằng sau câu chữ, từ đó ung dung bắc nên nhịp cầu thấu hiểu giữa thế giới đa nguyên.",
            7, 70,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "瞬息万变", Phonetic = "shùnxī wànbiàn", MeaningVi = "Biến đổi khôn lường trong chớp mắt", PartOfSpeech = "成语" },
                new ReadingGlossaryEntryDto { Word = "发人深省", Phonetic = "fārénshēnxǐng", MeaningVi = "Khiến người ta phải suy ngẫm sâu sắc", PartOfSpeech = "成语" },
                new ReadingGlossaryEntryDto { Word = "消弭", Phonetic = "xiāomǐ", MeaningVi = "Xóa bỏ, triệt tiêu", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "共生", Phonetic = "gòngshēng", MeaningVi = "Cộng sinh, cùng tồn tại phát triển", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "熟稔", Phonetic = "shúrěn", MeaningVi = "Thành thạo, am hiểu sâu sắc", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "游刃有余", Phonetic = "yóurèn yǒuyú", MeaningVi = "Thành thạo, xử lý nhẹ nhàng ung dung", PartOfSpeech = "成语" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-6-1", Question = "根据第二段，作者如何区分“和”与“同”？", Options = new() { "“和”要求所有人想法完全一致", "“和”是在尊重差异的基础上互补共生，而“同”是消弭个性的单一化", "“同”比“和”更有生命力", "两者含义完全相同" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '所谓“和”，并非要求各方消弭个性、趋于单一的“同”，而是在充分尊重差异的前提下寻求互补与共生'." },
                new ReadingQuestionDto { Id = "zh-6-2", Question = "文中用交响乐团作比喻，意在说明什么？", Options = new() { "学习外语必须先学音乐", "不同文化的独特之处相互配合才能产生真正的和谐", "所有乐器应该演奏相同音高", "古典音乐比现代音乐更受欢迎" }, CorrectIndex = 1, ExplanationVi = "Dàn nhạc giao hưởng minh họa rằng mỗi nhạc cụ giữ âm sắc riêng và phối hợp mới tạo nên vẻ đẹp hài hòa." },
                new ReadingQuestionDto { Id = "zh-6-3", Question = "作者认为高阶语言学习者除掌握语法词汇外，还应具备什么能力？", Options = new() { "只关注考试分数", "透过语言体察他者的历史语境与审美情趣", "避免接触陌生文化", "用单一模板翻译所有文章" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: '更能透过字里行间体察他者的历史语境与审美情趣'." }
            })
    };
}
