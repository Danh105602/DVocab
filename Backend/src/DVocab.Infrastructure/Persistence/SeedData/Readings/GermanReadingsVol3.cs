using DVocab.Application.DTOs;
using DVocab.Domain.Entities;

namespace DVocab.Infrastructure.Persistence.SeedData.Readings;

public static class GermanReadingsVol3
{
    public static List<ReadingPassage> Build() => new()
    {
        // ==================== A1 (2 new) ====================
        ReadingCatalog.Build(
            "de", "A1", "Tin nhắn hẹn bạn cuối tuần",
            "Einladung zum Picknick im Stadtpark",
            "Hallo Anna! Am Sonntag scheint endlich die Sonne und es wird warm. Ich möchte um 11 Uhr ein kleines Picknick im Stadtpark machen. Kommst du mit?\n\nIch bringe frische Brötchen, Käse und Apfelsaft mit. Kannst du vielleicht etwas Obst oder Kuchen mitbringen? Wir treffen uns direkt am Haupteingang neben dem kleinen Café.\n\nSchreib mir bitte kurz bis Samstagabend! Ich freue mich schon sehr auf dich.",
            "",
            "Chào Anna! Chủ nhật trời cuối cùng cũng nắng và ấm lên rồi. Mình muốn tổ chức một buổi dã ngoại nhỏ lúc 11 giờ trong công viên thành phố. Cậu đi cùng nhé?\n\nMình sẽ mang bánh mì tươi, phô mai và nước ép táo. Cậu có thể mang thêm ít trái cây hoặc bánh ngọt không? Tụi mình gặp nhau ngay cổng chính cạnh quán cà phê nhỏ nhé.\n\nNhắn lại cho mình trước tối thứ Bảy nhé! Mình rất mong được gặp cậu.",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "endlich", Phonetic = "/ˈɛntlɪç/", MeaningVi = "Cuối cùng thì", PartOfSpeech = "Adv" },
                new ReadingGlossaryEntryDto { Word = "mitbringen", Phonetic = "/ˈmɪtˌbʁɪŋən/", MeaningVi = "Mang theo cùng", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "Haupteingang", Phonetic = "/ˈhaʊ̯ptˌaɪ̯nɡaŋ/", MeaningVi = "Cổng chính", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "Obst", Phonetic = "/oːpst/", MeaningVi = "Trái cây", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "sich freuen auf", Phonetic = "/zɪç ˈfʁɔɪ̯ən aʊ̯f/", MeaningVi = "Háo hức mong chờ", PartOfSpeech = "Verb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de3-a1-1", Question = "Wo treffen sich die Freunde am Sonntag?", Options = new() { "Am Bahnhof", "Am Haupteingang neben dem Café", "In der Schule", "Im Supermarkt" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: 'direkt am Haupteingang neben dem kleinen Café'." }
            }),

        ReadingCatalog.Build(
            "de", "A1", "Thông báo khóa học tiếng Đức",
            "Neuer Deutschkurs für Anfänger",
            "Herzlich willkommen an der Sprachschule Fokus! Ab dem 10. Oktober beginnt unser neuer Deutschkurs für das Niveau A1. Der Unterricht findet immer montags, mittwochs und freitags von 18:00 bis 20:00 Uhr statt.\n\nJede Gruppe hat maximal zwölf Teilnehmer, damit alle viel sprechen können. Das Kursbuch und die Audio-Dateien sind im Preis von 180 Euro bereits enthalten.\n\nSie können sich online oder persönlich im Büro anmelden.",
            "",
            "Chào mừng đến với Trường Ngoại ngữ Fokus! Từ ngày 10 tháng 10, khóa tiếng Đức mới trình độ A1 bắt đầu khai giảng. Lớp học diễn ra vào thứ Hai, thứ Tư và thứ Sáu từ 18:00 đến 20:00.\n\nMỗi lớp tối đa 12 học viên để ai cũng được luyện nói nhiều. Sách giáo trình và file âm thanh đã bao gồm trong học phí 180 Euro.\n\nBạn có thể đăng ký trực tuyến hoặc trực tiếp tại văn phòng.",
            3, 30,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "stattfinden", Phonetic = "/ˈʃtatˌfɪndn̩/", MeaningVi = "Diễn ra, được tổ chức", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "Teilnehmer", Phonetic = "/ˈtaɪ̯lneːmɐ/", MeaningVi = "Học viên, người tham gia", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "enthalten", Phonetic = "/ɛntˈhaltn̩/", MeaningVi = "Bao gồm", PartOfSpeech = "Adj/Verb" },
                new ReadingGlossaryEntryDto { Word = "anmelden", Phonetic = "/ˈanˌmɛldn̩/", MeaningVi = "Đăng ký", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "persönlich", Phonetic = "/pɛɐ̯ˈzøːnlɪç/", MeaningVi = "Trực tiếp, cá nhân", PartOfSpeech = "Adj" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de3-a1-2", Question = "Wie viele Teilnehmer hat jede Gruppe maximal?", Options = new() { "Sechs", "Zehn", "Zwölf", "Zwanzig" }, CorrectIndex = 2, ExplanationVi = "Đoạn 2: 'Jede Gruppe hat maximal zwölf Teilnehmer'." }
            }),

        // ==================== A2 (2 new) ====================
        ReadingCatalog.Build(
            "de", "A2", "Hệ thống hoàn vỏ chai Pfand tại Đức",
            "Wie funktioniert das Pfandsystem in Deutschland?",
            "Wer zum ersten Mal in Deutschland ein Getränk im Supermarkt kauft, wundert sich oft über den Kassenbon: Zusätzlich zum Getränkepreis bezahlt man meist 25 Cent Pfand für Plastikflaschen und Dosen.\n\nDas Geld bekommt man aber ganz einfach zurück! Fast jeder Supermarkt hat einen Pfandautomaten am Eingang. Man wirft die leeren Flaschen hinein, drückt auf den Knopf und erhält einen Pfandbon, den man direkt an der Kasse einlösen kann.\n\nDank dieses Systems werden über 95 Prozent der Getränkeflaschen sauber gesammelt und recycelt.",
            "",
            "Ai lần đầu mua nước uống ở siêu thị Đức thường ngạc nhiên khi nhìn hóa đơn: ngoài giá nước còn trả thêm 25 xu tiền đặt cọc vỏ chai (Pfand) cho chai nhựa và lon.\n\nNhưng bạn lấy lại số tiền đó cực kỳ dễ! Hầu như siêu thị nào cũng có máy thu hồi vỏ chai ở cửa vào. Chỉ cần cho chai rỗng vào, bấm nút nhận phiếu tiền cọc rồi đổi trực tiếp tại quầy thu ngân.\n\nNhờ hệ thống này mà hơn 95% chai nước được thu gom sạch sẽ và tái chế.",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Pfand", Phonetic = "/p͡fant/", MeaningVi = "Tiền đặt cọc vỏ chai hoàn lại", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "Kassenbon", Phonetic = "/ˈkasn̩bɔ̃ː/", MeaningVi = "Hóa đơn thu ngân", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "Automat", Phonetic = "/aʊ̯toˈmaːt/", MeaningVi = "Máy tự động", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "einlösen", Phonetic = "/ˈaɪ̯nˌløːzn̩/", MeaningVi = "Đổi phiếu lấy tiền / sử dụng voucher", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "recyceln", Phonetic = "/ʁiˈsaɪ̯kl̩n/", MeaningVi = "Tái chế", PartOfSpeech = "Verb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de3-a2-1", Question = "Wie bekommt man das Pfandgeld zurück?", Options = new() { "Man wirft Flaschen in den Hausmüll", "Man gibt leere Flaschen am Pfandautomaten ab und löst den Bon an der Kasse ein", "Man ruft die Polizei an", "Das Geld bekommt man nie zurück" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: trả vỏ chai ở máy Pfandautomat và đổi phiếu ở quầy thu ngân." }
            }),

        ReadingCatalog.Build(
            "de", "A2", "Chợ Giáng Sinh truyền thống",
            "Zauberhafte Weihnachtsmärkte im Dezember",
            "Im Dezember verwandeln sich die Altstädte in ganz Deutschland in festliche Weihnachtsmärkte. Zwischen geschmückten Holzhütten duftet es überall nach gebrannten Mandeln, Lebkuchen und heißem Kinderpunsch.\n\nViele Besucher kaufen hier handgemachten Baumschmuck oder warme Wollschals als Geschenke für ihre Familie. Besonders schön ist die Stimmung am frühen Abend, wenn tausende Lichter leuchten und Chöre traditionelle Lieder singen.\n\nFür Einheimische und Touristen gehört ein Besuch auf dem Weihnachtsmarkt einfach zum Winter dazu.",
            "",
            "Tháng Mười Hai, các khu phố cổ khắp nước Đức biến thành những khu chợ Giáng Sinh rực rỡ. Giữa các gian nhà gỗ trang hoàng lộng lẫy tỏa hương hạnh nhân rang, bánh gừng và trà trái cây nóng.\n\nNhiều du khách mua đồ trang trí cây thông thủ công hoặc khăn len ấm làm quà cho gia đình. Không khí đẹp nhất là lúc chập tối khi hàng nghìn ánh đèn bừng sáng và dàn hợp xướng hát những khúc nhạc truyền thống.",
            4, 35,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Altstadt", Phonetic = "/ˈaltʃtat/", MeaningVi = "Khu phố cổ", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "duften", Phonetic = "/ˈdʊftn̩/", MeaningVi = "Tỏa hương thơm", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "handgemacht", Phonetic = "/ˈhantɡəˌmaxt/", MeaningVi = "Làm thủ công", PartOfSpeech = "Adj" },
                new ReadingGlossaryEntryDto { Word = "Stimmung", Phonetic = "/ˈʃtɪmʊŋ/", MeaningVi = "Không khí, tâm trạng", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "Einheimische", Phonetic = "/ˈaɪ̯nhaɪ̯mɪʃə/", MeaningVi = "Người dân địa phương", PartOfSpeech = "Nomen" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de3-a2-2", Question = "Wann ist die Stimmung auf dem Weihnachtsmarkt besonders schön?", Options = new() { "Um 6 Uhr morgens", "Am frühen Abend, wenn die Lichter leuchten", "Im Juli", "Nach Mitternacht" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: vào buổi tối sớm khi hàng nghìn ánh đèn tỏa sáng." }
            }),

        // ==================== B1 (2 new) ====================
        ReadingCatalog.Build(
            "de", "B1", "Hệ thống đào tạo nghề kép (Ausbildung)",
            "Warum die duale Ausbildung in Deutschland so beliebt ist",
            "In Deutschland beginnen viele junge Menschen nach der Schule kein klassisches Studium, sondern eine duale Ausbildung. Das Besondere daran ist die enge Verbindung von Theorie und Praxis: Auszubildende verbringen ein bis zwei Tage pro Woche in der Berufsschule und arbeiten an den übrigen Tagen direkt in einem Betrieb.\n\nSchon während der zwei- bis dreijährigen Ausbildungszeit erhalten sie eine monatliche Vergütung und sammeln wertvolle Berufserfahrung. Viele Unternehmen übernehmen ihre Azubis nach bestandener Prüfung direkt in eine feste Stelle.\n\nDieses Modell sorgt dafür, dass die Jugendarbeitslosigkeit in Deutschland vergleichsweise niedrig bleibt.",
            "",
            "Ở Đức, nhiều bạn trẻ sau phổ thông không học đại học thuần túy mà chọn hệ đào tạo nghề kép (Ausbildung). Điểm đặc biệt là sự gắn kết chặt giữa lý thuyết và thực hành: học viên học 1–2 ngày/tuần tại trường nghề và làm việc trực tiếp tại doanh nghiệp vào các ngày còn lại.\n\nNgay trong 2–3 năm đào tạo, học viên đã nhận lương hàng tháng và tích lũy kinh nghiệm quý giá. Nhiều công ty nhận thẳng học viên vào làm chính thức sau khi thi đỗ, giúp tỷ lệ thất nghiệp thanh niên ở Đức luôn thấp.",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Ausbildung", Phonetic = "/ˈaʊ̯sbɪldʊŋ/", MeaningVi = "Đào tạo nghề", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "Betrieb", Phonetic = "/bəˈtʁiːp/", MeaningVi = "Doanh nghiệp, cơ sở sản xuất", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "Vergütung", Phonetic = "/fɛɐ̯ˈɡyːtʊŋ/", MeaningVi = "Tiền thù lao, trợ cấp lương", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "übernehmen", Phonetic = "/yːbɐˈneːmən/", MeaningVi = "Tiếp nhận chính thức", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "Arbeitslosigkeit", Phonetic = "/ˈaʁbaɪ̯t͡sloːzɪçkaɪ̯t/", MeaningVi = "Tình trạng thất nghiệp", PartOfSpeech = "Nomen" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de3-b1-1", Question = "Was ist das Besondere an der dualen Ausbildung?", Options = new() { "Man lernt nur online", "Die enge Verbindung von Berufsschule (Theorie) und Betrieb (Praxis)", "Sie dauert zehn Jahre", "Man bekommt kein Gehalt" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: kết hợp chặt giữa học lý thuyết ở trường nghề và thực hành tại doanh nghiệp." }
            }),

        ReadingCatalog.Build(
            "de", "B1", "Vé tàu toàn quốc Deutschlandticket",
            "Mit einem Ticket quer durch Deutschland",
            "Seit der Einführung des Deutschlandtickets nutzen Millionen Pendler und Reisende ein einziges monatliches Abonnement für Busse, Straßenbahnen, U-Bahnen und Regionalzüge im gesamten Land. Früher musste man für jede Region unterschiedliche Tarife und komplizierte Zonenpläne verstehen.\n\nHeute genügt ein digitales Ticket auf dem Smartphone, was den Umstieg vom eigenen Auto auf öffentliche Verkehrsmittel deutlich erleichtert. Nur Fernverkehrszüge wie ICE oder IC sind nicht im Angebot enthalten.\n\nVerkehrsforscher sehen darin einen wichtigen Schritt zu klimafreundlicher Mobilität, fordern jedoch zugleich größere Investitionen in pünktliche Schienennetze.",
            "",
            "Từ khi ra mắt vé Deutschlandticket, hàng triệu người đi làm và du khách dùng duy nhất một gói vé tháng cho xe buýt, tàu điện mặt đất, tàu điện ngầm và tàu vùng trên toàn nước Đức. Trước kia mỗi vùng lại có bảng giá và bản đồ phân khu phức tạp riêng.\n\nNay chỉ cần một vé điện tử trên điện thoại, giúp việc chuyển từ ô tô cá nhân sang giao thông công cộng dễ hơn hẳn (chỉ trừ tàu đường dài ICE/IC).",
            5, 45,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Pendler", Phonetic = "/ˈpɛndlɐ/", MeaningVi = "Người đi làm hằng ngày bằng phương tiện", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "Abonnement", Phonetic = "/abɔnəˈmɑ̃ː/", MeaningVi = "Gói thuê bao định kỳ", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "Fernverkehr", Phonetic = "/ˈfɛʁnfɛɐ̯keːɐ̯/", MeaningVi = "Giao thông đường dài", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "Umstieg", Phonetic = "/ˈʊmʃtiːk/", MeaningVi = "Sự chuyển đổi sang", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "Schienennetz", Phonetic = "/ˈʃiːnənˌnɛt͡s/", MeaningVi = "Mạng lưới đường sắt", PartOfSpeech = "Nomen" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de3-b1-2", Question = "Welche Züge sind im Deutschlandticket NICHT enthalten?", Options = new() { "U-Bahnen", "Regionalzüge", "Straßenbahnen", "Fernverkehrszüge wie ICE und IC" }, CorrectIndex = 3, ExplanationVi = "Đoạn 2: 'Nur Fernverkehrszüge wie ICE oder IC sind nicht im Angebot enthalten'." }
            }),

        // ==================== B2 (2 new) ====================
        ReadingCatalog.Build(
            "de", "B2", "Kinh tế & Chuyển đổi năng lượng Đức",
            "Die Energiewende: Chancen und Hürden auf dem Weg zur Klimaneutralität",
            "Mit der sogenannten Energiewende verfolgt Deutschland das ehrgeizige Ziel, seine Strom- und Wärmeversorgung weitgehend auf erneuerbare Quellen umzustellen. Windkraftanlagen im Norden und Photovoltaik im Süden liefern bereits mehr als die Hälfte des jährlichen Stromverbrauchs.\n\nDennoch steht der Umbau vor erheblichen technischen Herausforderungen: Da Wind und Sonne wetterabhängig schwanken, müssen leistungsfähige Stromtrassen von Nord nach Süd ausgebaut und moderne Großspeicher errichtet werden. Gleichzeitig benötigt die energieintensive Industrie planbare Strompreise, um international wettbewerbsfähig zu bleiben.",
            "",
            "Với tiến trình chuyển dịch năng lượng (Energiewende), Đức theo đuổi mục tiêu đầy tham vọng chuyển phần lớn nguồn điện và sưởi sang năng lượng tái tạo. Điện gió miền Bắc và điện mặt trời miền Nam đã cung cấp hơn một nửa lượng điện tiêu thụ hằng năm.\n\nTuy nhiên vẫn còn nhiều thách thức kỹ thuật: vì gió và nắng biến động theo thời tiết, Đức cần mở rộng đường dây tải điện Bắc–Nam và xây các hệ thống lưu trữ lớn, đồng thời giữ giá điện ổn định để ngành công nghiệp duy trì sức cạnh tranh.",
            6, 55,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "ehrgeizig", Phonetic = "/ˈeːɐ̯ɡaɪ̯t͡sɪç/", MeaningVi = "Đầy tham vọng", PartOfSpeech = "Adj" },
                new ReadingGlossaryEntryDto { Word = "schwanken", Phonetic = "/ˈʃvaŋkn̩/", MeaningVi = "Dao động, biến động", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "Stromtrasse", Phonetic = "/ˈʃtʁoːmˌtʁasə/", MeaningVi = "Tuyến đường dây truyền tải điện", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "wettbewerbsfähig", Phonetic = "/ˈvɛtbəvɛʁpsˌfɛːɪç/", MeaningVi = "Có sức cạnh tranh", PartOfSpeech = "Adj" },
                new ReadingGlossaryEntryDto { Word = "Hürde", Phonetic = "/ˈhʏʁdə/", MeaningVi = "Rào cản, trở ngại", PartOfSpeech = "Nomen" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de3-b2-1", Question = "Warum sind neue Stromtrassen und Großspeicher notwendig?", Options = new() { "Weil erneuerbare Energien wetterabhängig schwanken", "Weil niemand Strom braucht", "Weil der Süden keine Sonne hat", "Weil Windkraft verboten wurde" }, CorrectIndex = 0, ExplanationVi = "Đoạn 2: gió và nắng dao động theo thời tiết nên cần truyền tải Bắc–Nam và kho lưu trữ." }
            }),

        ReadingCatalog.Build(
            "de", "B2", "Văn hóa làm việc & Sự đúng giờ",
            "Feierabend und Pünktlichkeit: Arbeitskultur in Deutschland verstehen",
            "Internationale Fachkräfte, die neu in deutschen Unternehmen starten, bemerken rasch zwei prägende Merkmale der Arbeitskultur: klare Kommunikation und eine strikte Trennung von Beruf und Privatleben. Feedback in Meetings wird meist direkt und sachlich formuliert—nicht als persönliche Kritik, sondern um Probleme effizient zu lösen.\n\nEbenso hoch geschätzt wird der 'Feierabend': Nach Ende der vereinbarten Arbeitszeit erwarten Vorgesetzte in der Regel keine Antworten auf dienstliche E-Mails. Wer verlässlich und konzentriert arbeitet, genießt sowohl hohes Vertrauen im Team als auch echte Erholung nach Dienstschluss.",
            "",
            "Chuyên gia quốc tế mới vào công ty Đức nhanh chóng nhận ra hai nét đặc trưng: giao tiếp thẳng thắn và ranh giới rạch ròi giữa công việc và đời tư. Phản hồi trong họp thường trực diện, khách quan nhằm giải quyết vấn đề hiệu quả chứ không công kích cá nhân.\n\n'Feierabend' (giờ tan làm) cũng được tôn trọng cao độ: sau giờ làm việc thỏa thuận, sếp thường không đòi hỏi trả lời email công việc.",
            6, 55,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "prägend", Phonetic = "/ˈpʁɛːɡn̩t/", MeaningVi = "Mang tính định hình, đặc trưng", PartOfSpeech = "Adj" },
                new ReadingGlossaryEntryDto { Word = "sachlich", Phonetic = "/ˈzaxlɪç/", MeaningVi = "Khách quan, thực tế", PartOfSpeech = "Adj" },
                new ReadingGlossaryEntryDto { Word = "Feierabend", Phonetic = "/ˈfaɪ̯ɐˌʔaːbn̩t/", MeaningVi = "Giờ tan làm nghỉ ngơi", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "Vorgesetzte", Phonetic = "/ˈfoːɐ̯ɡəˌzɛt͡stə/", MeaningVi = "Cấp trên, người quản lý", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "verlässlich", Phonetic = "/fɛɐ̯ˈlɛslɪç/", MeaningVi = "Đáng tin cậy", PartOfSpeech = "Adj" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de3-b2-2", Question = "Wie ist direktes Feedback in deutschen Meetings meistens gemeint?", Options = new() { "Als persönliche Beleidigung", "Sachlich, um Probleme effizient zu lösen", "Als Kündigung", "Als Scherz" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1: khách quan để giải quyết vấn đề hiệu quả, không phải công kích cá nhân." }
            }),

        // ==================== C1 (2 new) ====================
        ReadingCatalog.Build(
            "de", "C1", "Khoa học & Bảo tồn ngôn ngữ",
            "Mehrsprachigkeit im digitalen Zeitalter: Verlust oder Bereicherung?",
            "Während globale Kommunikationsplattformen das Englische als Lingua franca der Wissenschaft und Wirtschaft festigen, befürchten Sprachwissenschaftler eine schleichende Verdrängung regionaler Sprachen und Fachregister. Tatsächlich verliert die Menschheit statistisch alle paar Wochen eine gesprochene Sprache mitsamt ihrem einzigartigen ökologischen und kulturellen Erfahrungsschatz.\n\nParadoxerweise eröffnen neuronale Übersetzungsmodelle und digitale Korpora zugleich neue Wege der Dokumentation: Bedrohte Sprachen lassen sich erstmals systematisch archivieren und Lernenden weltweit zugänglich machen. Mehrsprachigkeit erweist sich dabei nicht als Hindernis, sondern als kognitiver und kultureller Standortvorteil.",
            "",
            "Trong khi các nền tảng toàn cầu củng cố tiếng Anh như ngôn ngữ chung của khoa học và kinh tế, các nhà ngôn ngữ lo ngại sự lấn át âm thầm đối với ngôn ngữ bản địa. Nghịch lý thay, chính các mô hình dịch thần kinh và kho ngữ liệu số lại mở ra con đường mới để lưu trữ hệ thống các ngôn ngữ có nguy cơ biến mất.\n\nĐa ngôn ngữ qua đó chứng minh không phải rào cản mà là lợi thế nhận thức và văn hóa to lớn.",
            7, 65,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Verdrängung", Phonetic = "/fɛɐ̯ˈdʁɛŋʊŋ/", MeaningVi = "Sự lấn át, thay thế dần", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "Erfahrungsschatz", Phonetic = "/ɛɐ̯ˈfaːʁʊŋsˌʃat͡s/", MeaningVi = "Kho tàng kinh nghiệm", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "archivieren", Phonetic = "/aʁçiˈviːʁən/", MeaningVi = "Lưu trữ hệ thống", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "zugänglich", Phonetic = "/ˈt͡suːɡɛŋlɪç/", MeaningVi = "Dễ tiếp cận", PartOfSpeech = "Adj" },
                new ReadingGlossaryEntryDto { Word = "Standortvorteil", Phonetic = "/ˈʃtantʔɔʁtˌfoːɐ̯taɪ̯l/", MeaningVi = "Lợi thế cạnh tranh chiến lược", PartOfSpeech = "Nomen" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de3-c1-1", Question = "Welche positive Rolle können digitale Technologien laut Text spielen?", Options = new() { "Alle Sprachen durch eine ersetzen", "Bedrohte Sprachen systematisch archivieren und weltweit zugänglich machen", "Den Sprachunterricht abschaffen", "Übersetzungen verbieten" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: lưu trữ hệ thống và giúp thế giới tiếp cận các ngôn ngữ có nguy cơ mai một." }
            }),

        ReadingCatalog.Build(
            "de", "C1", "Y học & Dữ liệu sức khỏe",
            "Präzisionsmedizin: Zwischen Heilungschance und Datenschutz",
            "Die Auswertung genetischer Profile und langfristiger Gesundheitsdaten verspricht eine Medizin, die Therapien exakt auf den einzelnen Patienten zuschneidet, statt nach dem Gießkannenprinzip vorzugehen. Besonders in der Onkologie lassen sich Nebenwirkungen deutlich mindern und Heilungschancen steigern.\n\nJe sensibler jedoch die erhobenen Daten sind, desto strenger müssen ethische und rechtliche Leitplanken greifen. Ein vertrauenswürdiges Gesundheitssystem gewährleistet, dass Patientendaten anonymisiert der Forschung dienen, niemals aber Versicherungsprämien oder Arbeitsverträge zum Nachteil Betroffener beeinflussen.",
            "",
            "Việc phân tích hồ sơ gen và dữ liệu sức khỏe dài hạn hứa hẹn một nền y học cá thể hóa chính xác từng bệnh nhân thay vì điều trị đồng loạt. Tuy nhiên dữ liệu càng nhạy cảm thì hàng rào đạo đức và pháp lý càng phải nghiêm ngặt: dữ liệu chỉ nên được ẩn danh phục vụ nghiên cứu chứ không bao giờ ảnh hưởng bất lợi đến phí bảo hiểm hay hợp đồng lao động.",
            7, 65,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "zuschneiden", Phonetic = "/ˈt͡suːˌʃnaɪ̯dn̩/", MeaningVi = "Thiết kế riêng vừa khít", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "Nebenwirkung", Phonetic = "/ˈneːbn̩ˌvɪʁkʊŋ/", MeaningVi = "Tác dụng phụ", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "Leitplanke", Phonetic = "/ˈlaɪ̯tˌplaŋkə/", MeaningVi = "Hàng rào quy chuẩn bảo vệ", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "anonymisieren", Phonetic = "/anonymiˈziːʁən/", MeaningVi = "Ẩn danh hóa dữ liệu", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "gewährleisten", Phonetic = "/ɡəˈvɛːɐ̯ˌlaɪ̯stn̩/", MeaningVi = "Đảm bảo chắc chắn", PartOfSpeech = "Verb" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de3-c1-2", Question = "Wovor müssen rechtliche Leitplanken Patienten schützen?", Options = new() { "Vor wirksamen Therapien", "Vor Nachteilen bei Versicherungsprämien oder Arbeitsverträgen durch Datenmissbrauch", "Vor medizinischer Forschung", "Vor Arztterminen" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: dữ liệu sức khỏe không được gây bất lợi cho phí bảo hiểm hay hợp đồng lao động." }
            }),

        // ==================== C2 (2 new) ====================
        ReadingCatalog.Build(
            "de", "C2", "Triết học khoa học & Nhận thức",
            "Falsifizierbarkeit und der Fortschritt wissenschaftlicher Erkenntnis",
            "Was unterscheidet eine belastbare wissenschaftliche Theorie von einer bloßen Weltanschauung? Karl Popper argumentierte maßgeblich, dass nicht die unendliche Anhäufung bestätigender Einzelfälle Wissenschaftlichkeit verbürgt, sondern die prinzipielle Widerlegbarkeit einer Hypothese durch empirische Prüfung.\n\nWissenschaftlicher Fortschritt vollzieht sich demnach weniger als linearer Zuwachs ewiger Wahrheiten, sondern als selbstkorrigierender Prozess von Versuch, Irrtum und Verfeinerung. Gerade die Bereitschaft, eigene Annahmen im Lichte neuer Evidenz zu revidieren, verleiht der Forschung ihre einzigartige epistemische Autorität.",
            "",
            "Điều gì phân biệt một lý thuyết khoa học vững chắc với một thế giới quan đơn thuần? Karl Popper lập luận mang tính bước ngoặt rằng không phải việc tích tụ vô tận ví dụ ủng hộ tạo nên tính khoa học, mà chính là khả năng về nguyên tắc có thể bị bác bỏ (falsifiability) qua thực nghiệm.\n\nTiến bộ khoa học vì thế không phải đường thẳng tích lũy chân lý vĩnh cửu mà là tiến trình tự hiệu chỉnh qua thử nghiệm, sai lầm và tinh lọc.",
            8, 80,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "Widerlegbarkeit", Phonetic = "/viːdɐˈleːkbaːɐ̯kaɪ̯t/", MeaningVi = "Khả năng có thể bị bác bỏ", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "verbürgen", Phonetic = "/fɛɐ̯ˈbʏʁɡn̩/", MeaningVi = "Bảo chứng, đảm bảo", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "Verfeinerung", Phonetic = "/fɛɐ̯ˈfaɪ̯nəʁʊŋ/", MeaningVi = "Sự tinh lọc, hoàn thiện", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "revidieren", Phonetic = "/ʁeviˈdiːʁən/", MeaningVi = "Xem xét sửa đổi lại", PartOfSpeech = "Verb" },
                new ReadingGlossaryEntryDto { Word = "Evidenz", Phonetic = "/eviˈdɛnt͡s/", MeaningVi = "Bằng chứng thực nghiệm", PartOfSpeech = "Nomen" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de3-c2-1", Question = "Was verleiht der Wissenschaft laut Popper ihre besondere Autorität?", Options = new() { "Unveränderliche Dogmen", "Die prinzipielle Prüfbarkeit und Bereitschaft, Annahmen bei neuer Evidenz zu revidieren", "Mehrheitsabstimmungen", "Ausschluss jeder Kritik" }, CorrectIndex = 1, ExplanationVi = "Đoạn 1 & 2: khả năng kiểm chứng/bác bỏ và sẵn sàng sửa đổi giả định trước bằng chứng mới." }
            }),

        ReadingCatalog.Build(
            "de", "C2", "Kiến trúc & Xã hội đô thị",
            "Die Stadt der kurzen Wege: Baukultur als sozialer Kitt",
            "Moderne Stadtplanung verabschiedet sich zunehmend von der funktionalen Trennung des 20. Jahrhunderts, die Wohnen, Arbeiten und Freizeit rigoros voneinander isolierte und damit autogerechte Schlafstädte hervorbrachte. Das Leitbild der 'Stadt der kurzen Wege' strebt stattdessen lebendige, durchmischte Quartiere an, in denen Versorgung, Kultur und Naherholung fußläufig erreichbar sind.\n\nArchitektur wirkt dabei weit über ästhetische Fassaden hinaus: Großzügige Plätze, barrierefreie Wege und konsumfreie Aufenthaltsräume schaffen zufällige Begegnungen über soziale Milieus hinweg und fungieren als unverzichtbarer Kitt einer pluralistischen Gesellschaft.",
            "",
            "Quy hoạch đô thị hiện đại ngày càng chia tay tư duy tách biệt chức năng thế kỷ 20 vốn tạo ra những khu đô thị ngủ phụ thuộc ô tô. Mô hình 'thành phố khoảng cách ngắn' hướng tới các khu phố đa chức năng nơi tiện ích, văn hóa và thư giãn đều trong tầm đi bộ.\n\nKiến trúc qua đó vượt xa mặt tiền thẩm mỹ: quảng trường rộng mở và không gian công cộng không buộc tiêu dùng tạo nên những cuộc gặp gỡ giữa mọi tầng lớp, trở thành chất keo gắn kết xã hội đa nguyên.",
            8, 80,
            new[]
            {
                new ReadingGlossaryEntryDto { Word = "rigoros", Phonetic = "/ʁiɡoˈʁoːs/", MeaningVi = "Cứng nhắc, triệt để", PartOfSpeech = "Adj" },
                new ReadingGlossaryEntryDto { Word = "fußläufig", Phonetic = "/ˈfuːsˌlɔɪ̯fɪç/", MeaningVi = "Trong khoảng cách đi bộ", PartOfSpeech = "Adj" },
                new ReadingGlossaryEntryDto { Word = "barrierefrei", Phonetic = "/baˈʁi̯eːʁəfʁaɪ̯/", MeaningVi = "Không rào cản (thân thiện mọi đối tượng)", PartOfSpeech = "Adj" },
                new ReadingGlossaryEntryDto { Word = "Kitt", Phonetic = "/kɪt/", MeaningVi = "Chất keo gắn kết", PartOfSpeech = "Nomen" },
                new ReadingGlossaryEntryDto { Word = "pluralistisch", Phonetic = "/pluʁaˈlɪstɪʃ/", MeaningVi = "Đa nguyên, đa dạng", PartOfSpeech = "Adj" }
            },
            new[]
            {
                new ReadingQuestionDto { Id = "de3-c2-2", Question = "Welche gesellschaftliche Funktion erfüllen konsumfreie Plätze im Text?", Options = new() { "Sie erhöhen den Autoverkehr", "Sie ermöglichen Begegnungen über soziale Milieus hinweg und stärken den Zusammenhalt", "Sie trennen Wohnen und Kultur", "Sie ersetzen den Wohnungsbau" }, CorrectIndex = 1, ExplanationVi = "Đoạn 2: tạo cuộc gặp gỡ xuyên tầng lớp và gắn kết xã hội." }
            }),
    };
}
