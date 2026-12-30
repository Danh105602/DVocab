import type { GrammarLesson } from "./types";

export const DE_GRAMMAR_LESSONS: GrammarLesson[] = [
  // ==================== GERMAN A1 (6 CHUYÊN ĐỀ) ====================
  {
    id: "de-a1-gender-articles",
    languageCode: "de",
    levelTag: "A1",
    category: "Danh từ & 4 Cách",
    title: "3 Giống Danh từ (der / die / das) & Mạo từ xác định / bất định / phủ định (ein / kein)",
    formula: "Giống đực: der / ein / kein · Giống cái: die / eine / keine · Giống trung: das / ein / kein · Số nhiều: die / — / keine",
    summaryVi:
      "Mọi danh từ tiếng Đức đều viết hoa chữ cái đầu và mang 1 trong 3 giống — học danh từ LUÔN học kèm mạo từ (der/die/das) và quy tắc đuôi nhận biết nhanh!",
    subPoints: [
      { rule: "Mẹo nhận diện nhanh 90% giống theo đuôi từ", noteVi: "der: -er, -ig, -ling, -ismus, ngày/tháng/mùa · die: -ung, -heit, -keit, -schaft, -tion, -tät · das: -chen, -lein, -ment, -um." },
      { rule: "Phủ định danh từ dùng kein/keine (KHÔNG dùng nicht + ein!)", noteVi: "Ich habe kein Auto (Tôi không có ô tô)." },
    ],
    commonMistake: {
      wrong: "Ich habe nicht eine Zeit và der Zeitung.",
      right: "Ich habe keine Zeit và die Zeitung.",
      noteVi: "Phủ định danh từ không xác định dùng 'kein/keine'; mọi danh từ đuôi '-ung' luôn giống cái 'die'.",
    },
    examples: [
      { sentence: "Der Tisch, die Lampe und das Buch sind neu.", phonetic: "/deːɐ̯ tɪʃ diː ˈlampə ʊnt das buːx zɪnt nɔʏ̯/", meaningVi: "Cái bàn, cái đèn và quyển sách đều mới." },
      { sentence: "Er hat leider keine Geschwister.", phonetic: "/eːɐ̯ hat ˈlaɪ̯dɐ ˈkaɪ̯nə ɡəˈʃvɪstɐ/", meaningVi: "Tiếc là anh ấy không có anh chị em." },
    ],
    quiz: [
      {
        question: "Chọn mạo từ đúng theo quy tắc đuôi từ: '___ Freiheit (tự do) · ___ Mädchen (cô gái) · ___ Lehrer (thầy giáo)'",
        options: ["der / die / der", "die / das / der", "das / die / der", "die / der / das"],
        correctIndex: 1,
        explanationVi: "Đuôi '-heit' luôn là giống cái (die); đuôi '-chen' LUÔN là giống trung (das Mädchen!); nghề nam '-er' là 'der'.",
      },
    ],
  },
  {
    id: "de-a1-present-conjugation",
    languageCode: "de",
    levelTag: "A1",
    category: "Thì & Động từ",
    title: "Chia động từ Hiện tại (Präsens) & Động từ biến đổi nguyên âm (sein, haben, fahren, sprechen)",
    formula: "ich -e · du -st · er/sie/es -t · wir -en · ihr -t · sie/Sie -en",
    summaryVi:
      "Nắm quy tắc chia đuôi theo 6 ngôi cùng nhóm động từ mạnh đổi nguyên âm ở ngôi du & er/sie/es (a→ä, e→i/ie).",
    subPoints: [
      { rule: "sein (là): bin, bist, ist, sind, seid, sind · haben (có): habe, hast, hat, haben, habt, haben", noteVi: "Hai động từ quan trọng nhất mọi câu tiếng Đức." },
      { rule: "Đổi nguyên âm ở du / er-sie-es", noteVi: "fahren → fährst/fährt · lesen → liest · sprechen → sprichst/spricht · nehmen → nimmst/nimmt." },
    ],
    commonMistake: {
      wrong: "Er sprecht Deutsch und du fahrst nach Berlin.",
      right: "Er spricht Deutsch und du fährst nach Berlin.",
      noteVi: "'sprechen' đổi e→i (spricht); 'fahren' đổi a→ä (fährst) ở ngôi du và er/sie/es.",
    },
    examples: [
      { sentence: "Sie spricht fließend Englisch, Chinesisch und Deutsch.", phonetic: "/ziː ʃpʁɪçt ˈfliːsn̩t ˈɛŋlɪʃ/", meaningVi: "Cô ấy nói trôi chảy tiếng Anh, tiếng Trung và tiếng Đức." },
      { sentence: "Fährst du morgen mit dem Zug nach Hamburg?", phonetic: "/fɛːɐ̯st duː ˈmɔʁɡn̩ mɪt deːm tsuːk naːx ˈhambʊʁk/", meaningVi: "Ngày mai bạn đi tàu tới Hamburg phải không?" },
    ],
    quiz: [
      {
        question: "Chia đúng động từ 'lesen (đọc)' và 'nehmen (lấy)' cho ngôi 'er':",
        options: ["er lest / er nehmt", "er liest / er nimmt", "er leset / er nehmet", "er liest / er nehmt"],
        correctIndex: 1,
        explanationVi: "lesen đổi e→ie (er liest); nehmen đổi e→i và gấp đôi m (er nimmt).",
      },
    ],
  },
  {
    id: "de-a1-v2-questions",
    languageCode: "de",
    levelTag: "A1",
    category: "Trật tự câu & Mệnh đề",
    title: "Quy tắc vàng V2 (Động từ vị trí số 2) & Câu hỏi W-Fragen / Ja-Nein",
    formula: "Câu kể: [Vị trí 1] + [Động từ chia — VỊ TRÍ 2] + [Chủ ngữ...]  |  Ja/Nein: [Động từ vị trí 1] + S + ...?",
    summaryVi:
      "Quy tắc tối thượng của tiếng Đức: trong mệnh đề chính trần thuật, động từ đã chia LUÔN đứng ở VỊ TRÍ THỨ 2 (không phải từ thứ 2!), bất kể trạng ngữ nào đứng đầu.",
    subPoints: [
      { rule: "Khi trạng ngữ đứng đầu, Chủ ngữ phải nhảy sang VỊ TRÍ 3", noteVi: "Heute lerne ich Deutsch (KHÔNG: Heute ich lerne Deutsch!)." },
      { rule: "Câu hỏi W-Frage (Wer, Was, Wo, Wann, Warum, Wie)", noteVi: "W-Wort (Vị trí 1) + Động từ (Vị trí 2) + Chủ ngữ." },
    ],
    commonMistake: {
      wrong: "Morgen ich fahre nach München.",
      right: "Morgen fahre ich nach München.",
      noteVi: "Vì 'Morgen' đã chiếm vị trí 1 nên động từ 'fahre' phải đứng vị trí 2, đẩy chủ ngữ 'ich' sang vị trí 3!",
    },
    examples: [
      { sentence: "Am Wochenende besuche ich meine Großeltern.", phonetic: "/am ˈvɔxn̩ˌɛndə bəˈzuːxə ɪç ˈmaɪ̯nə ˈɡʁoːsˌɛltɐn/", meaningVi: "Vào cuối tuần tôi đến thăm ông bà mình." },
      { sentence: "Wann beginnt der neue Deutschkurs?", phonetic: "/van bəˈɡɪnt deːɐ̯ ˈnɔʏ̯ə ˈdɔʏ̯tʃkʊʁs/", meaningVi: "Khi nào khóa học tiếng Đức mới bắt đầu?" },
    ],
    quiz: [
      {
        question: "Chọn câu tuân thủ đúng Quy tắc V2 tiếng Đức:",
        options: ["Jeden Abend ich lese ein Buch.", "Jeden Abend lese ich ein Buch.", "Ich jeden Abend lese ein Buch.", "Lese ich jeden Abend ein Buch."],
        correctIndex: 1,
        explanationVi: "'Jeden Abend' là thành phần vị trí 1 → động từ chia 'lese' bắt buộc ở vị trí 2 → chủ ngữ 'ich' vị trí 3.",
      },
    ],
  },
  {
    id: "de-a1-akkusativ",
    languageCode: "de",
    levelTag: "A1",
    category: "Danh từ & 4 Cách",
    title: "Cách 4 Akkusativ (Tân ngữ trực tiếp) & 5 Giới từ Akkusativ (für, durch, gegen, ohne, um)",
    formula: "CHỈ GIỐNG ĐỰC BIẾN ĐỔI: der → den · ein → einen · kein → keinen · mein → meinen",
    summaryVi:
      "Dùng cho tân ngữ trực tiếp (trả lời câu hỏi Wen/Was? sau haben, kaufen, sehen, lieben, brauchen) và 5 giới từ cố định.",
    subPoints: [
      { rule: "Mẹo nhớ 5 giới từ luôn đi với Akkusativ: FUDGO", noteVi: "für (cho), um (quanh/lúc), durch (xuyên qua), gegen (chống lại/khoảng), ohne (không có)." },
      { rule: "Giống cái (die), giống trung (das), số nhiều (die) GIỮ NGUYÊN", noteVi: "Chỉ giống đực đổi sang đuôi '-en' (den/einen/meinen)." },
    ],
    commonMistake: {
      wrong: "Ich suche ein neuer Laptop für mein Bruder.",
      right: "Ich suche einen neuen Laptop für meinen Bruder.",
      noteVi: "Cả 'der Laptop' và 'der Bruder' đều là giống đực ở Cách 4 Akkusativ → đổi sang 'einen / meinen'.",
    },
    examples: [
      { sentence: "Ich kaufe einen warmen Kaffee für meinen Freund.", phonetic: "/ɪç ˈkaʊ̯fə ˈaɪ̯nən ˈvaʁmən ˈkafe fyːɐ̯ ˈmaɪ̯nən fʁɔʏ̯nt/", meaningVi: "Tôi mua một ly cà phê nóng cho người bạn của mình." },
      { sentence: "Ohne einen guten Plan verliert man viel Zeit.", phonetic: "/ˈoːnə ˈaɪ̯nən ˈɡuːtn̩ plaːn fɛɐ̯ˈliːɐ̯t man fiːl tsaɪ̯t/", meaningVi: "Không có một kế hoạch tốt thì sẽ mất rất nhiều thời gian." },
    ],
    quiz: [
      {
        question: "Điền đúng dạng Akkusativ (biết 'der Mantel' giống đực): 'Sie trägt ___ blauen Mantel.'",
        options: ["ein", "eine", "einen", "einem"],
        correctIndex: 2,
        explanationVi: "'tragen' nhận tân ngữ Akkusativ và 'der Mantel' giống đực → 'einen'.",
      },
    ],
  },
  {
    id: "de-a1-modals",
    languageCode: "de",
    levelTag: "A1",
    category: "Thì & Động từ",
    title: "Động từ khuyết thiếu (Modalverben) & Khung câu (Satzklammer)",
    formula: "S + [Modalverb chia ở vị trí 2] + ... + [Động từ nguyên thể ở CUỐI CÂU]",
    summaryVi:
      "Làm chủ 6 động từ khuyết thiếu (können, müssen, wollen, dürfen, sollen, möchten) và quy tắc 'kẹp khung câu' đẩy động từ chính về tận cuối câu.",
    subPoints: [
      { rule: "Ngôi ich và er/sie/es chia GIỐNG NHAU (không thêm -e / -t!)", noteVi: "ich/er kann · ich/er muss · ich/er will · ich/er darf · ich/er soll." },
      { rule: "nicht müssen (không cần) ≠ nicht dürfen (cấm không được!)", noteVi: "Du darfst hier nicht rauchen (Cấm hút thuốc) vs Du musst nicht kommen (Không cần đến)." },
    ],
    commonMistake: {
      wrong: "Er kannt gut schwimmen und ich muss lernen heute Deutsch.",
      right: "Er kann gut schwimmen und ich muss heute Deutsch lernen.",
      noteVi: "Ngôi 'er' là 'kann' (không có -t); động từ nguyên thể 'lernen' luôn bị đẩy ra CUỐI CÂU!",
    },
    examples: [
      { sentence: "Wir wollen dieses Jahr die Goethe-A2-Prüfung bestehen.", phonetic: "/viːɐ̯ ˈvɔlən ˈdiːzəs jaːɐ̯ diː ˈɡøːtə aː tsvaɪ̯ ˈpʁyːfʊŋ bəˈʃteːən/", meaningVi: "Năm nay chúng tôi muốn thi đỗ chứng chỉ Goethe A2." },
      { sentence: "Darf ich hier kurz mein Handy aufladen?", phonetic: "/daʁf ɪç hiːɐ̯ kʊʁts maɪ̯n ˈhɛndi ˈaʊ̯flaːdn̩/", meaningVi: "Tôi có thể sạc nhờ điện thoại ở đây một lát không?" },
    ],
    quiz: [
      {
        question: "Chọn câu sắp xếp đúng khung câu Modalverb:",
        options: ["Ich möchte trinken heute Abend einen Tee.", "Ich möchte heute Abend einen Tee trinken.", "Ich heute Abend möchte einen Tee trinken.", "Ich möchtet heute Abend einen Tee trinken."],
        correctIndex: 1,
        explanationVi: "Modalverb 'möchte' ở vị trí 2, động từ nguyên thể 'trinken' đứng cuối cùng.",
      },
    ],
  },
  {
    id: "de-a1-separable-verbs",
    languageCode: "de",
    levelTag: "A1",
    category: "Thì & Động từ",
    title: "Động từ tách (Trennbare Verben: aufstehen, einkaufen, anrufen, mitkommen)",
    formula: "S + [Gốc động từ chia ở vị trí 2] + ... + [Tiền tố tách ở CUỐI CÂU]",
    summaryVi:
      "Đặc sản kinh điển của tiếng Đức: tiền tố mang trọng âm (ab-, an-, auf-, aus-, ein-, mit-, vor-, zu-) tách ra bay xuống cuối câu trong thì hiện tại!",
    subPoints: [
      { rule: "Tiền tố TÁCH (nhấn trọng âm vào tiền tố)", noteVi: "auf|stehen → Ich stehe um 6 Uhr auf · ein|kaufen → Er kauft im Supermarkt ein." },
      { rule: "Tiền tố KHÔNG tách (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-)", noteVi: "verstehen → Ich verstehe alles (KHÔNG tách!)." },
      { rule: "Khi đi với Modalverb: động từ tách dính liền lại ở cuối câu!", noteVi: "Ich muss morgen früh aufstehen." },
    ],
    commonMistake: {
      wrong: "Ich aufstehe jeden Tag um 7 Uhr.",
      right: "Ich stehe jeden Tag um 7 Uhr auf.",
      noteVi: "Tiền tố 'auf-' phải tách ra đặt ở vị trí cuối cùng của mệnh đề chính.",
    },
    examples: [
      { sentence: "Der Zug kommt pünktlich um 14:20 Uhr in Berlin an.", phonetic: "/deːɐ̯ tsuːk kɔmt ˈpʏŋktlɪç ... an/", meaningVi: "Chuyến tàu đến Berlin đúng giờ lúc 14:20." },
      { sentence: "Rufst du mich heute Abend kurz an?", phonetic: "/ʁuːfst duː mɪç ˈhɔʏ̯tə ˈaːbn̩t kʊʁts an/", meaningVi: "Tối nay bạn gọi điện cho mình một lát nhé?" },
    ],
    quiz: [
      {
        question: "Chọn câu chia ĐÚNG động từ tách 'einkaufen (mua sắm)':",
        options: ["Meine Mutter einkauft am Samstag im Markt.", "Meine Mutter kauft am Samstag im Markt ein.", "Meine Mutter ein kauft am Samstag.", "Meine Mutter kauft ein am Samstag im Markt."],
        correctIndex: 1,
        explanationVi: "Gốc 'kauft' ở vị trí 2 và tiền tố 'ein' chốt ở cuối câu.",
      },
    ],
  },

  // ==================== GERMAN A2 (6 CHUYÊN ĐỀ) ====================
  {
    id: "de-a2-dativ",
    languageCode: "de",
    levelTag: "A2",
    category: "Danh từ & 4 Cách",
    title: "Cách 3 Dativ (Tân ngữ gián tiếp) · Động từ Dativ & Giới từ Dativ",
    formula: "der → dem · die → der · das → dem · Plural → den + danh từ thêm '-n'",
    summaryVi:
      "Dùng cho người nhận (Wem?), đi sau các động từ Dativ kinh điển (helfen, danken, gefallen, gehören, schmecken) và 7 giới từ Dativ.",
    subPoints: [
      { rule: "Mẹo nhớ 7 giới từ LUÔN đi với Dativ", noteVi: "aus, bei, mit, nach, seit, von, zu (+ gegenüber)." },
      { rule: "Đại từ nhân xưng ở Dativ", noteVi: "mir, dir, ihm, ihr, ihm, uns, euch, ihnen/Ihnen (VD: Das gefällt mir!)." },
    ],
    commonMistake: {
      wrong: "Ich helfe meinen Freund und fahre mit den Bus.",
      right: "Ich helfe meinem Freund und fahre mit dem Bus.",
      noteVi: "Cả động từ 'helfen' và giới từ 'mit' đều bắt buộc Cách 3 Dativ (meinem / dem).",
    },
    examples: [
      { sentence: "Vielen Dank! Deine Erklärung hilft mir sehr.", phonetic: "/ˈfiːlən daŋk ˈdaɪ̯nə ɛɐ̯ˈklɛːʁʊŋ hɪlft miːɐ̯ zeːɐ̯/", meaningVi: "Cảm ơn rất nhiều! Lời giải thích của bạn giúp tôi rất nhiều." },
      { sentence: "Ich fahre jeden Morgen mit der U-Bahn zur Universität.", phonetic: "/ɪç ˈfaːʁə ˈjeːdn̩ ˈmɔʁɡn̩ mɪt deːɐ̯ ˈuːbaːn tsuːɐ̯ univɛʁziˈtɛːt/", meaningVi: "Mỗi sáng tôi đi tàu điện ngầm tới trường đại học." },
    ],
    quiz: [
      {
        question: "Điền dạng Dativ đúng: 'Seit ___ Jahr wohne ich bei ___ Tante.' (das Jahr / die Tante)",
        options: ["einem / meiner", "einen / meine", "ein / meiner", "einem / meinem"],
        correctIndex: 0,
        explanationVi: "'seit' và 'bei' đều đòi Dativ: das Jahr → einem Jahr; die Tante → meiner Tante.",
      },
    ],
  },
  {
    id: "de-a2-wechsel",
    languageCode: "de",
    levelTag: "A2",
    category: "Danh từ & 4 Cách",
    title: "9 Giới từ 2 cách (Wechselpräpositionen: Wo? + Dativ vs Wohin? + Akkusativ)",
    formula: "an, auf, hinter, in, neben, über, unter, vor, zwischen  |  Vị trí tĩnh (Wo?) → Dativ · Hướng di chuyển (Wohin?) → Akkusativ",
    summaryVi:
      "Quy tắc phân biệt tĩnh/động nổi tiếng nhất tiếng Đức cùng 4 cặp động từ song sinh (stehen/stellen, liegen/legen, sitzen/setzen, hängen).",
    subPoints: [
      { rule: "Wo? (ở đâu — tĩnh) → liegen, stehen, sitzen + DATIV", noteVi: "Das Buch liegt auf dem Tisch." },
      { rule: "Wohin? (đi/đặt vào đâu — động) → legen, stellen, setzen + AKKUSATIV", noteVi: "Ich lege das Buch auf den Tisch." },
    ],
    commonMistake: {
      wrong: "Ich gehe heute in dem Kino. / Die Lampe steht auf den Schreibtisch.",
      right: "Ich gehe heute ins (in das) Kino. / Die Lampe steht auf dem Schreibtisch.",
      noteVi: "Đi vào rạp (Wohin?) → Akkusativ (ins Kino); đèn đang đứng trên bàn (Wo?) → Dativ (auf dem Schreibtisch).",
    },
    examples: [
      { sentence: "Ich stelle die Tasse auf den Tisch. Jetzt steht sie auf dem Tisch.", meaningVi: "Tôi đặt chiếc cốc lên bàn (Wohin → Akk). Giờ nó đang ở trên bàn (Wo → Dat)." },
      { sentence: "Wir treffen uns vor dem Haupteingang der Bibliothek.", meaningVi: "Chúng ta gặp nhau trước cổng chính thư viện (vị trí tĩnh → Dat)." },
    ],
    quiz: [
      {
        question: "Điền đúng cách cho 'die Wand (bức tường — giống cái)': 'Er hängt das Bild an ___ Wand.' (hành động treo lên)",
        options: ["der", "die", "dem", "den"],
        correctIndex: 1,
        explanationVi: "Hành động treo tranh lên tường trả lời 'Wohin?' → Akkusativ giống cái giữ nguyên 'die Wand'.",
      },
    ],
  },
  {
    id: "de-a2-perfekt",
    languageCode: "de",
    levelTag: "A2",
    category: "Thì & Động từ",
    title: "Thì Quá khứ hội thoại Perfekt (haben vs sein + Partizip II)",
    formula: "S + haben / sein (vị trí 2) + ... + Partizip II (cuối câu)",
    summaryVi:
      "Thì quá khứ được dùng đến 90% trong giao tiếp nói và email thân mật tại Đức — nắm chắc quy tắc chọn 'sein' và cách tạo Partizip II.",
    subPoints: [
      { rule: "Dùng SEIN cho động từ di chuyển chuyển chỗ (gehen, fahren, fliegen, kommen), đổi trạng thái (aufwachen, sterben) và sein/bleiben/werden", noteVi: "Ich bin nach Köln gefahren. Er ist zu Hause geblieben." },
      { rule: "Partizip II không thêm 'ge-' với tiền tố không tách (be-, ver-, er-...) và đuôi '-ieren'", noteVi: "verstanden, bezahlt, studiert, telefoniert (KHÔNG: gestudiert!)." },
      { rule: "Động từ tách kẹp 'ge' vào GIỮA", noteVi: "aufstehen → aufgestanden · einkaufen → eingekauft." },
    ],
    commonMistake: {
      wrong: "Ich habe nach Berlin gefahren und habe Informatik gestudiert.",
      right: "Ich bin nach Berlin gefahren und habe Informatik studiert.",
      noteVi: "'fahren' chỉ di chuyển dùng trợ động từ 'sein'; động từ đuôi '-ieren' không thêm 'ge-'.",
    },
    examples: [
      { sentence: "Gestern habe ich zwei Stunden lang deutsche Vokabeln geübt.", meaningVi: "Hôm qua tôi đã luyện từ vựng tiếng Đức suốt hai tiếng đồng hồ." },
      { sentence: "Wann bist du heute Morgen aufgewacht?", meaningVi: "Sáng nay bạn thức dậy lúc mấy giờ?" },
    ],
    quiz: [
      {
        question: "Chọn câu chia Perfekt ĐÚNG 100%:",
        options: ["Sie hat gestern nach Wien geflogen.", "Sie ist gestern nach Wien geflogen.", "Sie ist gestern nach Wien fliegt.", "Sie hat gestern nach Wien gefliegt."],
        correctIndex: 1,
        explanationVi: "'fliegen' chỉ sự di chuyển từ điểm A sang B → trợ động từ 'sein' + Partizip II bất quy tắc 'geflogen'.",
      },
    ],
  },
  {
    id: "de-a2-prateritum-imperativ",
    languageCode: "de",
    levelTag: "A2",
    category: "Thì & Động từ",
    title: "Quá khứ đơn Präteritum (war, hatte, Modalverben) & Câu mệnh lệnh Imperativ",
    formula: "sein → war · haben → hatte · können → konnte · müssen → musste  |  Imperativ: Komm! / Kommt! / Kommen Sie!",
    summaryVi:
      "Trong giao tiếp, tiếng Đức dùng Perfekt cho đa số động từ NHƯNG luôn ưu tiên Präteritum cho sein, haben và Modalverben!",
    subPoints: [
      { rule: "Präteritum Modalverben bỏ Umlaut + đuôi -te", noteVi: "können → konnte · müssen → musste · dürfen → durfte · wollen → wollte · sollen → sollte." },
      { rule: "Imperativ ngôi du: bỏ -st và bỏ chủ ngữ 'du' (và bỏ Umlaut a→ä)", noteVi: "du fährst → Fahr! · du sprichst → Sprich! · du bist → Sei!" },
    ],
    commonMistake: {
      wrong: "Gestern habe ich keine Zeit gehabt und ich konntet nicht kommen.",
      right: "Gestern hatte ich keine Zeit und ich konnte nicht kommen.",
      noteVi: "Dùng 'hatte' và 'konnte' tự nhiên, gọn nhẹ hơn hẳn so với Perfekt của haben/können.",
    },
    examples: [
      { sentence: "Früher musste ich jeden Tag eine Stunde zur Schule fahren.", meaningVi: "Trước đây mỗi ngày tôi phải đi mất một tiếng tới trường." },
      { sentence: "Sprich bitte etwas langsamer und lies den Satz noch einmal!", meaningVi: "Làm ơn nói chậm lại một chút và đọc lại câu đó nhé!" },
    ],
    quiz: [
      {
        question: "Dạng mệnh lệnh (Imperativ) ngôi 'du' của 'nehmen (lấy)' và 'sein (hãy là)':",
        options: ["Nehme! / Bist!", "Nimm! / Sei!", "Nimmst! / Seid!", "Nehmt! / Seien!"],
        correctIndex: 1,
        explanationVi: "Đổi e→i giữ nguyên (Nimm!); Imperativ bất quy tắc của 'sein' là 'Sei!'.",
      },
    ],
  },
  {
    id: "de-a2-nebensaetze",
    languageCode: "de",
    levelTag: "A2",
    category: "Trật tự câu & Mệnh đề",
    title: "Mệnh đề phụ cơ bản (weil, dass, wenn, obwohl) — Quy tắc Động từ đẩy cuối câu",
    formula: "Mệnh đề chính, weil / dass / wenn / obwohl + S + ... + [Động từ chia ở CUỐI CÂU]",
    summaryVi:
      "Chuyển từ câu đơn A1 lên câu phức A2–B1: sau liên từ phụ thuộc, động từ chia luôn bị đẩy về tận cuối mệnh đề phụ, và giữa hai mệnh đề LUÔN có dấu phẩy!",
    subPoints: [
      { rule: "Nếu Mệnh đề phụ đứng ĐẦU câu → Quy tắc 'Động từ gặp Động từ' quanh dấu phẩy!", noteVi: "Weil ich müde bin, gehe ich früh schlafen. (bin, gehe!)" },
      { rule: "Liên từ KHÔNG đẩy động từ (ADUSO — vị trí 0)", noteVi: "aber, denn, und, sondern, oder giữ nguyên trật tự V2 bình thường!" },
    ],
    commonMistake: {
      wrong: "Ich lerne Deutsch, weil ich will in Deutschland studieren.",
      right: "Ich lerne Deutsch, weil ich in Deutschland studieren will.",
      noteVi: "Sau 'weil', động từ đã chia ('will') bắt buộc đứng ở vị trí CUỐI CÙNG sau 'studieren'.",
    },
    examples: [
      { sentence: "Ich glaube, dass regelmäßiges Üben der beste Weg ist.", meaningVi: "Tôi tin rằng luyện tập đều đặn là con đường tốt nhất." },
      { sentence: "Obwohl es stark regnete, gingen wir spazieren.", meaningVi: "Mặc dù trời mưa to, chúng tôi vẫn đi dạo." },
    ],
    quiz: [
      {
        question: "Chọn câu đúng quy tắc mệnh đề phụ (weil đứng đầu câu):",
        options: [
          "Weil ich habe Zeit, ich besuche dich.",
          "Weil ich Zeit habe, besuche ich dich.",
          "Weil ich Zeit habe, ich besuche dich.",
          "Weil habe ich Zeit, besuche ich dich.",
        ],
        correctIndex: 1,
        explanationVi: "Mệnh đề phụ đẩy 'habe' về cuối, chiếm vị trí 1 của cả câu → ngay sau dấu phẩy phải là động từ 'besuche' (Verb-Komma-Verb).",
      },
    ],
  },
  {
    id: "de-a2-reflexive-compare",
    languageCode: "de",
    levelTag: "A2",
    category: "Thì & Động từ",
    title: "Động từ phản thân (sich freuen, sich interessieren) & So sánh (Komparativ / Superlativ)",
    formula: "mich, dich, sich, uns, euch, sich  |  so + Adj + wie  |  Adj-er + als  |  am + Adj-(e)sten",
    summaryVi:
      "Sử dụng chính xác đại từ phản thân (chú ý ngôi ich/du đổi sang mir/dir khi đã có tân ngữ Akkusativ khác) và so sánh chuẩn Đức.",
    subPoints: [
      { rule: "So sánh bằng dùng 'so ... wie'; so sánh hơn dùng '-er ... als'", noteVi: "Er ist so groß wie ich vs Er ist größer als ich (KHÔNG dùng 'wie' cho so sánh hơn!)." },
      { rule: "Bất quy tắc so sánh vàng", noteVi: "gut → besser → am besten · gern → lieber → am liebsten · viel → mehr → am meisten." },
    ],
    commonMistake: {
      wrong: "Ich putze mich die Zähne. / Berlin ist größer wie München.",
      right: "Ich putze mir die Zähne. / Berlin ist größer als München.",
      noteVi: "Đã có tân ngữ Akkusativ 'die Zähne' nên đại từ phản thân chuyển sang Dativ 'mir'; so sánh hơn luôn dùng 'als'.",
    },
    examples: [
      { sentence: "Ich interessiere mich sehr für europäische Geschichte.", meaningVi: "Tôi rất quan tâm đến lịch sử châu Âu." },
      { sentence: "Ich trinke lieber grünen Tee als Kaffee, aber am liebsten Wasser.", meaningVi: "Tôi thích uống trà xanh hơn cà phê, nhưng thích nhất là nước lọc." },
    ],
    quiz: [
      {
        question: "Chọn câu so sánh ĐÚNG:",
        options: ["Dieses Buch ist interessanter wie das alte.", "Dieses Buch ist interessanter als das alte.", "Dieses Buch ist mehr interessant als das alte.", "Dieses Buch ist so interessanter wie das alte."],
        correctIndex: 1,
        explanationVi: "Tiếng Đức luôn thêm hậu tố '-er' (kể cả tính từ dài, không dùng 'mehr') và đi với liên từ 'als'.",
      },
    ],
  },

  // ==================== GERMAN B1 (6 CHUYÊN ĐỀ) ====================
  {
    id: "de-b1-genitiv",
    languageCode: "de",
    levelTag: "B1",
    category: "Danh từ & 4 Cách",
    title: "Cách 2 Genitiv (Sở hữu) & 4 Giới từ Genitiv (wegen, während, trotz, statt)",
    formula: "der/das → des + N-(e)s  |  die / Plural → der",
    summaryVi:
      "Thể hiện quan hệ sở hữu trang trọng ('của...') và lý do/tương phản gọn gàng cực hay dùng trong báo chí & thi Goethe B1–C1.",
    subPoints: [
      { rule: "Danh từ giống đực & trung số ít thêm -(e)s ở cuối từ", noteVi: "das Haus des Lehrers · während des Studiums · wegen des Wetters." },
      { rule: "4 giới từ Genitiv cốt lõi", noteVi: "wegen (vì), während (trong suốt), trotz (mặc dù), (an)statt (thay vì)." },
    ],
    commonMistake: {
      wrong: "Trotz der schlechte Wetter gingen wir los.",
      right: "Trotz des schlechten Wetters gingen wir los.",
      noteVi: "'das Wetter' giống trung → Genitiv là 'des schlechten Wetters' (thêm -s vào danh từ!).",
    },
    examples: [
      { sentence: "Wegen des starken Regens wurde das Konzert verschoben.", meaningVi: "Vì trận mưa lớn nên buổi hòa nhạc đã bị hoãn lại." },
      { sentence: "Während meiner Studienzeit habe ich in Leipzig gewohnt.", meaningVi: "Trong suốt thời gian học đại học tôi đã sống ở Leipzig." },
    ],
    quiz: [
      {
        question: "Điền đúng dạng Genitiv: 'Trotz ___ hohen Preises kaufte er das Wörterbuch.' (der Preis)",
        options: ["dem", "des", "den", "der"],
        correctIndex: 1,
        explanationVi: "'trotz' + Genitiv và 'der Preis' giống đực → 'des hohen Preises'.",
      },
    ],
  },
  {
    id: "de-b1-adj-declension",
    languageCode: "de",
    levelTag: "B1",
    category: "Danh từ & 4 Cách",
    title: "Chia đuôi Tính từ trọn bộ (Adjektivdeklination: Sau der / ein / Không mạo từ)",
    formula: "Sau der/die/das: chỉ -e hoặc -en!  |  Sau ein/kein/mein: thể hiện giống nếu mạo từ chưa có đuôi  |  Không mạo từ: lấy đuôi của der/die/das",
    summaryVi:
      "Bí quyết đơn giản hóa hoàn toàn nỗi sợ lớn nhất của người học tiếng Đức bằng quy tắc 'Tín hiệu giống' (chỉ cần 1 nơi mang dấu hiệu giống là đủ!).",
    subPoints: [
      { rule: "Bảng 1 (Sau der/die/das): chỉ 5 ô là -e (Nom số ít + Akk cái/trung), TẤT CẢ còn lại là -en!", noteVi: "der gute Mann · den guten Mann · mit dem guten Mann · die guten Männer." },
      { rule: "Bảng 2 (Sau ein/mein): Nom đực -er, Nom/Akk trung -es, cái -e, còn lại toàn bộ -en!", noteVi: "ein guter Freund · ein neues Buch · eine kluge Frau · einen guten Freund." },
    ],
    commonMistake: {
      wrong: "Ich habe ein gutes Freund và ich kaufe das rote Kleid mit ein kleine Tasche.",
      right: "Ich habe einen guten Freund và ich kaufe das rote Kleid mit einer kleinen Tasche.",
      noteVi: "Akkusativ giống đực luôn đuôi '-en' (einen guten); Dativ luôn đuôi '-en' (einer kleinen).",
    },
    examples: [
      { sentence: "In einem kleinen Café habe ich einen interessanten Roman gelesen.", meaningVi: "Trong một quán cà phê nhỏ tôi đã đọc một cuốn tiểu thuyết thú vị." },
      { sentence: "Frisches Obst und kaltes Wasser sind im Sommer besonders angenehm.", meaningVi: "Trái cây tươi và nước mát đặc biệt dễ chịu vào mùa hè." },
    ],
    quiz: [
      {
        question: "Điền đuôi tính từ chuẩn: 'Das ist ein ___ (neu) Buch für meine ___ (jung) Schwester.' (das Buch / die Schwester)",
        options: ["neues / junge", "neuer / jungen", "neue / junge", "neues / jungen"],
        correctIndex: 0,
        explanationVi: "Nom trung sau 'ein' → '-es' (neues); Akk cái sau 'meine' → '-e' (junge).",
      },
    ],
  },
  {
    id: "de-b1-relative-clauses",
    languageCode: "de",
    levelTag: "B1",
    category: "Trật tự câu & Mệnh đề",
    title: "Mệnh đề quan hệ (Relativsätze) ở cả 4 Cách (der/die/das · dessen/deren)",
    formula: "Danh từ, + [Đại từ quan hệ: Giống theo danh từ trước, Cách theo vai trò trong mệnh đề phụ] + ... + [Động từ cuối]",
    summaryVi:
      "Kết nối thông tin mô tả sâu như tiếng Anh who/which/whose nhưng phải chọn đúng Giống + Số + Cách và đẩy động từ về cuối mệnh đề quan hệ.",
    subPoints: [
      { rule: "Đại từ quan hệ gần giống hệt mạo từ xác định — CHỈ KHÁC 5 chỗ", noteVi: "Dativ số nhiều: denen · Genitiv: dessen (đực/trung), deren (cái/số nhiều)." },
      { rule: "Luôn kẹp dấu phẩy ở cả hai đầu mệnh đề quan hệ", noteVi: "Der Film, den wir gestern gesehen haben, war fantastisch." },
    ],
    commonMistake: {
      wrong: "Das ist die Kollegin, die ich gestern geholfen habe.",
      right: "Das ist die Kollegin, der ich gestern geholfen habe.",
      noteVi: "'helfen' đòi Cách 3 Dativ → đại từ quan hệ giống cái ở Dativ là 'der' (KHÔNG phải 'die').",
    },
    examples: [
      { sentence: "Die Stadt, in der ich geboren bin, liegt am Meer.", meaningVi: "Thành phố nơi tôi sinh ra nằm bên bờ biển." },
      { sentence: "Kennst du den Autor, dessen Buch diesen Preis gewonnen hat?", meaningVi: "Bạn có biết tác giả có cuốn sách giành giải thưởng này không?" },
    ],
    quiz: [
      {
        question: "Chọn đại từ quan hệ đúng: 'Das sind die Freunde, mit ___ ich nach Österreich reise.'",
        options: ["die", "den", "denen", "deren"],
        correctIndex: 2,
        explanationVi: "'mit' đòi Dativ và 'die Freunde' là số nhiều → đại từ quan hệ Dativ số nhiều là 'denen'.",
      },
    ],
  },
  {
    id: "de-b1-passiv",
    languageCode: "de",
    levelTag: "B1",
    category: "Thì & Động từ",
    title: "Câu Bị động: Quá trình (Vorgangspassiv: werden) vs Trạng thái (Zustandspassiv: sein)",
    formula: "Vorgangspassiv: werden + Partizip II (+ von + Người / durch + Phương tiện)  |  Zustandspassiv: sein + Partizip II",
    summaryVi:
      "Phân biệt hành động đang diễn ra ('cửa đang được mở' = wird geöffnet) với trạng thái kết quả sau khi xong ('cửa đang mở' = ist geöffnet).",
    subPoints: [
      { rule: "Các thì bị động chính", noteVi: "Hiện tại: wird gebaut · Präteritum: wurde gebaut · Perfekt: ist gebaut worden (chú ý 'worden', không có 'ge'!)." },
      { rule: "von (+ Dativ) cho người/tác nhân trực tiếp · durch (+ Akk) cho nguyên nhân/phương tiện", noteVi: "Der Brief wurde von der Sekretärin geschrieben." },
    ],
    commonMistake: {
      wrong: "Das Museum ist letztes Jahr renoviert geworden.",
      right: "Das Museum ist letztes Jahr renoviert worden. (hoặc wurde renoviert)",
      noteVi: "Trong Perfekt bị động, Partizip II của 'werden' rút gọn thành 'worden' (bỏ 'ge-').",
    },
    examples: [
      { sentence: "Die Prüfungsergebnisse werden nächste Woche online veröffentlicht.", meaningVi: "Kết quả kỳ thi sẽ được công bố trực tuyến vào tuần tới." },
      { sentence: "Um 22 Uhr sind alle Geschäfte bereits geschlossen.", meaningVi: "Lúc 22 giờ tất cả các cửa hàng đều đã ở trạng thái đóng cửa rồi." },
    ],
    quiz: [
      {
        question: "Chia đúng Präteritum bị động: 'Dieses Schloss ___ im 18. Jahrhundert ___.'",
        options: ["wird / bauen", "wurde / gebaut", "war / gebaut", "hat / gebaut"],
        correctIndex: 1,
        explanationVi: "Quá khứ bị động quá trình dùng 'wurde + Partizip II (gebaut)'.",
      },
    ],
  },
  {
    id: "de-b1-konjunktiv2",
    languageCode: "de",
    levelTag: "B1",
    category: "Thì & Động từ",
    title: "Konjunktiv II hiện tại (würde, wäre, hätte, könnte) — Lịch sự, Lời khuyên & Giả định",
    formula: "ich wäre · hätte · könnte · müsste · sollte · dürfte  |  Động từ thường: würde + Infinitiv",
    summaryVi:
      "Thể giả định cực kỳ quan trọng để đặt câu yêu cầu lịch sự ở Đức, đưa ra lời khuyên nhẹ nhàng và nói về ước muốn trái thực tế.",
    subPoints: [
      { rule: "Với sein, haben và Modalverben LUÔN dùng dạng trực tiếp (wäre, hätte, könnte)", noteVi: "KHÔNG nói 'würde sein / würde haben'!" },
      { rule: "Lời khuyên mềm dùng 'sollte' hoặc 'An deiner Stelle würde ich...'", noteVi: "An deiner Stelle würde ich täglich 15 Minuten laut lesen." },
    ],
    commonMistake: {
      wrong: "Wenn ich mehr Zeit würde haben, würde ich öfter reisen.",
      right: "Wenn ich mehr Zeit hätte, würde ich öfter reisen.",
      noteVi: "Với 'haben' luôn dùng 'hätte', không ghép 'würde haben'.",
    },
    examples: [
      { sentence: "Könnten Sie mir bitte den Weg zum Hauptbahnhof erklären?", meaningVi: "Ngài có thể vui lòng chỉ giúp tôi đường tới ga trung tâm không ạ?" },
      { sentence: "Wenn ich in Wien wohnen würde, ginge ich oft in die Oper.", meaningVi: "Nếu tôi sống ở Vienna, tôi sẽ thường xuyên đi nghe nhạc kịch." },
    ],
    quiz: [
      {
        question: "Chọn câu giả định Konjunktiv II chuẩn nhất:",
        options: ["Wenn ich du bin, würde ich das Angebot annehmen.", "Wenn ich du wäre, würde ich das Angebot annehmen.", "Wenn ich du würde sein, nehme ich das Angebot an.", "Wenn ich du war, würde ich annehmen."],
        correctIndex: 1,
        explanationVi: "Giả định hiện tại với 'sein' luôn là 'wäre', kết hợp mệnh đề chính 'würde + Infinitiv'.",
      },
    ],
  },
  {
    id: "de-b1-infinitiv-plusquam",
    languageCode: "de",
    levelTag: "B1",
    category: "Trật tự câu & Mệnh đề",
    title: "Cụm Infinitiv với 'zu' (um...zu · ohne...zu · statt...zu) & Quá khứ hoàn thành Plusquamperfekt",
    formula: "um ... zu + Inf (để) · ohne ... zu (mà không) · statt ... zu (thay vì)  |  Plusquamperfekt: hatte/war + Partizip II",
    summaryVi:
      "Kết nối mục đích gọn gàng khi hai vế cùng chủ ngữ (so sánh với 'damit' khi khác chủ ngữ) và tường thuật mốc quá khứ xảy ra trước (nachdem).",
    subPoints: [
      { rule: "Cùng chủ ngữ → um...zu · Khác chủ ngữ → damit (+ động từ cuối)", noteVi: "Ich spreche langsam, damit du alles verstehst." },
      { rule: "Động từ tách kẹp 'zu' vào GIỮA", noteVi: "aufzustehen, einzukaufen, anzurufen." },
      { rule: "nachdem + Plusquamperfekt, Präteritum/Perfekt", noteVi: "Nachdem ich gefrühstückt hatte, fuhr ich zur Arbeit." },
    ],
    commonMistake: {
      wrong: "Er lernt Deutsch, um seine Eltern stolz zu machen. (đúng) vs Ich erkläre es, um du es verstehst. (sai chủ ngữ)",
      right: "Ich erkläre es, damit du es verstehst.",
      noteVi: "Hai vế khác chủ ngữ ('ich' và 'du') bắt buộc dùng 'damit', KHÔNG được dùng 'um...zu'!",
    },
    examples: [
      { sentence: "Er ging aus dem Haus, ohne den Regenschirm mitzunehmen.", meaningVi: "Anh ấy ra khỏi nhà mà không mang theo chiếc ô." },
      { sentence: "Nachdem wir den Vertrag geprüft hatten, unterschrieben wir ihn.", meaningVi: "Sau khi đã kiểm tra kỹ hợp đồng, chúng tôi ký tên vào." },
    ],
    quiz: [
      {
        question: "Chọn cách đặt 'zu' ĐÚNG cho động từ tách 'anrufen (gọi điện)': 'Vergiss nicht, mich morgen ___!'",
        options: ["zu anrufen", "anzurufen", "anrufen zu", "zurufen an"],
        correctIndex: 1,
        explanationVi: "Động từ tách luôn kẹp 'zu' vào giữa tiền tố và gốc động từ: 'an-zu-rufen'.",
      },
    ],
  },

  // ==================== GERMAN B2 (6 CHUYÊN ĐỀ) ====================
  {
    id: "de-b2-konjunktiv2-past",
    languageCode: "de",
    levelTag: "B2",
    category: "Thì & Động từ",
    title: "Konjunktiv II quá khứ (hätte / wäre + Partizip II) & Giả định với Modalverb",
    formula: "S + hätte / wäre + ... + Partizip II  |  Với Modalverb: hätte + Infinitiv + Modal-Infinitiv (hätte machen können)",
    summaryVi:
      "Bày tỏ sự hối tiếc và điều kiện trái ngược với sự thật trong quá khứ (giống Conditional Type 3 tiếng Anh).",
    subPoints: [
      { rule: "Đảo ngữ lược bỏ 'wenn'", noteVi: "Hätte ich das früher gewusst, wäre ich sofort gekommen!" },
      { rule: "Modalverb ở Konjunktiv II quá khứ dùng Doppelinfinitiv với 'hätte'", noteVi: "Du hättest mich früher anrufen können (Lẽ ra bạn có thể gọi cho tôi sớm hơn)." },
    ],
    commonMistake: {
      wrong: "Wenn ich mehr gelernt habe, hätte ich die Prüfung bestanden.",
      right: "Wenn ich mehr gelernt hätte, hätte ich die Prüfung bestanden.",
      noteVi: "Cả hai vế điều kiện trái thực tế quá khứ đều phải chia Konjunktiv II quá khứ (hätte/wäre + Partizip II).",
    },
    examples: [
      { sentence: "Hätten wir den früheren Zug genommen, wären wir pünktlich angekommen.", meaningVi: "Giá mà chúng tôi bắt chuyến tàu sớm hơn thì đã tới đúng giờ rồi." },
      { sentence: "Du hättest dir wirklich keine Sorgen machen müssen.", meaningVi: "Thực ra bạn đã không cần phải lo lắng như vậy đâu." },
    ],
    quiz: [
      {
        question: "Chọn câu Konjunktiv II quá khứ ĐÚNG cho động từ di chuyển 'fahren':",
        options: ["Wenn er langsamer gefahren hätte, wäre nichts passiert.", "Wenn er langsamer gefahren wäre, wäre nichts passiert.", "Wenn er langsamer fahren würde, wäre nichts passiert.", "Wenn er langsamer fuhr, wäre nichts passiert."],
        correctIndex: 1,
        explanationVi: "'fahren' đi với trợ động từ 'sein' → Konjunktiv II quá khứ dùng 'wäre gefahren'.",
      },
    ],
  },
  {
    id: "de-b2-two-part-connectors",
    languageCode: "de",
    levelTag: "B2",
    category: "Liên kết & Học thuật",
    title: "Liên từ đôi (Zweiteilige Konnektoren: sowohl...als auch · weder...noch · zwar...aber · je...desto)",
    formula: "sowohl A als auch B · weder A noch B · nicht nur A, sondern auch B · je + Komparativ (...Động từ cuối), desto + Komparativ + Động từ + S",
    summaryVi:
      "Bộ vũ khí nâng band B2–C1 giúp cấu trúc lập luận cân đối, sắc nét và cực kỳ chuyên nghiệp.",
    subPoints: [
      { rule: "Cấu trúc vàng 'je ... desto / umso' (càng... càng)", noteVi: "Vế 'je' là Mệnh đề phụ (động từ cuối); vế 'desto' là Mệnh đề chính (desto + so sánh hơn + Động từ V2 + S)!" },
      { rule: "weder ... noch (không A cũng không B — KHÔNG thêm 'nicht' nữa!)", noteVi: "Er trinkt weder Kaffee noch Alkohol." },
    ],
    commonMistake: {
      wrong: "Je mehr ich übe, desto ich spreche besser Deutsch.",
      right: "Je mehr ich übe, desto besser spreche ich Deutsch.",
      noteVi: "Sau 'desto' phải đặt ngay tính từ/trạng từ so sánh hơn ('besser') rồi đến ĐỘNG TỪ ('spreche') ngay lập tức!",
    },
    examples: [
      { sentence: "Je regelmäßiger man Vokabeln wiederholt, desto fester bleiben sie im Gedächtnis.", meaningVi: "Người ta càng ôn từ vựng đều đặn thì chúng càng đọng chắc trong trí nhớ." },
      { sentence: "Die Wohnung ist zwar etwas klein, aber sie liegt sehr zentral.", meaningVi: "Căn hộ tuy hơi nhỏ nhưng lại nằm ngay trung tâm." },
    ],
    quiz: [
      {
        question: "Hoàn thành câu chuẩn B2: 'Je früher wir anfangen, ___.'",
        options: ["desto wir sind früher fertig", "desto früher sind wir fertig", "desto sind wir früher fertig", "desto früher wir fertig sind"],
        correctIndex: 1,
        explanationVi: "Công thức cố định: 'desto + Komparativ (früher) + Động từ chia (sind) + Chủ ngữ (wir)...'.",
      },
    ],
  },
  {
    id: "de-b2-verbs-prepositions",
    languageCode: "de",
    levelTag: "B2",
    category: "Danh từ & 4 Cách",
    title: "Động từ + Giới từ cố định & Cụm da-/wo-Komposita (darauf, worüber)",
    formula: "warten auf (+Akk) · denken an (+Akk) · träumen von (+Dat)  |  Vật: wo(r)+Giới từ / da(r)+Giới từ · Người: Giới từ + wen/wem",
    summaryVi:
      "Học chuẩn các động từ đi kèm giới từ cố định và cách đặt câu hỏi / thay thế bằng worüber, darauf, daran (chỉ dùng cho SỰ VẬT, không dùng cho NGƯỜI!).",
    subPoints: [
      { rule: "Nếu giới từ bắt đầu bằng nguyên âm (an, auf, über, um) → thêm '-r-' ở giữa", noteVi: "woran / daran · worauf / darauf · worüber / darüber." },
      { rule: "Hỏi về NGƯỜI dùng 'Giới từ + wen (Akk) / wem (Dat)'", noteVi: "Auf wen wartest du? (Đợi ai?) vs Worauf wartest du? (Đợi cái gì?)." },
    ],
    commonMistake: {
      wrong: "Worauf wartest du? — Ich warte auf meine Schwester.",
      right: "Auf wen wartest du? — Ich warte auf meine Schwester.",
      noteVi: "Với NGƯỜI (meine Schwester) phải hỏi 'Auf wen?', KHÔNG dùng 'Worauf?'.",
    },
    examples: [
      { sentence: "Ich freue mich sehr darauf, bald meine Freunde in München zu besuchen.", meaningVi: "Tôi rất mong chờ việc sớm sang thăm bạn bè ở Munich." },
      { sentence: "Woran denkst du gerade? — Ich denke an die morgige Prüfung.", meaningVi: "Bạn đang nghĩ về điều gì thế? — Tôi đang nghĩ về kỳ thi ngày mai." },
    ],
    quiz: [
      {
        question: "Điền đúng cụm đại từ cho 'sich interessieren für (+Akk)' (nói về môn học — sự vật): '___ interessierst du dich?'",
        options: ["Für wen", "Wofür", "Worüber", "Dafür"],
        correctIndex: 1,
        explanationVi: "Hỏi về sự vật đi với giới từ 'für' → 'Wo + für = Wofür?'.",
      },
    ],
  },
  {
    id: "de-b2-participles-adj",
    languageCode: "de",
    levelTag: "B2",
    category: "Danh từ & 4 Cách",
    title: "Phân từ I & II dùng làm Tính từ (Partizip I: lachend vs Partizip II: gekocht)",
    formula: "Partizip I = Infinitiv + -d (+ đuôi tính từ) [Chủ động, đang diễn ra]  |  Partizip II (+ đuôi tính từ) [Bị động, đã hoàn tất]",
    summaryVi:
      "Rút gọn mệnh đề quan hệ thành tính từ cô đọng giàu hình ảnh (đứa trẻ đang cười = das lachende Kind; bức thư đã được viết = der geschriebene Brief).",
    subPoints: [
      { rule: "Partizip I mang nghĩa CHỦ ĐỘNG & ĐANG DIỄN RA", noteVi: "das weinende Baby · die steigenden Preise (giá cả đang tăng)." },
      { rule: "Partizip II mang nghĩa BỊ ĐỘNG hoặc ĐÃ HOÀN TẤT", noteVi: "das reparierte Fahrrad · die geöffnete Tür." },
    ],
    commonMistake: {
      wrong: "Das ist ein sehr geinteressantes Thema und ein gekochter Koch.",
      right: "Das ist ein sehr interessantes Thema und ein gut gekochtes Gericht.",
      noteVi: "Món ăn ĐƯỢC nấu chín dùng Partizip II (gekochtes Gericht); chú ý chia đuôi tính từ đúng cách/giống!",
    },
    examples: [
      { sentence: "Die schnell wachsende Nachfrage verändert den Arbeitsmarkt.", meaningVi: "Nhu cầu đang tăng trưởng nhanh chóng làm thay đổi thị trường lao động." },
      { sentence: "Bitte legen Sie das vollständig ausgefüllte Formular vor.", meaningVi: "Vui lòng xuất trình mẫu đơn đã được điền đầy đủ." },
    ],
    quiz: [
      {
        question: "Chọn phân từ đúng cho 'những vị khách đang chờ đợi' (die Gäste — số nhiều):",
        options: ["die gewarteten Gäste", "die wartenden Gäste", "die wartende Gäste", "die warten Gäste"],
        correctIndex: 1,
        explanationVi: "Chủ động đang chờ dùng Partizip I (wartend) + đuôi tính từ số nhiều sau 'die' là '-en' → 'wartenden'.",
      },
    ],
  },
  {
    id: "de-b2-futur-passiv-modal",
    languageCode: "de",
    levelTag: "B2",
    category: "Thì & Động từ",
    title: "Futur I & II (Dự đoán) & Bị động kết hợp Động từ khuyết thiếu (Passiv mit Modalverben)",
    formula: "Futur I: werden + Inf (tương lai / đoán hiện tại) · Futur II: werden + Partizip II + haben/sein  |  Modalverb + Partizip II + werden",
    summaryVi:
      "Thể hiện kế hoạch, lời hứa, dự đoán xác suất và các quy định bắt buộc dạng bị động (tài liệu phải được nộp đúng hạn).",
    subPoints: [
      { rule: "Bị động với Modalverb (cực hay gặp trong biển báo & quy định)", noteVi: "Hier darf nicht geparkt werden. Der Antrag muss unterschrieben werden." },
      { rule: "Futur I + wohl/sicher diễn tả suy đoán ở hiện tại", noteVi: "Er wird wohl noch im Büro sein (Chắc giờ anh ấy vẫn đang ở văn phòng)." },
    ],
    commonMistake: {
      wrong: "Das Formular muss bis Freitag abgegeben wird.",
      right: "Das Formular muss bis Freitag abgegeben werden.",
      noteVi: "Đã chia Modalverb 'muss' ở vị trí 2 thì 'werden' ở cuối câu phải để dạng NGUYÊN THỂ ('werden').",
    },
    examples: [
      { sentence: "Alle Sicherheitsregeln müssen streng eingehalten werden.", meaningVi: "Mọi quy tắc an toàn đều phải được tuân thủ nghiêm ngặt." },
      { sentence: "Bis Ende des Jahres werde ich das B2-Zertifikat erworben haben.", meaningVi: "Tính tới cuối năm tôi sẽ đã đạt được chứng chỉ B2." },
    ],
    quiz: [
      {
        question: "Hoàn thành câu bị động có Modalverb: 'Dieses Medikament ___ nur nach ärztlicher Beratung ___.'",
        options: ["soll / eingenommen werden", "soll / einnehmen wird", "wird / eingenommen sollen", "muss / eingenommen worden"],
        correctIndex: 0,
        explanationVi: "Khung chuẩn: 'Modalverb (soll) + ... + Partizip II (eingenommen) + werden'.",
      },
    ],
  },
  {
    id: "de-b2-adv-clauses",
    languageCode: "de",
    levelTag: "B2",
    category: "Trật tự câu & Mệnh đề",
    title: "Mệnh đề trạng ngữ nâng cao (indem · sodass · falls · solange · sobald · bevor · während)",
    formula: "indem (bằng cách) · sodass (đến nỗi mà) · sobald (ngay khi) · solange (chừng nào mà) + S + ... + [Động từ cuối]",
    summaryVi:
      "Mở rộng vốn liên từ phụ thuộc chính xác theo từng quan hệ: phương thức (indem), hệ quả (sodass), thời gian (sobald/solange) và điều kiện (falls/sofern).",
    subPoints: [
      { rule: "indem (bằng cách nào — trả lời Wie/Wodurch?)", noteVi: "Man lernt schneller, indem man laut spricht." },
      { rule: "so + Adj ..., dass ... = ..., sodass ... (kết quả)", noteVi: "Es regnete stark, sodass die Straßen überflutet waren." },
    ],
    commonMistake: {
      wrong: "Man spart Strom, mit dem man das Licht ausschaltet.",
      right: "Man spart Strom, indem man das Licht ausschaltet.",
      noteVi: "Liên từ phụ thuộc chỉ phương thức 'bằng cách làm gì' là 'indem' (viết liền 1 từ).",
    },
    examples: [
      { sentence: "Du kannst dein Hörverstehen verbessern, indem du täglich Podcasts hörst.", meaningVi: "Bạn có thể cải thiện kỹ năng nghe bằng cách nghe podcast mỗi ngày." },
      { sentence: "Ruf mich bitte an, sobald du am Bahnhof angekommen bist.", meaningVi: "Hãy gọi cho mình ngay khi bạn tới nhà ga nhé." },
    ],
    quiz: [
      {
        question: "Chọn liên từ chỉ phương thức phù hợp: 'Er merkt sich neue Wörter, ___ er sie in eigenen Sätzen verwendet.'",
        options: ["obwohl", "indem", "sodass", "bevor"],
        correctIndex: 1,
        explanationVi: "'Bằng cách đặt chúng vào câu của riêng mình' dùng liên từ 'indem'.",
      },
    ],
  },

  // ==================== GERMAN C1 (6 CHUYÊN ĐỀ) ====================
  {
    id: "de-c1-konjunktiv1",
    languageCode: "de",
    levelTag: "C1",
    category: "Liên kết & Học thuật",
    title: "Konjunktiv I (Lời nói gián tiếp báo chí & học thuật: er sei, er habe, er komme)",
    formula: "Gốc động từ + -e (er/sie/es): sein → er sei · haben → er habe · können → er könne · kommen → er komme",
    summaryVi:
      "Thể tường thuật khách quan đặc trưng của báo Đức (Spiegel, FAZ), bản tin Tagesschau và bài trích dẫn nghiên cứu C1–TestDaF.",
    subPoints: [
      { rule: "Quy tắc thay thế khi Konjunktiv I trùng Indikativ (như ngôi sie số nhiều 'sie kommen')", noteVi: "Chuyển sang dùng Konjunktiv II ('sie kämen' hoặc 'sie würden kommen')!" },
      { rule: "Quá khứ gián tiếp chỉ có 1 dạng duy nhất: sei / habe + Partizip II", noteVi: "Die Ministerin erklärte, die Reform habe Wirkung gezeigt." },
    ],
    commonMistake: {
      wrong: "Der Sprecher sagte, die Firma ist sehr erfolgreich gewesen.",
      right: "Der Sprecher sagte, die Firma sei sehr erfolgreich gewesen.",
      noteVi: "Trong tường thuật trang trọng chuẩn C1, dùng Konjunktiv I 'sei' để giữ lập trường trung lập của người đưa tin.",
    },
    examples: [
      { sentence: "Die Forscherin betonte, das neue Verfahren sei deutlich effizienter.", meaningVi: "Nhà nghiên cứu nhấn mạnh rằng quy trình mới hiệu quả hơn rõ rệt." },
      { sentence: "Laut Bericht hätten die Teilnehmer hervorragende Fortschritte erzielt.", meaningVi: "Theo báo cáo, các học viên đã đạt được tiến bộ xuất sắc." },
    ],
    quiz: [
      {
        question: "Chọn dạng Konjunktiv I chuẩn cho ngôi 'er' của 'sein / haben / müssen':",
        options: ["er wäre / er hätte / er müsste", "er sei / er habe / er müsse", "er ist / er hat / er muss", "er seie / er habt / er musst"],
        correctIndex: 1,
        explanationVi: "Konjunktiv I ngôi thứ 3 số ít luôn có dạng: sei / habe / müsse.",
      },
    ],
  },
  {
    id: "de-c1-nominalisierung",
    languageCode: "de",
    levelTag: "C1",
    category: "Liên kết & Học thuật",
    title: "Danh từ hóa & Động từ hóa (Nominalisierung & Verbalisierung — chuẩn TestDaF/C1)",
    formula: "weil es regnet → wegen des Regens  |  obwohl es teuer ist → trotz des hohen Preises  |  nachdem er ankam → nach seiner Ankunft",
    summaryVi:
      "Kỹ thuật cốt lõi biến đổi qua lại giữa mệnh đề động từ (Verbalstil) và cụm giới từ danh từ (Nominalstil) — phần thi bắt buộc ở Goethe C1 & DSH.",
    subPoints: [
      { rule: "Bảng chuyển đổi vàng cần thuộc lòng", noteVi: "weil ↔ wegen/aufgrund (+Gen) · obwohl ↔ trotz (+Gen) · damit ↔ zur/zum (+Dat) · wenn ↔ bei (+Dat) · bevor ↔ vor (+Dat) · indem ↔ durch (+Akk)." },
    ],
    commonMistake: {
      wrong: "Nach dem Ankommen des Zuges stiegen die Fahrgäste aus. (chưa tự nhiên bằng danh từ chuẩn)",
      right: "Nach der Ankunft des Zuges stiegen die Fahrgäste aus.",
      noteVi: "Ưu tiên dùng danh từ phái sinh chuẩn (die Ankunft, die Entwicklung, die Zunahme) kèm Genitiv.",
    },
    examples: [
      { sentence: "Durch den gezielten Einsatz digitaler Medien steigt die Lernmotivation.", meaningVi: "Thông qua việc sử dụng có mục tiêu các phương tiện số, động lực học tập tăng lên." },
      { sentence: "Bei regelmäßiger Anwendung dieser Methode lassen sich Fehler deutlich reduzieren.", meaningVi: "Khi áp dụng đều đặn phương pháp này, lỗi sai có thể giảm đi rõ rệt." },
    ],
    quiz: [
      {
        question: "Chuyển sang phong cách Danh từ hóa (Nominalstil) cho 'Obwohl das Wetter schlecht war':",
        options: ["Wegen des schlechten Wetters", "Trotz des schlechten Wetters", "Während des schlechten Wetters", "Durch das schlechte Wetter"],
        correctIndex: 1,
        explanationVi: "Liên từ nhượng bộ 'obwohl' tương ứng trực tiếp với giới từ Genitiv 'trotz'.",
      },
    ],
  },
  {
    id: "de-c1-passiversatz",
    languageCode: "de",
    levelTag: "C1",
    category: "Thì & Động từ",
    title: "Các dạng thay thế Bị động (Passiversatzformen: sich lassen · sein + zu + Inf · -bar/-lich)",
    formula: "etwas lässt sich + Inf (= kann ... werden)  |  etwas ist zu + Inf (= muss/kann ... werden)  |  Adj -bar/-lich (lösbar = kann gelöst werden)",
    summaryVi:
      "Thay vì lặp đi lặp lại 'werden + Partizip II', văn bản khoa học và kinh tế C1 dùng 3 cấu trúc thay thế bị động cực kỳ thanh thoát này.",
    subPoints: [
      { rule: "sich lassen + Infinitiv (luôn mang nghĩa 'có thể được...')", noteVi: "Das Problem lässt sich leicht lösen (= kann leicht gelöst werden)." },
      { rule: "sein + zu + Infinitiv (có thể hoặc PHẢI được...)", noteVi: "Die Frist ist unbedingt einzuhalten (= muss eingehalten werden)." },
      { rule: "Tính từ đuôi -bar / -lich / -abel", noteVi: "trinkbar (uống được), verständlich (hiểu được), akzeptabel (chấp nhận được)." },
    ],
    commonMistake: {
      wrong: "Das Problem lässt sich leicht gelöst werden.",
      right: "Das Problem lässt sich leicht lösen.",
      noteVi: "Sau 'sich lassen' dùng thẳng Infinitiv chủ động ('lösen'), KHÔNG dùng bị động nữa!",
    },
    examples: [
      { sentence: "Diese komplexen Grammatikregeln lassen sich mit Beispielen leicht merken.", meaningVi: "Những quy tắc ngữ pháp phức tạp này có thể ghi nhớ dễ dàng qua ví dụ." },
      { sentence: "Die neuen Richtlinien sind ab dem ersten Mai umzusetzen.", meaningVi: "Các hướng dẫn mới phải được triển khai từ ngày mùng 1 tháng Năm." },
    ],
    quiz: [
      {
        question: "Câu nào đồng nghĩa với 'Der Fehler kann kaum vermieden werden'?",
        options: [
          "Der Fehler ist kaum zu vermeiden.",
          "Der Fehler lässt sich kaum vermieden.",
          "Der Fehler ist kaum vermieden zu werden.",
          "Der Fehler vermeidet sich kaum.",
        ],
        correctIndex: 0,
        explanationVi: "'sein + zu + Infinitiv' (ist kaum zu vermeiden) là dạng thay thế chuẩn của 'kann kaum vermieden werden'.",
      },
    ],
  },
  {
    id: "de-c1-subjective-modals",
    languageCode: "de",
    levelTag: "C1",
    category: "Thì & Động từ",
    title: "Nghĩa Chủ quan của Modalverben (Suy đoán mức độ & Tin đồn: muss / dürfte / soll / will)",
    formula: "Suy đoán: muss (95%) > dürfte (75%) > kann/mag (50%)  |  Tin đồn: soll (người ta nói là) · will (tự nhận là)",
    summaryVi:
      "Phân biệt cực kỳ sắc bén giữa nghĩa khách quan (A1) và nghĩa chủ quan (C1): 'Er soll sehr reich sein' = 'Nghe đồn anh ta rất giàu'!",
    subPoints: [
      { rule: "sollen (tin đồn từ người khác) vs wollen (chính chủ ngữ tự khoe/khẳng định, người nói nghi ngờ)", noteVi: "Er will zehn Sprachen sprechen (Anh ta tự nhận là nói được 10 thứ tiếng)." },
      { rule: "Suy đoán về QUÁ KHỨ: Modalverb + Partizip II + haben/sein", noteVi: "Sie muss den Zug verpasst haben (Chắc hẳn cô ấy đã lỡ chuyến tàu)." },
    ],
    commonMistake: {
      wrong: "Er soll gestern in Paris sein. (lệch thời gian quá khứ)",
      right: "Er soll gestern in Paris gewesen sein.",
      noteVi: "Tin đồn về sự việc ĐÃ xảy ra ('gestern') phải dùng Infinitiv Perfekt ('gewesen sein').",
    },
    examples: [
      { sentence: "Dieses kleine Restaurant soll die beste Suppe der Stadt servieren.", meaningVi: "Nghe nói nhà hàng nhỏ này phục vụ món súp ngon nhất thành phố." },
      { sentence: "Der Verkehr dürfte um diese Uhrzeit bereits nachgelassen haben.", meaningVi: "Giờ này có lẽ giao thông đã bớt đông rồi." },
    ],
    quiz: [
      {
        question: "Câu 'Er will den berühmten Regisseur persönlich getroffen haben' mang sắc thái nào?",
        options: [
          "Anh ấy muốn gặp đạo diễn nổi tiếng.",
          "Anh ấy tự khẳng định mình đã gặp đạo diễn nổi tiếng (nhưng người nói hơi nghi ngờ).",
          "Người ta đồn anh ấy đã gặp đạo diễn.",
          "Anh ấy bắt buộc phải gặp đạo diễn.",
        ],
        correctIndex: 1,
        explanationVi: "'wollen + Infinitiv Perfekt' ở nghĩa chủ quan C1 diễn tả lời tự nhận của chủ ngữ kèm sự hoài nghi.",
      },
    ],
  },
  {
    id: "de-c1-nomen-verb",
    languageCode: "de",
    levelTag: "C1",
    category: "Liên kết & Học thuật",
    title: "Tổ hợp Danh–Động từ cố định (Nomen-Verb-Verbindungen / Funktionsverbgefüge)",
    formula: "zur Verfügung stellen · in Betracht ziehen · eine Entscheidung treffen · Rücksicht nehmen auf · Kritik üben an",
    summaryVi:
      "Làm chủ các cụm cố định trang trọng thường xuyên xuất hiện trong hợp đồng, báo chí, phát biểu chính trị và đề thi Goethe C1/C2.",
    subPoints: [
      { rule: "Nhóm hay gặp nhất trong thi C1", noteVi: "in Frage kommen (có thể xem xét) · zur Sprache bringen (đưa ra bàn luận) · in Kauf nehmen (chấp nhận rủi ro) · eine Rolle spielen." },
      { rule: "Chú ý động từ đi kèm KHÔNG được tự ý thay thế", noteVi: "eine Entscheidung TREFFEN (không dùng machen!); Kritik ÜBEN an (+Dat)." },
    ],
    commonMistake: {
      wrong: "Wir müssen schnell eine Entscheidung machen và Hilfe geben.",
      right: "Wir müssen schnell eine Entscheidung treffen và Hilfe leisten.",
      noteVi: "Các cụm Nomen-Verb có động từ cố định đi kèm (treffen, leisten, stellen, ziehen, üben).",
    },
    examples: [
      { sentence: "Die Universität stellt allen Studierenden kostenlose Online-Wörterbücher zur Verfügung.", meaningVi: "Trường đại học cung cấp từ điển trực tuyến miễn phí cho toàn bộ sinh viên." },
      { sentence: "Bei der Planung sollten wir auch mögliche Risiken in Betracht ziehen.", meaningVi: "Khi lập kế hoạch chúng ta cũng nên cân nhắc các rủi ro có thể xảy ra." },
    ],
    quiz: [
      {
        question: "Chọn động từ cố định đúng: 'Die Experten ___ scharfe Kritik an dem Entwurf.'",
        options: ["machen", "üben", "tun", "geben"],
        correctIndex: 1,
        explanationVi: "Cụm chuẩn C1 là 'Kritik üben an (+Dat)' (= kritisieren).",
      },
    ],
  },
  {
    id: "de-c1-extended-participle",
    languageCode: "de",
    levelTag: "C1",
    category: "Danh từ & 4 Cách",
    title: "Mở rộng Cụm Phân từ làm Định ngữ (Erweiterte Partizipialattribute)",
    formula: "[Mạo từ] + [Thông tin bổ sung] + [Partizip I/II + đuôi tính từ] + [Danh từ trung tâm]",
    summaryVi:
      "Đọc hiểu siêu tốc và viết cô đọng như văn bản khoa học/luật Đức bằng cách chuyển cả mệnh đề quan hệ vào giữa mạo từ và danh từ!",
    subPoints: [
      { rule: "Chuyển Mệnh đề quan hệ → Cụm phân từ mở rộng", noteVi: "Die Studie, die gestern in Berlin veröffentlicht wurde → Die gestern in Berlin veröffentlichte Studie." },
      { rule: "Dạng 'zu + Partizip I' (Gerundiv = cần phải / có thể được)", noteVi: "Die noch zu lösende Aufgabe (= die Aufgabe, die noch gelöst werden muss)." },
    ],
    commonMistake: {
      wrong: "Der geschriebene gestern von dem Professor Artikel.",
      right: "Der gestern von dem Professor geschriebene Artikel.",
      noteVi: "Phân từ ('geschriebene') luôn đứng SÁT ngay trước danh từ chính ('Artikel'), các trạng ngữ kẹp phía trước nó.",
    },
    examples: [
      { sentence: "Das seit Monaten intensiv vorbereitete Projekt startet endlich am Montag.", meaningVi: "Dự án được chuẩn bị kỹ lưỡng suốt nhiều tháng cuối cùng sẽ khởi động vào thứ Hai." },
      { sentence: "Alle bis Freitag einzureichenden Unterlagen müssen vollständig sein.", meaningVi: "Tất cả hồ sơ cần nộp trước thứ Sáu phải đầy đủ." },
    ],
    quiz: [
      {
        question: "Chuyển gọn đúng cho 'die Maßnahme, die sofort umgesetzt werden muss':",
        options: [
          "die sofort umgesetzte Maßnahme",
          "die sofort umzusetzende Maßnahme",
          "die sofort umsetzende Maßnahme",
          "die umzusetzende sofort Maßnahme",
        ],
        correctIndex: 1,
        explanationVi: "Gerundiv 'zu + Partizip I' (um-zu-setzende) mang nghĩa bị động bắt buộc ('cần phải được triển khai').",
      },
    ],
  },

  // ==================== GERMAN C2 (6 CHUYÊN ĐỀ) ====================
  {
    id: "de-c2-modalpartikeln",
    languageCode: "de",
    levelTag: "C2",
    category: "Kính ngữ & Sắc thái",
    title: "Hạt tiểu từ sắc thái (Modalpartikeln: doch · ja · mal · eben · halt · bloß · wohl · eigentlich)",
    formula: "Đặt ở giữa câu (Mittelfeld), không nhấn trọng âm — truyền tải cảm xúc, sự thân thiện, ngạc nhiên hay thuyết phục như người Đức bản xứ!",
    summaryVi:
      "Bí mật lớn nhất phân biệt người học giỏi C1 với người nói tự nhiên như bản xứ C2: không dịch nguyên văn sang tiếng Việt mà biểu lộ thái độ giao tiếp.",
    subPoints: [
      { rule: "mal (làm mềm yêu cầu) · doch (nhắc điều ai cũng biết / mời mọc nhiệt tình)", noteVi: "Komm doch mal vorbei! (Ghé chơi đi mà!)." },
      { rule: "ja (ngạc nhiên / đồng thuận) · halt / eben (chấp nhận thực tế không đổi được)", noteVi: "Das ist ja fantastisch! / So ist das Leben eben." },
      { rule: "bloß / nur (lo lắng, nhấn mạnh câu hỏi/mệnh lệnh)", noteVi: "Wo habe ich bloß meinen Schlüssel gelassen?" },
    ],
    commonMistake: {
      wrong: "Doch komm bitte herein! (đặt Modalpartikel sai ở đầu câu)",
      right: "Komm doch bitte herein!",
      noteVi: "Modalpartikeln đứng ở phần giữa câu (sau động từ chia), không đứng ở vị trí 1 đầu câu.",
    },
    examples: [
      { sentence: "Das weißt du doch eigentlich selbst am besten!", meaningVi: "Điều đó thực ra chính bạn biết rõ nhất rồi còn gì!" },
      { sentence: "Mach dir mal keine Sorgen, es wird wohl alles gut gehen.", meaningVi: "Cứ yên tâm đừng lo quá nhé, chắc hẳn mọi chuyện sẽ ổn thôi." },
    ],
    quiz: [
      {
        question: "Chọn Modalpartikel làm mềm câu nhờ vả lịch sự, thân thiện nhất: 'Kannst du mir ___ kurz das Salz reichen?'",
        options: ["bloß", "mal", "eben", "denn"],
        correctIndex: 1,
        explanationVi: "'mal' giảm nhẹ tính mệnh lệnh, làm lời nhờ vả cực kỳ tự nhiên trong tiếng Đức.",
      },
    ],
  },
  {
    id: "de-c2-ausklammerung",
    languageCode: "de",
    levelTag: "C2",
    category: "Trật tự câu & Mệnh đề",
    title: "Kiến trúc trường câu (Feldermodell) & Ausklammerung (Đưa thành phần ra sau khung câu)",
    formula: "Vorfeld | Linke Klammer | Mittelfeld | Rechte Klammer | Nachfeld (So sánh wie/als · Cụm giới từ dài)",
    summaryVi:
      "Làm chủ nhịp điệu văn phong C2 bằng cách đưa cụm so sánh hoặc cụm giới từ dài ra Nachfeld để câu văn nặng ký vẫn dễ thở và tinh tế.",
    subPoints: [
      { rule: "Đưa cụm so sánh (als/wie) ra Nachfeld là chuẩn tự nhiên nhất", noteVi: "Er hat schneller gesprochen als alle anderen Teilnehmer." },
      { rule: "Cụm giới từ rất dài có thể đặt ở Nachfeld để nhấn mạnh", noteVi: "Wir haben intensiv diskutiert über die langfristigen Folgen der Digitalisierung." },
    ],
    commonMistake: {
      wrong: "Sie hat die Prüfung viel besser als ich erwartet habe bestanden. (câu nặng nề khó đọc)",
      right: "Sie hat die Prüfung viel besser bestanden, als ich erwartet hatte.",
      noteVi: "Đưa mệnh đề so sánh 'als ich erwartet hatte' ra sau Partizip II (Nachfeld) giúp câu sáng rõ tức thì.",
    },
    examples: [
      { sentence: "Das Team hat wesentlich effizienter gearbeitet als im vergangenen Quartal.", meaningVi: "Đội ngũ đã làm việc hiệu quả hơn hẳn so với quý trước." },
      { sentence: "Im Symposium wurde lange debattiert über die ethischen Grenzen moderner KI.", meaningVi: "Tại hội thảo người ta đã tranh luận rất lâu về các giới hạn đạo đức của AI hiện đại." },
    ],
    quiz: [
      {
        question: "Thành phần nào dưới đây được đặt tự nhiên nhất ở Nachfeld (sau động từ cuối khung)?",
        options: ["Chủ ngữ câu", "Cụm so sánh 'als / wie ...' và mệnh đề phụ", "Động từ chia chính", "Trợ động từ haben/sein"],
        correctIndex: 1,
        explanationVi: "Nachfeld thường chứa cụm so sánh (als/wie), mệnh đề phụ, hoặc cụm giới từ dài cần nhấn mạnh.",
      },
    ],
  },
  {
    id: "de-c2-refined-conjunctions",
    languageCode: "de",
    levelTag: "C2",
    category: "Liên kết & Học thuật",
    title: "Liên từ học thuật C2 (geschweige denn · es sei denn · wenngleich · sofern · ungeachtet)",
    formula: "geschweige denn (huống hồ là) · es sei denn, (+ V2) (trừ phi) · wenngleich (= obwohl) · ungeachtet (+Gen) (bất chấp)",
    summaryVi:
      "Làm chủ các liên từ và giới từ tinh hoa giúp diễn đạt phản biện, ngoại lệ và nhượng bộ chuẩn mực học thuật cao nhất.",
    subPoints: [
      { rule: "es sei denn (trừ phi) đi với mệnh đề chính V2 (hoặc dass + động từ cuối)", noteVi: "Wir starten pünktlich, es sei denn, das Wetter verschlechtert sich drastisch." },
      { rule: "geschweige denn (sau câu phủ định — huống chi là)", noteVi: "Er hat den Text kaum überflogen, geschweige denn gründlich analysiert." },
    ],
    commonMistake: {
      wrong: "Er kann perfekt schwimmen, geschweige denn tauchen. (vế 1 khẳng định)",
      right: "Er kann nicht einmal schwimmen, geschweige denn tauchen.",
      noteVi: "'geschweige denn' luôn theo sau một vế mang nghĩa PHỦ ĐỊNH hoặc hạn chế (nicht, kaum, selten).",
    },
    examples: [
      { sentence: "Wenngleich die Studie erste Hinweise liefert, sind weitere Untersuchungen unerlässlich.", meaningVi: "Mặc dù nghiên cứu cung cấp những dấu hiệu ban đầu, các khảo sát sâu hơn vẫn là tối cần thiết." },
      { sentence: "Ungeachtet erheblicher Widerstände hielt die Kommission an dem Zeitplan fest.", meaningVi: "Bất chấp nhiều phản đối đáng kể, ủy ban vẫn kiên định giữ nguyên lộ trình." },
    ],
    quiz: [
      {
        question: "Điền liên từ C2 phù hợp: 'Das Projekt wird fortgesetzt, ___ die Finanzierung bricht unerwartet weg.'",
        options: ["wenngleich", "es sei denn,", "geschweige denn", "indem"],
        correctIndex: 1,
        explanationVi: "'es sei denn,' (trừ phi) theo sau bởi mệnh đề V2 bình thường ('die Finanzierung bricht... weg').",
      },
    ],
  },
  {
    id: "de-c2-dual-prefixes",
    languageCode: "de",
    levelTag: "C2",
    category: "Thì & Động từ",
    title: "Động từ Tiền tố Lưỡng tính (Tách vs Không tách đổi nghĩa: über-, unter-, um-, durch-, wieder-)",
    formula: "Nhấn TIỀN TỐ → TÁCH (thường nghĩa đen/vật lý)  |  Nhấn GỐC ĐỘNG TỪ → KHÔNG TÁCH (thường nghĩa bóng/trừu tượng)",
    summaryVi:
      "Giải mã hiện tượng thú vị bậc nhất tiếng Đức: cùng một mặt chữ 'übersetzen' hoặc 'umfahren' nhưng tách hay không tách làm nghĩa thay đổi 180 độ!",
    subPoints: [
      { rule: "ÜBERsetzen (tách: chèo qua sông) vs überSETZEN (không tách: dịch thuật)", noteVi: "Er setzt über (chèo sang bờ bên kia) vs Er übersetzt den Roman (dịch tiểu thuyết)." },
      { rule: "UMfahren (tách: đâm đổ) vs umFAHREN (không tách: lái vòng tránh né!)", noteVi: "Er fährt das Schild um (đâm đổ biển báo) vs Er umfährt den Stau (lái vòng tránh kẹt xe)." },
    ],
    commonMistake: {
      wrong: "Er setzt das Buch ins Deutsche über. (dùng sai dạng tách cho nghĩa 'dịch sách'!)",
      right: "Er übersetzt das Buch ins Deutsche.",
      noteVi: "Nghĩa 'dịch thuật' là động từ KHÔNG tách ('übersetzen' → 'er übersetzt', Partizip II 'übersetzt').",
    },
    examples: [
      { sentence: "Wir umfahren die Baustelle, um keine Zeit im Stau zu verlieren.", meaningVi: "Chúng tôi lái xe vòng tránh công trường để không mất thời gian kẹt xe." },
      { sentence: "Sie hat den klassischen Gedichtband meisterhaft ins Vietnamesische übersetzt.", meaningVi: "Cô ấy đã dịch tập thơ kinh điển sang tiếng Việt một cách bậc thầy." },
    ],
    quiz: [
      {
        question: "Chọn câu mang nghĩa 'Anh ấy đã lái xe vòng tránh được vụ tắc đường':",
        options: ["Er hat den Stau umgefahren.", "Er hat den Stau umfahren.", "Er fuhr den Stau um.", "Er ist den Stau umgefahren."],
        correctIndex: 1,
        explanationVi: "'umFAHREN' (không tách, Partizip II không có 'ge-': 'umfahren') mang nghĩa 'lái vòng qua tránh né'.",
      },
    ],
  },
  {
    id: "de-c2-formal-prepositions",
    languageCode: "de",
    levelTag: "C2",
    category: "Danh từ & 4 Cách",
    title: "Giới từ Hành chính & Khoa học (infolge · anlässlich · mangels · kraft · anhand · mittels)",
    formula: "infolge / anlässlich / mangels / kraft / anhand / mittels + GENITIV",
    summaryVi:
      "Chinh phục ngôn ngữ học thuật (Wissenschaftssprache) và hành chính (Behördendeutsch) đọc hiểu mượt mà văn bản luật, báo cáo tài chính & Goethe C2.",
    subPoints: [
      { rule: "mangels (do thiếu hụt) · infolge (do hệ quả của) · anlässlich (nhân dịp)", noteVi: "Mangels ausreichender Beweise wurde das Verfahren eingestellt." },
      { rule: "anhand (dựa vào ví dụ/dữ liệu) · mittels (bằng công cụ/phương pháp)", noteVi: "Anhand konkreter Fallbeispiele lässt sich die These belegen." },
    ],
    commonMistake: {
      wrong: "Anhand die Tabelle kann man den Trend erkennen.",
      right: "Anhand der Tabelle kann man den Trend erkennen.",
      noteVi: "Toàn bộ nhóm giới từ học thuật C2 này đều đòi Cách 2 Genitiv ('der Tabelle').",
    },
    examples: [
      { sentence: "Anlässlich des zehnjährigen Jubiläums findet eine internationale Tagung statt.", meaningVi: "Nhân dịp kỷ niệm 10 năm sẽ diễn ra một hội nghị quốc tế." },
      { sentence: "Infolge anhaltender Dürre mussten die Ernteprognosen revidiert werden.", meaningVi: "Do hệ quả của đợt hạn hán kéo dài, các dự báo mùa vụ buộc phải điều chỉnh lại." },
    ],
    quiz: [
      {
        question: "Điền giới từ C2 mang nghĩa 'dựa trên dữ liệu thực nghiệm': '___ empirischer Daten wurde das Modell verfeinert.'",
        options: ["Mangels", "Anhand", "Anlässlich", "Ungeachtet"],
        correctIndex: 1,
        explanationVi: "'Anhand + Genitiv' mang nghĩa 'dựa vào / căn cứ theo (dữ liệu, biểu đồ, ví dụ)'.",
      },
    ],
  },
  {
    id: "de-c2-rhetoric-emphasis",
    languageCode: "de",
    levelTag: "C2",
    category: "Liên kết & Học thuật",
    title: "Nhấn mạnh tu từ & Câu chẻ (Vorfeld-Besetzung · Spaltsätze · Konzessive W-Sätze)",
    formula: "Es ist + X, der/die/das...  |  Was ... betrifft/angeht, so ...  |  Wie + Adj + auch immer + S + V",
    summaryVi:
      "Tạo điểm nhấn lập luận uy lực trong bài thuyết trình và bài luận C2 thông qua câu chẻ, mở đề chủ đề và mệnh đề nhượng bộ không giới hạn.",
    subPoints: [
      { rule: "Was + X + betrifft/angeht, (so) + mệnh đề chính", noteVi: "Was die Aussprache betrifft, so erzielt man durch tägliches Shadowing die besten Resultate." },
      { rule: "Wie / Wo / Was ... auch (immer) (dù thế nào / ở đâu / bất cứ gì đi nữa)", noteVi: "Wie komplex die Grammatik auch sein mag, mit System ist sie meisterbar." },
    ],
    commonMistake: {
      wrong: "Was betrifft die Kosten, das Projekt ist realistisch.",
      right: "Was die Kosten betrifft, so ist das Projekt durchaus realistisch.",
      noteVi: "'Was ... betrifft' là mệnh đề phụ đẩy 'betrifft' về cuối, rồi nối sang mệnh đề chính bằng V2.",
    },
    examples: [
      { sentence: "Es ist gerade die Verbindung aus Theorie und Praxis, die nachhaltigen Lernerfolg sichert.", meaningVi: "Chính sự kết hợp giữa lý thuyết và thực hành mới bảo đảm thành công học tập bền vững." },
      { sentence: "Wie anspruchsvoll die Aufgabe auch erscheinen mag, sie bleibt lösbar.", meaningVi: "Dù nhiệm vụ có vẻ thách thức đến đâu đi nữa, nó vẫn có thể giải quyết được." },
    ],
    quiz: [
      {
        question: "Chọn câu mở chủ đề chuẩn phong cách C2:",
        options: [
          "Was die Nachhaltigkeit angeht, besteht dringender Handlungsbedarf.",
          "Was angeht die Nachhaltigkeit, es besteht dringender Handlungsbedarf.",
          "Was die Nachhaltigkeit angeht, es besteht dringender Handlungsbedarf.",
          "Was betrifft die Nachhaltigkeit, besteht dringender Handlungsbedarf.",
        ],
        correctIndex: 0,
        explanationVi: "Mệnh đề phụ 'Was die Nachhaltigkeit angeht' chiếm vị trí 1 → động từ chia 'besteht' đứng ngay sau dấu phẩy!",
      },
    ],
  },
];
