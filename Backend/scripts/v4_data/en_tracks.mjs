// Curated English specialized tracks inspired by GVocab (IELTS, TOEIC, Communication, Phrasal & Irregular)
function mk(word, phonetic, pos, meaningVi, exSent, exVi, topicId, levelTag, extra = {}) {
  return {
    word,
    secondaryScript: extra.secondaryScript ?? null,
    phonetic,
    partOfSpeech: pos,
    levelTag,
    meaningVi,
    meaningTarget: extra.meaningTarget || word,
    hanVietOrRoot: extra.hanVietOrRoot ?? null,
    mnemonic: extra.mnemonic ?? null,
    examples: [{ sentence: exSent, reading: "", translationVi: exVi }],
    meta: { ...(extra.meta || {}), topicId },
  };
}

export function buildEnglishSpecialDecks() {
  const ieltsCore = [
    // Environment & Climate (ielts-env)
    mk("sustainable", "/səˈsteɪnəbl/", "adjective", "Bền vững, thân thiện với môi trường", "Cities must invest in sustainable public transport to cut emissions.", "Các thành phố phải đầu tư vào giao thông công cộng bền vững để giảm khí thải.", "ielts-env", "IELTS Core"),
    mk("biodiversity", "/ˌbaɪoʊdaɪˈvɜːrsəti/", "noun", "Đa dạng sinh học", "Deforestation poses a severe threat to tropical biodiversity.", "Nạn phá rừng gây ra mối đe dọa nghiêm trọng cho đa dạng sinh học nhiệt đới.", "ielts-env", "IELTS Core"),
    mk("renewable", "/rɪˈnjuːəbl/", "adjective", "Có thể tái tạo (năng lượng)", "Solar and wind are the fastest-growing renewable energy sources.", "Năng lượng mặt trời và gió là những nguồn năng lượng tái tạo phát triển nhanh nhất.", "ielts-env", "IELTS Core"),
    mk("emission", "/ɪˈmɪʃn/", "noun", "Khí thải, sự phát thải", "Strict factory regulations help lower carbon emission levels.", "Quy định nghiêm ngặt với nhà máy giúp giảm mức phát thải carbon.", "ielts-env", "IELTS Core"),
    mk("deforestation", "/ˌdiːˌfɒrɪˈsteɪʃn/", "noun", "Nạn phá rừng", "Rapid deforestation leads to soil erosion and habitat loss.", "Nạn phá rừng nhanh chóng dẫn đến xói mòn đất và mất môi trường sống.", "ielts-env", "IELTS Core"),
    mk("conservation", "/ˌkɒnsərˈveɪʃn/", "noun", "Sự bảo tồn thiên nhiên", "Wildlife conservation projects rely heavily on international funding.", "Các dự án bảo tồn động vật hoang dã phụ thuộc nhiều vào nguồn quỹ quốc tế.", "ielts-env", "IELTS Core"),
    mk("ecosystem", "/ˈiːkoʊsɪstəm/", "noun", "Hệ sinh thái", "Plastic waste disrupts the delicate marine ecosystem.", "Rác thải nhựa làm xáo trộn hệ sinh thái biển mong manh.", "ielts-env", "IELTS Core"),
    mk("drought", "/draʊt/", "noun", "Hạn hán kéo dài", "Prolonged drought devastated harvests across the southern region.", "Hạn hán kéo dài đã tàn phá mùa màng khắp khu vực phía nam.", "ielts-env", "IELTS Core"),
    mk("contaminate", "/kənˈtæmɪneɪt/", "verb", "Làm ô nhiễm, làm nhiễm bẩn", "Industrial chemicals can contaminate local groundwater supplies.", "Hóa chất công nghiệp có thể làm ô nhiễm nguồn nước ngầm địa phương.", "ielts-env", "IELTS Core"),
    mk("fossil fuel", "/ˈfɒsl fjuːəl/", "noun phrase", "Nhiên liệu hóa thạch", "Reducing our reliance on fossil fuel is vital to slow warming.", "Giảm sự phụ thuộc vào nhiên liệu hóa thạch là điều sống còn để làm chậm nóng lên toàn cầu.", "ielts-env", "IELTS Core"),
    mk("habitat", "/ˈhæbɪtæt/", "noun", "Môi trường sống tự nhiên", "Urban sprawl destroys the natural habitat of native birds.", "Đô thị hóa tràn lan phá hủy môi trường sống tự nhiên của các loài chim bản địa.", "ielts-env", "IELTS Core"),
    mk("mitigate", "/ˈmɪtɪɡeɪt/", "verb", "Giảm thiểu, làm dịu bớt", "Planting urban trees helps mitigate extreme summer heat.", "Trồng cây đô thị giúp giảm thiểu nắng nóng cực đoan vào mùa hè.", "ielts-env", "IELTS Core"),

    // Education & Research (ielts-edu)
    mk("curriculum", "/kəˈrɪkjələm/", "noun", "Chương trình giảng dạy", "Coding has been integrated into the primary school curriculum.", "Lập trình đã được tích hợp vào chương trình giảng dạy tiểu học.", "ielts-edu", "IELTS Core"),
    mk("literacy", "/ˈlɪtərəsi/", "noun", "Trình độ đọc viết; kiến thức nền tảng", "Digital literacy is essential for young graduates today.", "Kiến thức số là điều thiết yếu đối với sinh viên mới tốt nghiệp ngày nay.", "ielts-edu", "IELTS Core"),
    mk("pedagogy", "/ˈpedəɡɒdʒi/", "noun", "Phương pháp sư phạm", "Modern pedagogy encourages critical thinking over rote learning.", "Phương pháp sư phạm hiện đại khuyến khích tư duy phản biện thay vì học vẹt.", "ielts-edu", "IELTS Core"),
    mk("vocational", "/voʊˈkeɪʃənl/", "adjective", "Thuộc đào tạo nghề", "Vocational training offers a practical pathway to stable employment.", "Đào tạo nghề mang lại con đường thực tế tới việc làm ổn định.", "ielts-edu", "IELTS Core"),
    mk("tuition", "/tjuˈɪʃn/", "noun", "Học phí", "Rising university tuition fees force many students to take loans.", "Học phí đại học tăng cao buộc nhiều sinh viên phải vay vốn.", "ielts-edu", "IELTS Core"),
    mk("empirical", "/ɪmˈpɪrɪkl/", "adjective", "Dựa trên thực nghiệm", "The study provides strong empirical evidence for early bilingualism.", "Nghiên cứu cung cấp bằng chứng thực nghiệm mạnh mẽ cho việc học song ngữ sớm.", "ielts-edu", "IELTS Core"),
    mk("hypothesis", "/haɪˈpɒθəsɪs/", "noun", "Giả thuyết khoa học", "Researchers conducted three experiments to test their hypothesis.", "Các nhà nghiên cứu đã thực hiện ba thí nghiệm để kiểm chứng giả thuyết của họ.", "ielts-edu", "IELTS Core"),
    mk("cognitive", "/ˈkɒɡnətɪv/", "adjective", "Thuộc nhận thức, tư duy", "Learning a foreign language boosts cognitive flexibility.", "Học một ngoại ngữ giúp tăng cường sự linh hoạt trong nhận thức.", "ielts-edu", "IELTS Core"),
    mk("plagiarism", "/ˈpleɪdʒərɪzəm/", "noun", "Hành vi đạo văn", "Universities enforce strict penalties against academic plagiarism.", "Các trường đại học áp dụng hình phạt nghiêm khắc đối với hành vi đạo văn học thuật.", "ielts-edu", "IELTS Core"),
    mk("discipline", "/ˈdɪsəplɪn/", "noun", "Kỷ luật; ngành học chuyên môn", "Psychology is a rapidly evolving academic discipline.", "Tâm lý học là một ngành học thuật đang phát triển nhanh chóng.", "ielts-edu", "IELTS Core"),
    mk("methodology", "/ˌmeθəˈdɒlədʒi/", "noun", "Phương pháp luận nghiên cứu", "A transparent methodology makes scientific results more reliable.", "Một phương pháp luận minh bạch làm cho kết quả khoa học đáng tin cậy hơn.", "ielts-edu", "IELTS Core"),
    mk("dissertation", "/ˌdɪsərˈteɪʃn/", "noun", "Luận văn, luận án", "She spent six months writing her master's dissertation on AI.", "Cô ấy đã dành sáu tháng viết luận văn thạc sĩ về trí tuệ nhân tạo.", "ielts-edu", "IELTS Core"),

    // Technology & Innovation (ielts-tech)
    mk("automation", "/ˌɔːtəˈmeɪʃn/", "noun", "Sự tự động hóa", "Factory automation increases output while reshaping job markets.", "Tự động hóa nhà máy tăng sản lượng đồng thời định hình lại thị trường lao động.", "ielts-tech", "IELTS Core"),
    mk("algorithm", "/ˈælɡərɪðəm/", "noun", "Thuật toán", "Social media platforms use an algorithm to personalize feeds.", "Các nền tảng mạng xã hội dùng thuật toán để cá nhân hóa bảng tin.", "ielts-tech", "IELTS Core"),
    mk("breakthrough", "/ˈbreɪkθruː/", "noun", "Bước đột phá", "Battery recycling achieved a major technological breakthrough.", "Tái chế pin đã đạt được một bước đột phá công nghệ lớn.", "ielts-tech", "IELTS Core"),
    mk("cybersecurity", "/ˌsaɪbərsɪˈkjʊərəti/", "noun", "An ninh mạng", "Hospitals are upgrading cybersecurity to protect patient records.", "Các bệnh viện đang nâng cấp an ninh mạng để bảo vệ hồ sơ bệnh nhân.", "ielts-tech", "IELTS Core"),
    mk("obsolete", "/ˌɒbsəˈliːt/", "adjective", "Lỗi thời, không còn dùng nữa", "Streaming services made physical DVD rentals largely obsolete.", "Các dịch vụ phát trực tuyến khiến việc thuê đĩa DVD vật lý gần như lỗi thời.", "ielts-tech", "IELTS Core"),
    mk("ubiquitous", "/juːˈbɪkwɪtəs/", "adjective", "Phổ biến khắp nơi", "Smartphones have become ubiquitous in both urban and rural areas.", "Điện thoại thông minh đã trở nên phổ biến khắp nơi ở cả thành thị lẫn nông thôn.", "ielts-tech", "IELTS Core"),
    mk("surveillance", "/sərˈveɪləns/", "noun", "Sự giám sát", "Public surveillance cameras raise important privacy debates.", "Camera giám sát công cộng làm dấy lên nhiều tranh luận quan trọng về quyền riêng tư.", "ielts-tech", "IELTS Core"),
    mk("cutting-edge", "/ˌkʌtɪŋ ˈedʒ/", "adjective", "Tiên tiến nhất, hiện đại bậc nhất", "The clinic uses cutting-edge imaging tools for early diagnosis.", "Phòng khám sử dụng công cụ chẩn đoán hình ảnh tiên tiến nhất để phát hiện sớm.", "ielts-tech", "IELTS Core"),
    mk("infrastructure", "/ˈɪnfrəstrʌktʃər/", "noun", "Cơ sở hạ tầng", "Reliable digital infrastructure supports remote work nationwide.", "Cơ sở hạ tầng số đáng tin cậy hỗ trợ làm việc từ xa trên toàn quốc.", "ielts-tech", "IELTS Core"),
    mk("disruptive", "/dɪsˈrʌptɪv/", "adjective", "Mang tính đột phá làm thay đổi ngành", "Generative AI is a disruptive force across creative industries.", "AI tạo sinh là một lực lượng đột phá trên khắp các ngành sáng tạo.", "ielts-tech", "IELTS Core"),

    // Health & Society (ielts-soc)
    mk("sedentary", "/ˈsedəntəri/", "adjective", "Ít vận động, ngồi nhiều", "A sedentary lifestyle increases the risk of heart disease.", "Lối sống ít vận động làm tăng nguy cơ mắc bệnh tim mạch.", "ielts-soc", "IELTS Core"),
    mk("longevity", "/lɒnˈdʒevəti/", "noun", "Tuổi thọ cao, sự trường thọ", "Balanced nutrition and healthcare have boosted human longevity.", "Dinh dưỡng cân bằng và y tế đã nâng cao tuổi thọ con người.", "ielts-soc", "IELTS Core"),
    mk("demographic", "/ˌdeməˈɡræfɪk/", "adjective", "Thuộc nhân khẩu học", "Many developed nations face an aging demographic shift.", "Nhiều quốc gia phát triển đang đối mặt với sự dịch chuyển già hóa dân số.", "ielts-soc", "IELTS Core"),
    mk("urbanization", "/ˌɜːrbənaɪˈzeɪʃn/", "noun", "Quá trình đô thị hóa", "Rapid urbanization puts heavy strain on housing and transport.", "Đô thị hóa nhanh chóng gây áp lực nặng nề lên nhà ở và giao thông.", "ielts-soc", "IELTS Core"),
    mk("inequality", "/ˌɪnɪˈkwɒləti/", "noun", "Sự bất bình đẳng", "Access to quality schools helps reduce income inequality.", "Tiếp cận trường học chất lượng giúp giảm bất bình đẳng thu nhập.", "ielts-soc", "IELTS Core"),
    mk("well-being", "/ˌwel ˈbiːɪŋ/", "noun", "Sức khỏe tinh thần và hạnh phúc", "Green parks contribute greatly to residents' mental well-being.", "Công viên xanh đóng góp lớn vào sức khỏe tinh thần của cư dân.", "ielts-soc", "IELTS Core"),
    mk("epidemic", "/ˌepɪˈdemɪk/", "noun", "Dịch bệnh bùng phát", "Early vaccination campaigns prevented a widespread epidemic.", "Các chiến dịch tiêm chủng sớm đã ngăn chặn một dịch bệnh lan rộng.", "ielts-soc", "IELTS Core"),
    mk("obesity", "/oʊˈbiːsəti/", "noun", "Tình trạng béo phì", "Childhood obesity is linked to sugary drinks and screen time.", "Béo phì ở trẻ em liên quan đến đồ uống có đường và thời gian dùng màn hình.", "ielts-soc", "IELTS Core"),
    mk("preventive", "/prɪˈventɪv/", "adjective", "Mang tính phòng ngừa", "Preventive healthcare saves lives and reduces hospital costs.", "Y tế phòng ngừa cứu sống nhiều người và giảm chi phí bệnh viện.", "ielts-soc", "IELTS Core"),
    mk("cohesion", "/koʊˈhiːʒn/", "noun", "Sự gắn kết xã hội", "Community festivals strengthen social cohesion among neighbors.", "Các lễ hội cộng đồng củng cố sự gắn kết xã hội giữa hàng xóm.", "ielts-soc", "IELTS Core"),

    // Economy & Government (ielts-econ)
    mk("subsidize", "/ˈsʌbsɪdaɪz/", "verb", "Trợ cấp, hỗ trợ tài chính", "Governments often subsidize electric vehicles to encourage adoption.", "Chính phủ thường trợ cấp xe điện để khuyến khích người dân sử dụng.", "ielts-econ", "IELTS Core"),
    mk("inflation", "/ɪnˈfleɪʃn/", "noun", "Lạm phát", "High inflation erodes the purchasing power of household savings.", "Lạm phát cao làm suy giảm sức mua của tiền tiết kiệm hộ gia đình.", "ielts-econ", "IELTS Core"),
    mk("legislation", "/ˌledʒɪsˈleɪʃn/", "noun", "Hệ thống pháp luật, đạo luật", "New legislation requires clear labeling on all processed foods.", "Đạo luật mới yêu cầu ghi nhãn rõ ràng trên mọi thực phẩm chế biến sẵn.", "ielts-econ", "IELTS Core"),
    mk("allocate", "/ˈæləkeɪt/", "verb", "Phân bổ (ngân sách, nguồn lực)", "Authorities should allocate more funds to rural clinics.", "Chính quyền nên phân bổ thêm ngân sách cho các phòng khám nông thôn.", "ielts-econ", "IELTS Core"),
    mk("prosperity", "/prɒˈsperəti/", "noun", "Sự thịnh vượng", "Long-term prosperity depends on education and fair trade.", "Sự thịnh vượng lâu dài phụ thuộc vào giáo dục và thương mại công bằng.", "ielts-econ", "IELTS Core"),
    mk("recession", "/rɪˈseʃn/", "noun", "Suy thoái kinh tế", "Small businesses struggled to survive during the economic recession.", "Các doanh nghiệp nhỏ chật vật tồn tại trong giai đoạn suy thoái kinh tế.", "ielts-econ", "IELTS Core"),
    mk("taxation", "/tækˈseɪʃn/", "noun", "Chính sách thuế", "Progressive taxation aims to fund public services fairly.", "Thuế lũy tiến nhằm tài trợ cho các dịch vụ công một cách công bằng.", "ielts-econ", "IELTS Core"),
    mk("incentive", "/ɪnˈsentɪv/", "noun", "Động lực, chính sách khuyến khích", "Tax breaks give companies a strong incentive to recycle.", "Ưu đãi thuế tạo động lực mạnh mẽ để doanh nghiệp tái chế.", "ielts-econ", "IELTS Core"),
    mk("regulation", "/ˌreɡjuˈleɪʃn/", "noun", "Quy định, quy chế quản lý", "Stricter safety regulation reduced workplace accidents.", "Quy định an toàn nghiêm ngặt hơn đã làm giảm tai nạn lao động.", "ielts-econ", "IELTS Core"),
    mk("privatization", "/ˌpraɪvətaɪˈzeɪʃn/", "noun", "Sự tư nhân hóa", "The privatization of rail networks sparked heated public debate.", "Việc tư nhân hóa mạng lưới đường sắt làm dấy lên tranh luận sôi nổi.", "ielts-econ", "IELTS Core"),

    // Academic Writing & Argument (ielts-acad)
    mk("exacerbate", "/ɪɡˈzæsərbeɪt/", "verb", "Làm trầm trọng thêm", "Traffic congestion can exacerbate air pollution in megacities.", "Ùn tắc giao thông có thể làm trầm trọng thêm ô nhiễm không khí ở các siêu đô thị.", "ielts-acad", "IELTS Core"),
    mk("alleviate", "/əˈliːvieɪt/", "verb", "Làm giảm nhẹ, xoa dịu", "Affordable childcare helps alleviate financial pressure on parents.", "Dịch vụ giữ trẻ giá hợp lý giúp giảm nhẹ áp lực tài chính cho cha mẹ.", "ielts-acad", "IELTS Core"),
    mk("detrimental", "/ˌdetrɪˈmentl/", "adjective", "Có hại, bất lợi", "Chronic sleep deprivation has a detrimental impact on memory.", "Thiếu ngủ kinh niên có tác động bất lợi lên trí nhớ.", "ielts-acad", "IELTS Core"),
    mk("indispensable", "/ˌɪndɪˈspensəbl/", "adjective", "Không thể thiếu được", "Clean water is an indispensable resource for public health.", "Nước sạch là nguồn tài nguyên không thể thiếu cho sức khỏe cộng đồng.", "ielts-acad", "IELTS Core"),
    mk("unprecedented", "/ʌnˈpresɪdentɪd/", "adjective", "Chưa từng có tiền lệ", "Global tourism recovered at an unprecedented pace this year.", "Du lịch toàn cầu đã phục hồi với tốc độ chưa từng có trong năm nay.", "ielts-acad", "IELTS Core"),
    mk("predominant", "/prɪˈdɒmɪnənt/", "adjective", "Chiếm ưu thế, chủ đạo", "Cost remains the predominant factor for first-time homebuyers.", "Chi phí vẫn là yếu tố chủ đạo đối với người mua nhà lần đầu.", "ielts-acad", "IELTS Core"),
    mk("paramount", "/ˈpærəmaʊnt/", "adjective", "Tối quan trọng, hàng đầu", "Passenger safety is of paramount importance in aviation.", "An toàn hành khách có tầm quan trọng tối thượng trong ngành hàng không.", "ielts-acad", "IELTS Core"),
    mk("controversial", "/ˌkɒntrəˈvɜːrʃl/", "adjective", "Gây tranh cãi", "Banning private cars downtown remains a controversial proposal.", "Cấm ô tô cá nhân ở trung tâm vẫn là một đề xuất gây tranh cãi.", "ielts-acad", "IELTS Core"),
    mk("viable", "/ˈvaɪəbl/", "adjective", "Khả thi, có thể thực hiện được", "High-speed rail is a viable alternative to short-haul flights.", "Đường sắt cao tốc là phương án thay thế khả thi cho các chuyến bay ngắn.", "ielts-acad", "IELTS Core"),
    mk("catalyst", "/ˈkætəlɪst/", "noun", "Chất xúc tác, động lực thúc đẩy", "The new museum served as a catalyst for neighborhood renewal.", "Bảo tàng mới đóng vai trò chất xúc tác cho việc tái thiết khu phố.", "ielts-acad", "IELTS Core"),
  ];

  const ieltsColloc = [
    // Writing Task 1 (colloc-t1)
    mk("witness a sharp rise", "/ˈwɪtnəs ə ʃɑːrp raɪz/", "collocation", "Chứng kiến sự tăng mạnh", "Online retail sales witnessed a sharp rise between 2020 and 2024.", "Doanh số bán lẻ trực tuyến chứng kiến sự tăng mạnh từ năm 2020 đến 2024.", "colloc-t1", "IELTS Colloc"),
    mk("experience a steady decline", "/ɪkˈspɪəriəns ə ˈstedi dɪˈklaɪn/", "collocation", "Trải qua sự sụt giảm đều đặn", "Print newspaper circulation experienced a steady decline over the decade.", "Lượng phát hành báo in trải qua sự sụt giảm đều đặn suốt thập kỷ.", "colloc-t1", "IELTS Colloc"),
    mk("remain relatively stable", "/rɪˈmeɪn ˈrelətɪvli ˈsteɪbl/", "collocation", "Duy trì tương đối ổn định", "Average electricity consumption remained relatively stable throughout winter.", "Mức tiêu thụ điện trung bình duy trì tương đối ổn định suốt mùa đông.", "colloc-t1", "IELTS Colloc"),
    mk("reach a peak of", "/riːtʃ ə piːk əv/", "collocation", "Đạt đỉnh ở mức", "Tourist arrivals reached a peak of 12 million in August.", "Lượng khách du lịch đạt đỉnh ở mức 12 triệu lượt vào tháng Tám.", "colloc-t1", "IELTS Colloc"),
    mk("account for the majority of", "/əˈkaʊnt fɔːr ðə məˈdʒɒrəti əv/", "collocation", "Chiếm phần lớn trong", "Hydropower accounts for the majority of clean energy in the region.", "Thủy điện chiếm phần lớn nguồn năng lượng sạch trong khu vực.", "colloc-t1", "IELTS Colloc"),
    mk("fluctuate slightly", "/ˈflʌktʃueɪt ˈslaɪtli/", "collocation", "Dao động nhẹ", "Gold prices fluctuated slightly before climbing in December.", "Giá vàng dao động nhẹ trước khi tăng vào tháng Mười Hai.", "colloc-t1", "IELTS Colloc"),
    mk("outnumber by a wide margin", "/ˌaʊtˈnʌmbər baɪ ə waɪd ˈmɑːrdʒɪn/", "collocation", "Áp đảo về số lượng với cách biệt lớn", "Female graduates outnumbered male graduates by a wide margin.", "Nữ sinh tốt nghiệp áp đảo nam sinh với cách biệt lớn.", "colloc-t1", "IELTS Colloc"),
    mk("surpass the figure for", "/sərˈpæs ðə ˈfɪɡjər fɔːr/", "collocation", "Vượt qua con số của", "Mobile traffic quickly surpassed the figure for desktop browsing.", "Lưu lượng di động nhanh chóng vượt qua con số của máy tính để bàn.", "colloc-t1", "IELTS Colloc"),

    // Writing Task 2 (colloc-t2)
    mk("play a pivotal role in", "/pleɪ ə ˈpɪvətl roʊl ɪn/", "collocation", "Đóng vai trò then chốt trong", "Parents play a pivotal role in shaping children's reading habits.", "Cha mẹ đóng vai trò then chốt trong việc hình thành thói quen đọc sách của trẻ.", "colloc-t2", "IELTS Colloc"),
    mk("pose a serious threat to", "/poʊz ə ˈsɪəriəs θret tuː/", "collocation", "Gây ra mối đe dọa nghiêm trọng tới", "Rising sea levels pose a serious threat to coastal cities.", "Mực nước biển dâng gây ra mối đe dọa nghiêm trọng tới các thành phố ven biển.", "colloc-t2", "IELTS Colloc"),
    mk("strike a balance between", "/straɪk ə ˈbæləns bɪˈtwiːn/", "collocation", "Tìm được sự cân bằng giữa", "Policies must strike a balance between economic growth and nature.", "Chính sách phải tìm được sự cân bằng giữa tăng trưởng kinh tế và thiên nhiên.", "colloc-t2", "IELTS Colloc"),
    mk("make a concerted effort", "/meɪk ə kənˈsɜːrtɪd ˈefərt/", "collocation", "Nỗ lực đồng lòng, phối hợp chặt chẽ", "All nations must make a concerted effort to curb plastic waste.", "Mọi quốc gia cần nỗ lực đồng lòng để hạn chế rác thải nhựa.", "colloc-t2", "IELTS Colloc"),
    mk("bridge the gap between", "/brɪdʒ ðə ɡæp bɪˈtwiːn/", "collocation", "Thu hẹp khoảng cách giữa", "Free online courses help bridge the gap between urban and rural students.", "Các khóa học trực tuyến miễn phí giúp thu hẹp khoảng cách giữa học sinh thành thị và nông thôn.", "colloc-t2", "IELTS Colloc"),
    mk("a double-edged sword", "/ə ˌdʌbl edʒd sɔːrd/", "idiom", "Con dao hai lưỡi", "Social media is a double-edged sword for teenage mental health.", "Mạng xã hội là một con dao hai lưỡi đối với sức khỏe tinh thần thanh thiếu niên.", "colloc-t2", "IELTS Colloc"),
    mk("yield long-term benefits", "/jiːld ˈlɒŋ tɜːrm ˈbenɪfɪts/", "collocation", "Mang lại lợi ích lâu dài", "Early childhood investment yields long-term benefits for society.", "Đầu tư vào giáo dục mầm non mang lại lợi ích lâu dài cho xã hội.", "colloc-t2", "IELTS Colloc"),
    mk("impose stringent regulations", "/ɪmˈpoʊz ˈstrɪndʒənt ˌreɡjuˈleɪʃnz/", "collocation", "Áp đặt các quy định nghiêm ngặt", "Cities should impose stringent regulations on industrial emissions.", "Các thành phố nên áp đặt quy định nghiêm ngặt về khí thải công nghiệp.", "colloc-t2", "IELTS Colloc"),

    // Speaking Natural Expressions (colloc-spk)
    mk("broaden one's horizons", "/ˈbrɔːdn wʌnz həˈraɪznz/", "idiom", "Mở rộng tầm nhìn, hiểu biết", "Studying abroad really helped me broaden my horizons.", "Du học thực sự giúp tôi mở rộng tầm nhìn.", "colloc-spk", "IELTS Colloc"),
    mk("recharge one's batteries", "/ˌriːˈtʃɑːrdʒ wʌnz ˈbætəriz/", "idiom", "Nạp lại năng lượng, nghỉ ngơi hồi sức", "I love hiking on weekends to recharge my batteries.", "Tôi thích leo núi cuối tuần để nạp lại năng lượng.", "colloc-spk", "IELTS Colloc"),
    mk("once in a blue moon", "/wʌns ɪn ə bluː muːn/", "idiom", "Hiếm khi, năm thì mười họa", "I only eat fast food once in a blue moon.", "Tôi chỉ ăn đồ ăn nhanh rất hiếm khi thôi.", "colloc-spk", "IELTS Colloc"),
    mk("get the hang of", "/ɡet ðə hæŋ əv/", "idiom", "Nắm bắt được cách làm, quen dần", "German grammar looks tough, but you soon get the hang of it.", "Ngữ pháp tiếng Đức trông khó nhưng bạn sẽ sớm nắm bắt được cách dùng.", "colloc-spk", "IELTS Colloc"),
    mk("cost an arm and a leg", "/kɒst ən ɑːrm ænd ə leɡ/", "idiom", "Đắt cắt cổ", "Renting an apartment in the city center costs an arm and a leg.", "Thuê căn hộ ở trung tâm thành phố đắt cắt cổ.", "colloc-spk", "IELTS Colloc"),
    mk("keep in touch with", "/kiːp ɪn tʌtʃ wɪð/", "phrase", "Giữ liên lạc với", "Even after graduating, I still keep in touch with my classmates.", "Ngay cả sau khi tốt nghiệp, tôi vẫn giữ liên lạc với bạn cùng lớp.", "colloc-spk", "IELTS Colloc"),
    mk("a breath of fresh air", "/ə breθ əv freʃ eər/", "idiom", "Một làn gió mới mẻ, dễ chịu", "Her creative teaching style was a breath of fresh air.", "Phong cách giảng dạy sáng tạo của cô ấy như một làn gió mới mẻ.", "colloc-spk", "IELTS Colloc"),
    mk("on the spur of the moment", "/ɒn ðə spɜːr əv ðə ˈmoʊmənt/", "idiom", "Bốc đồng, ngẫu hứng tức thì", "We booked a weekend beach trip on the spur of the moment.", "Chúng tôi đặt chuyến đi biển cuối tuần hoàn toàn ngẫu hứng.", "colloc-spk", "IELTS Colloc"),
  ];

  const toeicBiz = [
    // Contracts & Negotiations (toeic-contract)
    mk("negotiate", "/nɪˈɡoʊʃieɪt/", "verb", "Đàm phán, thương lượng", "Both teams met to negotiate the terms of the supply contract.", "Cả hai bên gặp nhau để đàm phán các điều khoản hợp đồng cung ứng.", "toeic-contract", "TOEIC"),
    mk("clause", "/klɔːz/", "noun", "Điều khoản trong hợp đồng", "Please review the confidentiality clause before signing.", "Vui lòng xem lại điều khoản bảo mật trước khi ký.", "toeic-contract", "TOEIC"),
    mk("renew", "/rɪˈnjuː/", "verb", "Gia hạn (hợp đồng, thuê bao)", "The client decided to renew our software license for two years.", "Khách hàng quyết định gia hạn bản quyền phần mềm thêm hai năm.", "toeic-contract", "TOEIC"),
    mk("comply with", "/kəmˈplaɪ wɪð/", "verb phrase", "Tuân thủ theo quy định", "All vendors must comply with international safety standards.", "Tất cả nhà cung cấp phải tuân thủ tiêu chuẩn an toàn quốc tế.", "toeic-contract", "TOEIC"),
    mk("binding", "/ˈbaɪndɪŋ/", "adjective", "Có giá trị ràng buộc pháp lý", "Once signed by both directors, the agreement becomes legally binding.", "Khi hai giám đốc đã ký, thỏa thuận có hiệu lực ràng buộc pháp lý.", "toeic-contract", "TOEIC"),
    mk("amendment", "/əˈmendmənt/", "noun", "Bản sửa đổi bổ sung hợp đồng", "We attached a brief amendment to extend the delivery deadline.", "Chúng tôi đính kèm một bản sửa đổi ngắn để gia hạn ngày giao hàng.", "toeic-contract", "TOEIC"),
    mk("warranty", "/ˈwɒrənti/", "noun", "Giấy bảo hành, chế độ bảo hành", "Every laptop comes with a two-year manufacturer warranty.", "Mỗi chiếc máy tính xách tay đi kèm chế độ bảo hành hai năm từ hãng.", "toeic-contract", "TOEIC"),
    mk("obligation", "/ˌɒblɪˈɡeɪʃn/", "noun", "Nghĩa vụ, bổn phận theo cam kết", "Meeting delivery schedules is a key contractual obligation.", "Đảm bảo tiến độ giao hàng là một nghĩa vụ hợp đồng then chốt.", "toeic-contract", "TOEIC"),

    // Finance & Accounting (toeic-finance)
    mk("invoice", "/ˈɪnvɔɪs/", "noun", "Hóa đơn yêu cầu thanh toán", "Accounting will settle the invoice within thirty business days.", "Bộ phận kế toán sẽ thanh toán hóa đơn trong vòng 30 ngày làm việc.", "toeic-finance", "TOEIC"),
    mk("reimburse", "/ˌriːɪmˈbɜːrs/", "verb", "Hoàn trả chi phí công tác", "The company will reimburse all approved travel expenses.", "Công ty sẽ hoàn trả toàn bộ chi phí đi lại đã được phê duyệt.", "toeic-finance", "TOEIC"),
    mk("revenue", "/ˈrevənjuː/", "noun", "Doanh thu", "Quarterly revenue jumped 18 percent after the product launch.", "Doanh thu theo quý tăng vọt 18 phần trăm sau khi ra mắt sản phẩm.", "toeic-finance", "TOEIC"),
    mk("audit", "/ˈɔːdɪt/", "noun", "Cuộc kiểm toán", "An external firm conducts our annual financial audit.", "Một công ty độc lập thực hiện cuộc kiểm toán tài chính hằng năm của chúng tôi.", "toeic-finance", "TOEIC"),
    mk("budget", "/ˈbʌdʒɪt/", "noun", "Ngân sách dự toán", "The marketing team stayed strictly within its Q3 budget.", "Đội marketing đã chi tiêu đúng trong phạm vi ngân sách quý 3.", "toeic-finance", "TOEIC"),
    mk("deficit", "/ˈdefɪsɪt/", "noun", "Thâm hụt tài chính", "Cost-cutting measures helped close the annual budget deficit.", "Các biện pháp cắt giảm chi phí đã giúp lấp đầy thâm hụt ngân sách năm.", "toeic-finance", "TOEIC"),
    mk("forecast", "/ˈfɔːrkæst/", "noun", "Bản dự báo doanh số/tài chính", "Our sales forecast predicts strong demand in Southeast Asia.", "Bản dự báo doanh số dự đoán nhu cầu mạnh tại Đông Nam Á.", "toeic-finance", "TOEIC"),
    mk("overhead", "/ˈoʊvərhed/", "noun", "Chi phí vận hành cố định", "Remote work significantly lowered office overhead costs.", "Làm việc từ xa giúp giảm đáng kể chi phí vận hành văn phòng.", "toeic-finance", "TOEIC"),

    // HR & Recruitment (toeic-hr)
    mk("applicant", "/ˈæplɪkənt/", "noun", "Ứng viên nộp đơn", "Over eighty applicants submitted resumes for the analyst role.", "Hơn tám mươi ứng viên đã nộp hồ sơ cho vị trí chuyên viên phân tích.", "toeic-hr", "TOEIC"),
    mk("recruit", "/rɪˈkruːt/", "verb", "Tuyển dụng nhân sự", "We plan to recruit five bilingual engineers next quarter.", "Chúng tôi dự định tuyển dụng năm kỹ sư song ngữ vào quý tới.", "toeic-hr", "TOEIC"),
    mk("probation", "/prəˈbeɪʃn/", "noun", "Thời gian thử việc", "New hires receive full health benefits after a two-month probation.", "Nhân viên mới được hưởng đầy đủ bảo hiểm sau hai tháng thử việc.", "toeic-hr", "TOEIC"),
    mk("appraisal", "/əˈpreɪzl/", "noun", "Đánh giá hiệu suất làm việc", "Annual performance appraisals take place in late November.", "Đánh giá hiệu suất hằng năm diễn ra vào cuối tháng Mười Một.", "toeic-hr", "TOEIC"),
    mk("commute", "/kəˈmjuːt/", "verb", "Đi làm hằng ngày (từ nhà đến cơ quan)", "She commutes forty minutes by subway every morning.", "Cô ấy đi tàu điện ngầm bốn mươi phút đi làm mỗi sáng.", "toeic-hr", "TOEIC"),
    mk("resign", "/rɪˈzaɪn/", "verb", "Từ chức, xin nghỉ việc", "The branch manager gave two weeks' notice before resigning.", "Quản lý chi nhánh đã báo trước hai tuần trước khi xin nghỉ việc.", "toeic-hr", "TOEIC"),
    mk("orientation", "/ˌɔːriənˈteɪʃn/", "noun", "Buổi định hướng nhân viên mới", "All interns must attend Monday's safety orientation session.", "Tất cả thực tập sinh phải tham dự buổi định hướng an toàn thứ Hai.", "toeic-hr", "TOEIC"),
    mk("payroll", "/ˈpeɪroʊl/", "noun", "Bảng lương, quỹ lương", "HR processes monthly payroll on the twenty-fifth.", "Phòng nhân sự xử lý bảng lương hằng tháng vào ngày 25.", "toeic-hr", "TOEIC"),

    // Marketing & Logistics (toeic-ops)
    mk("inventory", "/ˈɪnvəntəri/", "noun", "Hàng tồn kho, kiểm kê kho", "The warehouse team checks inventory levels every Friday.", "Đội kho kiểm tra mức hàng tồn kho vào mỗi thứ Sáu.", "toeic-ops", "TOEIC"),
    mk("shipment", "/ˈʃɪpmənt/", "noun", "Lô hàng vận chuyển", "Your express shipment will arrive at the port tomorrow morning.", "Lô hàng chuyển phát nhanh của bạn sẽ tới cảng vào sáng mai.", "toeic-ops", "TOEIC"),
    mk("merchandise", "/ˈmɜːrtʃəndaɪz/", "noun", "Hàng hóa thương mại", "Damaged merchandise can be exchanged free of charge.", "Hàng hóa bị hư hỏng có thể được đổi miễn phí.", "toeic-ops", "TOEIC"),
    mk("launch", "/lɔːntʃ/", "verb", "Ra mắt sản phẩm / chiến dịch", "The studio will launch its flagship app in September.", "Xưởng phần mềm sẽ ra mắt ứng dụng chủ lực vào tháng Chín.", "toeic-ops", "TOEIC"),
    mk("itinerary", "/aɪˈtɪnəreri/", "noun", "Lịch trình chuyến công tác", "Please confirm the flight details on your travel itinerary.", "Vui lòng xác nhận thông tin chuyến bay trên lịch trình công tác của bạn.", "toeic-ops", "TOEIC"),
    mk("agenda", "/əˈdʒendə/", "noun", "Chương trình nghị sự cuộc họp", "The director emailed the meeting agenda one day in advance.", "Giám đốc đã gửi email chương trình nghị sự cuộc họp trước một ngày.", "toeic-ops", "TOEIC"),
    mk("headquarters", "/ˌhedˈkwɔːrtərz/", "noun", "Trụ sở chính", "Our regional headquarters is located in central Singapore.", "Trụ sở khu vực của chúng tôi đặt tại trung tâm Singapore.", "toeic-ops", "TOEIC"),
    mk("streamline", "/ˈstriːmlaɪn/", "verb", "Tinh gọn, tối ưu hóa quy trình", "The new portal helped streamline customer support requests.", "Cổng thông tin mới giúp tinh gọn các yêu cầu hỗ trợ khách hàng.", "toeic-ops", "TOEIC"),
  ];

  const commEn = [
    // Beginner Communication (comm-beg)
    mk("How is it going?", "/haʊ ɪz ɪt ˈɡoʊɪŋ/", "phrase", "Dạo này bạn thế nào? / Mọi chuyện ổn chứ?", "Hey Minh! How is it going with your new job?", "Chào Minh! Công việc mới của bạn dạo này thế nào rồi?", "comm-beg", "Giao tiếp"),
    mk("Could you give me a hand?", "/kʊd juː ɡɪv miː ə hænd/", "phrase", "Bạn có thể giúp mình một tay không?", "This box is heavy. Could you give me a hand?", "Chiếc hộp này nặng quá. Bạn giúp mình một tay được không?", "comm-beg", "Giao tiếp"),
    mk("I'd like to order...", "/aɪd laɪk tuː ˈɔːrdər/", "phrase", "Tôi muốn gọi món / đặt...", "I'd like to order an iced latte with less sugar, please.", "Cho tôi gọi một ly latte đá ít đường nhé.", "comm-beg", "Giao tiếp"),
    mk("Sounds great to me!", "/saʊndz ɡreɪt tuː miː/", "phrase", "Nghe tuyệt đấy! Tôi đồng ý!", "Shall we meet at 7 p.m.? — Sounds great to me!", "Chúng ta gặp nhau lúc 7 giờ tối nhé? — Nghe tuyệt đấy!", "comm-beg", "Giao tiếp"),
    mk("Take your time", "/teɪk jɔːr taɪm/", "phrase", "Cứ từ từ, không cần vội", "There is no rush. Take your time reading the menu.", "Không có gì vội đâu. Bạn cứ từ từ xem thực đơn nhé.", "comm-beg", "Giao tiếp"),
    mk("I'm looking forward to...", "/aɪm ˈlʊkɪŋ ˈfɔːrwərd tuː/", "phrase", "Tôi rất mong chờ...", "I'm looking forward to seeing you this weekend.", "Tôi rất mong chờ được gặp bạn vào cuối tuần này.", "comm-beg", "Giao tiếp"),
    mk("Make yourself at home", "/meɪk jɔːrˈself æt hoʊm/", "phrase", "Cứ tự nhiên như ở nhà nhé", "Please come in and make yourself at home.", "Mời vào và cứ tự nhiên như ở nhà nhé.", "comm-beg", "Giao tiếp"),
    mk("Sorry to keep you waiting", "/ˈsɒri tuː kiːp juː ˈweɪtɪŋ/", "phrase", "Xin lỗi đã để bạn phải chờ", "Sorry to keep you waiting — traffic was terrible today.", "Xin lỗi đã để bạn phải chờ — hôm nay giao thông tắc quá.", "comm-beg", "Giao tiếp"),

    // Intermediate Communication (comm-int)
    mk("As far as I'm concerned", "/æz fɑːr æz aɪm kənˈsɜːrnd/", "phrase", "Theo quan điểm của tôi thì", "As far as I'm concerned, teamwork matters more than speed.", "Theo quan điểm của tôi, làm việc nhóm quan trọng hơn tốc độ.", "comm-int", "Giao tiếp"),
    mk("That makes total sense", "/ðæt meɪks ˈtoʊtl sens/", "phrase", "Điều đó hoàn toàn có lý", "Now that you explain the budget, that makes total sense.", "Khi bạn giải thích ngân sách xong thì điều đó hoàn toàn có lý.", "comm-int", "Giao tiếp"),
    mk("Let's play it by ear", "/lets pleɪ ɪt baɪ ɪər/", "idiom", "Cứ tùy cơ ứng biến theo tình hình", "The forecast is uncertain, so let's play it by ear tomorrow.", "Dự báo thời tiết chưa chắc chắn, nên mai cứ tùy cơ ứng biến nhé.", "comm-int", "Giao tiếp"),
    mk("I couldn't agree more", "/aɪ ˈkʊdnt əˈɡriː mɔːr/", "phrase", "Tôi hoàn toàn đồng ý", "Reading daily builds vocabulary fast. — I couldn't agree more!", "Đọc mỗi ngày tăng vốn từ rất nhanh. — Tôi hoàn toàn đồng ý!", "comm-int", "Giao tiếp"),
    mk("To be honest with you", "/tuː biː ˈɒnɪst wɪð juː/", "phrase", "Nói thật lòng với bạn", "To be honest with you, I prefer the simpler design.", "Nói thật lòng với bạn, tôi thích thiết kế đơn giản hơn.", "comm-int", "Giao tiếp"),
    mk("Would you mind if I...?", "/wʊd juː maɪnd ɪf aɪ/", "phrase", "Bạn có phiền không nếu tôi...?", "Would you mind if I opened the window for fresh air?", "Bạn có phiền không nếu tôi mở cửa sổ cho thoáng khí?", "comm-int", "Giao tiếp"),
    mk("It's up to you", "/ɪts ʌp tuː juː/", "phrase", "Tùy bạn quyết định đấy", "Italian or Vietnamese food tonight? It's up to you.", "Tối nay ăn món Ý hay món Việt? Tùy bạn quyết định đấy.", "comm-int", "Giao tiếp"),
    mk("Long story short", "/lɒŋ ˈstɔːri ʃɔːrt/", "phrase", "Nói ngắn gọn lại là", "Long story short, we missed the train and took a taxi.", "Nói ngắn gọn lại là chúng tôi lỡ tàu và phải bắt taxi.", "comm-int", "Giao tiếp"),

    // Advanced Communication (comm-adv)
    mk("Let's touch base next week", "/lets tʌtʃ beɪs nekst wiːk/", "phrase", "Tuần sau chúng ta trao đổi cập nhật lại nhé", "Let's touch base next week once the client sends feedback.", "Tuần sau chúng ta cập nhật lại khi khách hàng gửi phản hồi nhé.", "comm-adv", "Giao tiếp"),
    mk("On the same page", "/ɒn ðə seɪm peɪdʒ/", "idiom", "Cùng chung hiểu biết / thống nhất quan điểm", "Let's review the goals so everyone is on the same page.", "Hãy xem lại mục tiêu để mọi người đều thống nhất quan điểm.", "comm-adv", "Giao tiếp"),
    mk("Take it with a grain of salt", "/teɪk ɪt wɪð ə ɡreɪn əv sɔːlt/", "idiom", "Nghe có chọn lọc, đừng tin hoàn toàn", "Take online rumors with a grain of salt until confirmed.", "Hãy nghe tin đồn trên mạng có chọn lọc cho tới khi được xác nhận.", "comm-adv", "Giao tiếp"),
    mk("Devil's advocate", "/ˈdevlz ˈædvəkət/", "idiom", "Đóng vai người phản biện để nhìn đa chiều", "Let me play devil's advocate and ask what could go wrong.", "Để tôi thử phản biện ngược và hỏi xem điều gì có thể sai sót.", "comm-adv", "Giao tiếp"),
    mk("Cut to the chase", "/kʌt tuː ðə tʃeɪs/", "idiom", "Đi thẳng vào vấn đề chính", "We only have ten minutes, so let's cut to the chase.", "Chúng ta chỉ có mười phút, nên hãy đi thẳng vào vấn đề chính.", "comm-adv", "Giao tiếp"),
    mk("Silver lining", "/ˈsɪlvər ˈlaɪnɪŋ/", "idiom", "Điểm sáng tích cực trong tình huống khó khăn", "Every setback has a silver lining if we learn from it.", "Mọi trở ngại đều có điểm sáng nếu chúng ta rút ra bài học.", "comm-adv", "Giao tiếp"),
  ];

  const phrasalIrreg = [
    // Daily Phrasal Verbs (pv-daily)
    mk("figure out", "/ˈfɪɡjər aʊt/", "phrasal verb", "Tìm ra cách giải quyết, hiểu ra", "It took me an hour to figure out the math problem.", "Tôi mất một tiếng để tìm ra lời giải bài toán.", "pv-daily", "Phrasal"),
    mk("get along with", "/ɡet əˈlɒŋ wɪð/", "phrasal verb", "Hòa thuận, hợp nhau với", "She gets along well with all her new roommates.", "Cô ấy rất hòa thuận với tất cả bạn cùng phòng mới.", "pv-daily", "Phrasal"),
    mk("run out of", "/rʌn aʊt əv/", "phrasal verb", "Hết sạch, cạn kiệt", "We ran out of coffee beans this morning.", "Sáng nay chúng tôi hết sạch hạt cà phê rồi.", "pv-daily", "Phrasal"),
    mk("look after", "/lʊk ˈæftər/", "phrasal verb", "Chăm sóc, trông nom", "My aunt offered to look after our dog while we travel.", "Cô tôi đề nghị trông nom chú chó khi chúng tôi đi du lịch.", "pv-daily", "Phrasal"),
    mk("turn down", "/tɜːrn daʊn/", "phrasal verb", "Từ chối (lời mời); vặn nhỏ âm lượng", "He turned down the job offer because the commute was too far.", "Anh ấy từ chối lời mời làm việc vì đi lại quá xa.", "pv-daily", "Phrasal"),
    mk("break down", "/breɪk daʊn/", "phrasal verb", "Hỏng hóc (xe/máy); phân nhỏ vấn đề", "Our car broke down halfway to the airport.", "Xe của chúng tôi bị hỏng giữa đường ra sân bay.", "pv-daily", "Phrasal"),
    mk("put off", "/pʊt ɒf/", "phrasal verb", "Trì hoãn, hoãn lại", "Never put off until tomorrow what you can study today.", "Đừng bao giờ trì hoãn sang ngày mai điều bạn có thể học hôm nay.", "pv-daily", "Phrasal"),
    mk("give up", "/ɡɪv ʌp/", "phrasal verb", "Từ bỏ, bỏ cuộc", "Don't give up — fluency comes from small daily steps.", "Đừng bỏ cuộc — sự lưu loát đến từ những bước nhỏ mỗi ngày.", "pv-daily", "Phrasal"),

    // Work & Academic Phrasal Verbs (pv-work)
    mk("carry out", "/ˈkæri aʊt/", "phrasal verb", "Tiến hành, thực hiện (nghiên cứu, kế hoạch)", "Scientists carried out a five-year study on sleep quality.", "Các nhà khoa học đã tiến hành nghiên cứu kéo dài năm năm về chất lượng giấc ngủ.", "pv-work", "Phrasal"),
    mk("come up with", "/kʌm ʌp wɪð/", "phrasal verb", "Nghĩ ra (ý tưởng, giải pháp)", "The design team came up with a brilliant mobile layout.", "Đội thiết kế đã nghĩ ra một bố cục di động tuyệt vời.", "pv-work", "Phrasal"),
    mk("bring about", "/brɪŋ əˈbaʊt/", "phrasal verb", "Gây ra, mang lại (sự thay đổi)", "Clean technology can bring about lasting environmental change.", "Công nghệ sạch có thể mang lại thay đổi môi trường bền vững.", "pv-work", "Phrasal"),
    mk("take over", "/teɪk ˈoʊvər/", "phrasal verb", "Tiếp quản, đảm nhận thay", "Linh will take over the project while Nam is on leave.", "Linh sẽ tiếp quản dự án trong lúc Nam nghỉ phép.", "pv-work", "Phrasal"),
    mk("follow up", "/ˈfɒloʊ ʌp/", "phrasal verb", "Theo sát, liên hệ tiếp sau đó", "I will follow up with the supplier on Monday morning.", "Tôi sẽ liên hệ theo sát nhà cung cấp vào sáng thứ Hai.", "pv-work", "Phrasal"),
    mk("set up", "/set ʌp/", "phrasal verb", "Thành lập, thiết lập, sắp xếp", "They set up a study group to prepare for IELTS.", "Họ thành lập một nhóm học để chuẩn bị cho kỳ thi IELTS.", "pv-work", "Phrasal"),
    mk("point out", "/pɔɪnt aʊt/", "phrasal verb", "Chỉ ra, lưu ý", "The reviewer pointed out two small typos in the report.", "Người đánh giá đã chỉ ra hai lỗi chính tả nhỏ trong báo cáo.", "pv-work", "Phrasal"),
    mk("account for", "/əˈkaʊnt fɔːr/", "phrasal verb", "Chiếm tỷ lệ; giải thích cho", "Renewables now account for 40 percent of local power.", "Năng lượng tái tạo hiện chiếm 40 phần trăm điện năng địa phương.", "pv-work", "Phrasal"),

    // Essential Irregular Verbs (pv-irreg)
    mk("arise — arose — arisen", "/əˈraɪz — əˈroʊz — əˈrɪzn/", "irregular verb", "Phát sinh, nảy sinh", "Unexpected technical issues arose right before launch.", "Các sự cố kỹ thuật bất ngờ đã phát sinh ngay trước khi ra mắt.", "pv-irreg", "Phrasal"),
    mk("begin — began — begun", "/bɪˈɡɪn — bɪˈɡæn — bɪˈɡʌn/", "irregular verb", "Bắt đầu", "She has already begun preparing for her C1 exam.", "Cô ấy đã bắt đầu ôn luyện cho kỳ thi C1 rồi.", "pv-irreg", "Phrasal"),
    mk("choose — chose — chosen", "/tʃuːz — tʃoʊz — ˈtʃoʊzn/", "irregular verb", "Lựa chọn", "We chose the hotel closest to the train station.", "Chúng tôi đã chọn khách sạn gần ga tàu nhất.", "pv-irreg", "Phrasal"),
    mk("forbid — forbade — forbidden", "/fərˈbɪd — fərˈbæd — fərˈbɪdn/", "irregular verb", "Cấm đoán", "Photography is strictly forbidden inside the gallery.", "Chụp ảnh bị nghiêm cấm bên trong phòng trưng bày.", "pv-irreg", "Phrasal"),
    mk("forgive — forgave — forgiven", "/fərˈɡɪv — fərˈɡeɪv — fərˈɡɪvn/", "irregular verb", "Tha thứ", "He forgave his friend immediately after the apology.", "Anh ấy tha thứ cho bạn ngay lập tức sau lời xin lỗi.", "pv-irreg", "Phrasal"),
    mk("overcome — overcame — overcome", "/ˌoʊvərˈkʌm — ˌoʊvərˈkeɪm — ˌoʊvərˈkʌm/", "irregular verb", "Vượt qua (khó khăn, nỗi sợ)", "She overcame her stage fright through daily practice.", "Cô ấy đã vượt qua nỗi sợ sân khấu nhờ luyện tập mỗi ngày.", "pv-irreg", "Phrasal"),
    mk("shrink — shrank — shrunk", "/ʃrɪŋk — ʃræŋk — ʃrʌŋk/", "irregular verb", "Co lại, thu hẹp lại", "My wool sweater shrank in the hot wash.", "Chiếc áo len của tôi bị co lại khi giặt nước nóng.", "pv-irreg", "Phrasal"),
    mk("undergo — underwent — undergone", "/ˌʌndərˈɡoʊ — ˌʌndərˈwent — ˌʌndərˈɡɒn/", "irregular verb", "Trải qua (quá trình, thay đổi)", "The city center has undergone a dramatic transformation.", "Trung tâm thành phố đã trải qua một sự lột xác ngoạn mục.", "pv-irreg", "Phrasal"),
    mk("withdraw — withdrew — withdrawn", "/wɪðˈdrɔː — wɪðˈdruː — wɪðˈdrɔːn/", "irregular verb", "Rút tiền; rút lui", "He withdrew two million dong from the ATM.", "Anh ấy đã rút hai triệu đồng từ cây ATM.", "pv-irreg", "Phrasal"),
    mk("withstand — withstood — withstood", "/wɪðˈstænd — wɪðˈstʊd — wɪðˈstʊd/", "irregular verb", "Chịu đựng, chống chọi được", "The bridge was engineered to withstand strong typhoons.", "Cây cầu được thiết kế để chống chọi với những cơn bão mạnh.", "pv-irreg", "Phrasal"),
  ];

  return [
    {
      languageCode: "en",
      levelTag: "IELTS Core",
      category: "Luyện thi IELTS",
      title: "Từ vựng IELTS Core & Academic (Band 6.5–8.5)",
      description: "Từ vựng học thuật trọng tâm cho IELTS Reading, Writing & Speaking theo 6 chủ điểm thi thực tế.",
      coverColor: "#6366f1",
      tags: ["IELTS", "Academic", "Band 7+"],
      items: ieltsCore,
    },
    {
      languageCode: "en",
      levelTag: "IELTS Colloc",
      category: "Luyện thi IELTS",
      title: "IELTS Collocations & Diễn đạt tự nhiên",
      description: "Cụm từ cố định (Collocations) & thành ngữ ghi điểm cho Writing Task 1, Task 2 và Speaking.",
      coverColor: "#8b5cf6",
      tags: ["IELTS", "Collocations", "Writing", "Speaking"],
      items: ieltsColloc,
    },
    {
      languageCode: "en",
      levelTag: "TOEIC",
      category: "Luyện thi TOEIC",
      title: "Từ vựng TOEIC & Tiếng Anh Công Sở",
      description: "Từ vựng thực chiến cho TOEIC RL/SW: Hợp đồng, Tài chính, Nhân sự, Marketing & Logistics.",
      coverColor: "#0ea5e9",
      tags: ["TOEIC", "Business", "Office"],
      items: toeicBiz,
    },
    {
      languageCode: "en",
      levelTag: "Giao tiếp",
      category: "Cấu trúc giao tiếp",
      title: "Cấu trúc giao tiếp Tiếng Anh (Sơ – Trung – Cao cấp)",
      description: "Mẫu câu phản xạ giao tiếp tự nhiên từ cơ bản đến công sở và đàm phán nâng cao.",
      coverColor: "#10b981",
      tags: ["Giao tiếp", "Speaking", "Patterns"],
      items: commEn,
    },
    {
      languageCode: "en",
      levelTag: "Phrasal",
      category: "Từ vựng chuyên đề",
      title: "Cụm động từ (Phrasal Verbs) & Động từ bất quy tắc",
      description: "Tổng hợp Phrasal Verbs thông dụng trong giao tiếp/học thuật và bảng động từ bất quy tắc V1–V2–V3.",
      coverColor: "#f59e0b",
      tags: ["Phrasal Verbs", "Irregular Verbs"],
      items: phrasalIrreg,
    },
  ];
}
