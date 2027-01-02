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
    ["research", ["nghiên cứu", "học thuyết", "thực nghiệm", "luận cứ", "phương pháp", "khái niệm", "học thuật", "khoa học", "giả thuyết", "phân tích", "chứng minh", "lý thuyết", "giáo dục", "đại học", "học viện", "kiến thức", "tư liệu", "thư viện", "empirical", "paradigm", "methodology", "theoretical", "scrutiny", "学", "研", "论", "教", "书", "考", "试", "知", "识"]],
    ["finance-gov", ["kinh tế", "tài chính", "độc quyền", "thị trường", "đầu cơ", "cổ tức", "ngân hàng", "doanh nghiệp", "thương mại", "thuế", "tiền", "vốn", "giá", "bán", "mua", "lợi nhuận", "sản xuất", "công nghiệp", "nông nghiệp", "hàng hóa", "tài sản", "monopoly", "liquidity", "arbitrage", "tariff", "conglomerate", "财", "经", "商", "货", "银", "税", "资", "价", "产", "业", "市", "买", "卖", "贸"]],
    ["law-pol", ["pháp lý", "pháp luật", "hiến pháp", "tư pháp", "lập pháp", "hành pháp", "chính trị", "chủ quyền", "chế độ", "tòa án", "luật", "chính phủ", "nhà nước", "quân sự", "quốc gia", "ngoại giao", "bầu cử", "tội phạm", "quyền", "quản lý", "cơ quan", "jurisdiction", "statute", "judiciary", "sovereign", "bureaucracy", "法", "政", "国", "军", "官", "权", "案", "罪", "律", "治", "党", "民", "制"]],
    ["mind-ethics", ["triết học", "đạo đức", "tâm lý", "nhận thức", "siêu hình", "hiện sinh", "tư duy", "nhân sinh", "luân lý", "cảm xúc", "tính cách", "tinh thần", "suy nghĩ", "tình cảm", "vui", "buồn", "giận", "sợ", "lo lắng", "yêu", "ghét", "tôn giáo", "epistemology", "altruism", "cognitive", "existential", "ethos", "心", "情", "思", "想", "意", "志", "德", "礼", "神", "感", "爱", "恨", "怒", "喜", "悲", "念"]],
    ["rhetoric", ["thành ngữ", "ẩn dụ", "tu từ", "châm biếm", "văn chương", "biểu đạt", "sắc thái", "ngôn từ", "văn học", "thơ", "nhạc", "hội họa", "nghệ thuật", "kiến trúc", "lịch sử", "văn hóa", "truyền thống", "phong tục", "sân khấu", "điện ảnh", "rhetoric", "irony", "satire", "eloquent", "idiom", "allegory", "文", "诗", "画", "乐", "艺", "语", "言", "辞", "史", "剧", "歌", "舞", "影", "声", "音"]],
    ["frontier-tech", ["y học", "y tế", "bệnh", "thuốc", "sinh học", "di truyền", "thần kinh", "công nghệ", "kỹ thuật", "máy móc", "điện", "vũ trụ", "nguyên tử", "năng lượng", "hóa học", "vật lý", "toán học", "thiên nhiên", "động vật", "thực vật", "cây", "hoa", "chim", "cá", "núi", "sông", "biển", "thời tiết", "pathogen", "genome", "neuroscience", "nanotech", "isotope", "catalyst", "医", "病", "药", "电", "机", "科", "技", "光", "热", "水", "火", "风", "山", "海", "木", "花", "草", "虫", "鱼", "鸟", "星"]],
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

export function classifyThptTopic(item) {
  const blob = normText(`${item.word} ${item.meaningVi}`);
  const raw = (item.word || "").toLowerCase();
  if (hitAny(blob, raw, ["giáo dục", "học tập", "trường", "đại học", "thi cử", "kiến thức", "bài học", "nghiên cứu", "từ vựng", "ngữ pháp", "kỹ năng", "chứng chỉ", "thư viện", "sinh viên", "học sinh", "giáo viên", "school", "educat", "study", "exam", "student", "learn"])) return "thpt-edu";
  if (hitAny(blob, raw, ["môi trường", "thiên nhiên", "khí hậu", "rừng", "biển", "sông", "núi", "động vật", "thực vật", "cây", "hoa", "năng lượng", "ô nhiễm", "tái chế", "bảo tồn", "thời tiết", "bão", "lũ", "earth", "nature", "forest", "climate", "animal", "plant", "pollut"])) return "thpt-env";
  if (hitAny(blob, raw, ["công nghệ", "máy tính", "khoa học", "kỹ thuật", "điện tử", "phần mềm", "dữ liệu", "mạng", "thiết bị", "phát minh", "vũ trụ", "tự động", "robot", "internet", "tech", "science", "computer", "digital", "machine", "invent"])) return "thpt-tech";
  if (hitAny(blob, raw, ["xã hội", "cộng đồng", "gia đình", "tình nguyện", "bình đẳng", "pháp luật", "chính phủ", "kinh tế", "nghề nghiệp", "công việc", "sức khỏe", "bệnh", "y tế", "bảo hiểm", "giao thông", "đô thị", "society", "community", "family", "health", "career", "traffic"])) return "thpt-soc";
  if (hitAny(blob, raw, ["văn hóa", "lịch sử", "di sản", "lễ hội", "truyền thống", "nghệ thuật", "âm nhạc", "điện ảnh", "du lịch", "thể thao", "ẩm thực", "kiến trúc", "văn học", "sách", "báo", "culture", "history", "heritage", "art", "music", "travel", "sport"])) return "thpt-culture";
  return "thpt-life";
}

export function classifySpecEnTopic(item) {
  const blob = normText(`${item.word} ${item.meaningVi}`);
  const raw = (item.word || "").toLowerCase();
  if (hitAny(blob, raw, ["y học", "y tế", "bệnh", "thuốc", "phẫu thuật", "bác sĩ", "vi khuẩn", "vi rút", "tế bào", "máu", "tim", "phổi", "não", "thần kinh", "xương", "da", "miễn dịch", "chẩn đoán", "điều trị", "triệu chứng", "dược", "dinh dưỡng", "giải phẫu", "medic", "clinic", "surg", "diseas", "infect", "cardio", "neuro", "pharm", "therap", "diagnos", "organ", "blood", "bone"])) return "spec-med";
  if (hitAny(blob, raw, ["máy tính", "phần mềm", "lập trình", "mạng", "dữ liệu", "điện tử", "kỹ thuật", "mạch", "thuật toán", "tự động", "cơ khí", "động cơ", "năng lượng", "điện", "tín hiệu", "vệ tinh", "công nghệ", "hệ thống", "thiết bị", "comput", "softwar", "electr", "mechan", "engin", "algorith", "digit", "circuit", "sensor", "micro", "cyber"])) return "spec-tech";
  if (hitAny(blob, raw, ["kinh tế", "tài chính", "ngân hàng", "cổ phiếu", "thương mại", "thuế", "đầu tư", "lợi nhuận", "lạm phát", "thị trường", "xuất khẩu", "nhập khẩu", "kế toán", "doanh nghiệp", "tiền tệ", "vốn", "tín dụng", "bảo hiểm", "cạnh tranh", "độc quyền", "econom", "financ", "fiscal", "monet", "market", "tariff", "capital", "invest", "credit", "bank"])) return "spec-econ";
  if (hitAny(blob, raw, ["pháp luật", "luật", "tòa án", "thẩm phán", "tội phạm", "hiến pháp", "chính trị", "chính phủ", "ngoại giao", "nghị viện", "hiệp ước", "quyền", "bầu cử", "quân sự", "chiến tranh", "hành chính", "tư pháp", "bản án", "kiện", "legal", "law", "court", "judic", "statut", "constitut", "politic", "diplom", "treaty", "crime", "milit"])) return "spec-law";
  if (hitAny(blob, raw, ["vật lý", "hóa học", "sinh học", "toán học", "thiên văn", "địa chất", "nguyên tử", "phân tử", "hạt nhân", "quang học", "trọng lực", "phản ứng", "axit", "kim loại", "khoáng", "địa lý", "khí quyển", "hành tinh", "tiến hóa", "di truyền", "thực vật", "động vật", "physic", "chem", "biolog", "math", "astron", "geolog", "atom", "molecul", "genet", "acid", "mineral"])) return "spec-sci";
  return "spec-arts";
}

export function classifyExtEnTopic(item) {
  const blob = normText(`${item.word} ${item.meaningVi}`);
  const raw = (item.word || "").toLowerCase();
  if (hitAny(blob, raw, ["công việc", "kinh doanh", "văn phòng", "quản lý", "dự án", "tổ chức", "sản xuất", "công nghiệp", "nghề", "lương", "lãnh đạo", "kế hoạch", "hiệu quả", "work", "manage", "business", "office", "industr", "career"])) return "ext-work";
  if (hitAny(blob, raw, ["du lịch", "tàu", "xe", "biển", "núi", "đường", "khách sạn", "thành phố", "quốc gia", "bản đồ", "hành trình", "cảng", "sân bay", "nhà", "kiến trúc", "phòng", "travel", "voyage", "journey", "ship", "road", "city", "hotel", "house"])) return "ext-travel";
  if (hitAny(blob, raw, ["báo chí", "truyền thông", "tin tức", "sách", "viết", "văn học", "thơ", "nhạc", "phim", "sân khấu", "hội họa", "nghệ thuật", "ngôn ngữ", "lời nói", "diễn thuyết", "press", "news", "write", "novel", "music", "film", "art", "speech"])) return "ext-media";
  if (hitAny(blob, raw, ["thiên nhiên", "cây", "hoa", "rừng", "chim", "cá", "thú", "động vật", "thời tiết", "mưa", "gió", "biển", "đất", "đá", "nước", "lửa", "ánh sáng", "mùa", "nature", "tree", "bird", "fish", "weather", "rain", "wind", "river", "soil"])) return "ext-nature";
  if (hitAny(blob, raw, ["tâm lý", "cảm xúc", "suy nghĩ", "tư duy", "tính cách", "đạo đức", "niềm tin", "hy vọng", "lo lắng", "vui", "buồn", "giận", "sợ", "yêu", "ghét", "thông minh", "dũng cảm", "kiên nhẫn", "mind", "feel", "emotion", "thought", "moral", "spirit", "character"])) return "ext-mind";
  return "ext-daily";
}

export function classifyZhBizTopic(item) {
  const blob = normText(`${item.word} ${item.meaningVi}`);
  const raw = item.word || "";
  if (hitAny(blob, raw, ["xuất khẩu", "nhập khẩu", "hải quan", "vận chuyển", "giao hàng", "hợp đồng", "đàm phán", "thương mại", "đơn hàng", "kho hàng", "cảng", "đại lý", "mậu dịch", "贸易", "出口", "进口", "合同", "海关", "物流", "货物", "订单", "谈判", "商"])) return "zh-biz-trade";
  if (hitAny(blob, raw, ["tài chính", "ngân hàng", "thuế", "lợi nhuận", "đầu tư", "cổ phiếu", "tiền tệ", "kế toán", "hóa đơn", "ngân sách", "vốn", "tín dụng", "tỷ giá", "thanh toán", "chi phí", "doanh thu", "lãi suất", "财", "税", "银", "股", "资", "账", "款", "币", "贷", "汇", "利", "费", "价"])) return "zh-biz-fin";
  if (hitAny(blob, raw, ["tiếp thị", "quảng cáo", "thương hiệu", "khách hàng", "thị trường", "bán hàng", "tiêu dùng", "cạnh tranh", "dịch vụ", "khuyến mãi", "sản phẩm", "chất lượng", "销", "市场", "品牌", "广告", "客户", "消费", "产品", "服务", "竞争", "零售"])) return "zh-biz-mkt";
  return "zh-biz-office";
}

export function classifyZhSpecTopic(item) {
  const blob = normText(`${item.word} ${item.meaningVi}`);
  const raw = item.word || "";
  if (hitAny(blob, raw, ["y học", "y tế", "bệnh", "thuốc", "bác sĩ", "phẫu thuật", "tế bào", "máu", "tim", "phổi", "não", "thần kinh", "xương", "gan", "dạ dày", "viêm", "nhiễm", "triệu chứng", "dinh dưỡng", "đông y", "医", "病", "药", "症", "诊", "血", "肺", "胃", "肝", "脑", "骨", "毒", "菌", "癌"])) return "zh-spec-med";
  if (hitAny(blob, raw, ["pháp luật", "luật", "tòa án", "thẩm phán", "tội phạm", "hiến pháp", "chính trị", "chính phủ", "ngoại giao", "quyền lợi", "nghĩa vụ", "hành chính", "quân sự", "kiện", "hình phạt", "法", "律", "案", "罪", "政", "权", "军", "诉", "审", "判", "刑", "警"])) return "zh-spec-law";
  if (hitAny(blob, raw, ["văn hóa", "lịch sử", "triết học", "văn học", "thơ", "nhạc", "hội họa", "thư pháp", "kiến trúc", "tôn giáo", "phong tục", "di sản", "nghệ thuật", "kịch", "cổ đại", "triều đại", "文", "史", "诗", "画", "乐", "艺", "剧", "寺", "礼", "俗", "古", "哲", "教"])) return "zh-spec-cult";
  return "zh-spec-tech";
}

export function classifyZhNewsTopic(item) {
  const blob = normText(`${item.word} ${item.meaningVi}`);
  const raw = item.word || "";
  if (hitAny(blob, raw, ["kinh tế", "tài chính", "thị trường", "doanh nghiệp", "sản xuất", "công nghiệp", "nông nghiệp", "đầu tư", "tăng trưởng", "giá cả", "thu nhập", "thương mại", "经", "产", "业", "贸", "资", "市", "农", "工", "企", "财"])) return "zh-news-econ";
  if (hitAny(blob, raw, ["quốc tế", "thế giới", "ngoại giao", "hợp tác", "toàn cầu", "hòa bình", "chiến tranh", "khu vực", "biên giới", "hội nghị", "hiệp định", "liên hợp", "国", "际", "世", "界", "外", "交", "球", "和", "战", "盟", "洲"])) return "zh-news-world";
  if (hitAny(blob, raw, ["xã hội", "cộng đồng", "dân số", "giáo dục", "môi trường", "giao thông", "đô thị", "an ninh", "phúc lợi", "cải cách", "chính sách", "phát triển", "dư luận", "báo chí", "社", "民", "教", "环", "城", "改", "革", "策", "展", "保", "安", "媒"])) return "zh-news-soc";
  return "zh-news-life";
}

export function classifyZhIdiomTopic(item) {
  const blob = normText(`${item.word} ${item.meaningVi}`);
  const raw = item.word || "";
  if (hitAny(blob, raw, ["học", "nỗ lực", "kiên trì", "siêng", "cần cù", "rèn luyện", "thành công", "tiến bộ", "quyết tâm", "ý chí", "chăm chỉ", "cố gắng", "phấn đấu", "学", "勤", "苦", "志", "功", "进", "恒", "励", "力"])) return "zh-id-effort";
  if (hitAny(blob, raw, ["trí tuệ", "mưu", "kế", "thông minh", "sáng suốt", "hiểu biết", "suy nghĩ", "tài năng", "chiến lược", "bài học", "đạo lý", "khôn ngoan", "智", "谋", "计", "明", "悟", "才", "思", "道", "理", "策", "知"])) return "zh-id-wisdom";
  if (hitAny(blob, raw, ["núi", "sông", "biển", "hoa", "cây", "gió", "mưa", "mây", "trời", "đất", "xuân", "thu", "chim", "rồng", "hổ", "ngựa", "cá", "cảnh", "đẹp", "山", "水", "风", "雨", "花", "云", "天", "地", "春", "秋", "龙", "虎", "马", "鸟", "海"])) return "zh-id-nature";
  return "zh-id-life";
}
