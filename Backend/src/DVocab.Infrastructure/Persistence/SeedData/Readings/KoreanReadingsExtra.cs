using DVocab.Application.DTOs;
using DVocab.Domain.Entities;

namespace DVocab.Infrastructure.Persistence.SeedData.Readings;

public static class KoreanReadingsExtra
{
    public static List<ReadingPassage> Build() => new()
    {
        // ==================== KOREAN TOPIK 1 (#2 & #3) ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 1", "Thực đơn quán ăn sinh viên & Gọi món",
            "학생 식당 점심 메뉴",
            "어서 오세요! 한국대학교 학생 식당입니다.\n\n오늘의 점심 메뉴는 비빔밥(5,500원), 김치찌개(6,000원), 불고기 덮밥(6,500원)입니다. 모든 음식에는 따뜻한 미역국과 김치가 함께 나옵니다. 매운 음식을 못 드시는 분은 불고기 덮밥을 추천합니다.\n\n식당은 오전 11시 30분부터 오후 2시까지 운영합니다. 식사를 마친 후에는 식판을 출구 옆 정리대에 놓아 주세요.",
            "Eoseo oseyo! Hanguk Daehakgyo haksaeng sikdang-imnida.\nOneur-ui jeomsim menyu-neun bibimbap (5,500won), gimchijjigae (6,000won), bulgogi deopbap (6,500won)-imnida.",
            "Xin chào quý khách! Đây là nhà ăn sinh viên Đại học Hàn Quốc.\n\nThực đơn bữa trưa hôm nay gồm Cơm trộn Bibimbap (5.500 won), Canh kim chi (6.000 won) và Cơm thịt bò nướng Bulgogi (6.500 won). Tất cả các món đều kèm canh rong biển nóng và kim chi. Với những ai không ăn được cay, chúng tôi khuyên chọn Cơm thịt bò Bulgogi.\n\nNhà ăn phục vụ từ 11:30 trưa đến 2:00 chiều. Sau khi dùng bữa xong, vui lòng đặt khay cơm tại kệ thu dọn cạnh lối ra.",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "점심", Phonetic = "jeomsim", MeaningVi = "Bữa trưa", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "추천합니다", Phonetic = "chucheonhamnida", MeaningVi = "Khuyên dùng, đề xuất", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "운영합니다", Phonetic = "unyeonghamnida", MeaningVi = "Vận hành, mở cửa phục vụ", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "식판", Phonetic = "sikpan", MeaningVi = "Khay đựng cơm", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "출구", Phonetic = "chulgu", MeaningVi = "Lối ra", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "미역국", Phonetic = "miyeokguk", MeaningVi = "Canh rong biển", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-1b-1", Question = "매운 음식을 못 먹는 사람에게 추천하는 메뉴는?", Options = new() { "비빔밥", "김치찌개", "불고기 덮밥", "라면" }, CorrectIndex = 2, ExplanationVi = "Đoạn 2: '매운 음식을 못 드시는 분은 불고기 덮밥을 추천합니다'." },
                new ReadingQuestionDto { Id = "ko-1b-2", Question = "학생 식당은 몇 시까지 점심을 운영합니까?", Options = new() { "오후 1시", "오후 2시", "오후 5시", "저녁 8시" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: '오전 11시 30분부터 오후 2시까지 운영합니다'." },
                new ReadingQuestionDto { Id = "ko-1b-3", Question = "식사를 끝낸 후에는 식판을 어디에 놓아야 합니까?", Options = new() { "식탁 위에 그대로 둔다", "출구 옆 정리대에 놓는다", "집으로 가져간다", "주방 안으로 들어간다" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: '식판을 출구 옆 정리대에 놓아 주세요'." }
            }),

        ReadingCatalog.Build(
            "ko", "TOPIK 1", "Nhật ký cuối tuần tại Seoul",
            "나의 즐거운 일요일",
            "저는 평일에 회사에서 아주 바쁘게 일합니다. 그래서 일요일에는 아침에 조금 늦게 일어나서 푹 쉽니다.\n\n오전 11시에 집 앞 마트에 가서 신선한 사과와 우유를 샀습니다. 오후에는 친한 친구 민수 씨와 함께 극장에서 재미있는 한국 영화를 봤습니다. 영화가 끝나고 저녁에는 공원을 천천히 산책했습니다.\n\n충분히 쉬고 친구도 만나서 내일부터 다시 열심히 일할 수 있을 것 같습니다.",
            "Jeoneun pyeongir-e hoesa-eseo aju bappeuge ilhamnida. Geuraeseo iryoil-eneun achim-e jogeum neutge ireonaseo puk swimnida.",
            "Ngày thường tôi làm việc rất bận rộn ở công ty. Vì vậy Chủ nhật tôi thức dậy muộn một chút để nghỉ ngơi thật thoải mái.\n\n11 giờ sáng tôi ra siêu thị trước nhà mua táo tươi và sữa. Buổi chiều tôi cùng người bạn thân Minsu đến rạp xem một bộ phim Hàn Quốc rất thú vị. Xem phim xong, buổi tối chúng tôi tản bộ chầm chậm trong công viên.\n\nNhờ nghỉ ngơi đầy đủ và gặp gỡ bạn bè, tôi thấy từ ngày mai mình có thể tiếp tục làm việc thật chăm chỉ.",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "바쁘게", Phonetic = "bappeuge", MeaningVi = "Một cách bận rộn", PartOfSpeech = "부사" },
                new ReadingGlossaryEntryDto { Word = "푹", Phonetic = "puk", MeaningVi = "Thật sâu, trọn vẹn (nghỉ/ngủ)", PartOfSpeech = "부사" },
                new ReadingGlossaryEntryDto { Word = "신선한", Phonetic = "sinseonhan", MeaningVi = "Tươi mới", PartOfSpeech = "형용사" },
                new ReadingGlossaryEntryDto { Word = "극장", Phonetic = "geukjang", MeaningVi = "Rạp chiếu phim", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "산책했습니다", Phonetic = "sanchaekhaetseumnida", MeaningVi = "Đã đi dạo", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "충분히", Phonetic = "chungbunhi", MeaningVi = "Đầy đủ", PartOfSpeech = "부사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-1c-1", Question = "글쓴이는 일요일 오전에 무엇을 샀습니까?", Options = new() { "빵과 커피", "사과와 우유", "새 옷과 모자", "책과 공책" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '집 앞 마트에 가서 신선한 사과와 우유를 샀습니다'." },
                new ReadingQuestionDto { Id = "ko-1c-2", Question = "오후에는 누구와 영화를 봤습니까?", Options = new() { "가족", "회사 사장님", "친구 민수 씨", "혼자" }, CorrectIndex = 2, ExplanationVi = "Đoạn 2: '친한 친구 민수 씨와 함께 극장에서... 영화를 봤습니다'." },
                new ReadingQuestionDto { Id = "ko-1c-3", Question = "영화를 본 후에 글쓴이는 무엇을 했습니까?", Options = new() { "회사에 갔다", "공원을 산책했다", "수영을 했다", "마트에서 일했다" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '영화가 끝나고 저녁에는 공원을 천천히 산책했습니다'." }
            }),

        // ==================== KOREAN TOPIK 2 (#2 & #3) ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 2", "Chỉ đường đi tàu điện ngầm đến Cung Gyeongbokgung",
            "경복궁 가는 길 안내",
            "외국인 친구가 서울에 처음 놀러 왔을 때 가장 가고 싶어 하는 곳 중 하나가 경복궁입니다. 명동에서 출발하면 지하철을 타고 아주 쉽게 갈 수 있습니다.\n\n먼저 명동역에서 4호선을 타고 충무로역까지 두 정거장만 가세요. 충무로역에서 주황색 3호선으로 갈아탄 다음, 네 정거장을 더 가면 경복궁역에 도착합니다. 5번 출구로 나가면 바로 궁궐 입구가 보입니다.\n\n특히 한복을 입고 방문하면 입장료가 무료이고, 오전 10시와 오후 2시에는 수문장 교대식도 구경할 수 있습니다.",
            "Oegugin chinguga Seour-e cheoeum nolleo wasseul ttae gajang gago sipeo haneun got jung hanaga Gyeongbokgung-imnida.",
            "Một trong những nơi bạn bè nước ngoài muốn ghé thăm nhất khi lần đầu đến Seoul là Cung Gyeongbokgung. Nếu xuất phát từ Myeongdong, bạn có thể đi tàu điện ngầm rất dễ dàng.\n\nĐầu tiên, từ ga Myeongdong lên tuyến số 4 đi đúng 2 trạm tới ga Chungmuro. Tại ga Chungmuro chuyển sang tuyến số 3 màu cam, đi thêm 4 trạm nữa là tới ga Gyeongbokgung. Bước ra cửa số 5 là thấy ngay cổng cung điện.\n\nĐặc biệt nếu mặc Hanbok đến tham quan sẽ được miễn phí vé vào cửa, và vào 10 giờ sáng và 2 giờ chiều còn có thể xem lễ đổi gác hoàng cung.",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "정거장", Phonetic = "jeonggeojang", MeaningVi = "Trạm dừng / nhà ga", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "갈아탄", Phonetic = "garatan", MeaningVi = "Đổi tàu / chuyển tuyến", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "입구", Phonetic = "ipgu", MeaningVi = "Lối vào, cổng vào", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "방문하면", Phonetic = "bangmunhamyeon", MeaningVi = "Nếu đến tham quan", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "입장료", Phonetic = "ipjangnyo", MeaningVi = "Vé / phí vào cửa", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "무료", Phonetic = "muryo", MeaningVi = "Miễn phí", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-2b-1", Question = "명동역에서 경복궁역으로 갈 때 어느 역에서 갈아타야 합니까?", Options = new() { "서울역", "충무로역", "강남역", "홍대입구역" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '충무로역에서 주황색 3호선으로 갈아탄 다음'." },
                new ReadingQuestionDto { Id = "ko-2b-2", Question = "어떻게 하면 경복궁 입장료를 내지 않고 들어갈 수 있습니까?", Options = new() { "오후 5시에 가면", "한복을 입고 방문하면", "4호선을 타면", "사진을 찍지 않으면" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: '한복을 입고 방문하면 입장료가 무료이고'." },
                new ReadingQuestionDto { Id = "ko-2b-3", Question = "수문장 교대식은 하루에 몇 시에 열립니까?", Options = new() { "오전 8시와 정오", "오전 10시와 오후 2시", "오후 4시와 7시", "주말 밤 9시" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: '오전 10시와 오후 2시에는 수문장 교대식도 구경할 수 있습니다'." }
            }),

        ReadingCatalog.Build(
            "ko", "TOPIK 2", "Thư cảm ơn thầy cô nhân Ngày Nhà giáo",
            "스승의 날 감사 편지",
            "존경하는 김민지 선생님께,\n\n선생님, 안녕하세요? 베트남에서 온 학생 남입니다. 벌써 한국어 수업을 들은 지 6개월이 지났습니다. 처음 서울에 왔을 때는 인사말밖에 몰라서 식당에서 주문할 때도 많이 떨렸습니다.\n\n하지만 선생님께서 매일 발음을 꼼꼼하게 고쳐 주시고, 제가 실수할 때마다 따뜻하게 격려해 주신 덕분에 이제는 한국 친구들과 자유롭게 이야기할 수 있게 되었습니다. 이번 달 토픽 2급 시험에서도 좋은 결과를 받았습니다.\n\n항상 정성껏 가르쳐 주셔서 진심으로 감사드립니다. 건강 조심하세요!\n제자 남 올림",
            "Jongyeonghaneun Gim Minji seonsaengnim-kke, Seonsaengnim, annyeonghaseyo? Beteunam-eseo on haksaeng Nam-imnida.",
            "Kính gửi cô Kim Minji kính mến,\n\nEm chào cô ạ! Em là Nam, học sinh đến từ Việt Nam. Thấm thoắt đã 6 tháng kể từ ngày em theo học lớp tiếng Hàn. Lúc mới sang Seoul, em chỉ biết mỗi câu chào nên ngay cả khi gọi món ở quán ăn cũng rất run.\n\nThế nhưng nhờ cô mỗi ngày đều tỉ mỉ chỉnh phát âm và luôn ấm áp động viên mỗi khi em mắc lỗi, giờ em đã có thể trò chuyện thoải mái với các bạn Hàn Quốc. Kỳ thi TOPIK cấp 2 tháng này em cũng đạt kết quả rất tốt.\n\nEm chân thành cảm ơn cô đã luôn tận tâm giảng dạy. Cô giữ gìn sức khỏe nhé!\nHọc trò Nam kính thư",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "존경하는", Phonetic = "jongyeonghaneun", MeaningVi = "Kính mến, tôn kính", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "떨렸습니다", Phonetic = "tteollyeotseumnida", MeaningVi = "Đã rất hồi hộp, run", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "꼼꼼하게", Phonetic = "kkomkkomhage", MeaningVi = "Một cách tỉ mỉ, kỹ càng", PartOfSpeech = "부사" },
                new ReadingGlossaryEntryDto { Word = "격려해", Phonetic = "gyeongnyeohae", MeaningVi = "Động viên, khích lệ", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "정성껏", Phonetic = "jeongseongkkeot", MeaningVi = "Hết lòng, tận tâm", PartOfSpeech = "부사" },
                new ReadingGlossaryEntryDto { Word = "진심으로", Phonetic = "jinsimeuro", MeaningVi = "Từ tận đáy lòng, chân thành", PartOfSpeech = "부사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-2c-1", Question = "남 씨가 한국어 수업을 들은 지 얼마나 되었습니까?", Options = new() { "2주", "2개월", "6개월", "2년" }, CorrectIndex = 2, ExplanationVi = "Đoạn 1: '벌써 한국어 수업을 들은 지 6개월이 지났습니다'." },
                new ReadingQuestionDto { Id = "ko-2c-2", Question = "남 씨가 처음 서울에 왔을 때 어떤 어려움이 있었습니까?", Options = new() { "식당에서 주문할 때도 많이 떨렸다", "집을 찾지 못했다", "겨울이 너무 더웠다", "지하철이 없었다" }, CorrectIndex = 0, ExplanationVi = "Đoạn 1: '인사말밖에 몰라서 식당에서 주문할 때도 많이 떨렸습니다'." },
                new ReadingQuestionDto { Id = "ko-2c-3", Question = "남 씨가 이 편지를 쓴 주된 목적은 무엇입니까?", Options = new() { "결석을 알리기 위해", "선생님의 가르침에 감사를 전하기 위해", "시험 날짜를 물어보기 위해", "식당을 추천하기 위해" }, CorrectIndex = 1, ExplanationVi = "Bức thư nhân Ngày Nhà giáo (스승의 날) gửi lời cảm ơn chân thành đến cô giáo." }
            }),

        // ==================== KOREAN TOPIK 3 (#2 & #3) ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 3", "Văn hóa Đời sống: Phân loại rác & Giao đồ ăn",
            "한국 생활 필수 상식: 철저한 분리수거 문화",
            "한국에서 자취를 시작한 유학생들이 가장 먼저 놀라는 생활 규칙 중 하나는 매우 세밀한 '분리수거' 제도입니다. 일반 쓰레기, 음식물 쓰레기, 그리고 플라스틱·종이·유리·캔 같은 재활용품을 반드시 정확하게 나누어 버려야 합니다.\n\n특히 배달 음식을 시켜 먹은 뒤에는 플라스틱 용기에 남은 국물이나 양념을 물로 깨끗이 헹구고, 페트병은 비닐 라벨을 떼어낸 뒤 납작하게 눌러 버리는 것이 기본 예절입니다. 또한 일반 쓰레기는 마트에서 파는 지정 '종량제 봉투'에 담아야만 수거해 갑니다.\n\n처음에는 조금 번거롭게 느껴질 수 있지만, 이러한 시민들의 작은 실천 덕분에 한국의 재활용률은 세계 최고 수준을 유지하고 있습니다.",
            "Hangug-eseo jachwireul sijakhan yuhaksaengdeuri gajang meonjeo nollaneun saenghwal gyuchik jung hananeun 'bullisugeo' jedo-imnida.",
            "Một trong những quy tắc sinh hoạt khiến du học sinh mới ra ở riêng tại Hàn Quốc ngạc nhiên đầu tiên là hệ thống 'phân loại rác' cực kỳ chi tiết. Rác thường, rác thực phẩm và đồ tái chế như nhựa, giấy, thủy tinh, lon kim loại bắt buộc phải phân chia chính xác trước khi bỏ.\n\nĐặc biệt sau khi gọi đồ ăn giao tận nơi, phép lịch sự cơ bản là phải tráng sạch nước dùng hoặc gia vị còn sót trên hộp nhựa, còn chai nhựa PET cần bóc nhãn ni-lông rồi ép dẹp. Ngoài ra, rác sinh hoạt thường chỉ được thu gom khi đựng trong 'túi rác quy chuẩn tính phí' mua tại siêu thị.\n\nBan đầu có thể thấy hơi phiền phức, nhưng nhờ hành động nhỏ của từng người dân mà tỷ lệ tái chế của Hàn Quốc luôn duy trì ở mức hàng đầu thế giới.",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "자취", Phonetic = "jachwi", MeaningVi = "Sống tự lập một mình (thuê trọ)", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "분리수거", Phonetic = "bullisugeo", MeaningVi = "Phân loại rác tái chế", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "재활용품", Phonetic = "jaehwaryongpum", MeaningVi = "Vật phẩm tái chế", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "헹구고", Phonetic = "henggugo", MeaningVi = "Tráng sạch bằng nước", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "종량제 봉투", Phonetic = "jongnyangje bongtu", MeaningVi = "Túi rác tiêu chuẩn tính phí", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "번거롭게", Phonetic = "beongeoropge", MeaningVi = "Phiền phức, rườm rà", PartOfSpeech = "형용사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-3b-1", Question = "배달 음식 플라스틱 용기를 버릴 때 올바른 방법은?", Options = new() { "음식물이 남은 채로 버린다", "양념을 물로 깨끗이 헹궈서 재활용으로 버린다", "종량제 봉투에만 넣는다", "라벨을 붙인 채로 버린다" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '플라스틱 용기에 남은 국물이나 양념을 물로 깨끗이 헹구고'." },
                new ReadingQuestionDto { Id = "ko-3b-2", Question = "일반 쓰레기를 버릴 때 꼭 사용해야 하는 것은?", Options = new() { "종이 상자", "마트에서 파는 지정 종량제 봉투", "검은 비닐봉지 아무거나", "유리병" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '일반 쓰레기는 마트에서 파는 지정 종량제 봉투에 담아야만 수거해 갑니다'." },
                new ReadingQuestionDto { Id = "ko-3b-3", Question = "이 글의 내용과 일치하는 것은?", Options = new() { "한국에는 분리수거 규칙이 없다", "페트병은 라벨을 떼고 납작하게 눌러 버린다", "음식물 쓰레기와 유리병을 같이 버린다", "한국의 재활용률은 매우 낮다" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '페트병은 비닐 라벨을 떼어낸 뒤 납작하게 눌러 버리는 것이 기본 예절입니다'." }
            }),

        ReadingCatalog.Build(
            "ko", "TOPIK 3", "Trải nghiệm leo núi mùa thu tại Seoul",
            "단풍으로 물든 가을 북한산 등산기",
            "한국인들은 주말에 가까운 산에 오르는 등산을 매우 좋아합니다. 지난 일요일, 나도 동아리 친구들과 함께 서울 북쪽에 있는 북한산에 처음으로 올랐습니다.\n\n산 입구에는 형형색색의 등산복을 입은 사람들이 활기차게 준비 운동을 하고 있었습니다. 처음 한 시간은 경사가 꽤 가팔라서 숨이 차고 다리가 아팠지만, 길 양옆으로 빨갛고 노랗게 물든 단풍나무가 펼쳐져 있어 힘든 줄도 몰랐습니다.\n\n마침내 정상에 올라 서울 시내 전경을 한눈에 내려다보며 나눠 먹은 김밥과 따뜻한 보리차는 어떤 고급 레스토랑의 음식보다도 잊지 못할 맛이었습니다.",
            "Hangugindeureun jumare gakkaun sane oreuneun deungsaneul maeu joahamnida. Jinan iryoil, nado dongari chingudeulgwa hamkke Bukhansane cheoeumeuro ollatseumnida.",
            "Người Hàn Quốc rất thích leo những ngọn núi gần nhà vào cuối tuần. Chủ nhật tuần trước, tôi cũng lần đầu cùng các bạn câu lạc bộ leo núi Bukhansan ở phía Bắc Seoul.\n\nỞ chân núi, rất nhiều người mặc đồ leo núi sặc sỡ đang khởi động đầy hào hứng. Tiếng đầu tiên dốc khá đứng khiến tôi thở dốc và mỏi chân, nhưng hai bên đường rừng phong nhuộm sắc đỏ vàng rực rỡ trải dài khiến tôi quên cả mệt.\n\nCuối cùng khi lên tới đỉnh, vừa thu trọn toàn cảnh Seoul vào tầm mắt vừa chia nhau ăn cuộn cơm Kimbap và uống trà lúa mạch ấm, hương vị ấy khó quên hơn bất kỳ món ăn ở nhà hàng sang trọng nào.",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "등산", Phonetic = "deungsan", MeaningVi = "Leo núi", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "동아리", Phonetic = "dongari", MeaningVi = "Câu lạc bộ sinh viên/sở thích", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "경사", Phonetic = "gyeongsa", MeaningVi = "Độ dốc", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "단풍나무", Phonetic = "danpungnamu", MeaningVi = "Cây phong lá đỏ mùa thu", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "정상", Phonetic = "jeongsang", MeaningVi = "Đỉnh núi", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "전경", Phonetic = "jeongyeong", MeaningVi = "Toàn cảnh", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-3c-1", Question = "글쓴이는 누구와 함께 북한산에 갔습니까?", Options = new() { "가족", "동아리 친구들", "회사 동료", "혼자" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: '동아리 친구들과 함께 서울 북쪽에 있는 북한산에 처음으로 올랐습니다'." },
                new ReadingQuestionDto { Id = "ko-3c-2", Question = "올라가는 길이 힘들었음에도 글쓴이가 버틸 수 있었던 이유는?", Options = new() { "케이블카를 탔기 때문에", "길 양옆의 아름다운 가을 단풍 덕분에", "비가 시원하게 와서", "산이 아주 낮아서" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '빨갛고 노랗게 물든 단풍나무가 펼쳐져 있어 힘든 줄도 몰랐습니다'." },
                new ReadingQuestionDto { Id = "ko-3c-3", Question = "글쓴이는 정상에서 무엇을 먹었습니까?", Options = new() { "김밥과 따뜻한 보리차", "피자와 콜라", "삼겹살", "아이스크림" }, CorrectIndex = 0, ExplanationVi = "Đoạn 3: '나눠 먹은 김밥과 따뜻한 보리차'." }
            }),

        // ==================== KOREAN TOPIK 4 (#2 & #3) ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 4", "Văn hóa Ẩm thực: Sức hút toàn cầu của Ẩm thực chay chùa",
            "자연의 맛을 담다… 세계가 주목하는 한국 '사찰음식'",
            "최근 채식과 친환경 식단에 대한 세계적 관심이 높아지면서 한국의 전통 '사찰음식'이 해외 미식계에서 큰 주목을 받고 있다. 사찰음식은 육류는 물론 마늘·파·양파처럼 자극적인 향신료인 '오신채'를 쓰지 않고, 제철 산나물과 버섯, 발효 장류만으로 깊은 맛을 낸다.\n\n단순히 자극을 줄인 건강식을 넘어, 사찰음식에는 식재료 하나도 헛되이 버리지 않고 자연과 생명에 감사하는 철학이 깃들어 있다. 실제로 프랑스의 유명 요리 학교와 뉴욕의 미슐랭 셰프들이 한국 사찰을 직접 찾아 발효 비법과 제철 조리법을 배워 가는 사례가 늘고 있다.\n\n전문가들은 사찰음식이 자극적인 가공식품에 지친 현대인들에게 지속 가능한 식생활의 모범 답안을 제시한다고 평가한다.",
            "Choegeun chaesikgwa chinhwangyeong sikdane daehan segyejeok gwansimi nopajimyeonseo Hangugui jeontong 'sachareumsik'i keun jumogeul batgo itda.",
            "Gần đây cùng với sự quan tâm toàn cầu đối với ăn chay và chế độ ăn thân thiện môi trường, 'ẩm thực chay chùa' (Sachal-eumsik) truyền thống của Hàn Quốc đang nhận được sự chú ý lớn từ giới ẩm thực quốc tế. Ẩm thực chùa không chỉ kiêng thịt mà còn không dùng 5 loại gia vị nồng như tỏi, hành, hẹ ('ngũ tân'), chỉ dùng rau rừng theo mùa, nấm và tương lên men để tạo nên hương vị sâu lắng.\n\nVượt xa một bữa ăn lành mạnh ít gia vị, ẩm thực chùa chứa đựng triết lý không lãng phí dù chỉ một nguyên liệu nhỏ và biết ơn thiên nhiên, sự sống. Thực tế, ngày càng nhiều trường dạy nấu ăn danh tiếng ở Pháp và đầu bếp Michelin tại New York trực tiếp tìm tới các ngôi chùa Hàn Quốc học bí quyết lên men và chế biến theo mùa.\n\nCác chuyên gia đánh giá ẩm thực chùa mang lại lời giải mẫu mực cho chế độ ăn bền vững giữa thời đại con người mệt mỏi vì thực phẩm chế biến sẵn nhiều kích thích.",
            5, 50,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "사찰음식", Phonetic = "sachareumsik", MeaningVi = "Ẩm thực chay chùa truyền thống", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "자극적인", Phonetic = "jageukjeogin", MeaningVi = "Có tính kích thích mạnh, nồng", PartOfSpeech = "관형사/형용사" },
                new ReadingGlossaryEntryDto { Word = "발효", Phonetic = "balhyo", MeaningVi = "Lên men tự nhiên", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "헛되이", Phonetic = "heotdoei", MeaningVi = "Một cách lãng phí, uổng phí", PartOfSpeech = "부사" },
                new ReadingGlossaryEntryDto { Word = "가공식품", Phonetic = "gagongsikpum", MeaningVi = "Thực phẩm chế biến sẵn", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "지속 가능한", Phonetic = "jisok ganeunghan", MeaningVi = "Bền vững, duy trì lâu dài", PartOfSpeech = "형용사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-4b-1", Question = "한국 사찰음식의 조리 특징으로 옳은 것은?", Options = new() { "마늘과 파를 아주 많이 넣는다", "육류와 자극적 향신료를 쓰지 않고 제철 재료와 발효 장류로 맛을 낸다", "가공식품을 주재료로 사용한다", "고기 국물을 기본으로 한다" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: không dùng thịt và ngũ tân, chỉ dùng rau rừng theo mùa, nấm và tương lên men." },
                new ReadingQuestionDto { Id = "ko-4b-2", Question = "해외 유명 셰프들이 한국 사찰을 찾는 이유는 무엇인가?", Options = new() { "패스트푸드 레시피를 얻기 위해", "발효 비법과 제철 조리법을 직접 배우기 위해", "식당을 인수하기 위해", "광고 촬영만 하기 위해" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '발효 비법과 제철 조리법을 배워 가는 사례가 늘고 있다'." },
                new ReadingQuestionDto { Id = "ko-4b-3", Question = "사찰음식에 담긴 핵심 철학은 무엇인가?", Options = new() { "식재료를 아끼고 자연과 생명에 감사하는 태도", "가능한 한 비싼 수입 재료만 쓰는 것", "식사 시간을 최대한 줄이는 것", "강한 향신료로 맛을 숨기는 것" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2: '식재료 하나도 헛되이 버리지 않고 자연과 생명에 감사하는 철학'." }
            }),

        ReadingCatalog.Build(
            "ko", "TOPIK 4", "Văn hóa Tự học: Cà phê học tập (스터디카페) tại Hàn Quốc",
            "조용한 몰입의 공간, 한국의 '스터디카페' 문화",
            "한국의 대학가나 주택가를 걷다 보면 '24시간 스터디카페'라는 간판을 쉽게 마주칠 수 있다. 일반 카페와 독서실의 장점을 결합한 이곳은 시험을 준비하는 학생뿐 아니라 자격증을 따려는 직장인, 노트북으로 작업하는 프리랜서들에게 큰 인기를 얻고 있다.\n\n대부분의 스터디카페는 무인 키오스크로 좌석을 선택하고 시간 단위로 결제하는 시스템을 갖추고 있다. 완전히 조용한 개인 집중 구역과 키보드 소리가 허용되는 노트북 구역, 그리고 팀 회의를 할 수 있는 스터디룸이 분리되어 있어 목적에 맞게 공간을 고를 수 있다는 점이 가장 큰 강점이다.\n\n이처럼 쾌적한 학습 인프라가 일상에 스며들면서, 나이와 직업에 관계없이 평생 학습을 이어 가는 문화가 더욱 확산되고 있다.",
            "Hangugui daehakgana jutaekgareul geotda bomyeon '24sigan seuteodikape'raneun ganpaneul swipge majuchil su itda.",
            "Đi dạo quanh khu đại học hay khu dân cư tại Hàn Quốc, bạn dễ dàng bắt gặp biển hiệu 'Study Café 24 giờ'. Kết hợp ưu điểm của quán cà phê thông thường và phòng đọc sách, nơi đây rất được ưa chuộng bởi học sinh ôn thi, nhân viên văn phòng thi chứng chỉ lẫn freelancer làm việc trên laptop.\n\nHầu hết Study Café trang bị máy kiosk tự phục vụ để chọn chỗ ngồi và thanh toán theo giờ. Thế mạnh lớn nhất là không gian được tách biệt rõ ràng thành khu tập trung tuyệt đối yên tĩnh, khu dùng laptop cho phép tiếng gõ phím và phòng học nhóm để họp đội, giúp người dùng chọn đúng nhu cầu.\n\nNhờ hạ tầng học tập tiện nghi thấm sâu vào đời sống như vậy, văn hóa học tập suốt đời không phân biệt tuổi tác hay nghề nghiệp ngày càng lan tỏa mạnh mẽ.",
            5, 50,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "몰입", Phonetic = "morip", MeaningVi = "Sự tập trung sâu, đắm chìm", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "자격증", Phonetic = "jagyeokjeung", MeaningVi = "Chứng chỉ nghề / bằng cấp", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "무인", Phonetic = "muin", MeaningVi = "Tự động không người trực", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "허용되는", Phonetic = "heoyongdoeneun", MeaningVi = "Được cho phép", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "강점", Phonetic = "gangjeom", MeaningVi = "Thế mạnh, điểm nổi trội", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "평생 학습", Phonetic = "pyeongsaeng hakseup", MeaningVi = "Học tập suốt đời", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-4c-1", Question = "한국 스터디카페의 가장 큰 강점으로 언급된 것은?", Options = new() { "음식이 모두 무료이다", "집중 구역·노트북 구역·스터디룸이 목적별로 분리되어 있다", "반드시 1년 단위로 결제해야 한다", "학생만 입장할 수 있다" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: chia tách rõ 3 khu vực theo mục đích sử dụng là thế mạnh lớn nhất." },
                new ReadingQuestionDto { Id = "ko-4c-2", Question = "스터디카페에서 좌석 선택과 결제는 주로 어떻게 이루어지는가?", Options = new() { "전화 예약으로만 가능하다", "무인 키오스크를 통해 시간 단위로 결제한다", "우편으로 신청한다", "현금만 받는다" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '무인 키오스크로 좌석을 선택하고 시간 단위로 결제하는 시스템'." },
                new ReadingQuestionDto { Id = "ko-4c-3", Question = "이러한 공간 확산이 가져온 긍정적 변화는?", Options = new() { "도서관이 모두 사라졌다", "나이와 직업에 관계없이 평생 학습 문화가 확산되고 있다", "직장인의 야근이 늘었다", "인터넷 사용이 줄었다" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: '나이와 직업에 관계없이 평생 학습을 이어 가는 문화가 더욱 확산되고 있다'." }
            }),

        // ==================== KOREAN TOPIK 5 (#2 & #3) ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 5", "Bình luận Truyền thông: Kỷ nguyên Video ngắn (Shorts)",
            "1분 미만의 유혹: 숏폼 콘텐츠와 깊은 사고력의 위기",
            "출퇴근길 지하철이나 점심시간에 1분 내외의 짧은 영상, 이른바 '숏폼(Short-form)' 콘텐츠를 넘겨 보는 모습은 이제 어디서나 흔한 풍경이 되었다. 알고리즘이 개인의 취향을 정교하게 파악해 쉴 새 없이 다음 영상을 추천해 주기 때문에, 이용자는 지루함을 느낄 틈도 없이 강한 도파민 자극에 빠져들게 된다.\n\n물론 짧은 영상은 복잡한 정보를 직관적으로 요약해 주거나 외국어 핵심 표현을 틈새 시간에 익히는 데 유용한 도구가 될 수 있다. 하지만 전문가들은 자극적이고 단편적인 정보 소비가 습관화될 경우, 긴 글을 끝까지 읽어 내고 스스로 맥락을 분석하는 '문해력'과 깊은 사고력이 점차 약화될 수 있다고 경고한다.\n\n결국 디지털 매체 자체가 문제가 아니라 소비 방식이 관건이다. 짧은 영상으로 호기심을 자극받았다면, 때로는 화면을 잠시 내려놓고 한 편의 긴 기사나 책으로 생각을 확장하는 의식적인 노력이 필요하다.",
            "Chultoegungil jihacheorina jeomsimsigan-e 1bun naeoeui jjalbeun yeongsang 'syotpom' kontencheuneun ije eodiseona heunhan punggyeongi doeeotda.",
            "Cảnh tượng lướt xem các video ngắn dưới 1 phút — gọi là nội dung 'Short-form' — trên tàu điện ngầm lúc đi làm hay giờ nghỉ trưa giờ đã quá quen thuộc. Nhờ thuật toán nắm bắt tinh vi sở thích cá nhân và đề xuất liên tục video tiếp theo, người dùng không kịp thấy chán mà chìm vào luồng kích thích dopamine mạnh mẽ.\n\nDĩ nhiên video ngắn có thể trở thành công cụ hữu ích giúp tóm tắt thông tin phức tạp một cách trực quan hoặc học nhanh mẫu câu ngoại ngữ vào thời gian trống. Thế nhưng các chuyên gia cảnh báo rằng nếu thói quen tiêu thụ thông tin rời rạc, kích thích mạnh kéo dài, năng lực đọc hiểu văn bản dài và tư duy phân tích mạch lạc sẽ dần suy yếu.\n\nSuy cho cùng, bản thân phương tiện số không phải vấn đề mà cách tiêu thụ mới là mấu chốt. Nếu video ngắn khơi gợi sự tò mò, đôi lúc ta cần chủ động đặt màn hình xuống và mở rộng suy nghĩ qua một bài báo dài hay cuốn sách trọn vẹn.",
            6, 60,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "정교하게", Phonetic = "jeonggyohage", MeaningVi = "Một cách tinh vi, sắc sảo", PartOfSpeech = "부사" },
                new ReadingGlossaryEntryDto { Word = "직관적으로", Phonetic = "jikgwanjeogeuro", MeaningVi = "Một cách trực quan, dễ hình dung", PartOfSpeech = "부사" },
                new ReadingGlossaryEntryDto { Word = "단편적인", Phonetic = "danpyeonjeogin", MeaningVi = "Rời rạc, manh mún từng mảnh", PartOfSpeech = "형용사" },
                new ReadingGlossaryEntryDto { Word = "문해력", Phonetic = "munhaeryeok", MeaningVi = "Năng lực đọc hiểu văn bản (literacy)", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "관건", Phonetic = "gwanggeon", MeaningVi = "Điểm mấu chốt, yếu tố quyết định", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "확장하는", Phonetic = "hwakjanghaneun", MeaningVi = "Mở rộng, đào sâu thêm", PartOfSpeech = "동사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-5b-1", Question = "전문가들이 우려하는 숏폼 과다 소비의 부작용은?", Options = new() { "스마트폰 배터리가 너무 오래간다", "긴 글을 이해하는 문해력과 깊은 사고력이 약화될 수 있다", "외국어 학습이 완전히 불가능해진다", "지하철 운행이 지연된다" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '문해력과 깊은 사고력이 점차 약화될 수 있다고 경고한다'." },
                new ReadingQuestionDto { Id = "ko-5b-2", Question = "글쓴이가 인정하는 숏폼 콘텐츠의 긍정적 활용 예시는?", Options = new() { "복잡한 정보 요약 및 틈새 시간 외국어 표현 익히기", "잠을 자지 않고 밤새 시청하기", "모든 교과서를 폐기하기", "알고리즘을 무조건 따르기" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2: '복잡한 정보를 직관적으로 요약해 주거나 외국어 핵심 표현을 틈새 시간에 익히는 데 유용'." },
                new ReadingQuestionDto { Id = "ko-5b-3", Question = "글쓴이가 제안하는 바람직한 태도는?", Options = new() { "스마트폰을 아예 쓰지 않는다", "짧은 영상으로 흥미를 얻되 긴 글이나 책으로 생각을 의식적으로 확장한다", "1분 이상의 영상은 보지 않는다", "독서를 중단한다" }, CorrectIndex = 1, ExplanationVi = "Đoạn kết: '짧은 영상으로 호기심을 자극받았다면... 긴 기사나 책으로 생각을 확장하는 의식적인 노력이 필요하다'." }
            }),

        ReadingCatalog.Build(
            "ko", "TOPIK 5", "Kinh tế & Xã hội: Già hóa dân số & Công nghệ Chăm sóc",
            "초고령 사회의 해법, '에이지테크(Age-Tech)'의 부상",
            "평균 수명이 급격히 늘어나고 저출산 기조가 이어지면서 한국을 비롯한 주요 선진국들은 전례 없는 속도로 초고령 사회에 진입하고 있다. 이에 따라 고령층을 단순히 복지 수혜 대상으로만 보던 기존 시각에서 벗어나, 기술을 통해 어르신들의 자립적이고 건강한 일상을 지원하는 '에이지테크(Age-Tech)' 산업이 급성장하고 있다.\n\n대표적인 사례로는 낙상 위험을 실시간으로 감지해 가족에게 알림을 보내는 웨어러블 기기, 복약 시간을 다정하게 안내하고 말벗이 되어 주는 인공지능 돌봄 로봇, 그리고 원격 건강 모니터링 플랫폼 등이 꼽힌다. 이러한 기술은 가족과 돌봄 인력의 부담을 덜어 줄 뿐만 아니라 노년층이 익숙한 집에서 존엄성을 지키며 살아가도록 돕는다.\n\n다만 아무리 뛰어난 기술이라도 고령자가 조작하기 어렵다면 무용지물이다. 진정한 에이지테크는 복잡한 기능을 과시하기보다 직관적인 인터페이스와 따뜻한 인간적 배려가 결합될 때 비로소 빛을 발한다.",
            "Pyeonggyun sumyeongi geupgyeokhi neureonago jeochulsan gijoga ieojimyeonseo Hangugeul birothan juyo seonjingukdeureun chogoryeong sahoee jiniphago itda.",
            "Cùng với tuổi thọ trung bình tăng nhanh và tỷ lệ sinh thấp kéo dài, Hàn Quốc và nhiều nước phát triển đang bước vào xã hội siêu già hóa với tốc độ chưa từng có. Theo đó, thoát khỏi góc nhìn cũ chỉ xem người cao tuổi là đối tượng hưởng trợ cấp, ngành công nghiệp 'Age-Tech' — ứng dụng công nghệ hỗ trợ cuộc sống tự chủ và khỏe mạnh cho người lớn tuổi — đang tăng trưởng mạnh mẽ.\n\nCác ví dụ tiêu biểu gồm thiết bị đeo phát hiện nguy cơ té ngã theo thời gian thực để báo cho gia đình, robot chăm sóc AI nhắc giờ uống thuốc và trò chuyện làm bạn, cùng nền tảng theo dõi sức khỏe từ xa. Những công nghệ này không chỉ giảm gánh nặng cho gia đình và nhân lực chăm sóc mà còn giúp người già giữ gìn phẩm giá ngay tại ngôi nhà quen thuộc.\n\nTuy vậy, công nghệ dù xuất sắc đến đâu nếu người lớn tuổi khó thao tác cũng trở thành vô dụng. Age-Tech đích thực chỉ thực sự tỏa sáng khi kết hợp giao diện trực quan và sự quan tâm ấm áp thay vì phô trương tính năng phức tạp.",
            6, 60,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "초고령 사회", Phonetic = "chogoryeong sahoe", MeaningVi = "Xã hội siêu già hóa", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "자립적인", Phonetic = "jaripjeogin", MeaningVi = "Tự lập, tự chủ", PartOfSpeech = "형용사" },
                new ReadingGlossaryEntryDto { Word = "감지해", Phonetic = "gamjihae", MeaningVi = "Phát hiện, cảm biến nhận biết", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "존엄성", Phonetic = "joneomseong", MeaningVi = "Phẩm giá con người", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "무용지물", Phonetic = "muyongjimul", MeaningVi = "Vật vô dụng, không có ích", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "배려", Phonetic = "baeryeo", MeaningVi = "Sự quan tâm, thấu đáo", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-5c-1", Question = "'에이지테크' 산업이 주목받는 핵심 배경은?", Options = new() { "인구 감소로 기술이 필요 없어져서", "초고령 사회 진입에 따라 고령층의 자립적·건강한 일상을 돕기 위해", "병원이 모두 문을 닫아서", "젊은 층이 로봇만 원해서" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: xã hội siêu già hóa khiến công nghệ hỗ trợ cuộc sống tự chủ, khỏe mạnh cho người cao tuổi tăng trưởng." },
                new ReadingQuestionDto { Id = "ko-5c-2", Question = "인공지능 돌봄 로봇과 웨어러블 기기가 가져오는 효과로 언급되지 않은 것은?", Options = new() { "낙상 위험 실시간 감지", "돌봄 인력과 가족의 부담 경감", "고령층이 집에서 존엄성을 지키며 생활하도록 지원", "고령자의 해외 이주 의무화" }, CorrectIndex = 3, ExplanationVi = "Đoạn 2 nêu cả 3 lợi ích đầu; không hề nhắc tới việc di cư ra nước ngoài." },
                new ReadingQuestionDto { Id = "ko-5c-3", Question = "글쓴이가 강조하는 진정한 에이지테크의 조건은?", Options = new() { "최대한 복잡하고 비싼 기능 탑재", "직관적인 인터페이스와 따뜻한 인간적 배려의 결합", "가족과의 연락 차단", "전문가만 조작할 수 있는 설계" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: '직관적인 인터페이스와 따뜻한 인간적 배려가 결합될 때 비로소 빛을 발한다'." }
            }),

        // ==================== KOREAN TOPIK 6 (#2 & #3) ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 6", "Kiến trúc Truyền thống: Triết lý nhà cổ Hanok (한옥)",
            "자연을 거스르지 않는 건축 미학: 한옥의 '차경(借景)'과 공존의 지혜",
            "서구의 고전 건축이 견고한 석재를 쌓아 올려 자연에 맞서는 인간의 의지를 과시해 왔다면, 한국의 전통 가옥인 한옥은 지형과 기후에 순응하며 자연을 집 안으로 부드럽게 끌어들이는 방식을 택했다. 한옥의 처마가 그려내는 완만한 곡선은 여름철 뜨거운 직사광선은 차단하되, 겨울철 낮은 태양빛은 방 안 깊숙이 들여보내는 과학적 계산의 산물이다.\n\n특히 한옥 미학의 백미로 꼽히는 '차경(借景)'은 창호와 대청마루를 하나의 액자로 삼아 바깥의 산세와 계절의 변화를 실내 풍경으로 빌려 오는 기법이다. 이로써 마당과 방, 인간과 자연 사이의 경계는 단절의 벽이 아니라 유연하게 호흡하는 전이 공간으로 기능한다.\n\n기후 위기와 생태적 지속 가능성이 화두가 된 오늘날, 흙과 나무로 지어져 수명이 다하면 다시 자연으로 돌아가는 한옥의 순환 철학은 현대 친환경 건축이 되새겨야 할 귀중한 통찰을 제공한다.",
            "Hangugui jeontong gaogin hanogeun jihyeonggwa gihue suneunghamyeo jayeoneul jip aneuro budeureopge kkeureodeurineun bangsigeul taekhaetda.",
            "Nếu kiến trúc cổ điển phương Tây dựng nên những khối đá kiên cố để khẳng định ý chí chinh phục tự nhiên của con người, thì ngôi nhà truyền thống Hanok của Hàn Quốc lại chọn cách thuận theo địa hình khí hậu và dịu dàng mời gọi thiên nhiên bước vào trong nhà. Đường cong thoai thoải của mái hiên Hanok là kết tinh tính toán khoa học: chắn ánh nắng gay gắt mùa hè nhưng đón tia nắng thấp mùa đông đi sâu vào gian phòng.\n\nĐặc biệt, đỉnh cao mỹ học Hanok là nghệ thuật 'Tá cảnh' (Chagyeong — mượn cảnh), biến khung cửa giấy và sàn gỗ lớn thành bức khung tranh mượn dáng núi và biến chuyển bốn mùa bên ngoài làm phong cảnh trong nhà. Nhờ thế, ranh giới giữa sân và phòng, giữa con người và tự nhiên không phải bức tường ngăn cách mà vận hành như không gian chuyển tiếp biết thở đầy mềm mại.\n\nNgày nay khi khủng hoảng khí hậu và tính bền vững sinh thái trở thành chủ đề trọng tâm, triết lý tuần hoàn của Hanok — làm từ đất và gỗ để khi hết vòng đời lại trở về với đất mẹ — mang đến góc nhìn sâu sắc mà kiến trúc xanh hiện đại cần suy ngẫm.",
            7, 70,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "순응하며", Phonetic = "suneunghamyeo", MeaningVi = "Thuận theo, hòa hợp với", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "처마", Phonetic = "cheoma", MeaningVi = "Mái hiên nhà cổ", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "백미", Phonetic = "baengmi", MeaningVi = "Điểm xuất sắc nhất, tinh hoa nhất", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "전이 공간", Phonetic = "jeoni gonggan", MeaningVi = "Không gian chuyển tiếp", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "화두", Phonetic = "hwadu", MeaningVi = "Chủ đề trọng tâm đang được bàn luận", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "통찰", Phonetic = "tongchal", MeaningVi = "Cái nhìn thấu suốt, sâu sắc", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-6b-1", Question = "한옥 처마 곡선의 과학적 기능은 무엇인가?", Options = new() { "빗물을 방 안으로 모은다", "여름의 강한 햇볕은 막고 겨울의 낮은 햇빛은 실내로 들인다", "겨울에 실내를 더 어둡게 만든다", "오직 장식 목적만 가진다" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: '여름철 뜨거운 직사광선은 차단하되, 겨울철 낮은 태양빛은 방 안 깊숙이 들여보내는 과학적 계산'." },
                new ReadingQuestionDto { Id = "ko-6b-2", Question = "글에서 설명하는 '차경(借景)'의 의미로 가장 알맞은 것은?", Options = new() { "높은 담장으로 바깥 풍경을 완전히 가리는 것", "창문과 마루를 액자처럼 활용해 외부 자연 경관을 실내로 끌어들이는 기법", "외국 석재를 수입해 집을 짓는 것", "인공 조명을 설치하는 것" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2 giải thích rõ kỹ pháp '차경' (mượn cảnh thiên nhiên qua khung cửa)." },
                new ReadingQuestionDto { Id = "ko-6b-3", Question = "현대 친환경 건축이 한옥에서 배울 수 있는 가치는?", Options = new() { "콘크리트 사용을 극대화하는 방법", "자연과 공존하고 수명이 다하면 다시 자연으로 돌아가는 순환 철학", "초고층 빌딩을 빠르게 짓는 기술", "전통 양식을 무조건 금지하는 태도" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: '흙과 나무로 지어져 수명이 다하면 다시 자연으로 돌아가는 한옥의 순환 철학'." }
            }),

        ReadingCatalog.Build(
            "ko", "TOPIK 6", "Phê bình Văn hóa: Điện ảnh Hàn Quốc & Tính phổ quát",
            "가장 한국적인 서사가 세계를 울리는 역설",
            "불과 이십여 년 전만 해도 비영어권 영화가 전 세계 극장가와 국제 영화제의 중심을 장악하리라고 예측한 이는 드물었다. 그러나 오늘날 한국 영화와 드라마는 언어의 장벽을 뛰어넘어 각 대륙의 관객들로부터 뜨거운 공감을 이끌어 내고 있다.\n\n문화 평론가들은 이 현상의 원동력을 '보편적 감정을 정밀하게 포착한 지역적 서사'에서 찾는다. 한국 사회 특유의 계층 갈등, 가족 간의 애증, 치열한 생존 경쟁을 미화하지 않고 적나라하게 그려낸 작품일수록 오히려 국적을 초월한 인간 본연의 보편성에 닿는다는 것이다. 자막이라는 '1인치의 장벽'을 넘는 순간, 타국의 관객은 낯선 서울의 골목길에서 자신들의 삶과 닮은 초상을 발견한다.\n\n이는 문화 콘텐츠의 세계화가 고유한 색채를 지우고 서구적 문법을 모방하는 데 있지 않고, 자기 땅의 진실을 가장 치열하고 독창적으로 탐구할 때 비로소 완성됨을 시사한다.",
            "Bulgwa isibyeo nyeon jeonman haedo biyeongeo-gwon yeonghwaga jeon segye geukjanggaui jungsimeul jangakharirago yecheukhan ineun deumureotda.",
            "Chỉ hơn hai mươi năm trước, hiếm ai dự đoán được điện ảnh không nói tiếng Anh sẽ chiếm lĩnh trung tâm các rạp chiếu và liên hoan phim quốc tế. Thế nhưng ngày nay, phim điện ảnh và truyền hình Hàn Quốc đã vượt qua rào cản ngôn ngữ để khơi dậy sự đồng cảm nồng nhiệt từ khán giả khắp các châu lục.\n\nGiới phê bình văn hóa tìm thấy động lực của hiện tượng này ở 'câu chuyện bản địa bắt trọn cảm xúc phổ quát một cách sắc nét'. Càng những tác phẩm khắc họa trần trụi không tô hồng mâu thuẫn giai cấp, tình cảm yêu-ghét trong gia đình hay cuộc cạnh tranh sinh tồn khốc liệt đặc trưng của xã hội Hàn Quốc thì lại càng chạm tới bản chất phổ quát vượt biên giới quốc tịch. Ngay khi vượt qua 'rào cản 1 inch' của dòng phụ đề, khán giả nước ngoài bắt gặp chân dung giống hệt đời mình ngay trong con ngõ lạ của Seoul.\n\nĐiều này hàm ý rằng toàn cầu hóa nội dung văn hóa không nằm ở việc xóa nhòa bản sắc để bắt chước công thức phương Tây, mà chỉ hoàn thiện khi người sáng tạo đào sâu sự thật trên chính mảnh đất mình một cách quyết liệt và độc đáo nhất.",
            7, 70,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "장악하리라고", Phonetic = "jangakharirago", MeaningVi = "Sẽ chiếm lĩnh, làm chủ", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "원동력", Phonetic = "wondongnyeok", MeaningVi = "Động lực cốt lõi", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "서사", Phonetic = "seosa", MeaningVi = "Tự sự, câu chuyện trần thuật", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "적나라하게", Phonetic = "jeongnarahage", MeaningVi = "Một cách trần trụi, chân thực không che giấu", PartOfSpeech = "부사" },
                new ReadingGlossaryEntryDto { Word = "초월한", Phonetic = "chowolhan", MeaningVi = "Vượt lên trên, vượt khỏi", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "시사한다", Phonetic = "sisahanda", MeaningVi = "Hàm ý, gợi mở điều gì", PartOfSpeech = "동사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-6c-1", Question = "문화 평론가들이 꼽는 한국 콘텐츠의 세계적 성공 원동력은?", Options = new() { "한국의 고유 색채를 없애고 서구 영화를 그대로 모방한 점", "한국 사회의 구체적 현실을 통해 보편적 인간 감정을 정밀하게 그려낸 점", "자막 없이 영어 대사만 사용한 점", "갈등을 모두 생략하고 행복한 결말만 만든 점" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '보편적 감정을 정밀하게 포착한 지역적 서사'." },
                new ReadingQuestionDto { Id = "ko-6c-2", Question = "글에서 언급된 '1인치의 장벽'은 무엇을 가리키는가?", Options = new() { "극장 의자의 높이", "외국어 영화를 볼 때 읽어야 하는 자막", "촬영 카메라의 크기", "영화 티켓 가격" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '자막이라는 1인치의 장벽' (rào cản 1 inch chính là phụ đề)." },
                new ReadingQuestionDto { Id = "ko-6c-3", Question = "이 글의 결론이 시사하는 문화 세계화의 방향은?", Options = new() { "고유성을 지우고 획일적 공식을 따르는 것", "자기 현실의 진실을 독창적으로 깊이 탐구하는 것", "해외 진출을 포기하는 것", "번역을 금지하는 것" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: '자기 땅의 진실을 가장 치열하고 독창적으로 탐구할 때 비로소 완성됨을 시사한다'." }
            })
    };
}
