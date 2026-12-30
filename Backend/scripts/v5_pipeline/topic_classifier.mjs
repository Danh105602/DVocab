// Strict, high-precision semantic topic classifier across all 6 tiers + IELTS/TOEIC tracks.
// Uses multi-word Vietnamese semantic phrases & exact target stems — avoids ambiguous single-syllable traps!

function normText(s) {
  return ` ${(s || "").toLowerCase().replace(/[^a-z0-9àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđäöüß\u4e00-\u9fff\uac00-\ud7a3]+/g, " ")} `;
}

function hitAny(blob, rawWord, phrases) {
  for (const p of phrases) {
    const k = p.toLowerCase();
    if (/[\u4e00-\u9fff\uac00-\ud7a3]/.test(k)) {
      if (rawWord.includes(k)) return true;
    } else if (blob.includes(` ${k} `)) {
      return true;
    }
  }
  return false;
}

const TIER_RULES = {
  1: [
    ["greetings", ["xin chào", "tạm biệt", "cảm ơn", "xin lỗi", "chúc ngủ ngon", "hello", "goodbye", "thank", "sorry", "please", "welcome", "你好", "再见", "谢谢", "안녕", "hallo", "danke", "bitte", "tschüss"]],
    ["pronouns", ["đại từ", "bản thân", "chúng tôi", "chúng ta", "họ", "ngài", "quý ông", "myself", "yourself", "everyone", "someone", "nobody"]],
    ["personal", ["họ tên", "sinh nhật", "địa chỉ", "điện thoại", "giới tính", "nghề nghiệp", "quê quán", "tuổi tác", "birthday", "address", "hometown", "geburtstag"]],
    ["countries", ["quốc gia", "đất nước", "quốc tịch", "ngôn ngữ", "nước ngoài", "châu âu", "châu á", "việt nam", "trung quốc", "hàn quốc", "nước đức", "country", "nationality", "foreign", "sprache"]],
    ["numbers", ["số đếm", "số thứ tự", "số lượng", "chữ số", "phần trăm", "hàng trăm", "hàng nghìn", "triệu", "tỷ", "thousand", "million", "hundred", "number", "zahl"]],
    ["family", ["gia đình", "bố mẹ", "cha mẹ", "anh trai", "chị gái", "em trai", "em gái", "ông bà", "con trai", "con gái", "vợ chồng", "họ hàng", "người thân", "bạn bè", "family", "father", "mother", "brother", "sister", "parent", "familie"]],
    ["time-weather", ["thời gian", "thời tiết", "hôm nay", "ngày mai", "hôm qua", "cuối tuần", "buổi sáng", "buổi chiều", "buổi tối", "mùa xuân", "mùa hè", "mùa thu", "mùa đông", "trời mưa", "ánh nắng", "tuyết rơi", "nhiệt độ", "weather", "morning", "season", "wetter"]],
    ["food", ["đồ ăn", "thức ăn", "món ăn", "thức uống", "đồ uống", "nhà hàng", "bữa sáng", "bữa trưa", "bữa tối", "trái cây", "hoa quả", "rau củ", "thịt bò", "thịt lợn", "hải sản", "bánh mì", "cà phê", "nước ngọt", "kitchen", "restaurant", "fruit", "vegetable", "essen", "trinken"]],
    ["home", ["ngôi nhà", "căn phòng", "phòng ngủ", "phòng bếp", "đồ nội thất", "cửa sổ", "bàn ghế", "giường ngủ", "quần áo", "giày dép", "chìa khóa", "đồng hồ", "furniture", "bedroom", "kitchen", "clothes", "wohnung", "zimmer"]],
    ["school-work", ["trường học", "học sinh", "sinh viên", "giáo viên", "lớp học", "bài tập", "đại học", "thư viện", "văn phòng", "công ty", "nhân viên", "nghề nghiệp", "bác sĩ", "kỹ sư", "student", "teacher", "university", "office", "schule", "arbeit"]],
    ["travel", ["giao thông", "phương tiện", "xe buýt", "xe đạp", "tàu hỏa", "máy bay", "sân bay", "nhà ga", "hỏi đường", "bản đồ", "du lịch", "khách sạn", "hộ chiếu", "airport", "station", "hotel", "ticket", "bahnhof", "reise"]],
    ["shopping", ["mua sắm", "tiền bạc", "giá cả", "cửa hàng", "siêu thị", "thanh toán", "giảm giá", "hóa đơn", "màu sắc", "màu đỏ", "màu xanh", "màu vàng", "màu trắng", "màu đen", "supermarket", "price", "money", "color", "kaufen", "farbe"]],
    ["health", ["cơ thể", "sức khỏe", "bệnh viện", "bệnh tật", "thuốc men", "đau đầu", "cảm cúm", "cảm xúc", "hạnh phúc", "buồn bã", "tức giận", "mệt mỏi", "hospital", "medicine", "healthy", "body", "gesundheit", "körper"]],
  ],
  2: [
    ["social", ["giao tiếp", "trò chuyện", "hẹn hò", "lời mời", "đồng nghiệp", "hàng xóm", "bữa tiệc", "quà tặng", "lịch sự", "gặp gỡ", "colleague", "neighbor", "invitation", "party", "einladen"]],
    ["hobbies", ["sở thích", "giải trí", "thể thao", "bóng đá", "bơi lội", "âm nhạc", "ca hát", "khiêu vũ", "điện ảnh", "nhiếp ảnh", "hội họa", "trò chơi", "câu lạc bộ", "hobby", "sport", "music", "cinema", "fußball"]],
    ["travel", ["du lịch", "chuyến đi", "hành lý", "hộ chiếu", "khách sạn", "đặt phòng", "bãi biển", "ngọn núi", "hòn đảo", "phong cảnh", "kỳ nghỉ", "chuyến bay", "vacation", "luggage", "passport", "flight", "urlaub"]],
    ["shopping", ["thời trang", "quần áo", "váy đầm", "áo khoác", "kích cỡ", "giảm giá", "hóa đơn", "tiền mặt", "thẻ tín dụng", "ngân hàng", "bưu điện", "dịch vụ", "fashion", "discount", "receipt", "bank", "rabatt"]],
    ["food", ["ẩm thực", "nấu nướng", "nấu ăn", "thực đơn", "nguyên liệu", "gia vị", "dinh dưỡng", "món súp", "hải sản", "rau quả", "hương vị", "recipe", "menu", "flavor", "spice", "kochen", "gericht"]],
    ["work", ["công việc", "văn phòng", "cuộc họp", "lịch hẹn", "giám đốc", "nhân viên", "khách hàng", "tiền lương", "hợp đồng", "dự án", "báo cáo", "nghỉ phép", "meeting", "salary", "project", "customer", "gehalt", "termin"]],
    ["health", ["sức khỏe", "bệnh viện", "bác sĩ", "y tá", "khám bệnh", "cảm cúm", "sốt cao", "đau bụng", "đơn thuốc", "nhà thuốc", "tập thể dục", "thói quen", "hospital", "fever", "cough", "pharmacy", "apotheke"]],
    ["nature", ["thiên nhiên", "động vật", "thực vật", "cây cối", "rừng cây", "dòng sông", "đại dương", "bầu trời", "ngôi sao", "mặt trăng", "không khí", "môi trường", "animal", "forest", "river", "ocean", "pflanze", "tier"]],
    ["tech", ["công nghệ", "máy tính", "điện thoại", "mạng internet", "tin nhắn", "ứng dụng", "mật khẩu", "màn hình", "phần mềm", "tải xuống", "email", "laptop", "password", "software", "screen", "handy"]],
    ["city", ["thành phố", "thị trấn", "ngôi làng", "tòa nhà", "căn hộ", "thuê nhà", "bảo tàng", "rạp chiếu phim", "nhà hát", "quảng trường", "công viên", "cây cầu", "apartment", "museum", "theater", "bridge", "stadt", "gebäude"]],
    ["education", ["giáo dục", "kiểm tra", "điểm số", "ôn tập", "từ vựng", "ngữ pháp", "phát âm", "từ điển", "bài giảng", "khóa học", "kỳ thi", "dictionary", "grammar", "exam", "homework", "prüfung", "wörterbuch"]],
  ],
  3: [
    ["career", ["nghề nghiệp", "phỏng vấn", "hồ sơ", "kinh nghiệm", "ứng tuyển", "doanh nghiệp", "thăng chức", "nhiệm vụ", "trách nhiệm", "hợp đồng", "tiền lương", "interview", "career", "resume", "recruit", "bewerbung"]],
    ["education", ["giáo dục", "đại học", "tốt nghiệp", "học bổng", "chuyên ngành", "nghiên cứu", "luận văn", "kiến thức", "phương pháp", "chứng chỉ", "scholarship", "graduate", "lecture", "certificate", "studium"]],
    ["tech-media", ["công nghệ", "kỹ thuật", "dữ liệu", "phần mềm", "thiết bị", "mạng xã hội", "tin tức", "báo chí", "quảng cáo", "truyền hình", "thông tin", "digital", "software", "journalism", "broadcast", "medien"]],
    ["economy", ["kinh tế", "tài chính", "tiết kiệm", "chi tiêu", "thu nhập", "thị trường", "khách hàng", "sản phẩm", "chất lượng", "thương hiệu", "đầu tư", "ngân sách", "economy", "finance", "budget", "consumer", "wirtschaft"]],
    ["culture", ["văn hóa", "truyền thống", "lễ hội", "lịch sử", "di sản", "phong tục", "tôn giáo", "tín ngưỡng", "kỷ niệm", "khám phá", "culture", "heritage", "tradition", "festival", "religion", "kultur"]],
    ["lifestyle", ["tâm lý", "căng thẳng", "áp lực", "cân bằng", "lối sống", "dinh dưỡng", "giấc ngủ", "bảo hiểm", "chữa trị", "phòng ngừa", "thư giãn", "stress", "lifestyle", "insurance", "therapy", "ernährung"]],
    ["environment", ["môi trường", "ô nhiễm", "rác thải", "tái chế", "khí hậu", "năng lượng", "thiên tai", "bão lụt", "hạn hán", "tài nguyên", "bảo vệ thiên nhiên", "pollution", "recycle", "climate", "disaster", "umwelt"]],
    ["society", ["xã hội", "cộng đồng", "pháp luật", "quy định", "quyền lợi", "nghĩa vụ", "an toàn", "dân số", "tình nguyện", "công dân", "chính phủ", "society", "citizen", "volunteer", "government", "gesellschaft"]],
    ["opinion", ["quan điểm", "ý kiến", "suy nghĩ", "tin tưởng", "nghi ngờ", "lo lắng", "thất vọng", "tự hào", "thuyết phục", "phản đối", "ủng hộ", "kết luận", "opinion", "persuade", "argument", "conclusion", "meinung"]],
    ["arts", ["nghệ thuật", "hội họa", "kiến trúc", "tác phẩm", "nhà văn", "tiểu thuyết", "thơ ca", "sân khấu", "đạo diễn", "diễn viên", "sáng tạo", "triển lãm", "architecture", "novel", "sculpture", "exhibition", "kunst"]],
  ],
  4: [
    ["business", ["kinh doanh", "quản trị", "quản lý", "doanh nghiệp", "thị trường", "cạnh tranh", "chiến lược", "lợi nhuận", "đầu tư", "thương mại", "xuất khẩu", "nhập khẩu", "khởi nghiệp", "tuyển dụng", "enterprise", "profit", "trade", "commerce", "unternehmen"]],
    ["science", ["khoa học", "thí nghiệm", "phát minh", "đổi mới", "kỹ thuật", "tự động hóa", "hệ thống", "thiết bị", "nghiên cứu", "khám phá", "phòng thí nghiệm", "vật lý", "hóa học", "toán học", "science", "experiment", "laboratory", "wissenschaft"]],
    ["society", ["xã hội", "đô thị hóa", "toàn cầu hóa", "di cư", "dân số", "thế hệ", "bình đẳng", "giàu nghèo", "phát triển", "quốc tế", "cộng đồng", "globalization", "migration", "equality", "poverty", "demographic"]],
    ["environment", ["bền vững", "sinh thái", "môi trường", "khí thải", "ô nhiễm", "tài nguyên", "năng lượng", "tái tạo", "bảo tồn", "khí hậu", "rừng nhiệt đới", "sustainable", "ecology", "emission", "renewable", "conservation"]],
    ["education", ["học thuật", "đào tạo", "giáo dục", "chuyên môn", "bằng cấp", "kỹ năng", "tư duy", "thành tích", "giảng viên", "học viện", "chương trình học", "academic", "curriculum", "qualification", "institute"]],
    ["health-psych", ["y tế", "tâm lý", "chẩn đoán", "điều trị", "phẫu thuật", "miễn dịch", "dịch bệnh", "phúc lợi", "chăm sóc", "nhận thức", "hành vi", "cảm xúc", "medical", "psychology", "diagnosis", "surgery", "medizin"]],
    ["media", ["truyền thông", "báo chí", "phóng viên", "biên tập", "dư luận", "quảng cáo", "khán giả", "độc giả", "xu hướng", "phát sóng", "xuất bản", "media", "reporter", "editor", "audience", "publish"]],
    ["law-policy", ["pháp luật", "chính sách", "tòa án", "thẩm phán", "tội phạm", "vi phạm", "hình phạt", "hiến pháp", "nhà nước", "cải cách", "luật sư", "court", "judge", "crime", "penalty", "constitution", "gericht"]],
    ["argument", ["phân tích", "chứng minh", "nguyên nhân", "hậu quả", "ảnh hưởng", "tác động", "so sánh", "ưu điểm", "nhược điểm", "giải pháp", "mục tiêu", "giả thuyết", "evidence", "consequence", "solution", "hypothesis"]],
  ],
  5: [
    ["macro-econ", ["lạm phát", "tăng trưởng", "ngân sách", "thuế", "tài chính", "đầu tư", "cổ phiếu", "kinh tế", "chính sách", "trợ cấp", "khủng hoảng", "ngân hàng", "inflation", "fiscal", "monetary", "recession", "capital", "tariff"]],
    ["deep-sci", ["tế bào", "phân tử", "thuật toán", "trí tuệ nhân tạo", "vũ trụ", "vật lý", "hóa học", "sinh học", "lượng tử", "thần kinh", "di truyền", "thiên văn", "molecule", "quantum", "physics", "chemistry", "biology", "astronomy"]],
    ["politics", ["chính trị", "ngoại giao", "hiệp định", "chủ quyền", "dân chủ", "nghị viện", "bầu cử", "xung đột", "hòa bình", "nhân quyền", "trừng phạt", "quân đội", "politics", "diplomacy", "treaty", "democracy", "parliament", "election"]],
    ["philosophy", ["triết học", "đạo đức", "nhận thức", "ý thức", "phản biện", "nghịch lý", "bản chất", "tư tưởng", "định kiến", "luận lý", "tôn giáo", "philosophy", "ethics", "morality", "paradox", "ideology", "prejudice"]],
    ["literature", ["văn học", "thẩm mỹ", "biểu tượng", "ẩn dụ", "phê bình", "di sản", "kịch nghệ", "hài kịch", "bi kịch", "tác giả", "thi ca", "literature", "aesthetic", "metaphor", "tragedy", "narrative", "poetry"]],
    ["ecology", ["sinh thái", "đa dạng sinh học", "tuyệt chủng", "khí hậu", "hiệu ứng nhà kính", "băng tan", "năng lượng tái tạo", "bền vững", "môi trường", "biodiversity", "extinction", "ecosystem", "deforestation"]],
    ["leadership", ["lãnh đạo", "đàm phán", "thỏa hiệp", "chiến lược", "điều phối", "giám sát", "tối ưu", "hiệu suất", "tổ chức", "cơ cấu", "ủy quyền", "leadership", "negotiate", "compromise", "hierarchy", "efficiency"]],
    ["discourse", ["bình luận", "xã luận", "dư luận", "tuyên truyền", "kiểm duyệt", "minh bạch", "tranh luận", "báo chí", "truyền thông", "editorial", "propaganda", "censorship", "controversy", "debate"]],
  ],
  6: [
    ["research", ["nghiên cứu", "học thuyết", "thực nghiệm", "luận cứ", "phương pháp luận", "khái niệm", "học thuật", "khoa học", "giả thuyết", "empirical", "paradigm", "methodology", "theoretical", "scrutiny"]],
    ["finance-gov", ["kinh tế", "tài chính", "độc quyền", "thị trường", "đầu cơ", "cổ tức", "ngân hàng", "doanh nghiệp", "thương mại", "thuế quan", "monopoly", "liquidity", "arbitrage", "tariff", "conglomerate"]],
    ["law-pol", ["pháp lý", "hiến pháp", "tư pháp", "lập pháp", "hành pháp", "chính trị", "chủ quyền", "chế độ", "tòa án", "luật pháp", "jurisdiction", "statute", "judiciary", "sovereign", "bureaucracy"]],
    ["mind-ethics", ["triết học", "đạo đức", "tâm lý học", "nhận thức", "siêu hình", "hiện sinh", "tư duy", "nhân sinh", "luân lý", "epistemology", "altruism", "cognitive", "existential", "ethos"]],
    ["rhetoric", ["thành ngữ", "ẩn dụ", "tu từ", "châm biếm", "văn chương", "biểu đạt", "sắc thái", "ngôn từ", "văn học", "rhetoric", "irony", "satire", "eloquent", "idiom", "allegory"]],
    ["frontier-tech", ["y học", "sinh học", "di truyền", "thần kinh", "công nghệ", "vũ trụ", "nguyên tử", "năng lượng", "hóa học", "vật lý", "pathogen", "genome", "neuroscience", "nanotech", "isotope", "catalyst"]],
  ],
};

export function classifyTopicForTier(item, tier) {
  const safeTier = Math.min(6, Math.max(1, tier));
  const rawWord = (item.word || "").toLowerCase();
  const blob = normText(`${item.word} ${item.meaningVi} ${item.meaningTarget || ""}`);
  const pos = (item.partOfSpeech || "").toLowerCase();

  if (safeTier === 1 && (pos.includes("pronoun") || pos.includes("đại từ") || pos.includes("代词") || pos.includes("대명사"))) {
    return "pronouns";
  }
  if ((safeTier === 1 || safeTier === 3) && (pos.includes("preposition") || pos.includes("conjunction") || pos.includes("giới từ") || pos.includes("liên từ"))) {
    return "grammar-words";
  }

  const rules = TIER_RULES[safeTier] || TIER_RULES[6];
  for (const [slug, phrases] of rules) {
    if (hitAny(blob, rawWord, phrases)) return slug;
  }

  if (pos.includes("verb") || pos.includes("động từ") || pos.includes("动词") || pos.includes("동사")) {
    return "verbs";
  }
  if (pos.includes("adj") || pos.includes("adv") || pos.includes("tính từ") || pos.includes("trạng từ") || pos.includes("形容词") || pos.includes("형용사")) {
    return "adjectives";
  }
  return "core-extra";
}

export function classifyIeltsTopic(item) {
  const blob = normText(`${item.word} ${item.meaningVi}`);
  const raw = (item.word || "").toLowerCase();
  if (hitAny(blob, raw, ["môi trường", "khí hậu", "rừng", "sinh thái", "năng lượng", "ô nhiễm", "tái chế", "thiên nhiên", "động vật", "nước biển", "climate", "carbon", "forest", "ecology", "solar", "pollut"])) return "ielts-env";
  if (hitAny(blob, raw, ["giáo dục", "đại học", "nghiên cứu", "học thuật", "sinh viên", "giảng dạy", "kiến thức", "thí nghiệm", "luận văn", "sư phạm", "school", "study", "academ", "educat", "research", "scholar"])) return "ielts-edu";
  if (hitAny(blob, raw, ["công nghệ", "kỹ thuật", "máy tính", "dữ liệu", "phần mềm", "tự động", "mạng", "điện tử", "phát minh", "thiết bị", "digital", "cyber", "tech", "robot", "network", "innovat"])) return "ielts-tech";
  if (hitAny(blob, raw, ["sức khỏe", "y tế", "y học", "bệnh", "bệnh viện", "dược", "điều trị", "chẩn đoán", "dân số", "xã hội", "cộng đồng", "đô thị", "tâm lý", "dinh dưỡng", "phúc lợi", "bất bình đẳng", "health", "medic", "urban", "social", "mental", "public", "disease", "clinic"])) return "ielts-soc";
  if (hitAny(blob, raw, ["kinh tế", "tài chính", "chính phủ", "thuế", "ngân sách", "thương mại", "đầu tư", "luật pháp", "chính sách", "lạm phát", "trợ cấp", "econom", "govern", "tax", "policy", "law", "market", "trade"])) return "ielts-econ";
  return "ielts-acad";
}

export function classifyToeicTopic(item) {
  const blob = normText(`${item.word} ${item.meaningVi}`);
  const raw = (item.word || "").toLowerCase();
  if (hitAny(blob, raw, ["hợp đồng", "đàm phán", "thỏa thuận", "điều khoản", "pháp lý", "bảo hành", "gia hạn", "cam kết", "ký kết", "contract", "agree", "legal", "negoti", "clause", "warranty"])) return "toeic-contract";
  if (hitAny(blob, raw, ["tài chính", "kế toán", "hóa đơn", "ngân sách", "doanh thu", "lợi nhuận", "thuế", "chi phí", "kiểm toán", "hoàn tiền", "ngân hàng", "đầu tư", "finance", "budget", "invoice", "revenue", "profit", "audit", "tax", "bank", "cost", "fund"])) return "toeic-finance";
  if (hitAny(blob, raw, ["nhân sự", "tuyển dụng", "ứng viên", "nhân viên", "tiền lương", "thử việc", "phỏng vấn", "nghỉ phép", "đào tạo", "quản lý", "giám đốc", "thăng chức", "recruit", "staff", "employ", "salary", "hire", "train", "manager", "interview"])) return "toeic-hr";
  return "toeic-ops";
}
