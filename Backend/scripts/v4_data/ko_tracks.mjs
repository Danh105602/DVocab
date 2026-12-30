// Curated Korean specialized tracks inspired by GVocab (Giao tiếp & K-Drama, Thành ngữ & Quán dụng ngữ)
function mk(word, phonetic, pos, meaningVi, exSent, exReading, exVi, topicId, levelTag) {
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
    examples: [{ sentence: exSent, reading: exReading, translationVi: exVi }],
    meta: { topicId },
  };
}

export function buildKoreanSpecialDecks() {
  const kdramaComm = [
    // Daily & Workplace Korean (ko-comm-daily)
    mk("수고하셨습니다", "su-go-ha-syeot-seum-ni-da", "biểu đạt", "Bạn đã vất vả rồi ạ (câu cửa miệng công sở)", "오늘 회의 준비하느라 정말 수고하셨습니다.", "Oneul hoeui junbihaneura jeongmal sugohasyeotseumnida.", "Hôm nay chuẩn bị họp bạn đã vất vả nhiều rồi ạ.", "ko-comm-daily", "K-Drama"),
    mk("잘 먹겠습니다", "jal meok-get-seum-ni-da", "biểu đạt", "Xin phép dùng bữa / Tôi sẽ ăn thật ngon miệng", "맛있어 보여요! 잘 먹겠습니다.", "Masisseo boyeoyo! Jal meokgetseumnida.", "Trông ngon quá! Tôi xin phép dùng bữa ạ.", "ko-comm-daily", "K-Drama"),
    mk("잘 먹었습니다", "jal meo-geot-seum-ni-da", "biểu đạt", "Tôi đã ăn rất ngon (cảm ơn sau bữa ăn)", "오늘 저녁 초대해 주셔서 잘 먹었습니다.", "Oneul jeonyeok chodaehae jusyeoseo jal meogeotseumnida.", "Cảm ơn bạn mời bữa tối nay, tôi đã ăn rất ngon.", "ko-comm-daily", "K-Drama"),
    mk("잠시만요", "jam-si-man-yo", "biểu đạt", "Xin chờ một chút ạ", "잠시만요, 지금 바로 확인해 드릴게요.", "Jamsimanyo, jigeum baro hwaginhae deurilgeyo.", "Xin chờ một chút, tôi sẽ kiểm tra ngay cho bạn.", "ko-comm-daily", "K-Drama"),
    mk("괜찮아요", "gwaen-cha-na-yo", "tính từ / biểu đạt", "Không sao đâu / Ổn mà", "늦어도 괜찮아요, 천천히 오세요.", "Neujeodo gwaenchanayo, cheoncheonhi oseyo.", "Muộn chút cũng không sao đâu, cứ thong thả tới nhé.", "ko-comm-daily", "K-Drama"),
    mk("실례합니다", "sil-lye-ham-ni-da", "biểu đạt", "Xin thất lễ / Xin lỗi cho tôi hỏi", "실례합니다, 이 근처에 약국이 있나요?", "Sillyehamnida, i geuncheoe yakgugi innayo?", "Xin lỗi cho hỏi, gần đây có hiệu thuốc nào không ạ?", "ko-comm-daily", "K-Drama"),
    mk("다녀오겠습니다", "da-nyeo-o-get-seum-ni-da", "biểu đạt", "Tôi đi rồi sẽ về (chào khi ra khỏi nhà)", "엄마, 저 학교 다녀오겠습니다!", "Eomma, jeo hakgyo danyeoo-getseumnida!", "Mẹ ơi, con đi học đây ạ!", "ko-comm-daily", "K-Drama"),
    mk("오랜만이에요", "o-raen-ma-ni-e-yo", "biểu đạt", "Lâu lắm rồi mới gặp", "민수 씨, 정말 오랜만이에요! 잘 지냈어요?", "Minsu ssi, jeongmal oraenmanieyo! Jal jinaesseoyo?", "Anh Minsu, lâu lắm rồi mới gặp! Anh vẫn khỏe chứ?", "ko-comm-daily", "K-Drama"),

    // Iconic K-Drama Expressions (ko-kdrama)
    mk("대박", "dae-bak", "thán từ", "Đỉnh quá! Tuyệt vời! Không thể tin được!", "시험에 합격했다고? 진짜 대박이다!", "Siheome hapgyeokhaetdago? Jinjja daebagida!", "Cậu đỗ kỳ thi rồi á? Thật sự quá đỉnh!", "ko-kdrama", "K-Drama"),
    mk("설레다", "seol-le-da", "động từ", "Rung động, hồi hộp xao xuyến", "내일 첫 여행을 떠나서 마음이 설레요.", "Naeil cheot yeohaengeul tteonaseo maeumi seolleyo.", "Ngày mai đi chuyến du lịch đầu tiên nên lòng hồi hộp xao xuyến.", "ko-kdrama", "K-Drama"),
    mk("눈치가 빠르다", "nun-chi-ga ppa-reu-da", "cụm từ", "Tinh ý, nhanh nhạy nắm bắt không khí", "지수는 눈치가 빨라서 분위기를 금방 알아요.", "Jisuneun nunchiga ppallaseo bunwigireul geumbang arayo.", "Jisu rất tinh ý nên nắm bắt không khí cực nhanh.", "ko-kdrama", "K-Drama"),
    mk("어떡하지?", "eo-tteo-kha-ji?", "biểu đạt", "Phải làm sao bây giờ?", "지갑을 집에 두고 왔어, 어떡하지?", "Jigabeul jibe dugo wasseo, eotteokhaji?", "Mình để quên ví ở nhà mất rồi, phải làm sao đây?", "ko-kdrama", "K-Drama"),
    mk("화이팅!", "hwa-i-ting!", "thán từ", "Cố lên! Chiến thắng nhé!", "면접 잘 볼 수 있을 거야, 화이팅!", "Myeonjeop jal bol su isseul geoya, hwaiting!", "Cậu sẽ phỏng vấn thật tốt thôi, cố lên!", "ko-kdrama", "K-Drama"),
    mk("보고 싶어요", "bo-go si-peo-yo", "biểu đạt", "Nhớ bạn lắm / Muốn gặp bạn", "멀리 떨어져 있으니 가족이 정말 보고 싶어요.", "Meolli tteoreojyeo isseuni gajogi jeongmal bogo sipeoyo.", "Ở xa nên tôi nhớ gia đình vô cùng.", "ko-kdrama", "K-Drama"),
    mk("말도 안 돼!", "mal-do an dwae!", "biểu đạt", "Vô lý! Không thể nào!", "벌써 금요일이라고? 말도 안 돼!", "Beolsseo geumyoirirago? Maldo an dwae!", "Đã là thứ Sáu rồi sao? Không thể nào!", "ko-kdrama", "K-Drama"),
    mk("고민이 있어요", "go-mi-ni i-sseo-yo", "biểu đạt", "Tôi đang có chuyện băn khoăn lo lắng", "진로 문제로 요즘 고민이 있어요.", "Jillo munjero yojeum gomini isseoyo.", "Dạo này tôi đang băn khoăn về định hướng tương lai.", "ko-kdrama", "K-Drama"),

    // Communication Grammar Patterns (ko-comm-pat)
    mk("-(으)ㄹ 수 있다", "-(eu)l su it-da", "cấu trúc", "Có thể làm gì đó", "조금만 연습하면 한국어로 말할 수 있어요.", "Jogeumman yeonseuphamyeon Hangugeoro malhal su isseoyo.", "Luyện thêm một chút là bạn có thể nói tiếng Hàn rồi.", "ko-comm-pat", "K-Drama"),
    mk("-아/어야 되다", "-a/eo-ya doe-da", "cấu trúc", "Phải làm gì đó", "건강을 위해 매일 물을 많이 마셔야 돼요.", "Geongangeul wihae maeil mureul mani masyeoya dwaeyo.", "Vì sức khỏe nên mỗi ngày phải uống nhiều nước.", "ko-comm-pat", "K-Drama"),
    mk("-(으)ㄴ 적이 있다", "-(eu)n jeo-gi it-da", "cấu trúc", "Đã từng trải nghiệm việc gì", "작년에 부산에 여행을 간 적이 있어요.", "Jangnyeone Busane yeohaengeul gan jeogi isseoyo.", "Năm ngoái tôi đã từng đi du lịch Busan.", "ko-comm-pat", "K-Drama"),
    mk("-기 때문에", "-gi ttae-mu-ne", "cấu trúc", "Bởi vì … nên …", "비가 많이 오기 때문에 집에 있기로 했어요.", "Biga mani ogi ttaemune jibe itgiro haesseoyo.", "Vì trời mưa to nên tôi quyết định ở nhà.", "ko-comm-pat", "K-Drama"),
    mk("-(으)ㄹ수록", "-(eu)l-su-rok", "cấu trúc", "Càng … càng …", "이 노래는 들을수록 더 좋아져요.", "I noraeneun deureulsurok deo joajyeoyo.", "Bài hát này càng nghe càng thấy hay hơn.", "ko-comm-pat", "K-Drama"),
    mk("-는 편이다", "-neun pyeo-ni-da", "cấu trúc", "Thuộc diện / tương đối …", "저는 아침에 일찍 일어나는 편이에요.", "Jeoneun achime iljjik ireonaneun pyeonieyo.", "Tôi thuộc diện hay dậy sớm vào buổi sáng.", "ko-comm-pat", "K-Drama"),
  ];

  const idiomsKo = [
    // Body-Part Idioms (ko-id-body)
    mk("발이 넓다", "ba-ri neolp-da", "관용어 (quán dụng ngữ)", "Chân rộng → Quen biết rộng rãi", "그 선배는 발이 넓어서 모르는 사람이 없어요.", "Geu seonbaeneun bari neolbeoseo moreuneun sarami eopseoyo.", "Tiền bối đó quen biết rộng lắm, hầu như ai cũng biết.", "ko-id-body", "Thành ngữ"),
    mk("손이 크다", "so-ni keu-da", "관용어 (quán dụng ngữ)", "Tay lớn → Hào phóng, làm/nấu nhiều dư dả", "우리 어머니는 손이 커서 늘 음식을 넉넉히 만드세요.", "Uri eomeonineun soni keoseo neul eumsigeul neongneokhi mandeuseyo.", "Mẹ tôi rất hào phóng nên lúc nào cũng nấu đồ ăn dư dả.", "ko-id-body", "Thành ngữ"),
    mk("귀가 얇다", "gwi-ga yalp-da", "관용어 (quán dụng ngữ)", "Tai mỏng → Nhẹ dạ cả tin, dễ bị thuyết phục", "귀가 얇으면 광고만 보고 충동구매를 하게 돼요.", "Gwiga yalbeumyeon gwanggoman bogo chungdonggumaereul hage dwaeyo.", "Nếu nhẹ dạ cả tin thì dễ xem quảng cáo rồi mua sắm bốc đồng.", "ko-id-body", "Thành ngữ"),
    mk("눈이 높다", "nu-ni nop-da", "관용어 (quán dụng ngữ)", "Mắt cao → Tiêu chuẩn cao, kén chọn", "민지는 눈이 높아서 마음에 드는 옷을 찾기 어려워요.", "Minjineun nuni nopaseo maeume deuneun oseul chatgi eoryeowoyo.", "Minji tiêu chuẩn cao nên khó tìm được bộ đồ ưng ý.", "ko-id-body", "Thành ngữ"),
    mk("입이 무겁다", "i-bi mu-geop-da", "관용어 (quán dụng ngữ)", "Miệng nặng → Kín tiếng, biết giữ bí mật", "철수는 입이 무거워서 믿고 이야기할 수 있어요.", "Cheolsuneun ibi mugeowoseo mitgo iyagihal su isseoyo.", "Cheolsu rất kín tiếng nên có thể tin tưởng tâm sự.", "ko-id-body", "Thành ngữ"),
    mk("마음이 놓이다", "ma-eu-mi no-i-da", "관용어 (quán dụng ngữ)", "Nhẹ lòng, yên tâm", "무사히 도착했다는 연락을 받고 마음이 놓였어요.", "Musahi dochakhaetdaneun yeollageul batgo maeumi noyeosseoyo.", "Nhận được tin đã đến nơi bình an tôi mới thấy nhẹ lòng.", "ko-id-body", "Thành ngữ"),

    // Korean Proverbs (ko-id-proverb)
    mk("시작이 반이다", "si-ja-gi ba-ni-da", "속담 (tục ngữ)", "Bắt đầu là đã đi được nửa chặng đường", "망설이지 말고 해 보세요. 시작이 반이에요.", "Mangseoriji malgo hae boseyo. Sijagi banieyo.", "Đừng chần chừ mà hãy thử đi. Bắt đầu là thành công một nửa rồi.", "ko-id-proverb", "Thành ngữ"),
    mk("티끌 모아 태산", "ti-kkeul mo-a tae-san", "속담 (tục ngữ)", "Tích tiểu thành đại (gom bụi thành núi Thái Sơn)", "매일 10단어씩 외우면 티끌 모아 태산이 됩니다.", "Maeil yeol daneossik oeumyeon tikkeul moa taesani doemnida.", "Mỗi ngày thuộc 10 từ thì tích tiểu thành đại thôi.", "ko-id-proverb", "Thành ngữ"),
    mk("식은 죽 먹기", "si-geun juk meok-gi", "속담 (tục ngữ)", "Dễ như ăn cháo nguội (dễ như trở bàn tay)", "이 정도 수학 문제는 그에게 식은 죽 먹기예요.", "I jeongdo suhak munjeneun geuege sigeun juk meokgiyeyo.", "Bài toán cỡ này với anh ấy dễ như trở bàn tay.", "ko-id-proverb", "Thành ngữ"),
    mk("그림의 떡", "geu-ri-mui tteok", "속담 (tục ngữ)", "Bánh gạo trong tranh (nhìn thấy mà không có được)", "너무 비싼 스포츠카는 나에게 그림의 떡이에요.", "Neomu bissan seupocheukaneun naege geurimui tteogieyo.", "Chiếc xe thể thao quá đắt đó với tôi chỉ là bánh vẽ thôi.", "ko-id-proverb", "Thành ngữ"),
    mk("가는 말이 고와야 오는 말이 곱다", "ga-neun ma-ri go-wa-ya o-neun ma-ri gop-da", "속담 (tục ngữ)", "Lời đi có đẹp thì lời về mới hay (lời nói chẳng mất tiền mua)", "상대방에게 친절하세요. 가는 말이 고와야 오는 말이 곱습니다.", "Sangdaebangege chinjeolhaseyo. Ganeun mari gowaya oneun mari gopseumnida.", "Hãy tử tế với đối phương. Lời nói đi có đẹp thì lời đáp lại mới hay.", "ko-id-proverb", "Thành ngữ"),
    mk("백지장도 맞들면 낫다", "baek-ji-jang-do mat-deul-myeon nat-da", "속담 (tục ngữ)", "Một tờ giấy trắng hai người cùng nâng vẫn nhẹ hơn (đoàn kết là sức mạnh)", "혼자 힘들면 같이 합시다. 백지장도 맞들면 낫잖아요.", "Honja himdeulmyeon gachi hapsida. Baekjijangdo matdeulmyeon natjanayo.", "Một mình vất vả thì cùng làm nhé. Hợp sức bao giờ cũng nhẹ hơn mà.", "ko-id-proverb", "Thành ngữ"),
  ];

  return [
    {
      languageCode: "ko",
      levelTag: "K-Drama",
      category: "Giao tiếp & K-Drama",
      title: "Tiếng Hàn Giao tiếp thực tế & Lời thoại K-Drama",
      description: "Mẫu câu giao tiếp hằng ngày, công sở Hàn Quốc và các biểu đạt kinh điển thường nghe trong K-Drama.",
      coverColor: "#ec4899",
      tags: ["K-Drama", "Giao tiếp", "TOPIK"],
      items: kdramaComm,
    },
    {
      languageCode: "ko",
      levelTag: "Thành ngữ",
      category: "Thành ngữ & Quán dụng ngữ",
      title: "Thành ngữ (관용어) & Tục ngữ Tiếng Hàn (속담)",
      description: "Quán dụng ngữ bộ phận cơ thể và tục ngữ thường xuất hiện trong đề đọc TOPIK II.",
      coverColor: "#a855f7",
      tags: ["Thành ngữ", "관용어", "속담", "TOPIK II"],
      items: idiomsKo,
    },
  ];
}
