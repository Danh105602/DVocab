using System.Text.Json;
using DVocab.Application.DTOs;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;

namespace DVocab.Infrastructure.Persistence.SeedData;

public static class GermanCatalog
{
    private static readonly JsonSerializerOptions JsonOpts = new() { PropertyNamingPolicy = JsonNamingPolicy.CamelCase };
    private static string J(object o) => JsonSerializer.Serialize(o, JsonOpts);

    private record DeWord(
        string Word, string Article, string Ipa, string Pos, string MeaningVi,
        string Example, string ExampleVi,
        string? Plural = null, string? Prasens = null, string? Prateritum = null, string? Perfekt = null, string? CaseGov = null, string? Mnemonic = null);

    public static List<VocabularyDeck> BuildDecks() => new()
    {
        BuildDeck("Tiếng Đức A1 — Nhập môn Goethe A1", "Danh từ kèm màu giống (der/die/das), số nhiều và động từ sinh hoạt cơ bản chuẩn Goethe A1.", "A1", "Goethe A1", "#f59e0b", new DeWord[]
        {
            new("der Bahnhof", "der", "/deːɐ̯ ˈbaːnhoːf/", "Nomen (m.)", "Nhà ga tàu hỏa", "Der Zug fährt pünktlich vom Hauptbahnhof ab.", "Chuyến tàu khởi hành đúng giờ từ ga trung tâm.", "die Bahnhöfe"),
            new("die Sprache", "die", "/diː ˈʃpʁaːxə/", "Nomen (f.)", "Ngôn ngữ", "Welche Fremdsprachen lernst du gerade?", "Bạn đang học những ngoại ngữ nào vậy?", "die Sprachen", null, null, null, null, "Đa số danh từ kết thúc bằng -e là giống cái (die)."),
            new("das Wasser", "das", "/das ˈvasɐ/", "Nomen (n.)", "Nước uống", "Ich trinke jeden Tag zwei Liter Wasser.", "Mỗi ngày tôi uống hai lít nước.", "(không đếm được)"),
            new("die Rechnung", "die", "/diː ˈʁɛçnʊŋ/", "Nomen (f.)", "Hóa đơn thanh toán", "Die Rechnung, bitte! Wir möchten getrennt zahlen.", "Làm ơn cho hóa đơn! Chúng tôi muốn trả riêng.", "die Rechnungen", null, null, null, null, "Mọi danh từ đuôi -ung luôn là giống cái (die)."),
            new("das Gespräch", "das", "/das ɡəˈʃpʁɛːç/", "Nomen (n.)", "Cuộc trò chuyện, hội thoại", "Vielen Dank für das nette Gespräch heute.", "Cảm ơn rất nhiều vì cuộc trò chuyện dễ chịu hôm nay.", "die Gespräche"),
            new("verstehen", "Verb", "/fɛɐ̯ˈʃteːən/", "Verb", "Hiểu, thông hiểu", "Ich verstehe Deutsch jetzt viel besser.", "Bây giờ tôi hiểu tiếng Đức tốt hơn nhiều.", null, "er versteht", "er verstand", "er hat verstanden", "+ Akkusativ", "Tiền tố ver- không tách → Perfekt không có ge-."),
            new("bestellen", "Verb", "/bəˈʃtɛlən/", "Verb", "Đặt món, đặt hàng", "Ich möchte gern einen Kaffee bestellen.", "Tôi muốn gọi một ly cà phê.", null, "er bestellt", "er bestellte", "er hat bestellt", "+ Akkusativ"),
            new("lernen", "Verb", "/ˈlɛʁnən/", "Verb", "Học tập", "Wir lernen zusammen in einer Lerngruppe.", "Chúng tôi học cùng nhau trong một nhóm học.", null, "er lernt", "er lernte", "er hat gelernt", "+ Akkusativ"),
            new("der Freund", "der", "/deːɐ̯ fʁɔɪ̯nt/", "Nomen (m.)", "Bạn (nam), bạn bè", "Mein bester Freund wohnt in Berlin.", "Bạn thân nhất của tôi sống ở Berlin.", "die Freunde"),
            new("die Zeit", "die", "/diː tsaɪ̯t/", "Nomen (f.)", "Thời gian", "Hast du am Wochenende Zeit für einen Kaffee?", "Cuối tuần bạn có thời gian uống cà phê không?", "die Zeiten")
        }),

        BuildDeck("Tiếng Đức A2 — Giao tiếp Sinh hoạt Goethe A2", "Mở rộng vốn từ giao tiếp tự nhiên về học tập, công việc, du lịch và cảm xúc chuẩn Goethe A2.", "A2", "Goethe A2", "#d97706", new DeWord[]
        {
            new("der Erfolg", "der", "/deːɐ̯ ɛɐ̯ˈfɔlk/", "Nomen (m.)", "Thành công, thắng lợi", "Ich wünsche dir viel Erfolg bei der Prüfung!", "Chúc bạn thật nhiều thành công trong kỳ thi!", "die Erfolge", null, null, null, "Erfolg haben bei (+Dat)"),
            new("erklären", "Verb", "/ɛɐ̯ˈklɛːʁən/", "Verb", "Giải thích, làm rõ", "Können Sie mir bitte diese Regel erklären?", "Thầy/cô có thể giải thích giúp em quy tắc này không ạ?", null, "er erklärt", "er erklärte", "er hat erklärt", "jdm (Dat) etw (Akk) erklären", "er- + klar (rõ) = làm cho rõ ràng."),
            new("empfehlen", "Verb", "/ɛmpˈfeːlən/", "Verb", "Gợi ý, khuyên dùng", "Welches Buch können Sie für A2 empfehlen?", "Bạn có thể gợi ý cuốn sách nào cho A2?", null, "er empfiehlt", "er empfahl", "er hat empfohlen", "jdm (Dat) etw (Akk) empfehlen"),
            new("die Umgebung", "die", "/diː ʊmˈɡeːbʊŋ/", "Nomen (f.)", "Môi trường xung quanh, khu vực lân cận", "Die Umgebung unseres Hotels ist sehr ruhig.", "Khu vực quanh khách sạn của chúng tôi rất yên tĩnh.", "die Umgebungen"),
            new("vorbereiten", "Verb", "/ˈfoːɐ̯bəʁaɪ̯tn̩/", "Verb (trennbar)", "Chuẩn bị", "Ich bereite mich jeden Abend auf Goethe A2 vor.", "Mỗi tối tôi đều chuẩn bị cho kỳ thi Goethe A2.", null, "er bereitet vor", "er bereitete vor", "er hat vorbereitet", "sich vorbereiten auf (+Akk)", "Động từ tách tiền tố: vor- nhảy ra cuối câu!"),
            new("das Ziel", "das", "/das tsiːl/", "Nomen (n.)", "Mục tiêu, đích đến", "Mein Ziel ist es, fließend Deutsch zu sprechen.", "Mục tiêu của tôi là nói tiếng Đức trôi chảy.", "die Ziele"),
            new("die Prüfung", "die", "/diː ˈpʁyːfʊŋ/", "Nomen (f.)", "Kỳ thi, bài kiểm tra", "Sie hat die Deutschprüfung mit Bestnote bestanden.", "Cô ấy đã đỗ kỳ thi tiếng Đức với điểm xuất sắc.", "die Prüfungen"),
            new("erinnern", "Verb", "/ɛɐ̯ˈʔɪnɐn/", "Verb", "Ghi nhớ, nhắc nhớ", "Ich erinnere mich gern an unsere Reise.", "Tôi rất thích nhớ lại chuyến du lịch của chúng ta.", null, "er erinnert", "er erinnerte", "er hat erinnert", "sich erinnern an (+Akk)"),
            new("der Termin", "der", "/deːɐ̯ tɛʁˈmiːn/", "Nomen (m.)", "Cuộc hẹn, lịch hẹn", "Ich habe morgen um zehn Uhr einen Arzttermin.", "Ngày mai lúc 10 giờ tôi có lịch hẹn bác sĩ.", "die Termine"),
            new("bequem", "Adj", "/bəˈkveːm/", "Adjektiv", "Thoải mái, tiện lợi", "Dieser Stuhl ist sehr bequem zum Lernen.", "Chiếc ghế này rất thoải mái để ngồi học.")
        }),

        BuildDeck("Tiếng Đức B1 — Trung cấp Goethe B1", "Từ vựng cốt lõi cho chứng chỉ Goethe B1: bày tỏ quan điểm, kinh nghiệm, cơ hội và xã hội.", "B1", "Goethe B1", "#b45309", new DeWord[]
        {
            new("die Entscheidung", "die", "/diː ɛntˈʃaɪ̯dʊŋ/", "Nomen (f.)", "Sự quyết định", "Das war eine sehr wichtige Entscheidung für meine Zukunft.", "Đó là một quyết định rất quan trọng cho tương lai tôi.", "die Entscheidungen", null, null, null, "eine Entscheidung treffen (+Akk)", "Đuôi -ung luôn là giống cái (die)."),
            new("das Erlebnis", "das", "/das ɛɐ̯ˈleːpnɪs/", "Nomen (n.)", "Trải nghiệm đáng nhớ", "Die Reise nach München war ein unvergessliches Erlebnis.", "Chuyến đi Munich là một trải nghiệm khó quên.", "die Erlebnisse"),
            new("die Erfahrung", "die", "/diː ɛɐ̯ˈfaːʁʊŋ/", "Nomen (f.)", "Kinh nghiệm tích lũy", "Er hat viel Erfahrung in der Softwareentwicklung.", "Anh ấy có nhiều kinh nghiệm trong phát triển phần mềm.", "die Erfahrungen", null, null, null, "Erfahrung sammeln mit (+Dat)"),
            new("entscheiden", "Verb", "/ɛntˈʃaɪ̯dn̩/", "Verb", "Quyết định", "Wir müssen heute entscheiden, wohin wir fahren.", "Hôm nay chúng ta phải quyết định xem sẽ đi đâu.", null, "er entscheidet", "er entschied", "er hat entschieden", "sich entscheiden für (+Akk)"),
            new("die Möglichkeit", "die", "/diː ˈmøːklɪçkaɪ̯t/", "Nomen (f.)", "Khả năng, cơ hội, phương án", "Diese App bietet viele Möglichkeiten zum Sprachenlernen.", "Ứng dụng này mang lại nhiều cơ hội học ngoại ngữ.", "die Möglichkeiten", null, null, null, null, "Mọi danh từ đuôi -keit / -heit luôn là giống cái (die)."),
            new("die Verantwortung", "die", "/diː fɛɐ̯ˈʔantvɔʁtʊŋ/", "Nomen (f.)", "Trách nhiệm", "Jeder trägt Verantwortung für seinen eigenen Fortschritt.", "Mỗi người tự chịu trách nhiệm cho sự tiến bộ của mình.", "die Verantwortungen"),
            new("vergleichen", "Verb", "/fɛɐ̯ˈɡlaɪ̯çn̩/", "Verb", "So sánh", "Man sollte verschiedene Lernmethoden miteinander vergleichen.", "Nên so sánh các phương pháp học khác nhau với nhau.", null, "er vergleicht", "er verglich", "er hat verglichen", "vergleichen mit (+Dat)"),
            new("der Fortschritt", "der", "/deːɐ̯ ˈfɔʁtʃʁɪt/", "Nomen (m.)", "Sự tiến bộ, bước tiến", "Nach einem Monat siehst du deutliche Fortschritte.", "Sau một tháng bạn sẽ thấy những tiến bộ rõ rệt.", "die Fortschritte"),
            new("unterstützen", "Verb", "/ˌʊntɐˈʃtʏtsn̩/", "Verb", "Hỗ trợ, ủng hộ", "Unsere Lerngruppe unterstützt sich gegenseitig jeden Tag.", "Nhóm học của chúng tôi hỗ trợ lẫn nhau mỗi ngày.", null, "er unterstützt", "er unterstützte", "er hat unterstützt", "+ Akkusativ"),
            new("zuverlässig", "Adj", "/ˈtsuːfɛɐ̯ˌlɛsɪç/", "Adjektiv", "Đáng tin cậy, chắc chắn", "Ein zuverlässiger Lernplan hilft dir beim Durchhalten.", "Một kế hoạch học đáng tin cậy giúp bạn bền bỉ.")
        }),

        BuildDeck("Tiếng Đức B2 — Trung Cao cấp & Công việc Goethe B2", "Từ vựng tranh luận, thuyết trình, môi trường làm việc chuyên nghiệp và du học nghề/đại học Đức.", "B2", "Goethe B2", "#ea580c", new DeWord[]
        {
            new("die Herausforderung", "die", "/diː hɛˈʁaʊ̯sfɔʁdəʁʊŋ/", "Nomen (f.)", "Thử thách, thách thức", "Vier Sprachen gleichzeitig zu lernen ist eine spannende Herausforderung.", "Học cùng lúc bốn ngôn ngữ là một thử thách đầy hứng thú.", "die Herausforderungen"),
            new("die Voraussetzung", "die", "/diː foˈʁaʊ̯szɛtsʊŋ/", "Nomen (f.)", "Điều kiện tiên quyết", "Gute Deutschkenntnisse sind Voraussetzung für das Studium.", "Kiến thức tiếng Đức tốt là điều kiện tiên quyết để du học.", "die Voraussetzungen"),
            new("überzeugen", "Verb", "/yːbɐˈtsɔɪ̯ɡn̩/", "Verb", "Thuyết phục", "Seine Argumente haben die ganze Gruppe überzeugt.", "Lập luận của anh ấy đã thuyết phục cả nhóm.", null, "er überzeugt", "er überzeugte", "er hat überzeugt", "jdn von (+Dat) überzeugen"),
            new("nachhaltig", "Adj", "/ˈnaːxhaltɪç/", "Adjektiv", "Bền vững, lâu dài", "Tägliches Wiederholen führt zu nachhaltigem Lernerfolg.", "Ôn tập mỗi ngày mang lại thành công học tập bền vững."),
            new("der Zusammenhang", "der", "/deːɐ̯ tsuˈzamənhaŋ/", "Nomen (m.)", "Mối liên hệ, ngữ cảnh", "Neue Wörter merkt man sich am besten im Zusammenhang.", "Từ mới dễ nhớ nhất khi đặt trong ngữ cảnh.", "die Zusammenhänge"),
            new("beeinflussen", "Verb", "/bəˈʔaɪ̯nflʊsn̩/", "Verb", "Ảnh hưởng, tác động đến", "Gute Gewohnheiten beeinflussen unsere Produktivität stark.", "Thói quen tốt tác động mạnh mẽ tới năng suất của chúng ta.", null, "er beeinflusst", "er beeinflusste", "er hat beeinflusst", "+ Akkusativ"),
            new("die Zusammenarbeit", "die", "/diː tsuˈzamənʔaʁbaɪ̯t/", "Nomen (f.)", "Sự hợp tác, cộng tác", "Vielen Dank für die hervorragende Zusammenarbeit im Team!", "Cảm ơn rất nhiều vì sự hợp tác tuyệt vời trong nhóm!", "(không số nhiều)"),
            new("ausführlich", "Adj", "/ˈaʊ̯sfyːɐ̯lɪç/", "Adjektiv", "Chi tiết, cặn kẽ, đầy đủ", "Das Wörterbuch bietet ausführliche Beispiele zu jedem Wort.", "Từ điển cung cấp các ví dụ chi tiết cho mỗi từ."),
            new("sich auswirken", "Verb", "/zɪç ˈaʊ̯svɪʁkn̩/", "Verb (trennbar)", "Gây tác động, ảnh hưởng tới", "Regelmäßiges Hörtraining wirkt sich positiv auf die Aussprache aus.", "Luyện nghe đều đặn tác động tích cực đến phát âm.", null, "es wirkt sich aus", "es wirkte sich aus", "es hat sich ausgewirkt", "sich auswirken auf (+Akk)"),
            new("die Kompetenz", "die", "/diː kɔmpəˈtɛnts/", "Nomen (f.)", "Năng lực chuyên môn", "Interkulturelle Kompetenz wird immer wichtiger.", "Năng lực liên văn hóa ngày càng trở nên quan trọng.", "die Kompetenzen")
        }),

        BuildDeck("Tiếng Đức C1 — Học thuật & Đại học Goethe C1", "Từ vựng nghiên cứu học thuật, báo chí nghiêm túc và lập luận sắc bén chuẩn C1 / TestDaF.", "C1", "Goethe C1", "#c2410c", new DeWord[]
        {
            new("die Erkenntnis", "die", "/diː ɛɐ̯ˈkɛntnɪs/", "Nomen (f.)", "Nhận thức sâu sắc, phát hiện khoa học", "Diese Studie liefert wertvolle Erkenntnisse über das Gedächtnis.", "Nghiên cứu này mang lại những phát hiện quý giá về trí nhớ.", "die Erkenntnisse"),
            new("gewährleisten", "Verb", "/ɡəˈvɛːɐ̯laɪ̯stn̩/", "Verb", "Đảm bảo, bảo chứng", "Ein strukturierter Lehrplan gewährleistet kontinuierlichen Erfolg.", "Lộ trình có cấu trúc đảm bảo thành công liên tục.", null, "er gewährleistet", "er gewährleistete", "er hat gewährleistet", "+ Akkusativ"),
            new("die Wechselwirkung", "die", "/diː ˈvɛksl̩vɪʁkʊŋ/", "Nomen (f.)", "Sự tương tác qua lại", "Es besteht eine enge Wechselwirkung zwischen Hören und Sprechen.", "Có sự tương tác chặt chẽ giữa kỹ năng nghe và nói.", "die Wechselwirkungen"),
            new("differenziert", "Adj", "/dɪfəʁɛnˈtsiːɐ̯t/", "Adjektiv", "Tinh tế, phân tích đa chiều, sắc nét", "Sie gab eine sehr differenzierte Bewertung des Artikels ab.", "Cô ấy đưa ra đánh giá rất đa chiều về bài báo."),
            new("hinterfragen", "Verb", "/hɪntɐˈfʁaːɡn̩/", "Verb", "Đặt câu hỏi phản biện, xem xét lại", "Kritisches Denken bedeutet, Annahmen ständig zu hinterfragen.", "Tư duy phản biện nghĩa là luôn đặt câu hỏi lại các giả định.", null, "er hinterfragt", "er hinterfragte", "er hat hinterfragt", "+ Akkusativ"),
            new("die Tragweite", "die", "/diː ˈtʁaːkvaɪ̯tə/", "Nomen (f.)", "Tầm ảnh hưởng sâu rộng, mức độ nghiêm trọng", "Erst später erkannten wir die volle Tragweite dieser Reform.", "Mãi sau này chúng tôi mới nhận ra tầm ảnh hưởng đầy đủ của cải cách đó.", "(ít dùng số nhiều)"),
            new("maßgeblich", "Adj", "/ˈmaːsɡeːplɪç/", "Adjektiv", "Mang tính quyết định, then chốt", "Tägliche Disziplin trägt maßgeblich zum Spracherwerb bei.", "Kỷ luật hằng ngày đóng góp then chốt vào việc tiếp thu ngôn ngữ."),
            new("veranschaulichen", "Verb", "/fɛɐ̯ˈʔanʃaʊ̯lɪçn̩/", "Verb", "Minh họa trực quan, làm sáng tỏ", "Die Grafik veranschaulicht die Vergessenskurve sehr klar.", "Biểu đồ minh họa đường cong lãng quên rất rõ ràng.", null, "er veranschaulicht", "er veranschaulichte", "er hat veranschaulicht", "+ Akkusativ"),
            new("der Stellenwert", "der", "/deːɐ̯ ˈʃtɛlənveːɐ̯t/", "Nomen (m.)", "Vị thế, tầm quan trọng", "Mehrsprachigkeit hat heute einen hohen Stellenwert.", "Khả năng đa ngôn ngữ ngày nay có vị thế rất cao.", "die Stellenwerte"),
            new("unabdingbar", "Adj", "/ʊnʔapˈdɪŋbaːɐ̯/", "Adjektiv", "Không thể thiếu, tối cần thiết", "Aktives Sprechen ist für echtes Sprachgefühl unabdingbar.", "Nói chủ động là điều không thể thiếu để có cảm giác ngôn ngữ thực thụ.")
        }),

        BuildDeck("Tiếng Đức C2 — Tinh hoa & Bản xứ Goethe C2", "Ngôn ngữ bậc thầy C2: sắc thái văn chương, triết học, hùng biện và các khái niệm tinh tế tiếng Đức.", "C2", "Goethe C2", "#9a3412", new DeWord[]
        {
            new("der Zeitgeist", "der", "/deːɐ̯ ˈtsaɪ̯tɡaɪ̯st/", "Nomen (m.)", "Tinh thần thời đại", "Das Werk spiegelt den Zeitgeist des 21. Jahrhunderts wider.", "Tác phẩm phản ánh tinh thần thời đại thế kỷ 21.", "(ít dùng số nhiều)"),
            new("die Beharrlichkeit", "die", "/diː bəˈhaʁlɪçkaɪ̯t/", "Nomen (f.)", "Sự kiên trì bền bỉ phi thường", "Nur durch Beharrlichkeit erreicht man das C2-Niveau.", "Chỉ bằng sự kiên trì bền bỉ mới chạm tới trình độ C2.", "(không số nhiều)"),
            new("unverkennbar", "Adj", "/ʊnfɛɐ̯ˈkɛnbaːɐ̯/", "Adjektiv", "Không thể nhầm lẫn, rõ mồn một", "Sein literarischer Stil ist absolut unverkennbar.", "Phong cách văn chương của ông ấy hoàn toàn không thể nhầm lẫn."),
            new("die Nuance", "die", "/diː nyˈɑ̃ːsə/", "Nomen (f.)", "Sắc thái tinh vi", "Auf C2-Niveau versteht man selbst feinste ironische Nuancen.", "Ở trình độ C2 bạn hiểu được cả những sắc thái châm biếm tinh vi nhất.", "die Nuancen"),
            new("einhergehen", "Verb", "/aɪ̯nˈheːɐ̯ɡeːən/", "Verb (trennbar)", "Đi kèm với, song hành với", "Technologischer Wandel geht oft mit neuen Lernformen einher.", "Biến đổi công nghệ thường song hành cùng các hình thức học mới.", null, "es geht einher", "es ging einher", "es ist einhergegangen", "einhergehen mit (+Dat)"),
            new("die Scharfsinnigkeit", "die", "/diː ˈʃaʁfzɪnɪçkaɪ̯t/", "Nomen (f.)", "Sự sắc sảo, trí tuệ nhạy bén", "Ihre Scharfsinnigkeit beeindruckte das gesamte Fachpublikum.", "Sự sắc sảo của cô ấy gây ấn tượng với toàn bộ giới chuyên môn.", "(không số nhiều)"),
            new("wegweisend", "Adj", "/ˈveːkvaɪ̯zn̩t/", "Adjektiv", "Mở đường, tiên phong định hướng", "Die wegweisende Forschung veränderte die moderne Linguistik.", "Nghiên cứu tiên phong đó đã thay đổi ngôn ngữ học hiện đại."),
            new("sich vergegenwärtigen", "Verb", "/zɪç fɛɐ̯ˌɡeːɡn̩ˈvɛʁtɪɡn̩/", "Verb", "Hình dung rõ ràng, nhận thức tường tận", "Man muss sich die kulturellen Wurzeln der Sprache vergegenwärtigen.", "Cần nhận thức tường tận cội nguồn văn hóa của ngôn ngữ.", null, "er vergegenwärtigt", "er vergegenwärtigte", "er hat vergegenwärtigt", "+ Akkusativ"),
            new("die Vielschichtigkeit", "die", "/diː ˈfiːlʃɪçtɪçkaɪ̯t/", "Nomen (f.)", "Tính đa tầng, sự phức tạp nhiều lớp nghĩa", "Die Vielschichtigkeit der deutschen Grammatik fasziniert ihn.", "Tính đa tầng của ngữ pháp tiếng Đức làm anh ấy say mê.", "(không số nhiều)"),
            new("unermüdlich", "Adj", "/ʊnʔɛɐ̯ˈmyːtlɪç/", "Adjektiv", "Không biết mệt mỏi, miệt mài", "Ihr unermüdlicher Einsatz brachte die Lerngruppe an die Spitze.", "Nỗ lực không mệt mỏi của cô ấy đưa nhóm học lên top đầu.")
        })
    };

    private static VocabularyDeck BuildDeck(string title, string desc, string level, string category, string color, DeWord[] words)
    {
        var deck = new VocabularyDeck
        {
            Title = title,
            Description = desc,
            LanguageCode = "de",
            Category = category,
            LevelTag = level,
            Visibility = DeckVisibility.Official,
            TagsCsv = $"Deutsch,{level},Goethe,DerDieDas,Examples",
            AuthorName = "DVocab Official",
            CoverColor = color,
            CloneCount = 55 + level[1] % 5 * 17
        };

        for (int i = 0; i < words.Length; i++)
        {
            var w = words[i];
            deck.Items.Add(new VocabularyItem
            {
                DeckId = deck.Id,
                OrderIndex = i,
                Word = w.Word,
                SecondaryScript = w.Article,
                Phonetic = w.Ipa,
                PartOfSpeech = w.Pos,
                LevelTag = level,
                MeaningVi = w.MeaningVi,
                Mnemonic = w.Mnemonic,
                ExamplesJson = J(new[] { new VocabExampleDto { Sentence = w.Example, Reading = "", TranslationVi = w.ExampleVi } }),
                LanguageMetaJson = J(new LanguageMetaDto
                {
                    Article = w.Article is "der" or "die" or "das" ? w.Article : null,
                    Plural = w.Plural,
                    VerbPrasens = w.Prasens,
                    VerbPrateritum = w.Prateritum,
                    VerbPerfekt = w.Perfekt,
                    CaseGov = w.CaseGov
                })
            });
        }
        return deck;
    }
}
