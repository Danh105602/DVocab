using DVocab.Application.DTOs;
using DVocab.Domain.Entities;

namespace DVocab.Infrastructure.Persistence.SeedData.Readings;

public static class GermanReadings
{
    public static List<ReadingPassage> Build() => new()
    {
        // ==================== GERMAN A1 ====================
        ReadingCatalog.Build(
            "de", "A1", "Biển báo nhà ga & Phòng khám tại Đức",
            "Wichtige Hinweise am Bahnhof und in der Arztpraxis",
            "HINWEIS 1 — Hauptbahnhof München:\nAchtung, liebe Fahrgäste! Der Regionalzug RE 42 nach Nürnberg fährt heute nicht von Gleis 14, sondern von Gleis 18 ab. Die Abfahrt ist um 10:25 Uhr. Bitte gehen Sie durch die Unterführung.\n\nHINWEIS 2 — Hausarztpraxis Dr. Weber:\nUnsere Öffnungszeiten sind Montag bis Freitag von 08:00 bis 13:00 Uhr. Am Dienstag und Donnerstag sind wir auch am Nachmittag von 15:00 bis 18:00 Uhr für Sie da. Am Mittwoch ist die Praxis nachmittags geschlossen. Bringen Sie bitte immer Ihre Krankenkassenkarte mit!",
            "",
            "THÔNG BÁO 1 — Ga Trung tâm Munich:\nKính thưa quý hành khách! Chuyến tàu vùng RE 42 đi Nürnberg hôm nay không khởi hành ở sân ga số 14 mà chuyển sang sân ga số 18. Giờ xuất phát lúc 10:25. Vui lòng đi qua lối hầm bộ hành.\n\nTHÔNG BÁO 2 — Phòng khám bác sĩ gia đình Dr. Weber:\nGiờ mở cửa của chúng tôi từ thứ Hai đến thứ Sáu, 08:00 đến 13:00. Thứ Ba và thứ Năm chúng tôi mở thêm buổi chiều từ 15:00 đến 18:00. Chiều thứ Tư phòng khám đóng cửa. Xin luôn mang theo thẻ bảo hiểm y tế!",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Fahrgäste", Phonetic = "/ˈfaːɐ̯ˌɡɛstə/", MeaningVi = "Hành khách (số nhiều)", PartOfSpeech = "Nomen (Pl.)" },
                new ReadingGlossaryEntryDto { Word = "Gleis", Phonetic = "/ɡlaɪ̯s/", MeaningVi = "Đường ray / Sân ga (das)", PartOfSpeech = "Nomen (n.)" },
                new ReadingGlossaryEntryDto { Word = "Abfahrt", Phonetic = "/ˈapfaːɐ̯t/", MeaningVi = "Giờ khởi hành (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "Öffnungszeiten", Phonetic = "/ˈœfnʊŋsˌtsaɪ̯tn̩/", MeaningVi = "Giờ mở cửa", PartOfSpeech = "Nomen (Pl.)" },
                new ReadingGlossaryEntryDto { Word = "geschlossen", Phonetic = "/ɡəˈʃlɔsn̩/", MeaningVi = "Đóng cửa", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "Krankenkassenkarte", Phonetic = "/ˈkʁaŋkn̩kasn̩ˌkaʁtə/", MeaningVi = "Thẻ bảo hiểm y tế (die)", PartOfSpeech = "Nomen (f.)" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-a1-1", Question = "Von welchem Gleis fährt der Zug RE 42 heute ab?", Options = new() { "Von Gleis 10", "Von Gleis 14", "Von Gleis 18", "Von Gleis 42" }, CorrectIndex = 2, ExplanationVi = "Thông báo 1: 'fährt heute nicht von Gleis 14, sondern von Gleis 18 ab'." },
                new ReadingQuestionDto { Id = "de-a1-2", Question = "Wann können Patienten am Nachmittag zu Dr. Weber kommen?", Options = new() { "Am Montag und Mittwoch", "Am Dienstag und Donnerstag von 15:00 bis 18:00 Uhr", "Am Samstag", "Jeden Nachmittag" }, CorrectIndex = 1, ExplanationVi = "Thông báo 2: 'Am Dienstag und Donnerstag sind wir auch am Nachmittag von 15:00 bis 18:00 Uhr für Sie da'." },
                new ReadingQuestionDto { Id = "de-a1-3", Question = "Was sollen Patienten immer mitbringen?", Options = new() { "Einen Fahrschein", "Ihre Krankenkassenkarte", "Ein Foto", "Barzahlung" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: 'Bringen Sie bitte immer Ihre Krankenkassenkarte mit!'." }
            }),

        // ==================== GERMAN A2 ====================
        ReadingCatalog.Build(
            "de", "A2", "Email tìm phòng ở ghép (WG) tại Đức",
            "E-Mail: Ein freies Zimmer in unserer 3er-WG in München",
            "Hallo Linh,\n\nvielen Dank für deine nette Nachricht! Unser freies Zimmer ist ab dem 1. Oktober frei und kostet 520 Euro warm—das heißt, Strom, Heizung und schnelles WLAN sind schon inklusive. Das Zimmer ist 16 Quadratmeter groß, sehr hell und hat einen kleinen Balkon.\n\nIn der Wohnung leben außerdem Jonas (24, Informatikstudent) und ich, Clara (22, Medizinstudentin). Wir kochen abends gern zusammen, aber jeder hat natürlich auch genug Ruhe zum Lernen. Die U-Bahn-Station ist nur vier Minuten zu Fuß entfernt.\n\nHast du am Donnerstag um 18:30 Uhr Zeit, die Wohnung anzuschauen und uns kennenzulernen? Schreib mir einfach kurz!\nLiebe Grüße, Clara",
            "",
            "Chào Linh,\n\nCảm ơn tin nhắn rất dễ thương của bạn! Phòng trống bên mình có thể dọn vào từ ngày 1 tháng 10 với giá 520 Euro trọn gói (warm) — tức là điện, sưởi và Wi-Fi tốc độ cao đã bao gồm sẵn. Phòng rộng 16 mét vuông, rất sáng và có một ban công nhỏ.\n\nTrong căn hộ còn có Jonas (24 tuổi, sinh viên CNTT) và mình là Clara (22 tuổi, sinh viên Y khoa). Buổi tối tụi mình thích nấu ăn chung, nhưng dĩ nhiên ai cũng có đủ sự yên tĩnh để học bài. Ga tàu điện ngầm U-Bahn chỉ cách 4 phút đi bộ.\n\nThứ Năm lúc 18:30 bạn có rảnh qua xem nhà và làm quen với tụi mình không? Nhắn lại cho mình nhé!\nThân mến, Clara",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "warm", Phonetic = "/vaʁm/", MeaningVi = "Giá thuê đã bao gồm điện/sưởi (Warmmiete)", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "inklusive", Phonetic = "/ɪnkluˈziːvə/", MeaningVi = "Đã bao gồm", PartOfSpeech = "Präposition" },
                new ReadingGlossaryEntryDto { Word = "hell", Phonetic = "/hɛl/", MeaningVi = "Sáng sủa, nhiều ánh sáng", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "außerdem", Phonetic = "/ˈaʊ̯sɐdeːm/", MeaningVi = "Ngoài ra", PartOfSpeech = "Adverb" },
                new ReadingGlossaryEntryDto { Word = "entfernt", Phonetic = "/ɛntˈfɛʁnt/", MeaningVi = "Cách (khoảng cách)", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "anzuschauen", Phonetic = "/ˈantsuˌʃaʊ̯ən/", MeaningVi = "Để xem, tham quan", PartOfSpeech = "Verb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-a2-1", Question = "Was bedeutet '520 Euro warm' in Claras E-Mail?", Options = new() { "Man muss Strom und WLAN extra bezahlen", "Strom, Heizung und WLAN sind bereits im Preis enthalten", "Die Heizung funktioniert nur im Winter", "Die Miete gilt für zwei Monate" }, CorrectIndex = 1, ExplanationVi = "Email giải thích rõ: 'das heißt, Strom, Heizung und schnelles WLAN sind schon inklusive'." },
                new ReadingQuestionDto { Id = "de-a2-2", Question = "Wie weit ist die nächste U-Bahn-Station entfernt?", Options = new() { "Vier Minuten zu Fuß", "Zwanzig Minuten mit dem Bus", "Direkt im Keller", "Eine halbe Stunde" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2: 'Die U-Bahn-Station ist nur vier Minuten zu Fuß entfernt'." },
                new ReadingQuestionDto { Id = "de-a2-3", Question = "Wann schlägt Clara ein Treffen vor?", Options = new() { "Am 1. Oktober morgens", "Am Donnerstag um 18:30 Uhr", "Am Sonntagmittag", "Heute Abend" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: 'Hast du am Donnerstag um 18:30 Uhr Zeit...'." }
            }),

        // ==================== GERMAN B1 ====================
        ReadingCatalog.Build(
            "de", "B1", "Trải nghiệm du học & Khóa tiếng tại Berlin",
            "Ein neues Erlebnis in Berlin — Mein erster Sommer in Deutschland",
            "Letzten Sommer habe ich eine der wichtigsten Entscheidungen meines Lebens getroffen: Ich bin für einen dreimonatigen Intensivsprachkurs nach Berlin gefahren. Am Anfang war es gar nicht einfach, die Menschen im Alltag schnell zu verstehen, weil viele Berliner sehr zügig sprechen.\n\nZum Glück hatte ich eine geduldige Lehrerin, die jede Grammatikregel—sogar die gefürchteten Adjektivendungen—mit klaren Beispielen erklären konnte. Nach dem Unterricht habe ich mich oft mit meiner Lerngruppe in einem kleinen Café getroffen, damit wir ohne Angst frei Deutsch sprechen konnten.\n\nAm Ende des Sommers habe ich nicht nur die Goethe-B1-Prüfung bestanden, sondern auch wertvolle internationale Freundschaften geschlossen. Diese Erfahrung hat mir gezeigt, dass Fehler beim Sprechen kein Hindernis, sondern der schnellste Weg zum Erfolg sind.",
            "",
            "Mùa hè năm ngoái tôi đã đưa ra một trong những quyết định quan trọng nhất đời mình: tôi đến Berlin tham gia khóa học tiếng cấp tốc 3 tháng. Ban đầu chẳng dễ chút nào để hiểu nhanh mọi người trong đời sống thường nhật, vì nhiều người Berlin nói khá nhanh.\n\nMay mắn thay tôi có một cô giáo kiên nhẫn, người có thể giải thích mọi quy tắc ngữ pháp — kể cả chia đuôi tính từ đáng sợ — bằng những ví dụ rõ ràng. Sau giờ học, tôi thường gặp nhóm học tập ở một quán cà phê nhỏ để chúng tôi có thể nói tiếng Đức thoải mái mà không sợ sai.\n\nCuối mùa hè, tôi không chỉ thi đỗ chứng chỉ Goethe B1 mà còn kết giao nhiều tình bạn quốc tế quý giá. Trải nghiệm này cho tôi thấy rằng mắc lỗi khi nói không phải rào cản, mà là con đường nhanh nhất dẫn tới thành công.",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Entscheidungen", Phonetic = "/ɛntˈʃaɪ̯dʊŋən/", MeaningVi = "Những quyết định (die Entscheidung)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "zügig", Phonetic = "/ˈtsyːɡɪç/", MeaningVi = "Nhanh chóng, trôi chảy", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "geduldige", Phonetic = "/ɡəˈdʊldɪɡə/", MeaningVi = "Kiên nhẫn", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "bestanden", Phonetic = "/bəˈʃtandn̩/", MeaningVi = "Đã thi đỗ", PartOfSpeech = "Verb (Part. II)" },
                new ReadingGlossaryEntryDto { Word = "Erfahrung", Phonetic = "/ɛɐ̯ˈfaːʁʊŋ/", MeaningVi = "Kinh nghiệm, trải nghiệm (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "Hindernis", Phonetic = "/ˈhɪndɐnɪs/", MeaningVi = "Rào cản, trở ngại (das)", PartOfSpeech = "Nomen (n.)" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-b1-1", Question = "Warum fiel dem Autor das Verstehen am Anfang schwer?", Options = new() { "Weil er kein Wörterbuch hatte", "Weil viele Menschen in Berlin im Alltag sehr zügig sprechen", "Weil der Kurs zu kurz war", "Weil es keinen Lehrer gab" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: 'weil viele Berliner sehr zügig sprechen'." },
                new ReadingQuestionDto { Id = "de-b1-2", Question = "Wozu traf sich der Autor nach dem Unterricht mit seiner Lerngruppe?", Options = new() { "Um Filme auf Englisch zu sehen", "Um ohne Angst frei Deutsch zu sprechen", "Um eine Wohnung zu suchen", "Um nur Grammatik auswendig zu lernen" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'damit wir ohne Angst frei Deutsch sprechen konnten'." },
                new ReadingQuestionDto { Id = "de-b1-3", Question = "Welche Erkenntnis hat der Autor aus seiner Erfahrung gewonnen?", Options = new() { "Man sollte erst sprechen, wenn man keine Fehler mehr macht", "Fehler beim Sprechen sind der schnellste Weg zum Erfolg", "Berlin ist zu teuer für Studenten", "Goethe-Prüfungen sind unnötig" }, CorrectIndex = 1, ExplanationVi = "Câu cuối: 'dass Fehler beim Sprechen kein Hindernis, sondern der schnellste Weg zum Erfolg sind'." }
            }),

        // ==================== GERMAN B2 ====================
        ReadingCatalog.Build(
            "de", "B2", "Văn hóa Môi trường & Hệ thống Pfand tại Đức",
            "Pfandsystem und Fahrradkultur: Wie Nachhaltigkeit den deutschen Alltag prägt",
            "Wer zum ersten Mal in Deutschland einen Supermarkt besucht, wundert sich oft über den kleinen Betrag, der an der Kasse zusätzlich für jede Wasserflasche berechnet wird. Dahinter steckt das deutsche Pfandsystem: Für Einweg-Plastikflaschen und Dosen zahlt man 25 Cent Pfand, die man am Rückgabeautomaten im Supermarkt sofort zurückerhält.\n\nDieses einfache Anreizsystem zeigt beeindruckende Wirkung. Laut Umweltbundesamt werden in Deutschland über 98 Prozent aller bepfandeten Einwegflaschen wieder eingesammelt und recycelt. So landen kaum Flaschen in Parks oder Flüssen, und wertvolle Rohstoffe bleiben im Kreislauf.\n\nÄhnlich tief verankert ist das Umweltbewusstsein im Stadtverkehr. In Universitätsstädten wie Münster oder Freiburg legen Studierende und Berufstätige einen Großteil ihrer täglichen Wege mit dem Fahrrad zurück—unterstützt durch gut ausgebaute Radwege und sichere Parkhäuser direkt am Bahnhof.",
            "",
            "Ai lần đầu đi siêu thị tại Đức thường ngạc nhiên trước khoản tiền nhỏ tính thêm ở quầy thu ngân cho mỗi chai nước. Đằng sau đó là hệ thống đặt cọc vỏ chai (Pfandsystem) của Đức: với chai nhựa và lon dùng một lần, bạn trả thêm 25 cent tiền cọc và sẽ nhận lại ngay khi bỏ vỏ vào máy thu hồi tự động tại siêu thị.\n\nHệ thống khuyến khích đơn giản này mang lại hiệu quả ấn tượng. Theo Cơ quan Môi trường Liên bang Đức, hơn 98% tổng số chai dùng một lần có cọc Pfand được thu gom và tái chế. Nhờ đó hầu như không có vỏ chai vứt bừa bãi ở công viên hay sông ngòi, còn nguyên liệu quý tiếp tục nằm trong vòng tuần hoàn.\n\nÝ thức bảo vệ môi trường cũng ăn sâu tương tự trong giao thông đô thị. Tại các thành phố đại học như Münster hay Freiburg, sinh viên và người đi làm thực hiện phần lớn quãng đường hằng ngày bằng xe đạp — được hỗ trợ bởi mạng lưới đường xe đạp hoàn thiện và nhà gửi xe an toàn ngay tại ga tàu.",
            5, 50,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Nachhaltigkeit", Phonetic = "/ˈnaːxhaltɪçkaɪ̯t/", MeaningVi = "Tính bền vững (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "Pfand", Phonetic = "/pfant/", MeaningVi = "Tiền cọc vỏ chai/lon (das)", PartOfSpeech = "Nomen (n.)" },
                new ReadingGlossaryEntryDto { Word = "Rückgabeautomaten", Phonetic = "/ˈʁʏkɡaːbəʔaʊ̯toˌmaːtn̩/", MeaningVi = "Máy trả vỏ chai tự động", PartOfSpeech = "Nomen (m.)" },
                new ReadingGlossaryEntryDto { Word = "Anreizsystem", Phonetic = "/ˈanʁaɪ̯tszyˌsteːm/", MeaningVi = "Hệ thống khuyến khích (das)", PartOfSpeech = "Nomen (n.)" },
                new ReadingGlossaryEntryDto { Word = "Kreislauf", Phonetic = "/ˈkʁaɪ̯slaʊ̯f/", MeaningVi = "Vòng tuần hoàn (der)", PartOfSpeech = "Nomen (m.)" },
                new ReadingGlossaryEntryDto { Word = "Umweltbewusstsein", Phonetic = "/ˈʊmvɛltbəˌvʊstzaɪ̯n/", MeaningVi = "Ý thức bảo vệ môi trường", PartOfSpeech = "Nomen (n.)" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-b2-1", Question = "Wie funktioniert das Pfandsystem für Einwegflaschen?", Options = new() { "Man zahlt 25 Cent Pfand und bekommt das Geld am Rückgabeautomaten zurück", "Supermärkte verkaufen keine Plastikflaschen mehr", "Man muss Flaschen per Post verschicken", "Pfand gilt nur für Glasflaschen" }, CorrectIndex = 0, ExplanationVi = "Đoạn 1: trả 25 cent tiền cọc và nhận lại ngay tại máy thu hồi (Rückgabeautomat)." },
                new ReadingQuestionDto { Id = "de-b2-2", Question = "Wie hoch ist die Rücklaufquote bei bepfandeten Einwegflaschen laut Umweltbundesamt?", Options = new() { "Etwa 50 Prozent", "Knapp 75 Prozent", "Über 98 Prozent", "Genau 25 Prozent" }, CorrectIndex = 2, ExplanationVi = "Đoạn 2: 'über 98 Prozent aller bepfandeten Einwegflaschen wieder eingesammelt und recycelt'." },
                new ReadingQuestionDto { Id = "de-b2-3", Question = "Was fördert die Fahrradkultur in Städten wie Münster oder Freiburg?", Options = new() { "Das Verbot von Zügen", "Gut ausgebaute Radwege und sichere Fahrradparkhäuser am Bahnhof", "Kostenlose Autos für Studierende", "Mangel an Supermärkten" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: 'unterstützt durch gut ausgebaute Radwege und sichere Parkhäuser direkt am Bahnhof'." }
            }),

        // ==================== GERMAN C1 ====================
        ReadingCatalog.Build(
            "de", "C1", "Kinh tế & Giáo dục: Hệ thống Đào tạo Nghề kép",
            "Erfolgsmodell Duale Ausbildung: Theorie und Praxis im Gleichgewicht",
            "Das deutsche System der dualen Berufsausbildung gilt international als maßgeblicher Faktor für die vergleichsweise niedrige Jugendarbeitslosigkeit in Deutschland. Im Gegensatz zu rein schulischen Ausbildungswegen verknüpft dieses Modell die theoretische Unterweisung an staatlichen Berufsschulen systematisch mit der betrieblichen Praxis in Ausbildungsunternehmen.\n\nAuszubildende schließen reguläre Verträge mit Betrieben ab, erhalten eine monatliche Ausbildungsvergütung und übernehmen schrittweise eigenverantwortliche Aufgaben. Durch die enge Abstimmung zwischen Wirtschaftskammern, Gewerkschaften und Bildungseinrichtungen bleiben die Lehrpläne nah an den technologischen Anforderungen des Arbeitsmarktes.\n\nDennoch steht das System gegenwärtig vor spürbaren Herausforderungen: Der demografische Wandel sowie der zunehmende Trend zum Hochschulstudium führen in vielen Handwerks- und Pflegeberufen zu einem akuten Fachkräftemangel. Daher gewinnen internationale Rekrutierungsprogramme und eine frühzeitige sprachliche Qualifizierung für Bewerber aus dem Ausland erheblich an Bedeutung.",
            "",
            "Hệ thống đào tạo nghề kép (Duale Berufsausbildung) của Đức được quốc tế coi là yếu tố then chốt tạo nên tỷ lệ thất nghiệp ở thanh niên tương đối thấp tại Đức. Khác với các lộ trình đào tạo thuần lý thuyết trên lớp, mô hình này kết hợp có hệ thống giữa việc giảng dạy lý thuyết tại trường nghề công lập và thực hành thực tế ngay tại doanh nghiệp đào tạo.\n\nHọc viên nghề ký hợp đồng chính thức với doanh nghiệp, nhận lương học nghề hằng tháng và từng bước đảm nhiệm các công việc tự chủ. Nhờ sự phối hợp chặt chẽ giữa các phòng thương mại/kinh tế, công đoàn và cơ sở giáo dục, chương trình giảng dạy luôn bám sát yêu cầu công nghệ của thị trường lao động.\n\nTuy nhiên, hệ thống hiện đối mặt với những thách thức rõ rệt: biến đổi nhân khẩu học cùng xu hướng theo học đại học ngày càng tăng đang dẫn đến tình trạng thiếu hụt nhân lực lành nghề gay gắt trong nhiều ngành thủ công kỹ thuật và điều dưỡng. Do đó, các chương trình tuyển dụng quốc tế và đào tạo ngoại ngữ sớm cho ứng viên nước ngoài ngày càng trở nên đặc biệt quan trọng.",
            6, 60,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "maßgeblicher", Phonetic = "/ˈmaːsɡeːplɪçɐ/", MeaningVi = "Then chốt, có tính quyết định", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "verknüpft", Phonetic = "/fɛɐ̯ˈknʏpft/", MeaningVi = "Gắn kết, kết nối chặt chẽ", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "Ausbildungsvergütung", Phonetic = "/ˈaʊ̯sbɪldʊŋsfɛɐ̯ˌɡyːtʊŋ/", MeaningVi = "Lương trợ cấp học nghề (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "demografische", Phonetic = "/demoˈɡʁaːfɪʃə/", MeaningVi = "Thuộc nhân khẩu học", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "Fachkräftemangel", Phonetic = "/ˈfaxkʁɛftəˌmaŋl̩/", MeaningVi = "Sự thiếu hụt lao động lành nghề", PartOfSpeech = "Nomen (m.)" },
                new ReadingGlossaryEntryDto { Word = "Qualifizierung", Phonetic = "/kvalifiˈtsiːʁʊŋ/", MeaningVi = "Sự nâng cao trình độ / chuẩn hóa năng lực", PartOfSpeech = "Nomen (f.)" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-c1-1", Question = "Was kennzeichnet die duale Berufsausbildung in Deutschland?", Options = new() { "Sie findet ausschließlich an Universitäten statt", "Sie verbindet Theorie an der Berufsschule mit praktischer Arbeit im Betrieb", "Auszubildende müssen hohe Studiengebühren zahlen", "Lehrpläne werden ohne Beteiligung der Wirtschaft erstellt" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: 'verknüpft dieses Modell die theoretische Unterweisung an staatlichen Berufsschulen systematisch mit der betrieblichen Praxis'." },
                new ReadingQuestionDto { Id = "de-c1-2", Question = "Welche zwei Ursachen nennt der Text für den akuten Fachkräftemangel?", Options = new() { "Zu hohe Löhne und fehlende Schulen", "Demografischer Wandel und der zunehmende Trend zum Hochschulstudium", "Abschaffung der Berufsschulen", "Sinkende Nachfrage nach Pflege" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: 'Der demografische Wandel sowie der zunehmende Trend zum Hochschulstudium'." },
                new ReadingQuestionDto { Id = "de-c1-3", Question = "Welche Konsequenz ergibt sich daraus für internationale Bewerber?", Options = new() { "Rekrutierungsprogramme und frühe Sprachqualifizierung werden deutlich wichtiger", "Ausländische Bewerber werden nicht mehr zugelassen", "Deutschkenntnisse sind nicht mehr erforderlich", "Alle Ausbildungen werden online absolviert" }, CorrectIndex = 0, ExplanationVi = "Câu cuối: 'gewinnen internationale Rekrutierungsprogramme und eine frühzeitige sprachliche Qualifizierung... erheblich an Bedeutung'." }
            }),

        // ==================== GERMAN C2 ====================
        ReadingCatalog.Build(
            "de", "C2", "Tiểu luận Ngôn ngữ & Triết học Đức (Feuilleton)",
            "Unübersetzbare Sehnsüchte: Über 'Fernweh', 'Gemütlichkeit' und sprachliche Weltbilder",
            "Jede Sprache zieht gleichsam ein feines Netz über die menschliche Erfahrungswelt—und bisweilen fängt sie Stimmungen ein, für die andere Idiome erst umständliche Umschreibungen bemühen müssen. Das Deutsche etwa prägte das poetische Kompositum 'Fernweh', das als spiegelbildlicher Gegenpol zum 'Heimweh' nicht bloß Reiselust bezeichnet, sondern ein fast schmerzliches Verlangen nach unbekannten Horizonten.\n\nÄhnlich schwer lässt sich 'Gemütlichkeit' auf bloßen physischen Komfort reduzieren. Gemeint ist vielmehr eine schwer greifbare Atmosphäre aus Wärme, Entschleunigung und vertrauter Geselligkeit, in der das Diktat der Uhr vorübergehend außer Kraft gesetzt scheint.\n\nGewiss bedeutet dies keineswegs, dass Sprecher anderer Sprachen derartige Empfindungen nicht kennten; wohl aber lenkt ein präzises Wort unsere Aufmerksamkeit auf flüchtige Seelenzustände. Wer tief in eine Fremdsprache eintaucht, erwirbt daher nicht lediglich ein Vokabular, sondern eine neue Linse, durch die bekannte Gefühle schärfere Konturen annehmen.",
            "",
            "Mỗi ngôn ngữ dường như giăng một tấm lưới tinh vi lên thế giới trải nghiệm của con người — và đôi khi bắt trọn những cung bậc cảm xúc mà các ngôn ngữ khác phải diễn giải vòng vo. Tiếng Đức chẳng hạn đã sáng tạo nên từ ghép đầy chất thơ 'Fernweh', như cực đối xứng soi gương với 'Heimweh' (nỗi nhớ nhà), không chỉ diễn tả niềm thích du lịch mà là nỗi khát khao gần như nhói lòng hướng về những chân trời chưa biết.\n\nTương tự, thật khó thu hẹp 'Gemütlichkeit' về sự tiện nghi vật chất đơn thuần. Đúng hơn, nó chỉ một bầu không khí khó nắm bắt kết hợp giữa hơi ấm, sự chậm lại và cảm giác sum vầy thân thuộc, nơi sự áp đặt của đồng hồ dường như tạm thời mất hiệu lực.\n\nDĩ nhiên, điều này hoàn toàn không có nghĩa người nói ngôn ngữ khác không biết đến những cảm xúc ấy; song một từ ngữ sắc sảo sẽ hướng sự chú ý của ta tới những trạng thái tâm hồn thoáng qua. Bởi vậy, ai đắm mình sâu vào một ngoại ngữ không chỉ thu nạp thêm từ vựng, mà còn sở hữu một lăng kính mới giúp những cảm xúc quen thuộc hiện lên với đường nét rõ ràng hơn.",
            7, 70,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "umständliche", Phonetic = "/ˈʊmʃtɛntlɪçə/", MeaningVi = "Vòng vo, rườm rà", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "Fernweh", Phonetic = "/ˈfɛʁnveː/", MeaningVi = "Nỗi nhớ phương xa, khao khát đi xa (das)", PartOfSpeech = "Nomen (n.)" },
                new ReadingGlossaryEntryDto { Word = "Gemütlichkeit", Phonetic = "/ɡəˈmyːtlɪçkaɪ̯t/", MeaningVi = "Sự ấm cúng, thư thái thân tình (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "Entschleunigung", Phonetic = "/ɛntˈʃlɔʏ̯nɪɡʊŋ/", MeaningVi = "Sự sống chậm lại (die)", PartOfSpeech = "Nomen (f.)" },
                new ReadingGlossaryEntryDto { Word = "flüchtige", Phonetic = "/ˈflʏçtɪɡə/", MeaningVi = "Thoáng qua, phù du", PartOfSpeech = "Adjektiv" },
                new ReadingGlossaryEntryDto { Word = "Konturen", Phonetic = "/kɔnˈtuːʁən/", MeaningVi = "Đường nét, hình khối rõ rệt", PartOfSpeech = "Nomen (Pl.)" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de-c2-1", Question = "Wie unterscheidet der Autor 'Fernweh' von einfacher Reiselust?", Options = new() { "Fernweh ist ein Synonym für Heimweh", "Es bezeichnet ein fast schmerzliches Verlangen nach unbekannten Horizonten", "Es bezieht sich ausschließlich auf Geschäftsreisen", "Es beschreibt die Angst vor dem Fliegen" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: 'nicht bloß Reiselust bezeichnet, sondern ein fast schmerzliches Verlangen nach unbekannten Horizonten'." },
                new ReadingQuestionDto { Id = "de-c2-2", Question = "Welche Position bezieht der Autor zur Frage, ob andere Kulturen solche Gefühle kennen?", Options = new() { "Nur Deutschsprachige können Gemütlichkeit empfinden", "Auch Sprecher anderer Sprachen kennen diese Empfindungen, doch ein genaues Wort schärft die Wahrnehmung", "Wörter haben keinen Einfluss auf die Aufmerksamkeit", "Übersetzungen sind grundsätzlich sinnlos" }, CorrectIndex = 1, ExplanationVi = "Đoạn 3: 'bedeutet dies keineswegs, dass Sprecher anderer Sprachen derartige Empfindungen nicht kennten; wohl aber lenkt ein präzises Wort unsere Aufmerksamkeit...'." },
                new ReadingQuestionDto { Id = "de-c2-3", Question = "Was bedeutet die Metapher 'eine neue Linse' im Schlusssatz?", Options = new() { "Ein besseres Wörterbuch kaufen", "Eine neue Perspektive, durch die vertraute Gefühle klarer wahrgenommen werden", "Eine Brille zum Lesen tragen", "Ausschließlich wissenschaftliche Texte lesen" }, CorrectIndex = 1, ExplanationVi = "'Eine neue Linse' (một lăng kính mới) ẩn dụ cho góc nhìn mới giúp nhận diện sắc nét hơn các cung bậc cảm xúc." }
            })
    };
}
