using System.Text.Json;
using DVocab.Application.DTOs;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;

namespace DVocab.Infrastructure.Persistence.SeedData;

public static class KoreanCatalog
{
    private static readonly JsonSerializerOptions JsonOpts = new() { PropertyNamingPolicy = JsonNamingPolicy.CamelCase };
    private static string J(object o) => JsonSerializer.Serialize(o, JsonOpts);

    private record KoWord(
        string Word, string? Hanja, string? HanViet, string Rom, string Pos, string MeaningVi,
        string Example, string ExRom, string ExVi,
        string Formal, string Polite, string Casual, string? Mnemonic = null);

    public static List<VocabularyDeck> BuildDecks() => new()
    {
        BuildDeck("Tiếng Hàn TOPIK 1 — Sơ cấp Nền tảng", "Từ vựng nhập môn TOPIK I cấp 1: chào hỏi, sinh hoạt hàng ngày, ăn uống và đi lại.", "TOPIK 1", "TOPIK I", "#ec4899", new KoWord[]
        {
            new("안녕하세요", null, null, "annyeonghaseyo", "인사 (Lời chào)", "Xin chào (lịch sự)", "안녕하세요, 만나서 반갑습니다.", "Annyeonghaseyo, mannaseo bangapseumnida.", "Xin chào, rất vui được gặp bạn.", "안녕하십니까", "안녕하세요", "안녕"),
            new("감사하다", "感謝", "Cảm Tạ", "gamsahada", "동사 (Động từ)", "Cảm ơn", "도와주셔서 정말 감사합니다.", "Dowajusyeoseo jeongmal gamsahamnida.", "Cảm ơn bạn rất nhiều vì đã giúp đỡ.", "감사합니다", "감사해요", "감사해"),
            new("공부하다", "工夫", "Công Phu", "gongbuhada", "동사 (Động từ)", "Học tập", "저는 매일 한국어를 공부해요.", "Jeoneun maeil hangugeoreul gongbuhaeyo.", "Mỗi ngày tôi đều học tiếng Hàn.", "공부합니다", "공부해요", "공부해"),
            new("친구", "親舊", "Thân Cựu", "chingu", "명사 (Danh từ)", "Bạn bè", "주말에 친구와 영화를 봤어요.", "Jumare chinguwa yeonghwareul bwasseoyo.", "Cuối tuần tôi đã xem phim với bạn.", "친구입니다", "친구예요", "친구야"),
            new("가족", "家族", "Gia Tộc", "gajok", "명사 (Danh từ)", "Gia đình", "우리 가족은 네 명이에요.", "Uri gajogeun ne myeongieyo.", "Gia đình tôi có bốn người.", "가족입니다", "가족이에요", "가족이야"),
            new("지하철", "地下鐵", "Địa Hạ Thiết", "jihacheol", "명사 (Danh từ)", "Tàu điện ngầm", "서울에서는 지하철이 아주 편리해요.", "Seoureseoneun jihacheori aju pyeollihaeyo.", "Ở Seoul tàu điện ngầm rất tiện lợi.", "지하철입니다", "지하철이에요", "지하철이야"),
            new("맛집", null, null, "matjip", "명사 (Danh từ)", "Quán ăn ngon nổi tiếng", "홍대에 유명한 맛집이 많아요.", "Hongdaee yumyeonghan matjibi manayo.", "Ở Hongdae có nhiều quán ăn ngon nổi tiếng.", "맛집입니다", "맛집이에요", "맛집이야"),
            new("준비하다", "準備", "Chuẩn Bị", "junbihada", "동사 (Động từ)", "Chuẩn bị", "내일 여행을 준비하고 있어요.", "Naeil yeohaengeul junbihago isseoyo.", "Tôi đang chuẩn bị cho chuyến du lịch ngày mai.", "준비합니다", "준비해요", "준비해"),
            new("시간", "時間", "Thời Gian", "sigan", "명사 (Danh từ)", "Thời gian", "오늘 저녁에 시간 있어요?", "Oneul jeonyeoge sigan isseoyo?", "Tối nay bạn có thời gian không?", "시간입니다", "시간이에요", "시간이야"),
            new("좋아하다", null, null, "joahada", "동사 (Động từ)", "Thích, yêu thích", "저는 한국 음식을 정말 좋아해요.", "Jeoneun hanguk eumsigeul jeongmal joahaeyo.", "Tôi thực sự thích đồ ăn Hàn Quốc.", "좋아합니다", "좋아해요", "좋아해")
        }),

        BuildDeck("Tiếng Hàn TOPIK 2 — Sơ cấp Hoàn chỉnh", "Từ vựng giao tiếp thực tế TOPIK I cấp 2: hẹn gặp, đặt chỗ, trải nghiệm và cảm xúc.", "TOPIK 2", "TOPIK I", "#db2777", new KoWord[]
        {
            new("약속하다", "約束", "Ước Thúc", "yaksokhada", "동사 (Động từ)", "Hứa hẹn, hẹn gặp", "내일 오후에 친구와 카페에서 만나기로 약속했어요.", "Naeil ohue chinguwa kapeseo mannagiro yaksokhaesseoyo.", "Tôi đã hẹn gặp bạn ở quán cà phê vào chiều mai.", "약속합니다", "약속해요", "약속해", "약 (Ước) + 속 (Thúc) = giao ước."),
            new("노력하다", "努力", "Nỗ Lực", "noryeokhada", "동사 (Động từ)", "Nỗ lực, cố gắng", "한국어를 잘하기 위해 매일 노력해요.", "Hangugeoreul jalhagi wihae maeil noryeokhaeyo.", "Tôi nỗ lực mỗi ngày để giỏi tiếng Hàn.", "노력합니다", "노력해요", "노력해"),
            new("경험", "經驗", "Kinh Nghiệm", "gyeongheom", "명사 (Danh từ)", "Kinh nghiệm, trải nghiệm", "해외여행은 정말 소중한 경험이었어요.", "Haeoeyeohaengeun jeongmal sojunghan gyeongheomieosseoyo.", "Chuyến du lịch nước ngoài là trải nghiệm quý giá.", "경험입니다", "경험이에요", "경험이야"),
            new("이해하다", "理解", "Lý Giải", "ihaehada", "동사 (Động từ)", "Hiểu, thấu hiểu", "선생님의 설명을 쉽게 이해했어요.", "Seonsaengnimui seolmyeongeul swipge ihaehaesseoyo.", "Tôi đã dễ dàng hiểu lời giải thích của thầy.", "이해합니다", "이해해요", "이해해"),
            new("기억하다", "記憶", "Ký Ức", "gieokhada", "동사 (Động từ)", "Ghi nhớ, nhớ lại", "새 단어를 오래 기억하려면 복습해야 해요.", "Sae daneoreul orae gieokharyeomyeon bokseuphaeya haeyo.", "Muốn nhớ từ mới lâu phải ôn tập thường xuyên.", "기억합니다", "기억해요", "기억해"),
            new("예약하다", "豫約", "Dự Ước", "yeyakhada", "동사 (Động từ)", "Đặt trước (bàn, vé, phòng)", "저녁 7시에 두 명 예약하고 싶어요.", "Jeonyeok ilgopsie du myeong yeyakhago sipeoyo.", "Tôi muốn đặt bàn cho hai người lúc 7 giờ tối.", "예약합니다", "예약해요", "예약해"),
            new("포장하다", "包裝", "Bao Trang", "pojanghada", "동사 (Động từ)", "Gói mang về", "이 음식은 포장해 주세요.", "I eumsigeun pojanghae juseyo.", "Làm ơn gói món này mang về giúp tôi.", "포장합니다", "포장해요", "포장해"),
            new("환승하다", "換乘", "Hoán Thừa", "hwanseunghada", "동사 (Động từ)", "Chuyển tuyến (tàu/xe)", "강남역에서 2호선으로 환승하세요.", "Gangnamyeogeseo ihoseoneuro hwanseunghaseyo.", "Hãy chuyển sang tuyến số 2 tại ga Gangnam.", "환승합니다", "환승해요", "환승해"),
            new("영수증", "領收證", "Lĩnh Thu Chứng", "yeongsujeung", "명사 (Danh từ)", "Hóa đơn thanh toán", "영수증 좀 주시겠어요?", "Yeongsujeung jom jusigesseoyo?", "Cho tôi xin hóa đơn được không ạ?", "영수증입니다", "영수증이에요", "영수증이야"),
            new("편리하다", "便利", "Tiện Lợi", "pyeollihada", "형용사 (Tính từ)", "Tiện lợi, thuận tiện", "스마트폰으로 공부하면 아주 편리해요.", "Seumateuponeuro gongbuhamyeon aju pyeollihaeyo.", "Học bằng điện thoại thông minh rất tiện lợi.", "편리합니다", "편리해요", "편리해")
        }),

        BuildDeck("Tiếng Hàn TOPIK 3 — Trung cấp I", "Bước vào TOPIK II cấp 3: giao tiếp xã hội, bày tỏ cảm nhận, sở thích và thói quen học tập.", "TOPIK 3", "TOPIK II", "#be185d", new KoWord[]
        {
            new("분위기", "雰圍氣", "Phân Vi Khí", "bunwigi", "명사 (Danh từ)", "Bầu không khí, không gian", "이 카페는 조용하고 분위기가 아주 좋아요.", "I kapeneun joyonghago bunwigiga aju joayo.", "Quán cà phê này yên tĩnh và bầu không khí rất tuyệt.", "분위기가 좋습니다", "분위기가 좋아요", "분위기 좋아"),
            new("추천하다", "推薦", "Thôi Tiến", "chucheonhada", "동사 (Động từ)", "Gợi ý, tiến cử, đề xuất", "서울에서 가볼 만한 곳을 추천해 주세요.", "Seoureseo gabol manhan goseul chucheonhae juseyo.", "Hãy gợi ý những nơi đáng đi ở Seoul nhé.", "추천합니다", "추천해요", "추천해"),
            new("습관", "習慣", "Tập Quán", "seupgwan", "명사 (Danh từ)", "Thói quen", "매일 15분씩 단어 외우는 습관을 들였어요.", "Maeil sibobunssik daneo oeuneun seupgwaneul deuryeosseoyo.", "Tôi đã rèn thói quen học từ 15 phút mỗi ngày.", "습관입니다", "습관이에요", "습관이야"),
            new("결정하다", "決定", "Quyết Định", "gyeoljeonghada", "동사 (Động từ)", "Quyết định", "올해 한국으로 유학 가기로 결정했어요.", "Olhae hangugeuro yuhak gagiro gyeoljeonghaesseoyo.", "Năm nay tôi quyết định sang Hàn Quốc du học.", "결정합니다", "결정해요", "결정해"),
            new("환경", "環境", "Hoàn Cảnh", "hwangyeong", "명사 (Danh từ)", "Môi trường, hoàn cảnh", "조용한 학습 환경이 집중에 도움이 돼요.", "Joyonghan hakseup hwangyeongi jipjunge doumi dwaeyo.", "Môi trường học yên tĩnh giúp tập trung hơn.", "환경입니다", "환경이에요", "환경이야"),
            new("성격", "性格", "Tính Cách", "seonggyeok", "명사 (Danh từ)", "Tính cách", "그 친구는 성격이 밝고 친절해요.", "Geu chinguneun seonggyeogi balkgo chinjeolhaeyo.", "Người bạn đó tính cách vui vẻ và thân thiện.", "성격입니다", "성격이에요", "성격이야"),
            new("관심", "關心", "Quan Tâm", "gwansim", "명사 (Danh từ)", "Sự quan tâm, hứng thú", "저는 한국 문화와 음악에 관심이 많아요.", "Jeoneun hanguk munhwawa eumage gwansimi manayo.", "Tôi rất quan tâm đến văn hóa và âm nhạc Hàn Quốc.", "관심이 있습니다", "관심이 있어요", "관심 있어"),
            new("표현하다", "表現", "Biểu Hiện", "pyohyeonhada", "동사 (Động từ)", "Biểu đạt, thể hiện", "생각을 한국어로 자연스럽게 표현하고 싶어요.", "Saenggageul hangugeoro jayeonseureopge pyohyeonhago sipeoyo.", "Tôi muốn diễn đạt suy nghĩ tự nhiên bằng tiếng Hàn.", "표현합니다", "표현해요", "표현해"),
            new("복습하다", "復習", "Phục Tập", "bokseuphada", "동사 (Động từ)", "Ôn tập lại", "잠자기 전에 오늘 배운 단어를 복습해요.", "Jamjagi jeone oneul baeun daneoreul bokseuphaeyo.", "Trước khi ngủ tôi ôn lại từ đã học hôm nay.", "복습합니다", "복습해요", "복습해"),
            new("목표", " 목표 (目標)", "Mục Tiêu", "mokpyo", "명사 (Danh từ)", "Mục tiêu", "이번 달 목표는 30일 연속 학습이에요.", "Ibeon dal mokpyoneun samsibil yeonsok hakseubieyo.", "Mục tiêu tháng này là học liên tục 30 ngày.", "목표입니다", "목표예요", "목표야")
        }),

        BuildDeck("Tiếng Hàn TOPIK 4 — Trung cấp II & Công sở", "Từ vựng làm việc trong công ty Hàn Quốc, viết đoạn văn nghị luận và đọc báo chuẩn TOPIK 4.", "TOPIK 4", "TOPIK II", "#9d174d", new KoWord[]
        {
            new("교류하다", "交流", "Giao Lưu", "gyoryuhada", "동사 (Động từ)", "Giao lưu, trao đổi", "스터디 그룹에서 여러 나라 친구들과 교류해요.", "Seuteodi geurubeseo yeoreo nara chingudeulgwa gyoryuhaeyo.", "Tôi giao lưu cùng bạn bè nhiều nước trong nhóm học.", "교류합니다", "교류해요", "교류해"),
            new("해결하다", "解決", "Giải Quyết", "haegyeolhada", "동사 (Động từ)", "Giải quyết (vấn đề)", "팀원들과 협력해서 문제를 빠르게 해결했어요.", "Timwondeulgwa hyeomnyeokhaeseo munjereul ppareuge haegyeolhaesseoyo.", "Tôi hợp tác cùng đồng đội giải quyết nhanh vấn đề.", "해결합니다", "해결해요", "해결해"),
            new("영향", "影響", "Ảnh Hưởng", "yeonghyang", "명사 (Danh từ)", "Sự ảnh hưởng, tác động", "긍정적인 피드백은 학습 의욕에 큰 영향을 줘요.", "Geungjeongjeogin pideubaegeun hakseup uiyoge keun yeonghyangeul jwoyo.", "Phản hồi tích cực ảnh hưởng lớn tới động lực học.", "영향입니다", "영향이에요", "영향이야"),
            new("효율적", "效率的", "Hiệu Suất Đích", "hyoyuljeok", "관형사/명사", "Hiệu quả, năng suất cao", "간격 반복은 매우 효율적인 암기 방법이에요.", "Gangyeok banbogeun maeu hyoyuljeogin amgi bangbeobieyo.", "Lặp ngắt quãng là cách ghi nhớ cực kỳ hiệu quả.", "효율적입니다", "효율적이에요", "효율적이야"),
            new("책임감", "責任感", "Trách Nhiệm Cảm", "chaegimgam", "명사 (Danh từ)", "Tinh thần trách nhiệm", "그는 맡은 일에 항상 강한 책임감을 가지고 있어요.", "Geuneun mateun ire hangsang ganghan chaegimgameul gajigo isseoyo.", "Anh ấy luôn có trách nhiệm cao với công việc được giao.", "책임감입니다", "책임감이에요", "책임감이야"),
            new("적응하다", "適應", "Thích Ứng", "jeogeunghada", "동사 (Động từ)", "Thích nghi, thích ứng", "새로운 회사 생활에 금방 적응했어요.", "Saeroun hoesa saenghware geumbang jeogeunghaesseoyo.", "Tôi đã nhanh chóng thích nghi với môi trường công ty mới.", "적응합니다", "적응해요", "적응해"),
            new("향상되다", "向上", "Hướng Thượng", "hyangsangdoeda", "동사 (Động từ)", "Được nâng cao, cải thiện", "매일 말하기 연습을 하니 발음이 크게 향상됐어요.", "Maeil malhagi yeonseubeul hani bareumi keuge hyangsangdwaesseoyo.", "Luyện nói mỗi ngày nên phát âm tiến bộ rõ rệt.", "향상됩니다", "향상돼요", "향상돼"),
            new("비교하다", "比較", "Tỷ Giảo", "bigyohada", "동사 (Động từ)", "So sánh", "한국어와 중국어의 한자어를 비교하면 재미있어요.", "Hangugeowa junggugeoui hanjaeoreul bigyohamyeon jaemiisseoyo.", "So sánh từ gốc Hán của tiếng Hàn và Trung rất thú vị.", "비교합니다", "비교해요", "비교해"),
            new("발표하다", "發表", "Phát Biểu", "balpyohada", "동사 (Động từ)", "Thuyết trình, công bố", "다음 주 회의에서 프로젝트 결과를 발표합니다.", "Daeum ju hoeuieseo peurojekteu gyeolgwareul balpyohamnida.", "Tuần sau tôi sẽ thuyết trình kết quả dự án trong cuộc họp.", "발표합니다", "발표해요", "발표해"),
            new("꾸준히", null, null, "kkujunhi", "부사 (Phó từ)", "Đều đặn, bền bỉ không ngừng", "외국어는 꾸준히 연습하는 사람이 이겨요.", "Oegugeoneun kkujunhi yeonseuphaneun sarami igyeoyo.", "Trong học ngoại ngữ, người luyện đều đặn sẽ chiến thắng.", "꾸준히 합니다", "꾸준히 해요", "꾸준히 해")
        }),

        BuildDeck("Tiếng Hàn TOPIK 5 — Cao cấp I & Học thuật", "Từ vựng nghị luận xã hội, kinh tế, công nghệ và văn viết học thuật chuẩn TOPIK 5.", "TOPIK 5", "TOPIK II", "#831843", new KoWord[]
        {
            new("지속 가능하다", "持續可能", "Trì Tục Khả Năng", "jisok ganeunghada", "형용사", "Bền vững, duy trì lâu dài", "지속 가능한 학습 루틴을 만드는 것이 핵심입니다.", "Jisok ganeunghan hakseup rutineul mandeuneun geosi haeksimimnida.", "Xây dựng lịch học bền vững mới là cốt lõi.", "지속 가능합니다", "지속 가능해요", "지속 가능해"),
            new("분석하다", "分析", "Phân Tích", "bunseokhada", "동사 (Động từ)", "Phân tích chuyên sâu", "AI가 학습자의 발음 오류를 정밀하게 분석합니다.", "AIga hakseupjaui bareum oryureul jeongmilhage bunseokhamnida.", "AI phân tích chính xác lỗi phát âm của người học.", "분석합니다", "분석해요", "분석해"),
            new("관점", "觀點", "Quan Điểm", "gwanjeom", "명사 (Danh từ)", "Góc nhìn, quan điểm", "이 문제를 다양한 문화적 관점에서 바라봐야 해요.", "I munjereul dayanghan munhwajeok gwanjeomeseo barabwaya haeyo.", "Cần nhìn nhận vấn đề này từ nhiều góc độ văn hóa.", "관점입니다", "관점이에요", "관점이야"),
            new("극복하다", "克服", "Khắc Phục", "geukbokhada", "동사 (Động từ)", "Vượt qua, khắc phục", "슬럼프를 극복하고 목표 점수를 달성했습니다.", "Seulleompeureul geukbokhago mokpyo jeomsureul dalseonghaesseumnida.", "Tôi đã vượt qua giai đoạn chững lại và đạt điểm mục tiêu.", "극복합니다", "극복해요", "극복해"),
            new("혁신적", "革新的", "Cách Tân Đích", "hyeoksinjeok", "관형사/명사", "Mang tính đổi mới, đột phá", "혁신적인 교육 기술이 언어 장벽을 낮추고 있어요.", "Hyeoksinjeogin gyoyuk gisuri eoneo jangbyeogeul natchugo isseoyo.", "Công nghệ giáo dục đột phá đang hạ thấp rào cản ngôn ngữ.", "혁신적입니다", "혁신적이에요", "혁신적이야"),
            new("동기 부여", "動機賦與", "Động Cơ Phú Dữ", "donggi buyeo", "명사 (Danh từ)", "Tạo động lực, truyền cảm hứng", "연속 학습 기록은 강력한 동기 부여가 됩니다.", "Yeonsok hakseup girogeun gangnyeokhan donggi buyeoga doemnida.", "Chuỗi ngày học liên tiếp là nguồn động lực mạnh mẽ.", "동기 부여가 됩니다", "동기 부여가 돼요", "동기 부여 돼"),
            new("추세", "趨勢", "Xu Thế", "chuse", "명사 (Danh từ)", "Xu hướng, xu thế", "최근 다국어를 동시에 배우는 추세가 확산되고 있어요.", "Choegeun dagugeoreul dongsie baeuneun chusega hwaksandoego isseoyo.", "Gần đây xu hướng học nhiều ngoại ngữ cùng lúc đang lan rộng.", "추세입니다", "추세예요", "추세야"),
            new("비판적", "批判的", "Phê Phán Đích", "bipanjeok", "관형사/명사", "Có tính phản biện", "뉴스를 읽을 때는 비판적 사고가 필요해요.", "Nyuseureul ilgeul ttaeneun bipanjeok sagoga piryohaeyo.", "Khi đọc tin tức cần có tư duy phản biện.", "비판적입니다", "비판적이에요", "비판적이야"),
            new("성과", "成果", "Thành Quả", "seonggwa", "명사 (Danh từ)", "Thành quả, kết quả đạt được", "6개월간의 노력이 마침내 값진 성과로 이어졌어요.", "Yukgaewolganui noryeogi machimnae gapjin seonggwaro ieojyeosseoyo.", "Nỗ lực 6 tháng cuối cùng đã dẫn tới thành quả xứng đáng.", "성과입니다", "성과예요", "성과야"),
            new("모색하다", "摸索", "Mô Sách", "mosaekhada", "동사 (Động từ)", "Tìm kiếm giải pháp, thăm dò hướng đi", "더 효과적인 암기 전략을 함께 모색해 봅시다.", "Deo hyogwajeogin amgi jeollyageul hamkke mosaekhae bopsida.", "Hãy cùng tìm kiếm chiến lược ghi nhớ hiệu quả hơn.", "모색합니다", "모색해요", "모색해")
        }),

        BuildDeck("Tiếng Hàn TOPIK 6 — Cao cấp II & Tinh thông", "Từ vựng bậc thầy TOPIK 6: thành ngữ Hán-Hàn, diễn đạt tinh tế, luận văn và biên phiên dịch.", "TOPIK 6", "TOPIK II", "#701a75", new KoWord[]
        {
            new("통찰력", "洞察力", "Thông Sát Lực", "tongchallyeok", "명사 (Danh từ)", "Khả năng nhìn thấu, sự sâu sắc", "그 강연은 언어 습득에 대한 깊은 통찰력을 주었어요.", "Geu gangyeoneun eoneo seupdeuge daehan gipeun tongchallyeogeul jueosseoyo.", "Bài diễn thuyết mang lại cái nhìn thấu đáo về tiếp thu ngôn ngữ.", "통찰력입니다", "통찰력이에요", "통찰력이야"),
            new("함축하다", "含蓄", "Hàm Súc", "hamchukhada", "동사 (Động từ)", "Hàm chứa, ẩn chứa ý nghĩa sâu xa", "이 짧은 시에는 깊은 철학적 의미가 함축되어 있어요.", "I jjalbeun sieneun gipeun cheolhakjeok uimiga hamchukdoeeo isseoyo.", "Bài thơ ngắn này hàm chứa ý nghĩa triết học sâu sắc.", "함축합니다", "함축해요", "함축해"),
            new("회복탄력성", "回復彈力性", "Hồi Phục Đàn Lực Tính", "hoeboktallyeokseong", "명사 (Danh từ)", "Khả năng phục hồi, sự kiên cường (Resilience)", "실패를 두려워하지 않는 회복탄력성이 중요합니다.", "Silpaereul duryeowohaji anneun hoeboktallyeokseongi jungyohamnida.", "Sự kiên cường không sợ thất bại vô cùng quan trọng.", "회복탄력성입니다", "회복탄력성이에요", "회복탄력성이야"),
            new("상호 작용", "相互作用", "Tương Hỗ Tác Dụng", "sangho jagyong", "명사 (Danh từ)", "Sự tương tác qua lại", "실시간 채팅은 학습자 간의 상호 작용을 촉진해요.", "Silsigan chaetingeun hakseupja ganui sangho jagyongeul chokjinhaeyo.", "Chat thời gian thực thúc đẩy tương tác giữa người học.", "상호 작용입니다", "상호 작용이에요", "상호 작용이야"),
            new("일관되다", "一貫", "Nhất Quán", "ilgwandoeda", "형용사", "Nhất quán, xuyên suốt", "일관된 태도로 매일 학습하는 것이 가장 어렵고도 중요해요.", "Ilgwandoen taedoro maeil hakseuphaneun geosi gajang eoryeopgodo jungyohaeyo.", "Học mỗi ngày với thái độ nhất quán là điều khó và quan trọng nhất.", "일관됩니다", "일관돼요", "일관돼"),
            new("심층적", "深層的", "Thâm Tầng Đích", "simcheungjeok", "관형사/명사", "Chuyên sâu, sâu tầng", "문법 구조에 대한 심층적인 이해가 필요해요.", "Munbeop gujoe daehan simcheungjeogin ihaega piryohaeyo.", "Cần sự hiểu biết chuyên sâu về cấu trúc ngữ pháp.", "심층적입니다", "심층적이에요", "심층적이야"),
            new("간과하다", "看過", "Khán Quá", "gangwahada", "동사 (Động từ)", "Bỏ sót, xem nhẹ", "초보자들은 종종 발음의 억양을 간과하곤 해요.", "Chobojadeureun jongjong bareumui eogyangeul gangwahagon haeyo.", "Người mới học thường hay xem nhẹ ngữ điệu phát âm.", "간과합니다", "간과해요", "간과해"),
            new("촉매제", "觸媒劑", "Xúc Môi Tễ", "chongmaeje", "명사 (Danh từ)", "Chất xúc tác", "선의의 경쟁은 실력 향상의 훌륭한 촉매제가 돼요.", "Seonuiui gyeongjaengeun sillyeok hyangsangui hullyunghan chongmaejega dwaeyo.", "Cạnh tranh lành mạnh là chất xúc tác tuyệt vời cho trình độ.", "촉매제입니다", "촉매제예요", "촉매제야"),
            new("면밀히", "綿密", "Miên Mật", "myeonmilhi", "부사 (Phó từ)", "Kỹ lưỡng, tỉ mỉ từng chi tiết", "시험 전 오답 노트를 면밀히 검토했습니다.", "Siheom jeon odap noteureul myeonmilhi geomtohaesseumnida.", "Trước kỳ thi tôi đã rà soát sổ lỗi sai một cách tỉ mỉ.", "면밀히 검토합니다", "면밀히 검토해요", "면밀히 봐"),
            new("대기만성", "大器晩成", "Đại Khí Vãn Thành", "daegimanseong", "사자성어 (Thành ngữ)", "Tài lớn thành muộn (kiên trì ắt thành công lớn)", "언어 실력은 하루아침에 늘지 않으니 대기만성을 믿으세요.", "Eoneo sillyeogeun haruachime neulji aneuni daegimanseongeul mideuseyo.", "Trình độ ngoại ngữ không tăng sau một đêm, hãy tin vào sự bền bỉ.", "대기만성입니다", "대기만성이에요", "대기만성이야")
        })
    };

    private static VocabularyDeck BuildDeck(string title, string desc, string level, string category, string color, KoWord[] words)
    {
        var deck = new VocabularyDeck
        {
            Title = title,
            Description = desc,
            LanguageCode = "ko",
            Category = category,
            LevelTag = level,
            Visibility = DeckVisibility.Official,
            TagsCsv = $"Korean,{level},Hanja,Kính ngữ,Examples",
            AuthorName = "DVocab Official",
            CoverColor = color,
            CloneCount = 65 + level.Length * 9
        };

        for (int i = 0; i < words.Length; i++)
        {
            var w = words[i];
            deck.Items.Add(new VocabularyItem
            {
                DeckId = deck.Id,
                OrderIndex = i,
                Word = w.Word,
                SecondaryScript = w.Hanja,
                Phonetic = w.Rom,
                PartOfSpeech = w.Pos,
                LevelTag = level,
                MeaningVi = w.MeaningVi,
                HanVietOrRoot = w.HanViet != null ? $"{w.HanViet} ({w.Hanja})" : null,
                Mnemonic = w.Mnemonic,
                ExamplesJson = J(new[] { new VocabExampleDto { Sentence = w.Example, Reading = w.ExRom, TranslationVi = w.ExVi } }),
                LanguageMetaJson = J(new LanguageMetaDto
                {
                    Hanja = w.Hanja,
                    PolitenessFormal = w.Formal,
                    PolitenessPolite = w.Polite,
                    PolitenessCasual = w.Casual
                })
            });
        }
        return deck;
    }
}
