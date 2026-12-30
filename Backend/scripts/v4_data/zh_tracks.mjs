// Curated Chinese specialized tracks inspired by GVocab (Lượng từ, Cấu trúc giao tiếp, Thành ngữ 成语)
function mk(word, phonetic, pos, meaningVi, exSent, exReading, exVi, topicId, levelTag, hanViet = "") {
  return {
    word,
    secondaryScript: null,
    phonetic,
    partOfSpeech: pos,
    levelTag,
    meaningVi,
    meaningTarget: word,
    hanVietOrRoot: hanViet || null,
    mnemonic: null,
    examples: [{ sentence: exSent, reading: exReading, translationVi: exVi }],
    meta: { topicId },
  };
}

export function buildChineseSpecialDecks() {
  const classifiers = [
    // Common Objects & People (zh-cl-common)
    mk("个", "gè", "量词 (lượng từ)", "Cái, chiếc, người (lượng từ thông dụng nhất)", "我有两个很好的中国朋友。", "Wǒ yǒu liǎng gè hěn hǎo de Zhōngguó péngyou.", "Tôi có hai người bạn Trung Quốc rất tốt.", "zh-cl-common", "Lượng từ", "CÁ"),
    mk("位", "wèi", "量词 (lượng từ)", "Vị (dùng cho người với sắc thái kính trọng)", "这位是我们的汉语老师。", "Zhè wèi shì wǒmen de Hànyǔ lǎoshī.", "Vị này là giáo viên tiếng Trung của chúng tôi.", "zh-cl-common", "Lượng từ", "VỊ"),
    mk("本", "běn", "量词 (lượng từ)", "Quyển, cuốn (sách, vở, từ điển)", "我刚买了三本中文小说。", "Wǒ gāng mǎi le sān běn Zhōngwén xiǎoshuō.", "Tôi vừa mua ba cuốn tiểu thuyết tiếng Trung.", "zh-cl-common", "Lượng từ", "BẢN"),
    mk("张", "zhāng", "量词 (lượng từ)", "Tờ, tấm, chiếc (giấy, bàn, giường, vé, ảnh)", "请给我两张去上海的火车票。", "Qǐng gěi wǒ liǎng zhāng qù Shànghǎi de huǒchēpiào.", "Làm ơn cho tôi hai tấm vé tàu đi Thượng Hải.", "zh-cl-common", "Lượng từ", "TRƯƠNG"),
    mk("把", "bǎ", "量词 (lượng từ)", "Chiếc, cây (vật có tay cầm: ghế, ô, dao, chìa khóa)", "下雨了，别忘了带一把伞。", "Xiàyǔ le, bié wàng le dài yì bǎ sǎn.", "Trời mưa rồi, đừng quên mang một chiếc ô.", "zh-cl-common", "Lượng từ", "BẢ"),
    mk("件", "jiàn", "量词 (lượng từ)", "Chiếc (áo, việc, hành lý)", "这件白色衬衫非常适合你。", "Zhè jiàn báisè chènshān fēicháng shìhé nǐ.", "Chiếc áo sơ mi trắng này rất hợp với bạn.", "zh-cl-common", "Lượng từ", "KIỆN"),
    mk("条", "tiáo", "量词 (lượng từ)", "Con, chiếc, sợi (vật dài mảnh: đường, sông, quần, cá)", "这条街上有许多特色小吃店。", "Zhè tiáo jiē shàng yǒu xǔduō tèsè xiǎochīdiàn.", "Trên con phố này có nhiều quán ăn vặt đặc sản.", "zh-cl-common", "Lượng từ", "ĐIỀU"),
    mk("支", "zhī", "量词 (lượng từ)", "Cây, chiếc (bút, đội ngũ, ca khúc)", "能借我一支黑色圆珠笔吗？", "Néng jiè wǒ yì zhī hēisè yuánzhūbǐ ma?", "Có thể cho tôi mượn một cây bút bi đen không?", "zh-cl-common", "Lượng từ", "CHI"),
    mk("台", "tái", "量词 (lượng từ)", "Chiếc, cỗ (máy tính, TV, máy móc)", "办公室新换了五台笔记本电脑。", "Bàngōngshì xīn huàn le wǔ tái bǐjìběn diànnǎo.", "Văn phòng vừa thay mới năm chiếc máy tính xách tay.", "zh-cl-common", "Lượng từ", "ĐÀI"),
    mk("封", "fēng", "量词 (lượng từ)", "Bức (thư, email)", "我早上给你发了一封电子邮件。", "Wǒ zǎoshang gěi nǐ fā le yì fēng diànzǐ yóujiàn.", "Sáng nay tôi đã gửi cho bạn một bức email.", "zh-cl-common", "Lượng từ", "PHONG"),

    // Food & Containers (zh-cl-food)
    mk("杯", "bēi", "量词 (lượng từ)", "Ly, cốc, tách (trà, cà phê, nước)", "我要一杯热拿铁，少糖。", "Wǒ yào yì bēi rè nátiě, shǎo táng.", "Tôi muốn một ly latte nóng, ít đường.", "zh-cl-food", "Lượng từ", "BÔI"),
    mk("碗", "wǎn", "量词 (lượng từ)", "Bát, tô (cơm, mì, canh)", "天冷的时候吃一碗热牛肉面真舒服。", "Tiān lěng de shíhou chī yì wǎn rè niúròumiàn zhēn shūfu.", "Trời lạnh ăn một tô mì bò nóng thật dễ chịu.", "zh-cl-food", "Lượng từ", "OẢN"),
    mk("瓶", "píng", "量词 (lượng từ)", "Chai, lọ, bình", "请帮我拿两瓶矿泉水。", "Qǐng bāng wǒ ná liǎng píng kuàngquánshuǐ.", "Làm ơn lấy giúp tôi hai chai nước khoáng.", "zh-cl-food", "Lượng từ", "BÌNH"),
    mk("盘", "pán", "量词 (lượng từ)", "Đĩa (thức ăn, trái cây)", "我们点了一盘炒青菜和一盘饺子。", "Wǒmen diǎn le yì pán chǎo qīngcài hé yì pán jiǎozi.", "Chúng tôi gọi một đĩa rau xào và một đĩa sủi cảo.", "zh-cl-food", "Lượng từ", "BÀN"),
    mk("块", "kuài", "量词 (lượng từ)", "Miếng, cục, đồng (bánh, thịt, xà phòng, tiền)", "桌子上还剩两块巧克力蛋糕。", "Zhuōzi shàng hái shèng liǎng kuài qiǎokèlì dàngāo.", "Trên bàn vẫn còn hai miếng bánh sô-cô-la.", "zh-cl-food", "Lượng từ", "KHỐI"),
    mk("顿", "dùn", "量词 (lượng từ)", "Bữa (ăn)", "周末我们一起去吃一顿火锅吧。", "Zhōumò wǒmen yìqǐ qù chī yí dùn huǒguō ba.", "Cuối tuần chúng ta cùng đi ăn một bữa lẩu nhé.", "zh-cl-food", "Lượng từ", "ĐỐN"),
    mk("颗", "kē", "量词 (lượng từ)", "Hạt, viên, ngôi (vật nhỏ tròn: sao, kẹo, ngọc, tim)", "夜空中闪烁着无数颗星星。", "Yèkōng zhōng shǎnshuò zhe wúshù kē xīngxing.", "Trên bầu trời đêm lấp lánh vô số ngôi sao.", "zh-cl-food", "Lượng từ", "KHỎA"),
    mk("份", "fèn", "量词 (lượng từ)", "Phần, suất, bản (suất ăn, tài liệu, quà)", "老板，来一份蛋炒饭。", "Lǎobǎn, lái yí fèn dànchǎofàn.", "Ông chủ ơi, cho một suất cơm chiên trứng.", "zh-cl-food", "Lượng từ", "PHẦN"),

    // Nature, Animals & Vehicles (zh-cl-nature)
    mk("只", "zhī", "量词 (lượng từ)", "Con (động vật nhỏ: mèo, chim); chiếc (trong đôi)", "她家里养了一只非常可爱的橘猫。", "Tā jiālǐ yǎng le yì zhī fēicháng kě'ài de júmāo.", "Nhà cô ấy nuôi một chú mèo mướp rất dễ thương.", "zh-cl-nature", "Lượng từ", "CHÍCH"),
    mk("辆", "liàng", "量词 (lượng từ)", "Chiếc (xe có bánh: ô tô, xe đạp, xe buýt)", "楼下停着一辆红色的电动车。", "Lóuxià tíng zhe yí liàng hóngsè de diàndòngchē.", "Dưới lầu đang đỗ một chiếc xe điện màu đỏ.", "zh-cl-nature", "Lượng từ", "LƯỢNG"),
    mk("架", "jià", "量词 (lượng từ)", "Chiếc (máy bay, đàn piano)", "一架客机刚刚从跑道起飞。", "Yí jià kèjī gānggāng cóng pǎodào qǐfēi.", "Một chiếc máy bay chở khách vừa cất cánh khỏi đường băng.", "zh-cl-nature", "Lượng từ", "GIÁ"),
    mk("棵", "kē", "量词 (lượng từ)", "Cây (thực vật, cây cối)", "校园门口种着几棵高大的银杏树。", "Xiàoyuán ménkǒu zhòng zhe jǐ kē gāodà de yínxìngshù.", "Cổng trường trồng mấy cây bạch quả cao lớn.", "zh-cl-nature", "Lượng từ", "KHỎA"),
    mk("朵", "duǒ", "量词 (lượng từ)", "Bông (hoa), đám (mây)", "他送给妈妈一朵漂亮的康乃馨。", "Tā sòng gěi māma yì duǒ piàoliang de kāngnǎixīn.", "Anh ấy tặng mẹ một bông hoa cẩm chướng xinh đẹp.", "zh-cl-nature", "Lượng từ", "ĐÓA"),
    mk("座", "zuò", "量词 (lượng từ)", "Ngọn (núi), cây (cầu), tòa (kiến trúc lớn)", "这座城市有两座历史悠久的古桥。", "Zhè zuò chéngshì yǒu liǎng zuò lìshǐ yōujiǔ de gǔqiáo.", "Thành phố này có hai cây cầu cổ lâu đời.", "zh-cl-nature", "Lượng từ", "TỌA"),

    // Events, Pairs & Groups (zh-cl-events)
    mk("次", "cì", "量词 (lượng từ)", "Lần (số lần xảy ra hành động)", "这是我第一次来北京旅游。", "Zhè shì wǒ dì yī cì lái Běijīng lǚyóu.", "Đây là lần đầu tiên tôi đến Bắc Kinh du lịch.", "zh-cl-events", "Lượng từ", "THỨ"),
    mk("遍", "biàn", "量词 (lượng từ)", "Lượt, lần (từ đầu đến cuối)", "这篇课文我反复读了三遍。", "Zhè piān kèwén wǒ fǎnfù dú le sān biàn.", "Bài khóa này tôi đã đọc đi đọc lại ba lượt từ đầu tới cuối.", "zh-cl-events", "Lượng từ", "BIẾN"),
    mk("场", "chǎng", "量词 (lượng từ)", "Trận, buổi (mưa, thi đấu, phim, biểu diễn)", "昨晚下了一场很大的春雨。", "Zuówǎn xià le yì chǎng hěn dà de chūnyǔ.", "Tối qua đã rơi một trận mưa xuân rất lớn.", "zh-cl-events", "Lượng từ", "TRƯỜNG"),
    mk("双", "shuāng", "量词 (lượng từ)", "Đôi (giày, tất, đũa, tay, mắt)", "我需要买一双舒服的跑步鞋。", "Wǒ xūyào mǎi yì shuāng shūfu de pǎobùxié.", "Tôi cần mua một đôi giày chạy bộ êm ái.", "zh-cl-events", "Lượng từ", "SONG"),
    mk("套", "tào", "量词 (lượng từ)", "Bộ (sách, quần áo, căn hộ, phần mềm)", "这套汉语教材配有完整的录音。", "Zhè tào Hànyǔ jiàocái pèiyǒu wánzhěng de lùyīn.", "Bộ giáo trình tiếng Trung này kèm theo đầy đủ file nghe.", "zh-cl-events", "Lượng từ", "SÁO"),
    mk("篇", "piān", "量词 (lượng từ)", "Bài (văn, báo, luận văn)", "她写了一篇关于环保的短文。", "Tā xiě le yì piān guānyú huánbǎo de duǎnwén.", "Cô ấy đã viết một bài văn ngắn về bảo vệ môi trường.", "zh-cl-events", "Lượng từ", "THIÊN"),
  ];

  const commZh = [
    // Beginner Patterns (zh-comm-beg)
    mk("请问…怎么走？", "Qǐngwèn… zěnme zǒu?", "cấu trúc", "Xin hỏi đi tới … như thế nào?", "请问，最近的地铁站怎么走？", "Qǐngwèn, zuìjìn de dìtiězhàn zěnme zǒu?", "Xin hỏi đi tới ga tàu điện ngầm gần nhất thế nào?", "zh-comm-beg", "Giao tiếp"),
    mk("一边…一边…", "yìbiān… yìbiān…", "cấu trúc", "Vừa … vừa … (hai hành động đồng thời)", "我喜欢一边喝茶一边看书。", "Wǒ xǐhuan yìbiān hēchá yìbiān kànshū.", "Tôi thích vừa uống trà vừa đọc sách.", "zh-comm-beg", "Giao tiếp"),
    mk("正在…呢", "zhèngzài… ne", "cấu trúc", "Đang làm gì đó", "她正在图书馆准备明天的考试呢。", "Tā zhèngzài túshūguǎn zhǔnbèi míngtiān de kǎoshì ne.", "Cô ấy đang ở thư viện ôn thi cho ngày mai.", "zh-comm-beg", "Giao tiếp"),
    mk("先…再…", "xiān… zài…", "cấu trúc", "Trước tiên … sau đó …", "我们先吃饭，再去看电影吧。", "Wǒmen xiān chīfàn, zài qù kàn diànyǐng ba.", "Chúng ta ăn cơm trước rồi hãy đi xem phim nhé.", "zh-comm-beg", "Giao tiếp"),
    mk("太…了", "tài… le", "cấu trúc", "Quá … rồi!", "今天的天气太舒服了！", "Jīntiān de tiānqì tài shūfu le!", "Thời tiết hôm nay dễ chịu quá đi mất!", "zh-comm-beg", "Giao tiếp"),
    mk("虽然…但是…", "suīrán… dànshì…", "cấu trúc", "Tuy rằng … nhưng …", "虽然汉字有点难，但是很有意思。", "Suīrán Hànzì yǒudiǎn nán, dànshì hěn yǒuyìsi.", "Tuy chữ Hán hơi khó nhưng rất thú vị.", "zh-comm-beg", "Giao tiếp"),
    mk("因为…所以…", "yīnwèi… suǒyǐ…", "cấu trúc", "Bởi vì … cho nên …", "因为堵车，所以我迟到了十分钟。", "Yīnwèi dǔchē, suǒyǐ wǒ chídào le shí fēnzhōng.", "Bởi vì tắc đường nên tôi đã đến muộn mười phút.", "zh-comm-beg", "Giao tiếp"),
    mk("离…很近/远", "lí… hěn jìn / yuǎn", "cấu trúc", "Cách … rất gần / xa", "我家离公司很近，走路只要十分钟。", "Wǒ jiā lí gōngsī hěn jìn, zǒulù zhǐyào shí fēnzhōng.", "Nhà tôi cách công ty rất gần, đi bộ chỉ mất 10 phút.", "zh-comm-beg", "Giao tiếp"),

    // Intermediate Patterns (zh-comm-int)
    mk("不但…而且…", "búdàn… érqiě…", "cấu trúc", "Không những … mà còn …", "这家餐厅不但菜好吃，而且价格合理。", "Zhè jiā cāntīng búdàn cài hǎochī, érqiě jiàgé hélǐ.", "Nhà hàng này không những món ăn ngon mà giá cả còn hợp lý.", "zh-comm-int", "Giao tiếp"),
    mk("越…越…", "yuè… yuè…", "cấu trúc", "Càng … càng …", "汉语越学越有成就感。", "Hànyǔ yuè xué yuè yǒu chéngjiùgǎn.", "Tiếng Trung càng học càng thấy có cảm giác thành tựu.", "zh-comm-int", "Giao tiếp"),
    mk("一…就…", "yì… jiù…", "cấu trúc", "Hễ … là … / Vừa … đã …", "我一回到家就开始复习单词。", "Wǒ yì huídào jiā jiù kāishǐ fùxí dāncí.", "Tôi vừa về đến nhà là bắt đầu ôn từ vựng ngay.", "zh-comm-int", "Giao tiếp"),
    mk("除了…以外，还…", "chúle… yǐwài, hái…", "cấu trúc", "Ngoài … ra, còn …", "除了英语以外，她还会说汉语和韩语。", "Chúle Yīngyǔ yǐwài, tā hái huì shuō Hànyǔ hé Hányǔ.", "Ngoài tiếng Anh ra, cô ấy còn biết nói tiếng Trung và tiếng Hàn.", "zh-comm-int", "Giao tiếp"),
    mk("只要…就…", "zhǐyào… jiù…", "cấu trúc", "Chỉ cần … thì sẽ …", "只要每天坚持二十分钟，口语就会进步。", "Zhǐyào měitiān jiānchí èrshí fēnzhōng, kǒuyǔ jiù huì jìnbù.", "Chỉ cần kiên trì 20 phút mỗi ngày, khẩu ngữ sẽ tiến bộ.", "zh-comm-int", "Giao tiếp"),
    mk("既然…就…", "jìrán… jiù…", "cấu trúc", "Đã (lỡ/định) … thì …", "既然你已经决定了，就勇敢去做吧。", "Jìrán nǐ yǐjīng juédìng le, jiù yǒnggǎn qù zuò ba.", "Đã quyết định rồi thì cứ mạnh dạn làm đi nhé.", "zh-comm-int", "Giao tiếp"),

    // Advanced Patterns (zh-comm-adv)
    mk("无论…都…", "wúlùn… dōu…", "cấu trúc", "Bất kể / Dù … đều …", "无论遇到什么困难，团队都互相支持。", "Wúlùn yùdào shénme kùnnan, tuánduì dōu hùxiāng zhīchí.", "Bất kể gặp khó khăn gì, cả nhóm đều hỗ trợ lẫn nhau.", "zh-comm-adv", "Giao tiếp"),
    mk("与其…不如…", "yǔqí… bùrú…", "cấu trúc", "Thay vì … thà … còn hơn", "与其抱怨问题，不如一起寻找办法。", "Yǔqí bàoyuàn wèntí, bùrú yìqǐ xúnzhǎo bànfǎ.", "Thay vì phàn nàn vấn đề, thà cùng nhau tìm cách giải quyết còn hơn.", "zh-comm-adv", "Giao tiếp"),
    mk("一方面…另一方面…", "yì fāngmiàn… lìng yì fāngmiàn…", "cấu trúc", "Một mặt … mặt khác …", "远程办公一方面节省时间，另一方面也考验自律。", "Yuǎnchéng bàngōng yì fāngmiàn jiéshěng shíjiān, lìng yì fāngmiàn yě kǎoyàn zìlǜ.", "Làm việc từ xa một mặt tiết kiệm thời gian, mặt khác cũng thử thách tính tự giác.", "zh-comm-adv", "Giao tiếp"),
    mk("尽管…仍然…", "jǐnguǎn… réngrán…", "cấu trúc", "Mặc dù … vẫn …", "尽管任务很紧，大家仍然按时完成了。", "Jǐnguǎn rènwu hěn jǐn, dàjiā réngrán ànshí wánchéng le.", "Mặc dù nhiệm vụ rất gấp, mọi người vẫn hoàn thành đúng hạn.", "zh-comm-adv", "Giao tiếp"),
  ];

  const idiomsZh = [
    // Learning & Effort (zh-id-effort)
    mk("坚持不懈", "jiān chí bú xiè", "成语 (thành ngữ)", "Kiên trì không ngừng nghỉ", "学外语需要坚持不懈的努力。", "Xué wàiyǔ xūyào jiānchí búxiè de nǔlì.", "Học ngoại ngữ đòi hỏi sự nỗ lực kiên trì không ngừng nghỉ.", "zh-id-effort", "Thành ngữ", "KIÊN TRÌ BẤT GIẢI"),
    mk("半途而废", "bàn tú ér fèi", "成语 (thành ngữ)", "Bỏ dở giữa chừng", "制定目标后千万不要半途而废。", "Zhìdìng mùbiāo hòu qiānwàn búyào bàntú érfèi.", "Sau khi đặt mục tiêu tuyệt đối đừng bỏ dở giữa chừng.", "zh-id-effort", "Thành ngữ", "BÁN ĐỒ NHI PHẾ"),
    mk("循序渐进", "xún xù jiàn jìn", "成语 (thành ngữ)", "Tuần tự từng bước tiến lên", "记忆单词应该循序渐进，不要急于求成。", "Jìyì dāncí yīnggāi xúnxù jiànjìn, búyào jíyú qiúchéng.", "Ghi nhớ từ vựng nên tuần tự từng bước, đừng nóng vội.", "zh-id-effort", "Thành ngữ", "TUẦN TỰ TIỆM TIẾN"),
    mk("温故知新", "wēn gù zhī xīn", "成语 (thành ngữ)", "Ôn cũ biết mới", "使用间隔重复法正好体现了温故知新。", "Shǐyòng jiàngé chóngfùfǎ zhènghǎo tǐxiàn le wēngù zhīxīn.", "Dùng phương pháp lặp ngắt quãng chính là thể hiện ôn cũ biết mới.", "zh-id-effort", "Thành ngữ", "ÔN CỐ TRI TÂN"),
    mk("水滴石穿", "shuǐ dī shí chuān", "成语 (thành ngữ)", "Nước chảy đá mòn", "每天进步一点点，终会水滴石穿。", "Měitiān jìnbù yìdiǎndiǎn, zhōng huì shuǐdī shíchuān.", "Mỗi ngày tiến bộ một chút, rồi sẽ nước chảy đá mòn.", "zh-id-effort", "Thành ngữ", "THỦY TÍCH THẠCH XUYÊN"),
    mk("熟能生巧", "shú néng shēng qiǎo", "成语 (thành ngữ)", "Trăm hay không bằng tay quen", "口语多说多练，自然熟能生巧。", "Kǒuyǔ duō shuō duō liàn, zìrán shúnéng shēngqiǎo.", "Khẩu ngữ nói nhiều luyện nhiều, tự nhiên trăm hay không bằng tay quen.", "zh-id-effort", "Thành ngữ", "THỤC NĂNG SINH XẢO"),

    // Life & Wisdom (zh-id-life)
    mk("一举两得", "yì jǔ liǎng dé", "成语 (thành ngữ)", "Một công đôi việc", "骑车上班既省钱又锻炼身体，真是一举两得。", "Qíchē shàngbān jì shěngqián yòu duànliàn shēntǐ, zhēn shì yìjǔ liǎngdé.", "Đạp xe đi làm vừa tiết kiệm vừa rèn sức khỏe, thật là một công đôi việc.", "zh-id-life", "Thành ngữ", "NHẤT CỬ LƯỠNG ĐẮC"),
    mk("入乡随俗", "rù xiāng suí sú", "成语 (thành ngữ)", "Nhập gia tùy tục", "出国生活要学会入乡随俗，尊重当地文化。", "Chūguó shēnghuó yào xuéhuì rùxiāng suísú, zūnzhòng dāngdì wénhuà.", "Sống ở nước ngoài cần học cách nhập gia tùy tục, tôn trọng văn hóa bản địa.", "zh-id-life", "Thành ngữ", "NHẬP HƯƠNG TÙY TỤC"),
    mk("马马虎虎", "mǎ ma hū hū", "成语 (thành ngữ)", "Qua loa đại khái; tàm tạm", "做实验必须认真，不能马马虎虎。", "Zuò shíyàn bìxū rènzhēn, bùnéng mǎmahūhū.", "Làm thí nghiệm phải nghiêm túc, không thể qua loa đại khái.", "zh-id-life", "Thành ngữ", "MÃ MÃ HỔ HỔ"),
    mk("实事求是", "shí shì qiú shì", "成语 (thành ngữ)", "Thực tế khách quan, nhìn thẳng sự thật", "分析数据时我们要坚持实事求是的态度。", "Fēnxī shùjù shí wǒmen yào jiānchí shíshì qiúshì de tàidù.", "Khi phân tích dữ liệu ta phải giữ thái độ thực tế khách quan.", "zh-id-life", "Thành ngữ", "THỰC SỰ CẦU THỊ"),
    mk("同舟共济", "tóng zhōu gòng jì", "成语 (thành ngữ)", "Chung thuyền vượt bão, đồng cam cộng khổ", "面对挑战，全体成员同舟共济渡过难关。", "Miànduì tiǎozhàn, quántǐ chéngyuán tóngzhōu gòngjì dùguò nánguān.", "Đối mặt thử thách, mọi thành viên đồng cam cộng khổ vượt qua khó khăn.", "zh-id-life", "Thành ngữ", "ĐỒNG CHU CỘNG TẾ"),
    mk("画蛇添足", "huà shé tiān zú", "成语 (thành ngữ)", "Vẽ rắn thêm chân (làm thừa thãi hỏng việc)", "这段文章已经很简洁，再加解释反而画蛇添足。", "Zhè duàn wénzhāng yǐjīng hěn jiǎnjié, zài jiā jiěshì fǎn'ér huàshé tiānzú.", "Đoạn văn này đã rất súc tích, thêm giải thích lại thành vẽ rắn thêm chân.", "zh-id-life", "Thành ngữ", "HỌA XÀ THIÊM TÚC"),
  ];

  return [
    {
      languageCode: "zh",
      levelTag: "Lượng từ",
      category: "Từ vựng chuyên đề",
      title: "Lượng từ Tiếng Trung (量词) thông dụng nhất",
      description: "Toàn bộ lượng từ thiết yếu dùng cho người, đồ vật, ăn uống, thiên nhiên và sự việc kèm Pinyin & Hán-Việt.",
      coverColor: "#ef4444",
      tags: ["Lượng từ", "HSK", "Classifiers"],
      items: classifiers,
    },
    {
      languageCode: "zh",
      levelTag: "Giao tiếp",
      category: "Cấu trúc giao tiếp",
      title: "Cấu trúc giao tiếp Tiếng Trung (Sơ – Trung – Cao cấp)",
      description: "Các mẫu câu giao tiếp và cặp liên từ cốt lõi giúp nói tiếng Trung tự nhiên, mạch lạc.",
      coverColor: "#f97316",
      tags: ["Giao tiếp", "Patterns", "HSK"],
      items: commZh,
    },
    {
      languageCode: "zh",
      levelTag: "Thành ngữ",
      category: "Từ vựng chuyên đề",
      title: "Thành ngữ Tiếng Trung (成语) kinh điển",
      description: "Kho thành ngữ bốn chữ phổ biến trong giao tiếp, văn viết và đề thi HSK 4–6 kèm âm Hán-Việt.",
      coverColor: "#eab308",
      tags: ["Thành ngữ", "成语", "HSK 4-6"],
      items: idiomsZh,
    },
  ];
}
