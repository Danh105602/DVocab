using DVocab.Application.DTOs;
using DVocab.Domain.Entities;

namespace DVocab.Infrastructure.Persistence.SeedData.Readings;

public static class KoreanReadingsVol3
{
    public static List<ReadingPassage> Build() => new()
    {
        // ==================== TOPIK 1 (2 new) ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 1", "Thói quen cuối tuần & Sở thích",
            "주말에 한강 공원에 가요 (Cuối tuần đi công viên sông Hàn)",
            "저는 주말을 아주 좋아해요. 토요일 오후에는 보통 친구와 함께 한강 공원에 가요. 한강 공원에는 자전거 길이 잘 되어 있어서 자전거를 타기 좋아요.\n\n자전거를 한 시간쯤 탄 후에 잔디밭에 앉아서 치킨과 김밥을 먹어요. 강바람이 시원하고 노을이 정말 예뻐요.\n\n일요일에는 집에서 푹 쉬면서 한국 드라마를 보고 다음 주 공부를 준비해요.",
            "Jeoneun jumareul aju joahaeyo. Toyoil ohueneun botong chinguwa hamkke Hangang gongwone gayo.",
            "Tôi rất thích cuối tuần. Chiều thứ Bảy tôi thường cùng bạn ra công viên sông Hàn. Công viên sông Hàn có đường xe đạp rất đẹp nên cực kỳ thích hợp để đạp xe.\n\nSau khi đạp xe khoảng một tiếng, chúng tôi ngồi trên bãi cỏ ăn gà rán và cơm cuộn Kimbap. Gió sông mát rượi và hoàng hôn thật sự rất đẹp.\n\nChủ nhật tôi nghỉ ngơi thư giãn ở nhà, xem phim truyền hình Hàn Quốc và chuẩn bị bài học cho tuần mới.",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "자전거 길", Phonetic = "ja-jeon-geo gil", MeaningVi = "Đường dành cho xe đạp", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "잔디밭", Phonetic = "jan-di-bat", MeaningVi = "Bãi cỏ", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "노을", Phonetic = "no-eul", MeaningVi = "Ánh hoàng hôn", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "푹 쉬다", Phonetic = "puk swi-da", MeaningVi = "Nghỉ ngơi thoải mái", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "준비하다", Phonetic = "jun-bi-ha-da", MeaningVi = "Chuẩn bị", PartOfSpeech = "동사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko3-t1-1", Question = "글쓴이는 토요일 오후에 친구와 무엇을 먹어요?", Options = new() { "비빔밥과 국수", "치킨과 김밥", "빵과 우유", "과일과 아이스크림" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: '잔디밭에 앉아서 치킨과 김밥을 먹어요'." }
            }),

        ReadingCatalog.Build(
            "ko", "TOPIK 1", "Thông báo lớp tiếng Hàn",
            "한국어 말하기 모임 안내 (Thông báo Câu lạc bộ Nói tiếng Hàn)",
            "안녕하세요! 우리 대학교 한국어 동아리에서 매주 수요일 저녁 6시에 말하기 모임을 열어요. 장소는 학생회관 3층 302호예요.\n\n한국어 초급 학생도 편하게 참여할 수 있어요. 한국 친구들과 함께 자기소개, 취미, 여행에 대해 재미있게 이야기해요.\n\n참가비는 무료이고, 따뜻한 차와 간단한 과자도 준비되어 있어요!",
            "Annyeonghaseyo! Uri daehakgyo Hangugeo dongarieseo maeju suyoil jeonyeok yeoseotsie malhagi moimeul yeoreoyo.",
            "Xin chào! Câu lạc bộ tiếng Hàn trường đại học chúng ta tổ chức buổi giao lưu luyện nói vào 6 giờ tối thứ Tư hằng tuần tại phòng 302 tầng 3 Hội trường sinh viên.\n\nSinh viên trình độ sơ cấp cũng có thể thoải mái tham gia. Cùng các bạn Hàn Quốc trò chuyện vui vẻ về giới thiệu bản thân, sở thích và du lịch.\n\nPhí tham dự hoàn toàn miễn phí, còn có sẵn trà ấm và bánh quy nhẹ nữa!",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "동아리", Phonetic = "dong-a-ri", MeaningVi = "Câu lạc bộ sinh viên", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "모임", Phonetic = "mo-im", MeaningVi = "Buổi gặp mặt, giao lưu", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "참여하다", Phonetic = "cham-yeo-ha-da", MeaningVi = "Tham gia", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "참가비", Phonetic = "cham-ga-bi", MeaningVi = "Phí tham dự", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "무료", Phonetic = "mu-ryo", MeaningVi = "Miễn phí", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko3-t1-2", Question = "한국어 말하기 모임은 언제 열려요?", Options = new() { "매주 월요일 아침", "매주 수요일 저녁 6시", "매주 금요일 오후 2시", "주말 아침" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: '매주 수요일 저녁 6시에 말하기 모임을 열어요'." }
            }),

        // ==================== TOPIK 2 (2 new) ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 2", "Văn hóa giao hàng & Tiện lợi ở Hàn Quốc",
            "한국의 편리한 편의점 문화 (Văn hóa cửa hàng tiện lợi tại Hàn Quốc)",
            "한국에서는 골목마다 24시간 문을 여는 편의점을 쉽게 볼 수 있어요. 편의점에서는 음료수와 과자뿐만 아니라 삼각김밥, 도시락, 따뜻한 컵라면도 살 수 있어요.\n\n바쁜 직장인이나 학생들은 점심시간에 편의점에서 간단하게 식사를 해결하기도 해요. 요즘은 택배를 보내거나 공공요금을 내는 서비스도 가능해서 정말 편리해요.\n\n특히 여름밤에 편의점 앞 테이블에서 시원한 음료를 마시는 것도 한국만의 재미있는 풍경이에요.",
            "Hangugeseoneun golmokmada isipsasigan muneul yeoneun pyeonuijeomeul swipge bol su isseoyo.",
            "Ở Hàn Quốc, tại hầu như mọi con hẻm đều dễ dàng thấy cửa hàng tiện lợi mở cửa 24/24. Tại đây không chỉ mua được nước uống, bánh kẹo mà còn có cơm nắm tam giác, cơm hộp và mì ly nóng.\n\nNhân viên công sở và học sinh bận rộn thường giải quyết nhanh bữa trưa ngay tại cửa hàng tiện lợi. Ngày nay còn có thể gửi bưu kiện hoặc đóng hóa đơn điện nước nên cực kỳ tiện lợi.",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "편의점", Phonetic = "pyeon-ui-jeom", MeaningVi = "Cửa hàng tiện lợi", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "도시락", Phonetic = "do-si-rak", MeaningVi = "Cơm hộp", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "택배", Phonetic = "taek-bae", MeaningVi = "Chuyển phát nhanh / bưu kiện", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "해결하다", Phonetic = "hae-gyeol-ha-da", MeaningVi = "Giải quyết", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "풍경", Phonetic = "pung-gyeong", MeaningVi = "Khung cảnh", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko3-t2-1", Question = "이 글에서 한국 편의점에서 할 수 있는 일로 언급되지 않은 것은?", Options = new() { "도시락 사기", "택배 보내기", "공공요금 내기", "여권 발급받기" }, CorrectIndex = 3, ExplanationVi = "Cửa hàng tiện lợi bán cơm hộp, gửi bưu kiện, đóng hóa đơn — không cấp hộ chiếu." }
            }),

        ReadingCatalog.Build(
            "ko", "TOPIK 2", "Du lịch đảo Jeju",
            "아름다운 제주도 여행 계획 (Kế hoạch du lịch đảo Jeju)",
            "다음 달 휴가에 가족과 함께 제주도로 3박 4일 여행을 갈 거예요. 제주도는 맑은 바다와 한라산, 그리고 맛있는 감귤로 유명해요.\n\n첫째 날에는 공항에서 렌터카를 빌려 해안 도로를 따라 드라이브할 계획이에요. 둘째 날에는 성산일출봉에 올라가서 멋진 바다 경치를 사진으로 남기고 싶어요.\n\n여행 전에 맛집 목록과 날씨 예보를 미리 확인해 두면 훨씬 더 즐거운 여행이 될 거예요.",
            "Daeum dal hyugae gajokgwa hamkke Jejudoro sambak sail yeohaengeul gal geoyeyo.",
            "Kỳ nghỉ tháng tới tôi sẽ cùng gia đình đi du lịch đảo Jeju 4 ngày 3 đêm. Jeju nổi tiếng với biển trong xanh, núi Hallasan và quýt thơm ngon.\n\nNgày đầu chúng tôi dự định thuê xe tự lái tại sân bay để chạy dọc đường ven biển. Ngày thứ hai tôi muốn leo đỉnh Seongsan Ilchulbong chụp lại cảnh biển tuyệt đẹp.",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "휴가", Phonetic = "hyu-ga", MeaningVi = "Kỳ nghỉ phép", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "해안 도로", Phonetic = "hae-an do-ro", MeaningVi = "Đường ven biển", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "경치", Phonetic = "gyeong-chi", MeaningVi = "Phong cảnh", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "맛집", Phonetic = "mat-jip", MeaningVi = "Quán ăn nổi tiếng ngon", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "예보", Phonetic = "ye-bo", MeaningVi = "Dự báo (thời tiết)", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko3-t2-2", Question = "가족들은 제주도에서 며칠 동안 여행할 예정이에요?", Options = new() { "1박 2일", "2박 3일", "3박 4일", "일주일" }, CorrectIndex = 2, ExplanationVi = "Đoạn 1: '제주도로 3박 4일 여행을 갈 거예요'." }
            }),

        // ==================== TOPIK 3 (2 new) ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 3", "Sức khỏe & Thói quen ngủ ngon",
            "숙면을 돕는 저녁 습관 (Thói quen buổi tối giúp ngủ sâu)",
            "현대인들 중에는 늦은 밤까지 스마트폰을 보다가 잠을 이루지 못하는 사람이 많습니다. 화면에서 나오는 푸른 빛은 뇌가 아직 낮이라고 착각하게 만들어 수면 호르몬 분비를 방해합니다.\n\n전문가들은 잠자리에 들기 최소 한 시간 전에는 전자기기를 멀리하고, 가벼운 스트레칭이나 독서로 마음을 진정시키라고 조언합니다. 또한 매일 비슷한 시간에 자고 일어나는 규칙적인 생활이 피로 회복에 가장 효과적입니다.",
            "Hyeondaeindeul jungeneun neujeun bamkkaji seumateuponeul bodaga jameul iruji mothaneun sarami manseumnida.",
            "Trong xã hội hiện đại có nhiều người xem điện thoại tới khuya rồi mất ngủ. Ánh sáng xanh từ màn hình khiến não nhầm tưởng vẫn là ban ngày, cản trở tiết hormone giấc ngủ.\n\nChuyên gia khuyên tránh xa thiết bị điện tử ít nhất một tiếng trước khi ngủ, giãn cơ nhẹ hoặc đọc sách để thư giãn tâm trí. Duy trì giờ ngủ thức đều đặn mỗi ngày giúp phục hồi mệt mỏi hiệu quả nhất.",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "숙면", Phonetic = "sung-myeon", MeaningVi = "Giấc ngủ sâu", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "착각하다", Phonetic = "chak-ga-ka-da", MeaningVi = "Nhầm tưởng", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "방해하다", Phonetic = "bang-hae-ha-da", MeaningVi = "Cản trở", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "진정시키다", Phonetic = "jin-jeong-si-ki-da", MeaningVi = "Làm dịu lại, thư giãn", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "규칙적", Phonetic = "gyu-chik-jeok", MeaningVi = "Có quy củ, đều đặn", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko3-t3-1", Question = "잠자기 전 스마트폰 사용이 수면을 방해하는 이유는 무엇입니까?", Options = new() { "소리가 너무 커서", "푸른 빛이 수면 호르몬 분비를 방해해서", "배터리가 빨리 닳아서", "눈이 건조하지 않아서" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: ánh sáng xanh làm cản trở tiết hormone giấc ngủ." }
            }),

        ReadingCatalog.Build(
            "ko", "TOPIK 3", "Văn hóa chia sẻ đồ cũ",
            "동네 중고 거래 앱의 인기 (Sức hút của ứng dụng trao đổi đồ cũ khu phố)",
            "최근 한국에서는 같은 동네에 사는 이웃끼리 쓰지 않는 물건을 사고파는 중고 거래 앱이 큰 인기를 얻고 있습니다. 택배를 기다릴 필요 없이 집 근처에서 직접 만나 물건을 확인하고 거래할 수 있어 신뢰도가 높습니다.\n\n특히 아이가 빨리 자라면서 작아진 유아용품이나 한두 번만 사용한 운동 기구를 저렴하게 구할 수 있어 가계 절약에 도움이 됩니다. 불필요한 소비를 줄이고 자원 재활용을 실천한다는 점에서도 긍정적인 평가를 받고 있습니다.",
            "Choegeun Hangugeseoneun gateun dongnee saneun iutkkiri junggo georae aebi keun ingireul eotgo isseumnida.",
            "Gần đây tại Hàn Quốc, các ứng dụng mua bán đồ cũ giữa hàng xóm cùng khu phố đang cực kỳ phổ biến. Không cần chờ giao hàng, người mua có thể gặp trực tiếp gần nhà để kiểm tra đồ nên độ tin cậy rất cao.\n\nĐặc biệt có thể mua đồ trẻ em hay dụng cụ tập thể thao giá rẻ giúp tiết kiệm chi tiêu gia đình, đồng thời giảm tiêu dùng thừa và thúc đẩy tái sử dụng tài nguyên.",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "중고 거래", Phonetic = "jung-go geo-rae", MeaningVi = "Giao dịch đồ cũ", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "신뢰도", Phonetic = "sil-loe-do", MeaningVi = "Độ tin cậy", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "저렴하다", Phonetic = "jeo-ryeom-ha-da", MeaningVi = "Giá rẻ, phải chăng", PartOfSpeech = "형용사" },
                new ReadingGlossaryEntryDto { Word = "재활용", Phonetic = "jae-hwa-ryong", MeaningVi = "Tái chế, tái sử dụng", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "긍정적", Phonetic = "geung-jeong-jeok", MeaningVi = "Tích cực", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko3-t3-2", Question = "동네 중고 거래 앱의 신뢰도가 높은 이유는 무엇입니까?", Options = new() { "해외에서 배송되기 때문에", "집 근처에서 직접 만나 물건을 확인할 수 있어서", "모든 물건이 새것이라서", "가격이 비싸서" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: gặp trực tiếp gần nhà để kiểm tra món đồ." }
            }),

        // ==================== TOPIK 4 (2 new) ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 4", "Lao động & Làm việc linh hoạt",
            "유연근무제 도입과 직장 만족도 (Chế độ giờ làm linh hoạt và sự hài lòng)",
            "출퇴근 시간의 교통 혼잡을 줄이고 직원들의 일과 삶의 균형을 높이기 위해 유연근무제를 도입하는 기업이 늘고 있습니다. 직원들은 핵심 업무 시간만 지키면 각자의 생활 리듬에 맞춰 출근 시간을 자유롭게 조정할 수 있습니다.\n\n조사 결과, 자율성이 보장된 조직일수록 직원들의 몰입도와 창의적 성과가 높아지는 경향을 보였습니다. 다만 부서 간 협업이 원활하게 이루어지려면 명확한 업무 목표 설정과 투명한 소통 도구의 활용이 뒷받침되어야 합니다.",
            "Chultoegeun siganui gyotong honjabeul jurigo yuyeongeunmujereul doiphaneun gieobi neulgo isseumnida.",
            "Ngày càng nhiều doanh nghiệp áp dụng giờ làm linh hoạt để giảm ùn tắc giờ cao điểm và nâng cao cân bằng công việc–cuộc sống. Miễn đảm bảo khung giờ cốt lõi, nhân viên được tự do điều chỉnh giờ vào làm theo nhịp sinh học.\n\nKhảo sát cho thấy tổ chức trao quyền tự chủ cao có mức độ tập trung và sáng tạo cao hơn. Tuy vậy để phối hợp nhịp nhàng giữa các phòng ban cần mục tiêu rõ ràng và công cụ giao tiếp minh bạch.",
            6, 55,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "유연근무제", Phonetic = "yu-yeon-geun-mu-je", MeaningVi = "Chế độ làm việc linh hoạt", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "균형", Phonetic = "gyun-hyeong", MeaningVi = "Sự cân bằng", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "자율성", Phonetic = "ja-yul-seong", MeaningVi = "Tính tự chủ", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "몰입도", Phonetic = "mo-rip-do", MeaningVi = "Mức độ tập trung, gắn kết", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "원활하다", Phonetic = "won-hwa-ra-da", MeaningVi = "Trôi chảy, nhịp nhàng", PartOfSpeech = "형용사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko3-t4-1", Question = "유연근무제에서 부서 간 협업을 위해 필요한 조건은 무엇입니까?", Options = new() { "출근 시간 통일", "명확한 업무 목표 설정과 투명한 소통 도구 활용", "회의 전면 금지", "근무 시간 연장" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: thiết lập mục tiêu rõ ràng và dùng công cụ giao tiếp minh bạch." }
            }),

        ReadingCatalog.Build(
            "ko", "TOPIK 4", "Văn hóa đại chúng Hallyu",
            "K-콘텐츠가 한국어 학습 열풍에 미친 영향 (Ảnh hưởng của K-Content tới làn sóng học tiếng Hàn)",
            "한국 드라마와 영화, K-팝이 글로벌 스트리밍 플랫폼을 통해 전 세계로 확산되면서 한국어를 배우려는 외국인 학습자가 폭발적으로 증가했습니다. 과거에는 유학이나 취업 목적이 주를 이루었다면, 최근에는 자막 없이 작품을 감상하고 가사의 의미를 깊이 이해하려는 문화적 동기가 크게 늘었습니다.\n\n이에 따라 교육 기관들도 단순 문법 암기에서 벗어나 실제 드라마 대사와 일상 회화를 접목한 실용적인 커리큘럼을 적극 개발하고 있습니다.",
            "Hanguk deuramawa yeonghwa, K-pabi jeon segyero hwaksandoemyeonseo Hangugeo hakseupjaga pokbaljeogeuro jeunggahaetseumnida.",
            "Khi phim truyền hình, điện ảnh Hàn và K-Pop lan tỏa toàn cầu qua nền tảng trực tuyến, lượng người nước ngoài học tiếng Hàn tăng bùng nổ. Nếu trước đây chủ yếu vì du học hay xin việc thì nay động lực văn hóa—muốn xem phim không cần phụ đề và hiểu sâu lời bài hát—tăng mạnh.\n\nCác cơ sở giáo dục nhờ đó cũng chuyển từ học vẹt ngữ pháp sang giáo trình thực tế gắn với hội thoại đời sống.",
            6, 55,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "확산되다", Phonetic = "hwak-san-doe-da", MeaningVi = "Lan rộng, phổ biến", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "폭발적", Phonetic = "pok-bal-jeok", MeaningVi = "Bùng nổ", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "동기", Phonetic = "dong-gi", MeaningVi = "Động cơ, động lực", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "접목하다", Phonetic = "jeom-mo-ka-da", MeaningVi = "Kết hợp, lồng ghép", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "실용적", Phonetic = "si-ryong-jeok", MeaningVi = "Thiết thực, thực dụng", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko3-t4-2", Question = "최근 외국인 한국어 학습자들에게 크게 늘어난 동기는 무엇입니까?", Options = new() { "단순 문법 암기", "자막 없이 K-콘텐츠를 감상하려는 문화적 동기", "필수 의무 교육", "여행 금지" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: động lực văn hóa muốn thưởng thức tác phẩm không cần phụ đề." }
            }),

        // ==================== TOPIK 5 (2 new) ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 5", "Đô thị thông minh & AI",
            "데이터 기반 스마트 시티와 시민의 삶 (Thành phố thông minh dựa trên dữ liệu)",
            "사물인터넷 센서와 인공지능 분석 기술을 결합한 스마트 시티는 교통 신호 최적화, 에너지 절감, 재난 조기 경보 등 도시 운영의 효율성을 획기적으로 높이고 있습니다. 예컨대 실시간 유동 인구 데이터를 바탕으로 심야 버스 노선을 탄력적으로 배치함으로써 교통 사각지대를 해소한 사례가 대표적입니다.\n\n그러나 기술 중심의 설계만으로는 진정한 스마트 도시를 완성할 수 없습니다. 고령층을 포함한 디지털 취약 계층이 소외되지 않도록 접근성을 보장하고, 시민 참여를 통해 공공 데이터의 활용 방향을 함께 결정하는 거버넌스가 필수적입니다.",
            "Samurinteonet senseowa ingongjineung bunseok gisureul gyeolhaphan seumateu sitineun dosi unyeongui hyoyulseongeul nopigo isseumnida.",
            "Thành phố thông minh kết hợp cảm biến IoT và phân tích AI đang nâng cao đột phá hiệu quả vận hành đô thị từ tối ưu đèn giao thông đến cảnh báo thiên tai sớm. Ví dụ điển hình là dùng dữ liệu mật độ di chuyển thời gian thực để bố trí tuyến xe buýt đêm linh hoạt.\n\nTuy nhiên thiết kế thuần công nghệ chưa đủ: cần đảm bảo khả năng tiếp cận để nhóm yếu thế số như người cao tuổi không bị bỏ lại phía sau.",
            7, 65,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "최적화", Phonetic = "choe-jeo-kwa", MeaningVi = "Tối ưu hóa", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "사각지대", Phonetic = "sa-gak-ji-dae", MeaningVi = "Điểm mù, vùng bị bỏ sót", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "취약 계층", Phonetic = "chwi-yak gye-cheung", MeaningVi = "Nhóm dễ bị tổn thương", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "소외되다", Phonetic = "so-oe-doe-da", MeaningVi = "Bị gạt ra ngoài lề", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "접근성", Phonetic = "jeop-geun-seong", MeaningVi = "Khả năng tiếp cận", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko3-t5-1", Question = "필자가 진정한 스마트 시티 완성을 위해 강조한 점은 무엇입니까?", Options = new() { "심야 버스 폐지", "디지털 취약 계층의 접근성 보장과 시민 참여", "센서 수 축소", "데이터 비공개" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: đảm bảo tiếp cận cho nhóm yếu thế số và sự tham gia của công dân." }
            }),

        ReadingCatalog.Build(
            "ko", "TOPIK 5", "Biến đổi nhân khẩu & Xã hội",
            "초고령 사회와 평생 교육의 재발견 (Xã hội siêu già hóa và giáo dục suốt đời)",
            "평균 수명의 연장으로 은퇴 이후의 삶이 30년 이상 길어지면서, 교육은 더 이상 청소년기에 국한된 과정이 아니라 전 생애에 걸친 필수 과제로 자리 잡았습니다. 중장년층이 디지털 역량과 제2의 직무 기술을 습득해 사회에 재참여할 수 있도록 지원하는 평생 학습 생태계가 중요해지고 있습니다.\n\n세대가 함께 배우고 경험을 나누는 교육 모델은 노동력 부족 문제를 완화할 뿐 아니라 세대 간 갈등을 줄이고 공동체의 활력을 되살리는 원동력이 됩니다.",
            "Pyeonggyun sumyeongui yeonjangeuro pyeongsaeng hakseup saengtaegaega jungyohaejigo isseumnida.",
            "Khi tuổi thọ trung bình tăng và giai đoạn sau nghỉ hưu kéo dài hơn 30 năm, giáo dục không còn giới hạn ở tuổi trẻ mà trở thành nhiệm vụ suốt đời. Hệ sinh thái học tập trọn đời giúp người trung niên trang bị kỹ năng số và nghề nghiệp thứ hai đang ngày càng cấp thiết.\n\nMô hình học tập liên thế hệ không chỉ giảm thiếu hụt lao động mà còn thu hẹp xung đột thế hệ và làm sống lại sức bật cộng đồng.",
            7, 65,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "국한되다", Phonetic = "gu-kan-doe-da", MeaningVi = "Bị giới hạn trong", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "평생 학습", Phonetic = "pyeong-saeng hak-seup", MeaningVi = "Học tập suốt đời", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "역량", Phonetic = "yeong-nyang", MeaningVi = "Năng lực", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "완화하다", Phonetic = "wan-hwa-ha-da", MeaningVi = "Làm dịu, giảm nhẹ", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "원동력", Phonetic = "won-dong-nyeok", MeaningVi = "Động lực cốt lõi", PartOfSpeech = "명사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko3-t5-2", Question = "세대 통합 평생 교육 모델의 효과로 옳은 것은?", Options = new() { "세대 갈등 심화", "노동력 부족 완화와 공동체 활력 회복", "청소년 교육 중단", "은퇴 연령 단축" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: giảm thiếu hụt lao động, giảm xung đột thế hệ và khôi phục sức sống cộng đồng." }
            }),

        // ==================== TOPIK 6 (2 new) ====================
        ReadingCatalog.Build(
            "ko", "TOPIK 6", "Khoa học khí hậu & Kinh tế biển",
            "블루 카본: 연안 생태계가 품은 기후 해법 (Blue Carbon — Lời giải khí hậu từ hệ sinh thái biển)",
            "탄소 중립을 향한 국제적 노력이 가속화되는 가운데, 갯벌·맹그로브·염습지 등 연안 해양 생태계가 흡수하는 탄소인 '블루 카본'이 새로운 대안으로 부상하고 있습니다. 연구에 따르면 건강한 연안 습지는 동일한 면적의 열대우림보다 단위 면적당 최대 수 배 빠르게 탄소를 퇴적층에 장기 격리할 수 있습니다.\n\n더욱이 갯벌은 폭풍 해일을 완충해 연안 도시를 보호하고 수산 자원의 산란장 역할을 겸하므로 생태적·경제적 가치가 막대합니다. 따라서 무분별한 매립을 지양하고 훼손된 갯벌을 복원하는 정책은 기후 위기 대응과 지역 어업 지속 가능성을 동시에 달성하는 현명한 투자입니다.",
            "Tanso jungnibeul hyanghan gukjejeok noryeogi gasokhwadoeneun gaunde beullu kaboni saeroun daeaneuro busanghago isseumnida.",
            "Giữa nỗ lực toàn cầu hướng tới trung hòa carbon, 'Blue Carbon'—lượng carbon được bãi triều, rừng ngập mặn và đầm lầy ven biển hấp thụ—đang nổi lên như giải pháp đột phá. Nghiên cứu cho thấy đất ngập nước ven biển khỏe mạnh có thể lưu giữ carbon trong tầng trầm tích nhanh gấp nhiều lần rừng mưa nhiệt đới trên cùng diện tích.\n\nBãi triều còn chắn sóng triều cường bảo vệ đô thị ven biển và là nơi sinh sản thủy sản, nên phục hồi bãi triều là khoản đầu tư khôn ngoan kép cho khí hậu và kinh tế biển.",
            8, 80,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "탄소 중립", Phonetic = "tan-so jung-nip", MeaningVi = "Trung hòa carbon", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "갯벌", Phonetic = "gaet-beol", MeaningVi = "Bãi triều bùn ven biển", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "격리하다", Phonetic = "gyeong-ni-ha-da", MeaningVi = "Cô lập, lưu giữ cố định", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "지양하다", Phonetic = "ji-yang-ha-da", MeaningVi = "Tránh, từ bỏ", PartOfSpeech = "동사" },
                new ReadingGlossaryEntryDto { Word = "복원하다", Phonetic = "bo-gwon-ha-da", MeaningVi = "Phục hồi, khôi phục", PartOfSpeech = "동사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko3-t6-1", Question = "연안 습지가 기후 해법으로 주목받는 이유는 무엇입니까?", Options = new() { "매립 비용이 저렴해서", "단위 면적당 탄소를 빠르게 장기 격리하고 해일도 완충해서", "어업을 금지할 수 있어서", "열대우림보다 면적이 넓어서" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1 & 2: lưu giữ carbon nhanh gấp nhiều lần và chắn triều cường." }
            }),

        ReadingCatalog.Build(
            "ko", "TOPIK 6", "Triết học truyền thông & Tư duy phản biện",
            "확증 편향을 넘어서는 디지털 리터러시 (Vượt qua thiên kiến xác nhận bằng năng lực số)",
            "정보의 홍수 속에서 이용자는 자신의 기존 신념에 부합하는 주장만을 선택적으로 수용하고 반대 근거는 배척하는 '확증 편향'에 빠지기 쉽습니다. 개인화 추천 알고리즘이 유사한 관점의 콘텐츠를 반복 노출하면 이른바 반향실 효과가 강화되어 사회적 양극화가 심화됩니다.\n\n이를 극복하기 위해서는 정보의 출처와 이해관계를 교차 검증하고, 통계 수치가 어떤 맥락에서 산출되었는지 비판적으로 질문하는 습관이 요구됩니다. 진정한 디지털 리터러시는 기술을 능숙하게 다루는 능력을 넘어, 불확실한 정보 앞에서 판단을 유보하고 다각도로 성찰하는 지적 태도에서 완성됩니다.",
            "Jeongboui hongsu sogeseo hwakjeung pyeonhyangeul neomeoseoneun dijiteol riteoreosiga yogudoemnida.",
            "Giữa biển thông tin, người dùng dễ rơi vào 'thiên kiến xác nhận'—chỉ tiếp nhận lập luận khớp với niềm tin sẵn có và bác bỏ bằng chứng trái chiều. Khi thuật toán cá nhân hóa lặp lại góc nhìn tương tự, hiệu ứng phòng vang làm sâu sắc thêm phân cực xã hội.\n\nNăng lực số thực thụ không dừng ở thao tác công nghệ thành thạo mà hoàn thiện ở thái độ trí tuệ biết kiểm chứng chéo nguồn tin, tạm hoãn phán xét vội vàng và phản tư đa chiều.",
            8, 80,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "확증 편향", Phonetic = "hwak-jeung pyeon-hyang", MeaningVi = "Thiên kiến xác nhận", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "반향실 효과", Phonetic = "ban-hyang-sil hyo-gwa", MeaningVi = "Hiệu ứng phòng vang (echo chamber)", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "양극화", Phonetic = "yang-geu-kwa", MeaningVi = "Sự phân cực hóa", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "교차 검증", Phonetic = "gyo-cha geom-jeung", MeaningVi = "Kiểm chứng chéo", PartOfSpeech = "명사" },
                new ReadingGlossaryEntryDto { Word = "성찰하다", Phonetic = "seong-cha-ra-da", MeaningVi = "Phản tư, suy ngẫm sâu", PartOfSpeech = "동사" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "ko3-t6-2", Question = "이 글에서 정의하는 진정한 디지털 리터러시의 핵심은?", Options = new() { "앱을 빠르게 설치하는 능력", "출처를 교차 검증하고 다각도로 성찰하는 지적 태도", "인기 게시물만 구독하는 습관", "뉴스를 전혀 읽지 않는 것" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: kiểm chứng chéo nguồn tin và thái độ phản tư đa chiều." }
            }),
    };
}
