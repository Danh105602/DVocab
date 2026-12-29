using DVocab.Application.DTOs;
using DVocab.Domain.Entities;

namespace DVocab.Infrastructure.Persistence.SeedData.Readings;

public static class EnglishReadingsExtra
{
    public static List<ReadingPassage> Build() => new()
    {
        // ==================== ENGLISH A1 (#2 & #3) ====================
        ReadingCatalog.Build(
            "en", "A1", "Thời khóa biểu & Câu lạc bộ sinh viên",
            "My First Week at Language Club",
            "Welcome to the Student Language Club! Every Monday and Wednesday afternoon, we meet in Room 204 from 4:00 PM to 5:30 PM. Beginners and advanced students are all welcome.\n\nOn Mondays, we practice basic conversation and play simple word games. On Wednesdays, we watch short travel videos with English subtitles and talk about our favorite cities. Tea and biscuits are free for every member.\n\nYou do not need to bring a textbook—just bring a pen, a notebook, and a friendly smile!",
            "",
            "Chào mừng đến với Câu lạc bộ Ngoại ngữ Sinh viên! Mỗi chiều thứ Hai và thứ Tư, chúng ta gặp nhau tại phòng 204 từ 16:00 đến 17:30. Cả người mới bắt đầu lẫn học viên nâng cao đều được chào đón.\n\nThứ Hai chúng ta luyện hội thoại cơ bản và chơi trò chơi từ vựng đơn giản. Thứ Tư chúng ta xem các video du lịch ngắn có phụ đề tiếng Anh và trò chuyện về thành phố yêu thích. Trà và bánh quy hoàn toàn miễn phí cho mọi thành viên.\n\nBạn không cần mang sách giáo khoa — chỉ cần mang bút, vở và một nụ cười thân thiện!",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Beginners", Phonetic = "/bɪˈɡɪn.əz/", MeaningVi = "Người mới bắt đầu", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "conversation", Phonetic = "/ˌkɒn.vəˈseɪ.ʃən/", MeaningVi = "Cuộc hội thoại", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "subtitles", Phonetic = "/ˈsʌbˌtaɪ.təlz/", MeaningVi = "Phụ đề (video/phim)", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "favorite", Phonetic = "/ˈfeɪ.vər.ɪt/", MeaningVi = "Yêu thích nhất", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "biscuits", Phonetic = "/ˈbɪs.kɪts/", MeaningVi = "Bánh quy", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "textbook", Phonetic = "/ˈtekst.bʊk/", MeaningVi = "Sách giáo khoa", PartOfSpeech = "noun" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-a1b-1", Question = "When does the Student Language Club meet?", Options = new() { "Every Tuesday and Thursday", "Every Monday and Wednesday afternoon", "Only on Sunday mornings", "Every Friday night" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: 'Every Monday and Wednesday afternoon, we meet in Room 204'." },
                new ReadingQuestionDto { Id = "en-a1b-2", Question = "What do members do on Wednesdays?", Options = new() { "Take a grammar exam", "Watch short travel videos and discuss cities", "Cook dinner together", "Visit the airport" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'On Wednesdays, we watch short travel videos with English subtitles and talk about our favorite cities'." },
                new ReadingQuestionDto { Id = "en-a1b-3", Question = "What do students NOT need to bring?", Options = new() { "A pen", "A notebook", "A textbook", "A friendly smile" }, CorrectIndex = 2, ExplanationVi = "Câu cuối: 'You do not need to bring a textbook'." }
            }),

        ReadingCatalog.Build(
            "en", "A1", "Danh sách đi chợ & Công thức nấu ăn nhanh",
            "Quick Sunday Breakfast Recipe",
            "Today I want to cook an easy breakfast for my family. First, I check the kitchen and write a short shopping list: four fresh eggs, one loaf of brown bread, two ripe tomatoes, and a bottle of orange juice.\n\nAt the local market, everything costs only six dollars. Back home, I toast the bread for two minutes, fry the eggs with a little butter, and slice the tomatoes on top.\n\nIn less than ten minutes, our healthy breakfast is ready on the table. Everyone loves the warm toast and sweet juice!",
            "",
            "Hôm nay tôi muốn nấu một bữa sáng đơn giản cho gia đình. Trước tiên, tôi kiểm tra bếp và viết danh sách mua sắm ngắn: 4 quả trứng tươi, 1 ổ bánh mì nâu, 2 quả cà chua chín và 1 chai nước cam.\n\nỞ chợ địa phương, tất cả chỉ tốn 6 đô la. Về nhà, tôi nướng bánh mì 2 phút, chiên trứng với một chút bơ rồi thái lát cà chua đặt lên trên.\n\nChưa đầy 10 phút, bữa sáng lành mạnh đã sẵn sàng trên bàn. Ai cũng thích bánh mì nướng ấm nóng và nước cam ngọt!",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "shopping list", Phonetic = "/ˈʃɒp.ɪŋ lɪst/", MeaningVi = "Danh sách mua sắm", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "loaf", Phonetic = "/ləʊf/", MeaningVi = "Ổ (bánh mì)", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "ripe", Phonetic = "/raɪp/", MeaningVi = "Chín (trái cây/rau củ)", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "local market", Phonetic = "/ˈləʊ.kəl ˈmɑː.kɪt/", MeaningVi = "Chợ địa phương", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "slice", Phonetic = "/slaɪs/", MeaningVi = "Thái lát mỏng", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "healthy", Phonetic = "/ˈhel.θi/", MeaningVi = "Lành mạnh, tốt cho sức khỏe", PartOfSpeech = "adj" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-a1c-1", Question = "How much did all the ingredients cost at the local market?", Options = new() { "Four dollars", "Six dollars", "Ten dollars", "Twelve dollars" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'At the local market, everything costs only six dollars'." },
                new ReadingQuestionDto { Id = "en-a1c-2", Question = "How long does the writer toast the bread?", Options = new() { "Two minutes", "Five minutes", "Ten minutes", "Fifteen minutes" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2: 'I toast the bread for two minutes'." },
                new ReadingQuestionDto { Id = "en-a1c-3", Question = "Which item was NOT on the shopping list?", Options = new() { "Fresh eggs", "Ripe tomatoes", "Orange juice", "Green apples" }, CorrectIndex = 3, ExplanationVi = "Danh sách chỉ gồm trứng, bánh mì nâu, cà chua chín và nước cam — không có táo xanh." }
            }),

        // ==================== ENGLISH A2 (#2 & #3) ====================
        ReadingCatalog.Build(
            "en", "A2", "Thông báo chung cư & Lịch bảo trì",
            "Building Notice: Elevator Maintenance This Thursday",
            "Attention All Residents,\n\nPlease be informed that Elevator B will be closed for routine safety maintenance this Thursday, June 18, from 9:00 AM to 2:00 PM. During these five hours, Elevator A and the emergency staircases will remain open for normal use.\n\nIf you plan to move heavy furniture or receive large deliveries, we kindly ask you to reschedule them for Friday morning. Our technicians will test the cables and install a brighter LED lighting panel inside the cabin.\n\nThank you for your patience and cooperation! — Building Management Office",
            "",
            "Thông báo gửi toàn thể cư dân,\n\nXin thông báo Thang máy B sẽ tạm ngừng hoạt động để bảo trì an toàn định kỳ vào thứ Năm ngày 18/6 từ 9:00 sáng đến 14:00 chiều. Trong 5 giờ này, Thang máy A và cầu thang bộ thoát hiểm vẫn mở sử dụng bình thường.\n\nNếu quý cư dân dự định vận chuyển đồ nội thất nặng hoặc nhận kiện hàng lớn, vui lòng dời sang sáng thứ Sáu. Kỹ thuật viên sẽ kiểm tra dây cáp và lắp bảng đèn LED sáng hơn bên trong cabin.\n\nCảm ơn sự kiên nhẫn và hợp tác của quý vị! — Ban Quản lý Tòa nhà",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Residents", Phonetic = "/ˈrez.ɪ.dənts/", MeaningVi = "Cư dân sinh sống", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "routine", Phonetic = "/ruːˈtiːn/", MeaningVi = "Định kỳ, thường lệ", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "maintenance", Phonetic = "/ˈmeɪn.tən.əns/", MeaningVi = "Bảo trì, bảo dưỡng", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "deliveries", Phonetic = "/dɪˈlɪv.ər.iz/", MeaningVi = "Đơn giao hàng", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "reschedule", Phonetic = "/ˌriːˈʃed.juːl/", MeaningVi = "Dời lịch sang lúc khác", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "cooperation", Phonetic = "/kəʊˌɒp.əˈreɪ.ʃən/", MeaningVi = "Sự hợp tác", PartOfSpeech = "noun" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-a2b-1", Question = "How long will Elevator B be out of service?", Options = new() { "Two hours", "Five hours", "All week", "Nine hours" }, CorrectIndex = 1, ExplanationVi = "Thông báo ghi: 'from 9:00 AM to 2:00 PM. During these five hours'." },
                new ReadingQuestionDto { Id = "en-a2b-2", Question = "What should residents do if they have a large delivery on Thursday?", Options = new() { "Use Elevator B anyway", "Reschedule it for Friday morning", "Leave it on the street", "Cancel the order permanently" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'we kindly ask you to reschedule them for Friday morning'." },
                new ReadingQuestionDto { Id = "en-a2b-3", Question = "What upgrade will technicians install inside Elevator B?", Options = new() { "A music speaker", "A brighter LED lighting panel", "A new mirror", "Air conditioning" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'install a brighter LED lighting panel inside the cabin'." }
            }),

        ReadingCatalog.Build(
            "en", "A2", "Đánh giá khách hàng & Trải nghiệm dịch vụ",
            "Customer Reviews: FreshBox Meal Delivery App",
            "★★★★★ — Linh T. (Verified Buyer):\nI started using FreshBox last month because I rarely have time to visit the supermarket after work. The vegetables always arrive crisp and neatly packed in paper bags instead of plastic. My favorite feature is the step-by-step recipe card included in every box.\n\n★★★★☆ — Mark H. (Verified Buyer):\nOverall, the food tastes great and delivery is usually right on schedule. However, last Tuesday my box arrived forty minutes late because of heavy rain. Customer support apologized quickly and gave me a five-dollar voucher for my next order, which I really appreciated.",
            "",
            "★★★★★ — Linh T. (Người mua đã xác thực):\nMình bắt đầu dùng FreshBox tháng trước vì hiếm khi có thời gian đi siêu thị sau giờ làm. Rau củ luôn giao tới tươi giòn và đóng gói gọn gàng bằng túi giấy thay vì túi ni-lông. Tính năng mình thích nhất là thẻ công thức từng bước đi kèm trong mỗi hộp.\n\n★★★★☆ — Mark H. (Người mua đã xác thực):\nNhìn chung đồ ăn rất ngon và giao hàng thường đúng hẹn. Tuy nhiên thứ Ba tuần trước hộp của mình tới trễ 40 phút do mưa lớn. Bộ phận hỗ trợ khách hàng xin lỗi nhanh chóng và tặng phiếu giảm giá 5 đô cho đơn sau nên mình rất hài lòng.",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "rarely", Phonetic = "/ˈreə.li/", MeaningVi = "Hiếm khi", PartOfSpeech = "adv" },
                new ReadingGlossaryEntryDto { Word = "crisp", Phonetic = "/krɪsp/", MeaningVi = "Tươi giòn", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "feature", Phonetic = "/ˈfiː.tʃər/", MeaningVi = "Tính năng nổi bật", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "on schedule", Phonetic = "/ɒn ˈʃed.juːl/", MeaningVi = "Đúng lịch trình, đúng giờ", PartOfSpeech = "phrase" },
                new ReadingGlossaryEntryDto { Word = "voucher", Phonetic = "/ˈvaʊ.tʃər/", MeaningVi = "Phiếu giảm giá", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "appreciated", Phonetic = "/əˈpriː.ʃi.eɪ.tɪd/", MeaningVi = "Đánh giá cao, trân trọng", PartOfSpeech = "verb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-a2c-1", Question = "What does Linh like most about FreshBox?", Options = new() { "Free plastic bags", "The step-by-step recipe card in every box", "Late-night delivery", "The five-dollar voucher" }, CorrectIndex = 1, ExplanationVi = "Đánh giá của Linh: 'My favorite feature is the step-by-step recipe card included in every box'." },
                new ReadingQuestionDto { Id = "en-a2c-2", Question = "Why was Mark's delivery delayed last Tuesday?", Options = new() { "The driver got lost", "Heavy rain", "The supermarket was closed", "Wrong address" }, CorrectIndex = 1, ExplanationVi = "Đánh giá của Mark: 'arrived forty minutes late because of heavy rain'." },
                new ReadingQuestionDto { Id = "en-a2c-3", Question = "How did Customer Support resolve Mark's issue?", Options = new() { "They ignored his message", "They apologized and offered a five-dollar voucher", "They refunded his whole year", "They sent a free microwave" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: 'apologized quickly and gave me a five-dollar voucher for my next order'." }
            }),

        // ==================== ENGLISH B1 (#2 & #3) ====================
        ReadingCatalog.Build(
            "en", "B1", "Email ứng tuyển thực tập sinh công ty công nghệ",
            "Application for Junior UX Design Intern",
            "Dear Hiring Team at BrightWave Studio,\n\nI am writing to apply for the Junior UX Design Intern position advertised on your careers page. As a third-year Multimedia Design student, I have spent the past eighteen months building user-friendly mobile interfaces and conducting usability interviews for student projects.\n\nLast semester, my team redesigned our university library portal, which reduced the average book-search time by nearly forty percent. I am particularly drawn to BrightWave Studio because of your commitment to accessible design for visually impaired users.\n\nI have attached my portfolio and résumé for your review. I would welcome the opportunity to discuss how my creative problem-solving skills can support your upcoming product launch.\n\nBest regards, Nguyen Gia Huy",
            "",
            "Kính gửi Bộ phận Tuyển dụng BrightWave Studio,\n\nTôi viết thư này để ứng tuyển vị trí Thực tập sinh Thiết kế UX được đăng trên trang tuyển dụng của quý công ty. Là sinh viên năm 3 ngành Thiết kế Đa phương tiện, tôi đã dành 18 tháng qua để xây dựng giao diện di động thân thiện và thực hiện phỏng vấn kiểm thử khả năng sử dụng cho các dự án sinh viên.\n\nHọc kỳ trước, nhóm tôi đã thiết kế lại cổng thư viện đại học, giúp giảm gần 40% thời gian tìm sách trung bình. Tôi đặc biệt bị thu hút bởi BrightWave Studio vì cam kết thiết kế dễ tiếp cận cho người khiếm thị.\n\nTôi đã đính kèm hồ sơ năng lực (portfolio) và CV để quý công ty xem xét. Tôi rất mong có cơ hội trao đổi về cách kỹ năng giải quyết vấn đề sáng tạo của mình có thể hỗ trợ đợt ra mắt sản phẩm sắp tới.\n\nTrân trọng, Nguyễn Gia Huy",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "advertised", Phonetic = "/ˈæd.və.taɪzd/", MeaningVi = "Được đăng tuyển / quảng bá", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "usability", Phonetic = "/ˌjuː.zəˈbɪl.ə.ti/", MeaningVi = "Tính dễ sử dụng (UX)", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "redesigned", Phonetic = "/ˌriː.dɪˈzaɪnd/", MeaningVi = "Thiết kế lại", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "commitment", Phonetic = "/kəˈmɪt.mənt/", MeaningVi = "Sự cam kết", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "accessible", Phonetic = "/əkˈses.ə.bəl/", MeaningVi = "Dễ tiếp cận cho mọi đối tượng", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "portfolio", Phonetic = "/ˌpɔːtˈfəʊ.li.əʊ/", MeaningVi = "Hồ sơ dự án đã thực hiện", PartOfSpeech = "noun" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-b1b-1", Question = "What measurable result did Gia Huy achieve on the university library project?", Options = new() { "Doubled the number of books", "Cut average book-search time by nearly 40%", "Launched a paid subscription", "Built a new physical library" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'reduced the average book-search time by nearly forty percent'." },
                new ReadingQuestionDto { Id = "en-b1b-2", Question = "Why is Gia Huy especially interested in BrightWave Studio?", Options = new() { "Because of its high salary", "Because of its focus on accessible design for visually impaired users", "Because it is close to his house", "Because it offers remote flights" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'because of your commitment to accessible design for visually impaired users'." },
                new ReadingQuestionDto { Id = "en-b1b-3", Question = "Which documents are attached to the email?", Options = new() { "A passport and diploma", "A portfolio and résumé", "Two recommendation letters", "A design contract" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: 'I have attached my portfolio and résumé for your review'." }
            }),

        ReadingCatalog.Build(
            "en", "B1", "Cẩm nang du lịch tự túc Kyoto 3 ngày",
            "Smart Travel Tips for Visiting Kyoto in Autumn",
            "Autumn is arguably the most magical season to visit Kyoto, when maple trees around historic temples turn brilliant shades of red and gold. Because thousands of travelers arrive in November, planning your daily route wisely makes a huge difference.\n\nFirst, try visiting famous spots like Fushimi Inari Shrine or the Arashiyama bamboo grove before 7:30 AM. Not only will you avoid crowded pathways, but the soft morning sunlight is also ideal for photography. Second, purchase a reloadable IC transit card at the station so you can hop on buses and trains smoothly without searching for coins.\n\nFinally, save one evening to wander through quieter local neighborhoods rather than staying solely in tourist streets—that is where you will discover authentic family-run ramen shops.",
            "",
            "Mùa thu có lẽ là mùa kỳ diệu nhất để ghé thăm Kyoto, khi những rặng phong quanh các ngôi chùa cổ chuyển sang sắc đỏ và vàng rực rỡ. Vì hàng nghìn du khách đổ về vào tháng 11, việc lên lịch trình hợp lý tạo nên sự khác biệt rất lớn.\n\nĐầu tiên, hãy ghé những địa điểm nổi tiếng như đền Fushimi Inari hay rừng trúc Arashiyama trước 7:30 sáng. Bạn không chỉ tránh được lối đi đông đúc mà ánh nắng sớm dịu nhẹ còn lý tưởng để chụp ảnh. Thứ hai, hãy mua thẻ đi lại IC nạp tiền tại ga để lên xuống xe buýt và tàu trơn tru mà không cần tìm tiền xu.\n\nCuối cùng, hãy dành một buổi tối dạo bước qua các khu dân cư địa phương yên tĩnh thay vì chỉ ở phố du lịch — đó là nơi bạn sẽ khám phá ra những tiệm mì ramen gia truyền đích thực.",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "arguably", Phonetic = "/ˈɑːɡ.ju.ə.bli/", MeaningVi = "Có thể nói là", PartOfSpeech = "adv" },
                new ReadingGlossaryEntryDto { Word = "historic", Phonetic = "/hɪˈstɒr.ɪk/", MeaningVi = "Mang tính lịch sử, cổ kính", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "reloadable", Phonetic = "/ˌriːˈləʊ.də.bəl/", MeaningVi = "Có thể nạp thêm tiền", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "wander", Phonetic = "/ˈwɒn.dər/", MeaningVi = "Dạo bước thảnh thơi", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "solely", Phonetic = "/ˈsəʊl.li/", MeaningVi = "Chỉ duy nhất", PartOfSpeech = "adv" },
                new ReadingGlossaryEntryDto { Word = "authentic", Phonetic = "/ɔːˈθen.tɪk/", MeaningVi = "Đích thực, chuẩn bản địa", PartOfSpeech = "adj" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-b1c-1", Question = "Why does the guide recommend visiting major shrines before 7:30 AM?", Options = new() { "Tickets are half price", "To avoid crowds and enjoy ideal morning light for photos", "Buses stop running at noon", "Ramen shops close at 8:00 AM" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'Not only will you avoid crowded pathways, but the soft morning sunlight is also ideal for photography'." },
                new ReadingQuestionDto { Id = "en-b1c-2", Question = "What is the main advantage of buying a reloadable IC card?", Options = new() { "It includes free hotel stays", "You can board buses and trains easily without looking for coins", "It gives museum discounts", "It works as a passport" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'hop on buses and trains smoothly without searching for coins'." },
                new ReadingQuestionDto { Id = "en-b1c-3", Question = "Where can travelers find genuine family-run ramen shops?", Options = new() { "Inside the airport", "In quieter local neighborhoods away from main tourist streets", "Only inside temples", "At bus stations" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: 'wander through quieter local neighborhoods... discover authentic family-run ramen shops'." }
            }),

        // ==================== ENGLISH B2 (#2 & #3) ====================
        ReadingCatalog.Build(
            "en", "B2", "Khoa học Sức khỏe & Trí nhớ dài hạn",
            "Why Deep Sleep Is Your Brain's Secret Vocabulary Tutor",
            "Many ambitious students sacrifice sleep to review flashcards late into the night before an important exam. Yet neuroscience reveals that cutting sleep short actually undermines the very memory consolidation learners are trying to accelerate.\n\nDuring slow-wave deep sleep, the hippocampus—the brain's temporary storage hub—replays newly learned words and transfers them to the neocortex for permanent archiving. Studies show that participants who study new foreign vocabulary and then sleep for eight hours recall up to thirty percent more terms than peers who stay awake for the same interval.\n\nEven a brief twenty-minute power nap after an intense afternoon study session can measurably boost recall, provided it does not interfere with nighttime rest. Simply put, studying encodes the data, but sleep locks it in.",
            "",
            "Nhiều học viên tham vọng hy sinh giấc ngủ để ôn flashcard tới tận khuya trước kỳ thi quan trọng. Thế nhưng khoa học thần kinh chỉ ra rằng cắt ngắn giấc ngủ thực chất lại phá hoại chính quá trình củng cố trí nhớ mà người học đang cố đẩy nhanh.\n\nTrong giai đoạn ngủ sâu sóng chậm, hồi hải mã — trung tâm lưu trữ tạm thời của não — phát lại các từ vừa học và chuyển chúng sang vỏ não mới để lưu trữ vĩnh viễn. Các nghiên cứu cho thấy người học từ vựng mới rồi ngủ đủ 8 tiếng nhớ nhiều hơn tới 30% so với nhóm thức trong cùng khoảng thời gian.\n\nNgay cả một giấc ngủ ngắn 20 phút sau buổi học chiều căng thẳng cũng giúp cải thiện khả năng nhớ lại rõ rệt, miễn là không ảnh hưởng giấc ngủ ban đêm. Nói đơn giản, việc học giúp mã hóa dữ liệu, còn giấc ngủ mới là thứ khóa chặt nó vào trí nhớ.",
            5, 50,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "sacrifice", Phonetic = "/ˈsæk.rɪ.faɪs/", MeaningVi = "Hy sinh, đánh đổi", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "undermines", Phonetic = "/ˌʌn.dəˈmaɪnz/", MeaningVi = "Làm suy yếu, phá hoại", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "consolidation", Phonetic = "/kənˌsɒl.ɪˈdeɪ.ʃən/", MeaningVi = "Sự củng cố (trí nhớ)", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "archiving", Phonetic = "/ˈɑː.kaɪ.vɪŋ/", MeaningVi = "Lưu trữ lâu dài", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "recall", Phonetic = "/rɪˈkɔːl/", MeaningVi = "Ghi nhớ lại, truy xuất ký ức", PartOfSpeech = "verb/noun" },
                new ReadingGlossaryEntryDto { Word = "encodes", Phonetic = "/ɪnˈkəʊdz/", MeaningVi = "Mã hóa thông tin", PartOfSpeech = "verb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-b2b-1", Question = "What happens in the brain during slow-wave deep sleep?", Options = new() { "The brain erases all foreign words", "Newly learned words are replayed and transferred to long-term storage", "Only visual memories are saved", "The hippocampus shuts down completely" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'the hippocampus... replays newly learned words and transfers them to the neocortex for permanent archiving'." },
                new ReadingQuestionDto { Id = "en-b2b-2", Question = "How much better did well-rested learners perform compared to awake peers?", Options = new() { "Up to 10% better", "Up to 30% better", "50% worse", "No noticeable difference" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'recall up to thirty percent more terms than peers who stay awake'." },
                new ReadingQuestionDto { Id = "en-b2b-3", Question = "What condition applies to taking an afternoon power nap?", Options = new() { "It should last at least two hours", "It should not disrupt nighttime sleep", "It only works before breakfast", "It replaces evening review" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: 'provided it does not interfere with nighttime rest'." }
            }),

        ReadingCatalog.Build(
            "en", "B2", "Kinh doanh & Thời trang Bền vững",
            "Beyond Fast Fashion: The Rise of Circular Clothing Brands",
            "For decades, the global apparel industry thrived on a linear model: manufacture cheaply, sell rapidly, and discard after a single season. Today, mounting evidence of textile waste and river pollution has pushed both consumers and regulators to demand a radical shift toward circular fashion.\n\nForward-thinking brands are no longer merely stitching 'eco-friendly' tags onto polyester shirts. Instead, they design garments for longevity, offer free lifetime repair services, and run official resale platforms where customers trade in worn jackets for store credit. Some innovative startups even spin discarded cotton scraps into fresh yarn without consuming new farmland.\n\nWhile circular garments often carry a higher upfront price, younger shoppers increasingly calculate 'cost per wear', realizing that one durable coat worn for five winters outperforms three disposable ones.",
            "",
            "Trong nhiều thập kỷ, ngành may mặc toàn cầu phát triển dựa trên mô hình tuyến tính: sản xuất giá rẻ, bán nhanh và vứt bỏ sau một mùa. Ngày nay, bằng chứng ngày càng rõ về rác thải dệt may và ô nhiễm sông ngòi đã thúc đẩy cả người tiêu dùng lẫn cơ quan quản lý đòi hỏi bước chuyển mạnh mẽ sang thời trang tuần hoàn.\n\nCác thương hiệu tiến bộ không còn chỉ gắn mác 'thân thiện môi trường' lên áo polyester. Thay vào đó, họ thiết kế trang phục bền lâu, cung cấp dịch vụ sửa chữa miễn phí trọn đời và vận hành nền tảng bán lại chính hãng nơi khách đổi áo cũ lấy điểm mua hàng. Một số startup sáng tạo thậm chí kéo sợi mới từ vải bông vụn bỏ đi mà không cần thêm đất nông nghiệp.\n\nDù trang phục tuần hoàn thường có giá mua ban đầu cao hơn, người mua trẻ ngày càng tính toán 'chi phí trên mỗi lần mặc', nhận ra một chiếc áo bền mặc 5 mùa đông vượt trội hơn ba chiếc áo dùng một mùa.",
            5, 50,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "apparel", Phonetic = "/əˈpær.əl/", MeaningVi = "Ngành may mặc, trang phục", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "discard", Phonetic = "/dɪˈskɑːd/", MeaningVi = "Vứt bỏ, loại thải", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "longevity", Phonetic = "/lɒnˈdʒev.ə.ti/", MeaningVi = "Độ bền lâu, tuổi thọ sản phẩm", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "resale", Phonetic = "/ˈriː.seɪl/", MeaningVi = "Bán lại đồ đã qua sử dụng", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "upfront", Phonetic = "/ˌʌpˈfrʌnt/", MeaningVi = "Trả trước / ban đầu", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "disposable", Phonetic = "/dɪˈspəʊ.zə.bəl/", MeaningVi = "Dùng một lần rồi bỏ", PartOfSpeech = "adj" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-b2c-1", Question = "How does circular fashion differ from the traditional linear apparel model?", Options = new() { "It focuses on durability, repair, resale, and recycling", "It encourages buying new clothes every week", "It eliminates cotton completely", "It only sells winter coats" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2 liệt kê: thiết kế bền lâu, sửa chữa miễn phí, bán lại chính hãng và tái chế sợi." },
                new ReadingQuestionDto { Id = "en-b2c-2", Question = "What does 'cost per wear' help younger shoppers evaluate?", Options = new() { "Shipping fees only", "Long-term value compared to cheaper disposable items", "Factory electricity prices", "Advertising budgets" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: tính chi phí mỗi lần mặc cho thấy một chiếc áo bền mặc 5 mùa hiệu quả hơn 3 chiếc nhanh hỏng." },
                new ReadingQuestionDto { Id = "en-b2c-3", Question = "What innovation are some startups using with cotton scraps?", Options = new() { "Burning them for heat", "Spinning discarded scraps into new yarn without extra farmland", "Exporting them as paper", "Turning them into plastic bags" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'spin discarded cotton scraps into fresh yarn without consuming new farmland'." }
            }),

        // ==================== ENGLISH C1 (#2 & #3) ====================
        ReadingCatalog.Build(
            "en", "C1", "Khoa học Năng lượng & Hạ tầng Xanh",
            "Storing the Sun: Solving Renewable Energy's Intermittency Puzzle",
            "Solar panels and offshore wind turbines have plunged in price over the last decade, making clean generation cheaper than coal in most major economies. Yet power engineers face an enduring operational constraint: the sun does not shine at midnight, nor does the wind blow on demand. Without large-scale storage, grids risk either wasting midday surpluses or firing up fossil-fuel backup plants after dusk.\n\nTo bridge this gap, utilities are deploying a diverse portfolio of storage technologies beyond conventional lithium-ion batteries. Pumped-storage hydro reservoirs act as giant gravitational batteries, while iron-air installations and thermal sand silos promise multi-day backup at a fraction of lithium's mineral footprint.\n\nEqually transformative is 'demand-side flexibility'—smart appliances and electric-vehicle chargers that automatically draw power when clean electricity is abundant and feed energy back during peak evening hours.",
            "",
            "Các tấm pin mặt trời và tua-bin gió ngoài khơi đã giảm giá mạnh trong thập kỷ qua, khiến điện sạch rẻ hơn than đá tại hầu hết nền kinh tế lớn. Tuy nhiên các kỹ sư điện vẫn đối mặt một ràng buộc vận hành dai dẳng: mặt trời không chiếu sáng lúc nửa đêm và gió không thổi theo yêu cầu. Nếu thiếu hệ thống lưu trữ quy mô lớn, lưới điện đứng trước nguy cơ lãng phí điện dư buổi trưa hoặc phải bật nhà máy nhiên liệu hóa thạch dự phòng khi trời tối.\n\nĐể lấp khoảng trống này, các đơn vị điện lực đang triển khai danh mục công nghệ lưu trữ đa dạng ngoài pin lithium-ion truyền thống. Hồ thủy điện tích năng đóng vai trò như viên pin trọng lực khổng lồ, trong khi pin sắt-không khí và kho nhiệt cát hứa hẹn dự phòng nhiều ngày với lượng khoáng sản tiêu thụ nhỏ hơn nhiều.\n\nMang tính chuyển đổi không kém là 'tính linh hoạt phía tiêu thụ' — các thiết bị thông minh và trạm sạc xe điện tự động lấy điện khi nguồn sạch dồi dào và phát ngược lên lưới vào giờ cao điểm buổi tối.",
            6, 60,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Intermittency", Phonetic = "/ˌɪn.təˈmɪt.ən.si/", MeaningVi = "Tính gián đoạn, không liên tục", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "surpluses", Phonetic = "/ˈsɜː.plə.sɪz/", MeaningVi = "Lượng dư thừa", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "deploying", Phonetic = "/dɪˈplɔɪ.ɪŋ/", MeaningVi = "Triển khai quy mô thực tế", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "reservoirs", Phonetic = "/ˈrez.ə.vwɑːz/", MeaningVi = "Hồ chứa (thủy điện)", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "abundant", Phonetic = "/əˈbʌn.dənt/", MeaningVi = "Dồi dào, phong phú", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "transformative", Phonetic = "/trænsˈfɔː.mə.tɪv/", MeaningVi = "Có tính chuyển đổi đột phá", PartOfSpeech = "adj" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-c1b-1", Question = "What core technical challenge still limits solar and wind power?", Options = new() { "They remain far more expensive than coal", "Their output fluctuates depending on weather and time of day", "Turbines cannot be built near coasts", "Electric cars cannot use clean power" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: mặt trời không chiếu lúc nửa đêm và gió không thổi theo ý muốn (intermittency)." },
                new ReadingQuestionDto { Id = "en-c1b-2", Question = "Why are iron-air batteries and sand silos attractive alternatives to lithium-ion?", Options = new() { "They offer multi-day storage with a much smaller mineral footprint", "They generate solar light overnight", "They fit inside smartphones", "They eliminate power lines" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2: 'promise multi-day backup at a fraction of lithium's mineral footprint'." },
                new ReadingQuestionDto { Id = "en-c1b-3", Question = "How does 'demand-side flexibility' stabilize the grid?", Options = new() { "By banning evening appliance use", "By shifting smart charging to surplus hours and feeding power back at peak demand", "By switching back to coal permanently", "By turning off street lights" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3 giải thích thiết bị thông minh/xe điện sạc lúc điện dư và phát ngược lên lưới giờ cao điểm." }
            }),

        ReadingCatalog.Build(
            "en", "C1", "Giáo dục Đại học & Tư duy Phản biện",
            "Teaching Critical Thinking in the Era of Generative AI",
            "When generative AI tools first entered university classrooms, many educators feared that automated essay drafting would erode academic integrity overnight. However, banning such software outright has proven both impractical and shortsighted, given that graduates will inevitably work alongside AI systems throughout their careers.\n\nProgressive faculties are therefore redesigning assessment from the ground up. Rather than grading polished final essays produced in isolation, professors increasingly ask students to critique AI-generated drafts, verify primary sources, defend arguments orally in seminars, and document how their reasoning evolved.\n\nIn this framework, fluency in prompting is secondary; what truly distinguishes capable thinkers is the intellectual rigor to spot subtle hallucinations, question hidden assumptions, and synthesize original insights.",
            "",
            "Khi các công cụ AI tạo sinh lần đầu bước vào giảng đường đại học, nhiều nhà giáo dục lo ngại việc tự động viết luận sẽ xói mòn sự liêm chính học thuật chỉ sau một đêm. Tuy nhiên, việc cấm tuyệt đối phần mềm này đã tỏ ra vừa thiếu thực tế vừa thiển cận, bởi sinh viên tốt nghiệp chắc chắn sẽ làm việc cùng hệ thống AI suốt sự nghiệp.\n\nDo đó, các khoa tiến bộ đang thiết kế lại phương thức đánh giá từ gốc. Thay vì chỉ chấm những bài luận hoàn chỉnh viết riêng lẻ ở nhà, giảng viên ngày càng yêu cầu sinh viên phản biện bản nháp do AI tạo, kiểm chứng nguồn sơ cấp, bảo vệ lập luận trực tiếp tại hội thảo và ghi lại quá trình tiến triển tư duy của mình.\n\nTrong khuôn khổ này, kỹ năng viết câu lệnh chỉ là thứ yếu; điều thực sự phân biệt người tư duy sắc bén là sự chặt chẽ trí tuệ để phát hiện ảo giác tinh vi của AI, chất vấn giả định ngầm và tổng hợp góc nhìn nguyên bản.",
            6, 60,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "erode", Phonetic = "/ɪˈrəʊd/", MeaningVi = "Làm xói mòn, suy giảm dần", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "shortsighted", Phonetic = "/ˌʃɔːtˈsaɪ.tɪd/", MeaningVi = "Thiển cận, thiếu tầm nhìn xa", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "critique", Phonetic = "/krɪˈtiːk/", MeaningVi = "Phản biện, đánh giá chuyên sâu", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "rigor", Phonetic = "/ˈrɪɡ.ər/", MeaningVi = "Sự chặt chẽ, nghiêm ngặt học thuật", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "hallucinations", Phonetic = "/həˌluː.sɪˈneɪ.ʃənz/", MeaningVi = "Lỗi bịa thông tin (ảo giác AI)", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "synthesize", Phonetic = "/ˈsɪn.θə.saɪz/", MeaningVi = "Tổng hợp thành hệ thống", PartOfSpeech = "verb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-c1c-1", Question = "Why does the passage view outright bans on AI in universities as shortsighted?", Options = new() { "Because AI never makes mistakes", "Because graduates will inevitably collaborate with AI in their future careers", "Because professors refuse to read essays", "Because textbooks are no longer printed" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: 'given that graduates will inevitably work alongside AI systems throughout their careers'." },
                new ReadingQuestionDto { Id = "en-c1c-2", Question = "Which assessment method is replacing isolated take-home essays?", Options = new() { "Critiquing AI drafts, verifying sources, and defending arguments orally", "Multiple-choice quizzes on typing speed", "Copying AI output without edits", "Removing all written work" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2 liệt kê: phản biện bản nháp AI, kiểm chứng nguồn sơ cấp và bảo vệ lập luận trực tiếp." },
                new ReadingQuestionDto { Id = "en-c1c-3", Question = "According to the conclusion, what matters more than prompting fluency?", Options = new() { "Memorizing software shortcuts", "Intellectual rigor to detect errors, question assumptions, and form original insights", "Purchasing faster laptops", "Writing longer paragraphs" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: 'fluency in prompting is secondary; what truly distinguishes capable thinkers is the intellectual rigor...'." }
            }),

        // ==================== ENGLISH C2 (#2 & #3) ====================
        ReadingCatalog.Build(
            "en", "C2", "Triết học & Tâm lý học Hành vi",
            "The Tyranny of Endless Options in Modern Digital Life",
            "Classical economic theory long equated expanded choice with heightened human welfare: the more alternatives a consumer commands, the greater the likelihood of securing an optimal match. Yet empirical psychology has exposed an unsettling corollary—past a modest threshold, proliferating options can induce decision paralysis rather than liberation.\n\nConsider the mundane ritual of selecting a film on a streaming platform or choosing among forty artisanal coffee blends. When every choice entails forfeiting dozens of tantalizing alternatives, opportunity costs loom disproportionately large in the mind. Even after settling on an objectively satisfying outcome, 'maximizers' frequently experience lingering buyer's remorse, haunted by the spectral perfection of unchosen paths.\n\nCultivating contentment in an age of algorithmic abundance therefore demands deliberate self-constraint: recognizing when 'good enough' is not mediocrity, but an act of psychological wisdom.",
            "",
            "Lý thuyết kinh tế cổ điển từ lâu đánh đồng việc mở rộng lựa chọn với gia tăng phúc lợi con người: người tiêu dùng càng nắm nhiều phương án thì khả năng tìm thấy lựa chọn tối ưu càng cao. Thế nhưng tâm lý học thực nghiệm đã phơi bày một hệ quả đáng lo ngại — vượt qua một ngưỡng vừa phải, sự sinh sôi quá mức của các lựa chọn có thể gây tê liệt quyết định thay vì giải phóng.\n\nHãy xét nghi thức đời thường như chọn một bộ phim trên nền tảng trực tuyến hay chọn giữa 40 loại cà phê thủ công. Khi mỗi lựa chọn đồng nghĩa với việc từ bỏ hàng chục phương án hấp dẫn khác, chi phí cơ hội hiện lên lớn bất cân xứng trong tâm trí. Ngay cả khi đã chọn được kết quả hài lòng khách quan, những người cầu toàn ('maximizers') vẫn thường day dứt hối tiếc, bị ám ảnh bởi sự hoàn hảo huyễn hoặc của những ngã rẽ chưa chọn.\n\nNuôi dưỡng sự an nhiên trong thời đại dư thừa thuật toán vì vậy đòi hỏi sự tự tiết chế có chủ đích: nhận ra khi nào 'đủ tốt' không phải là sự tầm thường, mà là một biểu hiện của trí tuệ tâm lý.",
            7, 70,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "corollary", Phonetic = "/kəˈrɒl.ər.i/", MeaningVi = "Hệ quả tất yếu", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "proliferating", Phonetic = "/prəˈlɪf.ə.reɪ.tɪŋ/", MeaningVi = "Sinh sôi nảy nở nhanh chóng", PartOfSpeech = "adj/verb" },
                new ReadingGlossaryEntryDto { Word = "forfeiting", Phonetic = "/ˈfɔː.fɪ.tɪŋ/", MeaningVi = "Từ bỏ, đánh mất quyền chọn", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "tantalizing", Phonetic = "/ˈtæn.tə.laɪ.zɪŋ/", MeaningVi = "Hấp dẫn đầy mời gọi", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "remorse", Phonetic = "/rɪˈmɔːs/", MeaningVi = "Sự hối tiếc, day dứt", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "mediocrity", Phonetic = "/ˌmiː.diˈɒk.rə.ti/", MeaningVi = "Sự tầm thường", PartOfSpeech = "noun" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-c2b-1", Question = "What assumption of classical economics does empirical psychology challenge?", Options = new() { "That consumers prefer lower prices", "That unlimited options invariably increase human satisfaction", "That streaming platforms are profitable", "That coffee tastes better in the morning" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1 đối lập giả định kinh tế cổ điển (càng nhiều lựa chọn càng tốt) với hiện tượng tê liệt quyết định." },
                new ReadingQuestionDto { Id = "en-c2b-2", Question = "Why do 'maximizers' feel dissatisfied even after making a good choice?", Options = new() { "Because they dwell on the imagined perfection of all the unchosen options", "Because they never watch films", "Because they ignore prices", "Because they dislike variety" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2: 'haunted by the spectral perfection of unchosen paths'." },
                new ReadingQuestionDto { Id = "en-c2b-3", Question = "How does the author characterize accepting 'good enough'?", Options = new() { "As laziness and failure", "As a deliberate form of psychological wisdom", "As an outdated marketing trick", "As impossible in digital life" }, CorrectIndex = 1, ExplanationVi = "Câu kết: 'recognizing when good enough is not mediocrity, but an act of psychological wisdom'." }
            }),

        ReadingCatalog.Build(
            "en", "C2", "Kiến trúc Đô thị & Ký ức Cộng đồng",
            "Cities as Palimpsests: Preserving Memory Amid Vertical Growth",
            "Historians often describe enduring cities as architectural palimpsests—parchments upon which successive generations write new skylines without wholly erasing the ink of earlier centuries. Where a nineteenth-century brick warehouse is sensitively repurposed into a public library or artisan hub, citizens experience continuity rather than rupture.\n\nConversely, wholesale demolition in pursuit of uniform glass towers risks severing the invisible emotional anchors that bind residents to place. Sociologists observe that neighborhoods stripped of tactile street life and vernacular craftsmanship often suffer from 'placelessness'—an eerie interchangeability in which one financial district feels indistinguishable from another halfway across the globe.\n\nThe most vital metropolises of the twenty-first century will therefore be those that treat heritage not as a static museum relic, but as an active partner in adaptive urban renewal.",
            "",
            "Các nhà sử học thường ví những thành phố trường tồn như những bản thảo viết đè kiến trúc (palimpsests) — tấm giấy da nơi các thế hệ kế tiếp vẽ nên đường chân trời mới mà không xóa sạch nét mực của những thế kỷ trước. Khi một nhà kho gạch thế kỷ 19 được cải tạo tinh tế thành thư viện công cộng hay không gian nghệ nhân, người dân cảm nhận được sự tiếp nối thay vì đứt gãy.\n\nNgược lại, việc phá dỡ hàng loạt để chạy theo những tòa tháp kính đồng dạng có nguy cơ cắt đứt những neo cảm xúc vô hình gắn kết cư dân với nơi chốn. Các nhà xã hội học nhận thấy những khu phố bị tước bỏ đời sống đường phố giàu xúc giác và thủ công bản địa thường rơi vào trạng thái 'vô định nơi chốn' (placelessness) — cảm giác giống hệt nhau đến rợn người khiến khu tài chính này chẳng khác gì khu tài chính khác ở nửa vòng trái đất.\n\nBởi vậy, những đô thị giàu sức sống nhất thế kỷ 21 sẽ là nơi xem di sản không phải cổ vật bất động trong bảo tàng, mà là đối tác năng động trong công cuộc tái thiết đô thị thích ứng.",
            7, 70,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "palimpsests", Phonetic = "/ˈpæl.ɪmp.sests/", MeaningVi = "Bản thảo viết chồng nhiều lớp lịch sử", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "repurposed", Phonetic = "/ˌriːˈpɜː.pəst/", MeaningVi = "Tái sử dụng cho mục đích mới", PartOfSpeech = "verb" },
                new ReadingGlossaryEntryDto { Word = "rupture", Phonetic = "/ˈrʌp.tʃər/", MeaningVi = "Sự đứt gãy, chia cắt", PartOfSpeech = "noun" },
                new ReadingGlossaryEntryDto { Word = "vernacular", Phonetic = "/vəˈnæk.jə.lər/", MeaningVi = "Mang bản sắc địa phương, bản địa", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "indistinguishable", Phonetic = "/ˌɪn.dɪˈstɪŋ.ɡwɪʃ.ə.bəl/", MeaningVi = "Không thể phân biệt được", PartOfSpeech = "adj" },
                new ReadingGlossaryEntryDto { Word = "adaptive", Phonetic = "/əˈdæp.tɪv/", MeaningVi = "Có tính thích ứng linh hoạt", PartOfSpeech = "adj" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "en-c2c-1", Question = "What does the metaphor of a 'palimpsest' convey about enduring cities?", Options = new() { "Old buildings should always be demolished completely", "New architectural layers coexist with traces of earlier eras", "Cities should stop building anything new", "Libraries must only hold ancient manuscripts" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: các thế hệ mới viết tiếp đường chân trời mà không xóa sạch dấu ấn thế kỷ trước." },
                new ReadingQuestionDto { Id = "en-c2c-2", Question = "What causes the phenomenon of 'placelessness'?", Options = new() { "Adaptive reuse of old brick warehouses", "Replacing distinctive local streetscapes with uniform glass towers", "Opening too many public libraries", "Encouraging local artisans" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: phá dỡ hàng loạt xây tháp kính đồng dạng làm mất bản sắc địa phương khiến nơi nào cũng giống nhau." },
                new ReadingQuestionDto { Id = "en-c2c-3", Question = "How should modern cities approach architectural heritage according to the final paragraph?", Options = new() { "Freeze historic quarters as untouched museums", "Integrate heritage actively into adaptive urban renewal", "Prioritize glass towers exclusively", "Move historic buildings to rural areas" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: 'treat heritage not as a static museum relic, but as an active partner in adaptive urban renewal'." }
            })
    };
}
