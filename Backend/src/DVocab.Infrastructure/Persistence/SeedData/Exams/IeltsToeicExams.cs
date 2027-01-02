using System.Text.Json;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;

namespace DVocab.Infrastructure.Persistence.SeedData.Exams;

/// <summary>
/// Authentic International IELTS (Academic & General Training) and ETS TOEIC (L&amp;R + Bridge)
/// structured mock exams modeled on official IELTS.org / British Council / IDP / ETS formats.
/// </summary>
public static class IeltsToeicExams
{
    private static readonly JsonSerializerOptions JsonOpts = new() { PropertyNamingPolicy = JsonNamingPolicy.CamelCase };
    private static string J(params string[] opts) => JsonSerializer.Serialize(opts, JsonOpts);

    private static ExamQuestion Q(
        Guid examId, int idx, ExamSkillSection sec, string prompt,
        string[] opts, string correct, string expVi,
        string? audio = null, string? excerpt = null, int pts = 10)
        => new()
        {
            ExamId = examId, OrderIndex = idx, Section = sec, Prompt = prompt,
            AudioText = audio, PassageExcerpt = excerpt, OptionsJson = J(opts),
            CorrectAnswer = correct, ExplanationVi = expVi, Points = pts
        };

    public static List<Exam> BuildAll() => new()
    {
        BuildIeltsAcademicSet1(),
        BuildIeltsAcademicSet2(),
        BuildIeltsGeneralSet1(),
        BuildToeicLrSet1(),
        BuildToeicLrSet2(),
        BuildToeicBridgeSet1()
    };

    private static Exam BuildIeltsAcademicSet1()
    {
        var e = new Exam
        {
            LanguageCode = "en",
            LevelTag = "IELTS Academic",
            ExamType = "IELTS Academic · Bộ 1 (Chuẩn IELTS.org / BC / IDP)",
            Title = "IELTS Academic Full Mock 01 — Band 6.5–8.5 (4 Phần Chuẩn)",
            Description = "Mô phỏng sát cấu trúc IELTS Academic chính thức: Listening Part 1–4 (Campus & Lecture), Reading (True/False/Not Given, Matching Headings), Academic Lexis & Writing Task 1–2.",
            DurationMinutes = 35,
            PassScorePercent = 70,
            XpReward = 180
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "[IELTS Listening · Part 1] A student is registering for the university sports centre. What discount does she receive?",
                new[]{"10% off the annual fee", "25% off the off-peak membership", "Free swimming pool access only", "50% off for the first month"},
                "25% off the off-peak membership",
                "Đoạn nghe nêu rõ: 'Full-time postgraduate students receive a twenty-five percent discount on the off-peak membership.'",
                audio: "Welcome to the university sports centre. If you show your valid student ID, full-time postgraduate students receive a twenty-five percent discount on the off-peak membership, which covers weekdays before four p.m."),
            Q(e.Id, 1, ExamSkillSection.Listening, "[IELTS Listening · Part 3] Two students discuss their urban heat island research. What do they agree to revise first?",
                new[]{"The bibliography format", "The sample size of temperature sensors", "The title of the presentation", "The budget request"},
                "The sample size of temperature sensors",
                "Hai sinh viên đồng thuận: 'We definitely need to expand our sample size of rooftop temperature sensors before running the final charts.'",
                audio: "Look at our preliminary results on the urban heat island effect. The visual slides look clear, don't they? Yes, though our tutor warned that twelve sensors aren't enough. Right—we definitely need to expand our sample size of rooftop temperature sensors before running the final charts."),
            Q(e.Id, 2, ExamSkillSection.Listening, "[IELTS Listening · Part 4 Lecture] According to the marine biologist, why are seagrass meadows especially valuable in climate mitigation?",
                new[]{"They grow faster than any terrestrial crop", "They store carbon in seabed sediment for centuries", "They reflect 80% of incoming solar radiation", "They require zero sunlight to photosynthesize"},
                "They store carbon in seabed sediment for centuries",
                "Bài giảng học thuật Part 4 nhấn mạnh: 'seagrass meadows lock carbon deep into oxygen-poor seabed sediment, where it can remain undisturbed for centuries.'",
                audio: "Although seagrass meadows cover less than zero point two percent of the ocean floor, they are extraordinary blue-carbon ecosystems. Unlike land forests, where fires quickly release carbon, seagrass meadows lock carbon deep into oxygen-poor seabed sediment, where it can remain undisturbed for centuries."),
            Q(e.Id, 3, ExamSkillSection.Reading, "[IELTS Reading · True / False / Not Given] Statement: 'Early vertical farms succeeded primarily because electricity costs were lower than rural land prices.'",
                new[]{"TRUE", "FALSE", "NOT GIVEN", "Cannot be determined from syntax"},
                "FALSE",
                "Đoạn văn phản bác trực tiếp: chi phí điện chiếu sáng LED cao chính là rào cản kinh tế lớn nhất khiến các trang trại thẳng đứng đời đầu gặp khó khăn.",
                excerpt: "VERTICAL FARMING IN MEGACITIES — While hydroponic vertical farms cut water consumption by up to 95 percent and eliminate long-distance freight, early commercial facilities struggled financially. Far from being cheap, round-the-clock LED lighting and climate control drove electricity bills far higher than the cost of conventional rural farmland."),
            Q(e.Id, 4, ExamSkillSection.Reading, "[IELTS Reading · Matching Headings] Which heading best summarizes the paragraph below?",
                new[]{"A. Historical origins of public libraries", "B. Economic barriers to remote learning", "C. How libraries evolved into multi-purpose digital hubs", "D. Declining literacy rates among teenagers"},
                "C. How libraries evolved into multi-purpose digital hubs",
                "Đoạn văn tập trung mô tả sự chuyển mình của thư viện công cộng từ nơi mượn sách giấy sang trung tâm công nghệ cộng đồng (Wi-Fi, máy in 3D, lớp kỹ năng số).",
                excerpt: "Over the past two decades, municipal libraries have quietly reinvented their social mission. Rather than functioning solely as quiet warehouses of printed volumes, modern branches now provide high-speed broadband, 3D-printing labs, job-search workshops, and coworking rooms for residents who lack reliable home offices."),
            Q(e.Id, 5, ExamSkillSection.Reading, "[IELTS Reading · Inference] What does the author imply about congestion pricing in Stockholm?",
                new[]{"Public opposition permanently cancelled the scheme", "Drivers accepted the toll once they observed tangible air and traffic benefits", "It only reduced traffic during winter months", "It forced most commuters to buy electric vehicles immediately"},
                "Drivers accepted the toll once they observed tangible air and traffic benefits",
                "Tác giả nêu: ban đầu 70% phản đối, nhưng sau giai đoạn thử nghiệm thấy kẹt xe giảm 20% và không khí sạch hơn, cử tri đã bỏ phiếu ủng hộ duy trì vĩnh viễn.",
                excerpt: "When Stockholm introduced a seven-month trial of congestion charges in 2006, roughly 70 percent of residents opposed the fee. Yet once commuters experienced a 20 percent drop in inner-city traffic and measurably cleaner air, public sentiment reversed, and voters approved making the system permanent in a referendum."),
            Q(e.Id, 6, ExamSkillSection.Vocabulary, "[IELTS Academic Lexis] Choose the closest academic synonym to replace 'greatly reduce' in Task 2: 'Expanding rail networks can ___ urban emissions.'",
                new[]{"exacerbate", "mitigate", "proliferate", "fluctuate"},
                "mitigate",
                "'Mitigate' (giảm nhẹ, làm dịu tác động tiêu cực) là động từ học thuật chuẩn Band 7.5+ cho chủ đề môi trường/chính sách."),
            Q(e.Id, 7, ExamSkillSection.Vocabulary, "[IELTS Collocation] Choose the most natural academic collocation: 'Governments must strike a delicate ___ between economic growth and conservation.'",
                new[]{"margin", "balance", "portion", "measure"},
                "balance",
                "Collocation cố định chuẩn IELTS Band 8.0: 'strike a delicate balance between A and B' (đạt được sự cân bằng tinh tế giữa A và B)."),
            Q(e.Id, 8, ExamSkillSection.Writing, "[IELTS Writing Task 1 · Chart Overview] Which sentence is the strongest Band 8.0 overview for a line graph showing solar power rising sharply from 2010 to 2025 while coal declined steadily?",
                new[]{"Solar went up very big and coal went down in the chart.", "Overall, solar generation experienced dramatic growth over the 15-year period, whereas reliance on coal declined steadily.", "In 2010 solar was 5% and in 2012 it was 8% and in 2015 it was 14%.", "People like solar energy because it is good for the planet."},
                "Overall, solar generation experienced dramatic growth over the 15-year period, whereas reliance on coal declined steadily.",
                "Overview Task 1 chuẩn Band 8.0 phải bắt đầu bằng 'Overall', nêu xu hướng tổng quát tương phản ('whereas'), không liệt kê số liệu chi tiết và không suy đoán nguyên nhân ngoài biểu đồ."),
            Q(e.Id, 9, ExamSkillSection.Writing, "[IELTS Writing Task 2 · Coherence & Concession] Choose the most cohesive Band 8.0 complex sentence:",
                new[]{"Automation creates job displacement. However, it also boosts productivity.", "Although automation inevitably displaces certain routine jobs, it simultaneously enhances productivity and generates higher-skilled roles.", "Automation displaces jobs, but also productivity is high.", "Because automation displaces jobs, so productivity rises."},
                "Although automation inevitably displaces certain routine jobs, it simultaneously enhances productivity and generates higher-skilled roles.",
                "Cấu trúc nhượng bộ 'Although + mệnh đề nhượng bộ, mệnh đề chính' thể hiện tư duy phản biện cân bằng và độ chính xác ngữ pháp GRA Band 8.0.")
        };
        return e;
    }

    private static Exam BuildIeltsAcademicSet2()
    {
        var e = new Exam
        {
            LanguageCode = "en",
            LevelTag = "IELTS Academic",
            ExamType = "IELTS Academic · Bộ 2 (Chuẩn IELTS.org / BC / IDP)",
            Title = "IELTS Academic Full Mock 02 — Science, Psychology & Global Economy",
            Description = "Bộ đề luyện chuyên sâu IELTS Academic tập trung vào Bài giảng Tâm lý học nhận thức, Đọc hiểu Kinh tế học hành vi, Từ vựng học thuật & Viết luận.",
            DurationMinutes = 35,
            PassScorePercent = 70,
            XpReward = 185
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "[IELTS Listening · Part 2] What is the main purpose of the museum's new evening pass?",
                new[]{"To allow school groups to enter before 9 a.m.", "To give working adults quieter access to exhibitions after 6 p.m.", "To replace all daytime tickets permanently", "To raise funds for a new car park"},
                "To give working adults quieter access to exhibitions after 6 p.m.",
                "Hướng dẫn viên giải thích: vé buổi tối mở từ 6 giờ đến 9 giờ tối thứ Năm nhằm giúp người đi làm tham quan không gian yên tĩnh hơn.",
                audio: "Starting this Friday, the National Science Museum is launching its Late-Hours Pass. Designed primarily for working adults who cannot visit on busy weekends, the pass offers quieter gallery access every Thursday evening from six until nine p.m."),
            Q(e.Id, 1, ExamSkillSection.Listening, "[IELTS Listening · Part 4 Lecture] According to the cognitive psychologist, why does spaced repetition outperform last-minute cramming?",
                new[]{"It reduces the total number of words needed", "Allowing slight forgetting strengthens memory retrieval pathways", "It only works for visual learners", "Cramming causes permanent loss of native vocabulary"},
                "Allowing slight forgetting strengthens memory retrieval pathways",
                "Bài giảng Part 4 nêu nguyên lý 'desirable difficulty': để não hơi quên một chút rồi gợi nhớ lại sẽ củng cố đường dẫn hồi tưởng trí nhớ dài hạn.",
                audio: "Memory researchers refer to this phenomenon as desirable difficulty. When you review a concept right as it is beginning to fade, the mental effort required to retrieve it actually strengthens the neural retrieval pathway far more effectively than passive rereading or midnight cramming."),
            Q(e.Id, 2, ExamSkillSection.Reading, "[IELTS Reading · True / False / Not Given] Statement: 'Every participant in the 2023 remote-work study reported higher career promotion rates.'",
                new[]{"TRUE", "FALSE", "NOT GIVEN", "Only valid for managers"},
                "FALSE",
                "Đoạn văn nêu rõ dù mức hài lòng tăng, nhưng nhóm làm việc hoàn toàn từ xa lại nhận ít cơ hội thăng chức hơn nhóm làm việc kết hợp (hybrid).",
                excerpt: "HYBRID WORK AND CAREER MOBILITY — A 2023 longitudinal survey of 4,200 office workers revealed a striking paradox. Employees working fully remotely reported the highest daily satisfaction and saved an average of 55 minutes in commuting time. However, they were 18 percent less likely to receive promotions than colleagues following a hybrid schedule."),
            Q(e.Id, 3, ExamSkillSection.Reading, "[IELTS Reading · Summary Completion] Complete the idea: 'Behavioral nudges work best when the desired healthy choice is made the ___ option.'",
                new[]{"most expensive", "default", "mandatory", "secret"},
                "default",
                "Đoạn văn dùng cụm 'setting the healthier or greener choice as the default option' (đặt lựa chọn tốt làm mặc định).",
                excerpt: "Rather than relying purely on strict bans, behavioral economists advocate gentle nudges. Simply placing fresh fruit at eye level in cafeterias or setting paperless billing as the default option consistently shifts human behavior without restricting personal freedom."),
            Q(e.Id, 4, ExamSkillSection.Vocabulary, "[IELTS Academic Lexis] 'The correlation between sleep deprivation and impaired decision-making is well ___.'",
                new[]{"documented", "invented", "decorated", "pretended"},
                "documented",
                "'Well documented' (được chứng minh / ghi nhận đầy đủ bằng tài liệu nghiên cứu) là cụm chuẩn mực trong bài viết học thuật IELTS."),
            Q(e.Id, 5, ExamSkillSection.Vocabulary, "[IELTS Academic Lexis] Which word means 'occurring everywhere or very common in modern life'?",
                new[]{"scarce", "ubiquitous", "trivial", "obsolete"},
                "ubiquitous",
                "'Ubiquitous' (phổ biến khắp mọi nơi, vd: ubiquitous smartphones) là từ vựng Band 8.0+ rất đắt giá."),
            Q(e.Id, 6, ExamSkillSection.Writing, "[IELTS Writing Task 1 · Data Comparison] Choose the most accurate sentence describing a threefold increase from 20 to 60 million:",
                new[]{"The figure tripled from 20 million to 60 million over the decade.", "The figure increased three times to 20 million.", "The figure was triple down from 60 million.", "The figure went up by 60 million to 20 million."},
                "The figure tripled from 20 million to 60 million over the decade.",
                "'Triple from X to Y' (tăng gấp ba từ X lên Y) diễn đạt cực gọn và chuẩn xác trong IELTS Writing Task 1."),
            Q(e.Id, 7, ExamSkillSection.Writing, "[IELTS Writing Task 2 · Thesis Precision] Which thesis statement directly answers a 'To what extent do you agree or disagree?' prompt?",
                new[]{"This essay will discuss both sides of the issue.", "While public funding for the arts has clear cultural merit, I firmly contend that essential healthcare and education must remain the top budgetary priorities.", "There are many advantages and disadvantages of arts funding.", "Nobody can agree about whether governments should spend money on art."},
                "While public funding for the arts has clear cultural merit, I firmly contend that essential healthcare and education must remain the top budgetary priorities.",
                "Với dạng 'To what extent do you agree or disagree', câu Thesis bắt buộc phải nêu rõ lập trường cá nhân ('I firmly contend that...'), không chỉ viết chung chung 'discuss both sides'.")
        };
        return e;
    }

    private static Exam BuildIeltsGeneralSet1()
    {
        var e = new Exam
        {
            LanguageCode = "en",
            LevelTag = "IELTS General",
            ExamType = "IELTS General Training · Bộ 1 (Chuẩn BC / IDP)",
            Title = "IELTS General Training Mock 01 — Đời sống, Công sở & Thư tín",
            Description = "Chuẩn IELTS General Training dành cho định cư & làm việc quốc tế: Listening sinh hoạt, Reading quy định công sở/thông báo cộng đồng và Writing Task 1 Letter.",
            DurationMinutes = 30,
            PassScorePercent = 65,
            XpReward = 155
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "[IELTS GT Listening] A tenant calls a landlord about a leaking kitchen tap. When will the plumber arrive?",
                new[]{"Today at 2:00 p.m.", "Tomorrow morning between 9:00 and 11:00", "On Friday afternoon", "Next Monday at noon"},
                "Tomorrow morning between 9:00 and 11:00",
                "Chủ nhà hẹn thợ sửa ống nước sáng mai từ 9 giờ đến 11 giờ.",
                audio: "Thanks for letting me know about the kitchen tap right away. The plumber is fully booked this afternoon, but he confirmed he can come by tomorrow morning between nine and eleven."),
            Q(e.Id, 1, ExamSkillSection.Listening, "[IELTS GT Listening] What should new employees bring to HR on their first day?",
                new[]{"Only their personal laptop", "Passport, bank details, and signed tax form", "Two reference letters from university", "A medical certificate from abroad"},
                "Passport, bank details, and signed tax form",
                "Nhân sự yêu cầu mang hộ chiếu, thông tin tài khoản ngân hàng và mẫu kê khai thuế đã ký.",
                audio: "Welcome aboard! On Monday morning at nine, please check in at Human Resources on the fourth floor. Remember to bring your passport, your bank account details for payroll, and the signed tax declaration form."),
            Q(e.Id, 2, ExamSkillSection.Reading, "[IELTS GT Reading · Workplace Notice] How much notice must staff give for annual leave lasting more than five days?",
                new[]{"24 hours", "One week", "Four weeks in advance", "Three months"},
                "Four weeks in advance",
                "Quy định ghi rõ: 'Requests for more than five consecutive working days must be submitted at least four weeks in advance.'",
                excerpt: "ANNUAL LEAVE POLICY — Short leave of 1–3 days requires one week's notice. Requests for more than five consecutive working days must be submitted via the HR portal at least four weeks in advance for line-manager approval."),
            Q(e.Id, 3, ExamSkillSection.Reading, "[IELTS GT Reading · Community Brochure] Who is eligible for free bike safety checks at Riverside Park?",
                new[]{"Only professional cyclists", "All local residents regardless of age", "Only members of the city gym", "Children under 10 only"},
                "All local residents regardless of age",
                "Tờ rơi nêu: 'Open free of charge to all local residents of any age.'",
                excerpt: "RIVERSIDE CYCLING DAY — Bring your bicycle to the North Pavilion this Sunday from 10:00 a.m. Certified mechanics will inspect brakes, tires, and lights. Open free of charge to all local residents of any age."),
            Q(e.Id, 4, ExamSkillSection.Vocabulary, "[IELTS GT Workplace Lexis] 'Please ___ receipt of this contract by replying before 5:00 p.m. Friday.'",
                new[]{"acknowledge", "apologize", "amuse", "abandon"},
                "acknowledge",
                "'Acknowledge receipt of...' (xác nhận đã nhận được tài liệu/hợp đồng) là cụm chuyên dùng trong email công sở."),
            Q(e.Id, 5, ExamSkillSection.Writing, "[IELTS GT Writing Task 1 · Formal Letter] You are writing a formal complaint letter to a hotel manager whose name you do NOT know. Which opening & closing pair is strictly correct?",
                new[]{"Dear Sir or Madam, ... Yours faithfully,", "Dear Sir or Madam, ... Yours sincerely,", "Hi Manager, ... Best wishes,", "Dear Friend, ... Love,"},
                "Dear Sir or Madam, ... Yours faithfully,",
                "Quy tắc vàng thư trang trọng IELTS GT: Không biết tên người nhận ('Dear Sir or Madam') bắt buộc kết bằng 'Yours faithfully,'; biết tên ('Dear Mr. Smith') kết bằng 'Yours sincerely,'."),
            Q(e.Id, 6, ExamSkillSection.Writing, "[IELTS GT Writing Task 1 · Semi-Formal Request] Choose the most polite sentence to request a course schedule change:",
                new[]{"Change my class to Tuesday now.", "I was wondering if it would be possible to transfer to the Tuesday evening group.", "I want Tuesday class because Monday is bad.", "You must move me to Tuesday evening."},
                "I was wondering if it would be possible to transfer to the Tuesday evening group.",
                "'I was wondering if it would be possible to...' thể hiện sắc thái lịch sự chuẩn mực cho thư bán trang trọng / trang trọng IELTS GT."),
            Q(e.Id, 7, ExamSkillSection.Reading, "[IELTS GT Reading · Product Return] Under what condition can an opened electronic item be refunded in full?",
                new[]{"If the customer simply dislikes the color", "If it proves faulty within 30 days with the original receipt", "At any time within two years without a receipt", "Never under any circumstances"},
                "If it proves faulty within 30 days with the original receipt",
                "Chính sách ghi: hàng điện tử đã mở hộp vẫn được hoàn tiền 100% nếu bị lỗi kỹ thuật trong vòng 30 ngày kèm hóa đơn gốc.",
                excerpt: "RETURN & REFUND TERMS — Unopened items may be returned within 14 days. Opened electronics qualify for a full refund only if the item proves faulty within 30 days of purchase and is accompanied by the original receipt.")
        };
        return e;
    }

    private static Exam BuildToeicLrSet1()
    {
        var e = new Exam
        {
            LanguageCode = "en",
            LevelTag = "TOEIC L&R",
            ExamType = "ETS TOEIC L&R · Bộ 1 (Chuẩn 7 Parts · Thang 990)",
            Title = "ETS TOEIC Listening & Reading Mock 01 — Đủ 7 Parts (Thang 10–990)",
            Description = "Mô phỏng sát đề thi ETS TOEIC chính thức đủ 7 phần: Part 1–4 (Nghe tranh, Hỏi-Đáp, Hội thoại, Bài nói công sở) & Part 5–7 (Ngữ pháp, Điền đoạn, Đọc Email/Hóa đơn).",
            DurationMinutes = 30,
            PassScorePercent = 65,
            XpReward = 175
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "[TOEIC Part 1 · Photo Description] Listen to four statements about an office photo. Which statement accurately describes a conference room before a meeting?",
                new[]{"(A) Chairs have been arranged neatly around a conference table.", "(B) People are carrying boxes out of a truck.", "(C) A mechanic is repairing a bicycle tire.", "(D) Waiters are clearing dishes from an outdoor patio."},
                "(A) Chairs have been arranged neatly around a conference table.",
                "Part 1 chuẩn ETS kiểm tra bị động hiện tại hoàn thành miêu tả trạng thái đồ vật: 'Chairs have been arranged neatly around a conference table.'",
                audio: "Statement A: Chairs have been arranged neatly around a conference table. Statement B: People are carrying boxes out of a truck. Statement C: A mechanic is repairing a bicycle tire. Statement D: Waiters are clearing dishes from an outdoor patio."),
            Q(e.Id, 1, ExamSkillSection.Listening, "[TOEIC Part 2 · Question-Response] Listen to the question: 'Has the marketing team finalized the brochure yet?' Choose the best response:",
                new[]{"(A) Yes, it was sent to the printer an hour ago.", "(B) In the downtown branch office.", "(C) Around twenty-five dollars each.", "(D) No, I took the morning train."},
                "(A) Yes, it was sent to the printer an hour ago.",
                "Câu hỏi Yes/No với 'yet' hỏi tiến độ tờ rơi → đáp án (A) trả lời trực tiếp 'đã gửi nhà in cách đây 1 tiếng'.",
                audio: "Has the marketing team finalized the brochure yet? A: Yes, it was sent to the printer an hour ago. B: In the downtown branch office. C: Around twenty-five dollars each."),
            Q(e.Id, 2, ExamSkillSection.Listening, "[TOEIC Part 3 · Short Conversation] Why is Mr. Park calling the logistics supplier?",
                new[]{"To cancel an upcoming conference", "To check on a delayed shipment of office monitors", "To apply for a warehouse position", "To book a flight to Singapore"},
                "To check on a delayed shipment of office monitors",
                "Đoạn hội thoại Part 3: ông Park gọi kiểm tra lô màn hình văn phòng đáng lẽ giao hôm qua nhưng vẫn chưa tới.",
                audio: "Hello, this is David Park from Horizon Tech. I'm calling about order number four-eight-two for thirty office monitors. They were scheduled to arrive yesterday afternoon, but our warehouse hasn't received them yet. Let me check the tracking system right away, Mr. Park."),
            Q(e.Id, 3, ExamSkillSection.Listening, "[TOEIC Part 4 · Short Talk] Listen to the internal announcement. What must staff do before 5:00 p.m. Friday?",
                new[]{"Submit their quarterly expense receipts", "Move their cars from the north parking lot", "Complete the mandatory cybersecurity training module", "Pick up new uniforms from reception"},
                "Complete the mandatory cybersecurity training module",
                "Thông báo nội bộ Part 4 nhắc toàn bộ nhân viên hoàn thành mô-đun đào tạo an ninh mạng bắt buộc trước 5 giờ chiều thứ Sáu.",
                audio: "Attention all staff. This is a brief reminder from the IT department. Please make sure you complete the thirty-minute mandatory cybersecurity training module on the company intranet before five p.m. this Friday. Accounts without completion records will be temporarily paused on Monday."),
            Q(e.Id, 4, ExamSkillSection.Vocabulary, "[TOEIC Part 5 · Incomplete Sentences] 'Ms. Alvarez was promoted to regional director because of her ___ record in client retention.'",
                new[]{"impress", "impressed", "impressive", "impressively"},
                "impressive",
                "Trước danh từ 'record' (thành tích) cần tính từ mang nghĩa chủ động miêu tả tính chất → 'impressive' (ấn tượng)."),
            Q(e.Id, 5, ExamSkillSection.Vocabulary, "[TOEIC Part 5 · Preposition / Conjunction] '___ the brief power outage this morning, the assembly line met its daily production target.'",
                new[]{"Although", "Despite", "Because", "Unless"},
                "Despite",
                "Sau chỗ trống là cụm danh từ ('the brief power outage'), không phải mệnh đề → dùng giới từ 'Despite' (Mặc dù)."),
            Q(e.Id, 6, ExamSkillSection.Vocabulary, "[TOEIC Part 5 · Business Vocabulary] 'All travel expenses must be ___ by a department manager prior to reimbursement.'",
                new[]{"approved", "applied", "assembled", "assumed"},
                "approved",
                "'Be approved by a manager' (được quản lý phê duyệt) là cấu trúc kinh điển trong TOEIC Part 5."),
            Q(e.Id, 7, ExamSkillSection.Reading, "[TOEIC Part 6 · Text Completion] Choose the best word for blank [1] in the client email: 'Thank you for your prompt payment. Please find your updated invoice [1] ___ to this message.'",
                new[]{"attached", "attaching", "attachment", "attach"},
                "attached",
                "Cấu trúc cố định trong email thương mại: 'Please find [document] attached to this message' (Vui lòng xem hóa đơn đính kèm).",
                excerpt: "Subject: Payment Confirmation — Dear Ms. Lin, Thank you for your prompt payment for Invoice #9041. Please find your updated receipt [1] ___ to this message for your accounting records."),
            Q(e.Id, 8, ExamSkillSection.Reading, "[TOEIC Part 7 · Single Passage Email] What is offered to customers who renew their software license before June 30?",
                new[]{"A free desktop computer", "A 15% early-renewal discount plus priority phone support", "An extra two years at no cost", "Refund of last year's fee"},
                "A 15% early-renewal discount plus priority phone support",
                "Email thông báo rõ ưu đãi gia hạn sớm trước 30/6: giảm 15% và kèm hỗ trợ điện thoại ưu tiên 24/7.",
                excerpt: "FROM: Billing@CloudSuite.io | TO: Enterprise Clients | SUBJECT: Early Renewal Offer — Your annual CloudSuite Enterprise subscription expires on July 15. Clients who renew before June 30 will receive a 15% early-renewal discount as well as complimentary 24/7 priority phone support for the next 12 months."),
            Q(e.Id, 9, ExamSkillSection.Reading, "[TOEIC Part 7 · Schedule & Memo] According to the conference memo, where will the keynote speech take place after the room change?",
                new[]{"Room 204", "The Grand Ballroom on Floor 3", "The East Cafeteria", "Online only"},
                "The Grand Ballroom on Floor 3",
                "Thông báo chuyển phòng do số người đăng ký vượt sức chứa Room 204 → chuyển sang Grand Ballroom tầng 3.",
                excerpt: "MEMO TO ALL ATTENDEES — Due to unexpectedly high registration for Dr. Sato's 10:00 a.m. keynote speech on Sustainable Supply Chains, the session has been relocated from Room 204 to the Grand Ballroom on Floor 3. Refreshments remain in the lobby."),
            Q(e.Id, 10, ExamSkillSection.Writing, "[TOEIC Writing · Business Email] Choose the most professional sentence to apologize for a billing error:",
                new[]{"Sorry we messed up your bill, maybe check again later.", "We sincerely apologize for the discrepancy on your May invoice and have already issued a corrected statement.", "Billing mistakes happen all the time, don't worry.", "You paid too much because our system broke."},
                "We sincerely apologize for the discrepancy on your May invoice and have already issued a corrected statement.",
                "Câu chuẩn văn phong TOEIC Writing: dùng 'sincerely apologize for the discrepancy' và nêu ngay hành động khắc phục cụ thể."),
            Q(e.Id, 11, ExamSkillSection.Writing, "[TOEIC Writing · Sentence Structure] Which sentence correctly uses 'in order to' in a corporate report?",
                new[]{"In order to streamline onboarding, HR introduced an interactive handbook.", "In order to streamlining onboarding, HR introduced a handbook.", "HR introduced a handbook in order that streamline onboarding.", "In order to HR introduced a handbook for onboarding."},
                "In order to streamline onboarding, HR introduced an interactive handbook.",
                "Cấu trúc chuẩn: 'In order to + V(nguyên mẫu)' (Để tinh gọn quy trình hội nhập nhân sự mới...).")
        };
        return e;
    }

    private static Exam BuildToeicLrSet2()
    {
        var e = new Exam
        {
            LanguageCode = "en",
            LevelTag = "TOEIC L&R",
            ExamType = "ETS TOEIC L&R · Bộ 2 (Target 750–950)",
            Title = "ETS TOEIC Listening & Reading Mock 02 — Tài chính, HR & Logistics",
            Description = "Bộ đề TOEIC nâng cao chuyên sâu các bẫy nghe Part 2–4, từ loại & mệnh đề quan hệ Part 5–6, và đọc hiểu đa văn bản Part 7.",
            DurationMinutes = 30,
            PassScorePercent = 70,
            XpReward = 185
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "[TOEIC Part 2 · Indirect Answer] Listen: 'Should we schedule the client demo for Tuesday or Thursday?'",
                new[]{"(A) Either day works for me after two o'clock.", "(B) Yes, the client lives in Chicago.", "(C) It took about forty minutes.", "(D) At the main reception desk."},
                "(A) Either day works for me after two o'clock.",
                "Câu hỏi lựa chọn 'A or B?' thường không trả lời Yes/No → 'Either day works for me' (Ngày nào cũng được) là đáp án gián tiếp chuẩn TOEIC 800+.",
                audio: "Should we schedule the client demo for Tuesday or Thursday? A: Either day works for me after two o'clock. B: Yes, the client lives in Chicago. C: It took about forty minutes."),
            Q(e.Id, 1, ExamSkillSection.Listening, "[TOEIC Part 3 · Office Problem] What solution does the woman suggest for the noisy air conditioner in Studio B?",
                new[]{"Buy a new building", "Record the podcast in Conference Room C instead", "Cancel the guest interview", "Open all the windows during recording"},
                "Record the podcast in Conference Room C instead",
                "Người nữ đề xuất chuyển sang ghi âm tại phòng họp C vốn đã được cách âm sẵn.",
                audio: "The air conditioner in Studio B is making a loud humming noise again, and our podcast guest arrives in twenty minutes. Don't worry—Conference Room C is soundproofed and completely free until noon. Let's move the microphones over there right now."),
            Q(e.Id, 2, ExamSkillSection.Listening, "[TOEIC Part 4 · Voicemail] Why did Ms. Patel leave a voicemail for the catering company?",
                new[]{"To complain about cold soup", "To increase the guest count from 40 to 55 and add vegetarian options", "To ask for a job as a chef", "To change the delivery city"},
                "To increase the guest count from 40 to 55 and add vegetarian options",
                "Tin nhắn thoại yêu cầu tăng suất ăn từ 40 lên 55 khách và thêm 10 suất chay.",
                audio: "Hi, this is Priya Patel from Apex Consulting calling about our luncheon this Thursday. More partners confirmed attendance than expected, so we'd like to raise the order from forty to fifty-five guests, including ten vegetarian platters. Please call me back with the updated quote."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "[TOEIC Part 5 · Verb Tense] 'By the time the new warehouse opens next April, the company ___ over 120 local technicians.'",
                new[]{"will hire", "will have hired", "hired", "is hiring"},
                "will have hired",
                "'By the time + Hiện tại đơn (mốc tương lai)' kết hợp thì Tương lai hoàn thành 'will have + V3' → will have hired."),
            Q(e.Id, 4, ExamSkillSection.Vocabulary, "[TOEIC Part 5 · Word Family] 'The board praised the finance team for handling the merger ___.'",
                new[]{"efficient", "efficiency", "efficiently", "efficiencies"},
                "efficiently",
                "Bổ nghĩa cho động từ 'handling' (xử lý) cần trạng từ → 'efficiently' (một cách hiệu quả)."),
            Q(e.Id, 5, ExamSkillSection.Reading, "[TOEIC Part 7 · Job Posting] What is listed as a PREFERRED (not strictly required) qualification for the Supply Chain Analyst role?",
                new[]{"A bachelor's degree in business or engineering", "At least three years of inventory analytics experience", "Fluency in Mandarin or German", "Proficiency in SQL and Excel"},
                "Fluency in Mandarin or German",
                "Tin tuyển dụng tách rõ Required và Preferred: 'Fluency in Mandarin or German is a plus (preferred)' (điểm cộng ưu tiên, không bắt buộc).",
                excerpt: "CAREER OPPORTUNITY: Supply Chain Analyst — Requirements: Bachelor's degree in Business or Engineering; 3+ years in inventory analytics; strong proficiency in SQL and Excel. Preferred: Fluency in Mandarin or German is a strong plus."),
            Q(e.Id, 6, ExamSkillSection.Reading, "[TOEIC Part 7 · Double Info] If a customer orders $240 worth of stationery with Standard Shipping, what is the total shipping fee?",
                new[]{"$0 (Free shipping)", "$12", "$25", "$40"},
                "$0 (Free shipping)",
                "Bảng phí ghi: đơn từ $200 trở lên được miễn phí vận chuyển tiêu chuẩn ($0); đơn dưới $200 phí $12.",
                excerpt: "OFFICEPRO SHIPPING RATES — Standard Delivery (3–5 business days): $12 flat fee; FREE on orders of $200 or more. Express Next-Day Delivery: $25 regardless of order value."),
            Q(e.Id, 7, ExamSkillSection.Writing, "[TOEIC Writing · Opinion Essay] Which transition best introduces a supporting example in a TOEIC Writing Task 8 essay?",
                new[]{"For instance, companies that offer flexible hours often report lower staff turnover.", "Because flexible hours is good.", "On the contrary, flexible hours also help.", "Finally, hello everyone."},
                "For instance, companies that offer flexible hours often report lower staff turnover.",
                "'For instance,' (Ví dụ như,) kết hợp câu hoàn chỉnh có chứng cứ thực tế giúp nâng điểm mạch lạc trong TOEIC Writing.")
        };
        return e;
    }

    private static Exam BuildToeicBridgeSet1()
    {
        var e = new Exam
        {
            LanguageCode = "en",
            LevelTag = "TOEIC Bridge",
            ExamType = "ETS TOEIC Bridge · Bộ 1 (Nền tảng A1–B1)",
            Title = "ETS TOEIC Bridge Mock 01 — Giao tiếp Công sở & Đời sống Cơ bản",
            Description = "Chuẩn bài thi ETS TOEIC Bridge dành cho người mới bắt đầu chinh phục tiếng Anh công sở trước khi lên TOEIC L&R 990.",
            DurationMinutes = 20,
            PassScorePercent = 60,
            XpReward = 130
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "[TOEIC Bridge Listening] Listen to the receptionist. Where is the meeting room?",
                new[]{"On the first floor next to the exit", "On the second floor across from the elevator", "In the basement", "In Building B"},
                "On the second floor across from the elevator",
                "Lễ tân chỉ đường: 'Meeting Room B is on the second floor, right across from the elevator.'",
                audio: "Good morning! To reach Meeting Room B, please take the elevator to the second floor. You'll see the room right across from the elevator doors."),
            Q(e.Id, 1, ExamSkillSection.Listening, "[TOEIC Bridge Listening] What does the man want to buy at the stationery store?",
                new[]{"A new desk chair", "Blue folders and printer paper", "Coffee cups", "A computer screen"},
                "Blue folders and printer paper",
                "Đoạn nghe: 'I need two packs of A4 printer paper and ten blue folders for tomorrow's workshop.'",
                audio: "Excuse me, where can I find office supplies? I need two packs of A4 printer paper and ten blue folders for tomorrow's workshop."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "[TOEIC Bridge Grammar] 'Our store ___ at 9:00 a.m. every weekday.'",
                new[]{"open", "opens", "opening", "opened"},
                "opens",
                "Lịch trình lặp lại mỗi ngày ('every weekday') với chủ ngữ số ít 'Our store' → chia Hiện tại đơn 'opens'."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "[TOEIC Bridge Vocabulary] 'Could you please ___ this document before sending it to the client?'",
                new[]{"review", "eat", "sleep", "drive"},
                "review",
                "'Review a document' = kiểm tra, rà soát lại tài liệu trước khi gửi khách hàng."),
            Q(e.Id, 4, ExamSkillSection.Reading, "[TOEIC Bridge Reading · Notice] When will the office cafeteria serve free breakfast?",
                new[]{"Every Monday morning", "This Friday from 8:00 to 9:30 a.m.", "On Saturday afternoon", "Only at lunchtime"},
                "This Friday from 8:00 to 9:30 a.m.",
                "Thông báo ghi rõ sáng thứ Sáu tuần này từ 8:00 đến 9:30 nhân dịp kỷ niệm công ty.",
                excerpt: "STAFF APPRECIATION BREAKFAST — To celebrate our 10th anniversary, the company cafeteria will serve complimentary coffee and pastries this Friday from 8:00 to 9:30 a.m."),
            Q(e.Id, 5, ExamSkillSection.Reading, "[TOEIC Bridge Reading · Short Email] Why is Ken emailing Anna?",
                new[]{"To confirm the time of their lunch meeting", "To invite her to a wedding", "To cancel his vacation", "To ask for a refund"},
                "To confirm the time of their lunch meeting",
                "Ken viết email xác nhận xem 12h30 trưa thứ Tư ở quán Green Bistro có tiện cho Anna không.",
                excerpt: "Hi Anna, Just writing to confirm our lunch meeting this Wednesday at 12:30 p.m. at Green Bistro. Let me know if that time still works for you! Best, Ken"),
            Q(e.Id, 6, ExamSkillSection.Writing, "[TOEIC Bridge Writing] Choose the clearest polite email reply to confirm attendance:",
                new[]{"Yes, I will be glad to attend the meeting on Wednesday.", "I go Wednesday yes.", "Meeting ok me come.", "Attend Wednesday I am."},
                "Yes, I will be glad to attend the meeting on Wednesday.",
                "Câu đầy đủ chủ–vị và lịch sự chuẩn công sở: 'Yes, I will be glad to attend...'."),
            Q(e.Id, 7, ExamSkillSection.Vocabulary, "[TOEIC Bridge Grammar] 'The new intern is very ___ and learns new software quickly.'",
                new[]{"helpful", "helpfully", "help", "helped"},
                "helpful",
                "Sau động từ to-be + 'very' cần tính từ → 'helpful' (nhiệt tình, hay giúp đỡ).")
        };
        return e;
    }
}
