using DVocab.Application.DTOs;
using DVocab.Domain.Entities;

namespace DVocab.Infrastructure.Persistence.SeedData.Readings;

public static class KoreanReadings
{
    public static List<ReadingPassage> Build() => new()
    {
        // ==================== KOREAN TOPIK 1 ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 1", "Thông báo giờ mở cửa Thư viện Seoul",
            "서울 시립 도서관 이용 안내",
            "안녕하세요! 서울 시립 도서관입니다.\n\n우리 도서관은 화요일부터 일요일까지 문을 엽니다. 평일에는 아침 9시부터 저녁 8시까지 공부할 수 있고, 주말에는 아침 9시부터 오후 6시까지 이용 가능합니다. 매주 월요일과 공휴일은 쉽니다.\n\n도서관 2층에는 조용한 열람실이 있고, 1층 카페에서는 간단한 빵과 커피를 팝니다. 학생증이 있으면 책을 한 번에 다섯 권까지 2주 동안 빌릴 수 있습니다.",
            "Annyeonghaseyo! Seoul Sirip Doseogwan-imnida.\nUri doseogwan-eun hwayoil-buteo iryoil-kkaji muneul yeomnida. Pyeongil-eneun achim ahopsi-buteo jeonyeok yeodeolsi-kkaji gongbuhal su itgo, jumal-eneun achim ahopsi-buteo ohu yeoseotsi-kkaji iyong ganeunghamnida. Maeju woryoil-gwa gonghyuir-eun swimnida.\nDoseogwan icheung-eneun joyonghan yeollamsir-i itgo, ilcheung kape-eseoneun gandanhan ppang-gwa keopi-reul pamnida.",
            "Xin chào! Đây là Thư viện Thành phố Seoul.\n\nThư viện chúng tôi mở cửa từ thứ Ba đến Chủ nhật. Ngày thường bạn có thể học từ 9 giờ sáng đến 8 giờ tối, còn cuối tuần mở từ 9 giờ sáng đến 6 giờ chiều. Thứ Hai hằng tuần và các ngày lễ nghỉ.\n\nTầng 2 thư viện có phòng đọc yên tĩnh, còn quán cà phê tầng 1 bán bánh mì nhẹ và cà phê. Nếu có thẻ sinh viên, bạn có thể mượn tối đa 5 cuốn sách mỗi lần trong vòng 2 tuần.",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "도서관", Phonetic = "doseogwan", MeaningVi = "Thư viện", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "평일", Phonetic = "pyeongil", MeaningVi = "Ngày thường (T2–T6)", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "공휴일", Phonetic = "gonghyuil", MeaningVi = "Ngày nghỉ lễ", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "열람실", Phonetic = "yeollamsil", MeaningVi = "Phòng đọc sách", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "학생증", Phonetic = "haksaengjeung", MeaningVi = "Thẻ sinh viên", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "빌릴", Phonetic = "billil", MeaningVi = "Mượn (sách)", PartOfSpeech = "동사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-1-1", Question = "이 도서관은 무슨 요일에 쉽니까? (Thư viện nghỉ vào thứ mấy?)", Options = new() { "월요일", "화요일", "토요일", "일요일" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2: '매주 월요일과 공휴일은 쉽니다' (nghỉ thứ Hai và ngày lễ)." },
                new ReadingQuestionDto { Id = "ko-1-2", Question = "주말에는 몇 시까지 도서관을 이용할 수 있습니까?", Options = new() { "오후 5시", "오후 6시", "저녁 8시", "밤 10시" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '주말에는 아침 9시부터 오후 6시까지 이용 가능합니다'." },
                new ReadingQuestionDto { Id = "ko-1-3", Question = "학생증이 있으면 책을 최대 몇 권 빌릴 수 있습니까?", Options = new() { "두 권", "세 권", "다섯 권", "열 권" }, CorrectIndex = 2, ExplanationVi = "Câu cuối: '한 번에 다섯 권까지 2주 동안 빌릴 수 있습니다' (5 cuốn)." }
            }),

        // ==================== KOREAN TOPIK 2 ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 2", "Tin nhắn KakaoTalk rủ đi Busan bằng tàu KTX",
            "카카오톡 메시지: 주말 부산 여행 계획",
            "수진아, 잘 지냈어? 이번 토요일에 같이 부산에 가기로 한 약속 잊지 않았지? 내가 방금 서울역에서 아침 8시에 출발하는 KTX 기차표를 두 장 예매했어.\n\n부산에 도착하면 먼저 해운대 바다 근처에서 맛있는 돼지국밥을 먹자. 오후에는 감천문화마을에 가서 예쁜 사진도 찍고, 바다가 보이는 카페에서 쉬면 좋을 것 같아.\n\n토요일 아침에는 조금 쌀쌀하니까 얇은 겉옷을 꼭 챙겨 와. 서울역 3번 출구 앞 빵집에서 7시 40분에 만나자!",
            "Sujin-a, jal jinaesseo? Ibeon toyoil-e gachi Busan-e gagiro han yaksok itji anatji? Naega banggeum Seouryeok-eseo achim yeodeolsi-e chulbalhaneun KTX gichapyo-reul du jang yemaehaesseo.\nBusan-e dochakhamyeon meonjeo Haeundae bada geuncheo-eseo masinneun dwaejigukbab-eul meokja. Ohu-eneun Gamcheon Munhwamaeul-e gaseo yeppeun sajindo jjikgo, badaga boineun kape-eseo swimyeon joeul geot gata.",
            "Sujin ơi, cậu khỏe không? Không quên hẹn thứ Bảy này tụi mình đi Busan cùng nhau chứ? Tớ vừa đặt 2 vé tàu cao tốc KTX khởi hành từ ga Seoul lúc 8 giờ sáng rồi.\n\nTới Busan mình ăn món canh thịt heo Dwaeji-gukbap ngon gần biển Haeundae trước nhé. Buổi chiều qua làng văn hóa Gamcheon chụp ảnh đẹp rồi nghỉ chân ở quán cà phê nhìn ra biển thì tuyệt lắm.\n\nSáng thứ Bảy trời hơi se lạnh nên nhớ mang theo áo khoác mỏng nha. Gặp nhau lúc 7 giờ 40 ở tiệm bánh trước cửa ra số 3 ga Seoul nhé!",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "약속", Phonetic = "yaksok", MeaningVi = "Cuộc hẹn, lời hứa", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "출발하는", Phonetic = "chulbalhaneun", MeaningVi = "Khởi hành", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "예매했어", Phonetic = "yemaehaesseo", MeaningVi = "Đã đặt vé trước", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "도착하면", Phonetic = "dochakhamyeon", MeaningVi = "Khi đến nơi", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "쌀쌀하니까", Phonetic = "ssalssalhanikka", MeaningVi = "Vì trời hơi se lạnh nên", PartOfSpeech = "형용사" },
                new ReadingGlossaryEntryDto { Word = "겉옷", Phonetic = "geodot", MeaningVi = "Áo khoác ngoài", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-2-1", Question = "두 사람은 어떤 교통수단으로 부산에 갑니까?", Options = new() { "고속버스", "비행기", "KTX 기차", "지하철" }, CorrectIndex = 2, ExplanationVi = "Đoạn 1: '아침 8시에 출발하는 KTX 기차표를 두 장 예매했어'." },
                new ReadingQuestionDto { Id = "ko-2-2", Question = "오후에 어디에 갈 계획입니까?", Options = new() { "감천문화마을과 카페", "서울역 백화점", "남산타워", "부산 박물관" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2: '오후에는 감천문화마을에 가서... 바다가 보이는 카페에서 쉬면 좋을 것 같아'." },
                new ReadingQuestionDto { Id = "ko-2-3", Question = "두 사람은 몇 시에 어디에서 만나기로 했습니까?", Options = new() { "8시에 해운대", "7시 40분에 서울역 3번 출구 앞 빵집", "7시에 감천마을", "9시에 부산역" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: '서울역 3번 출구 앞 빵집에서 7시 40분에 만나자!'." }
            }),

        // ==================== KOREAN TOPIK 3 ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 3", "Blog lối sống tối giản của giới trẻ Hàn Quốc",
            "2030 세대가 '미니멀 라이프'에 열광하는 이유",
            "최근 한국의 20~30대 직장인들 사이에서 꼭 필요한 물건만 남기고 단순하게 사는 '미니멀 라이프'가 큰 인기를 끌고 있습니다. 과거에는 옷장 가득 옷을 채우고 최신 전자제품을 사는 것이 성공의 기준처럼 여겨졌지만, 이제는 물건을 줄일수록 마음의 여유가 생긴다고 생각하는 사람들이 많아졌습니다.\n\n실제로 일주일에 한 번 쓰지 않는 물건을 중고 거래 앱으로 판매하면 방이 넓어질 뿐만 아니라 불필요한 소비 습관도 고칠 수 있습니다. 또한 물건을 고를 때 가격보다 오래 쓸 수 있는 품질을 먼저 따지게 되어 환경 보호에도 도움이 됩니다.\n\n결국 미니멀 라이프는 무조건 아끼는 생활이 아니라, 나에게 진짜 소중한 시간과 경험에 집중하는 현명한 선택이라고 할 수 있습니다.",
            "Choegeun Hanguk-ui 20-30dae jikjangindeul saieseo kkok piryohan mulgeonman namgigo dansunhage saneun 'minimeol raipeu'ga keun ingireul kkeulgo itseumnida.",
            "Gần đây trong giới nhân viên văn phòng độ tuổi 20–30 ở Hàn Quốc, lối sống tối giản 'Minimal Life' — chỉ giữ lại những vật dụng thực sự cần thiết — đang rất được ưa chuộng. Trước kia, lấp đầy tủ quần áo và mua đồ điện tử đời mới nhất từng được xem là thước đo thành công, nhưng nay nhiều người cho rằng càng giảm bớt đồ đạc thì tâm trí càng thư thái.\n\nThực tế, mỗi tuần một lần bán bớt đồ không dùng trên ứng dụng mua bán đồ cũ không chỉ giúp căn phòng rộng rãi hơn mà còn sửa được thói quen tiêu dùng không cần thiết. Hơn nữa, khi chọn đồ người ta ưu tiên chất lượng bền lâu thay vì giá rẻ nên cũng góp phần bảo vệ môi trường.\n\nSuy cho cùng, lối sống tối giản không phải là tằn tiện cực đoan, mà là lựa chọn khôn ngoan để tập trung vào thời gian và trải nghiệm thực sự quý giá với bản thân.",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "직장인", Phonetic = "jikjangin", MeaningVi = "Nhân viên văn phòng", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "여유", Phonetic = "yeoyu", MeaningVi = "Sự thư thái, dư dả", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "중고 거래", Phonetic = "junggo georae", MeaningVi = "Mua bán đồ cũ", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "불필요한", Phonetic = "bulpiryohan", MeaningVi = "Không cần thiết", PartOfSpeech = "형용사" },
                new ReadingGlossaryEntryDto { Word = "품질", Phonetic = "pumjil", MeaningVi = "Chất lượng", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "현명한", Phonetic = "hyeonmyeonghan", MeaningVi = "Khôn ngoan, sáng suốt", PartOfSpeech = "형용사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-3-1", Question = "이 글의 내용과 같은 것을 고르십시오.", Options = new() { "요즘 젊은 세대는 무조건 최신 물건을 많이 산다", "안 쓰는 물건을 정리하면 소비 습관 개선과 환경 보호에 도움이 된다", "미니멀 라이프는 중고 거래를 금지한다", "물건을 고를 때 품질보다 저렴한 가격만 본다" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2 khẳng định dọn đồ qua app đồ cũ giúp sửa thói quen tiêu dùng và bảo vệ môi trường." },
                new ReadingQuestionDto { Id = "ko-3-2", Question = "글쓴이가 생각하는 '미니멀 라이프'의 진정한 의미는 무엇입니까?", Options = new() { "돈을 전혀 쓰지 않는 것", "진짜 소중한 시간과 경험에 집중하는 선택", "좁은 집으로 이사하는 것", "전자제품을 모두 버리는 것" }, CorrectIndex = 1, ExplanationVi = "Đoạn cuối: '나에게 진짜 소중한 시간과 경험에 집중하는 현명한 선택'." },
                new ReadingQuestionDto { Id = "ko-3-3", Question = "'불필요한 소비 습관'의 뜻으로 알맞은 것은?", Options = new() { "꼭 필요한 물건만 사는 습관", "필요 없는 물건을 자주 사는 습관", "저축을 열심히 하는 습관", "친환경 제품을 만드는 습관" }, CorrectIndex = 1, ExplanationVi = "'불필요하다' nghĩa là không cần thiết → thói quen mua sắm những thứ không cần thiết." }
            }),

        // ==================== KOREAN TOPIK 4 ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 4", "Bản tin Thời sự: Xu hướng Workation tại đảo Jeju",
            "일과 휴가를 동시에… 제주도 '워케이션' 열풍",
            "원격 근무가 보편화되면서 일(Work)과 휴가(Vacation)를 결합한 '워케이션'이 새로운 근무 형태로 자리 잡고 있다. 특히 제주도는 쾌적한 자연환경과 잘 정비된 공유 오피스 덕분에 국내외 IT 기업과 프리랜서들이 가장 선호하는 워케이션 거점으로 떠올랐다.\n\n제주도청의 최근 조사에 따르면 워케이션 프로그램 참가자의 82%가 업무 집중도와 창의성이 높아졌다고 응답했다. 오전에는 바다가 보이는 오피스에서 집중해 업무를 처리하고, 퇴근 후에는 올레길을 걷거나 서핑을 즐기며 업무 스트레스를 즉각 해소할 수 있기 때문이다.\n\n지역 경제 측면에서도 긍정적인 효과가 뚜렷하다. 관광객이 줄어드는 평일과 비수기에도 장기 체류 직장인들이 숙소와 식당을 꾸준히 이용하면서 소상공인들의 매출 안정에 크게 기여하고 있다.",
            "Wongyeok geunmuga bopyeonhwadoemyeonseo 'wokeisyeon'i saeroun geunmu hyeongtaero jari japgo itda. Teukhi Jejudo-neun kwaejeokhan jayeonhwangyeong-gwa gongyu opiseu deokbune gajang seonhohaneun geojeomeuro tteoollatda.",
            "Cùng với việc làm việc từ xa trở nên phổ biến, 'Workation' — kết hợp giữa công việc (Work) và kỳ nghỉ (Vacation) — đang định hình như một phương thức làm việc mới. Đặc biệt, đảo Jeju nhờ thiên nhiên trong lành và hệ thống văn phòng chia sẻ bài bản đã vươn lên trở thành điểm đến Workation được các công ty IT và freelancer trong ngoài nước ưa chuộng nhất.\n\nTheo khảo sát gần đây của chính quyền tỉnh Jeju, 82% người tham gia chương trình Workation phản hồi rằng mức độ tập trung và sáng tạo trong công việc tăng lên. Đó là nhờ buổi sáng họ tập trung xử lý công việc tại văn phòng hướng biển, còn sau giờ làm có thể đi bộ trên đường mòn Olle hoặc lướt sóng để giải tỏa căng thẳng tức thì.\n\nVề mặt kinh tế địa phương, tác động tích cực cũng rất rõ nét. Ngay cả vào ngày thường và mùa thấp điểm khi lượng khách du lịch giảm, nhân viên lưu trú dài ngày vẫn đều đặn sử dụng dịch vụ lưu trú và nhà hàng, góp phần lớn ổn định doanh thu cho tiểu thương.",
            5, 50,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "보편화되면서", Phonetic = "bopyeonhwadoemyeonseo", MeaningVi = "Cùng với việc trở nên phổ biến", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "공유 오피스", Phonetic = "gongyu opiseu", MeaningVi = "Văn phòng chia sẻ (coworking space)", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "선호하는", Phonetic = "seonhohaneun", MeaningVi = "Ưa chuộng, ưu tiên chọn", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "해소할", Phonetic = "haesohal", MeaningVi = "Giải tỏa (căng thẳng)", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "비수기", Phonetic = "bisugi", MeaningVi = "Mùa thấp điểm du lịch", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "기여하고", Phonetic = "giyeohago", MeaningVi = "Đóng góp vào", PartOfSpeech = "동사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-4-1", Question = "제주도가 워케이션 거점으로 주목받는 주된 이유는?", Options = new() { "숙박비가 무료이기 때문에", "쾌적한 자연환경과 잘 정비된 공유 오피스 덕분에", "서울에서 지하철로 갈 수 있어서", "관광객 출입을 제한해서" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: '쾌적한 자연환경과 잘 정비된 공유 오피스 덕분에'." },
                new ReadingQuestionDto { Id = "ko-4-2", Question = "워케이션이 제주 지역 경제에 미치는 긍정적 영향은 무엇인가?", Options = new() { "비수기와 평일에도 장기 체류자 덕분에 소상공인 매출이 안정된다", "항공권 가격이 두 배로 오른다", "주말에만 식당이 문을 연다", "농산물 수출이 중단된다" }, CorrectIndex = 0, ExplanationVi = "Đoạn 3: '평일과 비수기에도 장기 체류 직장인들이... 소상공인들의 매출 안정에 크게 기여하고 있다'." },
                new ReadingQuestionDto { Id = "ko-4-3", Question = "이 기사의 제목으로 가장 적절한 것은?", Options = new() { "제주도 항공편 축소 위기", "일과 휴식을 함께, 제주 워케이션의 확산과 지역 상생", "공유 오피스 폐업 급증", "원격 근무의 전면 금지" }, CorrectIndex = 1, ExplanationVi = "Bài báo nêu cả lợi ích cân bằng công việc-nghỉ ngơi và tác động tích cực cho kinh tế địa phương." }
            }),

        // ==================== KOREAN TOPIK 5 ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 5", "Bình luận Xã hội: Văn hóa 'Palli-palli' và Sống chậm",
            "'빨리빨리' 문화의 빛과 그림자, 그리고 느림의 가치",
            "한국 사회의 역동성을 상징하는 대표적인 표현으로 흔히 '빨리빨리' 문화가 꼽힌다. 초고속 인터넷망 구축과 당일 배송 시스템, 신속한 행정 처리 등 한국이 짧은 기간 안에 눈부신 경제·기술 성장을 이룩하는 데 이 속도 중심의 문화가 강력한 추진력으로 작용했음은 부인할 수 없다.\n\n그러나 속도가 지상 과제가 되면서 그 이면의 부작용도 점차 수면 위로 드러나고 있다. 과정보다 즉각적인 성과만을 재촉하는 분위기 속에서 현대인들은 만성적인 조급증과 피로에 시달리며, 안전 점검이나 깊은 사유가 필요한 영역에서조차 성급한 판단을 내리는 우를 범하기도 한다.\n\n따라서 오늘날 우리에게 필요한 것은 속도를 무조건 부정하는 태도가 아니라, 효율이 필요한 일은 신속히 처리하되 관계와 성찰이 요구되는 순간에는 의식적으로 멈춰 설 줄 아는 '속도의 조절 능력'이다.",
            "Hanguk sahoeui yeokdongseongeul sangjinghaneun daepyojeogin pyohyeoneuro heunhi 'ppallippalli' munhwaga kkopinda.",
            "Biểu tượng tiêu biểu cho sự năng động của xã hội Hàn Quốc thường được nhắc đến là văn hóa 'Palli-palli' (nhanh nhanh). Không thể phủ nhận rằng văn hóa trọng tốc độ này đã đóng vai trò động lực mạnh mẽ giúp Hàn Quốc đạt được tăng trưởng kinh tế và công nghệ rực rỡ trong thời gian ngắn, từ hạ tầng internet siêu tốc, giao hàng trong ngày đến xử lý hành chính nhanh chóng.\n\nThế nhưng khi tốc độ trở thành mục tiêu tối thượng, mặt trái của nó cũng dần lộ rõ. Trong bầu không khí chỉ thúc ép kết quả tức thì hơn là quá trình, người hiện đại chịu đựng chứng nôn nóng mãn tính và kiệt sức, thậm chí phạm sai lầm khi đưa ra phán đoán vội vàng ở cả những lĩnh vực đòi hỏi kiểm tra an toàn hay tư duy sâu sắc.\n\nVì vậy, điều chúng ta cần ngày nay không phải là thái độ phủ nhận tuyệt đối tốc độ, mà là 'năng lực điều tiết tốc độ': xử lý nhanh gọn những việc cần hiệu suất, nhưng biết chủ động dừng lại ở những khoảnh khắc cần sự gắn kết và chiêm nghiệm.",
            6, 60,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "역동성", Phonetic = "yeokdongseong", MeaningVi = "Tính năng động, sức bật", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "추진력", Phonetic = "chujinnyeok", MeaningVi = "Động lực thúc đẩy", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "부작용", Phonetic = "bujagyong", MeaningVi = "Tác dụng phụ, mặt trái", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "조급증", Phonetic = "jogeupjeung", MeaningVi = "Chứng nôn nóng, hấp tấp", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "성찰", Phonetic = "seongchal", MeaningVi = "Sự chiêm nghiệm, tự soi xét", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "조절", Phonetic = "jojeol", MeaningVi = "Sự điều tiết, cân chỉnh", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-5-1", Question = "글쓴이가 보는 '빨리빨리' 문화의 긍정적 측면은?", Options = new() { "사람들의 수면 시간을 늘려 주었다", "경제·기술 성장의 강력한 추진력이 되었다", "모든 안전사고를 완전히 없앴다", "전통 예술을 보존했다" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: '눈부신 경제·기술 성장을 이룩하는 데 이 속도 중심의 문화가 강력한 추진력으로 작용했음은 부인할 수 없다'." },
                new ReadingQuestionDto { Id = "ko-5-2", Question = "글쓴이의 태도로 가장 알맞은 것은?", Options = new() { "속도 문화를 전면 폐지하자고 강하게 주장한다", "긍정과 부작용을 균형 있게 살피며 상황에 맞는 조절을 제안한다", "느린 생활이 비효율적이라고 비판한다", "외국 문화만을 찬양한다" }, CorrectIndex = 1, ExplanationVi = "Tác giả nhìn nhận cả 'ánh sáng' lẫn 'bóng tối' và đề xuất năng lực điều tiết tốc độ linh hoạt." },
                new ReadingQuestionDto { Id = "ko-5-3", Question = "글쓴이가 강조하는 '속도의 조절 능력'이란 무엇인가?", Options = new() { "항상 천천히 일하는 것", "효율이 필요한 일은 빠르게 하되, 관계와 성찰이 필요할 땐 멈춰 설 줄 아는 것", "인터넷 속도를 낮추는 것", "배송 서비스를 중단하는 것" }, CorrectIndex = 1, ExplanationVi = "Đoạn cuối giải thích trực tiếp khái niệm '속도의 조절 능력'." }
            }),

        // ==================== KOREAN TOPIK 6 ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 6", "Tiểu luận Học thuật: Di sản văn hóa phi vật thể",
            "디지털 시대의 무형유산: 박제된 보존을 넘어 살아 있는 전승으로",
            "전통 공예와 판소리 같은 무형문화유산은 유형의 건축물과 달리 인간이라는 매체를 통해 세대에서 세대로 이어진다는 본질적 특성을 지닌다. 그러나 급속한 산업화와 생활 양식의 변화로 전승 기반이 약화되면서, 많은 무형유산이 자칫 박물관 유리장 속에 갇힌 '박제된 과거'로 전락할 위기에 처해 있다.\n\n최근 학계에서는 원형을 고수하는 소극적 보호만으로는 한계가 뚜렷하며, 현대인의 일상 속에서 재해석되고 향유될 때 비로소 전통의 생명력이 유지된다는 견해가 설득력을 얻고 있다. 실제로 전통 국악의 장단을 현대 전자음악과 결합하거나, 3차원 모션 캡처 기술로 장인의 섬세한 손놀림을 기록해 대중 교육에 활용하는 시도는 젊은 세대의 자발적인 공감을 이끌어 내고 있다.\n\n요컨대 무형유산의 진정한 보존은 시간을 동결하는 작업이 아니라, 고유한 미학적 정체성을 잃지 않으면서도 동시대의 감수성과 끊임없이 대화하게 만드는 창조적 계승의 과정이어야 한다.",
            "Jeontong gongyewa pansori gateun muhyeongmunhwayusaneun yuhyeongui geonchukmulgwa dalli inganiraneun maechereul tonghae sedaeseo sedaero ieojindaneun bonjiljeok teukseongeul jininda.",
            "Khác với công trình kiến trúc hữu hình, di sản văn hóa phi vật thể như thủ công mỹ nghệ truyền thống hay hát kể chuyện Pansori mang đặc trưng bản chất là được truyền nối từ thế hệ này sang thế hệ khác thông qua chính con người. Thế nhưng do quá trình công nghiệp hóa nhanh chóng và sự thay đổi lối sống làm suy yếu nền tảng kế thừa, nhiều di sản phi vật thể đứng trước nguy cơ rơi vào cảnh trở thành 'quá khứ bị nhồi bông' đóng khung trong tủ kính bảo tàng.\n\nGần đây trong giới học thuật, quan điểm cho rằng chỉ bảo hộ thụ động bằng cách giữ khư khư nguyên bản là có giới hạn rõ rệt, và sức sống của truyền thống chỉ thực sự được duy trì khi được diễn giải lại và thưởng thức ngay trong đời sống hiện đại đang ngày càng thuyết phục. Thực tế, những nỗ lực kết hợp nhịp điệu nhạc cổ truyền Gugak với nhạc điện tử đương đại, hay dùng công nghệ ghi hình chuyển động 3D lưu lại thao tác tinh xảo của nghệ nhân phục vụ giáo dục đại chúng đang khơi dậy sự đồng cảm tự nguyện từ thế hệ trẻ.\n\nTóm lại, bảo tồn đích thực di sản phi vật thể không phải là đóng băng thời gian, mà phải là quá trình kế thừa sáng tạo giúp di sản không đánh mất bản sắc mỹ học riêng nhưng vẫn không ngừng đối thoại với cảm quan đương đại.",
            7, 70,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "무형문화유산", Phonetic = "muhyeongmunhwayusan", MeaningVi = "Di sản văn hóa phi vật thể", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "전승", Phonetic = "jeonseung", MeaningVi = "Sự kế thừa, lưu truyền", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "고수하는", Phonetic = "gosuhaneun", MeaningVi = "Cố giữ nguyên, khư khư giữ", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "향유될", Phonetic = "hyangyudoel", MeaningVi = "Được thưởng thức, thụ hưởng", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "정체성", Phonetic = "jeongcheseong", MeaningVi = "Bản sắc, căn tính", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "계승", Phonetic = "gyeseung", MeaningVi = "Sự tiếp nối, kế thừa", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko-6-1", Question = "이 글에서 '박제된 과거'가 비유하는 상황은?", Options = new() { "전통이 현대 음악과 활발히 융합하는 상태", "전통이 일상과 단절된 채 형식적으로만 고정되어 생명력을 잃은 상태", "디지털 기술로 기록을 보존하는 상태", "젊은 세대가 전통 공예를 배우는 상태" }, CorrectIndex = 1, ExplanationVi = "'박제된 과거' (quá khứ bị đóng khung/nhồi bông) ví von việc di sản tách rời đời sống, không còn sức sống." },
                new ReadingQuestionDto { Id = "ko-6-2", Question = "글쓴이가 긍정적으로 평가하는 사례가 아닌 것은?", Options = new() { "국악 장단과 현대 전자음악의 결합", "3D 모션 캡처로 장인의 기술을 기록해 교육에 활용", "원형만을 고수하며 현대적 재해석을 일절 금지하는 태도", "동시대 감수성과의 창조적 대화" }, CorrectIndex = 2, ExplanationVi = "Đoạn 2 chỉ ra rằng chỉ cố giữ nguyên bản một cách thụ động ('원형을 고수하는 소극적 보호') có giới hạn rõ rệt." },
                new ReadingQuestionDto { Id = "ko-6-3", Question = "이 글의 중심 주장으로 가장 적절한 것은?", Options = new() { "무형유산은 디지털 기술을 배제해야 한다", "무형유산 보존은 고유 정체성을 지키되 현대와 호흡하는 창조적 계승이어야 한다", "유형 건축물만 국가가 보호해야 한다", "전통 예술은 박물관에만 전시해야 한다" }, CorrectIndex = 1, ExplanationVi = "Đoạn kết ('요컨대...') khẳng định rõ luận điểm trung tâm của bài." }
            })
    };
}
