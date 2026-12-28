using System.Text.Json;
using DVocab.Domain.Entities;
using DVocab.Domain.Enums;

namespace DVocab.Infrastructure.Persistence.SeedData.Exams;

public static class GermanExams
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
        BuildA1(), BuildA2(), BuildB1(), BuildB2(), BuildC1(), BuildC2()
    };

    private static Exam BuildA1()
    {
        var e = new Exam
        {
            LanguageCode = "de", LevelTag = "A1", ExamType = "Goethe-Zertifikat A1 · Quốc tế",
            Title = "Goethe-Zertifikat A1 (Start Deutsch 1) — Đề chuẩn Quốc tế",
            Description = "Chuẩn cấu trúc Start Deutsch 1 của Viện Goethe: Hören (Loa thông báo & Hội thoại), Lesen (Biển báo & Thư ngắn), Grammatik & Schreiben A1.",
            DurationMinutes = 15, PassScorePercent = 60, XpReward = 90
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "Hören Teil 1: Was kostet der Kaffee mit Kuchen?",
                new[]{"3,50 Euro", "4,50 Euro", "5,50 Euro", "6,00 Euro"}, "4,50 Euro",
                "Đoạn nghe: 'Zusammen macht das vier Euro fünfzig' (Tổng cộng 4,50 Euro).",
                audio: "Guten Tag! Ich möchte gern einen Kaffee und ein Stück Apfelkuchen. — Sehr gern! Zusammen macht das vier Euro fünfzig."),
            Q(e.Id, 1, ExamSkillSection.Listening, "Hören Teil 2 (Ansage am Bahnhof): Von welchem Gleis fährt der Zug nach Hamburg ab?",
                new[]{"Gleis 3", "Gleis 5", "Gleis 8", "Gleis 12"}, "Gleis 8",
                "Loa sân ga báo: 'Der ICE nach Hamburg fährt heute von Gleis acht ab.'",
                audio: "Achtung, eine Durchsage: Der ICE nach Hamburg, planmäßige Abfahrt elf Uhr zwanzig, fährt heute nicht von Gleis fünf, sondern von Gleis acht ab."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "Wählen Sie den richtigen Artikel: 'Ich suche ___ Bahnhof. Ist er weit?'",
                new[]{"der", "den", "das", "die"}, "den",
                "'der Bahnhof' (giống đực) đứng sau động từ 'suchen' (+Akkusativ) biến đổi thành 'den Bahnhof'."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "Ergänzen Sie das Verb: 'Meine Schwester ___ sehr gut Deutsch und Englisch.'",
                new[]{"spreche", "sprecht", "spricht", "sprechen"}, "spricht",
                "Động từ bất quy tắc 'sprechen' chia ngôi 3 số ít (sie) đổi nguyên âm e → i: 'spricht'."),
            Q(e.Id, 4, ExamSkillSection.Reading, "Lesen Teil 3 (Schild): Wann können Sie in dieser Arztpraxis ohne Termin kommen?",
                new[]{"Am Montagabend", "Am Mittwochmorgen von 8 bis 10 Uhr", "Am Sonntag", "Jeden Tag um 20 Uhr"}, "Am Mittwochmorgen von 8 bis 10 Uhr",
                "Biển thông báo ghi: 'Mittwoch 8:00–10:00 Uhr: Offene Sprechstunde (ohne Termin)'.",
                excerpt: "ARZTPRAXIS DR. WEBER — Mo, Di, Do: 9:00–17:00 (nur mit Termin) | Mittwoch: 8:00–10:00 Offene Sprechstunde (ohne Termin) | Fr–So: geschlossen."),
            Q(e.Id, 5, ExamSkillSection.Reading, "Lesen Teil 1 (Kurze E-Mail): Was soll Lukas zur Party mitbringen?",
                new[]{"Einen Salat", "Getränke", "Einen Kuchen", "Musik"}, "Getränke",
                "Julia viết: 'Kannst du bitte Getränke mitbringen? Ich mache schon einen Salat.'",
                excerpt: "Hallo Lukas, am Samstag feiere ich um 19 Uhr meinen Geburtstag. Ich mache schon einen großen Salat. Kannst du bitte Getränke mitbringen? Liebe Grüße, Julia"),
            Q(e.Id, 6, ExamSkillSection.Writing, "Schreiben A1 (Wortstellung V2): Welcher Satz ist grammatikalisch richtig?",
                new[]{"Am Wochenende ich fahre nach München.", "Am Wochenende fahre ich nach München.", "Ich am Wochenende nach München fahre.", "Fahre am Wochenende ich nach München."}, "Am Wochenende fahre ich nach München.",
                "Quy tắc V2 tiếng Đức: khi trạng ngữ 'Am Wochenende' đứng vị trí 1, động từ chia 'fahre' PHẢI đứng vị trí số 2."),
            Q(e.Id, 7, ExamSkillSection.Writing, "Schreiben A1 (Formelle E-Mail): Wie beendet man eine formelle E-Mail an ein Hotel?",
                new[]{"Bis bald, dein...", "Mit freundlichen Grüßen", "Tschüssi!", "Hallo nochmal"}, "Mit freundlichen Grüßen",
                "'Mit freundlichen Grüßen' là lời chào kết chuẩn cho thư/email trang trọng ở kỳ thi Goethe A1.")
        };
        return e;
    }

    private static Exam BuildA2()
    {
        var e = new Exam
        {
            LanguageCode = "de", LevelTag = "A2", ExamType = "Goethe-Zertifikat A2 · Quốc tế",
            Title = "Goethe-Zertifikat A2 — Đề thi Chuẩn Quốc tế",
            Description = "Chuẩn Goethe A2: Hören (Tin nhắn thoại & Radio), Lesen (Thông báo & Nhật ký), Perfekt/Nebensatz (weil/dass) & Schreiben A2.",
            DurationMinutes = 18, PassScorePercent = 65, XpReward = 100
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "Hören (Mailbox-Nachricht): Warum ruft Herr Klein an?",
                new[]{"Er will den Termin am Dienstag verschieben.", "Er sucht eine neue Wohnung.", "Er hat seinen Zug verpasst.", "Er lädt zum Essen ein."}, "Er will den Termin am Dienstag verschieben.",
                "Ông Klein nhắn muốn dời lịch hẹn thứ Ba sang thứ Năm ('unseren Termin am Dienstag auf Donnerstag verschieben').",
                audio: "Hallo Frau Berg, hier ist Martin Klein. Es tut mir leid, aber ich bin am Dienstag auf einer Dienstreise. Könnten wir unseren Termin auf Donnerstag um zehn Uhr verschieben?"),
            Q(e.Id, 1, ExamSkillSection.Listening, "Hören (Wetterbericht): Wie wird das Wetter am Sonntag im Süden?",
                new[]{"Stark regnerisch und kalt", "Sonnig und warm bis 24 Grad", "Schnee und Frost", "Neblig den ganzen Tag"}, "Sonnig und warm bis 24 Grad",
                "Dự báo thời tiết: 'Am Sonntag bleibt es im Süden sonnig und warm bei bis zu vierundzwanzig Grad.'",
                audio: "Und nun das Wetter für das Wochenende: Am Samstag regnet es im Norden, aber am Sonntag bleibt es im Süden sonnig und warm bei bis zu vierundzwanzig Grad."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "Ergänzen Sie das Perfekt: 'Gestern ___ ich mit meinen Freunden ins Kino ___.'",
                new[]{"habe ... gegangen", "bin ... gegangen", "bin ... gegeht", "habe ... ging"}, "bin ... gegangen",
                "Động từ chỉ sự di chuyển 'gehen' chia Perfekt với trợ động từ 'sein' → 'bin gegangen'."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "Wählen Sie die richtige Satzstellung mit 'weil': 'Ich lerne jeden Tag Deutsch, weil ___.'",
                new[]{"ich möchte in Berlin studieren", "ich in Berlin studieren möchte", "möchte ich in Berlin studieren", "in Berlin ich möchte studieren"}, "ich in Berlin studieren möchte",
                "Liên từ phụ 'weil' đẩy động từ chia ('möchte') xuống vị trí CUỐI CÙNG của mệnh đề phụ."),
            Q(e.Id, 4, ExamSkillSection.Reading, "Lesen (Anzeige): Was ist im Preis des Sprachkurses enthalten?",
                new[]{"Mittagessen jeden Tag", "Das Lehrbuch und die Prüfungsvorbereitung", "Ein Hotelzimmer", "Ein Fahrrad"}, "Das Lehrbuch und die Prüfungsvorbereitung",
                "Quảng cáo ghi: 'Inklusive Lehrbuch und kostenloser Prüfungsvorbereitung'.",
                excerpt: "INTENSIVKURS DEUTSCH A2 — Mo–Fr 9:00–12:30 Uhr | Kleine Gruppen (max. 10 Personen) | Preis: 290 € (inklusive Lehrbuch und kostenloser Prüfungsvorbereitung). Anmeldung bis 20. Mai."),
            Q(e.Id, 5, ExamSkillSection.Reading, "Lesen (Text): Wie fand Markus seine erste Woche im neuen Job?",
                new[]{"Langweilig, weil es nichts zu tun gab", "Anstrengend, aber die Kollegen waren sehr hilfsbereit", "Schrecklich, er will kündigen", "Zu leicht"}, "Anstrengend, aber die Kollegen waren sehr hilfsbereit",
                "Bài viết: 'Die erste Woche war ziemlich anstrengend, aber alle Kollegen haben mir freundlich geholfen.'",
                excerpt: "Seit Montag arbeite ich bei einer IT-Firma in Köln. Die erste Woche war ziemlich anstrengend, weil alles neu war, aber alle Kollegen haben mir sehr freundlich geholfen."),
            Q(e.Id, 6, ExamSkillSection.Writing, "Grammatik (Dativ): 'Kannst du ___ bitte dieses Wort erklären?'",
                new[]{"mich", "mir", "ich", "mein"}, "mir",
                "Cấu trúc 'jemandem (Dativ) etwas (Akkusativ) erklären' → đại từ Dativ của 'ich' là 'mir'."),
            Q(e.Id, 7, ExamSkillSection.Writing, "Schreiben A2: Wie bittet man höflich um eine Antwort?",
                new[]{"Antworte mir sofort!", "Ich freue mich auf Ihre Antwort.", "Du musst antworten.", "Geben Sie Antwort."}, "Ich freue mich auf Ihre Antwort.",
                "'Ich freue mich auf Ihre Antwort.' là câu kết lịch sự chuẩn trong đề thi viết Goethe A2.")
        };
        return e;
    }

    private static Exam BuildB1()
    {
        var e = new Exam
        {
            LanguageCode = "de", LevelTag = "B1", ExamType = "Goethe-Zertifikat B1 · Quốc tế",
            Title = "Goethe-Zertifikat B1 — Đề thi Chuẩn Quốc tế",
            Description = "Chuẩn Goethe B1 (điều kiện du học nghề & định cư Đức): Hören phỏng vấn, Lesen bài báo quan điểm, Konnektoren (obwohl/trotzdem/damit) & Schreiben.",
            DurationMinutes = 20, PassScorePercent = 65, XpReward = 115
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "Hören (Interview): Warum bevorzugt Lisa digitale Karteikarten beim Lernen?",
                new[]{"Weil sie kein Internet hat", "Weil sie überall zwischendurch wiederholen kann", "Weil Papier verboten ist", "Weil sie nur nachts lernt"}, "Weil sie überall zwischendurch wiederholen kann",
                "Lisa giải thích: 'ich kann in der U-Bahn oder in der Pause immer kurz zehn Minuten wiederholen.'",
                audio: "Früher habe ich alle Vokabeln in ein Heft geschrieben. Heute benutze ich lieber digitale Karteikarten, denn ich kann in der U-Bahn oder in der Mittagspause immer kurz zehn Minuten wiederholen."),
            Q(e.Id, 1, ExamSkillSection.Listening, "Hören (Radiobeitrag): Was empfiehlt der Experte gegen Prüfungsangst?",
                new[]{"Die ganze Nacht vor der Prüfung durchlernen", "Rechtzeitig mit Probeprüfungen üben und genug schlafen", "Gar nicht zur Prüfung gehen", "Nur Grammatik lesen"}, "Rechtzeitig mit Probeprüfungen üben und genug schlafen",
                "Chuyên gia khuyên làm đề thi thử sớm và ngủ đủ giấc ('frühzeitig Probeprüfungen unter realen Bedingungen üben und vor dem Prüfungstag gut schlafen').",
                audio: "Viele Teilnehmende sind vor der B1-Prüfung nervös. Mein wichtigster Rat: Üben Sie frühzeitig Probeprüfungen unter realen Bedingungen und schlafen Sie in der Nacht davor unbedingt genug."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "Konnektoren B1: 'Es hat stark geregnet. ___ sind wir spazieren gegangen.'",
                new[]{"Obwohl", "Weil", "Trotzdem", "Damit"}, "Trotzdem",
                "'Trotzdem' đứng đầu câu chính và kéo động từ ngay sau nó ('Trotzdem sind wir...'); còn 'Obwohl' mở mệnh đề phụ."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "Finalsatz B1: 'Ich lerne intensiv Deutsch, ___ in Deutschland eine Ausbildung zu machen.'",
                new[]{"damit", "um", "weil", "obwohl"}, "um",
                "Cùng 1 chủ ngữ dùng cấu trúc 'um ... zu + Infinitiv' (để làm gì đó)."),
            Q(e.Id, 4, ExamSkillSection.Reading, "Lesen (Meinungsbeitrag): Wie steht die Autorin zum Homeoffice?",
                new[]{"Sie lehnt Homeoffice komplett ab.", "Sie sieht Vorteile bei der Zeitersparnis, vermisst aber den persönlichen Austausch.", "Sie arbeitet lieber am Wochenende.", "Sie findet das Büro zu ruhig."}, "Sie sieht Vorteile bei der Zeitersparnis, vermisst aber den persönlichen Austausch.",
                "Tác giả ghi nhận tiết kiệm thời gian đi lại nhưng vẫn nhớ sự trao đổi trực tiếp với đồng nghiệp.",
                excerpt: "Durch das Homeoffice spare ich täglich mehr als eine Stunde Arbeitsweg und kann konzentrierter arbeiten. Allerdings fehlt mir manchmal das spontane Gespräch mit Kolleginnen in der Kaffeeküche. Deshalb halte ich ein hybrides Modell für die beste Lösung."),
            Q(e.Id, 5, ExamSkillSection.Reading, "Welches Modell hält die Autorin laut Text für ideal?",
                new[]{"100% Homeoffice", "100% im Büro", "Ein hybrides Modell (Büro und Homeoffice gemischt)", "Nur Nachtschicht"}, "Ein hybrides Modell (Büro und Homeoffice gemischt)",
                "Câu cuối: 'Deshalb halte ich ein hybrides Modell für die beste Lösung.'"),
            Q(e.Id, 6, ExamSkillSection.Writing, "Grammatik B1 (Relativsatz): 'Das ist die Entscheidung, ___ mein Leben verändert hat.'",
                new[]{"der", "die", "das", "den"}, "die",
                "'die Entscheidung' là danh từ giống cái (f.), làm chủ ngữ trong mệnh đề quan hệ → đại từ quan hệ 'die'."),
            Q(e.Id, 7, ExamSkillSection.Writing, "Schreiben B1 (Meinung äußern): Welche Formulierung passt am besten in einen B1-Aufsatz?",
                new[]{"Ich denke ja so halt.", "Meiner Meinung nach bietet das Lernen in einer Gruppe große Vorteile.", "Gruppe gut, allein schlecht.", "Mir egal eigentlich."}, "Meiner Meinung nach bietet das Lernen in einer Gruppe große Vorteile.",
                "'Meiner Meinung nach + V + S...' là mẫu câu bày tỏ quan điểm ăn điểm chuẩn Goethe B1.")
        };
        return e;
    }

    private static Exam BuildB2()
    {
        var e = new Exam
        {
            LanguageCode = "de", LevelTag = "B2", ExamType = "Goethe-Zertifikat B2 · Quốc tế",
            Title = "Goethe-Zertifikat B2 — Đề thi Chuẩn Quốc tế",
            Description = "Chuẩn Goethe B2: Hören thảo luận chuyên đề, Lesen báo chí phân tích, Ngữ pháp B2 (Passiv, Konjunktiv II, Genitiv, je...desto) & Schreiben.",
            DurationMinutes = 20, PassScorePercent = 70, XpReward = 130
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "Hören (Diskussion): Welches Argument bringt der Sprecher für Mehrsprachigkeit im Beruf?",
                new[]{"Sie ersetzt Fachwissen vollständig.", "Sie erleichtert internationale Zusammenarbeit und kulturelles Verständnis.", "Sie verkürzt die Urlaubszeit.", "Sie ist nur für Übersetzer wichtig."}, "Sie erleichtert internationale Zusammenarbeit und kulturelles Verständnis.",
                "Diễn giả nêu: 'fördert nicht nur die internationale Zusammenarbeit, sondern auch das tiefere Verständnis für andere Arbeitskulturen.'",
                audio: "In global vernetzten Unternehmen ist Mehrsprachigkeit längst mehr als ein nettes Extra. Sie fördert nicht nur die internationale Zusammenarbeit, sondern auch das tiefere Verständnis für andere Arbeitskulturen."),
            Q(e.Id, 1, ExamSkillSection.Listening, "Hören (Vortrag): Was ist laut der Studie entscheidend für nachhaltigen Lernerfolg?",
                new[]{"Teure Nachhilfe", "Regelmäßige Wiederholung in steigenden Zeitabständen", "Nur Grammatiktabellen auswendig lernen", "Einmal im Monat fünf Stunden lernen"}, "Regelmäßige Wiederholung in steigenden Zeitabständen",
                "Đoạn nghe giải thích nguyên lý SRS: 'regelmäßige Wiederholung in systematisch wachsenden Zeitabständen'.",
                audio: "Unsere kognitive Forschung zeigt eindeutig: Nicht die einmalige Lernmarathon-Sitzung, sondern die regelmäßige Wiederholung in systematisch wachsenden Zeitabständen verankert Wortschatz dauerhaft im Langzeitgedächtnis."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "Grammatik B2 (Präposition mit Genitiv): '___ des starken Verkehrs erreichten wir den Flughafen pünktlich.'",
                new[]{"Wegen", "Trotz", "Durch", "Gegen"}, "Trotz",
                "'Trotz + Genitiv' mang nghĩa nhượng bộ 'Mặc dù giao thông đông đúc... vẫn đến kịp'."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "Grammatik B2 (Proportionalsatz): '___ öfter man laut spricht, ___ sicherer wird die Aussprache.'",
                new[]{"So ... wie", "Je ... desto", "Entweder ... oder", "Weder ... noch"}, "Je ... desto",
                "Cấu trúc so sánh càng... càng... chuẩn B2: 'Je + so sánh hơn (động từ cuối), desto + so sánh hơn + động từ'."),
            Q(e.Id, 4, ExamSkillSection.Reading, "Lesen B2 (Artikel): Welche Herausforderung der Digitalisierung nennt der Text?",
                new[]{"Mangel an Smartphones", "Ständige Erreichbarkeit kann zu digitaler Erschöpfung führen", "Hohe Druckkosten für Zeitungen", "Fehlende Fremdsprachenkurse"}, "Ständige Erreichbarkeit kann zu digitaler Erschöpfung führen",
                "Bài báo cảnh báo sự kết nối liên tục gây kiệt sức số ('permanente Erreichbarkeit führt nicht selten zu digitaler Erschöpfung').",
                excerpt: "Digitale Arbeitswerkzeuge haben Prozesse enorm beschleunigt und flexible Arbeitsmodelle ermöglicht. Gleichzeitig warnen Arbeitspsychologen vor den Schattenseiten: Permanente Erreichbarkeit verwischt die Grenze zwischen Beruf und Freizeit und führt nicht selten zu digitaler Erschöpfung."),
            Q(e.Id, 5, ExamSkillSection.Reading, "Was bedeutet der Ausdruck 'die Grenze verwischen' im Kontext?",
                new[]{"Eine Mauer bauen", "Unterschiede unklar machen", "Eine Grenze überschreiten", "Arbeitszeiten verdoppeln"}, "Unterschiede unklar machen",
                "'die Grenze verwischen' = làm mờ nhòa ranh giới giữa công việc và đời tư."),
            Q(e.Id, 6, ExamSkillSection.Writing, "Grammatik B2 (Passiv mit Modalverb): 'Alle Bewerbungsunterlagen ___ bis Freitag ___.'",
                new[]{"müssen ... eingereicht werden", "müssen ... einreichen werden", "werden ... eingereicht müssen", "muss ... einreicht werden"}, "müssen ... eingereicht werden",
                "Bị động với động từ khuyết thiếu: 'Modalverb (chia) + ... + Partizip II + werden'."),
            Q(e.Id, 7, ExamSkillSection.Writing, "Schreiben B2 (Beschwerde): Welche Formulierung ist stilistisch angemessen und höflich?",
                new[]{"Ihr Service ist total schlecht, geben Sie Geld zurück!", "Aufgrund der genannten Mängel bitte ich Sie um eine angemessene Rückerstattung.", "Ich bin sehr wütend auf Ihre Firma!", "Warum funktioniert bei Ihnen gar nichts?"}, "Aufgrund der genannten Mängel bitte ich Sie um eine angemessene Rückerstattung.",
                "Thư phàn nàn B2 luôn giữ thái độ trang trọng, khách quan ('Aufgrund der genannten Mängel bitte ich Sie...').")
        };
        return e;
    }

    private static Exam BuildC1()
    {
        var e = new Exam
        {
            LanguageCode = "de", LevelTag = "C1", ExamType = "Goethe-Zertifikat C1 / TestDaF · Quốc tế",
            Title = "Goethe-Zertifikat C1 & TestDaF — Đề chuẩn Học thuật",
            Description = "Chuẩn Goethe C1 & TestDaF vào Đại học Đức: Hören bài giảng học thuật, Nominalisierung, Partizipialattribute & Đọc hiểu chuyên sâu.",
            DurationMinutes = 22, PassScorePercent = 70, XpReward = 145
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "Hören (Vorlesung): Welche Erkenntnis hebt die Professorin hervor?",
                new[]{"Fehler beim Sprechen sollten bestraft werden.", "Konstruktive Fehleranalyse beschleunigt den Erwerb komplexer Strukturen maßgeblich.", "Erwachsene können keine Akzente verbessern.", "Lesen ist unwichtiger als Schreiben."}, "Konstruktive Fehleranalyse beschleunigt den Erwerb komplexer Strukturen maßgeblich.",
                "Giáo sư nhấn mạnh: 'eine differenzierte, zeitnahe Rückmeldung zu Aussprache- und Strukturfehlern trägt maßgeblich zum Fortschritt bei.'",
                audio: "In der modernen Sprachlehrforschung betrachtet man Fehler längst nicht mehr als Versagen. Vielmehr belegen Langzeitstudien, dass eine differenzierte, zeitnahe Rückmeldung zu Aussprache- und Strukturfehlern maßgeblich zum Fortschritt beiträgt."),
            Q(e.Id, 1, ExamSkillSection.Listening, "Hören (Interview): Warum warnt der Ökonom vor voreiligen Schlussfolgerungen?",
                new[]{"Die Datenbasis umfasst erst einen sehr kurzen Zeitraum.", "Niemand interessiert sich für die Statistik.", "Der Bericht wurde nicht übersetzt.", "Die Ergebnisse sind vertraulich."}, "Die Datenbasis umfasst erst einen sehr kurzen Zeitraum.",
                "Nhà kinh tế lưu ý cơ sở dữ liệu chỉ mới khảo sát giai đoạn ngắn ('umfasst lediglich zwei Quartale').",
                audio: "Obwohl die aktuellen Zahlen ermutigend wirken, sollten wir die Tragweite dieser Entwicklung kritisch hinterfragen, da die Datenbasis lediglich zwei Quartale umfasst."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "C1 Nominalstil: 'Da sich die Rahmenbedingungen verändert haben...' entspricht nominalisiert:",
                new[]{"Infolge der veränderten Rahmenbedingungen...", "Trotz der veränderten Rahmenbedingungen...", "Ohne die veränderten Rahmenbedingungen...", "Statt der veränderten Rahmenbedingungen..."}, "Infolge der veränderten Rahmenbedingungen...",
                "'Da' (nguyên nhân) khi danh từ hóa chuẩn C1 chuyển thành 'Infolge + Genitiv' (do/vì hệ quả của...)."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "C1 Partizipialattribut: 'Die ___ Ergebnisse bestätigen unsere Hypothese.' (Ergebnisse, die gestern veröffentlicht wurden)",
                new[]{"gestern veröffentlichenden", "gestern veröffentlichten", "gestern zu veröffentlichenden", "gestern veröffentliche"}, "gestern veröffentlichten",
                "Nghĩa bị động đã hoàn thành ('veröffentlicht wurden') dùng Partizip II làm định ngữ: 'die gestern veröffentlichten Ergebnisse'."),
            Q(e.Id, 4, ExamSkillSection.Reading, "Lesen C1: Welche Wechselwirkung beschreibt der wissenschaftliche Abschnitt?",
                new[]{"Zwischen Schlafmangel und sportlicher Ausdauer", "Zwischen aktivem Sprechen und dem vertieften Hörverständnis", "Zwischen Buchpreisen und Bibliotheken", "Zwischen Wetter und Arbeitszeiten"}, "Zwischen aktivem Sprechen und dem vertieften Hörverständnis",
                "Đoạn học thuật nêu rõ tương tác hai chiều giữa nói chủ động và nghe hiểu sâu sắc.",
                excerpt: "Neurolinguistische Untersuchungen veranschaulichen eine enge Wechselwirkung zwischen Sprachproduktion und Hörverstehen: Wer neue Lautmuster regelmäßig selbst artikuliert, schärft zugleich die auditive Differenzierungsfähigkeit und erkennt feine Nuancen im gesprochenen Diskurs wesentlich rascher."),
            Q(e.Id, 5, ExamSkillSection.Reading, "Welches Verb im Text bedeutet 'etwas anschaulich deutlich machen'?",
                new[]{"artikulieren", "schärfen", "veranschaulichen", "erkennen"}, "veranschaulichen",
                "'veranschaulichen' = minh họa trực quan, làm sáng tỏ."),
            Q(e.Id, 6, ExamSkillSection.Writing, "Wissenschaftlicher Stil (C1/TestDaF): Welcher Satz klingt am objektivsten?",
                new[]{"Die Grafik beweist mir total klar, dass Onlinekurse super sind.", "Der Grafik lässt sich entnehmen, dass die Nachfrage nach digitalen Sprachkursen stetig ansteigt.", "Man sieht hier halt mehr Onlinekurse.", "Alle Leute lieben jetzt digitale Kurse."}, "Der Grafik lässt sich entnehmen, dass die Nachfrage nach digitalen Sprachkursen stetig ansteigt.",
                "'Der Grafik lässt sich entnehmen, dass...' (Có thể rút ra từ biểu đồ rằng...) là cấu trúc mô tả biểu đồ vàng của TestDaF / Goethe C1."),
            Q(e.Id, 7, ExamSkillSection.Writing, "Grammatik C1 (Konditional): '___ Sie weitere Informationen benötigen, stehen wir Ihnen jederzeit zur Verfügung.'",
                new[]{"Obwohl", "Sofern", "Indem", "Während"}, "Sofern",
                "'Sofern' (= falls/wenn, mang sắc thái trang trọng C1: trong trường hợp quý vị cần thêm thông tin...).")
        };
        return e;
    }

    private static Exam BuildC2()
    {
        var e = new Exam
        {
            LanguageCode = "de", LevelTag = "C2", ExamType = "Goethe-Zertifikat C2 (GDS) · Quốc tế",
            Title = "Goethe-Zertifikat C2 (GDS) — Đề thi Bậc Thầy Quốc tế",
            Description = "Chuẩn Großes Deutsches Sprachdiplom C2: Konjunktiv I báo chí, Funktionsverbgefüge tinh tế, Đọc hiểu bình luận văn hóa và Diễn đạt bậc thầy.",
            DurationMinutes = 25, PassScorePercent = 75, XpReward = 160
        };
        e.Questions = new List<ExamQuestion>
        {
            Q(e.Id, 0, ExamSkillSection.Listening, "Hören C2 (Kulturkritik): Was würdigt der Rezensent besonders an dem Essayband?",
                new[]{"Die einfache Alltagssprache", "Die gedankliche Scharfsinnigkeit und sprachliche Vielschichtigkeit", "Die vielen farbigen Illustrationen", "Die Kürze der Kapitel"}, "Die gedankliche Scharfsinnigkeit und sprachliche Vielschichtigkeit",
                "Nhà phê bình ca ngợi sự sắc sảo tư duy và đa tầng ngôn ngữ.",
                audio: "Selten begegnet man einem Essayband, der gesellschaftliche Umbrüche mit derartiger Scharfsinnigkeit seziert und dabei eine bemerkenswerte sprachliche Vielschichtigkeit wahrt."),
            Q(e.Id, 1, ExamSkillSection.Listening, "Hören C2 (Debatte): Was meint die Rednerin mit 'dieser Entwicklung Rechnung tragen'?",
                new[]{"Eine Rechnung im Restaurant bezahlen", "Eine neue Realität angemessen berücksichtigen und darauf reagieren", "Gegen eine Reform protestieren", "Die Kosten halbieren"}, "Eine neue Realität angemessen berücksichtigen und darauf reagieren",
                "Cụm danh động từ C2 'einer Sache (Dat) Rechnung tragen' = tính đến, đáp ứng phù hợp với một thực tế mới.",
                audio: "Bildungspolitik darf nicht im Gestern verharren; sie muss dem rasanten technologischen Wandel konstruktiv Rechnung tragen."),
            Q(e.Id, 2, ExamSkillSection.Vocabulary, "C2 Funktionsverbgefüge: 'Der Ausschuss wird Ihren Vorschlag ernsthaft in Erwägung ___.'",
                new[]{"nehmen", "ziehen", "stellen", "bringen"}, "ziehen",
                "Cụm cố định chuẩn C2: 'etwas in Erwägung ziehen' (= erwägen: cân nhắc nghiêm túc)."),
            Q(e.Id, 3, ExamSkillSection.Vocabulary, "C2 Indirekte Rede (Konjunktiv I in der Presse): 'Die Ministerin erklärte, das Gesetz ___ ab Januar in Kraft.'",
                new[]{"tritt", "trete", "trat", "getreten"}, "trete",
                "Tường thuật gián tiếp báo chí Đức dùng Konjunktiv I: 'treten' (er/sie/es) → 'trete'."),
            Q(e.Id, 4, ExamSkillSection.Reading, "Lesen C2 (Feuilleton): Welche Kernaussage vertritt der Text über Sprache und Denken?",
                new[]{"Sprache ist lediglich ein neutrales Etikett für fertige Gedanken.", "Wer eine neue Sprache tiefgehend erschließt, gewinnt zugleich neue Denkräume und Perspektiven.", "Übersetzungen sind stets identisch mit dem Original.", "Beharrlichkeit spielt beim Spracherwerb keine Rolle."}, "Wer eine neue Sprache tiefgehend erschließt, gewinnt zugleich neue Denkräume und Perspektiven.",
                "Bài bình luận nhấn mạnh việc chinh phục ngôn ngữ mới mở ra không gian tư duy và góc nhìn mới.",
                excerpt: "Jede Sprache strukturiert die Wirklichkeit auf unverkennbare Weise. Wer sich mit Beharrlichkeit in ein fremdes Idiom einarbeitet, eignete sich nicht bloß Vokabeln an, sondern erschließt neue Denkräume, deren feine Nuancen sich einer oberflächlichen Übertragung beharrlich entziehen."),
            Q(e.Id, 5, ExamSkillSection.Reading, "Was bedeutet 'sich einer Übertragung entziehen' im letzten Satz?",
                new[]{"Lässt sich nicht vollständig und verlustfrei übersetzen", "Wird im Fernsehen übertragen", "Kann sehr leicht kopiert werden", "Ist gesetzlich verboten"}, "Lässt sich nicht vollständig und verlustfrei übersetzen",
                "'sich etw. (Dat) entziehen' = vượt khỏi khả năng nắm bắt/chuyển dịch trọn vẹn."),
            Q(e.Id, 6, ExamSkillSection.Writing, "Stilistik C2: Welcher Satz drückt eine gleichzeitige Begleiterscheinung am präzisesten aus?",
                new[]{"Kulturelle Öffnung geht häufig mit einer Bereicherung des Wortschatzes einher.", "Kulturelle Öffnung geht mit Wortschatz zusammen weg.", "Kulturelle Öffnung macht Wörter einher.", "Wortschatz einhergeht mit Öffnung."}, "Kulturelle Öffnung geht häufig mit einer Bereicherung des Wortschatzes einher.",
                "Động từ tách C2 'mit etwas (Dat) einhergehen' = song hành, đi kèm với điều gì đó."),
            Q(e.Id, 7, ExamSkillSection.Writing, "Wählen Sie das passendste C2-Adjektiv: 'Ihre ___ Forschungsarbeit setzte internationale Maßstäbe.'",
                new[]{"wegweisende", "bequeme", "zufällige", "flüchtige"}, "wegweisende",
                "'wegweisend' = mang tính mở đường, tiên phong định hướng chuẩn mực quốc tế.")
        };
        return e;
    }
}
