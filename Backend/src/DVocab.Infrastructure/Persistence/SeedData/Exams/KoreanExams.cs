using System.Text.Json;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;

namespace DVocab.Infrastructure.Persistence.SeedData.Exams;

public static class KoreanExams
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
        BuildTopik1(), BuildTopik2(), BuildTopik3(), BuildTopik4(), BuildTopik5(), BuildTopik6()
    };

    private static Exam BuildTopik1()
    {
        var e = new Exam
        {
            LanguageCode = "ko", LevelTag = "TOPIK 1", ExamType = "TOPIK I · Cấp 1 Chuẩn NIIED",
            Title = "TOPIK I (Cấp 1) — Đề thi Chuẩn Quốc tế NIIED",
            Description = "Chuẩn định dạng TOPIK I Cấp 1: 듣기 (Chọn câu đáp tiếp nối & Địa điểm), 읽기 (Tìm chủ đề câu & Tiểu từ cơ bản), Đọc thông báo ngắn.",
            DurationMinutes = 15, PassScorePercent = 60, XpReward = 90
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "듣기 (TOPIK I · 이어질 말 — Chọn câu đáp hợp lý nhất sau câu nghe):",
                new[]{"네, 도서관에 가요.", "아니요, 사과가 맛있어요.", "네, 어제 먹었어요.", "아니요, 학생이 아니에요."}, "네, 도서관에 가요.",
                "Câu nghe: '지금 도서관에 가요?' (Bây giờ bạn đi thư viện à?) → Đáp khớp nhất: '네, 도서관에 가요.'",
                audio: "수진 씨, 지금 도서관에 가요?"),
            Q(e.Id, 1, ExamSkillSection.Listening, "듣기 (TOPIK I · 장소 — Hai người đang nói chuyện ở đâu?):",
                new[]{"식당 / 카페 (Quán ăn / Quán cà phê)", "병원 (Bệnh viện)", "우체국 (Bưu điện)", "은행 (Ngân hàng)"}, "식당 / 카페 (Quán ăn / Quán cà phê)",
                "Hội thoại gọi đồ uống: '아이스 아메리카노 두 잔 주세요. 포장해 드릴까요?' → Quán cà phê.",
                audio: "어서 오세요. 무엇을 드릴까요? 아이스 아메리카노 두 잔 주세요. 여기서 드시고 가세요? 아니요, 포장해 주세요."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "읽기 (TOPIK I · 조사 — Điền tiểu từ đúng): 저는 매일 집___ 한국어를 공부해요.",
                new[]{"에", "에서", "을", "의"}, "에서",
                "Trước động từ hành động '공부해요' (học tại nhà) bắt buộc dùng tiểu từ địa điểm '에서'."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "읽기 (TOPIK I · 주제 — Câu sau nói về chủ đề gì?): '저는 비빔밥하고 불고기를 자주 먹어요.'",
                new[]{"날씨 (Thời tiết)", "음식 (Ẩm thực)", "교통 (Giao thông)", "직업 (Nghề nghiệp)"}, "음식 (Ẩm thực)",
                "비빔밥 (cơm trộn) và 불고기 (thịt nướng) thuộc chủ đề Ẩm thực (음식) — dạng câu kinh điển câu 31–33 TOPIK I."),
            Q(e.Id, 4, ExamSkillSection.Reading, "읽기 (TOPIK I · 안내문): 이 가게는 언제 쉽니까? (Quán này nghỉ ngày nào?)",
                new[]{"월요일 (Thứ Hai)", "화요일 (Thứ Ba)", "토요일 (Thứ Bảy)", "일요일 (Chủ Nhật)"}, "월요일 (Thứ Hai)",
                "Thông báo ghi rõ: '휴무일: 매주 월요일' (Ngày nghỉ: Thứ Hai hàng tuần).",
                excerpt: "【서울 맛집 안내】 영업시간: 오전 11시 ~ 오후 9시 | 점심시간: 오후 12시 ~ 2시 | 휴무일: 매주 월요일"),
            Q(e.Id, 5, ExamSkillSection.Reading, "읽기 (TOPIK I · 짧은 글): 글쓴이는 주말에 누구와 영화를 봅니까?",
                new[]{"혼자 (Một mình)", "친구와 (Với bạn)", "선생님과 (Với giáo viên)", "동생과 (Với em)"}, "친구와 (Với bạn)",
                "Trong bài: '이번 토요일에 친구와 같이 극장에 가기로 했어요.'",
                excerpt: "저는 영화를 아주 좋아해요. 이번 토요일에 친구와 같이 극장에 가기로 했어요. 영화를 보고 맛있는 저녁도 먹을 거예요."),
            Q(e.Id, 6, ExamSkillSection.Writing, "문법 (TOPIK I): Chọn câu chia đuôi lịch sự 해요체 đúng của '준비하다':",
                new[]{"내일 시험을 준비해요.", "내일 시험을 준비하요.", "내일 시험을 준비어요.", "내일 시험을 준비아요."}, "내일 시험을 준비해요.",
                "Mọi động từ đuôi 하다 khi chia 해요체 luôn biến thành 해요 → 준비해요."),
            Q(e.Id, 7, ExamSkillSection.Writing, "문법 (TOPIK I): Diễn đạt 'Tôi muốn đi du lịch Hàn Quốc':",
                new[]{"한국에 여행 가고 싶어요.", "한국에 여행 가고 있어요.", "한국에 여행 가지 마세요.", "한국에 여행 갔어요."}, "한국에 여행 가고 싶어요.",
                "Cấu trúc mong muốn '-고 싶어요' → 가고 싶어요 (muốn đi).")
        };
        return e;
    }

    private static Exam BuildTopik2()
    {
        var e = new Exam
        {
            LanguageCode = "ko", LevelTag = "TOPIK 2", ExamType = "TOPIK I · Cấp 2 Chuẩn NIIED",
            Title = "TOPIK I (Cấp 2) — Đề thi Chuẩn Quốc tế NIIED",
            Description = "Chuẩn định dạng TOPIK I Cấp 2: 듣기 hành động tiếp theo & lý do, 읽기 chọn nội dung khớp bài (같은 것), ngữ pháp -(으)려고 / -(으)니까.",
            DurationMinutes = 18, PassScorePercent = 65, XpReward = 100
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "듣기 (TOPIK I · 다음에 할 일): 남자는 이제 무엇을 할 것입니까?",
                new[]{"지하철 2호선으로 환승한다", "집으로 돌아간다", "영화를 본다", "식당에서 일한다"}, "지하철 2호선으로 환승한다",
                "Người nữ chỉ dẫn đổi sang tuyến số 2 ở ga Gangnam và người nam trả lời '네, 알겠습니다. 지금 바로 갈아탈게요.'",
                audio: "저기요, 홍대입구역에 가려면 여기서 갈아타야 하나요? 네, 강남역에서 2호선으로 환승하시면 됩니다. 감사합니다, 지금 바로 갈아탈게요."),
            Q(e.Id, 1, ExamSkillSection.Listening, "듣기 (TOPIK I · 이유): 여자는 왜 요즘 일찍 일어납니까?",
                new[]{"아침마다 한국어 단어를 복습하려고", "회사에 지각해서", "커피를 마시려고", "여행을 가려고"}, "아침마다 한국어 단어를 복습하려고",
                "Người nữ nói: '다음 달 토픽 시험을 준비하려고 매일 아침 30분씩 단어를 복습해요.'",
                audio: "요즘 아주 피곤해 보이는데 무슨 일 있어요? 다음 달 토픽 시험을 준비하려고 매일 아침 일찍 일어나서 단어를 복습하고 있어요."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "문법 빈칸 (TOPIK 2): 비가 많이 ___ 우산을 꼭 챙기세요.",
                new[]{"오니까", "오려고", "오지만", "오거나"}, "오니까",
                "Trước câu mệnh lệnh/đề nghị ('챙기세요') chỉ lý do bắt buộc dùng '-(으)니까' (không dùng -아서/어서)."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "문법 빈칸 (TOPIK 2): 친구와 저녁 7시에 식당에서 만나기로 ___.",
                new[]{"약속했어요", "포장했어요", "환승했어요", "졸업했어요"}, "약속했어요",
                "Cụm cố định TOPIK 2: '-(으)기로 약속하다' (đã hẹn làm gì đó)."),
            Q(e.Id, 4, ExamSkillSection.Reading, "읽기 (TOPIK I · 같은 것 고르기 — Chọn câu ĐÚNG với nội dung bài đọc):",
                new[]{"민수 씨는 매일 한 시간 동안 운동한다.", "민수 씨는 집 근처 공원에서 친구와 함께 뛴다.", "민수 씨는 겨울이라서 운동을 그만두었다.", "민수 씨는 운동을 시작한 지 1년이 되었다."}, "민수 씨는 집 근처 공원에서 친구와 함께 뛴다.",
                "Bài đọc ghi: '집 근처 공원에서 친구와 함께 30분씩 달립니다.' (chạy 30 phút với bạn ở công viên gần nhà).",
                excerpt: "민수 씨는 건강을 위해 지난달부터 운동을 시작했습니다. 매일 저녁 퇴근 후에 집 근처 공원에서 친구와 함께 30분씩 달립니다. 날씨가 추워져도 꾸준히 운동할 계획입니다."),
            Q(e.Id, 5, ExamSkillSection.Reading, "위 글에서 민수 씨가 운동을 시작한 목적은 무엇입니까?",
                new[]{"건강을 위해서 (Vì sức khỏe)", "친구를 사귀려고", "대회에 나가려고", "살을 찌우려고"}, "건강을 위해서 (Vì sức khỏe)",
                "Câu 1 nêu trực tiếp: '건강을 위해 지난달부터 운동을 시작했습니다.'"),
            Q(e.Id, 6, ExamSkillSection.Writing, "문법 (TOPIK 2 · 경험): '저는 작년에 제주도에 ___ 적이 있어요.'",
                new[]{"가 본", "가 볼", "가 보는", "가 봤던"}, "가 본",
                "Cấu trúc trải nghiệm quá khứ '-(으)ㄴ 적이 있다' → '가 본 적이 있어요' (đã từng đi thử)."),
            Q(e.Id, 7, ExamSkillSection.Writing, "문법 (TOPIK 2 · 존댓말): Nói kính ngữ với giáo viên ('Thầy đang đọc sách'):",
                new[]{"선생님께서 책을 읽으세요.", "선생님이 책을 읽어.", "선생님께서 책을 먹으세요.", "선생님이 책을 읽고 있어요."}, "선생님께서 책을 읽으세요.",
                "Kính ngữ chủ ngữ '께서' kết hợp hậu tố tôn kính '-(으)시-' → '읽으세요'.")
        };
        return e;
    }

    private static Exam BuildTopik3()
    {
        var e = new Exam
        {
            LanguageCode = "ko", LevelTag = "TOPIK 3", ExamType = "TOPIK II · Cấp 3 Chuẩn NIIED",
            Title = "TOPIK II (Cấp 3) — Đề thi Chuẩn Quốc tế NIIED",
            Description = "Chuẩn TOPIK II Cấp 3: 듣기 mục đích phát ngôn, 읽기 đồng nghĩa gạch chân & ngữ pháp trung cấp (-는 바람에 / -는 편이다), 쓰기 câu 51.",
            DurationMinutes = 20, PassScorePercent = 65, XpReward = 115
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "듣기 (TOPIK II · 말하는 목적 — Mục đích thông báo này là gì?):",
                new[]{"도서관 이용 시간 변경을 안내하려고", "새 책을 판매하려고", "도서관 직원을 모집하려고", "주차 요금을 인상하려고"}, "도서관 이용 시간 변경을 안내하려고",
                "Thông báo nêu: '다음 주부터 시험 기간 동안 열람실 운영 시간을 밤 11시까지 연장합니다.'",
                audio: "안내 말씀 드립니다. 다음 주부터 기말고사 기간 동안 중앙 도서관 열람실 운영 시간을 기존 밤 9시에서 밤 11시까지 연장하오니 이용에 참고하시기 바랍니다."),
            Q(e.Id, 1, ExamSkillSection.Listening, "듣기 (TOPIK II · 대화): 여자가 이 카페를 추천하는 이유는?",
                new[]{"음료가 무료라서", "조용하고 분위기가 좋아서 공부하기 편하기 때문에", "24시간 음악이 크게 나와서", "집에서 차로 1시간 걸려서"}, "조용하고 분위기가 좋아서 공부하기 편하기 때문에",
                "Người nữ khen quán yên tĩnh, không khí dễ chịu và nhiều ổ cắm thuận tiện học bài.",
                audio: "혹시 근처에 공부하기 좋은 카페 알아요? 역 앞 '봄날 카페'를 추천해요. 분위기가 조용하고 콘센트도 많아서 노트북으로 공부하기 아주 좋아요."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "읽기 (TOPIK II 1–2번 · 문법): 갑자기 비가 ___ 준비했던 야외 행사가 취소되었다.",
                new[]{"오는 바람에", "오는 편이라서", "오기 위해", "올 뿐만 아니라"}, "오는 바람에",
                "'-는 바람에' diễn tả nguyên nhân bất ngờ dẫn đến kết quả tiêu cực (mưa bất chợt làm hủy sự kiện)."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "읽기 (TOPIK II 3–4번 · 비슷한 표현): Chọn biểu hiện đồng nghĩa với '자주 복습해야 한다':",
                new[]{"틈틈이 되풀이해서 공부해야 한다", "한 번만 읽고 넘어가야 한다", "절대 복습하지 말아야 한다", "시험 끝난 뒤에 공부해야 한다"}, "틈틈이 되풀이해서 공부해야 한다",
                "'자주 복습하다' (thường xuyên ôn lại) đồng nghĩa với '틈틈이 되풀이해서 공부하다'."),
            Q(e.Id, 4, ExamSkillSection.Reading, "읽기 (TOPIK II · 실용문): 이 스터디 모임에 대한 설명으로 맞는 것은?",
                new[]{"매주 수요일 저녁에 온라인으로 진행한다.", "참가비가 매달 10만 원이다.", "토픽 6급 합격자만 신청할 수 있다.", "단어 시험은 보지 않는다."}, "매주 수요일 저녁에 온라인으로 진행한다.",
                "Thông báo ghi: '일시: 매주 수요일 오후 8시 (온라인 실시간 진행) · 참가비 무료'.",
                excerpt: "【토픽 II 합격 스터디 모집】 대상: 토픽 3~4급 준비생 누구나 | 일시: 매주 수요일 오후 8시 (온라인 실시간) | 활동: 단어 테스트 및 읽기 기출 풀이 | 참가비: 무료"),
            Q(e.Id, 5, ExamSkillSection.Reading, "읽기 (중심 생각): 글쓴이가 강조하는 효과적인 단어 암기법은?",
                new[]{"한 번에 500개씩 외우기", "매일 조금씩 꾸준히 반복하는 습관 만들기", "소리 내어 읽지 않기", "뜻만 보고 예문은 무시하기"}, "매일 조금씩 꾸준히 반복하는 습관 만들기",
                "Bài viết nhấn mạnh thói quen lặp lại đều đặn mỗi ngày dù chỉ 15 phút.",
                excerpt: "외국어 단어를 오래 기억하려면 하루에 몰아서 공부하는 것보다 매일 15분씩 꾸준히 반복하는 습관을 들이는 편이 훨씬 효과적이다."),
            Q(e.Id, 6, ExamSkillSection.Writing, "쓰기 51번 유형 (Điền câu kết lịch sự vào thông báo): '참석을 원하시는 분은 금요일까지 이메일로 ___.'",
                new[]{"신청해 주시기 바랍니다", "신청하고 싶어요", "신청해 줘", "신청했으면 좋겠다"}, "신청해 주시기 바랍니다",
                "Dạng câu 51 TOPIK II (thông báo trang trọng): kết thúc bằng '-아/어 주시기 바랍니다' (Kính mong quý vị vui lòng...)."),
            Q(e.Id, 7, ExamSkillSection.Writing, "문법 (TOPIK 3 · -뿐만 아니라): '이 앱은 단어 암기___ 말하기 발음 평가도 지원한다.'",
                new[]{"뿐만 아니라", "덕분에", "대신에", "조차"}, "뿐만 아니라",
                "'N뿐만 아니라 ...도' = Không những học từ vựng mà còn hỗ trợ chấm phát âm nói.")
        };
        return e;
    }

    private static Exam BuildTopik4()
    {
        var e = new Exam
        {
            LanguageCode = "ko", LevelTag = "TOPIK 4", ExamType = "TOPIK II · Cấp 4 Chuẩn NIIED",
            Title = "TOPIK II (Cấp 4) — Đề thi Chuẩn Quốc tế NIIED",
            Description = "Chuẩn TOPIK II Cấp 4: 순서 배열 (가)(나)(다)(라) câu 13–15, 신문 기사 제목 câu 25–27, 쓰기 biểu đồ câu 53 (-에 비해) và 듣기 bản tin.",
            DurationMinutes = 20, PassScorePercent = 70, XpReward = 130
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "듣기 (TOPIK II 뉴스): 최근 직장인들 사이에서 화상 스터디가 인기 있는 이유는?",
                new[]{"출퇴근 시간을 아끼고 전국의 학습자와 교류할 수 있어서", "회사에서 의무적으로 시켜서", "오프라인 학원이 모두 문을 닫아서", "시험이 폐지되어서"}, "출퇴근 시간을 아끼고 전국의 학습자와 교류할 수 있어서",
                "Bản tin nêu rõ lợi ích tiết kiệm thời gian di chuyển và dễ giao lưu với người học khắp nơi.",
                audio: "최근 바쁜 직장인들 사이에서 온라인 화상 스터디가 큰 인기를 끌고 있습니다. 이동 시간을 절약할 수 있을 뿐만 아니라, 지역에 상관없이 같은 목표를 가진 학습자들과 쉽게 교류할 수 있기 때문입니다."),
            Q(e.Id, 1, ExamSkillSection.Listening, "듣기 (TOPIK II 인터뷰): 개발자가 새 기능을 도입한 후 나타난 변화는?",
                new[]{"학습자들의 연속 학습 유지율이 두 배 가까이 향상되었다.", "사용자가 절반으로 줄었다.", "서버 비용이 사라졌다.", "단어 수가 감소했다."}, "학습자들의 연속 학습 유지율이 두 배 가까이 향상되었다.",
                "Lập trình viên cho biết tỷ lệ duy trì chuỗi học liên tục tăng gần gấp đôi.",
                audio: "연속 학습 기록과 그룹 순위 기능을 도입한 이후, 한 달 이상 꾸준히 학습을 이어가는 사용자 비율이 도입 전보다 두 배 가까이 향상되었습니다."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "읽기 (TOPIK II 25–27번 · 신문 기사 제목 — Hiểu đúng tiêu đề báo): '외국어 학습 앱 이용자 급증… 2030 세대 주도'",
                new[]{"20~30대를 중심으로 외국어 학습 앱 사용자가 크게 늘고 있다.", "외국어 학습 앱 사용자가 급격히 줄어들었다.", "20~30대는 외국어 학습에 관심이 없다.", "외국어 앱 사용이 법으로 금지되었다."}, "20~30대를 중심으로 외국어 학습 앱 사용자가 크게 늘고 있다.",
                "'급증' (cấp tăng = tăng vọt) + '주도' (chủ đạo/dẫn dắt bởi thế hệ 20–30 tuổi) — chuẩn câu 25 TOPIK II."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "문법 (TOPIK 4): '한자어의 뜻을 알면 한국어 어휘를 훨씬 효율적으로 ___.'",
                new[]{"확장할 수 있다", "포기할 수밖에 없다", "잊어버리기 십상이다", "지나칠 뿐이다"}, "확장할 수 있다",
                "'어휘를 확장하다' (mở rộng vốn từ vựng) kết hợp '효율적으로' (một cách hiệu quả)."),
            Q(e.Id, 4, ExamSkillSection.Reading, "읽기 (TOPIK II 13–15번 · 순서 배열 — Sắp xếp đúng thứ tự 4 câu):",
                new[]{"(다) - (가) - (라) - (나)", "(가) - (나) - (다) - (라)", "(다) - (라) - (가) - (나)", "(나) - (가) - (다) - (라)"}, "(다) - (가) - (라) - (나)",
                "(다) nêu hiện tượng (mất động lực khi học 1 mình) → (가) giải pháp (nhóm học giúp tạo trách nhiệm) → (라) ví dụ cụ thể ('특히...' nhất là chia sẻ chuỗi học) → (나) kết quả ('이처럼...' nhờ vậy duy trì lâu dài).",
                excerpt: "(가) 이러한 문제를 해결하기 위해 함께 공부하는 스터디 그룹이 주목받고 있다.\n(나) 이처럼 동료의 존재는 꾸준한 학습 습관을 유지하는 데 큰 힘이 된다.\n(다) 외국어를 혼자 공부하다 보면 의욕이 떨어져 중도에 포기하는 경우가 많다.\n(라) 특히 매일의 학습 기록을 서로 공유하면 자연스럽게 책임감이 생긴다."),
            Q(e.Id, 5, ExamSkillSection.Reading, "읽기 (내용 일치): 다음 글의 내용과 같은 것을 고르십시오.",
                new[]{"실제 대화에서 자주 쓰이는 예문과 함께 외우면 활용 능력이 높아진다.", "단어 뜻만 기계적으로 외우는 것이 가장 효과적이다.", "듣기 연습은 읽기 실력과 전혀 무관하다.", "문맥은 어휘 기억에 방해가 된다."}, "실제 대화에서 자주 쓰이는 예문과 함께 외우면 활용 능력이 높아진다.",
                "Đoạn văn nhấn mạnh học từ kèm câu ví dụ thực tế tăng khả năng ứng dụng.",
                excerpt: "단어의 사전적 의미만 기계적으로 암기하면 실제 대화에서 활용하기 어렵다. 반면 실제 상황에서 쓰이는 예문과 문맥 속에서 단어를 익히면 기억이 오래갈 뿐 아니라 표현력도 자연스럽게 향상된다."),
            Q(e.Id, 6, ExamSkillSection.Writing, "쓰기 53번 유형 (Mô tả biểu đồ TOPIK II): '2026년 온라인 응시자 수는 전년___ 35% 증가한 것으로 나타났다.'",
                new[]{"에 비해", "에 불구하고", "에 따라서는", "을 비롯하여"}, "에 비해",
                "Câu 53 TOPIK II so sánh số liệu năm trước luôn dùng '전년에 비해 ... 증가한 것으로 나타났다' (so với năm trước tăng...)."),
            Q(e.Id, 7, ExamSkillSection.Writing, "문법 (TOPIK 4 · -는 대신에): '종이 사전으로 찾는 ___ 스마트폰으로 즉시 발음을 들을 수 있다.'",
                new[]{"대신에", "바람에", "탓에", "김에"}, "대신에",
                "'-는 대신에' (thay vì tra từ điển giấy...) đối chiếu 2 phương án rõ ràng.")
        };
        return e;
    }

    private static Exam BuildTopik5()
    {
        var e = new Exam
        {
            LanguageCode = "ko", LevelTag = "TOPIK 5", ExamType = "TOPIK II · Cấp 5 Chuẩn NIIED",
            Title = "TOPIK II (Cấp 5) — Đề thi Chuẩn Quốc tế NIIED",
            Description = "Chuẩn TOPIK II Cấp 5: 듣기 thái độ người nói (화자의 태도), ngữ pháp cao cấp (-(으)ㄹ지라도 / -기 마련이다), 읽기 xã luận & 쓰기 lập luận.",
            DurationMinutes = 22, PassScorePercent = 70, XpReward = 145
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "듣기 (TOPIK II · 화자의 태도 — Thái độ của diễn giả đối với công nghệ dịch tự động?):",
                new[]{"도구로서의 유용성은 인정하되, 깊은 인간적 소통을 대체할 수는 없다고 본다.", "모든 외국어 교육을 즉시 중단해야 한다고 주장한다.", "번역기의 기술적 발전을 전면 부정한다.", "무관심한 태도를 보인다."}, "도구로서의 유용성은 인정하되, 깊은 인간적 소통을 대체할 수는 없다고 본다.",
                "Diễn giả ghi nhận tính hữu ích nhưng khẳng định không thể thay thế sự thấu hiểu văn hóa trực tiếp.",
                audio: "인공지능 번역기가 정보 전달의 장벽을 크게 낮춘 것은 분명한 성과입니다. 그러나 상대방의 감정에 공감하고 문화적 맥락을 깊이 공유하는 진정한 소통까지 기계가 대신하기는 어렵습니다."),
            Q(e.Id, 1, ExamSkillSection.Listening, "듣기 (TOPIK II 강연): 강연자가 제시하는 슬럼프 극복 방안은?",
                new[]{"목표를 작고 지속 가능한 단위로 나누어 성취감을 쌓는 것", "공부를 한 달간 완전히 중단하는 것", "가장 어려운 원서만 읽는 것", "다른 사람과 끊임없이 비교하는 것"}, "목표를 작고 지속 가능한 단위로 나누어 성취감을 쌓는 것",
                "Diễn giả khuyên chia nhỏ mục tiêu bền vững để tích lũy cảm giác hoàn thành.",
                audio: "고급 단계에서 슬럼프를 겪는 학습자에게는 거창한 계획보다 매일 달성할 수 있는 작은 목표를 세워 성취감을 꾸준히 쌓는 전략이 효과적입니다."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "고급 문법 (TOPIK 5): '아무리 뛰어난 재능을 가졌___ 꾸준히 노력하지 않으면 결실을 맺기 어렵다.'",
                new[]{"을지라도", "는 바람에", "기 때문에", "고자"}, "을지라도",
                "'아무리 ...-(으)ㄹ지라도' (Dù cho có tài năng xuất chúng đến mấy đi nữa...) — cấu trúc nhượng bộ chuẩn TOPIK 5."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "고급 문법 (TOPIK 5): '복습 없이 외운 지식은 시간이 지나면 자연히 잊혀지___.'",
                new[]{"기 마련이다", "는 척하다", "ㄹ 뻔했다", "곤 했다"}, "기 마련이다",
                "'-기 마련이다' diễn tả quy luật tất yếu tự nhiên (ắt hẳn sẽ bị lãng quên)."),
            Q(e.Id, 4, ExamSkillSection.Reading, "읽기 (TOPIK 5 사설): 글쓴이가 디지털 학습 환경에서 경계하는 점은?",
                new[]{"수동적 정보 소비에 그쳐 비판적 사고력이 약화되는 것", "온라인 강의가 너무 적은 것", "학습 앱의 디자인이 단순한 것", "외국어 시험이 쉬워지는 것"}, "수동적 정보 소비에 그쳐 비판적 사고력이 약화되는 것",
                "Bài xã luận cảnh báo chỉ tiêu thụ thông tin thụ động sẽ làm suy yếu tư duy phản biện.",
                excerpt: "디지털 플랫폼은 방대한 학습 자료에 대한 접근성을 획기적으로 높였다. 하지만 요약된 정보만 수동적으로 소비하는 데 익숙해지면 스스로 질문하고 분석하는 비판적 사고력이 약화될 우려가 크다. 따라서 능동적인 산출 연습이 반드시 병행되어야 한다."),
            Q(e.Id, 5, ExamSkillSection.Reading, "위 글에서 필자가 대안으로 제시한 것은?",
                new[]{"능동적인 산출(말하기·쓰기) 연습의 병행", "디지털 기기 전면 금지", "요약본만 암기하기", "암기량 절반 축소"}, "능동적인 산출(말하기·쓰기) 연습의 병행",
                "Câu cuối: '능동적인 산출 연습이 반드시 병행되어야 한다.'"),
            Q(e.Id, 6, ExamSkillSection.Writing, "쓰기 54번 논술 표현 (TOPIK 5): '지속적인 피드백은 학습자의 자기 주도성을 높이는 데 크게 ___.'",
                new[]{"기여한다고 볼 수 있다", "기여하는 것 같아", "기여할 걸요", "기여했대요"}, "기여한다고 볼 수 있다",
                "Văn nghị luận trang trọng câu 54 TOPIK II dùng đuôi '-ㄴ/는다고 볼 수 있다' (có thể nhìn nhận rằng...)."),
            Q(e.Id, 7, ExamSkillSection.Writing, "고급 어휘 선택: '사회적 변화의 ___을 정확히 파악해야 미래를 대비할 수 있다.'",
                new[]{"추세 (xu thế)", "영수증 (hóa đơn)", "맛집 (quán ngon)", "환승 (chuyển tuyến)"}, "추세 (xu thế)",
                "'변화의 추세를 파악하다' (nắm bắt xu thế biến đổi) là kết hợp từ học thuật chuẩn TOPIK 5.")
        };
        return e;
    }

    private static Exam BuildTopik6()
    {
        var e = new Exam
        {
            LanguageCode = "ko", LevelTag = "TOPIK 6", ExamType = "TOPIK II · Cấp 6 Chuẩn NIIED",
            Title = "TOPIK II (Cấp 6) — Đề thi Bậc Thầy Quốc tế NIIED",
            Description = "Chuẩn TOPIK II Cấp 6 (cao nhất): 듣기 bài giảng học thuật, 읽기 điền câu [ ] & hàm ý sâu, thành ngữ Hán-Hàn, ngữ pháp -는가 하면 / -(으)ㅁ에도 불구하고.",
            DurationMinutes = 25, PassScorePercent = 75, XpReward = 160
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "듣기 (TOPIK 6 학술 강연): 강연자가 ‘회복탄력성’을 언어 습득과 연결 짓는 핵심 논지는?",
                new[]{"실수를 두려워하지 않고 재도전하는 태도가 장기적 유창성을 결정한다.", "발음 오류가 한 번이라도 있으면 고급 수준에 도달할 수 없다.", "언어 학습은 타고난 기억력에만 좌우된다.", "문법 규칙은 전혀 중요하지 않다."}, "실수를 두려워하지 않고 재도전하는 태도가 장기적 유창성을 결정한다.",
                "Diễn giả nhấn mạnh khả năng phục hồi (회복탄력성) sau sai sót quyết định độ lưu loát dài hạn.",
                audio: "외국어 습득 과정에서 겪는 잦은 시행착오는 결코 장애물이 아닙니다. 오히려 실수 이후 좌절하지 않고 다시 발화하는 회복탄력성이야말로 장기적인 유창성을 가르는 핵심 요인입니다."),
            Q(e.Id, 1, ExamSkillSection.Listening, "듣기 (TOPIK 6 토론): 발표자가 기존 평가 방식의 한계로 지적한 것은?",
                new[]{"단편적 암기 위주의 평가가 실제 의사소통 역량을 온전히 반영하지 못한다.", "시험 시간이 지나치게 길다.", "문제 수가 너무 적다.", "채점 기준이 지나치게 관대하다."}, "단편적 암기 위주의 평가가 실제 의사소통 역량을 온전히 반영하지 못한다.",
                "Người thuyết trình phê bình kiểm tra học vẹt đơn lẻ không phản ánh trọn vẹn năng lực giao tiếp thực.",
                audio: "기존의 단편적 어휘 암기 위주 평가는 학습자의 실제 담화 구성 능력과 맥락적 통찰력을 온전히 반영하는 데 분명한 한계를 드러내고 있습니다."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "최고급 문법 (TOPIK 6): '여러 제약이 존재___ 국제 공동 연구는 괄목할 만한 성과를 거두었다.'",
                new[]{"함에도 불구하고", "하는 바람에", "할 겸", "하느라고"}, "함에도 불구하고",
                "'-(으)ㅁ에도 불구하고' (Mặc dù tồn tại nhiều hạn chế...) là cấu trúc nhượng bộ trang trọng chuẩn TOPIK 6."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "최고급 문법 (TOPIK 6): '새로운 기술이 학습 효율을 극대화___, 정보 과부하라는 부작용을 낳기도 한다.'",
                new[]{"하는가 하면", "하는 통에", "할망정", "하더라도"}, "하는가 하면",
                "'-는가 하면' đối chiếu song song hai mặt (vừa tối đa hóa hiệu suất, vừa kéo theo tác dụng phụ quá tải)."),
            Q(e.Id, 4, ExamSkillSection.Reading, "읽기 (TOPIK 6 · 괄호 채우기): 다음 글의 [  ]에 들어갈 가장 알맞은 말은?",
                new[]{"심층적 이해를 가로막는 장애물", "문화적 차이를 극복하는 촉매제", "단순한 시간 낭비", "기계적 반복의 결과"}, "문화적 차이를 극복하는 촉매제",
                "Ngữ cảnh câu trước nói về đồng cảm & mở rộng góc nhìn → ngôn ngữ là chất xúc tác vượt qua khác biệt văn hóa.",
                excerpt: "타인의 언어를 배운다는 것은 단순한 기호의 치환이 아니라 그 사회가 축적해 온 사유 방식을 체화하는 과정이다. 이처럼 다국어 역량은 서로 다른 세계관을 잇고 [  ]로 작용한다."),
            Q(e.Id, 5, ExamSkillSection.Reading, "위 글에서 필자가 강조하는 외국어 학습의 본질은?",
                new[]{"단어와 단어의 1:1 기계적 치환", "그 언어권 사회의 사유 방식과 세계관을 체화하는 과정", "시험 점수만을 위한 단기 기술", "모국어의 완전한 배제"}, "그 언어권 사회의 사유 방식과 세계관을 체화하는 과정",
                "Câu 1 khẳng định: '그 사회가 축적해 온 사유 방식을 체화하는 과정이다.'"),
            Q(e.Id, 6, ExamSkillSection.Writing, "사자성어 (TOPIK 6): '언어 실력은 하루아침에 완성되지 않으므로 조급해하지 말고 ___의 자세로 정진해야 한다.'",
                new[]{"대기만성 (大器晩成 — tài lớn thành muộn, bền bỉ ắt thành)", "작심삼일 (作心三日 — quyết tâm 3 ngày rồi bỏ)", "유명무실 (有名無實 — hữu danh vô thực)", "설상가상 (雪上加霜 — họa vô đơn chí)"}, "대기만성 (大器晩成 — tài lớn thành muộn, bền bỉ ắt thành)",
                "'대기만성' khớp hoàn toàn với lời khuyên không nóng vội, kiên trì tu luyện lâu dài."),
            Q(e.Id, 7, ExamSkillSection.Writing, "쓰기 54번 고급 학술 표현 (TOPIK 6): '이러한 현상은 학습자 간의 실시간 상호 작용이 강화된 데 ___.'",
                new[]{"기인한다 (bắt nguồn từ...)", "구경한다", "거절한다", "간과한다"}, "기인한다 (bắt nguồn từ...)",
                "'-(으)ㄴ 데 기인하다' (bắt nguồn từ nguyên nhân...) là cấu trúc ăn điểm tối đa câu 54 TOPIK 6.")
        };
        return e;
    }
}
