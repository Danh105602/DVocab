using DVocab.Application.DTOs;
using DVocab.Domain.Entities;

namespace DVocab.Infrastructure.Persistence.SeedData.Readings;

public static class ChineseReadingsExtra
{
    public static List<ReadingPassage> Build() => new()
    {
        // ==================== CHINESE HSK 1 (#2 & #3) ====================
        ReadingCatalog.Build(
            "zh", "HSK 1", "Giới thiệu gia đình & Nghề nghiệp",
            "介绍我的幸福家庭",
            "大家好！我叫明安，今年二十岁，是大学二年级的学生。我家有四口人：爸爸、妈妈、姐姐和我。\n\n我爸爸是一名医生，在医院工作，他每天都很忙，但是非常爱我们。我妈妈是中学老师，她教汉语，学生们都很喜欢她。我姐姐在北京一家公司工作，周末常常打电话回家。\n\n晚上我们一起吃晚饭，聊天看电视，我觉得我的家很温暖。",
            "Dàjiā hǎo! Wǒ jiào Míng'ān, jīnnián èrshí suì, shì dàxué èrniánjí de xuéshēng. Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.\nWǒ bàba shì yī míng yīshēng, zài yīyuàn gōngzuò... Wǒ māma shì zhōngxué lǎoshī, tā jiāo Hànyǔ... Wǒ jiějie zài Běijīng yī jiā gōngsī gōngzuò.",
            "Chào mọi người! Mình tên Minh An, năm nay 20 tuổi, là sinh viên năm hai đại học. Nhà mình có 4 người: bố, mẹ, chị gái và mình.\n\nBố mình là bác sĩ, làm việc ở bệnh viện, mỗi ngày bố đều rất bận nhưng vô cùng yêu thương gia đình. Mẹ mình là giáo viên trung học, mẹ dạy tiếng Trung và học sinh đều rất quý mẹ. Chị gái mình làm việc tại một công ty ở Bắc Kinh, cuối tuần thường gọi điện về nhà.\n\nBuổi tối nhà mình cùng ăn cơm, trò chuyện xem tivi, mình thấy gia đình mình thật ấm áp.",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "医生", Phonetic = "yīshēng", MeaningVi = "Bác sĩ", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "医院", Phonetic = "yīyuàn", MeaningVi = "Bệnh viện", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "中学", Phonetic = "zhōngxué", MeaningVi = "Trường trung học", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "公司", Phonetic = "gōngsī", MeaningVi = "Công ty", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "聊天", Phonetic = "liáotiān", MeaningVi = "Trò chuyện tán gẫu", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "温暖", Phonetic = "wēnnuǎn", MeaningVi = "Ấm áp", PartOfSpeech = "形容词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-1b-1", Question = "明安的妈妈做什么工作？", Options = new() { "医生", "中学老师", "公司职员", "服务员" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '我妈妈是中学老师，她教汉语'." },
                new ReadingQuestionDto { Id = "zh-1b-2", Question = "明安的姐姐在哪里工作？", Options = new() { "在医院", "在学校", "在北京一家公司", "在奶茶店" }, CorrectIndex = 2, ExplanationVi = "Đoạn 2: '我姐姐在北京一家公司工作'." },
                new ReadingQuestionDto { Id = "zh-1b-3", Question = "明安家有几口人？", Options = new() { "三口人", "四口人", "五口人", "六口人" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: '我家有四口人：爸爸、妈妈、姐姐和我'." }
            }),

        ReadingCatalog.Build(
            "zh", "HSK 1", "Mua hoa quả tại chợ sáng",
            "早市买水果",
            "老板：早上好！今天的水果都很新鲜，你想买点儿什么？\n\n小美：你好！请问苹果多少钱一斤？\n\n老板：红苹果六块钱一斤，很甜。香蕉四块钱一斤，西瓜也很便宜。\n\n小美：那我要两斤苹果和一斤香蕉。一共十六块钱，对吗？我用手机扫码付款，谢谢老板！",
            "Lǎobǎn: Zǎoshang hǎo! Jīntiān de shuǐguǒ dōu hěn xīnxiān, nǐ xiǎng mǎi diǎnr shénme?\nXiǎoměi: Nǐ hǎo! Qǐngwèn píngguǒ duōshao qián yī jīn?\nLǎobǎn: Hóng píngguǒ liù kuài qián yī jīn, hěn tián. Xiāngjiāo sì kuài qián yī jīn, xīguā yě hěn piányi.\nXiǎoměi: Nà wǒ yào liǎng jīn píngguǒ hé yī jīn xiāngjiāo. Yīgòng shíliù kuài qián, duì ma? Wǒ yòng shǒujī sǎomǎ fùkuǎn, xièxie lǎobǎn!",
            "Chủ quán: Chào buổi sáng! Hoa quả hôm nay đều rất tươi, cháu muốn mua gì nào?\n\nTiểu Mỹ: Cháu chào chú! Xin hỏi táo bao nhiêu tiền một cân (500g) ạ?\n\nChủ quán: Táo đỏ 6 tệ một cân, rất ngọt. Chuối 4 tệ một cân, dưa hấu cũng rất rẻ.\n\nTiểu Mỹ: Vậy cho cháu 2 cân táo và 1 cân chuối ạ. Tổng cộng 16 tệ đúng không ạ? Cháu quét mã điện thoại thanh toán, cảm ơn chú!",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "新鲜", Phonetic = "xīnxiān", MeaningVi = "Tươi mới", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "一斤", Phonetic = "yī jīn", MeaningVi = "Một cân Trung Quốc (500g)", PartOfSpeech = "数量词" },
                new ReadingGlossaryEntryDto { Word = "香蕉", Phonetic = "xiāngjiāo", MeaningVi = "Quả chuối", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "便宜", Phonetic = "piányi", MeaningVi = "Rẻ", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "一共", Phonetic = "yīgòng", MeaningVi = "Tổng cộng", PartOfSpeech = "副词" },
                new ReadingGlossaryEntryDto { Word = "扫码付款", Phonetic = "sǎomǎ fùkuǎn", MeaningVi = "Quét mã thanh toán", PartOfSpeech = "短语" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-1c-1", Question = "红苹果多少钱一斤？", Options = new() { "四块钱", "六块钱", "十块钱", "十六块钱" }, CorrectIndex = 1, ExplanationVi = "Chủ quán nói: '红苹果六块钱一斤'." },
                new ReadingQuestionDto { Id = "zh-1c-2", Question = "小美买了什么水果？", Options = new() { "两斤西瓜", "两斤苹果和一斤香蕉", "三斤香蕉", "一斤苹果和一斤西瓜" }, CorrectIndex = 1, ExplanationVi = "Tiểu Mỹ mua: '两斤苹果和一斤香蕉'." },
                new ReadingQuestionDto { Id = "zh-1c-3", Question = "小美怎么付钱？", Options = new() { "用现金", "用手机扫码付款", "用银行卡", "明天再付" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: '我用手机扫码付款'." }
            }),

        // ==================== CHINESE HSK 2 (#2 & #3) ====================
        ReadingCatalog.Build(
            "zh", "HSK 2", "Khám cảm cúm tại phòng y tế trường",
            "在校医院看感冒",
            "昨天晚上北京突然降温，我回家的时候忘了穿外套，今天早上起床就觉得头疼，还有点儿发烧。室友陪我去了学校旁边的校医院。\n\n医生给我量了体温，说我得了普通感冒，不用太担心。医生给我开了两种药，让我每天吃三次，饭后半小时用温水喝。他还提醒我这两天要多喝热水、早点儿休息，不要吃太辣的东西。\n\n我向老师请了一天假，希望睡一觉明天就能好起来。",
            "Zuótiān wǎnshang Běijīng tūrán jiàngwēn, wǒ huíjiā de shíhou wàng le chuān wàitào, jīntiān zǎoshang qǐchuáng jiù juéde tóuténg, hái yǒudiǎnr fāshāo. Shìyǒu péi wǒ qù le xuéxiào pángbiān de xiàoyīyuàn.",
            "Tối qua Bắc Kinh đột ngột trở lạnh, lúc về nhà tôi quên mặc áo khoác nên sáng nay thức dậy thấy đau đầu và hơi sốt. Bạn cùng phòng đi cùng tôi đến phòng y tế ngay cạnh trường.\n\nBác sĩ đo nhiệt độ cho tôi rồi bảo tôi bị cảm cúm thông thường, không cần quá lo lắng. Bác sĩ kê hai loại thuốc, dặn mỗi ngày uống 3 lần với nước ấm sau bữa ăn nửa tiếng. Bác sĩ còn nhắc hai ngày này uống nhiều nước ấm, nghỉ ngơi sớm và đừng ăn đồ quá cay.\n\nTôi đã xin cô giáo nghỉ một ngày, hy vọng ngủ một giấc ngày mai sẽ khỏe lại.",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "降温", Phonetic = "jiàngwēn", MeaningVi = "Giảm nhiệt độ, trở lạnh", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "发烧", Phonetic = "fāshāo", MeaningVi = "Bị sốt", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "室友", Phonetic = "shìyǒu", MeaningVi = "Bạn cùng phòng", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "体温", Phonetic = "tǐwēn", MeaningVi = "Nhiệt độ cơ thể", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "提醒", Phonetic = "tíxǐng", MeaningVi = "Nhắc nhở", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "请假", Phonetic = "qǐngjià", MeaningVi = "Xin nghỉ phép", PartOfSpeech = "动宾" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-2b-1", Question = "作者为什么感冒了？", Options = new() { "吃了太多冰淇淋", "昨天降温忘了穿外套", "游泳时间太长", "喝了冷水" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: '昨天晚上北京突然降温，我回家的时候忘了穿外套'." },
                new ReadingQuestionDto { Id = "zh-2b-2", Question = "医生让作者怎么吃药？", Options = new() { "每天吃一次，饭前吃", "每天吃三次，饭后半小时用温水喝", "晚上睡前吃", "不用吃药" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '每天吃三次，饭后半小时用温水喝'." },
                new ReadingQuestionDto { Id = "zh-2b-3", Question = "医生建议作者这两天不要吃什么？", Options = new() { "热水", "水果", "太辣的东西", "米饭" }, CorrectIndex = 2, ExplanationVi = "Đoạn 2: '不要吃太辣的东西' (đừng ăn đồ quá cay)." }
            }),

        ReadingCatalog.Build(
            "zh", "HSK 2", "Đặt giao đồ ăn & Đánh giá đơn hàng",
            "雨天点外卖",
            "今天中午外面下着大雨，我和同事都不想出门吃饭，于是决定在手机上点外卖。我们选了一家评分很高的川菜馆，点了一份宫保鸡丁、一份西红柿炒鸡蛋和两碗米饭。\n\n因为下雨路上有点儿堵车，外卖软件显示需要三十五分钟才能送到。没想到外卖小哥非常辛苦，只用了二十五分钟就把热腾腾的饭菜送到了公司前台。\n\n我们马上给了他一个五星好评，还留言说：“雨天骑车请一定注意安全，谢谢您！”",
            "Jīntiān zhōngwǔ wàimiàn xiàzhe dàyǔ, wǒ hé tóngshì dōu bù xiǎng chūmén chīfàn, yúshì juédìng zài shǒujī shàng diǎn wàimài.",
            "Trưa nay bên ngoài mưa to, tôi và đồng nghiệp đều không muốn ra ngoài ăn nên quyết định đặt đồ giao tận nơi trên điện thoại. Chúng tôi chọn một quán đồ Tứ Xuyên có điểm đánh giá rất cao, gọi một phần gà Kung Pao, một phần trứng xào cà chua và hai bát cơm.\n\nVì trời mưa đường hơi tắc nên ứng dụng báo cần 35 phút mới giao tới. Không ngờ anh shipper rất vất vả, chỉ mất 25 phút đã mang hộp cơm nóng hổi đến tận quầy lễ tân công ty.\n\nChúng tôi lập tức chấm 5 sao khen ngợi và để lại lời nhắn: 'Trời mưa chạy xe xin nhớ chú ý an toàn, cảm ơn anh!'",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "同事", Phonetic = "tóngshì", MeaningVi = "Đồng nghiệp", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "外卖", Phonetic = "wàimài", MeaningVi = "Đồ ăn giao tận nơi", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "堵车", Phonetic = "dǔchē", MeaningVi = "Tắc đường, kẹt xe", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "热腾腾", Phonetic = "rètēngtēng", MeaningVi = "Nóng hổi bốc khói", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "前台", Phonetic = "qiántái", MeaningVi = "Quầy lễ tân", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "好评", Phonetic = "hǎopíng", MeaningVi = "Đánh giá tốt (5 sao)", PartOfSpeech = "名词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-2c-1", Question = "作者和同事为什么点外卖？", Options = new() { "公司没有餐厅", "外面下大雨不想出门", "外卖不要钱", "老板请客" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: '外面下着大雨，我和同事都不想出门吃饭'." },
                new ReadingQuestionDto { Id = "zh-2c-2", Question = "外卖实际上用了多长时间送到？", Options = new() { "十分钟", "二十五分钟", "三十五分钟", "一个小时" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '只用了二十五分钟就把热腾腾的饭菜送到了公司前台'." },
                new ReadingQuestionDto { Id = "zh-2c-3", Question = "作者最后做了什么？", Options = new() { "取消了订单", "给了五星好评并提醒注意安全", "自己下楼做饭", "打电话投诉" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: '马上给了他一个五星好评，还留言说雨天骑车请一定注意安全'." }
            }),

        // ==================== CHINESE HSK 3 (#2 & #3) ====================
        ReadingCatalog.Build(
            "zh", "HSK 3", "Trải nghiệm gói sủi cảo đón Tết Nguyên Đán",
            "第一次和朋友一起包饺子",
            "今年春节，我没有回国，中国朋友林浩热情地邀请我去他家一起过除夕。刚进门，我就闻到了厨房里香喷喷的味道，客厅的窗户上还贴着红色的“福”字。\n\n晚饭前，林浩的妈妈教我包饺子。一开始，我包的饺子总是露馅儿，样子奇奇怪怪的，引得大家哈哈大笑。不过林妈妈耐心地一步一步示范，半个小时以后，我终于包出了几个又圆又漂亮的饺子。\n\n零点钟声响起时，大家围坐在一起吃着热气腾腾的饺子，虽然离家很远，但我心里一点儿也不孤单。",
            "Jīnnián Chūnjié, wǒ méiyǒu huíguó, Zhōngguó péngyou Línhào rèqíng de yāoqǐng wǒ qù tā jiā yīqǐ guò chúxī.",
            "Tết Nguyên Đán năm nay tôi không về nước, bạn người Trung Quốc Lâm Hạo nhiệt tình mời tôi sang nhà đón đêm Giao thừa. Vừa bước vào cửa, tôi đã ngửi thấy mùi thơm nức từ bếp, trên cửa sổ phòng khách còn dán chữ 'Phúc' màu đỏ.\n\nTrước bữa tối, mẹ của Lâm Hạo dạy tôi gói sủi cảo. Lúc đầu, bánh tôi gói cứ bị hở nhân, hình thù kỳ quặc khiến cả nhà cười vang. Nhưng mẹ Lâm kiên nhẫn làm mẫu từng bước, sau nửa tiếng tôi cuối cùng cũng gói được mấy chiếc sủi cảo tròn trịa đẹp mắt.\n\nKhi chuông 0 giờ vang lên, cả nhà quây quần thưởng thức sủi cảo nóng hổi, tuy xa nhà nhưng trong lòng tôi chẳng hề cô đơn chút nào.",
            4, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "邀请", Phonetic = "yāoqǐng", MeaningVi = "Mời (tham dự/tới chơi)", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "除夕", Phonetic = "chúxī", MeaningVi = "Đêm Giao thừa", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "包饺子", Phonetic = "bāo jiǎozi", MeaningVi = "Gói bánh sủi cảo", PartOfSpeech = "动宾" },
                new ReadingGlossaryEntryDto { Word = "耐心", Phonetic = "nàixīn", MeaningVi = "Kiên nhẫn", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "示范", Phonetic = "shìfàn", MeaningVi = "Làm mẫu, hướng dẫn", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "孤单", Phonetic = "gūdān", MeaningVi = "Cô đơn", PartOfSpeech = "形容词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-3b-1", Question = "作者今年春节是怎么过的？", Options = new() { "坐飞机回国了", "在中国朋友林浩家一起过除夕", "一个人在宿舍睡觉", "去上海旅游" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: '中国朋友林浩热情地邀请我去他家一起过除夕'." },
                new ReadingQuestionDto { Id = "zh-3b-2", Question = "刚开始包饺子时发生了什么？", Options = new() { "作者包得比林妈妈还好", "总是露馅儿，样子奇奇怪怪的", "饺子皮卖完了", "作者不想学" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '一开始，我包的饺子总是露馅儿，样子奇奇怪怪的'." },
                new ReadingQuestionDto { Id = "zh-3b-3", Question = "这个除夕夜作者的感受是什么？", Options = new() { "非常想家很伤心", "虽然离家远但一点儿也不孤单", "觉得饺子太咸了", "很后悔没买机票" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: '虽然离家很远，但我心里一点儿也不孤单'." }
            }),

        ReadingCatalog.Build(
            "zh", "HSK 3", "Kinh nghiệm thuê phòng gần ga tàu điện ngầm",
            "在城市租房要注意什么？",
            "毕业以后，很多年轻人来到大城市工作，第一件大事就是找房子。我自己换过三次住处，总结出几条特别有用的租房经验。\n\n首先，交通比房间大小更重要。如果房子离地铁站步行不超过十分钟，每天上下班就能节省将近一个小时。其次，看房时一定要仔细检查空调、热水器和网络信号，最好白天和晚上各看一次，了解周围是否安静。\n\n最后，签合同时要确认水电费、物业费怎么计算，把重要条款写清楚，这样住进去以后才能省心又安心。",
            "Bìyè yǐhòu, hěnduō niánqīngrén láidào dà chéngshì gōngzuò, dì yī jiàn dàshì jiùshì zhǎo fángzi.",
            "Sau khi tốt nghiệp, nhiều bạn trẻ đến thành phố lớn làm việc và việc lớn đầu tiên là tìm nhà thuê. Bản thân tôi đã chuyển chỗ ở 3 lần nên đúc kết được vài kinh nghiệm thuê nhà cực kỳ hữu ích.\n\nĐầu tiên, giao thông quan trọng hơn diện tích phòng. Nếu nhà cách ga tàu điện ngầm không quá 10 phút đi bộ, mỗi ngày đi làm sẽ tiết kiệm được gần một tiếng. Thứ hai, khi xem phòng nhất định phải kiểm tra kỹ điều hòa, bình nóng lạnh và sóng mạng, tốt nhất xem cả ban ngày lẫn buổi tối để biết xung quanh có yên tĩnh không.\n\nCuối cùng, lúc ký hợp đồng cần xác nhận rõ cách tính tiền điện nước, phí quản lý và ghi rõ các điều khoản quan trọng để ở vào vừa nhàn tâm vừa an toàn.",
            4, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "毕业", Phonetic = "bìyè", MeaningVi = "Tốt nghiệp", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "经验", Phonetic = "jīngyàn", MeaningVi = "Kinh nghiệm", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "节省", Phonetic = "jiéshěng", MeaningVi = "Tiết kiệm (thời gian/tiền)", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "仔细", Phonetic = "zǐxì", MeaningVi = "Cẩn thận, kỹ lưỡng", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "合同", Phonetic = "hétong", MeaningVi = "Hợp đồng", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "省心", Phonetic = "shěngxīn", MeaningVi = "Đỡ phải lo nghĩ, yên tâm", PartOfSpeech = "形容词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-3c-1", Question = "作者认为租房时什么比房间大小更重要？", Options = new() { "楼层高", "交通方便（离地铁站近）", "家具颜色", "有游泳池" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '首先，交通比房间大小更重要。如果房子离地铁站步行不超过十分钟...'." },
                new ReadingQuestionDto { Id = "zh-3c-2", Question = "为什么建议白天和晚上各看一次房？", Options = new() { "为了和房东吃饭", "为了了解周围环境是否安静", "为了多拍照片", "为了等公交车" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '最好白天和晚上各看一次，了解周围是否安静'." },
                new ReadingQuestionDto { Id = "zh-3c-3", Question = "签合同时应该特别确认什么？", Options = new() { "邻居的工作", "水电费和物业费的计算方式", "地铁票价", "附近饭馆的菜单" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: '签合同时要确认水电费、物业费怎么计算'." }
            }),

        // ==================== CHINESE HSK 4 (#2 & #3) ====================
        ReadingCatalog.Build(
            "zh", "HSK 4", "Trải nghiệm phỏng vấn làm thêm tại hiệu sách",
            "独立书店兼职面试记",
            "上周末，我去市中心一家很有特色的独立书店参加兼职面试。这家书店不仅卖书，还经常举办作者分享会，所以我一直梦想着能在那儿工作。\n\n面试官并没有问很多难懂的理论问题，而是让我现场向一位“顾客”推荐一本最近读过的书。起初我有点儿紧张，但想到自己最喜欢的科普读物，很快便平静下来，自然地介绍了书里的核心观点和阅读感受。\n\n第二天上午，店长就通知我通过了面试。她告诉我，比起完美背诵书目清单，真诚地热爱阅读、善于倾听顾客需求才是最打动她的地方。",
            "Shàng zhōumò, wǒ qù shìzhōngxīn yī jiā hěn yǒu tèsè de dúlì shūdiàn cānjiā jiānzhí miànshì.",
            "Cuối tuần trước, tôi đến một hiệu sách độc lập rất có phong cách ở trung tâm thành phố để phỏng vấn làm thêm. Hiệu sách này không chỉ bán sách mà còn thường tổ chức buổi giao lưu tác giả nên tôi luôn mơ ước được làm việc ở đó.\n\nNgười phỏng vấn không hỏi nhiều câu lý thuyết khó hiểu, mà yêu cầu tôi trực tiếp giới thiệu cho một 'khách hàng' một cuốn sách vừa đọc gần đây. Ban đầu tôi hơi hồi hộp, nhưng khi nghĩ tới cuốn sách khoa học thường thức yêu thích nhất, tôi nhanh chóng bình tĩnh lại và chia sẻ tự nhiên quan điểm cốt lõi cùng cảm nhận khi đọc.\n\nSáng hôm sau, quản lý cửa hàng đã báo tôi đỗ phỏng vấn. Chị bảo rằng so với việc học thuộc lòng danh mục sách, tình yêu đọc sách chân thành và khả năng lắng nghe nhu cầu khách hàng mới là điều thuyết phục chị nhất.",
            5, 50,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "兼职", Phonetic = "jiānzhí", MeaningVi = "Làm thêm bán thời gian", PartOfSpeech = "名词/动词" },
                new ReadingGlossaryEntryDto { Word = "面试", Phonetic = "miànshì", MeaningVi = "Phỏng vấn xin việc", PartOfSpeech = "动词/名词" },
                new ReadingGlossaryEntryDto { Word = "推荐", Phonetic = "tuījiàn", MeaningVi = "Giới thiệu, đề xuất", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "紧张", Phonetic = "jǐnzhāng", MeaningVi = "Hồi hộp, căng thẳng", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "真诚", Phonetic = "zhēnchéng", MeaningVi = "Chân thành", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "倾听", Phonetic = "qīngtīng", MeaningVi = "Lắng nghe chăm chú", PartOfSpeech = "动词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-4b-1", Question = "面试官在现场让作者完成了什么任务？", Options = new() { "背诵一百本书名", "向顾客推荐一本最近读过的书", "整理仓库里的旧书", "翻译一篇文章" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '让我现场向一位“顾客”推荐一本最近读过的书'." },
                new ReadingQuestionDto { Id = "zh-4b-2", Question = "店长最看重作者的哪一点？", Options = new() { "说话速度很快", "真诚热爱阅读并善于倾听顾客需求", "家离书店很近", "拥有十年销售经验" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: '真诚地热爱阅读、善于倾听顾客需求才是最打动她的地方'." },
                new ReadingQuestionDto { Id = "zh-4b-3", Question = "作者什么时候得知面试结果？", Options = new() { "一个月以后", "第二天上午", "一周之后", "面试刚结束一分钟" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: '第二天上午，店长就通知我通过了面试'." }
            }),

        ReadingCatalog.Build(
            "zh", "HSK 4", "Văn hóa trà hiện đại & Lối sống khỏe",
            "新中式茶饮：传统茶文化的年轻表达",
            "过去，很多人认为喝茶是中老年人的习惯，年轻人更偏爱咖啡或碳酸饮料。然而近几年，结合了传统名茶、鲜奶与当季水果的“新中式茶饮”在街头巷尾迅速流行起来。\n\n与高糖分的传统奶茶不同，如今越来越多的消费者主动选择“无糖”或“三分糖”，并且关注茶叶的产地与烘焙工艺。许多茶饮品牌也在门店设计中融入了书法、竹林和陶瓷元素，让喝茶成为一种既时尚又放松的社交方式。\n\n这种潮流说明，传统文化并不是过时的符号，只要结合当代人的健康需求与审美趣味，依然能焕发出勃勃生机。",
            "Guòqù, hěnduō rén rènwéi hēchá shì zhōng-lǎoniánrén de xíguàn, niánqīngrén gèng piān'ài kāfēi huò tànsuān yǐnliào.",
            "Trước kia nhiều người cho rằng uống trà là thói quen của người trung niên và cao tuổi, còn giới trẻ thích cà phê hay nước ngọt có ga hơn. Thế nhưng vài năm gần đây, 'trà kiểu Trung mới' kết hợp giữa danh trà truyền thống, sữa tươi và trái cây theo mùa đã nhanh chóng phổ biến khắp đường phố.\n\nKhác với trà sữa nhiều đường trước đây, ngày càng nhiều người tiêu dùng chủ động chọn 'không đường' hoặc '30% đường', đồng thời quan tâm đến xuất xứ lá trà và kỹ thuật sao trà. Nhiều thương hiệu cũng đưa thư pháp, rừng trúc và gốm sứ vào thiết kế quán, biến việc uống trà thành cách giao lưu vừa thời thượng vừa thư giãn.\n\nXu hướng này chứng tỏ văn hóa truyền thống không phải biểu tượng lỗi thời; chỉ cần kết hợp với nhu cầu sức khỏe và gu thẩm mỹ đương đại, nó vẫn tỏa ra sức sống mãnh liệt.",
            5, 50,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "偏爱", Phonetic = "piān'ài", MeaningVi = "Thiên vị, ưa thích hơn", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "产地", Phonetic = "chǎndì", MeaningVi = "Vùng xuất xứ, nơi sản xuất", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "融入", Phonetic = "róngrù", MeaningVi = "Hòa quyện, đưa vào", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "社交", Phonetic = "shèjiāo", MeaningVi = "Giao lưu xã hội", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "过时", Phonetic = "guòshí", MeaningVi = "Lỗi thời", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "生机", Phonetic = "shēngjī", MeaningVi = "Sức sống", PartOfSpeech = "名词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-4c-1", Question = "如今年轻消费者买新中式茶饮时有什么新趋势？", Options = new() { "只买最甜的饮料", "主动选择无糖或低糖并关注茶叶产地", "不再去实体店", "只喝碳酸饮料" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '主动选择“无糖”或“三分糖”，并且关注茶叶的产地与烘焙工艺'." },
                new ReadingQuestionDto { Id = "zh-4c-2", Question = "茶饮品牌如何在门店设计中体现传统文化？", Options = new() { "取消座位", "融入书法、竹林和陶瓷元素", "只放外语广告", "用塑料杯代替一切" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '在门店设计中融入了书法、竹林和陶瓷元素'." },
                new ReadingQuestionDto { Id = "zh-4c-3", Question = "文章最后想表达的主要观点是什么？", Options = new() { "年轻人不喜欢传统文化", "传统文化结合现代健康与审美需求仍能焕发活力", "咖啡店很快会消失", "喝茶比运动更重要" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3 kết luận: văn hóa truyền thống kết hợp nhu cầu sức khỏe & thẩm mỹ hiện đại vẫn tràn đầy sức sống." }
            }),

        // ==================== CHINESE HSK 5 (#2 & #3) ====================
        ReadingCatalog.Build(
            "zh", "HSK 5", "Bản tin Công nghệ: Xe điện & Đổi pin nhanh",
            "三分钟换电：新能源汽车如何破解“里程焦虑”",
            "随着环保意识的增强，新能源汽车在全球市场上的份额不断攀升。但在很长一段时间里，长途出行时充电排队久、续航里程不足的“里程焦虑”，一直是阻碍部分消费者下单的关键痛点。\n\n为了化解这一难题，中国车企在普及超快充技术的同时，大力布局“换电站”网络。车主只需将汽车驶入全自动换电站，无需下车，机械臂便会在三分钟内将亏电电池更换为满电电池，耗时几乎与传统燃油车加油相当。\n\n业内专家指出，换电模式不仅节省了车主宝贵的等待时间，还实现了电池的集中检测与梯次利用，大大延长了动力电池的生命周期，为绿色交通提供了极具前景的新思路。",
            "Suízhe huánbǎo yìshi de zēngqiáng, xīn néngyuán qìchē zài quánqiú shìchǎng shàng de fèn'é bùduàn pānshēng.",
            "Cùng với ý thức bảo vệ môi trường ngày càng nâng cao, thị phần xe năng lượng mới trên toàn cầu không ngừng tăng trưởng. Tuy nhiên suốt thời gian dài, 'nỗi lo hết pin giữa đường' do phải xếp hàng sạc lâu và quãng đường chạy ngắn khi đi xa luôn là rào cản lớn khiến nhiều khách hàng ngần ngại.\n\nĐể giải bài toán này, các hãng xe Trung Quốc bên cạnh việc phổ cập sạc siêu nhanh đã đầu tư mạnh mạng lưới 'trạm đổi pin'. Chủ xe chỉ cần lái vào trạm tự động, không cần bước xuống xe, cánh tay robot sẽ thay khối pin cạn bằng pin đầy trong 3 phút, thời gian gần tương đương đổ xăng truyền thống.\n\nChuyên gia trong ngành nhận định mô hình đổi pin không chỉ tiết kiệm thời gian chờ đợi mà còn giúp kiểm tra tập trung và tái sử dụng pin theo cấp độ, kéo dài đáng kể vòng đời pin động lực và mở ra hướng đi đầy triển vọng cho giao thông xanh.",
            6, 60,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "攀升", Phonetic = "pānshēng", MeaningVi = "Tăng vọt, leo thang", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "焦虑", Phonetic = "jiāolǜ", MeaningVi = "Lo âu, bất an", PartOfSpeech = "名词/形容词" },
                new ReadingGlossaryEntryDto { Word = "阻碍", Phonetic = "zǔ'ài", MeaningVi = "Cản trở, ngăn cản", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "耗时", Phonetic = "hàoshí", MeaningVi = "Tốn thời gian", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "梯次利用", Phonetic = "tīcì lìyòng", MeaningVi = "Tái sử dụng phân tầng theo vòng đời", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "前景", Phonetic = "qiánjǐng", MeaningVi = "Triển vọng tương lai", PartOfSpeech = "名词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-5b-1", Question = "什么是阻碍部分消费者购买新能源车的“里程焦虑”？", Options = new() { "汽车颜色太少", "长途出行充电排队久且担心续航不足", "车内没有空调", "保险费用太低" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1 giải thích rõ: '长途出行时充电排队久、续航里程不足的里程焦虑'." },
                new ReadingQuestionDto { Id = "zh-5b-2", Question = "全自动换电站更换一块满电电池大约需要多久？", Options = new() { "三分钟", "三十分钟", "一小时", "两小时" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2: '机械臂便会在三分钟内将亏电电池更换为满电电池'." },
                new ReadingQuestionDto { Id = "zh-5b-3", Question = "除了节省时间外，换电模式还有什么优势？", Options = new() { "完全不需要电力", "便于电池集中检测与梯次利用，延长寿命", "降低道路限速", "替代所有公共交通" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: '实现了电池的集中检测与梯次利用，大大延长了动力电池的生命周期'." }
            }),

        ReadingCatalog.Build(
            "zh", "HSK 5", "Góc nhìn Xã hội: Khởi nghiệp tại thành phố nhỏ",
            "“逆向迁徙”：为什么越来越多年轻人选择小城生活？",
            "长期以来，奔赴北京、上海、深圳等一线大都市打拼，被视作高校毕业生实现梦想的标准路径。然而近年来，一股被称为“逆向迁徙”的潮流悄然兴起——越来越多具备专业技能的年轻人主动离开高房价、快节奏的超级城市，前往宜居的中小城市就业或创业。\n\n推动这一选择的关键因素在于远程办公的成熟和地方数字基建的完善。在二三线城市甚至风景秀丽的县城，人们既能通过互联网承接来自全国乃至海外的设计、编程和电商项目，又能以远低于大城市的成本享受宽敞的住房与从容的通勤。\n\n当然，小城并非毫无挑战，行业资源和晋升通道相对有限。但对新一代职场人而言，成功不再只有单一的财富刻度，工作与生活之间的平衡同样值得全力争取。",
            "Chángqī yǐlái, bēnfù Běijīng, Shànghǎi, Shēnzhèn děng yīxiàn dàdūshì dǎpīn, bèi shìzuò gāoxiào bìyèshēng shíxiàn mèngxiǎng de biāozhǔn lùjìng.",
            "Từ lâu, đổ về các đại đô thị hạng nhất như Bắc Kinh, Thượng Hải, Thâm Quyến lập nghiệp được xem là lộ trình tiêu chuẩn của sinh viên tốt nghiệp. Thế nhưng vài năm gần đây, làn sóng 'di cư ngược' âm thầm trỗi dậy — ngày càng nhiều bạn trẻ có kỹ năng chuyên môn chủ động rời bỏ siêu đô thị giá nhà cao, nhịp sống hối hả để đến các thành phố vừa và nhỏ đáng sống làm việc hoặc khởi nghiệp.\n\nYếu tố then chốt thúc đẩy lựa chọn này là sự trưởng thành của làm việc từ xa và hạ tầng số địa phương hoàn thiện. Ở đô thị hạng hai, hạng ba hay thậm chí huyện lỵ phong cảnh hữu tình, họ vừa nhận được dự án thiết kế, lập trình, thương mại điện tử khắp cả nước và quốc tế qua internet, vừa tận hưởng nhà ở rộng rãi và đi lại thảnh thơi với chi phí thấp hơn nhiều.\n\nDĩ nhiên thành phố nhỏ không phải không có thách thức khi nguồn lực ngành và cơ hội thăng tiến hạn chế hơn. Nhưng với thế hệ đi làm mới, thành công không còn chỉ đo bằng một thước đo tiền bạc duy nhất, mà sự cân bằng công việc - cuộc sống cũng xứng đáng được theo đuổi.",
            6, 60,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "打拼", Phonetic = "dǎpīn", MeaningVi = "Phấn đấu, lăn lộn lập nghiệp", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "悄然", Phonetic = "qiǎorán", MeaningVi = "Âm thầm, lặng lẽ", PartOfSpeech = "副词" },
                new ReadingGlossaryEntryDto { Word = "宜居", Phonetic = "yíjū", MeaningVi = "Đáng sống, dễ chịu để sinh sống", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "基建", Phonetic = "jījiàn", MeaningVi = "Cơ sở hạ tầng", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "从容", Phonetic = "cóngróng", MeaningVi = "Thung dung, ung dung không vội vã", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "晋升", Phonetic = "jìnshēng", MeaningVi = "Thăng tiến chức vụ", PartOfSpeech = "动词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-5c-1", Question = "文中“逆向迁徙”指的是什么现象？", Options = new() { "农村居民全部迁往一线城市", "年轻人离开一线大都市，前往中小城市工作或创业", "企业停止招聘毕业生", "人们只出国旅游不工作" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1 định nghĩa trực tiếp: rời thành phố siêu lớn về thành phố vừa và nhỏ làm việc/khởi nghiệp." },
                new ReadingQuestionDto { Id = "zh-5c-2", Question = "是什么条件使年轻人在小城也能承接全国乃至海外项目？", Options = new() { "远程办公成熟与地方数字基建完善", "机票全部免费", "大城市关闭了写字楼", "不再需要互联网" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2: '远程办公的成熟和地方数字基建的完善'." },
                new ReadingQuestionDto { Id = "zh-5c-3", Question = "关于小城生活的局限性，文章提到了什么？", Options = new() { "空气质量极差", "行业资源和晋升通道相对有限", "完全没有住房", "物价比上海还贵" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: '行业资源和晋升通道相对有限'." }
            }),

        // ==================== CHINESE HSK 6 (#2 & #3) ====================
        ReadingCatalog.Build(
            "zh", "HSK 6", "Mỹ học Truyền thống & Triết lý Đời sống",
            "留白的艺术：从水墨画到现代生活哲学",
            "观赏中国传统水墨画时，最令人叹服的往往并非笔墨最浓密之处，而是画面上大面积刻意保留的空白——这便是东方美学中独具匠心的“留白”。画家寥寥数笔勾勒出远山与孤舟，其余的烟波浩渺则交由观者以想象力去补足，从而达到“无画处皆成妙境”的艺术境界。\n\n反观当代都市人的生活节奏，我们似乎患上了某种“填满焦虑”：日程表被会议与通知塞得密不透风，连通勤与睡前的碎片时间也被短视频彻底占据。殊不知，当感官长期处于超负荷运转状态，创造力与内心的敏锐度反而会在喧嚣中逐渐钝化。\n\n将“留白”引入现代生活，并非消极懈怠，而是一种主动为思维留出呼吸空间的智慧。唯有敢于在忙碌之余保留片刻静默，灵感与自省才得以在空明的心境中悄然生发。",
            "Guānshǎng Zhōngguó chuántǒng shuǐmòhuà shí, zuì lìngrén tànfú de wǎngwǎng bìngfēi bǐmò zuì nóngmì zhīchù, ér shì huàmiàn shàng dàmiànjī kèyì bǎoliú de kòngbái — zhè biànshì 'liúbái'.",
            "Khi thưởng lãm tranh thủy mặc truyền thống Trung Hoa, điều khiến người xem thán phục nhất thường không phải nơi mực bút dày đặc nhất, mà là khoảng trống lớn được cố ý giữ lại trên mặt giấy — đó chính là nghệ thuật 'Lưu bạch' (để khoảng trắng) đầy tinh tế trong mỹ học phương Đông. Họa sĩ chỉ dùng vài nét phác họa núi xa và con thuyền lẻ loi, còn lại cả mênh mang khói sóng giao cho trí tưởng tượng của người thưởng tranh tự lấp đầy, đạt tới cảnh giới 'nơi không vẽ đều thành tuyệt cảnh'.\n\nNhìn lại nhịp sống đô thị đương đại, dường như chúng ta mắc phải chứng 'lo âu khoảng trống': lịch trình bị cuộc họp và thông báo nhét kín không kẽ hở, ngay cả thời gian vụn lúc đi đường hay trước khi ngủ cũng bị video ngắn chiếm trọn. Đâu biết rằng khi giác quan vận hành quá tải kéo dài, sức sáng tạo và độ nhạy bén nội tâm lại dần cùn mòn giữa ồn ào.\n\nĐưa 'Lưu bạch' vào đời sống hiện đại hoàn toàn không phải buông thả thụ động, mà là trí tuệ chủ động dành khoảng thở cho tư duy. Chỉ khi dám giữ lại đôi phút tĩnh lặng giữa bộn bề, cảm hứng và sự tự chiêm nghiệm mới có thể lặng lẽ nảy nở trong tâm trí quang đãng.",
            7, 70,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "独具匠心", Phonetic = "dújù jiàngxīn", MeaningVi = "Độc đáo, tài hoa khéo léo", PartOfSpeech = "成语" },
                new ReadingGlossaryEntryDto { Word = "勾勒", Phonetic = "gōulè", MeaningVi = "Phác họa bằng vài nét chính", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "密不透风", Phonetic = "mì bù tòu fēng", MeaningVi = "Kín mít không kẽ hở", PartOfSpeech = "成语" },
                new ReadingGlossaryEntryDto { Word = "超负荷", Phonetic = "chāofùhè", MeaningVi = "Quá tải", PartOfSpeech = "名词/动词" },
                new ReadingGlossaryEntryDto { Word = "钝化", Phonetic = "dùnhuà", MeaningVi = "Trở nên cùn mòn, chai lì", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "自省", Phonetic = "zìxǐng", MeaningVi = "Tự soi xét, tự chiêm nghiệm", PartOfSpeech = "动词" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-6b-1", Question = "中国水墨画中“留白”的妙处在于什么？", Options = new() { "节省颜料和纸张", "激发观者的想象力，达到无画处皆成妙境的效果", "让画面显得空洞无物", "缩短画家的创作时间" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: '交由观者以想象力去补足，从而达到“无画处皆成妙境”的艺术境界'." },
                new ReadingQuestionDto { Id = "zh-6b-2", Question = "根据第二段，感官长期超负荷运转会导致什么后果？", Options = new() { "工作效率翻倍", "创造力与内心的敏锐度逐渐钝化", "睡眠质量大幅提升", "更擅长画水墨画" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '创造力与内心的敏锐度反而会在喧嚣中逐渐钝化'." },
                new ReadingQuestionDto { Id = "zh-6b-3", Question = "作者认为现代生活中的“留白”意味着什么？", Options = new() { "放弃所有工作目标", "主动为思维留出静默与呼吸空间，孕育灵感与自省", "每天只看短视频", "搬到深山隐居" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: '并非消极懈怠，而是一种主动为思维留出呼吸空间的智慧'." }
            }),

        ReadingCatalog.Build(
            "zh", "HSK 6", "Khoa học & Đạo đức Công nghệ",
            "算法时代的理性与温度：人工智能伦理的边界",
            "近年来，大语言模型与自动化决策系统迅速渗透至医疗诊断、金融风控乃至司法辅助等领域，以前所未有的算力显著提升了社会运行效率。然而，当算法开始实质性地影响个体的升学、求职与信贷资格时，隐藏在代码背后的伦理隐忧便不容回避。\n\n许多研究者警示，算法并非绝对中立的“客观神谕”。倘若训练数据本身包含历史偏见，模型不仅会原封不动地复制不公，还可能以看似科学的评分外衣将其放大和固化。此外，复杂神经网络的“黑箱”特征使得普通公众难以知晓决策依据，从而削弱了技术治理的公信力。\n\n因此，推动人工智能健康发展的关键，在于坚持“以人为本”的审慎原则：一方面建立透明、可追溯的算法审计机制，另一方面始终保留人类在重大价值判断中的最终裁量权，让技术理性与人文温度相得益彰。",
            "Jìnniánlái, dàyǔyán móxíng yǔ zìdònghuà juécè xìtǒng xùnsù shèntòu zhì yīliáo zhěnduàn, jīnróng fēngkòng nǎizhì sīfǎ fǔzhù děng lǐngyù.",
            "Những năm gần đây, các mô hình ngôn ngữ lớn và hệ thống ra quyết định tự động nhanh chóng thâm nhập vào chẩn đoán y khoa, quản trị rủi ro tài chính và cả hỗ trợ tư pháp, nâng cao rõ rệt hiệu suất vận hành xã hội nhờ năng lực tính toán chưa từng có. Tuy nhiên, khi thuật toán bắt đầu tác động thực chất đến cơ hội học tập, việc làm và tín dụng của mỗi cá nhân, những nỗi lo đạo đức ẩn sau dòng mã không thể né tránh.\n\nNhiều nhà nghiên cứu cảnh báo thuật toán không phải 'lời sấm khách quan' trung lập tuyệt đối. Nếu dữ liệu huấn luyện tự thân chứa định kiến lịch sử, mô hình không chỉ sao chép nguyên xi sự bất công mà còn khuếch đại và cố định hóa nó dưới lớp vỏ điểm số có vẻ khoa học. Ngoài ra, đặc tính 'hộp đen' của mạng nơ-ron phức tạp khiến công chúng khó hiểu căn cứ quyết định, làm suy giảm uy tín quản trị công nghệ.\n\nVì vậy, chìa khóa để AI phát triển lành mạnh là kiên định nguyên tắc thận trọng 'lấy con người làm trung tâm': một mặt thiết lập cơ chế kiểm toán thuật toán minh bạch, truy xuất được; mặt khác luôn giữ quyền phán quyết cuối cùng của con người trong những quyết định giá trị trọng đại, để lý tính công nghệ và hơi ấm nhân văn bổ trợ lẫn nhau.",
            7, 70,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "渗透", Phonetic = "shèntòu", MeaningVi = "Thâm nhập, lan tỏa sâu vào", PartOfSpeech = "动词" },
                new ReadingGlossaryEntryDto { Word = "隐忧", Phonetic = "yǐnyōu", MeaningVi = "Mối lo tiềm ẩn", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "偏见", Phonetic = "piānjiàn", MeaningVi = "Định kiến, thành kiến", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "公信力", Phonetic = "gōngxìnlì", MeaningVi = "Uy tín công chúng, độ tin cậy", PartOfSpeech = "名词" },
                new ReadingGlossaryEntryDto { Word = "审慎", Phonetic = "shěnshèn", MeaningVi = "Thận trọng, cân nhắc kỹ", PartOfSpeech = "形容词" },
                new ReadingGlossaryEntryDto { Word = "相得益彰", Phonetic = "xiāngdé yìzhāng", MeaningVi = "Bổ trợ lẫn nhau càng thêm nổi bật", PartOfSpeech = "成语" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "zh-6c-1", Question = "为什么研究者认为算法并非绝对中立？", Options = new() { "因为计算机速度太慢", "如果训练数据含历史偏见，模型会复制甚至放大不公", "因为算法不能处理数字", "因为所有模型都公开了源码" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '倘若训练数据本身包含历史偏见，模型不仅会原封不动地复制不公，还可能... 将其放大和固化'." },
                new ReadingQuestionDto { Id = "zh-6c-2", Question = "文中提到的“黑箱”特征带来了什么问题？", Options = new() { "硬件价格上涨", "公众难以知晓决策依据，削弱公信力", "电力消耗为零", "医生不再需要看病" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '使得普通公众难以知晓决策依据，从而削弱了技术治理的公信力'." },
                new ReadingQuestionDto { Id = "zh-6c-3", Question = "作者提出的AI治理核心原则是什么？", Options = new() { "全面禁止大模型研发", "建立透明审计机制并保留人类在重大价值判断中的最终裁量权", "把所有司法决定完全交给机器", "停止收集任何医疗数据" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3 nêu rõ hai vế: kiểm toán minh bạch và giữ quyền quyết định cuối cùng của con người." }
            })
    };
}
