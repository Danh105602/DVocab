// Curated German specialized tracks inspired by GVocab (Cấu trúc giao tiếp, Động từ tách & Giới từ)
function mk(word, phonetic, pos, meaningVi, exSent, exVi, topicId, levelTag) {
  return {
    word,
    secondaryScript: null,
    phonetic,
    partOfSpeech: pos,
    levelTag,
    meaningVi,
    meaningTarget: word,
    hanVietOrRoot: null,
    mnemonic: null,
    examples: [{ sentence: exSent, reading: "", translationVi: exVi }],
    meta: { topicId },
  };
}

export function buildGermanSpecialDecks() {
  const commDe = [
    // Beginner German Communication (de-comm-beg)
    mk("Wie geht es Ihnen?", "/viː ɡeːt ɛs ˈiːnən/", "Redewendung", "Ngài / Ông bà có khỏe không? (trang trọng)", "Guten Tag, Frau Müller! Wie geht es Ihnen heute?", "Chào buổi trưa bà Müller! Hôm nay bà có khỏe không ạ?", "de-comm-beg", "Giao tiếp"),
    mk("Ich hätte gern...", "/ɪç ˈhɛtə ɡɛʁn/", "Redewendung", "Tôi muốn gọi / lấy... (lịch sự)", "Ich hätte gern einen Kaffee und ein Stück Apfelkuchen.", "Cho tôi gọi một ly cà phê và một miếng bánh táo nhé.", "de-comm-beg", "Giao tiếp"),
    mk("Es tut mir leid", "/ɛs tuːt miːɐ̯ laɪ̯t/", "Redewendung", "Tôi rất xin lỗi / Tôi lấy làm tiếc", "Es tut mir leid, dass ich fünf Minuten zu spät bin.", "Tôi rất xin lỗi vì đã đến muộn năm phút.", "de-comm-beg", "Giao tiếp"),
    mk("Keine Ursache", "/ˈkaɪ̯nə ˈuːɐ̯zaxə/", "Redewendung", "Không có chi đâu (đáp lại lời cảm ơn)", "Vielen Dank für deine Hilfe! — Keine Ursache, gern geschehen!", "Cảm ơn bạn rất nhiều vì đã giúp! — Không có chi, rất sẵn lòng!", "de-comm-beg", "Giao tiếp"),
    mk("Könnten Sie das wiederholen?", "/ˈkœntən ziː das viːdɐˈhoːlən/", "Redewendung", "Ngài có thể nhắc lại điều đó không?", "Entschuldigung, könnten Sie die Adresse bitte wiederholen?", "Xin lỗi, ngài có thể nhắc lại địa chỉ giúp tôi được không?", "de-comm-beg", "Giao tiếp"),
    mk("Das stimmt!", "/das ʃtɪmt/", "Redewendung", "Đúng rồi! Chính xác!", "Deutsch macht Spaß, wenn man täglich übt. — Ja, das stimmt!", "Tiếng Đức rất thú vị khi luyện hằng ngày. — Đúng rồi đấy!", "de-comm-beg", "Giao tiếp"),
    mk("Alles Gute zum Geburtstag!", "/ˈaləs ˈɡuːtə t͡sʊm ɡəˈbuːɐ̯t͡staːk/", "Redewendung", "Chúc mừng sinh nhật!", "Alles Gute zum Geburtstag und viel Gesundheit!", "Chúc mừng sinh nhật và thật nhiều sức khỏe nhé!", "de-comm-beg", "Giao tiếp"),
    mk("Guten Appetit!", "/ˈɡuːtən apeˈtiːt/", "Redewendung", "Chúc ngon miệng!", "Das Essen ist fertig. Guten Appetit zusammen!", "Đồ ăn xong rồi. Chúc mọi người ăn ngon miệng!", "de-comm-beg", "Giao tiếp"),

    // Intermediate German Communication (de-comm-int)
    mk("Meiner Meinung nach...", "/ˈmaɪ̯nɐ ˈmaɪ̯nʊŋ naːx/", "Redewendung", "Theo ý kiến của tôi thì...", "Meiner Meinung nach sollte öffentlicher Verkehr günstiger sein.", "Theo ý kiến của tôi, giao thông công cộng nên rẻ hơn.", "de-comm-int", "Giao tiếp"),
    mk("Ich bin damit einverstanden", "/ɪç bɪn ˈdaːmɪt ˈaɪ̯nfɛɐ̯ˌʃtandən/", "Redewendung", "Tôi đồng ý với điều đó", "Der Zeitplan ist klar, ich bin damit vollkommen einverstanden.", "Lịch trình rất rõ ràng, tôi hoàn toàn đồng ý với điều đó.", "de-comm-int", "Giao tiếp"),
    mk("Es kommt darauf an", "/ɛs kɔmt daˈʁaʊ̯f an/", "Redewendung", "Còn tùy thuộc vào hoàn cảnh nữa", "Fahren wir ans Meer? — Es kommt auf das Wetter an.", "Chúng ta đi biển nhé? — Còn tùy thuộc vào thời tiết nữa.", "de-comm-int", "Giao tiếp"),
    mk("Einerseits..., andererseits...", "/ˈaɪ̯nɐzaɪ̯t͡s ... ˈandəʁɐzaɪ̯t͡s/", "Konnektor", "Một mặt..., mặt khác...", "Einerseits ist die Großstadt laut, andererseits bietet sie viele Jobs.", "Một mặt thành phố lớn ồn ào, mặt khác nó mang lại nhiều việc làm.", "de-comm-int", "Giao tiếp"),
    mk("Je mehr..., desto...", "/jeː meːɐ̯ ... ˈdɛsto/", "Konnektor", "Càng nhiều..., càng...", "Je mehr du liest, desto schneller wächst dein Wortschatz.", "Bạn càng đọc nhiều, vốn từ vựng của bạn tăng càng nhanh.", "de-comm-int", "Giao tiếp"),
    mk("Im Vergleich zu...", "/ɪm fɛɐ̯ˈɡlaɪ̯ç t͡suː/", "Redewendung", "So sánh với...", "Im Vergleich zum letzten Jahr sind die Preise stabil geblieben.", "So với năm ngoái thì giá cả đã giữ mức ổn định.", "de-comm-int", "Giao tiếp"),

    // Advanced German Communication (de-comm-adv)
    mk("Auf der Hand liegen", "/aʊ̯f deːɐ̯ hant ˈliːɡən/", "Redewendung", "Rõ ràng hiển nhiên, ai cũng thấy", "Die Vorteile erneuerbarer Energien liegen auf der Hand.", "Lợi ích của năng lượng tái tạo là điều hiển nhiên rõ ràng.", "de-comm-adv", "Giao tiếp"),
    mk("In Betracht ziehen", "/ɪn bəˈtʁaxt ˈt͡siːən/", "Redewendung", "Cân nhắc, xem xét tới", "Wir sollten alle möglichen Risiken in Betracht ziehen.", "Chúng ta nên cân nhắc tất cả các rủi ro có thể xảy ra.", "de-comm-adv", "Giao tiếp"),
    mk("Zur Verfügung stehen", "/t͡suːɐ̯ fɛɐ̯ˈfyːɡʊŋ ˈʃteːən/", "Redewendung", "Sẵn có, sẵn sàng phục vụ", "Für weitere Fragen stehe ich Ihnen jederzeit zur Verfügung.", "Nếu có thêm câu hỏi nào tôi luôn sẵn sàng hỗ trợ ngài.", "de-comm-adv", "Giao tiếp"),
    mk("Eine wichtige Rolle spielen", "/ˈaɪ̯nə ˈvɪçtɪɡə ˈʁɔlə ˈʃpiːlən/", "Redewendung", "Đóng một vai trò quan trọng", "Disziplin spielt beim Sprachenlernen eine wichtige Rolle.", "Tính kỷ luật đóng vai trò quan trọng khi học ngoại ngữ.", "de-comm-adv", "Giao tiếp"),
  ];

  const sepVerbsDe = [
    // Daily Separable Verbs (de-sep-daily)
    mk("aufstehen", "/ˈaʊ̯fˌʃteːən/", "trennbares Verb", "Thức dậy, đứng dậy (steht ... auf)", "Ich stehe jeden Werktag um sechs Uhr dreißig auf.", "Tôi thức dậy lúc 6 giờ 30 vào mỗi ngày làm việc.", "de-sep-daily", "Động từ tách"),
    mk("einkaufen", "/ˈaɪ̯nˌkaʊ̯fən/", "trennbares Verb", "Đi mua sắm đồ ăn/hàng hóa (kauft ... ein)", "Am Samstag kaufen wir frisches Gemüse auf dem Markt ein.", "Vào thứ Bảy chúng tôi mua rau tươi ở ngoài chợ.", "de-sep-daily", "Động từ tách"),
    mk("anrufen", "/ˈanˌʁuːfən/", "trennbares Verb", "Gọi điện thoại cho ai (ruft ... an)", "Ich rufe dich heute Abend nach dem Abendessen an.", "Tối nay ăn cơm xong tôi sẽ gọi điện cho bạn.", "de-sep-daily", "Động từ tách"),
    mk("mitbringen", "/ˈmɪtˌbʁɪŋən/", "trennbares Verb", "Mang theo cùng (bringt ... mit)", "Kannst du bitte etwas Obst zur Party mitbringen?", "Bạn có thể mang theo ít trái cây tới bữa tiệc không?", "de-sep-daily", "Động từ tách"),
    mk("aufräumen", "/ˈaʊ̯fˌʁɔɪ̯mən/", "trennbares Verb", "Dọn dẹp gọn gàng (räumt ... auf)", "Vor dem Besuch räumen die Kinder ihr Zimmer auf.", "Trước khi khách đến lũ trẻ dọn dẹp phòng của chúng.", "de-sep-daily", "Động từ tách"),
    mk("abfahren", "/ˈapˌfaːʁən/", "trennbares Verb", "Khởi hành, rời bến (fährt ... ab)", "Der Zug nach München fährt pünktlich um acht Uhr ab.", "Chuyến tàu đi Munich khởi hành đúng 8 giờ.", "de-sep-daily", "Động từ tách"),
    mk("ankommen", "/ˈanˌkɔmən/", "trennbares Verb", "Đến nơi (kommt ... an)", "Wann kommst du morgen am Flughafen in Berlin an?", "Ngày mai mấy giờ bạn tới sân bay ở Berlin?", "de-sep-daily", "Động từ tách"),
    mk("fernsehen", "/ˈfɛʁnˌzeːən/", "trennbares Verb", "Xem tivi (sieht ... fern)", "Nach der Arbeit sieht mein Vater kurz Nachrichten fern.", "Sau giờ làm bố tôi xem tin tức trên tivi một lát.", "de-sep-daily", "Động từ tách"),

    // Work & Study Separable Verbs (de-sep-work)
    mk("anfangen", "/ˈanˌfaŋən/", "trennbares Verb", "Bắt đầu (fängt ... an)", "Der Deutschkurs fängt am nächsten Montag an.", "Khóa học tiếng Đức bắt đầu vào thứ Hai tới.", "de-sep-work", "Động từ tách"),
    mk("aufhören", "/ˈaʊ̯fˌhøːʁən/", "trennbares Verb", "Dừng lại, ngừng làm gì (hört ... auf)", "Es hört endlich auf zu regnen.", "Trời cuối cùng cũng tạnh mưa rồi.", "de-sep-work", "Động từ tách"),
    mk("vorbereiten", "/ˈfoːɐ̯bəˌʁaɪ̯tən/", "trennbares Verb", "Chuẩn bị (bereitet ... vor)", "Wir bereiten gerade die Präsentation für morgen vor.", "Chúng tôi đang chuẩn bị bài thuyết trình cho ngày mai.", "de-sep-work", "Động từ tách"),
    mk("teilnehmen", "/ˈtaɪ̯lˌneːmən/", "trennbares Verb", "Tham gia vào (+ an + Dativ)", "Viele Studierende nehmen an dem Online-Workshop teil.", "Nhiều sinh viên tham gia vào hội thảo trực tuyến đó.", "de-sep-work", "Động từ tách"),
    mk("vorstellen", "/ˈfoːɐ̯ˌʃtɛlən/", "trennbares Verb", "Giới thiệu bản thân/dự án (stellt ... vor)", "Darf ich Ihnen meine neue Kollegin vorstellen?", "Tôi có thể giới thiệu đồng nghiệp mới của tôi với ngài không?", "de-sep-work", "Động từ tách"),
    mk("ausfüllen", "/ˈaʊ̯sˌfʏlən/", "trennbares Verb", "Điền vào mẫu đơn (füllt ... aus)", "Bitte füllen Sie das Anmeldeformular vollständig aus.", "Vui lòng điền đầy đủ vào mẫu đơn đăng ký.", "de-sep-work", "Động từ tách"),

    // Verbs with Prepositions (de-verb-prep)
    mk("warten auf (+ Akk)", "/ˈvaʁtən aʊ̯f/", "Verb + Präposition", "Chờ đợi ai / cái gì", "Ich warte seit zehn Minuten auf den Bus.", "Tôi đã đợi xe buýt được mười phút rồi.", "de-verb-prep", "Động từ tách"),
    mk("denken an (+ Akk)", "/ˈdɛŋkən an/", "Verb + Präposition", "Nghĩ về ai / điều gì", "Ich denke oft an unsere schöne Reise nach Hamburg.", "Tôi thường nghĩ về chuyến đi tuyệt đẹp tới Hamburg của chúng ta.", "de-verb-prep", "Động từ tách"),
    mk("sich freuen auf (+ Akk)", "/zɪç ˈfʁɔɪ̯ən aʊ̯f/", "Verb + Präposition", "Háo hức mong chờ (tương lai)", "Ich freue mich sehr auf das Wochenende.", "Tôi rất háo hức mong chờ cuối tuần.", "de-verb-prep", "Động từ tách"),
    mk("sich interessieren für (+ Akk)", "/zɪç ɪntəʁɛˈsiːʁən fyːɐ̯/", "Verb + Präposition", "Quan tâm, hứng thú với", "Er interessiert sich sehr für moderne Architektur.", "Anh ấy rất hứng thú với kiến trúc hiện đại.", "de-verb-prep", "Động từ tách"),
    mk("abhängen von (+ Dat)", "/ˈapˌhɛŋən fɔn/", "Verb + Präposition", "Phụ thuộc vào", "Der Erfolg hängt von täglicher Übung ab.", "Thành công phụ thuộc vào việc luyện tập mỗi ngày.", "de-verb-prep", "Động từ tách"),
    mk("sich bewerben um (+ Akk)", "/zɪç bəˈvɛʁbən ʊm/", "Verb + Präposition", "Nộp đơn ứng tuyển vào vị trí", "Sie bewirbt sich um ein Stipendium in Deutschland.", "Cô ấy đang nộp đơn xin học bổng tại Đức.", "de-verb-prep", "Động từ tách"),
  ];

  return [
    {
      languageCode: "de",
      levelTag: "Giao tiếp",
      category: "Cấu trúc giao tiếp",
      title: "Cấu trúc giao tiếp Tiếng Đức (A1–C2)",
      description: "Mẫu câu giao tiếp lịch sự, bày tỏ quan điểm và diễn đạt học thuật chuẩn bản xứ Đức.",
      coverColor: "#14b8a6",
      tags: ["Giao tiếp", "Redewendungen", "Goethe"],
      items: commDe,
    },
    {
      languageCode: "de",
      levelTag: "Động từ tách",
      category: "Từ vựng chuyên đề",
      title: "Động từ tách (Trennbare Verben) & Giới từ",
      description: "Tổng hợp động từ tách trọng tâm và cụm động từ đi kèm giới từ + cách (Akkusativ/Dativ) thi Goethe.",
      coverColor: "#f59e0b",
      tags: ["Trennbare Verben", "Präpositionen", "Goethe"],
      items: sepVerbsDe,
    },
  ];
}
