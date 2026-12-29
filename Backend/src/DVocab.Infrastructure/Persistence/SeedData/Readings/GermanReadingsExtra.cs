using DVocab.Application.DTOs;
using DVocab.Domain.Entities;

namespace DVocab.Infrastructure.Persistence.SeedData.Readings;

public static class GermanReadingsExtra
{
    public static List<ReadingPassage> Build() => new()
    {
        // ==================== GERMAN A1 (#2 & #3) ====================
        ReadingCatalog.Build(
            "de", "A1", "Gọi bữa sáng tại tiệm bánh Bäckerei",
            "Am Morgen in der Bäckerei",
            "Verkäuferin: Guten Morgen! Was darf es heute sein?\n\nMinh: Guten Morgen! Ich möchte bitte zwei Vollkornbrötchen und eine warme Brezel. Haben Sie auch Apfelkuchen?\n\nVerkäuferin: Ja, der Apfelkuchen ist ganz frisch aus dem Ofen! Möchten Sie ein Stück zum Mitnehmen oder hier essen?\n\nMinh: Ein Stück zum Mitnehmen, bitte, und einen kleinen Kaffee mit Milch. Wie viel kostet alles zusammen?\n\nVerkäuferin: Das macht zusammen 7,80 Euro. Möchten Sie bar oder mit Karte bezahlen?",
            "",
            "Nhân viên bán hàng: Chào buổi sáng! Hôm nay bạn muốn dùng gì?\n\nMinh: Chào buổi sáng! Cho mình hai ổ bánh mì nhỏ nguyên cám và một bánh quy xoắn Brezel nóng. Ở đây có bánh táo không ạ?\n\nNhân viên: Có ạ, bánh táo vừa mới ra lò còn nóng hổi! Bạn muốn lấy một miếng mang đi hay ăn tại chỗ?\n\nMinh: Cho mình một miếng mang đi và một ly cà phê sữa nhỏ nhé. Tổng cộng hết bao nhiêu tiền ạ?\n\nNhân viên: Tổng cộng hết 7,80 Euro ạ. Bạn muốn thanh toán tiền mặt hay bằng thẻ?",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Bäckerei", Phonetic = "/bɛkəˈʁaɪ̯/", MeaningVi = "Tiệm bánh mì (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "Vollkornbrötchen", Phonetic = "/ˈfɔlkɔʁnˌbʁøːtçən/", MeaningVi = "Bánh mì nhỏ nguyên cám", PartOfSpeech = "Nomen (n.)" },
                new ReadingGlossaryEntryDto { Word = "Brezel", Phonetic = "/ˈbʁeːtsl̩/", MeaningVi = "Bánh mì xoắn kiểu Đức (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "frisch", Phonetic = "/fʁɪʃ/", MeaningVi = "Tươi mới, vừa ra lò", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "zum Mitnehmen", Phonetic = "/tsʊm ˈmɪtneːmən/", MeaningVi = "Mang đi (takeaway)", PartOfSpeech = "Ausdruck" },
                new ReadingGlossaryEntryDto { Word = "bar", Phonetic = "/baːɐ̯/", MeaningVi = "Bằng tiền mặt", PartOfSpeech = "Adverb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-a1b-1", Question = "Was kauft Minh in der Bäckerei?", Options = new() { "Nur einen Tee", "Zwei Vollkornbrötchen, eine Brezel, Apfelkuchen und Kaffee", "Brot und Käse", "Drei Stück Schokoladenkuchen" }, CorrectIndex = 1, ExplanationVi = "Minh gọi 2 bánh mì nguyên cám, 1 Brezel, 1 miếng bánh táo và 1 cà phê sữa nhỏ." },
                new ReadingQuestionDto { Id = "de-a1b-2", Question = "Wo möchte Minh den Apfelkuchen essen?", Options = new() { "In der Bäckerei", "Er nimmt ihn mit (zum Mitnehmen)", "Im Zug", "Er kauft keinen Kuchen" }, CorrectIndex = 1, ExplanationVi = "Minh nói: 'Ein Stück zum Mitnehmen, bitte'." },
                new ReadingQuestionDto { Id = "de-a1b-3", Question = "Wie viel kostet alles zusammen?", Options = new() { "5,20 Euro", "7,80 Euro", "9,50 Euro", "12,00 Euro" }, CorrectIndex = 1, ExplanationVi = "Nhân viên báo: 'Das macht zusammen 7,80 Euro'." }
            }),

        ReadingCatalog.Build(
            "de", "A1", "Tin nhắn WhatsApp mời sinh nhật cuối tuần",
            "WhatsApp-Einladung: Geburtstagsparty im Park",
            "Hallo liebe Freunde!\n\nAm Samstag habe ich Geburtstag und möchte mit euch im Stadtpark feiern! Wir treffen uns ab 15:00 Uhr neben dem großen See. Bei schönem Wetter sitzen wir auf der Wiese und grillen zusammen.\n\nIch bringe Würstchen, Brot, Salat und kalte Getränke mit. Wenn ihr möchtet, könnt ihr gern eine Gitarre oder ein kleines Spiel mitbringen—aber Geschenke sind wirklich nicht nötig!\n\nFalls es am Samstag regnet, feiern wir einfach bei mir zu Hause in der Mozartstraße 12. Gebt mir bitte bis Donnerstag kurz Bescheid!\nEuer Lukas",
            "",
            "Chào các bạn thân mến!\n\nThứ Bảy này là sinh nhật mình và mình muốn tổ chức cùng mọi người ở công viên thành phố! Tụi mình gặp nhau từ 15:00 cạnh hồ lớn nhé. Nếu trời đẹp chúng ta sẽ ngồi trên bãi cỏ nướng thịt cùng nhau.\n\nMình sẽ mang xúc xích, bánh mì, salad và đồ uống lạnh. Nếu muốn, các bạn có thể mang thêm đàn guitar hoặc trò chơi nhỏ — nhưng thật sự không cần quà cáp gì đâu nhé!\n\nNếu thứ Bảy trời mưa, tụi mình sẽ tổ chức ngay tại nhà mình ở số 12 đường Mozart. Nhắn lại cho mình trước thứ Năm nhé!\nThân mến, Lukas",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Einladung", Phonetic = "/ˈaɪ̯nlaːdʊŋ/", MeaningVi = "Lời mời, thiệp mời (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "feiern", Phonetic = "/ˈfaɪ̯ɐn/", MeaningVi = "Tổ chức tiệc, ăn mừng", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "Wiese", Phonetic = "/ˈviːzə/", MeaningVi = "Bãi cỏ (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "Geschenke", Phonetic = "/ɡəˈʃɛŋkə/", MeaningVi = "Quà tặng (số nhiều)", PartOfSpeech = "Nomen (Pl.)" },
                new ReadingGlossaryEntryDto { Word = "Falls", Phonetic = "/fals/", MeaningVi = "Trong trường hợp, nếu như", PartOfSpeech = "Konjunktion" },
                new ReadingGlossaryEntryDto { Word = "Bescheid", Phonetic = "/bəˈʃaɪ̯t/", MeaningVi = "Tin báo, phản hồi (Bescheid geben)", PartOfSpeech = "Nomen (m.)" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-a1c-1", Question = "Wo findet die Party statt, wenn das Wetter schön ist?", Options = new() { "Im Restaurant", "Im Stadtpark neben dem großen See", "In der Schule", "Im Schwimmbad" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: 'im Stadtpark feiern! Wir treffen uns ab 15:00 Uhr neben dem großen See'." },
                new ReadingQuestionDto { Id = "de-a1c-2", Question = "Was passiert, wenn es am Samstag regnet?", Options = new() { "Die Party fällt aus", "Sie feiern bei Lukas zu Hause in der Mozartstraße 12", "Sie gehen ins Kino", "Die Party ist am Sonntag" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: 'Falls es am Samstag regnet, feiern wir einfach bei mir zu Hause in der Mozartstraße 12'." },
                new ReadingQuestionDto { Id = "de-a1c-3", Question = "Bis wann sollen die Freunde Lukas antworten?", Options = new() { "Bis Montag", "Bis Donnerstag", "Bis Samstagabend", "Gar nicht" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: 'Gebt mir bitte bis Donnerstag kurz Bescheid!'." }
            }),

        // ==================== GERMAN A2 (#2 & #3) ====================
        ReadingCatalog.Build(
            "de", "A2", "Hướng dẫn thủ tục đăng ký tạm trú (Anmeldung)",
            "Neu in Deutschland: So funktioniert die Anmeldung beim Bürgeramt",
            "Wenn man nach Deutschland umzieht und eine neue Wohnung mietet, muss man sich innerhalb von zwei Wochen beim Bürgeramt anmelden. Diese offizielle Anmeldung ist sehr wichtig, weil man die Meldebestätigung später für ein Bankkonto, den Handyvertrag und die Steuer-ID braucht.\n\nZuerst bucht man online einen Termin auf der Webseite der Stadt. Zum Termin muss man zwei Dokumente mitbringen: den gültigen Reisepass und die sogenannte Wohnungsgeberbestätigung, die der Vermieter unterschreiben muss.\n\nDer Termin selbst dauert meistens nur zehn Minuten und ist kostenlos. Danach bekommt man das Dokument sofort ausgedruckt in die Hand.",
            "",
            "Khi chuyển đến Đức và thuê căn hộ mới, bạn bắt buộc phải đăng ký địa chỉ tạm trú (Anmeldung) tại Văn phòng Công dân (Bürgeramt) trong vòng hai tuần. Thủ tục chính thức này cực kỳ quan trọng vì sau đó bạn cần giấy xác nhận cư trú để mở tài khoản ngân hàng, làm hợp đồng điện thoại và nhận mã số thuế.\n\nĐầu tiên bạn đặt lịch hẹn trực tuyến trên trang web của thành phố. Khi đi hẹn cần mang theo 2 giấy tờ: hộ chiếu còn hạn và giấy xác nhận của chủ nhà (Wohnungsgeberbestätigung) có chữ ký của người cho thuê.\n\nBuổi hẹn thực tế thường chỉ mất 10 phút và hoàn toàn miễn phí. Sau đó bạn sẽ nhận ngay bản giấy in trực tiếp tại chỗ.",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "umzieht", Phonetic = "/ˈʊmtsiːt/", MeaningVi = "Chuyển nhà, chuyển đến sống", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "innerhalb", Phonetic = "/ˈɪnɐhalp/", MeaningVi = "Trong vòng (thời gian)", PartOfSpeech = "Präposition" },
                new ReadingGlossaryEntryDto { Word = "Bürgeramt", Phonetic = "/ˈbʏʁɡɐˌʔamt/", MeaningVi = "Văn phòng hành chính công dân (das)", PartOfSpeech = "Nomen (n.)" },
                new ReadingGlossaryEntryDto { Word = "gültigen", Phonetic = "/ˈɡʏltɪɡn̩/", MeaningVi = "Còn hiệu lực, hợp lệ", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "Vermieter", Phonetic = "/fɛɐ̯ˈmiːtɐ/", MeaningVi = "Chủ nhà cho thuê (der)", PartOfSpeech = "Nomen (m.)" },
                new ReadingGlossaryEntryDto { Word = "kostenlos", Phonetic = "/ˈkɔstn̩loːs/", MeaningVi = "Miễn phí", PartOfSpeech = "Adjektiv" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-a2b-1", Question = "Wie viel Zeit hat man nach dem Einzug für die Anmeldung?", Options = new() { "Zwei Tage", "Zwei Wochen", "Zwei Monate", "Ein halbes Jahr" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: 'muss man sich innerhalb von zwei Wochen beim Bürgeramt anmelden'." },
                new ReadingQuestionDto { Id = "de-a2b-2", Question = "Welche zwei Dokumente muss man zum Termin mitbringen?", Options = new() { "Führerschein und Studentenausweis", "Gültigen Reisepass und Wohnungsgeberbestätigung vom Vermieter", "Krankenkassenkarte und Zugticket", "Nur eine Stromrechnung" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'den gültigen Reisepass und die sogenannte Wohnungsgeberbestätigung'." },
                new ReadingQuestionDto { Id = "de-a2b-3", Question = "Wie viel kostet die Anmeldung beim Bürgeramt?", Options = new() { "10 Euro", "25 Euro", "Sie ist kostenlos", "50 Euro" }, CorrectIndex = 2, ExplanationVi = "Đoạn 3: 'dauert meistens nur zehn Minuten und ist kostenlos'." }
            }),

        ReadingCatalog.Build(
            "de", "A2", "Thông báo Trung tâm Thể thao & Khóa học bơi",
            "Willkommen im Sportzentrum Aktiv — Kursangebot für Studierende",
            "Liebe Sportbegeisterte,\n\nim neuen Semester bietet das Sportzentrum Aktiv wieder über zwanzig verschiedene Kurse an—von Yoga über Badminton bis hin zum Schwimmkurs für Anfänger. Studierende zahlen mit gültigem Ausweis einen ermäßigten Beitrag von nur 19 Euro pro Monat.\n\nUnser Fitnessbereich ist täglich von 07:00 bis 22:00 Uhr geöffnet. Jeden Dienstag um 18:00 Uhr gibt es außerdem ein kostenloses Probetraining mit unseren zertifizierten Trainern. Bitte bringen Sie saubere Hallenschuhe und ein Handtuch mit!\n\nDie Anmeldung erfolgt bequem über unsere App oder direkt an der Rezeption.",
            "",
            "Thân gửi những người yêu thể thao,\n\nTrong học kỳ mới, Trung tâm Thể thao Aktiv tiếp tục mở hơn 20 khóa học đa dạng — từ Yoga, cầu lông cho đến lớp bơi cho người mới bắt đầu. Sinh viên có thẻ hợp lệ được hưởng mức phí ưu đãi chỉ 19 Euro mỗi tháng.\n\nKhu phòng gym mở cửa hằng ngày từ 07:00 đến 22:00. Ngoài ra, 18:00 mỗi thứ Ba đều có buổi tập thử miễn phí cùng huấn luyện viên có chứng chỉ. Vui lòng mang theo giày thể thao sạch dùng trong nhà và khăn tắm!\n\nBạn có thể đăng ký tiện lợi qua ứng dụng hoặc trực tiếp tại quầy lễ tân.",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Anfänger", Phonetic = "/ˈanfɛŋɐ/", MeaningVi = "Người mới bắt đầu (der)", PartOfSpeech = "Nomen (m.)" },
                new ReadingGlossaryEntryDto { Word = "ermäßigten", Phonetic = "/ɛɐ̯ˈmɛːsɪçtn̩/", MeaningVi = "Được giảm giá, ưu đãi", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "Beitrag", Phonetic = "/ˈbaɪ̯tʁaːk/", MeaningVi = "Lệ phí hội viên (der)", PartOfSpeech = "Nomen (m.)" },
                new ReadingGlossaryEntryDto { Word = "Probetraining", Phonetic = "/ˈpʁoːbəˌtʁɛːnɪŋ/", MeaningVi = "Buổi tập thử (das)", PartOfSpeech = "Nomen (n.)" },
                new ReadingGlossaryEntryDto { Word = "Hallenschuhe", Phonetic = "/ˈhalənˌʃuːə/", MeaningVi = "Giày thể thao trong nhà", PartOfSpeech = "Nomen (Pl.)" },
                new ReadingGlossaryEntryDto { Word = "Handtuch", Phonetic = "/ˈhantuːx/", MeaningVi = "Khăn tắm / khăn lau (das)", PartOfSpeech = "Nomen (n.)" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-a2c-1", Question = "Wie hoch ist der monatliche Beitrag für Studierende?", Options = new() { "10 Euro", "19 Euro", "22 Euro", "35 Euro" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: 'einen ermäßigten Beitrag von nur 19 Euro pro Monat'." },
                new ReadingQuestionDto { Id = "de-a2c-2", Question = "Wann findet das kostenlose Probetraining statt?", Options = new() { "Jeden Montag um 07:00 Uhr", "Jeden Dienstag um 18:00 Uhr", "Nur am Sonntag", "Jeden Freitag um 22:00 Uhr" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'Jeden Dienstag um 18:00 Uhr gibt es außerdem ein kostenloses Probetraining'." },
                new ReadingQuestionDto { Id = "de-a2c-3", Question = "Was sollen Besucher zum Training mitbringen?", Options = new() { "Einen eigenen Ball", "Saubere Hallenschuhe und ein Handtuch", "Ein Fahrrad", "Bargeld" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'Bitte bringen Sie saubere Hallenschuhe und ein Handtuch mit!'." }
            }),

        // ==================== GERMAN B1 (#2 & #3) ====================
        ReadingCatalog.Build(
            "de", "B1", "Nội quy chung cư Đức: Giờ yên tĩnh (Ruhezeit)",
            "Hausordnung verstehen: Warum Sonntag in Deutschland besonders ruhig ist",
            "Wer in Deutschland eine Wohnung mietet, unterschreibt zusammen mit dem Mietvertrag meistens auch eine sogenannte Hausordnung. Darin stehen klare Regeln für das friedliche Zusammenleben aller Nachbarn im Gebäude.\n\nBesonders wichtig ist die Nachtruhe zwischen 22:00 Uhr und 06:00 Uhr sowie die gesetzliche Sonntagsruhe. Am Sonntag darf man weder staubsaugen noch bohren oder Glasflaschen in den Straßenkontainer werfen. Auch wenn man eine kleine Feier plant, sollte man die Nachbarn einige Tage vorher mit einem freundlichen Zettel im Treppenhaus informieren.\n\nManche Neuankömmlinge empfinden diese Vorschriften anfangs als streng, doch genau diese Rücksichtnahme sorgt dafür, dass man sich nach einer anstrengenden Arbeitswoche wirklich erholen kann.",
            "",
            "Ai thuê căn hộ tại Đức thường sẽ ký kèm hợp đồng thuê một bản Nội quy tòa nhà (Hausordnung). Trong đó quy định rõ ràng các nguyên tắc để tất cả hàng xóm chung sống hòa thuận trong tòa nhà.\n\nĐặc biệt quan trọng là giờ yên tĩnh ban đêm từ 22:00 đến 06:00 sáng cùng ngày nghỉ yên tĩnh Chủ nhật theo luật. Vào Chủ nhật, bạn không được hút bụi, khoan tường hay ném chai thủy tinh vào thùng tái chế ngoài phố. Ngay cả khi định tổ chức tiệc nhỏ, bạn cũng nên báo trước cho hàng xóm vài ngày bằng một tờ giấy lịch sự dán ở cầu thang.\n\nMột số người mới sang ban đầu thấy quy định này hơi nghiêm khắc, nhưng chính sự tôn trọng lẫn nhau ấy đảm bảo mọi người thực sự được nghỉ ngơi sau một tuần làm việc căng thẳng.",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Hausordnung", Phonetic = "/ˈhaʊ̯sˌʔɔʁdnʊŋ/", MeaningVi = "Nội quy tòa nhà chung cư (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "Nachtruhe", Phonetic = "/ˈnaxtˌʁuːə/", MeaningVi = "Giờ yên tĩnh ban đêm (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "bohren", Phonetic = "/ˈboːʁən/", MeaningVi = "Khoan tường", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "Treppenhaus", Phonetic = "/ˈtʁɛpn̩ˌhaʊ̯s/", MeaningVi = "Khu cầu thang chung cư (das)", PartOfSpeech = "Nomen (n.)" },
                new ReadingGlossaryEntryDto { Word = "Vorschriften", Phonetic = "/ˈfoːɐ̯ʃʁɪftn̩/", MeaningVi = "Các quy định, điều lệ", PartOfSpeech = "Nomen (Pl.)" },
                new ReadingGlossaryEntryDto { Word = "Rücksichtnahme", Phonetic = "/ˈʁʏkzɪçtˌnaːmə/", MeaningVi = "Sự tôn trọng, để ý tới người khác", PartOfSpeech = "Nomen (f.)" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-b1b-1", Question = "Was ist am Sonntag in Deutschland laut Hausordnung normalerweise verboten?", Options = new() { "Spazieren gehen", "Staubsaugen, bohren und Glasflaschen laut einwerfen", "Kochen in der Küche", "Bücher lesen" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'Am Sonntag darf man weder staubsaugen noch bohren oder Glasflaschen in den Straßenkontainer werfen'." },
                new ReadingQuestionDto { Id = "de-b1b-2", Question = "Wie sollte man sich verhalten, wenn man eine kleine Feier plant?", Options = new() { "Niemandem etwas sagen", "Die Nachbarn rechtzeitig mit einem freundlichen Zettel im Treppenhaus informieren", "Erst um Mitternacht beginnen", "Die Polizei anrufen" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'die Nachbarn einige Tage vorher mit einem freundlichen Zettel im Treppenhaus informieren'." },
                new ReadingQuestionDto { Id = "de-b1b-3", Question = "Welchen Vorteil sieht der Text in diesen Regeln?", Options = new() { "Die Miete wird billiger", "Alle Bewohner können sich nach einer anstrengenden Woche gut erholen", "Man braucht keinen Mietvertrag", "Geschäfte öffnen rund um die Uhr" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: 'sorgt dafür, dass man sich nach einer anstrengenden Arbeitswoche wirklich erholen kann'." }
            }),

        ReadingCatalog.Build(
            "de", "B1", "Email khiếu nại & Chăm sóc khách hàng (Goethe B1)",
            "Reklamation: Verspätete Lieferung eines Online-Bestellpakets",
            "Sehr geehrte Damen und Herren,\n\nam 4. Mai habe ich in Ihrem Online-Shop unter der Bestellnummer #DE-88412 einen ergonomischen Bürostuhl bestellt. Auf Ihrer Webseite stand ausdrücklich, dass die Lieferung innerhalb von drei Werktagen erfolgt.\n\nLeider warte ich nun bereits seit fast zwei Wochen vergeblich auf das Paket, obwohl der Betrag von 249 Euro sofort von meinem Konto abgebucht wurde. Auf meine erste Anfrage per Kontaktformular habe ich bislang keine Rückmeldung erhalten.\n\nIch bitte Sie daher freundlich, mir bis spätestens Freitag einen verbindlichen Liefertermin zu nennen. Sollte das Paket bis dahin nicht versandt worden sein, möchte ich die Bestellung stornieren und um eine vollständige Rückerstattung bitten.\nMit freundlichen Grüßen, Tran Quoc Bao",
            "",
            "Kính gửi Quý công ty,\n\nVào ngày 4/5, tôi đã đặt mua một chiếc ghế văn phòng công thái học tại cửa hàng trực tuyến của quý vị theo mã đơn #DE-88412. Trên trang web ghi rõ ràng rằng hàng sẽ được giao trong vòng 3 ngày làm việc.\n\nĐáng tiếc là đến nay tôi đã chờ đợi vô ích gần hai tuần, mặc dù số tiền 249 Euro đã bị trừ ngay lập tức khỏi tài khoản của tôi. Với yêu cầu hỏi thăm lần đầu qua biểu mẫu liên hệ, đến giờ tôi vẫn chưa nhận được phản hồi.\n\nVì vậy tôi lịch sự đề nghị quý vị báo cho tôi ngày giao hàng chắc chắn chậm nhất vào thứ Sáu. Nếu đến lúc đó kiện hàng vẫn chưa được gửi đi, tôi muốn hủy đơn hàng và đề nghị hoàn tiền đầy đủ.\nTrân trọng kính chào, Trần Quốc Bảo",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Reklamation", Phonetic = "/ʁeklamaˈtsi̯oːn/", MeaningVi = "Đơn khiếu nại sản phẩm/dịch vụ (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "ausdrücklich", Phonetic = "/ˈaʊ̯sdʁʏklɪç/", MeaningVi = "Rõ ràng, nhấn mạnh cụ thể", PartOfSpeech = "Adjektiv/Adverb" },
                new ReadingGlossaryEntryDto { Word = "vergeblich", Phonetic = "/fɛɐ̯ˈɡeːplɪç/", MeaningVi = "Vô ích, uổng công", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "Rückmeldung", Phonetic = "/ˈʁʏkˌmɛldʊŋ/", MeaningVi = "Phản hồi, hồi âm (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "stornieren", Phonetic = "/ʃtɔʁˈniːʁən/", MeaningVi = "Hủy đơn hàng / hủy đặt chỗ", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "Rückerstattung", Phonetic = "/ˈʁʏkʔɛɐ̯ˌʃtatʊŋ/", MeaningVi = "Sự hoàn tiền (die)", PartOfSpeech = "Nomen (f.)" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-b1c-1", Question = "Warum schreibt Herr Tran diese Beschwerde-E-Mail?", Options = new() { "Der Stuhl ist kaputt angekommen", "Das bestellte Paket ist trotz Bezahlung seit fast zwei Wochen nicht geliefert worden", "Die Farbe gefällt ihm nicht", "Er möchte zwei weitere Stühle kaufen" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: đã thanh toán 249 Euro nhưng chờ gần 2 tuần vẫn chưa nhận được hàng dù web hứa 3 ngày làm việc." },
                new ReadingQuestionDto { Id = "de-b1c-2", Question = "Was fordert Herr Tran bis spätestens Freitag?", Options = new() { "Einen Rabatt von 10 Prozent", "Einen verbindlichen Liefertermin", "Ein Telefongespräch am Sonntag", "Einen neuen Schreibtisch" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: 'mir bis spätestens Freitag einen verbindlichen Liefertermin zu nennen'." },
                new ReadingQuestionDto { Id = "de-b1c-3", Question = "Was möchte er tun, wenn das Paket bis Freitag nicht verschickt wurde?", Options = new() { "Noch einen Monat warten", "Die Bestellung stornieren und sein Geld zurückerhalten", "Das Paket selbst abholen", "Einen neuen Account anlegen" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: 'die Bestellung stornieren und um eine vollständige Rückerstattung bitten'." }
            }),

        // ==================== GERMAN B2 (#2 & #3) ====================
        ReadingCatalog.Build(
            "de", "B2", "Giao thông & Xã hội: Vé tàu Deutschlandticket",
            "Ein Ticket für das ganze Land: Wie das Deutschlandticket die Mobilität verändert",
            "Früher glich der Kauf einer Fahrkarte in Deutschland einem Tarifdschungel: Jede Region besaß ihren eigenen Verkehrsverbund mit komplizierten Preiszonen. Mit der Einführung des bundesweit gültigen Deutschlandtickets hat sich der öffentliche Nahverkehr grundlegend vereinfacht—mit einem einzigen monatlichen Abonnement lassen sich Regionalzüge, S-Bahnen, U-Bahnen und Busse im gesamten Land nutzen.\n\nVerkehrsstudien zeigen, dass vor allem Berufspendler und Studierende spürbar entlastet werden und häufiger das Auto stehen lassen. Auch Wochenendausflüge in Nachbarstädte sind spontaner geworden, da man nicht mehr stundenlang Fahrpläne und Tarifgrenzen vergleichen muss.\n\nGleichzeitig verweisen Fahrgastverbände auf eine entscheidende Baustelle: Ein attraktiver Preis allein genügt nicht, wenn das Schienennetz überlastet bleibt und Züge im ländlichen Raum zu selten fahren. Deshalb fordern Experten kontinuierliche Investitionen in Pünktlichkeit und Infrastruktur.",
            "",
            "Trước đây việc mua vé tàu xe tại Đức chẳng khác nào lạc vào mê cung biểu giá: mỗi vùng có hiệp hội giao thông riêng với các vùng giá phức tạp. Với sự ra đời của vé toàn quốc Deutschlandticket, giao thông công cộng nội vùng đã được đơn giản hóa tận gốc — chỉ với một gói đăng ký hằng tháng duy nhất, hành khách có thể đi mọi tàu vùng, tàu S-Bahn, tàu điện ngầm U-Bahn và xe buýt trên khắp cả nước.\n\nCác nghiên cứu giao thông cho thấy đặc biệt người đi làm xa và sinh viên được giảm gánh nặng chi phí rõ rệt và thường xuyên để ô tô ở nhà hơn. Những chuyến dã ngoại cuối tuần sang thành phố lân cận cũng trở nên linh hoạt hơn vì không còn phải mất hàng giờ so sánh bảng giá từng vùng.\n\nĐồng thời, các hiệp hội hành khách chỉ ra một vấn đề then chốt: giá vé hấp dẫn thôi là chưa đủ nếu mạng lưới đường sắt vẫn quá tải và tàu ở vùng nông thôn chạy quá thưa. Do đó chuyên gia kêu gọi đầu tư liên tục vào độ đúng giờ và cơ sở hạ tầng.",
            5, 50,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Nahverkehr", Phonetic = "/ˈnaːfɛɐ̯ˌkeːɐ̯/", MeaningVi = "Giao thông công cộng nội vùng (der)", PartOfSpeech = "Nomen (m.)" },
                new ReadingGlossaryEntryDto { Word = "Abonnement", Phonetic = "/abonəˈmɑ̃ː/", MeaningVi = "Gói đăng ký định kỳ hằng tháng (das)", PartOfSpeech = "Nomen (n.)" },
                new ReadingGlossaryEntryDto { Word = "Berufspendler", Phonetic = "/bəˈʁuːfsˌpɛndlɐ/", MeaningVi = "Người đi làm xa hằng ngày", PartOfSpeech = "Nomen (m.)" },
                new ReadingGlossaryEntryDto { Word = "entlastet", Phonetic = "/ɛntˈlastət/", MeaningVi = "Được giảm bớt gánh nặng", PartOfSpeech = "Verb/Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "überlastet", Phonetic = "/yːbɐˈlastət/", MeaningVi = "Bị quá tải", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "Pünktlichkeit", Phonetic = "/ˈpʏŋktlɪçkaɪ̯t/", MeaningVi = "Sự đúng giờ (die)", PartOfSpeech = "Nomen (f.)" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-b2b-1", Question = "Welches Problem hat das Deutschlandticket vor allem gelöst?", Options = new() { "Es ersetzt internationale Flüge", "Es vereinfacht den komplizierten Tarifdschungel mit einem einzigen Abo für ganz Deutschland", "Es macht Autos billiger", "Es gilt nur in Berlin" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: giải quyết tình trạng 'Tarifdschungel' bằng một vé tháng duy nhất dùng toàn quốc." },
                new ReadingQuestionDto { Id = "de-b2b-2", Question = "Wer profitiert laut Verkehrsstudien besonders stark?", Options = new() { "Fluggesellschaften", "Berufspendler und Studierende", "Nur ausländische Touristen", "Taxifahrer" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'dass vor allem Berufspendler und Studierende spürbar entlastet werden'." },
                new ReadingQuestionDto { Id = "de-b2b-3", Question = "Was bemängeln Fahrgastverbände trotz des attraktiven Preises?", Options = new() { "Das überlastete Schienennetz und zu seltene Verbindungen auf dem Land", "Zu viele neue Bahnhöfe", "Dass Busse zu schnell fahren", "Dass das Ticket zu viele Farben hat" }, CorrectIndex = 0, ExplanationVi = "Đoạn 3: 'wenn das Schienennetz überlastet bleibt und Züge im ländlichen Raum zu selten fahren'." }
            }),

        ReadingCatalog.Build(
            "de", "B2", "Thị trường Lao động: Tuần làm việc 4 ngày tại Đức",
            "Die 4-Tage-Woche im Praxistest: Weniger Stunden, gleiche Leistung?",
            "In einem viel beachteten Pilotprojekt haben über vierzig deutsche Unternehmen sechs Monate lang die Vier-Tage-Woche bei vollem Lohnausgleich getestet. Ziel der Untersuchung war es herauszufinden, ob kürzere Arbeitszeiten die Mitarbeiterzufriedenheit steigern können, ohne dass Umsatz oder Qualität darunter leiden.\n\nDie Zwischenbilanz überraschte selbst skeptische Geschäftsführer: Durch den Abbau überflüssiger Meetings, klarere Prioritäten und fokussierte Arbeitsphasen blieben Produktivität und Kundenzufriedenheit stabil oder stiegen sogar leicht an. Gleichzeitig sanken die Krankheitstage deutlich, da die Beschäftigten den zusätzlichen freien Tag aktiv zur Erholung nutzten.\n\nDennoch betonen Arbeitsmarktforscher, dass das Modell nicht pauschal auf jede Branche übertragbar ist—im Gesundheitswesen oder im Schichtbetrieb bleiben feste Präsenzzeiten unverzichtbar.",
            "",
            "Trong một dự án thí điểm thu hút nhiều chú ý, hơn 40 doanh nghiệp Đức đã thử nghiệm tuần làm việc 4 ngày với mức lương giữ nguyên suốt 6 tháng. Mục tiêu nghiên cứu là kiểm chứng liệu rút ngắn thời gian làm việc có nâng cao sự hài lòng của nhân viên mà không làm giảm doanh thu hay chất lượng hay không.\n\nKết quả sơ bộ khiến cả những giám đốc hoài nghi nhất phải bất ngờ: nhờ cắt bỏ các cuộc họp thừa thãi, xác định ưu tiên rõ ràng và các khung giờ làm việc tập trung sâu, năng suất và mức độ hài lòng của khách hàng vẫn ổn định thậm chí tăng nhẹ. Đồng thời, số ngày nghỉ ốm giảm rõ rệt khi nhân viên tận dụng ngày nghỉ thêm để phục hồi sức khỏe.\n\nTuy nhiên các nhà nghiên cứu thị trường lao động nhấn mạnh mô hình này không thể áp dụng rập khuôn cho mọi ngành — trong lĩnh vực y tế hay sản xuất theo ca, thời gian hiện diện cố định vẫn không thể thiếu.",
            5, 50,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Lohnausgleich", Phonetic = "/ˈloːnʔaʊ̯sˌɡlaɪ̯ç/", MeaningVi = "Giữ nguyên mức lương không giảm (der)", PartOfSpeech = "Nomen (m.)" },
                new ReadingGlossaryEntryDto { Word = "skeptische", Phonetic = "/ˈskɛptɪʃə/", MeaningVi = "Hoài nghi, dè dặt", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "überflüssiger", Phonetic = "/ˈyːbɐflʏsɪɡɐ/", MeaningVi = "Thừa thãi, không cần thiết", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "Krankheitstage", Phonetic = "/ˈkʁaŋkhaɪ̯tsˌtaːɡə/", MeaningVi = "Số ngày nghỉ ốm", PartOfSpeech = "Nomen (Pl.)" },
                new ReadingGlossaryEntryDto { Word = "pauschal", Phonetic = "/paʊ̯ˈʃaːl/", MeaningVi = "Một cách chung chung, rập khuôn", PartOfSpeech = "Adverb" },
                new ReadingGlossaryEntryDto { Word = "unverzichtbar", Phonetic = "/ˈʊnfɛɐ̯ˌtsɪçtbaːɐ̯/", MeaningVi = "Không thể thiếu", PartOfSpeech = "Adjektiv" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-b2c-1", Question = "Wie schafften es die getesteten Unternehmen, trotz kürzerer Arbeitszeit produktiv zu bleiben?", Options = new() { "Durch längere Nachtschichten", "Durch weniger überflüssige Meetings, klare Prioritäten und fokussiertes Arbeiten", "Durch Gehaltskürzungen", "Durch Schließung des Kundenservice" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'Durch den Abbau überflüssiger Meetings, klarere Prioritäten und fokussierte Arbeitsphasen'." },
                new ReadingQuestionDto { Id = "de-b2c-2", Question = "Welcher gesundheitliche Effekt wurde während des Projekts beobachtet?", Options = new() { "Die Krankheitstage sanken deutlich", "Mitarbeiter arbeiteten häufiger krank", "Es gab keinen Unterschied", "Die Urlaubstage wurden gestrichen" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2: 'Gleichzeitig sanken die Krankheitstage deutlich'." },
                new ReadingQuestionDto { Id = "de-b2c-3", Question = "Für welche Bereiche ist die 4-Tage-Woche laut Forschern schwer übertragbar?", Options = new() { "Softwareentwicklung", "Gesundheitswesen und Schichtbetrieb", "Werbeagenturen", "Online-Handel" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: 'im Gesundheitswesen oder im Schichtbetrieb bleiben feste Präsenzzeiten unverzichtbar'." }
            }),

        // ==================== GERMAN C1 (#2 & #3) ====================
        ReadingCatalog.Build(
            "de", "C1", "Khoa học Đô thị: Thành phố Bọt biển (Schwammstadt)",
            "Das Prinzip Schwammstadt: Wie Städte sich an den Klimawandel anpassen",
            "Starkregenereignisse einerseits und wochenlange Hitzewellen andererseits stellen europäische Großstädte vor eine doppelte ökologische Belastungsprobe. Da große Teile urbaner Flächen mit Asphalt und Beton versiegelt sind, kann Regenwasser kaum im Boden versickern; stattdessen überlastet es die Kanalisation und verursacht kostspielige Überschwemmungen, während in Trockenphasen wertvolles Wasser fehlt.\n\nEine wegweisende Antwort darauf liefert das Konzept der 'Schwammstadt'. Anstatt Niederschlag möglichst rasch abzuleiten, speichern begrünte Dächer, entsiegelte Parkplätze, unterirdische Zisternen und abgesenkte Grünflächen das Regenwasser direkt vor Ort. In heißen Sommerwochen verdunstet diese gespeicherte Feuchtigkeit langsam und kühlt das städtische Mikroklima auf natürliche Weise um mehrere Grad ab.\n\nStädte wie Berlin und Kopenhagen demonstrieren bereits eindrucksvoll, dass blau-grüne Infrastruktur nicht nur Extremwetter abfedert, sondern zugleich die Aufenthaltsqualität ganzer Wohnviertel nachhaltig aufwertet.",
            "",
            "Một mặt là những trận mưa cực đoan, mặt khác là những đợt nắng nóng kéo dài nhiều tuần đang đặt các đại đô thị châu Âu trước phép thử sinh thái kép. Vì phần lớn bề mặt đô thị bị phủ kín bằng nhựa đường và bê tông, nước mưa hầu như không thể thấm xuống đất; thay vào đó nó làm quá tải hệ thống cống rãnh gây ngập lụt tốn kém, còn trong mùa khô hạn lại thiếu hụt nguồn nước quý giá.\n\nMột lời giải tiên phong cho bài toán này là mô hình 'Thành phố Bọt biển' (Schwammstadt). Thay vì thoát nước mưa thật nhanh đi nơi khác, các mái nhà phủ xanh, bãi đỗ xe lát thấm nước, bể chứa ngầm và công viên trũng giữ nước mưa ngay tại chỗ. Vào những tuần hè oi bức, độ ẩm tích trữ này bay hơi chậm rãi giúp làm mát vi khí hậu đô thị một cách tự nhiên tới vài độ.\n\nCác thành phố như Berlin và Copenhagen đang chứng minh ấn tượng rằng hạ tầng xanh-nước không chỉ giảm sốc thời tiết cực đoan mà còn nâng tầm bền vững chất lượng sống cho cả khu dân cư.",
            6, 60,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Belastungsprobe", Phonetic = "/bəˈlastʊŋsˌpʁoːbə/", MeaningVi = "Phép thử sức chịu đựng (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "versiegelt", Phonetic = "/fɛɐ̯ˈziːɡl̩t/", MeaningVi = "Bị bê tông hóa, bít kín không thấm nước", PartOfSpeech = "Verb/Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "versickern", Phonetic = "/fɛɐ̯ˈzɪkɐn/", MeaningVi = "Thấm dần xuống lòng đất", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "wegweisende", Phonetic = "/ˈveːkvaɪ̯zn̩də/", MeaningVi = "Tiên phong, mở đường", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "verdunstet", Phonetic = "/fɛɐ̯ˈdʊnstət/", MeaningVi = "Bay hơi", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "abfedert", Phonetic = "/ˈapˌfeːdɐt/", MeaningVi = "Giảm chấn, giảm tác động sốc", PartOfSpeech = "Verb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-c1b-1", Question = "Warum führen Starkregen in versiegelten Großstädten häufig zu Überschwemmungen?", Options = new() { "Weil es zu viele Bäume gibt", "Weil Asphalt und Beton verhindern, dass Wasser im Boden versickert", "Weil Dächer zu hoch sind", "Weil Flüsse ausgetrocknet sind" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: mặt đất bị phủ kín bằng nhựa đường và bê tông nên nước không thấm xuống đất được." },
                new ReadingQuestionDto { Id = "de-c1b-2", Question = "Wie hilft das Schwammstadt-Konzept während heißer Sommerwochen?", Options = new() { "Es leitet alles Wasser sofort ins Meer", "Gespeicherte Feuchtigkeit verdunstet und kühlt das Mikroklima ab", "Es schaltet alle Klimaanlagen ein", "Es schließt alle Parks" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'verdunstet diese gespeicherte Feuchtigkeit langsam und kühlt das städtische Mikroklima... ab'." },
                new ReadingQuestionDto { Id = "de-c1b-3", Question = "Welchen Zusatznutzen hat blau-grüne Infrastruktur neben dem Klimaschutz?", Options = new() { "Sie wertet die Lebens- und Aufenthaltsqualität von Wohnvierteln auf", "Sie erhöht den Autoverkehr", "Sie ersetzt Schulen", "Sie verhindert Regen vollständig" }, CorrectIndex = 0, ExplanationVi = "Đoạn 3: 'sondern zugleich die Aufenthaltsqualität ganzer Wohnviertel nachhaltig aufwertet'." }
            }),

        ReadingCatalog.Build(
            "de", "C1", "Xã hội số: Văn hóa Bảo vệ Dữ liệu (Datenschutz)",
            "Datenschutz in Deutschland: Zwischen historischem Bewusstsein und digitaler Innovation",
            "Kaum ein Thema wird in Deutschland mit ähnlich hoher Sensibilität diskutiert wie der Schutz personenbezogener Daten. Für internationale Beobachter wirkt die ausgeprägte Skepsis gegenüber allgegenwärtiger Videoüberwachung oder gläsernen Nutzerprofilen bisweilen überraschend—doch sie wurzelt tief in den historischen Erfahrungen des zwanzigsten Jahrhunderts, als autoritäre Regime private Informationen systematisch zur Kontrolle missbrauchten.\n\nRechtlich verankert ist dieses Grundprinzip im Begriff der 'informationellen Selbstbestimmung': Jeder Bürger soll selbst darüber entscheiden dürfen, wem er welche Daten preisgibt. Mit der Europäischen Datenschutz-Grundverordnung (DSGVO) erhielt dieser Ansatz sogar weltweite Strahlkraft.\n\nIn der aktuellen Debatte ringen Politik und Wirtschaft jedoch um eine praktikable Balance: Einerseits gilt es, Missbrauch wirksam vorzubeugen, andererseits dürfen überbürokratische Hürden die Digitalisierung von Verwaltung, Medizin und Forschung nicht ausbremsen.",
            "",
            "Hiếm có chủ đề nào tại Đức được thảo luận với mức độ nhạy cảm cao như bảo vệ dữ liệu cá nhân (Datenschutz). Với giới quan sát quốc tế, sự hoài nghi sâu sắc trước camera giám sát khắp nơi hay hồ sơ người dùng trong suốt đôi lúc gây ngạc nhiên — nhưng nó bắt rễ sâu từ trải nghiệm lịch sử thế kỷ 20, khi các chế độ độc tài lạm dụng có hệ thống thông tin riêng tư để kiểm soát con người.\n\nVề mặt pháp lý, nguyên tắc cốt lõi này được ghi nhận trong khái niệm 'quyền tự quyết thông tin': mỗi công dân phải có quyền tự quyết định chia sẻ dữ liệu nào cho ai. Với Quy định Bảo vệ Dữ liệu Chung châu Âu (DSGVO/GDPR), cách tiếp cận này thậm chí đã tạo sức lan tỏa toàn cầu.\n\nTuy nhiên trong cuộc tranh luận hiện nay, giới chính trị và kinh tế đang tìm kiếm điểm cân bằng thực tế: một mặt cần ngăn chặn lạm dụng hiệu quả, mặt khác các rào cản quan liêu quá mức không được kìm hãm tiến trình số hóa hành chính, y học và nghiên cứu.",
            6, 60,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "personenbezogener", Phonetic = "/pɛɐ̯ˈzoːnənbəˌtsoːɡn̩ɐ/", MeaningVi = "Liên quan tới cá nhân", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "ausgeprägte", Phonetic = "/ˈaʊ̯sɡəˌpʁɛːktə/", MeaningVi = "Rõ nét, sâu sắc", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "Selbstbestimmung", Phonetic = "/ˈzɛlpstbəˌʃtɪmʊŋ/", MeaningVi = "Quyền tự quyết (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "preisgibt", Phonetic = "/ˈpʁaɪ̯sɡiːpt/", MeaningVi = "Tiết lộ, trao ra", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "Strahlkraft", Phonetic = "/ˈʃtʁaːlkʁaft/", MeaningVi = "Sức lan tỏa, tầm ảnh hưởng (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "ausbremsen", Phonetic = "/ˈaʊ̯sˌbʁɛmzn̩/", MeaningVi = "Kìm hãm, làm chậm lại", PartOfSpeech = "Verb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-c1c-1", Question = "Worauf führt der Text die besondere Sensibilität für Datenschutz in Deutschland zurück?", Options = new() { "Auf fehlende Internetleitungen", "Auf historische Erfahrungen mit Missbrauch privater Daten im 20. Jahrhundert", "Auf hohe Strompreise", "Auf mangelndes Interesse an Technik" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: bắt nguồn sâu sắc từ trải nghiệm lịch sử thế kỷ 20 khi chế độ độc tài lạm dụng dữ liệu riêng tư." },
                new ReadingQuestionDto { Id = "de-c1c-2", Question = "Was bedeutet 'informationelle Selbstbestimmung'?", Options = new() { "Alle Daten müssen öffentlich sein", "Jeder Bürger entscheidet selbst, wem er welche persönlichen Daten anvertraut", "Unternehmen besitzen alle Nutzerdaten", "Nur Behörden dürfen das Internet nutzen" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'Jeder Bürger soll selbst darüber entscheiden dürfen, wem er welche Daten preisgibt'." },
                new ReadingQuestionDto { Id = "de-c1c-3", Question = "Welche Balance wird in der aktuellen Debatte gesucht?", Options = new() { "Datenschutz vollständig abzuschaffen", "Datenmissbrauch verhindern, ohne Digitalisierung in Verwaltung und Forschung durch Bürokratie auszubremsen", "Medizinische Forschung zu verbieten", "DSGVO außerhalb Europas aufzuheben" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3 nêu rõ cân bằng giữa phòng chống lạm dụng và không để rào cản quan liêu kìm hãm số hóa." }
            }),

        // ==================== GERMAN C2 (#2 & #3) ====================
        ReadingCatalog.Build(
            "de", "C2", "Triết học Giáo dục: Lý tưởng 'Bildung' của Humboldt",
            "Mehr als bloße Ausbildung: Humboldts Bildungsideal im 21. Jahrhundert",
            "Im Deutschen existiert eine aufschlussreiche begriffliche Unterscheidung zwischen 'Ausbildung' und 'Bildung'. Während Erstere auf den zweckgerichteten Erwerb verwertbarer Berufskompetenzen abzielt, bezeichnete Wilhelm von Humboldt mit 'Bildung' die umfassende Entfaltung der menschlichen Persönlichkeit in selbstständiger Auseinandersetzung mit Wissenschaft, Kunst und Gesellschaft.\n\nAngesichts eines sich rasant wandelnden Arbeitsmarktes mehren sich heute Rufe, Universitäten strikt an kurzfristigen Verwertungsinteressen auszurichten. Kritiker wenden jedoch ein, dass gerade jene Disziplinen und Denkfähigkeiten, die sich einer unmittelbaren ökonomischen Messbarkeit entziehen—etwa ethische Urteilskraft, historisches Bewusstsein und methodische Skepsis—in Krisenzeiten unverzichtbare Orientierung stiften.\n\nEine zukunftsfähige Hochschule wird daher weder im weltfremden Elfenbeinturm verharren noch zum bloßen Zertifikatslieferanten schrumpfen, sondern berufliche Praxis souverän mit zweckfreiem Erkenntnisstreben versöhnen.",
            "",
            "Trong tiếng Đức tồn tại một sự phân biệt khái niệm đầy gợi mở giữa 'Ausbildung' (đào tạo nghề) và 'Bildung' (giáo dục khai phóng). Trong khi khái niệm đầu hướng tới việc tiếp thu kỹ năng nghề nghiệp có thể ứng dụng ngay, Wilhelm von Humboldt dùng 'Bildung' để chỉ sự phát triển toàn diện nhân cách con người thông qua đối thoại tự chủ với khoa học, nghệ thuật và xã hội.\n\nTrước một thị trường lao động biến đổi chóng mặt, ngày nay xuất hiện nhiều tiếng nói đòi hỏi đại học phải bám sát tuyệt đối lợi ích ứng dụng ngắn hạn. Thế nhưng giới phê bình phản biện rằng chính những ngành học và năng lực tư duy vượt khỏi thước đo kinh tế tức thời — như năng lực phán đoán đạo đức, ý thức lịch sử và tinh thần hoài nghi khoa học — lại mang đến kim chỉ nam không thể thay thế trong thời kỳ khủng hoảng.\n\nMột trường đại học hướng tới tương lai vì thế sẽ không cố thủ trong tháp ngà xa rời thực tế, nhưng cũng không thu nhỏ thành nơi chỉ cấp chứng chỉ thuần túy, mà dung hòa vững vàng giữa thực tiễn nghề nghiệp và khát vọng khám phá tri thức thuần túy.",
            7, 70,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "aufschlussreiche", Phonetic = "/ˈaʊ̯fʃlʊsˌʁaɪ̯çə/", MeaningVi = "Đầy gợi mở, nhiều thông tin sâu sắc", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "Entfaltung", Phonetic = "/ɛntˈfaltʊŋ/", MeaningVi = "Sự phát triển nở rộ toàn diện (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "Verwertungsinteressen", Phonetic = "/fɛɐ̯ˈveːɐ̯tʊŋsʔɪntəˌʁɛsn̩/", MeaningVi = "Lợi ích khai thác ứng dụng ngay", PartOfSpeech = "Nomen (Pl.)" },
                new ReadingGlossaryEntryDto { Word = "Urteilskraft", Phonetic = "/ˈʊʁtaɪ̯lsˌkʁaft/", MeaningVi = "Năng lực phán đoán độc lập (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "Elfenbeinturm", Phonetic = "/ˈɛlfn̩baɪ̯nˌtʊʁm/", MeaningVi = "Tháp ngà (xa rời thực tế) (der)", PartOfSpeech = "Nomen (m.)" },
                new ReadingGlossaryEntryDto { Word = "versöhnen", Phonetic = "/fɛɐ̯ˈzøːnən/", MeaningVi = "Dung hòa, hòa giải hài hòa", PartOfSpeech = "Verb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-c2b-1", Question = "Worin liegt laut Text der zentrale Unterschied zwischen 'Ausbildung' und 'Bildung'?", Options = new() { "Beide Begriffe bedeuten exakt dasselbe", "Ausbildung vermittelt zweckgerichtete Berufskompetenzen; Bildung meint die umfassende Persönlichkeitsentfaltung", "Bildung findet nur in Betrieben statt", "Ausbildung schließt Naturwissenschaften aus" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1 đối lập rõ hai khái niệm: kỹ năng nghề nghiệp thực dụng vs phát triển nhân cách toàn diện." },
                new ReadingQuestionDto { Id = "de-c2b-2", Question = "Warum verteidigen Kritiker schwer messbare Denkfähigkeiten wie ethische Urteilskraft?", Options = new() { "Weil sie in Krisenzeiten unverzichtbare Orientierung geben", "Weil sie keine Prüfungen erfordern", "Weil sie die Studienzeit verkürzen", "Weil sie nur für Historiker relevant sind" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2: 'in Krisenzeiten unverzichtbare Orientierung stiften'." },
                new ReadingQuestionDto { Id = "de-c2b-3", Question = "Welches Leitbild entwirft der Schlusssatz für eine zukunftsfähige Universität?", Options = new() { "Sich völlig von der Berufswelt abzuschotten", "Berufliche Praxis mit zweckfreiem Erkenntnisstreben zu verbinden", "Ausschließlich Kurzzeit-Zertifikate zu verkaufen", "Forschung durch Automatisierung zu ersetzen" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: 'berufliche Praxis souverän mit zweckfreiem Erkenntnisstreben versöhnen'." }
            }),

        ReadingCatalog.Build(
            "de", "C2", "Truyền thông & Công luận Dân chủ",
            "Die Kunst des genauen Lesens: Qualitätsjournalismus in der Aufmerksamkeitsökonomie",
            "In einer Medienlandschaft, in der Schlagzeilen um Bruchteile von Sekunden konkurrieren, gerät sorgfältige Recherche leicht ins Hintertreffen. Empörung erzeugt verlässlicher Klicks als Differenzierung; eine zugespitzte Zuspitzung verbreitet sich in sozialen Netzwerken ungleich rascher als ihre spätere, nüchterne Richtigstellung.\n\nVor diesem Hintergrund erfüllt unabhängiger Qualitätsjournalismus weit mehr als eine reine Informationsfunktion. Indem Redaktionen Quellen gegenprüfen, widersprüchliche Perspektiven einordnen und unbequeme Zusammenhänge beharrlich offenlegen, schaffen sie jenen gemeinsamen Faktenboden, ohne den eine demokratische Debatte in unversöhnliche Echokammern zerfällt.\n\nDoch dieser öffentliche Dienst gedeiht nicht im luftleeren Raum: Er setzt eine mündige Leserschaft voraus, die bereit ist, für gründliche Berichterstattung Zeit, Aufmerksamkeit—und bisweilen auch finanzielle Wertschätzung—aufzubringen.",
            "",
            "Trong một bức tranh truyền thông nơi các dòng tít tranh giành từng phần nhỏ của giây, công việc điều tra cẩn trọng dễ bị đẩy lùi về phía sau. Sự phẫn nộ tạo ra lượt nhấp chuột ổn định hơn là phân tích đa chiều; một phát ngôn giật gân lan truyền trên mạng xã hội nhanh hơn gấp bội so với bản đính chính điềm tĩnh sau đó.\n\nTrong bối cảnh ấy, báo chí chất lượng độc lập gánh vác sứ mệnh lớn hơn nhiều so với việc truyền tin đơn thuần. Khi các tòa soạn kiểm chứng chéo nguồn tin, đặt các góc nhìn trái chiều vào đúng bối cảnh và bền bỉ phơi bày những mối liên hệ gai góc, họ kiến tạo nên nền tảng sự thật chung — thứ mà thiếu nó, tranh luận dân chủ sẽ vỡ vụn thành những phòng vang (echokammern) không thể đối thoại.\n\nSong dịch vụ công ích này không thể tồn tại trong chân không: nó đòi hỏi một tầng lớp độc giả trưởng thành, sẵn sàng dành thời gian, sự chú tâm — và đôi khi cả sự trân trọng về tài chính — cho những bài báo được thực hiện công phu.",
            7, 70,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Recherche", Phonetic = "/ʁeˈʃɛʁʃə/", MeaningVi = "Công tác điều tra, xác minh báo chí (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "Empörung", Phonetic = "/ɛmˈpøːʁʊŋ/", MeaningVi = "Sự phẫn nộ (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "Richtigstellung", Phonetic = "/ˈʁɪçtɪçˌʃtɛlʊŋ/", MeaningVi = "Bản đính chính thông tin (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "beharrlich", Phonetic = "/bəˈhaʁlɪç/", MeaningVi = "Bền bỉ, kiên trì không bỏ cuộc", PartOfSpeech = "Adjektiv/Adverb" },
                new ReadingGlossaryEntryDto { Word = "Echokammern", Phonetic = "/ˈɛçoˌkamɐn/", MeaningVi = "Phòng vang thông tin khép kín", PartOfSpeech = "Nomen (Pl.)" },
                new ReadingGlossaryEntryDto { Word = "mündige", Phonetic = "/ˈmʏndɪɡə/", MeaningVi = "Trưởng thành, có chính kiến độc lập", PartOfSpeech = "Adjektiv" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-c2c-1", Question = "Warum hat es sorgfältige Recherche in der Aufmerksamkeitsökonomie schwer?", Options = new() { "Weil niemand mehr Smartphones besitzt", "Weil Empörung und zugespitzte Schlagzeilen schneller Klicks erzeugen als differenzierte Berichte", "Weil soziale Netzwerke keine Texte erlauben", "Weil Redaktionen zu groß sind" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: sự phẫn nộ tạo lượt nhấp dễ hơn phân tích đa chiều, tin giật gân lan nhanh hơn bản đính chính." },
                new ReadingQuestionDto { Id = "de-c2c-2", Question = "Welche demokratische Aufgabe erfüllt Qualitätsjournalismus laut Absatz 2?", Options = new() { "Er verhindert jede kontroverse Meinung", "Er schafft durch Quellenprüfung einen gemeinsamen Faktenboden gegen Echokammern", "Er ersetzt politische Wahlen", "Er veröffentlicht ausschließlich Unterhaltungsartikel" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: kiểm chứng nguồn tin tạo nền tảng sự thật chung để tránh chia rẽ thành các phòng vang." },
                new ReadingQuestionDto { Id = "de-c2c-3", Question = "Welche Rolle weist der Text der Leserschaft zu?", Options = new() { "Sie hat keinen Einfluss auf die Medienqualität", "Sie muss bereit sein, Zeit, Aufmerksamkeit und teils auch finanzielle Unterstützung einzubringen", "Sie sollte nur noch kostenlose Schlagzeilen lesen", "Sie soll eigene Gesetze erlassen" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: độc giả trưởng thành sẵn sàng dành thời gian, sự chú tâm và cả sự ủng hộ tài chính." }
            })
    };
}
