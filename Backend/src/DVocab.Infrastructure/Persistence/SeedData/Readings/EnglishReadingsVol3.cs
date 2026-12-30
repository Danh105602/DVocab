using DVocab.Application.DTOs;
using DVocab.Domain.Entities;

namespace DVocab.Infrastructure.Persistence.SeedData.Readings;

public static class EnglishReadingsVol3
{
    public static List<ReadingPassage> Build() => new()
    {
        // ==================== A1 (2 new) ====================
        ReadingCatalog.Build(
            "en", "A1", "Thói quen buổi sáng & Thể dục",
            "My Healthy Morning Routine",
            "Every weekday, I wake up at 6:30 AM and open my bedroom window for fresh air. First, I drink a tall glass of warm water and stretch for ten minutes.\n\nAt 7:00 AM, I make a quick breakfast with two boiled eggs, brown toast, and sliced bananas. I rarely drink sugary soda because water keeps me active all morning.\n\nAt 7:45 AM, I ride my bicycle to the local college. Cycling takes only fifteen minutes and helps me feel energetic before my first class.",
            "",
            "Mỗi ngày trong tuần, tôi thức dậy lúc 6:30 sáng và mở cửa sổ phòng ngủ đón không khí trong lành. Trước tiên, tôi uống một cốc nước ấm lớn và giãn cơ mười phút.\n\nLúc 7:00 sáng, tôi làm bữa sáng nhanh với hai quả trứng luộc, bánh mì nướng nguyên cám và chuối cắt lát. Tôi hiếm khi uống nước ngọt có đường vì nước lọc giúp tôi năng động suốt buổi sáng.\n\nLúc 7:45 sáng, tôi đạp xe tới trường cao đẳng địa phương. Đạp xe chỉ mất mười lăm phút và giúp tôi tràn đầy năng lượng trước tiết học đầu tiên.",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "stretch", Phonetic = "/stretʃ/", MeaningVi = "Giãn cơ, vươn vai", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "boiled", Phonetic = "/bɔɪld/", MeaningVi = "Luộc chín", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "rarely", Phonetic = "/ˈreəli/", MeaningVi = "Hiếm khi", PartOfSpeech = "adv" },
                new ReadingGlossaryEntryDto { Word = "energetic", Phonetic = "/ˌen.əˈdʒet.ɪk/", MeaningVi = "Tràn đầy năng lượng", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "cycling", Phonetic = "/ˈsaɪ.klɪŋ/", MeaningVi = "Việc đạp xe", PartOfSpeech = "noun" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en3-a1-1", Question = "What does the writer do right after waking up?", Options = new() { "Drinks sugary soda", "Opens the window and drinks warm water", "Rides a bicycle immediately", "Watches television" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: mở cửa sổ đón khí trời, uống nước ấm và giãn cơ." },
                new ReadingQuestionDto { Id = "en3-a1-2", Question = "How long does cycling to college take?", Options = new() { "10 minutes", "15 minutes", "30 minutes", "45 minutes" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: 'Cycling takes only fifteen minutes'." }
            }),

        ReadingCatalog.Build(
            "en", "A1", "Thông báo Thư viện Công cộng",
            "City Library Weekend Notice",
            "Welcome to Oakwood Public Library! Starting this month, our reading rooms stay open from 8:00 AM to 8:00 PM on Saturdays and Sundays.\n\nMembers can borrow up to six books and two magazines for two weeks free of charge. Please remember to bring your library card when checking out books at the front desk.\n\nQuiet study booths on the second floor now have free power sockets and fast Wi-Fi for all visitors.",
            "",
            "Chào mừng đến với Thư viện Công cộng Oakwood! Từ tháng này, các phòng đọc mở cửa từ 8:00 sáng đến 8:00 tối vào thứ Bảy và Chủ nhật.\n\nThành viên có thể mượn tối đa sáu cuốn sách và hai tạp chí trong hai tuần hoàn toàn miễn phí. Vui lòng mang theo thẻ thư viện khi làm thủ tục mượn sách tại quầy lễ tân.\n\nCác góc tự học yên tĩnh ở tầng hai hiện có ổ cắm điện miễn phí và Wi-Fi nhanh cho mọi khách ghé thăm.",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "borrow", Phonetic = "/ˈbɒr.əʊ/", MeaningVi = "Mượn (sách, đồ)", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "magazine", Phonetic = "/ˌmæɡ.əˈziːn/", MeaningVi = "Tạp chí", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "free of charge", Phonetic = "/friː əv tʃɑːdʒ/", MeaningVi = "Hoàn toàn miễn phí", PartOfSpeech = "phrase" },
                new ReadingGlossaryEntryDto { Word = "booth", Phonetic = "/buːð/", MeaningVi = "Buồng / góc ngồi học riêng", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "socket", Phonetic = "/ˈsɒk.ɪt/", MeaningVi = "Ổ cắm điện", PartOfSpeech = "noun" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en3-a1-3", Question = "How many books can a member borrow at one time?", Options = new() { "Two books", "Four books", "Six books", "Ten books" }, CorrectIndex = 2, ExplanationVi = "Đoạn 2: 'Members can borrow up to six books and two magazines'." },
                new ReadingQuestionDto { Id = "en3-a1-4", Question = "Where are the quiet study booths located?", Options = new() { "In the basement", "On the first floor", "On the second floor", "Outside the building" }, CorrectIndex = 2, ExplanationVi = "Đoạn 3: 'Quiet study booths on the second floor'." }
            }),

        // ==================== A2 (2 new) ====================
        ReadingCatalog.Build(
            "en", "A2", "Chợ nông sản cuối tuần",
            "Sunday Farmers' Market in Brighton",
            "Every Sunday morning, dozens of local farmers set up colorful stalls in Brighton Square. Shoppers arrive early to buy organic strawberries, homemade honey, and freshly baked sourdough bread.\n\nUnlike large supermarkets, sellers here love sharing cooking tips and offering free fruit samples. Bringing your own reusable canvas bag is encouraged, and many stalls give a small discount for zero plastic waste.\n\nBy noon, street musicians play acoustic guitar near the fountain, turning a simple grocery trip into a relaxing community gathering.",
            "",
            "Mỗi sáng Chủ nhật, hàng chục nông dân địa phương dựng những gian hàng rực rỡ tại Quảng trường Brighton. Người mua đến sớm để chọn dâu tây hữu cơ, mật ong tự làm và bánh mì men tự nhiên mới ra lò.\n\nKhác với siêu thị lớn, người bán ở đây thích chia sẻ mẹo nấu ăn và mời dùng thử trái cây miễn phí. Việc mang theo túi vải tái sử dụng được khuyến khích, và nhiều quầy giảm giá nhẹ nếu không dùng túi nilon.\n\nĐến trưa, các nghệ sĩ đường phố chơi guitar acoustic gần đài phun nước, biến chuyến đi chợ đơn giản thành buổi họp mặt cộng đồng thư giãn.",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "stall", Phonetic = "/stɔːl/", MeaningVi = "Gian hàng, quầy bán chợ", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "organic", Phonetic = "/ɔːˈɡæn.ɪk/", MeaningVi = "Hữu cơ", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "reusable", Phonetic = "/ˌriːˈjuː.zə.bəl/", MeaningVi = "Có thể tái sử dụng", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "gathering", Phonetic = "/ˈɡæð.ər.ɪŋ/", MeaningVi = "Buổi tụ họp, gặp mặt", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "sample", Phonetic = "/ˈsɑːm.pəl/", MeaningVi = "Mẫu dùng thử", PartOfSpeech = "noun" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en3-a2-1", Question = "Why do many stalls offer a small discount?", Options = new() { "For paying in cash", "For bringing reusable bags with zero plastic waste", "For arriving after noon", "For playing guitar" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: nhiều gian hàng giảm giá nhẹ cho khách không dùng rác thải nhựa." },
                new ReadingQuestionDto { Id = "en3-a2-2", Question = "What happens near the fountain by noon?", Options = new() { "The market closes", "Street musicians play acoustic guitar", "Free bread is handed out", "A cooking contest starts" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: nghệ sĩ đường phố chơi guitar acoustic gần đài phun nước." }
            }),

        ReadingCatalog.Build(
            "en", "A2", "Học ngoại ngữ qua Podcast",
            "Learning Languages on Your Daily Commute",
            "Many busy workers say they have no spare time to study a new language. However, listening to short 10-minute podcasts on the bus or train can add up to over sixty hours of listening practice each year.\n\nBeginners should choose slow-paced storytelling podcasts with transcripts so they can check unfamiliar words later. Repeating key phrases out loud once you get home strengthens both pronunciation and memory.\n\nThe secret is consistency: ten focused minutes every single day beats cramming for three hours once a month.",
            "",
            "Nhiều người đi làm bận rộn nói họ không có thời gian rảnh để học ngoại ngữ mới. Tuy nhiên, nghe các tập podcast ngắn 10 phút trên xe buýt hoặc tàu điện có thể tích lũy hơn 60 giờ luyện nghe mỗi năm.\n\nNgười mới bắt đầu nên chọn podcast kể chuyện tốc độ chậm có kèm bản chép lời để tra từ lạ sau đó. Đọc nhại lại các cụm từ chính khi về đến nhà giúp củng cố cả phát âm lẫn trí nhớ.\n\nBí quyết nằm ở sự đều đặn: mười phút tập trung mỗi ngày hiệu quả hơn nhiều so với nhồi nhét ba tiếng một lần mỗi tháng.",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "commute", Phonetic = "/kəˈmjuːt/", MeaningVi = "Chặng đường đi làm hằng ngày", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "transcript", Phonetic = "/ˈtræn.skrɪpt/", MeaningVi = "Bản chép lời thoại", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "consistency", Phonetic = "/kənˈsɪs.tən.si/", MeaningVi = "Sự kiên trì đều đặn", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "cram", Phonetic = "/kræm/", MeaningVi = "Học nhồi nhét cấp tốc", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "strengthen", Phonetic = "/ˈstreŋ.θən/", MeaningVi = "Củng cố, làm mạnh thêm", PartOfSpeech = "verb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en3-a2-3", Question = "How many hours of listening can 10 minutes a day add up to per year?", Options = new() { "About 10 hours", "Over 60 hours", "Exactly 100 hours", "Less than 20 hours" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: 'can add up to over sixty hours of listening practice each year'." },
                new ReadingQuestionDto { Id = "en3-a2-4", Question = "What is described as the secret to language progress?", Options = new() { "Cramming once a month", "Studying only grammar books", "Daily consistency", "Buying expensive apps" }, CorrectIndex = 2, ExplanationVi = "Đoạn 3: 'The secret is consistency'." }
            }),

        // ==================== B1 (2 new) ====================
        ReadingCatalog.Build(
            "en", "B1", "Kinh tế chia sẻ & Xe đạp đô thị",
            "How Bike-Sharing Schemes Transform Commuting",
            "Over the past decade, dockless and docked bike-sharing networks have expanded across hundreds of major cities. Designed to solve the 'last-mile problem' between train stations and workplaces, shared bicycles make public transit far more attractive.\n\nCity planners report that adding protected bike lanes immediately doubles ridership while sharply reducing traffic accidents. Riders unlock bikes via a smartphone QR code and pay only a modest fee per trip.\n\nDespite occasional challenges with improper parking, well-managed bike-sharing programs cut urban emissions and encourage healthier daily habits among office staff.",
            "",
            "Trong thập kỷ qua, các mạng lưới chia sẻ xe đạp có trạm và không trạm đã mở rộng khắp hàng trăm thành phố lớn. Được thiết kế để giải quyết 'bài toán chặng cuối' giữa nhà ga và nơi làm việc, xe đạp công cộng khiến giao thông công cộng hấp dẫn hơn hẳn.\n\nCác nhà quy hoạch đô thị báo cáo rằng việc bổ sung làn xe đạp có rào chắn lập tức tăng gấp đôi lượng người đi đồng thời giảm mạnh tai nạn giao thông. Người đi mở khóa xe qua mã QR trên điện thoại với mức phí rất phải chăng.\n\nDù đôi khi gặp vấn đề đỗ xe bừa bãi, các chương trình chia sẻ xe đạp được quản lý tốt giúp giảm khí thải đô thị và khuyến khích thói quen sống khỏe hơn cho nhân viên văn phòng.",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "transit", Phonetic = "/ˈtræn.zɪt/", MeaningVi = "Giao thông công cộng", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "ridership", Phonetic = "/ˈraɪ.də.ʃɪp/", MeaningVi = "Lượng hành khách / người sử dụng", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "modest", Phonetic = "/ˈmɒd.ɪst/", MeaningVi = "Khiêm tốn, phải chăng", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "emission", Phonetic = "/ɪˈmɪʃ.ən/", MeaningVi = "Khí thải", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "improper", Phonetic = "/ɪmˈprɒp.ər/", MeaningVi = "Không đúng quy định", PartOfSpeech = "adj" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en3-b1-1", Question = "What is the main purpose of urban bike-sharing schemes?", Options = new() { "To replace long-distance flights", "To solve the last-mile gap between transit and workplaces", "To promote professional racing", "To collect parking fines" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: giải quyết 'last-mile problem' giữa ga tàu và nơi làm việc." },
                new ReadingQuestionDto { Id = "en3-b1-2", Question = "What effect do protected bike lanes have?", Options = new() { "They double ridership and cut traffic accidents", "They slow down trains", "They increase plastic waste", "They make fares higher" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2: 'immediately doubles ridership while sharply reducing traffic accidents'." }
            }),

        ReadingCatalog.Build(
            "en", "B1", "Du lịch bền vững & Bảo tồn",
            "The Rise of Eco-Tourism in Southeast Asia",
            "Travelers are increasingly choosing eco-tourism experiences that protect fragile ecosystems and support local villages. Instead of crowded resort chains, visitors stay in family-run homestays built with bamboo and solar panels.\n\nLocal guides lead small-group hikes through national parks, explaining native medicinal plants and wildlife conservation rules. Revenue from tour permits directly funds forest rangers and village schools.\n\nWhen practiced responsibly, eco-tourism proves that economic growth and environmental preservation can reinforce each other rather than compete.",
            "",
            "Du khách ngày càng ưa chuộng các trải nghiệm du lịch sinh thái giúp bảo vệ hệ sinh thái mong manh và hỗ trợ bản làng địa phương. Thay vì các chuỗi resort đông đúc, khách lưu trú tại homestay gia đình xây bằng tre và lắp pin mặt trời.\n\nHướng dẫn viên bản địa dẫn các nhóm nhỏ đi bộ xuyên vườn quốc gia, giới thiệu cây thuốc bản địa và quy tắc bảo tồn động vật hoang dã. Nguồn thu từ vé tham quan trực tiếp tài trợ cho kiểm lâm và trường học trong làng.\n\nKhi được thực hiện có trách nhiệm, du lịch sinh thái chứng minh tăng trưởng kinh tế và bảo tồn thiên nhiên hoàn toàn có thể tương hỗ lẫn nhau thay vì đối đầu.",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "fragile", Phonetic = "/ˈfrædʒ.aɪl/", MeaningVi = "Mong manh, dễ tổn thương", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "conservation", Phonetic = "/ˌkɒn.səˈveɪ.ʃən/", MeaningVi = "Sự bảo tồn", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "revenue", Phonetic = "/ˈrev.ən.juː/", MeaningVi = "Doanh thu, nguồn thu", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "ranger", Phonetic = "/ˈreɪn.dʒər/", MeaningVi = "Nhân viên kiểm lâm", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "reinforce", Phonetic = "/ˌriː.ɪnˈfɔːs/", MeaningVi = "Củng cố, hỗ trợ lẫn nhau", PartOfSpeech = "verb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en3-b1-3", Question = "Where does revenue from eco-tourism permits go?", Options = new() { "International resort chains", "Forest rangers and village schools", "Airline marketing", "Urban malls" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'directly funds forest rangers and village schools'." }
            }),

        // ==================== B2 (2 new) ====================
        ReadingCatalog.Build(
            "en", "B2", "Khoa học thần kinh & Trí nhớ",
            "Why Spaced Repetition Outperforms Cramming",
            "Cognitive psychologists have long known that human memory decays rapidly unless reactivated at strategic intervals—a phenomenon first plotted by Hermann Ebbinghaus in 1885 as the forgetting curve.\n\nSpaced repetition algorithms schedule each flashcard right before the learner is predicted to forget it. That slight mental effort of retrieval signals the brain to strengthen synaptic connections, transferring facts from fragile short-term recall into durable long-term storage.\n\nIn controlled classroom trials, students using spaced retrieval remembered nearly twice as much vocabulary six months later as peers who spent identical hours rereading highlighted notes.",
            "",
            "Các nhà tâm lý học nhận thức từ lâu đã biết trí nhớ con người suy giảm nhanh chóng trừ khi được kích hoạt lại theo các khoảng thời gian chiến lược—hiện tượng lần đầu được Hermann Ebbinghaus vẽ biểu đồ năm 1885 gọi là đường cong quên lãng.\n\nThuật toán lặp ngắt quãng lên lịch từng thẻ từ ngay trước thời điểm người học dự kiến sắp quên. Nỗ lực truy xuất nhẹ đó phát tín hiệu để não bộ củng cố liên kết khớp thần kinh, chuyển thông tin từ trí nhớ ngắn hạn sang kho dài hạn bền vững.\n\nTrong các thử nghiệm lớp học có đối chứng, học sinh dùng lặp ngắt quãng nhớ lượng từ vựng gần gấp đôi sau sáu tháng so với nhóm chỉ đọc lại ghi chú tô sáng trong cùng số giờ.",
            6, 55,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "decay", Phonetic = "/dɪˈkeɪ/", MeaningVi = "Suy giảm dần", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "interval", Phonetic = "/ˈɪn.tə.vəl/", MeaningVi = "Khoảng cách thời gian", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "retrieval", Phonetic = "/rɪˈtriː.vəl/", MeaningVi = "Sự truy xuất, gợi nhớ lại", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "durable", Phonetic = "/ˈdʒʊə.rə.bəl/", MeaningVi = "Bền vững, lâu dài", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "outperform", Phonetic = "/ˌaʊt.pəˈfɔːm/", MeaningVi = "Vượt trội hơn", PartOfSpeech = "verb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en3-b2-1", Question = "When do spaced repetition algorithms schedule a review?", Options = new() { "Every five minutes forever", "Right before the learner is likely to forget the item", "Only on weekends", "After six months of no study" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'right before the learner is predicted to forget it'." },
                new ReadingQuestionDto { Id = "en3-b2-2", Question = "What did controlled classroom trials show after six months?", Options = new() { "Rereading notes worked better", "Both groups scored identically", "Spaced retrieval students remembered nearly twice as much", "Flashcards lowered exam scores" }, CorrectIndex = 2, ExplanationVi = "Đoạn 3: nhớ gần gấp đôi lượng từ vựng sau 6 tháng." }
            }),

        ReadingCatalog.Build(
            "en", "B2", "Kinh tế tuần hoàn & Thời trang",
            "Can Circular Fashion Curb Textile Waste?",
            "Fast fashion brands release dozens of micro-collections annually, sending millions of tons of synthetic garments to landfills each year. In response, circular fashion initiatives aim to keep fibers in continuous use through repair, resale, and chemical recycling.\n\nLeading European regulators now require manufacturers to disclose garment durability and fund textile collection schemes. Meanwhile, second-hand digital marketplaces have surged among Gen Z shoppers who prize individuality alongside sustainability.\n\nStill, industry analysts caution that recycling alone cannot offset runaway overproduction unless consumers fundamentally buy fewer, longer-lasting garments.",
            "",
            "Các hãng thời trang nhanh tung ra hàng chục bộ sưu tập nhỏ mỗi năm, thải hàng triệu tấn quần áo sợi tổng hợp ra bãi rác. Để đối phó, sáng kiến thời trang tuần hoàn hướng tới duy trì vòng đời sợi vải thông qua sửa chữa, bán lại và tái chế hóa học.\n\nCác cơ quan quản lý hàng đầu châu Âu nay yêu cầu nhà sản xuất công khai độ bền sản phẩm và tài trợ hệ thống thu gom vải vụn. Đồng thời, các sàn đồ cũ trực tuyến tăng trưởng bùng nổ trong giới Gen Z yêu thích cá tính song hành bền vững.\n\nTuy vậy, các nhà phân tích cảnh báo tái chế đơn lẻ không thể bù đắp sản xuất dư thừa nếu người tiêu dùng không thực sự mua ít đi và chọn đồ bền hơn.",
            6, 55,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "synthetic", Phonetic = "/sɪnˈθet.ɪk/", MeaningVi = "Tổng hợp, nhân tạo", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "disclose", Phonetic = "/dɪˈskləʊz/", MeaningVi = "Công khai, tiết lộ", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "durability", Phonetic = "/ˌdʒʊə.rəˈbɪl.ə.ti/", MeaningVi = "Độ bền", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "offset", Phonetic = "/ˌɒfˈset/", MeaningVi = "Bù đắp, cân bằng lại", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "overproduction", Phonetic = "/ˌəʊ.və.prəˈdʌk.ʃən/", MeaningVi = "Sản xuất dư thừa", PartOfSpeech = "noun" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en3-b2-3", Question = "What do industry analysts warn about circular fashion?", Options = new() { "Gen Z dislikes second-hand clothes", "Recycling alone cannot offset overproduction unless people buy less", "Synthetic fibers cannot be sold", "European rules are unnecessary" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: tái chế đơn lẻ không thể bù đắp sản xuất dư thừa nếu không mua ít và bền hơn." }
            }),

        // ==================== C1 (2 new) ====================
        ReadingCatalog.Build(
            "en", "C1", "Quy hoạch đô thị & Biến đổi khí hậu",
            "Sponge Cities: Designing Urban Resilience for Extreme Rain",
            "Traditional concrete cities channel rainwater swiftly into underground drains, yet intensifying cloudbursts increasingly overwhelm legacy sewage infrastructure. Pioneered by landscape architect Kongjian Yu, the 'sponge city' paradigm replaces impermeable asphalt with permeable pavements, restored wetlands, and sunken green parks.\n\nRather than fighting floodwaters with ever-higher concrete walls, sponge infrastructure absorbs, filters, and stores rainfall on site—replenishing aquifers during dry spells while cooling summer microclimates.\n\nMunicipalities from Wuhan to Copenhagen now embed nature-based hydrology into urban zoning, proving ecological engineering can be both more cost-effective and more livable than gray concrete.",
            "",
            "Các đô thị bê tông truyền thống dẫn nước mưa thật nhanh xuống cống ngầm, nhưng những trận mưa cực đoan ngày càng làm quá tải hạ tầng thoát nước cũ. Được kiến trúc sư cảnh quan Du Khổng Kiên tiên phong, mô hình 'thành phố bọt biển' thay thế nhựa đường chống thấm bằng vỉa hè thấm nước, đất ngập nước phục hồi và công viên trũng xanh.\n\nThay vì chống lũ bằng tường bê tông ngày càng cao, hạ tầng bọt biển hấp thụ, lọc và trữ nước mưa tại chỗ—bổ sung nước ngầm mùa khô đồng thời làm mát vi khí hậu mùa hè.\n\nNhiều đô thị từ Vũ Hán đến Copenhagen nay đưa thủy văn thuận tự nhiên vào quy hoạch, chứng minh kỹ thuật sinh thái vừa tiết kiệm chi phí vừa đáng sống hơn bê tông xám.",
            7, 65,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "impermeable", Phonetic = "/ɪmˈpɜː.mi.ə.bəl/", MeaningVi = "Không thấm nước", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "aquifer", Phonetic = "/ˈæk.wɪ.fər/", MeaningVi = "Tầng chứa nước ngầm", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "resilience", Phonetic = "/rɪˈzɪl.jəns/", MeaningVi = "Khả năng chống chịu, phục hồi", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "hydrology", Phonetic = "/haɪˈdrɒl.ə.dʒi/", MeaningVi = "Thủy văn học", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "embed", Phonetic = "/ɪmˈbed/", MeaningVi = "Lồng ghép, tích hợp sâu", PartOfSpeech = "verb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en3-c1-1", Question = "How does a sponge city differ from conventional urban drainage?", Options = new() { "It builds taller concrete flood walls", "It absorbs, filters, and stores rainwater naturally on site", "It bans all parks", "It relies solely on underground pipes" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: hấp thụ, lọc và trữ nước mưa tại chỗ thay vì xây tường bê tông cao." }
            }),

        ReadingCatalog.Build(
            "en", "C1", "Đạo đức AI & Truyền thông",
            "Algorithmic Curation and the Architecture of Public Attention",
            "Recommendation engines quietly mediate what billions of citizens read, watch, and purchase each day. Optimized primarily for watch-time and click-through velocity, engagement-driven algorithms frequently amplify emotionally charged content over nuanced journalism.\n\nMedia scholars argue that transparency audits and user-controllable feed parameters are essential safeguards for democratic discourse. Encouragingly, several emerging platforms now experiment with chronological feeds and 'bridging algorithms' that reward posts earning agreement across diverse viewpoints.\n\nReclaiming deliberate attention is thus both a personal digital-literacy skill and a collective design challenge.",
            "",
            "Các công cụ đề xuất âm thầm định hình những gì hàng tỷ công dân đọc, xem và mua mỗi ngày. Được tối ưu chủ yếu cho thời lượng xem và tốc độ nhấp chuột, thuật toán chạy theo tương tác thường khuếch đại nội dung kích động cảm xúc hơn báo chí đa chiều.\n\nGiới học giả truyền thông lập luận rằng kiểm toán minh bạch và quyền tùy chỉnh bảng tin cho người dùng là lá chắn thiết yếu cho diễn ngôn dân chủ. Đáng khích lệ là nhiều nền tảng mới đang thử nghiệm bảng tin theo thời gian và 'thuật toán kết nối' ưu tiên bài viết nhận đồng thuận từ nhiều góc nhìn.\n\nGiành lại sự chú tâm chủ động vì thế vừa là kỹ năng số cá nhân vừa là thách thức thiết kế của toàn xã hội.",
            7, 65,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "mediate", Phonetic = "/ˈmiː.di.eɪt/", MeaningVi = "Đóng vai trò trung gian điều phối", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "amplify", Phonetic = "/ˈæm.plɪ.faɪ/", MeaningVi = "Khuếch đại, lan truyền mạnh", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "nuanced", Phonetic = "/ˈnjuː.ɑːnst/", MeaningVi = "Tinh tế, đa chiều", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "safeguard", Phonetic = "/ˈseɪf.ɡɑːd/", MeaningVi = "Cơ chế bảo vệ, lá chắn", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "deliberate", Phonetic = "/dɪˈlɪb.ər.ət/", MeaningVi = "Có chủ đích, thận trọng", PartOfSpeech = "adj" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en3-c1-2", Question = "What do 'bridging algorithms' aim to reward?", Options = new() { "The shortest videos only", "Posts earning agreement across diverse viewpoints", "Paid advertisements exclusively", "Anonymous rumors" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'reward posts earning agreement across diverse viewpoints'." }
            }),

        // ==================== C2 (2 new) ====================
        ReadingCatalog.Build(
            "en", "C2", "Ngôn ngữ học & Nhận thức",
            "Linguistic Relativity: Does Grammar Sculpt Perception?",
            "To what extent do the lexical categories and grammatical obligatory distinctions of our native tongue shape how we conceptualize space, time, and agency? While strong linguistic determinism—the claim that language imprisons thought—has been thoroughly discredited, contemporary psycholinguistics documents subtler, measurable cognitive nudges.\n\nSpeakers of languages with cardinal-direction coordinates (north, south, east, west) rather than egocentric terms (left, right) maintain an uncanny internal compass even inside windowless rooms. Likewise, grammatical gender and aspectual framing subtly bias eyewitness memory and metaphorical associations.\n\nFar from confining the mind, acquiring additional languages expands one's conceptual repertoire, offering fresh lenses through which reality can be parsed.",
            "",
            "Các phạm trù từ vựng và phân biệt ngữ pháp bắt buộc của tiếng mẹ đẻ định hình cách ta khái niệm hóa không gian, thời gian và tác nhân đến mức nào? Dù thuyết quyết định ngôn ngữ cực đoan—cho rằng ngôn ngữ giam cầm tư duy—đã bị bác bỏ hoàn toàn, tâm lý ngôn ngữ học đương đại vẫn ghi nhận những tác động nhận thức tinh vi đo đạc được.\n\nNgười nói các ngôn ngữ dùng tọa độ phương hướng địa lý (đông, tây, nam, bắc) thay vì vị kỷ (trái, phải) duy trì chiếc la bàn nội tâm đáng kinh ngạc ngay cả trong phòng kín không cửa sổ. Tương tự, giống ngữ pháp và thể động từ cũng tác động tinh tế tới trí nhớ nhân chứng và liên tưởng ẩn dụ.\n\nThay vì giới hạn tâm trí, việc tiếp thu thêm ngoại ngữ mở rộng kho khái niệm, trao cho ta những lăng kính mới để phân giải thực tại.",
            8, 80,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "conceptualize", Phonetic = "/kənˈsep.tʃu.ə.laɪz/", MeaningVi = "Khái niệm hóa, hình dung", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "discredit", Phonetic = "/dɪˈskred.ɪt/", MeaningVi = "Bác bỏ, làm mất uy tín", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "uncanny", Phonetic = "/ʌnˈkæn.i/", MeaningVi = "Kỳ lạ đến kinh ngạc", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "repertoire", Phonetic = "/ˈrep.ə.twɑːr/", MeaningVi = "Vốn tích lũy, kho kỹ năng", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "parse", Phonetic = "/pɑːz/", MeaningVi = "Phân tích cấu trúc, phân giải", PartOfSpeech = "verb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en3-c2-1", Question = "What is the author's overall stance on linguistic relativity?", Options = new() { "Language completely imprisons human thought", "Language has zero cognitive effect", "Extreme determinism is false, yet language subtly nudges cognition and multilingualism expands perception", "Only cardinal languages matter" }, CorrectIndex = 2, ExplanationVi = "Đoạn 1 & 3 bác bỏ quyết định luận cực đoan nhưng công nhận tác động tinh vi và lợi ích đa ngữ." }
            }),

        ReadingCatalog.Build(
            "en", "C2", "Kinh tế học hành vi & Chính sách",
            "Choice Architecture and the Ethics of Behavioral Nudges",
            "Classical economic models presupposed hyper-rational actors tirelessly weighing marginal utility. Behavioral economics overturned that abstraction, revealing predictable heuristics—such as status-quo bias and loss aversion—that steer everyday decisions from retirement savings to organ donation.\n\nBy subtly redesigning default options without restricting freedom of choice, policymakers have boosted pension enrollment and energy conservation at minimal fiscal cost. Critics nonetheless warn that paternalistic nudging risks infantilizing citizens or serving as a convenient substitute for structural reform.\n\nConsequently, democratic choice architecture demands transparent governance: nudges should remain open to public scrutiny and easily reversible.",
            "",
            "Các mô hình kinh tế cổ điển từng giả định con người siêu duy lý luôn cân đong ích lợi cận biên không mệt mỏi. Kinh tế học hành vi đã lật đổ giả định trừu tượng đó, phơi bày những lối tắt tư duy có thể dự đoán—như thiên kiến giữ nguyên hiện trạng và tâm lý sợ mất mát—chi phối quyết định hằng ngày từ tiết kiệm hưu trí đến hiến tạng.\n\nBằng cách tinh tế thiết kế lại lựa chọn mặc định mà không hạn chế tự do chọn lựa, các nhà hoạch định chính sách đã nâng tỷ lệ tham gia quỹ hưu trí và tiết kiệm năng lượng với chi phí ngân sách tối thiểu. Tuy nhiên giới phê bình cảnh báo cú hích gia trưởng có nguy cơ coi công dân như trẻ nhỏ hoặc thay thế cho cải cách cấu trúc.\n\nDo đó, kiến trúc lựa chọn dân chủ đòi hỏi quản trị minh bạch: mọi cú hích phải công khai trước giám sát xã hội và dễ dàng đảo ngược.",
            8, 80,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "presuppose", Phonetic = "/ˌpriː.səˈpəʊz/", MeaningVi = "Giả định trước", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "heuristic", Phonetic = "/hjʊəˈrɪs.tɪk/", MeaningVi = "Lối tắt tư duy kinh nghiệm", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "loss aversion", Phonetic = "/lɒs əˈvɜː.ʃən/", MeaningVi = "Tâm lý né tránh tổn thất", PartOfSpeech = "noun phrase" },
                new ReadingGlossaryEntryDto { Word = "scrutiny", Phonetic = "/ˈskruː.tɪ.ni/", MeaningVi = "Sự giám sát kỹ lưỡng", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "reversible", Phonetic = "/rɪˈvɜː.sə.bəl/", MeaningVi = "Có thể đảo ngược", PartOfSpeech = "adj" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en3-c2-2", Question = "What condition does the author propose for ethical behavioral nudges?", Options = new() { "They should be hidden from the public", "They must eliminate consumer choice", "They should be transparent, open to scrutiny, and easily reversible", "They should replace all legislation" }, CorrectIndex = 2, ExplanationVi = "Đoạn 3: 'open to public scrutiny and easily reversible'." }
            }),
    };
}
