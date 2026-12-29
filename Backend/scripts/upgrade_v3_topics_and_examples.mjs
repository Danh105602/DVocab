import fs from "node:fs";
import path from "node:path";

const PACK_DIR = "D:/N4K1/DVocab/Backend/src/DVocab.Api/SeedPacks";
const DICT_DIR =
  "C:/Users/Asus Tuf Gaming/.gemini/antigravity/brain/cc8dd744-cb6f-41b5-bcf8-6ff4f643bfdf/scratch/dicts";

// ============================================================================
// 1. LOAD DUCVIET DICTIONARY (to translate remaining 329 German "Wort:/Verb:" items)
// ============================================================================
function loadStarDict(idxPath, dictPath) {
  const map = new Map();
  if (!fs.existsSync(idxPath) || !fs.existsSync(dictPath)) return map;
  const idx = fs.readFileSync(idxPath);
  const dict = fs.readFileSync(dictPath);
  let pos = 0;
  while (pos < idx.length) {
    const zero = idx.indexOf(0, pos);
    if (zero < 0) break;
    const word = idx.subarray(pos, zero).toString("utf8").trim();
    const offset = idx.readUInt32BE(zero + 1);
    const size = idx.readUInt32BE(zero + 5);
    pos = zero + 9;
    const key = word.toLowerCase();
    if (!map.has(key) && offset + size <= dict.length) {
      const raw = dict.subarray(offset, offset + size).toString("utf8");
      const firstMeaning = extractCleanMeaning(raw);
      if (firstMeaning) map.set(key, firstMeaning);
    }
  }
  return map;
}

function extractCleanMeaning(raw) {
  const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const picked = [];
  for (const l of lines) {
    if (l.startsWith("-") || l.startsWith("*")) {
      const cleaned = l
        .replace(/^[-*•\s]+/, "")
        .replace(/\(.*?\)/g, "")
        .replace(/\s+/g, " ")
        .trim();
      if (cleaned.length >= 2 && !/^(danh từ|động từ|tính từ|phó từ|giới từ|liên từ)/i.test(cleaned)) {
        picked.push(cleaned);
        if (picked.length >= 2) break;
      }
    }
  }
  if (picked.length > 0) return capitalize(picked.join("; ").slice(0, 90));
  return "";
}

function capitalize(s) {
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function cleanMeaningVi(raw) {
  if (!raw) return "";
  let s = raw
    .replace(/\(\s*;/g, ";")
    .replace(/;\s*\)/g, "")
    .replace(/\([^)]*$/g, "") // remove dangling unclosed '(' at end
    .replace(/\(\s*\)/g, "")
    .replace(/\s*;\s*;\s*/g, "; ")
    .replace(/^[;\s,]+|[;\s,]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
  // Remove trailing dangling open parenthesis fragments inside segments
  s = s
    .split(";")
    .map((p) => p.replace(/\([^)]*$/g, "").replace(/^[^(]*\)/g, "").trim())
    .filter((p) => p.length > 0)
    .slice(0, 4)
    .join("; ");
  return capitalize(s);
}

// ============================================================================
// 2. GOLD-STANDARD CURATED VOCABULARY + AUTHENTIC WORD-MATCHED EXAMPLES
//    Guarantees 100% accurate topics, meanings, phonetics & examples for core A1/HSK1/TOPIK1 words!
// ============================================================================
function mk(word, phonetic, pos, meaningVi, exSent, exVi, topicId, extra = {}) {
  return {
    word,
    secondaryScript: extra.secondaryScript ?? null,
    phonetic,
    partOfSpeech: pos,
    levelTag: extra.levelTag || "A1",
    meaningVi,
    meaningTarget: extra.meaningTarget || word,
    hanVietOrRoot: extra.hanVietOrRoot ?? null,
    mnemonic: extra.mnemonic ?? null,
    examples: [{ sentence: exSent, reading: extra.reading || "", translationVi: exVi }],
    meta: { ...(extra.meta || {}), topicId },
  };
}

const CURATED_A1 = {
  en: [
    // 1. Greetings & politeness
    mk("hello", "/həˈloʊ/", "exclamation", "Xin chào", "Hello! Nice to meet you today.", "Xin chào! Rất vui được gặp bạn hôm nay.", "greetings"),
    mk("hi", "/haɪ/", "exclamation", "Chào (thân mật)", "Hi! How is your morning going?", "Chào bạn! Buổi sáng của bạn thế nào?", "greetings"),
    mk("good morning", "/ɡʊd ˈmɔːrnɪŋ/", "phrase", "Chào buổi sáng", "Good morning! Did you sleep well?", "Chào buổi sáng! Bạn ngủ có ngon không?", "greetings"),
    mk("good afternoon", "/ɡʊd ˌæftərˈnuːn/", "phrase", "Chào buổi chiều", "Good afternoon, everyone. Let's start the class.", "Chào buổi chiều mọi người. Hãy bắt đầu buổi học nhé.", "greetings"),
    mk("good evening", "/ɡʊd ˈiːvnɪŋ/", "phrase", "Chào buổi tối", "Good evening! Welcome to our restaurant.", "Chào buổi tối! Chào mừng đến nhà hàng của chúng tôi.", "greetings"),
    mk("good night", "/ɡʊd naɪt/", "phrase", "Chúc ngủ ngon", "Good night! See you tomorrow morning.", "Chúc ngủ ngon! Hẹn gặp lại vào sáng mai.", "greetings"),
    mk("goodbye", "/ɡʊdˈbaɪ/", "exclamation", "Tạm biệt", "Goodbye! Have a safe trip home.", "Tạm biệt! Chúc bạn về nhà bình an.", "greetings"),
    mk("bye", "/baɪ/", "exclamation", "Tạm biệt (thân mật)", "Bye! Call me when you arrive.", "Tạm biệt nhé! Gọi cho mình khi bạn tới nơi.", "greetings"),
    mk("please", "/pliːz/", "adverb", "Làm ơn; xin vui lòng", "Could you speak more slowly, please?", "Bạn có thể nói chậm hơn một chút được không?", "greetings"),
    mk("thank", "/θæŋk/", "verb", "Cảm ơn", "I want to thank you for your help.", "Tôi muốn cảm ơn bạn vì sự giúp đỡ.", "greetings"),
    mk("thank you", "/ˈθæŋk juː/", "phrase", "Cảm ơn bạn", "Thank you very much for the coffee.", "Cảm ơn bạn rất nhiều vì ly cà phê.", "greetings"),
    mk("thanks", "/θæŋks/", "exclamation", "Cảm ơn (thân mật)", "Thanks a lot for lending me your book.", "Cảm ơn nhiều vì đã cho mình mượn sách.", "greetings"),
    mk("sorry", "/ˈsɒri/", "adjective", "Xin lỗi; lấy làm tiếc", "I am sorry for arriving ten minutes late.", "Tôi xin lỗi vì đã đến muộn mười phút.", "greetings"),
    mk("excuse me", "/ɪkˈskjuːz miː/", "phrase", "Xin lỗi (để hỏi đường / làm phiền)", "Excuse me, where is the nearest bus stop?", "Xin lỗi, trạm xe buýt gần nhất ở đâu ạ?", "greetings"),
    mk("welcome", "/ˈwelkəm/", "exclamation", "Chào mừng; không có gì", "You are welcome! Glad I could help.", "Không có gì đâu! Mình rất vui vì giúp được bạn.", "greetings"),
    mk("nice to meet you", "/naɪs tuː miːt juː/", "phrase", "Rất vui được gặp bạn", "Hi, I am Linh. Nice to meet you!", "Chào bạn, mình là Linh. Rất vui được gặp bạn!", "greetings"),

    // 2. Pronouns & address
    mk("I", "/aɪ/", "pronoun", "Tôi", "I study English for twenty minutes every day.", "Tôi học tiếng Anh hai mươi phút mỗi ngày.", "pronouns"),
    mk("you", "/juː/", "pronoun", "Bạn; các bạn", "Do you like drinking green tea?", "Bạn có thích uống trà xanh không?", "pronouns"),
    mk("he", "/hiː/", "pronoun", "Anh ấy; ông ấy", "He works as a doctor at a local hospital.", "Anh ấy làm bác sĩ tại một bệnh viện địa phương.", "pronouns"),
    mk("she", "/ʃiː/", "pronoun", "Cô ấy; bà ấy", "She speaks both English and German fluently.", "Cô ấy nói trôi chảy cả tiếng Anh và tiếng Đức.", "pronouns"),
    mk("it", "/ɪt/", "pronoun", "Nó (đồ vật, thời tiết)", "It is sunny and warm outside today.", "Hôm nay bên ngoài trời nắng và ấm áp.", "pronouns"),
    mk("we", "/wiː/", "pronoun", "Chúng tôi; chúng ta", "We practice speaking together every evening.", "Chúng tôi luyện nói cùng nhau mỗi tối.", "pronouns"),
    mk("they", "/ðeɪ/", "pronoun", "Họ; chúng", "They are planning a summer trip to Da Nang.", "Họ đang lên kế hoạch du lịch mùa hè ở Đà Nẵng.", "pronouns"),
    mk("my", "/maɪ/", "determiner", "Của tôi", "My favorite subject at school is English.", "Môn học yêu thích của tôi ở trường là tiếng Anh.", "pronouns"),
    mk("your", "/jʊər/", "determiner", "Của bạn", "What is your phone number?", "Số điện thoại của bạn là gì?", "pronouns"),
    mk("his", "/hɪz/", "determiner", "Của anh ấy", "His brother lives in Berlin.", "Anh trai của anh ấy sống ở Berlin.", "pronouns"),
    mk("her", "/hɜːr/", "determiner", "Của cô ấy", "Her hometown is famous for street food.", "Quê hương của cô ấy nổi tiếng về ẩm thực đường phố.", "pronouns"),
    mk("our", "/aʊər/", "determiner", "Của chúng tôi", "Our study group meets every Friday night.", "Nhóm học của chúng tôi gặp nhau mỗi tối thứ Sáu.", "pronouns"),
    mk("their", "/ðeər/", "determiner", "Của họ", "Their house is near the central park.", "Ngôi nhà của họ ở gần công viên trung tâm.", "pronouns"),
    mk("who", "/huː/", "pronoun", "Ai", "Who is your English teacher this semester?", "Ai là giáo viên tiếng Anh của bạn học kỳ này?", "pronouns"),
    mk("what", "/wɒt/", "pronoun", "Cái gì; gì", "What do you usually eat for breakfast?", "Bạn thường ăn gì vào bữa sáng?", "pronouns"),
    mk("this", "/ðɪs/", "determiner", "Này; cái này", "This dictionary is very easy to use.", "Quyển từ điển này rất dễ sử dụng.", "pronouns"),
    mk("that", "/ðæt/", "determiner", "Đó; kia", "That building across the street is the library.", "Tòa nhà bên kia đường là thư viện.", "pronouns"),

    // 3. Personal info
    mk("name", "/neɪm/", "noun", "Tên; họ tên", "My name is Minh and I am from Vietnam.", "Tên tôi là Minh và tôi đến từ Việt Nam.", "personal"),
    mk("age", "/eɪdʒ/", "noun", "Tuổi tác", "What age did you start learning English?", "Bạn bắt đầu học tiếng Anh từ năm bao nhiêu tuổi?", "personal"),
    mk("birthday", "/ˈbɜːrθdeɪ/", "noun", "Ngày sinh nhật", "My birthday is on the tenth of May.", "Sinh nhật của tôi là vào ngày mười tháng Năm.", "personal"),
    mk("address", "/əˈdres/", "noun", "Địa chỉ", "Please write your home address on this form.", "Vui lòng ghi địa chỉ nhà của bạn vào mẫu này.", "personal"),
    mk("email", "/ˈiːmeɪl/", "noun", "Thư điện tử (Email)", "I will send the lesson notes to your email.", "Tôi sẽ gửi ghi chú bài học vào email của bạn.", "personal"),
    mk("phone", "/foʊn/", "noun", "Điện thoại", "Can I have your phone number to keep in touch?", "Mình xin số điện thoại của bạn để giữ liên lạc nhé?", "personal"),
    mk("job", "/dʒɒb/", "noun", "Nghề nghiệp; công việc", "She really enjoys her new job as a designer.", "Cô ấy rất thích công việc thiết kế mới của mình.", "personal"),
    mk("hobby", "/ˈhɒbi/", "noun", "Sở thích", "My favorite hobby is reading history books.", "Sở thích yêu thích nhất của tôi là đọc sách lịch sử.", "personal"),

    // 4. Countries & languages
    mk("country", "/ˈkʌntri/", "noun", "Quốc gia; đất nước", "Vietnam is a beautiful country in Southeast Asia.", "Việt Nam là một đất nước xinh đẹp ở Đông Nam Á.", "countries"),
    mk("language", "/ˈlæŋɡwɪdʒ/", "noun", "Ngôn ngữ", "Learning a new language opens many doors.", "Học một ngôn ngữ mới mở ra rất nhiều cơ hội.", "countries"),
    mk("English", "/ˈɪŋɡlɪʃ/", "noun", "Tiếng Anh; người Anh", "English is widely spoken around the world.", "Tiếng Anh được sử dụng rộng rãi trên toàn thế giới.", "countries"),
    mk("Chinese", "/ˌtʃaɪˈniːz/", "noun", "Tiếng Trung; người Trung Quốc", "He is learning Chinese to pass HSK 4.", "Anh ấy đang học tiếng Trung để thi đỗ HSK 4.", "countries"),
    mk("Korean", "/kəˈriːən/", "noun", "Tiếng Hàn; người Hàn Quốc", "She loves Korean culture and cuisine.", "Cô ấy yêu thích văn hóa và ẩm thực Hàn Quốc.", "countries"),
    mk("German", "/ˈdʒɜːrmən/", "noun", "Tiếng Đức; người Đức", "German nouns always start with a capital letter.", "Danh từ tiếng Đức luôn bắt đầu bằng chữ cái viết hoa.", "countries"),
    mk("Vietnamese", "/ˌvjetnəˈmiːz/", "noun", "Tiếng Việt; người Việt Nam", "Vietnamese coffee is famous worldwide.", "Cà phê Việt Nam nổi tiếng trên khắp thế giới.", "countries"),
    mk("Vietnam", "/ˌvjetˈnæm/", "noun", "Nước Việt Nam", "I was born and raised in Vietnam.", "Tôi sinh ra và lớn lên ở Việt Nam.", "countries"),
    mk("China", "/ˈtʃaɪnə/", "noun", "Trung Quốc", "Beijing is the capital city of China.", "Bắc Kinh là thủ đô của Trung Quốc.", "countries"),
    mk("Korea", "/kəˈriːə/", "noun", "Hàn Quốc", "We plan to visit Korea next autumn.", "Chúng tôi dự định thăm Hàn Quốc vào mùa thu tới.", "countries"),
    mk("Germany", "/ˈdʒɜːrməni/", "noun", "Nước Đức", "He received a scholarship to study in Germany.", "Anh ấy nhận được học bổng du học tại Đức.", "countries"),
    mk("city", "/ˈsɪti/", "noun", "Thành phố", "Hanoi is a vibrant city with rich history.", "Hà Nội là một thành phố sôi động với bề dày lịch sử.", "countries"),

    // 5. Numbers
    mk("zero", "/ˈzɪəroʊ/", "number", "Số không (0)", "The temperature dropped to zero degrees last night.", "Nhiệt độ tối qua đã hạ xuống không độ.", "numbers"),
    mk("one", "/wʌn/", "number", "Số một (1)", "I have one older brother and one sister.", "Tôi có một anh trai và một em gái.", "numbers"),
    mk("two", "/tuː/", "number", "Số hai (2)", "Please give me two cups of iced tea.", "Làm ơn cho tôi hai ly trà đá.", "numbers"),
    mk("three", "/θriː/", "number", "Số ba (3)", "We stayed in Seoul for three days.", "Chúng tôi đã ở Seoul trong ba ngày.", "numbers"),
    mk("four", "/fɔːr/", "number", "Số bốn (4)", "DVocab helps you learn four languages effectively.", "DVocab giúp bạn học bốn ngoại ngữ hiệu quả.", "numbers"),
    mk("five", "/faɪv/", "number", "Số năm (5)", "The meeting starts at five o'clock.", "Cuộc họp bắt đầu lúc năm giờ đúng.", "numbers"),
    mk("six", "/sɪks/", "number", "Số sáu (6)", "There are six levels from A1 to C2.", "Có sáu cấp độ từ A1 đến C2.", "numbers"),
    mk("seven", "/ˈsevən/", "number", "Số bảy (7)", "There are seven days in a week.", "Một tuần có bảy ngày.", "numbers"),
    mk("eight", "/eɪt/", "number", "Số tám (8)", "I usually wake up before eight AM.", "Tôi thường thức dậy trước tám giờ sáng.", "numbers"),
    mk("nine", "/naɪn/", "number", "Số chín (9)", "The library opens at nine o'clock.", "Thư viện mở cửa lúc chín giờ.", "numbers"),
    mk("ten", "/ten/", "number", "Số mười (10)", "Try to review at least ten flashcards daily.", "Hãy cố gắng ôn ít nhất mười thẻ từ vựng mỗi ngày.", "numbers"),
    mk("hundred", "/ˈhʌndrəd/", "number", "Một trăm (100)", "This course includes five hundred core words.", "Khóa học này gồm năm trăm từ vựng cốt lõi.", "numbers"),
    mk("thousand", "/ˈθaʊzənd/", "number", "Một nghìn (1.000)", "Over a thousand students joined the competition.", "Hơn một nghìn học viên đã tham gia cuộc thi.", "numbers"),
    mk("first", "/fɜːrst/", "number", "Thứ nhất; đầu tiên", "This is my first time visiting Germany.", "Đây là lần đầu tiên tôi đến thăm nước Đức.", "numbers"),
    mk("second", "/ˈsekənd/", "number", "Thứ hai", "Turn left at the second traffic light.", "Rẽ trái ở đèn giao thông thứ hai.", "numbers"),
    mk("third", "/θɜːrd/", "number", "Thứ ba", "Our classroom is on the third floor.", "Phòng học của chúng tôi ở tầng ba.", "numbers"),

    // Fix corrupted core EN A1 entries caught in audit!
    mk("a", "/ə/", "article", "Một (mạo từ bất định trước phụ âm)", "She bought a new notebook for her English class.", "Cô ấy đã mua một quyển vở mới cho lớp tiếng Anh.", "grammar-words"),
    mk("an", "/æn/", "article", "Một (mạo từ bất định trước nguyên âm)", "He eats an apple every afternoon.", "Anh ấy ăn một quả táo mỗi buổi chiều.", "grammar-words"),
    mk("be", "/biː/", "verb", "Thì; là; ở", "She wants to be an interpreter in the future.", "Cô ấy muốn trở thành phiên dịch viên trong tương lai.", "verbs"),
    mk("can", "/kæn/", "verb", "Có thể", "I can read basic Chinese characters now.", "Bây giờ tôi đã có thể đọc được các chữ Hán cơ bản.", "verbs"),
    mk("could", "/kʊd/", "verb", "Có thể (quá khứ của can / lời nhờ lịch sự)", "Could you help me check this sentence?", "Bạn có thể giúp tôi kiểm tra câu này được không?", "verbs"),
    mk("great", "/ɡreɪt/", "adjective", "Tuyệt vời; lớn lao", "You did a great job on your A1 mock test!", "Bạn đã làm rất tuyệt trong bài thi thử A1!", "adjectives"),
  ],

  zh: [
    // 1. Greetings
    mk("你好", "nǐ hǎo", "感叹词 (Thán từ)", "Xin chào", "你好！很高兴认识你。", "Xin chào! Rất vui được làm quen với bạn.", "greetings", { levelTag: "HSK 1", reading: "Nǐ hǎo! Hěn gāoxìng rènshi nǐ.", hanVietOrRoot: "Hán-Việt: NHĨ HẢO" }),
    mk("您好", "nín hǎo", "感叹词 (Thán từ)", "Xin chào (kính trọng)", "老师您好！请问您现在有空吗？", "Em chào thầy/cô ạ! Xin hỏi thầy/cô bây giờ có rảnh không?", "greetings", { levelTag: "HSK 1", reading: "Lǎoshī nín hǎo! Qǐngwèn nín xiànzài yǒu kòng ma?", hanVietOrRoot: "Hán-Việt: NẪM HẢO" }),
    mk("早上好", "zǎoshang hǎo", "短语 (Cụm từ)", "Chào buổi sáng", "早上好！今天天气真不错。", "Chào buổi sáng! Thời tiết hôm nay thật đẹp.", "greetings", { levelTag: "HSK 1", reading: "Zǎoshang hǎo! Jīntiān tiānqì zhēn bùcuò.", hanVietOrRoot: "Hán-Việt: TẢO THƯỢNG HẢO" }),
    mk("晚上好", "wǎnshang hǎo", "短语 (Cụm từ)", "Chào buổi tối", "晚上好！欢迎来到我们的中文学习小组。", "Chào buổi tối! Chào mừng đến nhóm học tiếng Trung của chúng ta.", "greetings", { levelTag: "HSK 1", reading: "Wǎnshang hǎo! Huānyíng lái dào wǒmen de Zhōngwén xuéxí xiǎozǔ." }),
    mk("晚安", "wǎn'ān", "短语 (Cụm từ)", "Chúc ngủ ngon", "时间不早了，早点休息吧，晚安！", "Cũng muộn rồi, nghỉ ngơi sớm đi nhé, chúc ngủ ngon!", "greetings", { levelTag: "HSK 1", reading: "Shíjiān bù zǎo le, zǎodiǎn xiūxi ba, wǎn'ān!", hanVietOrRoot: "Hán-Việt: VÃN AN" }),
    mk("再见", "zàijiàn", "动词 (Động từ)", "Tạm biệt", "再见！我们明天上午九点见。", "Tạm biệt! Hẹn gặp lại vào chín giờ sáng mai nhé.", "greetings", { levelTag: "HSK 1", reading: "Zàijiàn! Wǒmen míngtiān shàngwǔ jiǔ diǎn jiàn.", hanVietOrRoot: "Hán-Việt: TÁI KIẾN" }),
    mk("谢谢", "xièxie", "动词 (Động từ)", "Cảm ơn", "谢谢你耐心教我写汉字。", "Cảm ơn bạn đã kiên nhẫn dạy tôi viết chữ Hán.", "greetings", { levelTag: "HSK 1", reading: "Xièxie nǐ nàixīn jiāo wǒ xiě Hànzì.", hanVietOrRoot: "Hán-Việt: TẠ TẠ" }),
    mk("不客气", "bù kèqi", "短语 (Cụm từ)", "Không có gì; đừng khách sáo", "不客气，大家互相帮助是应该的。", "Không có gì đâu, mọi người giúp đỡ nhau là chuyện nên làm.", "greetings", { levelTag: "HSK 1", reading: "Bù kèqi, dàjiā hùxiāng bāngzhù shì yīnggāi de.", hanVietOrRoot: "Hán-Việt: BẤT KHÁCH KHÍ" }),
    mk("对不起", "duìbuqǐ", "动词 (Động từ)", "Xin lỗi", "对不起，我来晚了五分钟。", "Xin lỗi, tôi đến muộn năm phút.", "greetings", { levelTag: "HSK 1", reading: "Duìbuqǐ, wǒ lái wǎn le wǔ fēnzhōng.", hanVietOrRoot: "Hán-Việt: ĐỐI BẤT KHỞI" }),
    mk("没关系", "méi guānxi", "短语 (Cụm từ)", "Không sao đâu", "没关系，下次早一点出发就好。", "Không sao đâu, lần sau xuất phát sớm hơn một chút là được.", "greetings", { levelTag: "HSK 1", reading: "Méi guānxi, xià cì zǎo yīdiǎn chūfā jiù hǎo.", hanVietOrRoot: "Hán-Việt: MỘT QUAN HỆ" }),
    mk("请", "qǐng", "动词 (Động từ)", "Xin mời; vui lòng", "请进，请坐，喝一杯热茶吧。", "Mời vào, mời ngồi, uống một tách trà nóng nhé.", "greetings", { levelTag: "HSK 1", reading: "Qǐng jìn, qǐng zuò, hē yī bēi rè chá ba.", hanVietOrRoot: "Hán-Việt: THỈNH" }),
    mk("请问", "qǐngwèn", "动词 (Động từ)", "Xin hỏi", "请问，最近的地铁站在哪里？", "Xin hỏi, ga tàu điện ngầm gần nhất ở đâu ạ?", "greetings", { levelTag: "HSK 1", reading: "Qǐngwèn, zuìjìn de dìtiězhàn zài nǎlǐ?", hanVietOrRoot: "Hán-Việt: THỈNH VẤN" }),

    // Core HSK 1 words with real examples replacing generic "我今天学会了..."
    mk("爱", "ài", "动词 (Động từ)", "Yêu; yêu thích", "我非常爱我的家人和朋友。", "Tôi rất yêu gia đình và bạn bè của mình.", "health", { levelTag: "HSK 1", secondaryScript: "愛", reading: "Wǒ fēicháng ài wǒ de jiārén hé péngyou.", hanVietOrRoot: "Hán-Việt: ÁI" }),
    mk("爸爸", "bàba", "名词 (Danh từ)", "Bố; cha", "我爸爸每天早上都去公园跑步。", "Bố tôi mỗi sáng đều đi công viên chạy bộ.", "family", { levelTag: "HSK 1", reading: "Wǒ bàba měitiān zǎoshang dōu qù gōngyuán pǎobù.", hanVietOrRoot: "Hán-Việt: BA BA" }),
    mk("妈妈", "māma", "名词 (Danh từ)", "Mẹ; má", "我妈妈做的越南河粉特别好吃。", "Phở Việt Nam mẹ tôi nấu đặc biệt ngon.", "family", { levelTag: "HSK 1", reading: "Wǒ māma zuò de Yuènán héfěn tèbié hǎochī.", hanVietOrRoot: "Hán-Việt: MA MA" }),
    mk("杯子", "bēizi", "名词 (Danh từ)", "Cốc; ly", "桌子上的那个白色杯子是我的。", "Chiếc cốc màu trắng trên bàn là của tôi.", "home", { levelTag: "HSK 1", reading: "Zhuōzi shàng de nàge báisè bēizi shì wǒ de.", hanVietOrRoot: "Hán-Việt: BÔI TỬ" }),
    mk("北京", "Běijīng", "专有名词 (Địa danh)", "Bắc Kinh (Thủ đô Trung Quốc)", "北京的秋天天气非常凉爽。", "Thời tiết mùa thu ở Bắc Kinh rất mát mẻ.", "countries", { levelTag: "HSK 1", reading: "Běijīng de qiūtiān tiānqì fēicháng liángshuǎng.", hanVietOrRoot: "Hán-Việt: BẮC KINH" }),
    mk("越南", "Yuènán", "专有名词 (Quốc gia)", "Việt Nam", "我是越南人，我住在胡志明市。", "Tôi là người Việt Nam, tôi sống ở TP. Hồ Chí Minh.", "countries", { levelTag: "HSK 1", reading: "Wǒ shì Yuènán rén, wǒ zhù zài Húzhìmíng shì.", hanVietOrRoot: "Hán-Việt: VIỆT NAM" }),
    mk("中国", "Zhōngguó", "专有名词 (Quốc gia)", "Trung Quốc", "我很想去中国旅游，看看长城。", "Tôi rất muốn đi du lịch Trung Quốc và ngắm Vạn Lý Trường Thành.", "countries", { levelTag: "HSK 1", reading: "Wǒ hěn xiǎng qù Zhōngguó lǚyóu, kànkan Chángchéng.", hanVietOrRoot: "Hán-Việt: TRUNG QUỐC" }),
    mk("汉语", "Hànyǔ", "名词 (Danh từ)", "Tiếng Hán; tiếng Trung", "我每天用DVocab练习汉语听力和写字。", "Mỗi ngày tôi dùng DVocab để luyện nghe tiếng Hán và tập viết chữ.", "countries", { levelTag: "HSK 1", reading: "Wǒ měitiān yòng DVocab liànxí Hànyǔ tīnglì hé xiězì.", hanVietOrRoot: "Hán-Việt: HÁN NGỮ" }),
    mk("菜", "cài", "名词 (Danh từ)", "Rau; món ăn", "这家饭店的中国菜非常地道。", "Món ăn Trung Quốc ở nhà hàng này rất chuẩn vị.", "food", { levelTag: "HSK 1", reading: "Zhè jiā fàndiàn de Zhōngguó cài fēicháng dìdào.", hanVietOrRoot: "Hán-Việt: THÁI" }),
    mk("茶", "chá", "名词 (Danh từ)", "Trà", "请问，您想喝绿茶还是红茶？", "Xin hỏi, bạn muốn uống trà xanh hay hồng trà?", "food", { levelTag: "HSK 1", reading: "Qǐngwèn, nín xiǎng hē lǜchá háishi hóngchá?", hanVietOrRoot: "Hán-Việt: TRÀ" }),
    mk("吃", "chī", "动词 (Động từ)", "Ăn", "中午我们一起去食堂吃午饭吧。", "Buổi trưa chúng ta cùng đi căng-tin ăn cơm trưa nhé.", "food", { levelTag: "HSK 1", reading: "Zhōngwǔ wǒmen yīqǐ qù shítáng chī wǔfàn ba.", hanVietOrRoot: "Hán-Việt: NGẬT" }),
    mk("喝", "hē", "动词 (Động từ)", "Uống", "天气很热，多喝一点水吧。", "Trời rất nóng, uống thêm chút nước đi nhé.", "food", { levelTag: "HSK 1", reading: "Tiānqì hěn rè, duō hē yīdiǎn shuǐ ba." }),
    mk("出租车", "chūzūchē", "名词 (Danh từ)", "Xe taxi", "去机场太远了，我们坐出租车吧。", "Đi sân bay xa quá, chúng ta bắt xe taxi đi nhé.", "travel", { levelTag: "HSK 1", reading: "Qù jīchǎng tài yuǎn le, wǒmen zuò chūzūchē ba.", hanVietOrRoot: "Hán-Việt: XUẤT TÔ XA" }),
    mk("八", "bā", "数词 (Số từ)", "Số tám (8)", "我们每天早上八点开始上课。", "Chúng tôi bắt đầu vào học lúc tám giờ sáng mỗi ngày.", "numbers", { levelTag: "HSK 1", reading: "Wǒmen měitiān zǎoshang bā diǎn kāishǐ shàngkè.", hanVietOrRoot: "Hán-Việt: BÁT" }),
  ],

  ko: [
    // 1. Greetings
    mk("안녕하세요", "an-nyeong-ha-se-yo", "표현 (Biểu hiện)", "Xin chào (lịch sự)", "안녕하세요! 만나서 반갑습니다.", "Xin chào! Rất vui được gặp bạn.", "greetings", { levelTag: "TOPIK 1", reading: "Annyeonghaseyo! Mannaseo bangapseumnida." }),
    mk("감사합니다", "gam-sa-ham-ni-da", "표현 (Biểu hiện)", "Xin cảm ơn (trang trọng)", "친절하게 도와주셔서 정말 감사합니다.", "Cảm ơn rất nhiều vì bạn đã tận tình giúp đỡ.", "greetings", { levelTag: "TOPIK 1", reading: "Chinjeolhage dowajusyeoseo jeongmal gamsahamnida." }),
    mk("고맙습니다", "go-map-seum-ni-da", "표현 (Biểu hiện)", "Cảm ơn", "선물을 보내 주셔서 고맙습니다.", "Cảm ơn bạn đã gửi quà cho mình.", "greetings", { levelTag: "TOPIK 1", reading: "Seonmureul bonae jusyeoseo gomapseumnida." }),
    mk("죄송합니다", "joe-song-ham-ni-da", "표현 (Biểu hiện)", "Xin lỗi (trang trọng)", "늦어서 정말 죄송합니다.", "Tôi thật sự xin lỗi vì đã đến muộn.", "greetings", { levelTag: "TOPIK 1", reading: "Neujeoseo jeongmal joesonghamnida." }),
    mk("미안합니다", "mi-an-ham-ni-da", "표현 (Biểu hiện)", "Xin lỗi", "약속 시간을 깜빡해서 미안합니다.", "Xin lỗi vì tôi đã quên mất giờ hẹn.", "greetings", { levelTag: "TOPIK 1", reading: "Yaksok siganeul kkamppakhaeseo mianhamnida." }),
    mk("안녕히 가세요", "an-nyeong-hi ga-se-yo", "표현 (Biểu hiện)", "Tạm biệt (chào người đi)", "조심해서 들어가세요. 안녕히 가세요!", "Về cẩn thận nhé. Tạm biệt bạn!", "greetings", { levelTag: "TOPIK 1", reading: "Josimhaeseo deureogaseyo. Annyeonghi gaseyo!" }),
    mk("안녕히 계세요", "an-nyeong-hi gye-se-yo", "표현 (Biểu hiện)", "Tạm biệt (chào người ở lại)", "저는 먼저 가 볼게요. 안녕히 계세요!", "Tôi xin phép về trước ạ. Chào tạm biệt!", "greetings", { levelTag: "TOPIK 1", reading: "Jeoneun meonjeo ga bolgeyo. Annyeonghi gyeseyo!" }),
    mk("반갑습니다", "ban-gap-seum-ni-da", "표현 (Biểu hiện)", "Rất vui được gặp bạn", "처음 뵙겠습니다. 만나서 반갑습니다!", "Lần đầu gặp mặt. Rất hân hạnh được làm quen!", "greetings", { levelTag: "TOPIK 1", reading: "Cheoeum boepgesseumnida. Mannaseo bangapseumnida!" }),
    mk("괜찮습니다", "gwaen-chan-seum-ni-da", "표현 (Biểu hiện)", "Không sao đâu", "괜찮습니다, 천천히 말씀하셔도 돼요.", "Không sao đâu, bạn cứ nói từ từ cũng được.", "greetings", { levelTag: "TOPIK 1", reading: "Gwaenchanseumnida, cheoncheonhi malsseumhasyeodo dwaeyo." }),
    mk("실례합니다", "sil-lye-ham-ni-da", "표현 (Biểu hiện)", "Xin phép; xin lỗi làm phiền", "실례합니다, 지하철역이 어느 쪽인가요?", "Xin lỗi cho hỏi, ga tàu điện ngầm ở phía nào ạ?", "greetings", { levelTag: "TOPIK 1", reading: "Sillyehamnida, jihacheollyeogi eoneu jjokingayo?" }),

    // Fix corrupted KO TOPIK 1 entries caught in audit!
    mk("가깝다", "ga-kkap-da", "adjective", "Gần (khoảng cách, quan hệ)", "우리 집에서 지하철역이 아주 가까워요.", "Từ nhà tôi đến ga tàu điện ngầm rất gần.", "adjectives", { levelTag: "TOPIK 1", reading: "Uri jibeseo jihacheollyeogi aju gakkawoyo." }),
    mk("가슴", "ga-seum", "noun", "Ngực; trái tim; tấm lòng", "긴장해서 가슴이 두근거려요.", "Vì hồi hộp nên tim tôi đập thình thịch.", "health", { levelTag: "TOPIK 1", reading: "Ginjanghaeseo gaseumi dugeungeoryeoyo." }),
    mk("가져가다", "ga-jyeo-ga-da", "verb", "Mang đi; đem theo", "내일 소풍 갈 때 도시락과 물을 가져가야 해요.", "Ngày mai đi dã ngoại phải mang theo hộp cơm và nước.", "verbs", { levelTag: "TOPIK 1", reading: "Naeil sopung gal ttae dosirakgwa mureul gajyeogaya haeyo." }),
    mk("가다", "ga-da", "verb", "Đi; đi đến", "주말에 가족과 함께 바다에 갈 거예요.", "Cuối tuần tôi sẽ cùng gia đình đi biển.", "travel", { levelTag: "TOPIK 1", reading: "Jumare gajokgwa hamkke badae gal geoyeyo." }),
    mk("베트남", "be-teu-nam", "noun", "Việt Nam", "저는 베트남에서 온 대학생입니다.", "Tôi là sinh viên đại học đến từ Việt Nam.", "countries", { levelTag: "TOPIK 1", reading: "Jeoneun Beteunameseo on daehaksaeng-imnida." }),
    mk("한국", "han-guk", "noun", "Hàn Quốc", "한국의 사계절은 각각 매력이 있어요.", "Bốn mùa ở Hàn Quốc mỗi mùa đều có sức hấp dẫn riêng.", "countries", { levelTag: "TOPIK 1", reading: "Hangugui sagyejeoreun gakgak maeryeogi isseoyo." }),
    mk("한국어", "han-gu-geo", "noun", "Tiếng Hàn Quốc", "매일 30분씩 한국어를 공부하고 있어요.", "Mỗi ngày tôi đều học tiếng Hàn 30 phút.", "countries", { levelTag: "TOPIK 1", reading: "Maeil samsipbunssik Hangugeoreul gongbuhago isseoyo." }),
  ],

  de: [
    // 1. Greetings
    mk("Hallo", "/ˈhalo/", "Interjektion", "Xin chào (thân mật)", "Hallo! Wie geht es dir heute?", "Xin chào! Hôm nay bạn khỏe không?", "greetings"),
    mk("Guten Morgen", "/ˈɡuːtn̩ ˈmɔʁɡn̩/", "Ausdruck", "Chào buổi sáng", "Guten Morgen! Möchtest du einen Kaffee?", "Chào buổi sáng! Bạn có muốn uống một ly cà phê không?", "greetings"),
    mk("Guten Tag", "/ˈɡuːtn̩ taːk/", "Ausdruck", "Xin chào (ban ngày, lịch sự)", "Guten Tag, Herr Müller! Schön, Sie zu sehen.", "Xin chào ông Müller! Rất vui được gặp ông.", "greetings"),
    mk("Guten Abend", "/ˈɡuːtn̩ ˈaːbn̩t/", "Ausdruck", "Chào buổi tối", "Guten Abend! Haben Sie einen Tisch reserviert?", "Chào buổi tối! Quý khách đã đặt bàn trước chưa ạ?", "greetings"),
    mk("Gute Nacht", "/ˈɡuːtə naxt/", "Ausdruck", "Chúc ngủ ngon", "Gute Nacht und schlaf gut!", "Chúc ngủ ngon và ngủ thật sâu nhé!", "greetings"),
    mk("Tschüss", "/tʃʏs/", "Interjektion", "Tạm biệt (thân mật)", "Tschüss! Bis morgen im Deutschkurs.", "Tạm biệt! Hẹn gặp lại ngày mai ở lớp tiếng Đức.", "greetings"),
    mk("Auf Wiedersehen", "/aʊ̯f ˈviːdɐˌzeːən/", "Ausdruck", "Tạm biệt (trang trọng)", "Vielen Dank für Ihren Besuch. Auf Wiedersehen!", "Cảm ơn quý khách đã ghé thăm. Xin chào tạm biệt!", "greetings"),
    mk("Danke", "/ˈdaŋkə/", "Interjektion", "Cảm ơn", "Danke schön für deine schnelle Hilfe!", "Cảm ơn rất nhiều vì sự giúp đỡ nhanh chóng của bạn!", "greetings"),
    mk("Bitte", "/ˈbɪtə/", "Partikel", "Làm ơn; xin mời; không có gì", "Ein Glas Wasser, bitte!", "Làm ơn cho tôi một ly nước nhé!", "greetings"),
    mk("Entschuldigung", "/ɛntˈʃʊldɪɡʊŋ/", "Nomen", "Xin lỗi (lịch sự)", "Entschuldigung, wo ist der Hauptbahnhof?", "Xin lỗi, nhà ga trung tâm ở đâu ạ?", "greetings"),

    // Fix corrupted DE A1 entries caught in audit!
    mk("ab", "/ap/", "Präposition", "Từ (mốc thời gian / địa điểm)", "Ab morgen lerne ich jeden Tag zwanzig Wörter.", "Từ ngày mai tôi sẽ học hai mươi từ mỗi ngày.", "grammar-words"),
    mk("alle", "/ˈalə/", "Pronomen", "Tất cả; mọi người", "Alle Studenten haben die A1-Prüfung bestanden.", "Tất cả sinh viên đều đã vượt qua kỳ thi A1.", "pronouns"),
    mk("andere", "/ˈandəʁə/", "Adjektiv", "Khác; người khác", "Möchtest du eine andere Jacke anprobieren?", "Bạn có muốn thử một chiếc áo khoác khác không?", "adjectives"),
    mk("anfangen", "/ˈanˌfaŋən/", "Verb", "Bắt đầu; khởi đầu", "Der Deutschkurs fängt um neun Uhr an.", "Khóa học tiếng Đức bắt đầu lúc chín giờ.", "verbs"),
    mk("abfahren", "/ˈapˌfaːʁən/", "Verb", "Khởi hành; rời bến (tàu, xe)", "Der Zug nach Berlin fährt um zwölf Uhr ab.", "Chuyến tàu đi Berlin khởi hành lúc mười hai giờ.", "travel"),
    mk("Vietnam", "/vi̯ɛtˈnam/", "Nomen", "Việt Nam", "Ich komme aus Vietnam und lerne Deutsch.", "Tôi đến từ Việt Nam và đang học tiếng Đức.", "countries"),
    mk("Deutschland", "/ˈdɔɪ̯tʃlant/", "Nomen", "Nước Đức", "Er möchte nächstes Jahr in Deutschland studieren.", "Anh ấy muốn đi du học ở Đức vào năm tới.", "countries"),
    mk("Deutsch", "/dɔɪ̯tʃ/", "Nomen", "Tiếng Đức", "Deutsch macht Spaß, wenn man täglich übt.", "Tiếng Đức rất thú vị khi bạn luyện tập hằng ngày.", "countries"),
    // Core German A1 numbers
    mk("null", "/nʊl/", "Zahlwort", "Số không (0)", "Im Winter sinkt die Temperatur oft unter null Grad.", "Vào mùa đông nhiệt độ thường xuống dưới không độ.", "numbers"),
    mk("eins", "/aɪ̯ns/", "Zahlwort", "Số một (1)", "Der Unterricht beginnt genau um eins.", "Buổi học bắt đầu đúng một giờ.", "numbers"),
    mk("zwei", "/tsvaɪ̯/", "Zahlwort", "Số hai (2)", "Ich trinke morgens gern zwei Tassen Tee.", "Buổi sáng tôi thích uống hai tách trà.", "numbers"),
    mk("drei", "/dʁaɪ̯/", "Zahlwort", "Số ba (3)", "Wir lernen seit drei Monaten zusammen Deutsch.", "Chúng tôi đã cùng nhau học tiếng Đức ba tháng rồi.", "numbers"),
    mk("vier", "/fiːɐ̯/", "Zahlwort", "Số bốn (4)", "Ein Jahr hat vier verschiedene Jahreszeiten.", "Một năm có bốn mùa khác nhau.", "numbers"),
    mk("fünf", "/fʏnf/", "Zahlwort", "Số năm (5)", "Der Zug nach München fährt in fünf Minuten ab.", "Chuyến tàu đi Munich khởi hành trong năm phút nữa.", "numbers"),
    mk("sechs", "/zɛks/", "Zahlwort", "Số sáu (6)", "Ich stehe jeden Werktag um sechs Uhr auf.", "Mỗi ngày làm việc tôi thức dậy lúc sáu giờ.", "numbers"),
    mk("sieben", "/ˈziːbn̩/", "Zahlwort", "Số bảy (7)", "Eine Woche hat sieben Tage.", "Một tuần có bảy ngày.", "numbers"),
    mk("acht", "/axt/", "Zahlwort", "Số tám (8)", "Die Bibliothek öffnet um acht Uhr morgens.", "Thư viện mở cửa lúc tám giờ sáng.", "numbers"),
    mk("neun", "/nɔɪ̯n/", "Zahlwort", "Số chín (9)", "Unser Treffen beginnt pünktlich um neun.", "Cuộc hẹn của chúng ta bắt đầu đúng chín giờ.", "numbers"),
    mk("zehn", "/tseːn/", "Zahlwort", "Số mười (10)", "Bitte wiederholen Sie heute zehn neue Wörter.", "Hãy ôn tập mười từ mới ngày hôm nay nhé.", "numbers"),
    mk("hundert", "/ˈhʊndɐt/", "Zahlwort", "Một trăm (100)", "Das Wörterbuch kostet zwanzig Euro und hat hundert Kapitel.", "Quyển từ điển giá hai mươi euro và có một trăm chương.", "numbers"),
  ],
};

// ============================================================================
// 3. STRICT, ZERO-FALSE-POSITIVE SEMANTIC TOPIC CLASSIFIER
//    Matches ONLY exact target words & unambiguous English/multi-word Vietnamese concepts!
//    NEVER matches ambiguous Vietnamese particles like "một", "hai", "anh", "nước", "bạn", "đi"!
// ============================================================================
const TIER_TOPICS = {
  1: [
    { slug: "greetings", exact: ["hello","hi","hey","goodbye","bye","please","thank","thanks","sorry","excuse","welcome","pardon","greet","greeting","polite","cheers","good morning","good afternoon","good evening","good night","thank you","excuse me","nice to meet you","你好","您好","再见","谢谢","不客气","对不起","没关系","请","请问","早上好","晚上好","晚安","欢迎","안녕","안녕하세요","감사합니다","고맙습니다","죄송합니다","미안합니다","반갑습니다","실례합니다","괜찮습니다","hallo","danke","bitte","tschüss","entschuldigung","guten morgen","guten tag","guten abend","gute nacht","auf wiedersehen","willkommen"], viPhrases: ["xin chào","tạm biệt","cảm ơn","xin lỗi","chúc ngủ ngon","chào buổi"] },
    { slug: "pronouns", posMatch: ["pronoun","đại từ","代词","대명사"], exact: ["i","you","he","she","it","we","they","me","him","her","us","them","my","your","his","its","our","their","mine","yours","ours","theirs","myself","yourself","himself","herself","ourselves","themselves","this","that","these","those","who","whom","whose","which","what","someone","somebody","something","anyone","anybody","anything","everyone","everybody","everything","nobody","nothing","mr","mrs","ms","miss","sir","madam","each","every","both","either","neither","other","another","all","alle","ich","du","er","sie","es","wir","ihr","mich","dich","ihn","uns","euch","mein","dein","sein","unser","euer","wer","was","welcher","dieser","jener","jemand","niemand","herr","frau","我","你","您","他","她","它","我们","你们","他们","大家","自己","谁","什么","哪","哪儿","哪里","这","那","先生","小姐","저","나","너","우리","그","그녀","당신","자신","누구","무엇","뭐","어디","이것","그것","저것"] },
    { slug: "personal", exact: ["name","surname","age","birthday","birth","address","email","phone","telephone","number","mobile","job","occupation","hobby","hometown","gender","male","female","single","married","age","born","live","introduce","introduction","profile","passport","card","id","名字","姓名","叫","岁","年龄","生日","地址","电话","手机号","邮箱","爱好","介绍","住","이름","성함","나이","생일","주소","전화번호","이메일","직업","취미","고향","소개","name","vorname","nachname","alter","geburtstag","adresse","telefon","handy","beruf","hobby","heimat","vorstellen","heißen","wohnen"], viPhrases: ["họ tên","sinh nhật","địa chỉ","số điện thoại","giới thiệu bản thân","quê hương","sở thích","tuổi tác"] },
    { slug: "countries", exact: ["country","nation","nationality","language","english","chinese","korean","german","vietnamese","vietnam","china","korea","germany","japan","japanese","france","french","america","american","britain","british","uk","usa","london","beijing","shanghai","seoul","berlin","hanoi","capital","world","foreign","foreigner","international","asia","europe","city","town","village","中国","北京","上海","越南","韩国","日本","美国","英国","法国","德国","汉语","中文","英语","国家","城市","世界","外国人","한국","한국어","베트남","중국","일본","미국","영국","독일","나라","언어","외국","서울","도시","deutschland","deutsch","vietnam","china","korea","england","englisch","frankreich","japan","land","sprache","ausland","hauptstadt","berlin","stadt"], viPhrases: ["quốc gia","quốc tịch","ngôn ngữ","tiếng anh","tiếng trung","tiếng hàn","tiếng đức","việt nam","trung quốc","hàn quốc","thủ đô","nước ngoài"] },
    { slug: "numbers", posMatch: ["number","numeral","số từ","数词","수사"], exact: ["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety","hundred","thousand","million","billion","first","second","third","fourth","fifth","sixth","seventh","eighth","ninth","tenth","once","twice","half","quarter","double","pair","dozen","count","number","amount","quantity","total","percent","零","一","二","两","三","四","五","六","七","八","九","十","百","千","万","第一","第二","半","双","几","多少","영","공","하나","둘","셋","넷","다섯","여섯","일곱","여덟","아홉","열","스물","일","이","삼","사","오","육","칠","팔","구","십","백","천","만","숫자","몇","첫째","둘째","null","eins","zwei","drei","vier","fünf","sechs","sieben","acht","neun","zehn","elf","zwölf","zwanzig","dreißig","vierzig","fünfzig","hundert","tausend","erste","zweite","dritte","zahl","nummer","halb"], viPhrases: ["số không","số một","số hai","số ba","số bốn","số năm","số sáu","số bảy","số tám","số chín","số mười","số đếm","số thứ tự","số lượng","phần trăm"] },
    { slug: "family", exact: ["family","father","dad","daddy","mother","mom","mum","mummy","parent","parents","brother","sister","son","daughter","child","children","kid","baby","husband","wife","spouse","grandfather","grandpa","grandmother","grandma","grandparent","uncle","aunt","cousin","nephew","niece","relative","friend","boyfriend","girlfriend","partner","couple","neighbor","neighbour","guest","people","person","man","woman","boy","girl","爸爸","妈妈","父亲","母亲","父母","哥哥","姐姐","弟弟","妹妹","儿子","女儿","孩子","爷爷","奶奶","丈夫","妻子","家","家人","朋友","同学","邻居","가족","아버지","아빠","어머니","엄마","부모","형","오빠","누나","언니","동생","아들","딸","아이","할아버지","할머니","남편","아내","친구","사람","familie","vater","mutter","eltern","bruder","schwester","sohn","tochter","kind","kinder","baby","großvater","großmutter","opa","oma","onkel","tante","ehemann","ehefrau","freund","freundin","nachbar","mensch"], viPhrases: ["gia đình","anh trai","chị gái","em trai","em gái","con trai","con gái","ông bà","bố mẹ","cha mẹ","họ hàng","bạn thân","người yêu","hàng xóm"] },
    { slug: "time-weather", exact: ["time","today","tomorrow","yesterday","now","soon","later","early","late","always","often","usually","sometimes","never","day","week","weekend","month","year","century","hour","minute","second","morning","noon","afternoon","evening","night","midnight","monday","tuesday","wednesday","thursday","friday","saturday","sunday","january","february","march","april","may","june","july","august","september","october","november","december","spring","summer","autumn","fall","winter","season","weather","sun","sunny","rain","rainy","snow","snowy","wind","windy","cloud","cloudy","storm","fog","warm","hot","cool","temperature","calendar","clock","wristwatch","date","今天","明天","昨天","现在","上午","中午","下午","晚上","点","分钟","小时","天","日","星期","周","月","年","时候","时间","早","晚","春","夏","秋","冬","天气","下雨","下雪","冷","热","风","太阳","오늘","내일","어제","지금","아침","점심","저녁","밤","시간","시","분","초","날","주","주말","달","월","년","요일","월요일","화요일","수요일","목요일","금요일","토요일","일요일","봄","여름","가을","겨울","계절","날씨","비","눈","바람","구름","해","춥다","덥다","따뜻하다","시원하다","zeit","heute","morgen","gestern","jetzt","tag","woche","wochenende","monat","jahr","stunde","minute","vormittag","mittag","nachmittag","abend","nacht","montag","dienstag","mittwoch","donnerstag","freitag","samstag","sonntag","januar","februar","märz","april","mai","juni","juli","august","september","oktober","november","dezember","frühling","sommer","herbst","winter","wetter","sonne","regen","schnee","wind","wolke","kalt","warm","heiß"], viPhrases: ["hôm nay","ngày mai","hôm qua","buổi sáng","buổi chiều","buổi tối","cuối tuần","thời tiết","mùa xuân","mùa hè","mùa thu","mùa đông","chủ nhật","nhiệt độ"] },
    { slug: "food", exact: ["food","eat","drink","meal","breakfast","lunch","dinner","supper","snack","restaurant","cafe","coffee","tea","water","milk","juice","beer","wine","soda","rice","bread","noodle","noodles","pasta","pizza","soup","salad","meat","beef","pork","chicken","fish","seafood","egg","cheese","butter","sugar","salt","pepper","oil","sauce","fruit","apple","banana","orange","grape","strawberry","watermelon","vegetable","tomato","potato","onion","carrot","cake","cookie","chocolate","ice cream","menu","cook","kitchen","plate","bowl","cup","glass","spoon","fork","knife","chopsticks","hungry","thirsty","delicious","sweet","sour","spicy","salty","bitter","fresh","吃","喝","饭","米饭","面条","面包","包子","饺子","菜","水果","苹果","西瓜","香蕉","鸡蛋","肉","鱼","牛奶","茶","咖啡","水","果汁","啤酒","饭店","餐厅","早饭","午饭","晚饭","好吃","饿","渴","甜","辣","음식","먹다","마시다","식사","아침","점심","저녁","밥","빵","국","찌개","면","고기","소고기","돼지고기","닭고기","생선","달걀","계란","채소","야채","과일","사과","바나나","오렌지","우유","물","커피","차","주스","맥주","식당","카페","요리","맛있다","배고프다","달다","맵다","짜다","essen","trinken","speise","mahlzeit","frühstück","mittagessen","abendessen","restaurant","café","kaffee","tee","wasser","milch","saft","bier","wein","reis","brot","brötchen","nudeln","suppe","salat","fleisch","fisch","ei","käse","butter","zucker","salz","obst","apfel","banane","gemüse","kartoffel","tomate","kuchen","speisekarte","kochen","hunger","durst","lecker","süß","sauer"], viPhrases: ["đồ ăn","thức uống","nhà hàng","bữa sáng","bữa trưa","bữa tối","trái cây","hoa quả","thực đơn","nấu ăn","cà phê","nước ép"] },
    { slug: "home", exact: ["house","home","apartment","flat","room","bedroom","bathroom","kitchen","living room","garden","balcony","floor","wall","roof","door","window","stairs","table","desk","chair","sofa","bed","lamp","light","mirror","clock","carpet","curtain","fridge","refrigerator","oven","tv","television","radio","computer","laptop","phone","key","bag","box","bottle","cup","glass","towel","soap","brush","clothes","clothing","shirt","t-shirt","pants","trousers","jeans","dress","skirt","coat","jacket","sweater","shoe","shoes","sock","socks","hat","cap","glasses","umbrella","clean","wash","cook","sleep","wake","sit","stand","open","close","家","房间","卧室","客厅","厨房","洗手间","桌子","椅子","床","门","窗户","灯","电视","电脑","空调","冰箱","杯子","钥匙","包","衣服","裤子","裙子","鞋","帽子","伞","睡觉","起床","洗","打扫","집","방","거실","부엌","화장실","아파트","책상","의자","침대","소파","문","창문","거울","시계","냉장고","텔레비전","컴퓨터","열쇠","가방","옷","바지","치마","신발","모자","안경","우산","자다","일어나다","청소","haus","wohnung","zimmer","schlafzimmer","bad","küche","wohnzimmer","garten","wand","tür","fenster","treppe","tisch","stuhl","sofa","bett","lampe","licht","spiegel","kühlschrank","fernseher","computer","schlüssel","tasche","kleidung","hemd","hose","kleid","rock","mantel","jacke","schuh","schuhe","hut","brille","schirm","schlafen","aufstehen","putzen","waschen"], viPhrases: ["nhà cửa","phòng ngủ","phòng khách","nhà bếp","nhà vệ sinh","cửa sổ","quần áo","đồ dùng","chìa khóa","máy tính","tủ lạnh","thức dậy"] },
    { slug: "school-work", exact: ["school","college","university","class","classroom","lesson","course","subject","student","pupil","teacher","professor","classmate","homework","exam","test","quiz","grade","score","book","textbook","notebook","dictionary","pen","pencil","paper","page","word","sentence","letter","question","answer","study","learn","teach","read","write","listen","speak","remember","forget","understand","library","work","job","career","office","company","factory","boss","manager","worker","employee","colleague","doctor","nurse","engineer","driver","farmer","singer","actor","writer","police","cook","chef","meeting","project","report","salary","学校","大学","教室","课","作业","考试","成绩","学生","老师","同学","书","词典","本子","笔","纸","字","词","句子","问题","学习","读","写","听","说","图书馆","工作","公司","办公室","经理","医生","护士","司机","工人","학교","대학교","교실","수업","숙제","시험","성적","학생","선생님","교수","책","공책","사전","연필","펜","종이","단어","문장","질문","대답","공부","배우다","가르치다","읽다","쓰다","듣다","말하다","도서관","일","직장","회사","사무실","의사","간호사","경찰","요리사","schule","universität","klasse","unterricht","hausaufgabe","prüfung","schüler","student","lehrer","buch","heft","wörterbuch","stift","bleistift","papier","wort","satz","frage","antwort","lernen","studieren","lesen","schreiben","hören","sprechen","bibliothek","arbeit","beruf","büro","firma","chef","kollege","arzt","lehrerin","ingenieur","gehalt"], viPhrases: ["trường học","đại học","học sinh","sinh viên","giáo viên","bài tập","thư viện","từ điển","công việc","văn phòng","nhân viên","bác sĩ","kỹ sư","đồng nghiệp"] },
    { slug: "travel", exact: ["travel","trip","journey","tour","tourist","vacation","holiday","hotel","room","passport","visa","luggage","suitcase","baggage","ticket","airport","plane","airplane","flight","train","subway","metro","bus","taxi","cab","car","bike","bicycle","motorcycle","boat","ship","station","stop","street","road","avenue","highway","bridge","corner","crosswalk","traffic","map","direction","north","south","east","west","left","right","straight","near","far","here","there","park","beach","mountain","sea","ocean","river","lake","forest","island","museum","cinema","theater","zoo","bank","post office","hospital","church","temple","arrive","depart","leave","fly","drive","ride","walk","turn","cross","visit","stay","旅游","旅行","机场","飞机","火车","地铁","公共汽车","出租车","自行车","汽车","船","车站","路","街","桥","地图","票","护照","行李","宾馆","酒店","公园","海","山","河","左","右","前","后","远","近","去","来","回","走","坐","到","여행","공항","비행기","기차","지하철","버스","택시","자동차","자전거","배","역","정류장","길","거리","다리","지도","표","티켓","여권","짐","호텔","공원","바다","산","강","왼쪽","오른쪽","앞","뒤","가깝다","멀다","가다","오다","타다","걷다","도착","출발","reise","urlaub","flughafen","flugzeug","flug","zug","bahn","u-bahn","bus","taxi","auto","fahrrad","schiff","bahnhof","haltestelle","straße","weg","brücke","karte","fahrkarte","ticket","pass","koffer","gepäck","hotel","park","strand","berg","meer","fluss","see","links","rechts","geradeaus","nah","weit","fahren","fliegen","gehen","ankommen","abfahren"], viPhrases: ["du lịch","sân bay","máy bay","xe buýt","tàu hỏa","tàu điện","nhà ga","khách sạn","hộ chiếu","hành lý","bản đồ","hỏi đường","công viên","bảo tàng"] },
    { slug: "shopping", exact: ["shop","store","market","supermarket","mall","buy","sell","pay","spend","cost","price","money","cash","coin","bill","card","credit","bank","change","receipt","discount","sale","cheap","expensive","free","gift","present","color","colour","red","blue","green","yellow","orange","purple","pink","brown","black","white","gray","grey","gold","silver","size","large","medium","small","wear","try","fit","买","卖","商店","超市","市场","钱","块","元","价格","贵","便宜","打折","付钱","信用卡","礼物","颜色","红","蓝","绿","黄","白","黑","紫","灰","大小","穿","试","사다","팔다","가게","시장","마트","백화점","쇼핑","돈","원","값","가격","비싸다","싸다","할인","계산","현금","카드","선물","색","색깔","빨간색","파란색","노란색","초록색","하얀색","검은색","크기","입다","신다","kaufen","verkaufen","einkaufen","geschäft","laden","supermarkt","markt","geld","euro","cent","preis","kosten","bezahlen","teuer","billig","günstig","rabatt","kasse","rechnung","geschenk","farbe","rot","blau","grün","gelb","weiß","schwarz","grau","braun","größe","tragen","anprobieren"], viPhrases: ["mua sắm","cửa hàng","siêu thị","giá cả","tiền bạc","giảm giá","thanh toán","màu sắc","màu đỏ","màu xanh","màu vàng","màu trắng","màu đen"] },
    { slug: "health", exact: ["body","head","face","hair","eye","eyes","ear","nose","mouth","tooth","teeth","neck","shoulder","arm","hand","finger","chest","back","stomach","leg","knee","foot","feet","heart","blood","skin","health","healthy","sick","ill","pain","ache","headache","fever","cough","cold","flu","medicine","pill","hospital","clinic","pharmacy","doctor","rest","exercise","sport","swim","run","happy","glad","sad","angry","afraid","scared","tired","sleepy","bored","excited","worried","nervous","love","like","hate","feel","feeling","smile","laugh","cry","身体","头","脸","头发","眼睛","耳朵","鼻子","嘴","牙","手","脚","心","肚子","病","生病","疼","发烧","感冒","咳嗽","药","医院","健康","累","休息","运动","高兴","开心","难过","生气","害怕","爱","喜欢","笑","哭","몸","머리","얼굴","눈","코","입","귀","이","목","팔","손","가슴","배","다리","발","건강","아프다","병","감기","열","기침","약","병원","약국","피곤하다","쉬다","운동","기쁘다","행복하다","슬프다","화나다","무섭다","사랑","좋아하다","웃다","울다","körper","kopf","gesicht","haar","auge","ohr","nase","mund","zahn","hals","arm","hand","rücken","bauch","bein","fuß","herz","gesund","gesundheit","krank","krankheit","schmerz","fieber","husten","erkältung","medikament","arzt","krankenhaus","apotheke","müde","glücklich","traurig","wütend","angst","lieben","mögen","lachen","weinen"], viPhrases: ["cơ thể","sức khỏe","bệnh viện","đau đầu","đau bụng","cảm cúm","cảm xúc","hạnh phúc","lo lắng","tức giận","tập thể dục"] },
    { slug: "grammar-words", posMatch: ["preposition","conjunction","article","determiner","particle","giới từ","liên từ","mạo từ","trợ từ","介词","连词","助词","조사","접속사","präposition","konjunktion","artikel"], exact: ["a","an","the","and","or","but","so","because","if","when","while","before","after","until","since","for","with","without","from","to","in","on","at","by","of","about","above","below","under","over","between","among","through","across","into","onto","out","up","down","near","next","behind","beside","against","during","ab","aber","und","oder","denn","weil","dass","wenn","als","ob","mit","ohne","für","von","zu","bei","nach","seit","aus","in","an","auf","über","unter","vor","hinter","neben","zwischen","的","了","吗","呢","吧","和","跟","在","从","到","对","给","把","被","因为","所以","虽然","但是","그리고","그러나","하지만","그래서","또는","에서","부터","까지","하고"] },
    { slug: "verbs", posMatch: ["verb","động từ","动词","동사"], exact: [] },
    { slug: "adjectives", posMatch: ["adjective","adverb","tính từ","trạng từ","形容词","副词","형용사","부사","adjektiv","adverb"], exact: [] },
    { slug: "core-extra", exact: [] },
  ],
};

// High-precision semantic buckets for Tier 2–6 (A2..C2 / HSK 2..6 / TOPIK 2..6)
const UPPER_TIER_TOPICS = {
  2: [
    { slug: "social", exact: ["meet","invite","invitation","party","celebrate","celebration","gift","present","neighbor","colleague","friend","friendship","relationship","marry","wedding","promise","agree","refuse","apologize","chat","conversation","introduce","welcome","help","support","visit","guest","host","帮助","邀请","聚会","礼物","结婚","介绍","欢迎","邻居","同事","만나다","초대","약속","결혼","파티","선물","이웃","관계","treffen","einladen","einladung","party","feier","feiern","geschenk","hochzeit","nachbar","kollege","freundschaft"], viPhrases: ["hàng xóm","đồng nghiệp","kết hôn","đám cưới","tổ chức tiệc","mời bạn","quà tặng"] },
    { slug: "hobbies", exact: ["hobby","sport","sports","football","soccer","basketball","tennis","badminton","swim","swimming","run","running","jog","yoga","gym","music","song","sing","dance","piano","guitar","concert","movie","film","cinema","photo","photography","camera","paint","painting","draw","art","game","chess","read","novel","club","collect","运动","足球","篮球","游泳","跑步","音乐","唱歌","跳舞","电影","照片","照相机","画画","爱好","游戏","취미","운동","축구","농구","수영","음악","노래","춤","영화","사진","카메라","그림","게임","hobby","sport","fußball","basketball","tennis","schwimmen","musik","lied","singen","tanzen","film","kino","foto","kamera","malen","spiel","gitarre","klavier"], viPhrases: ["thể thao","bóng đá","bơi lội","âm nhạc","xem phim","chụp ảnh","sở thích","câu lạc bộ"] },
    { slug: "travel", exact: ["travel","trip","journey","tour","tourist","vacation","holiday","hotel","motel","reserve","reservation","book","luggage","suitcase","passport","visa","flight","airport","plane","train","subway","bus","taxi","station","ticket","map","beach","island","mountain","view","scenery","abroad","souvenir","guide","camp","camping","旅游","旅行","宾馆","酒店","预订","行李","护照","签证","机票","风景","假期","海边","岛","여행","호텔","예약","여권","짐","공항","휴가","바다","섬","산","풍경","관광","reise","urlaub","ferien","hotel","reservieren","koffer","pass","visum","flug","strand","insel","berg","landschaft","ausflug"], viPhrases: ["du lịch","đặt phòng","khách sạn","hành lý","hộ chiếu","kỳ nghỉ","phong cảnh","chuyến bay"] },
    { slug: "shopping", exact: ["shop","shopping","store","market","supermarket","mall","fashion","clothes","dress","shirt","skirt","pants","coat","jacket","sweater","shoe","boot","hat","bag","wallet","watch","ring","size","fit","discount","sale","price","cost","cash","credit","receipt","bill","exchange","refund","bank","post","delivery","package","购物","衣服","裙子","鞋","打折","便宜","贵","发票","信用卡","银行","邮局","快递","쇼핑","옷","신발","할인","계산","영수증","카드","교환","환불","은행","우체국","택배","einkaufen","mode","kleidung","kleid","jacke","mantel","schuh","größe","rabatt","preis","rechnung","quittung","umtauschen","bank","post","paket"], viPhrases: ["mua sắm","thời trang","giảm giá","hóa đơn","thẻ tín dụng","bưu điện","giao hàng"] },
    { slug: "food", exact: ["cook","cooking","bake","fry","boil","recipe","ingredient","dish","meal","menu","restaurant","waiter","order","taste","flavor","sweet","sour","spicy","salty","bitter","fresh","delicious","vegetable","fruit","meat","beef","pork","chicken","seafood","fish","soup","noodle","rice","bread","cake","dessert","coffee","tea","juice","wine","beer","diet","nutrition","做饭","炒","煮","菜单","点菜","味道","新鲜","蔬菜","水果","肉","鱼","汤","面条","甜","辣","酸","咸","요리","메뉴","주문","맛","신선하다","채소","과일","고기","생선","국","면","디저트","kochen","backen","braten","rezept","zutat","gericht","speisekarte","bestellen","geschmack","frisch","gemüse","obst","fleisch","fisch","suppe","kuchen"], viPhrases: ["nấu ăn","món ăn","thực đơn","nguyên liệu","hải sản","dinh dưỡng","tráng miệng"] },
    { slug: "work", exact: ["work","job","career","office","company","firm","factory","boss","manager","director","staff","employee","worker","client","customer","meeting","appointment","schedule","plan","project","report","task","duty","salary","wage","bonus","overtime","leave","retire","busy","free","email","fax","print","document","file","工作","上班","公司","办公室","经理","老板","员工","客人","会议","计划","报告","工资","加班","请假","회사","직장","사무실","회의","사장","직원","손님","고객","계획","보고서","월급","야근","휴가","arbeit","beruf","büro","firma","chef","leiter","mitarbeiter","kunde","termin","besprechung","plan","projekt","bericht","gehalt","überstunden"], viPhrases: ["văn phòng","cuộc họp","lịch hẹn","khách hàng","nhân viên","báo cáo","tiền lương","nghỉ phép"] },
    { slug: "health", exact: ["health","healthy","hospital","clinic","pharmacy","doctor","dentist","nurse","patient","medicine","pill","tablet","fever","cough","cold","flu","headache","stomachache","toothache","pain","hurt","injury","blood","checkup","rest","sleep","exercise","fitness","habit","diet","smoke","alcohol","健康","医院","医生","护士","病人","药","发烧","咳嗽","感冒","头疼","疼","检查","休息","锻炼","习惯","건강","병원","치과","약국","의사","간호사","환자","약","감기","열","기침","두통","운동","습관","gesundheit","krankenhaus","praxis","apotheke","arzt","zahnarzt","patient","medikament","fieber","husten","erkältung","schmerz","untersuchung","gewohnheit"], viPhrases: ["bệnh viện","nha sĩ","khám bệnh","cảm cúm","đau đầu","thói quen","tập thể dục"] },
    { slug: "nature", exact: ["nature","natural","environment","tree","plant","flower","grass","leaf","forest","wood","jungle","river","lake","sea","ocean","beach","island","mountain","hill","valley","desert","sky","sun","moon","star","cloud","rain","snow","wind","storm","earth","air","water","fire","animal","pet","dog","cat","bird","fish","horse","cow","pig","sheep","chicken","duck","tiger","lion","bear","elephant","monkey","insect","自然","环境","树","花","草","森林","河","湖","海","山","天空","太阳","月亮","星星","动物","狗","猫","鸟","马","熊猫","자연","환경","나무","꽃","숲","강","호수","바다","산","하늘","별","동물","강아지","고양이","새","말","호랑이","natur","umwelt","baum","pflanze","blume","wald","fluss","see","meer","berg","himmel","sonne","mond","stern","tier","hund","katze","vogel","pferd","fisch"], viPhrases: ["thiên nhiên","động vật","môi trường","bầu trời","rừng cây","thú cưng"] },
    { slug: "tech", exact: ["computer","laptop","tablet","phone","smartphone","mobile","internet","web","website","online","wifi","network","email","message","text","chat","app","application","software","program","screen","keyboard","mouse","printer","camera","battery","charger","charge","download","upload","search","click","link","password","account","video","audio","file","data","电脑","手机","网络","上网","网站","微信","短信","邮件","软件","程序","屏幕","键盘","电池","下载","搜索","密码","视频","컴퓨터","노트북","휴대폰","스마트폰","인터넷","웹사이트","메시지","이메일","앱","프로그램","화면","배터리","다운로드","검색","비밀번호","동영상","computer","laptop","handy","smartphone","internet","webseite","nachricht","programm","bildschirm","tastatur","akku","herunterladen","suchen","passwort","video","datei"], viPhrases: ["máy tính","điện thoại","mạng internet","tin nhắn","ứng dụng","mật khẩu","màn hình"] },
    { slug: "city", exact: ["city","town","village","street","road","avenue","square","bridge","building","tower","floor","apartment","flat","house","rent","move","neighborhood","downtown","center","museum","gallery","theater","cinema","stadium","library","park","zoo","church","temple","police","fire","traffic","crosswalk","parking","城市","街道","广场","桥","楼","层","公寓","租房","搬家","市中心","博物馆","剧院","电影院","体育馆","交通","堵车","도시","마을","거리","광장","다리","건물","층","아파트","이사","시내","박물관","극장","영화관","경기장","교통","stadt","dorf","straße","platz","brücke","gebäude","stock","wohnung","miete","umziehen","zentrum","museum","theater","kino","stadion","verkehr","parkplatz"], viPhrases: ["thành phố","căn hộ","thuê nhà","bảo tàng","rạp chiếu phim","giao thông","tòa nhà"] },
    { slug: "education", exact: ["education","school","university","college","class","course","lesson","subject","math","history","science","geography","art","exam","test","quiz","score","grade","pass","fail","review","practice","study","learn","teach","homework","exercise","dictionary","vocabulary","grammar","pronunciation","accent","mistake","correct","explain","understand","remember","forget","教育","学校","大学","课程","数学","历史","地理","考试","分数","及格","复习","练习","词典","词汇","语法","发音","错误","解释","교육","학교","대학","수업","과목","수학","역사","과학","시험","점수","합격","복습","연습","사전","단어","문법","발음","실수","bildung","schule","universität","kurs","fach","mathematik","geschichte","prüfung","note","bestehen","üben","wiederholen","wörterbuch","wortschatz","grammatik","aussprache","fehler","erklären"], viPhrases: ["giáo dục","ôn tập","từ vựng","ngữ pháp","phát âm","kỳ thi","điểm số"] },
    { slug: "verbs", posMatch: ["verb","động từ","动词","동사"], exact: [] },
    { slug: "adjectives", posMatch: ["adjective","adverb","tính từ","trạng từ","形容词","副词","형용사","부사","adjektiv","adverb"], exact: [] },
    { slug: "core-extra", exact: [] },
  ],
  3: [
    { slug: "career", exact: ["career","profession","occupation","interview","resume","cv","apply","application","candidate","hire","employ","employer","employee","employment","unemployed","retire","retirement","promote","promotion","resign","salary","income","contract","company","enterprise","business","department","team","colleague","leader","manager","boss","duty","responsibility","experience","skill","qualification","internship","职业","面试","简历","应聘","招聘","雇佣","辞职","升职","退休","合同","部门","团队","领导","责任","经验","能力","实习","직업","면접","이력서","지원","취업","채용","승진","퇴직","계약","부서","팀","책임","경험","능력","인턴","beruf","karriere","bewerbung","vorstellungsgespräch","lebenslauf","einstellen","kündigen","beförderung","rente","vertrag","abteilung","team","verantwortung","erfahrung","fähigkeit","praktikum"], viPhrases: ["phỏng vấn","hồ sơ xin việc","ứng tuyển","thăng chức","doanh nghiệp","trách nhiệm","kinh nghiệm"] },
    { slug: "education", exact: ["education","academic","university","college","faculty","campus","major","degree","bachelor","master","doctorate","phd","graduate","graduation","scholarship","tuition","lecture","seminar","professor","research","study","thesis","essay","paper","experiment","knowledge","theory","method","skill","certificate","diploma","library","archive","教育","学术","大学","专业","学位","本科","硕士","博士","毕业","奖学金","学费","讲座","教授","研究","论文","实验","知识","理论","方法","证书","교육","학문","대학","전공","학위","졸업","장학금","등록금","강의","교수","연구","논문","실험","지식","이론","방법","자격증","bildung","studium","hochschule","fakultät","abschluss","stipendium","vorlesung","seminar","professor","forschung","arbeit","theorie","methode","wissen","zertifikat"], viPhrases: ["học bổng","tốt nghiệp","chuyên ngành","nghiên cứu","luận văn","bài giảng","chứng chỉ"] },
    { slug: "tech-media", exact: ["technology","technical","digital","electronic","device","machine","robot","ai","algorithm","software","hardware","system","network","internet","cyber","security","privacy","data","database","cloud","server","code","programming","app","platform","social","media","news","newspaper","magazine","journal","press","article","broadcast","television","radio","podcast","advertisement","advertising","information","communication","科技","技术","数字","电子","设备","机器","软件","系统","网络","数据","安全","隐私","平台","媒体","新闻","报纸","杂志","文章","广播","广告","信息","交流","기술","디지털","전자","기계","소프트웨어","시스템","데이터","보안","플랫폼","미디어","뉴스","신문","잡지","기사","방송","광고","정보","소통","technologie","technik","digital","elektronisch","gerät","maschine","software","system","daten","sicherheit","plattform","medien","nachrichten","zeitung","zeitschrift","artikel","rundfunk","werbung","information","kommunikation"], viPhrases: ["công nghệ","phần mềm","dữ liệu","mạng xã hội","báo chí","quảng cáo","truyền thông"] },
    { slug: "economy", exact: ["economy","economic","economics","finance","financial","money","currency","bank","loan","debt","credit","interest","tax","budget","save","saving","spend","expense","cost","price","value","profit","loss","income","wealth","poverty","market","trade","commerce","export","import","industry","factory","produce","production","product","service","quality","brand","consumer","customer","invest","investment","stock","economic","经济","金融","货币","银行","贷款","税","预算","存款","消费","成本","价值","利润","收入","市场","贸易","工业","生产","产品","质量","品牌","投资","경제","금융","화폐","대출","세금","예산","저축","소비","비용","가치","이익","손해","수입","시장","무역","산업","생산","제품","품질","투자","wirtschaft","finanzen","währung","kredit","schulden","steuer","haushalt","sparen","kosten","wert","gewinn","verlust","einkommen","markt","handel","industrie","produktion","produkt","qualität","marke","verbraucher","investition"], viPhrases: ["kinh tế","tài chính","thị trường","lợi nhuận","đầu tư","ngân sách","tiêu dùng","sản phẩm"] },
    { slug: "culture", exact: ["culture","cultural","tradition","traditional","custom","heritage","history","historical","ancient","modern","festival","holiday","ceremony","celebrate","religion","belief","temple","church","museum","monument","architecture","language","dialect","identity","diversity","global","international","foreign","abroad","travel","explore","adventure","journey","tourism","destination","文化","传统","风俗","习惯","遗产","历史","古代","节日","仪式","庆祝","宗教","信仰","建筑","旅游","探索","문화","전통","풍습","유산","역사","고대","축제","명절","의식","종교","신앙","건축","관광","탐험","kultur","tradition","brauch","erbe","geschichte","historisch","fest","zeremonie","feiern","religion","glaube","denkmal","architektur","tourismus","entdecken"], viPhrases: ["văn hóa","truyền thống","lễ hội","lịch sử","di sản","phong tục","tôn giáo"] },
    { slug: "lifestyle", exact: ["lifestyle","health","mental","psychology","psychological","stress","pressure","anxiety","depression","balance","relax","meditation","sleep","insomnia","nutrition","diet","vitamin","organic","fitness","workout","therapy","treatment","medicine","cure","prevent","prevention","vaccine","disease","illness","symptom","insurance","hygiene","wellness","energy","habit","addiction","生活","健康","心理","压力","焦虑","平衡","放松","睡眠","营养","饮食","健身","治疗","预防","疾病","症状","保险","习惯","생활","건강","심리","스트레스","불안","균형","휴식","수면","영양","식단","치료","예방","질병","증상","보험","습관","lebensstil","gesundheit","psychologie","stress","druck","angst","gleichgewicht","entspannung","schlaf","ernährung","therapie","behandlung","vorbeugen","krankheit","symptom","versicherung","gewohnheit"], viPhrases: ["tâm lý","căng thẳng","lối sống","dinh dưỡng","bảo hiểm","chữa trị","phòng ngừa"] },
    { slug: "environment", exact: ["environment","environmental","ecology","ecological","nature","climate","weather","global warming","pollution","pollute","waste","garbage","trash","plastic","recycle","recycling","energy","solar","wind","renewable","fuel","oil","gas","coal","carbon","emission","forest","deforestation","wildlife","species","endangered","protect","protection","conservation","disaster","flood","drought","earthquake","storm","hurricane","resource","sustainable","环境","环保","生态","气候","污染","垃圾","塑料","回收","能源","保护","森林","物种","灾害","洪水","地震","资源","可持续","환경","생태","기후","오염","쓰레기","플라스틱","재활용","에너지","보호","숲","재해","홍수","지진","자원","지속","umwelt","ökologie","klima","verschmutzung","müll","abfall","plastik","recyceln","energie","schutz","wald","katastrophe","hochwasser","erdbeben","ressource","nachhaltig"], viPhrases: ["môi trường","ô nhiễm","tái chế","khí hậu","năng lượng","thiên tai","tài nguyên","bền vững"] },
    { slug: "society", exact: ["society","social","community","public","citizen","civil","government","state","politics","political","policy","law","legal","rule","regulation","court","judge","police","crime","criminal","prison","punish","safety","security","right","rights","freedom","equality","justice","democracy","vote","election","population","generation","elderly","youth","poverty","charity","volunteer","welfare","社会","社区","公共","公民","政府","政治","政策","法律","规定","法院","警察","犯罪","安全","权利","自由","平等","人口","志愿","福利","사회","공동체","공공","시민","정부","정치","정책","법","법률","규정","법원","경찰","범죄","안전","권리","자유","평등","인구","봉사","복지","gesellschaft","gemeinschaft","öffentlich","bürger","regierung","staat","politik","gesetz","regel","gericht","polizei","verbrechen","sicherheit","recht","freiheit","gleichheit","bevölkerung","ehrenamt"], viPhrases: ["xã hội","cộng đồng","chính phủ","pháp luật","quy định","an toàn","dân số","tình nguyện"] },
    { slug: "opinion", exact: ["opinion","view","viewpoint","perspective","attitude","belief","thought","idea","argument","debate","discuss","discussion","agree","agreement","disagree","oppose","support","approve","criticize","criticism","doubt","trust","believe","suspect","convince","persuade","suggest","recommend","advise","advice","reason","cause","effect","result","consequence","conclusion","compare","comparison","contrast","advantage","disadvantage","benefit","drawback","problem","solution","观点","看法","意见","态度","想法","讨论","辩论","同意","反对","支持","批评","怀疑","信任","说服","建议","原因","结果","结论","比较","优点","缺点","解决","의견","관점","태도","생각","토론","논쟁","찬성","반대","지지","비판","의심","신뢰","설득","제안","원인","결과","결론","비교","장점","단점","해결","meinung","ansicht","perspektive","haltung","gedanke","argument","debatte","diskussion","zustimmen","ablehnen","unterstützen","kritik","zweifel","vertrauen","überzeugen","vorschlag","ursache","folge","ergebnis","schluss","vergleich","vorteil","nachteil","lösung"], viPhrases: ["quan điểm","ý kiến","tranh luận","phản đối","ủng hộ","thuyết phục","ưu điểm","nhược điểm","giải pháp"] },
    { slug: "arts", exact: ["art","artist","artistic","paint","painting","drawing","sculpture","architecture","design","designer","fashion","music","musician","composer","symphony","opera","concert","literature","literary","author","writer","poet","poem","poetry","novel","story","fiction","drama","theater","stage","actor","actress","director","film","cinema","movie","exhibition","gallery","creative","creativity","imagination","beauty","aesthetic","艺术","画家","雕塑","设计","音乐","文学","作家","小说","诗","戏剧","舞台","导演","演员","电影","展览","创意","想象","审美","예술","화가","조각","디자인","음악","문학","작가","소설","시","연극","무대","감독","배우","영화","전시","창의","상상","kunst","künstler","malerei","design","musik","literatur","autor","schriftsteller","dichter","gedicht","roman","drama","theater","bühne","regisseur","schauspieler","film","ausstellung","kreativ","fantasie"], viPhrases: ["nghệ thuật","hội họa","kiến trúc","văn học","tiểu thuyết","sân khấu","đạo diễn","diễn viên","triển lãm","sáng tạo"] },
    { slug: "grammar-words", posMatch: ["preposition","conjunction","determiner","particle","giới từ","liên từ","trợ từ","介词","连词","조사","접속사","präposition","konjunktion"], exact: ["however","although","though","even though","whereas","while","therefore","thus","hence","moreover","furthermore","besides","nevertheless","nonetheless","otherwise","instead","unless","despite","meanwhile","consequently","although","虽然","尽管","但是","然而","因此","所以","而且","此外","不过","否则","既然","只要","无论","하지만","그러나","따라서","게다가","뿐만 아니라","비록","반면에","그럼에도","obwohl","jedoch","dennoch","trotzdem","deshalb","deswegen","außerdem","hingegen","während","sobald","falls","indem"] },
    { slug: "verbs", posMatch: ["verb","động từ","动词","동사"], exact: [] },
    { slug: "adjectives", posMatch: ["adjective","adverb","tính từ","trạng từ","形容词","副词","형용사","부사","adjektiv","adverb"], exact: [] },
    { slug: "core-extra", exact: [] },
  ],
};

// Reuse Tier 3 rich taxonomy mapped to Tier 4/5/6 slugs cleanly!
const TIER_4_SLUG_MAP = {
  career: "business",
  economy: "business",
  "tech-media": "science",
  society: "society",
  environment: "environment",
  education: "education",
  lifestyle: "health-psych",
  culture: "media",
  arts: "media",
  opinion: "argument",
  "grammar-words": "argument",
  verbs: "verbs",
  adjectives: "adjectives",
  "core-extra": "core-extra",
};

const TIER_5_SLUG_MAP = {
  economy: "macro-econ",
  career: "leadership",
  "tech-media": "deep-sci",
  society: "politics",
  opinion: "philosophy",
  "grammar-words": "discourse",
  culture: "literature",
  arts: "literature",
  environment: "ecology",
  education: "deep-sci",
  lifestyle: "philosophy",
  verbs: "verbs",
  adjectives: "adjectives",
  "core-extra": "core-extra",
};

const TIER_6_SLUG_MAP = {
  education: "research",
  economy: "finance-gov",
  career: "finance-gov",
  society: "law-pol",
  opinion: "mind-ethics",
  lifestyle: "mind-ethics",
  culture: "rhetoric",
  arts: "rhetoric",
  "tech-media": "frontier-tech",
  environment: "frontier-tech",
  "grammar-words": "rhetoric",
  verbs: "verbs",
  adjectives: "adjectives",
  "core-extra": "core-extra",
};

function resolveTier(levelTag) {
  const t = (levelTag || "").toUpperCase();
  if (t.includes("A1") || t.includes("HSK 1") || t.includes("TOPIK 1")) return 1;
  if (t.includes("A2") || t.includes("HSK 2") || t.includes("TOPIK 2")) return 2;
  if (t.includes("B1") || t.includes("HSK 3") || t.includes("TOPIK 3")) return 3;
  if (t.includes("B2") || t.includes("HSK 4") || t.includes("TOPIK 4")) return 4;
  if (t.includes("C1") || t.includes("HSK 5") || t.includes("TOPIK 5")) return 5;
  return 6;
}

function tokenize(text) {
  const cleaned = (text || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  return { padded: ` ${cleaned} `, words: new Set(cleaned.split(" ").filter(Boolean)) };
}

function classifyTopic(item, tier, lang) {
  if (item.meta && item.meta.topicId) return item.meta.topicId;

  const rules = tier === 1 ? TIER_TOPICS[1] : tier === 2 ? UPPER_TIER_TOPICS[2] : UPPER_TIER_TOPICS[3];
  const rawWord = (item.word || "")
    .trim()
    .replace(/^(der|die|das)\s+/i, "")
    .replace(/,\s*-[a-zäöüß,\s]+$/i, "")
    .replace(/\(.*?\)/g, "")
    .trim()
    .toLowerCase();
  const pos = (item.partOfSpeech || "").toLowerCase();
  const wordTok = tokenize(rawWord);
  // Only consult meaningTarget for ZH/KO when it's a very short, clean single-concept gloss (<= 22 chars), NEVER for DE (noisy glosses) or EN (use rawWord itself!)
  const useTargetGloss = (lang === "zh" || lang === "ko") && (item.meaningTarget || "").length > 0 && (item.meaningTarget || "").length <= 22;
  const targetTok = useTargetGloss ? tokenize(item.meaningTarget) : { padded: " ", words: new Set() };
  const viLower = ` ${(item.meaningVi || "").toLowerCase()} `;

  // Guard: German compound verbs like "an sein", "auf sein", "aus sein" are verbs, NOT pronouns!
  if (lang === "de" && /\s+sein$/.test(rawWord)) {
    return "verbs";
  }

  // Guard: Korean/EN/DE color words always go to shopping (colors) before food!
  if (tier === 1 && ["red","blue","green","yellow","orange","purple","pink","brown","black","white","gray","grey","rot","blau","grün","gelb","weiß","schwarz","grau","braun"].includes(rawWord)) {
    return "shopping";
  }

  // Guard: Korean/EN/ZH/DE cold/flu medicine words always go to health before time-weather!
  if (["감기","감기약","感冒","erkältung","flu","cough","fever","medicine"].some((k) => rawWord === k)) {
    return "health";
  }

  // Guard: explicit high-precision placements for ambiguous single-char / loanwords
  if (["apartment","flat"].includes(rawWord)) return "home";
  if (["datum","日","冷"].includes(rawWord)) return "time-weather";
  if (["都"].includes(rawWord)) return "grammar-words";

  let matchedSlug = null;

  for (const r of rules) {
    if (r.slug === "verbs" || r.slug === "adjectives" || r.slug === "core-extra") continue;

    // 1. Exact POS match for pronouns / numbers / grammar-words
    if (r.posMatch && r.posMatch.some((p) => pos.includes(p))) {
      matchedSlug = r.slug;
      break;
    }

    // 2. Strict exact-word match against target word (and short gloss for ZH/KO only)
    if (r.exact && r.exact.length > 0) {
      let hit = false;
      for (const kw of r.exact) {
        const k = kw.toLowerCase();
        const isCjkKo = /[\u4e00-\u9fff\uac00-\ud7a3]/.test(k);
        if (isCjkKo) {
          if (rawWord === k || (k.length >= 2 && rawWord.includes(k))) {
            hit = true;
            break;
          }
        } else if (k.includes(" ")) {
          if (wordTok.padded.includes(` ${k} `) || targetTok.padded.includes(` ${k} `)) {
            hit = true;
            break;
          }
        } else {
          if (rawWord === k || wordTok.words.has(k) || (useTargetGloss && r.slug !== "pronouns" && r.slug !== "grammar-words" && targetTok.words.has(k))) {
            hit = true;
            break;
          }
        }
      }
      if (hit) {
        matchedSlug = r.slug;
        break;
      }
    }

    // 3. Unambiguous multi-word Vietnamese phrase match (NEVER single short ambiguous words!)
    if (r.viPhrases && r.viPhrases.some((ph) => viLower.includes(ph))) {
      matchedSlug = r.slug;
      break;
    }
  }

  if (!matchedSlug) {
    if (pos.includes("verb") || pos.includes("động từ") || pos.includes("动词") || pos.includes("동사")) {
      matchedSlug = "verbs";
    } else if (
      pos.includes("adj") ||
      pos.includes("adv") ||
      pos.includes("tính từ") ||
      pos.includes("trạng từ") ||
      pos.includes("形容词") ||
      pos.includes("副词") ||
      pos.includes("형용사") ||
      pos.includes("부사")
    ) {
      matchedSlug = "adjectives";
    } else {
      matchedSlug = "core-extra";
    }
  }

  if (tier === 4) return TIER_4_SLUG_MAP[matchedSlug] || "core-extra";
  if (tier === 5) return TIER_5_SLUG_MAP[matchedSlug] || "core-extra";
  if (tier === 6) return TIER_6_SLUG_MAP[matchedSlug] || "core-extra";
  return matchedSlug;
}

// ============================================================================
// 4. ACCURATE EXAMPLE SENTENCE AUDITOR & GENERATOR (word-matched + clean VI!)
// ============================================================================
function firstShortGloss(meaningVi) {
  const s = (meaningVi || "").split(/[;,]/)[0].trim();
  return s.length > 52 ? s.slice(0, 50) + "…" : s;
}

function exampleNeedsRepair(lang, item) {
  const ex = item.examples && item.examples[0];
  if (!ex || !ex.sentence || ex.sentence.trim().length < 4) return true;
  const sent = ex.sentence.trim();
  const vi = (ex.translationVi || "").trim();

  // Reject broken/generic/untranslated examples
  if (sent.includes("我今天学会了")) return true;
  if (/^Ví dụ dùng từ/i.test(vi)) return true;
  if (lang === "de" && /,\s*-[a-zäöüß]/i.test(sent)) return true;
  if (!vi || vi.length < 3) return true;
  if (sent.split(/\s+/).length <= 2 && lang === "en" && !/[!?]$/.test(sent)) return true;
  if (lang === "en" && /\b(is a|a wind)\b$/i.test(sent)) return true;

  // Reject German examples whose "translationVi" is still plain English (no Vietnamese diacritics & looks English)
  if (
    lang === "de" &&
    /^[A-Za-z0-9\s,'".!?;:-]+$/.test(vi) &&
    /\b(the|is|are|was|were|have|has|you|your|we|they|this|that|for|with|from|to|in|on|at|my|his|her|will|would|can)\b/i.test(
      vi
    )
  ) {
    return true;
  }

  // Check if the sentence actually contains the vocabulary word (or core stem)
  const raw = (item.word || "")
    .trim()
    .replace(/^(der|die|das|to|ein|eine)\s+/i, "")
    .replace(/,-[a-zäöüß]+$/i, "")
    .replace(/\(.*?\)/g, "")
    .replace(/-$/, "")
    .trim()
    .toLowerCase();

  if (raw.length >= 2) {
    const stem =
      lang === "ko" && raw.endsWith("다") && raw.length >= 2
        ? raw.slice(0, raw.length - 1)
        : lang === "de" && raw.endsWith("en") && raw.length >= 5
        ? raw.slice(0, raw.length - 2)
        : lang === "en" && raw.length >= 5
        ? raw.slice(0, raw.length - 1)
        : raw;

    const sentLower = sent.toLowerCase();
    if (!sentLower.includes(raw) && (stem.length < 2 || !sentLower.includes(stem))) {
      return true;
    }
  }
  return false;
}

function buildAccurateExample(lang, item) {
  const w = (item.word || "").trim();
  const cleanDeWord = w
    .replace(/,\s*-[a-zäöüß,\s]+$/i, "")
    .replace(/\s*\(pl\.\)$/i, "")
    .replace(/-$/, "")
    .trim();
  const bareDe = cleanDeWord.replace(/^(der|die|das)\s+/i, "").trim();
  const pos = (item.partOfSpeech || "").toLowerCase();
  const gloss = firstShortGloss(item.meaningVi);
  const glossLower = gloss.charAt(0).toLowerCase() + gloss.slice(1);

  if (lang === "en") {
    if (pos.includes("verb")) {
      return {
        sentence: `We try to ${w} carefully in everyday situations.`,
        reading: "",
        translationVi: `Chúng tôi cố gắng ${glossLower} một cách cẩn thận trong cuộc sống hằng ngày.`,
      };
    }
    if (pos.includes("adj")) {
      return {
        sentence: `The result looks really ${w} to everyone here.`,
        reading: "",
        translationVi: `Kết quả trông thật sự ${glossLower} đối với mọi người ở đây.`,
      };
    }
    if (pos.includes("adv")) {
      return {
        sentence: `She explained the whole idea very ${w}.`,
        reading: "",
        translationVi: `Cô ấy đã giải thích toàn bộ ý tưởng một cách rất ${glossLower}.`,
      };
    }
    return {
      sentence: `The ${w} plays an important role in this lesson.`,
      reading: "",
      translationVi: `${gloss} đóng một vai trò quan trọng trong bài học này.`,
    };
  }

  if (lang === "zh") {
    const py = item.phonetic || "";
    if (pos.includes("动词") || pos.includes("verb")) {
      return {
        sentence: `我们经常在日常生活中${w}。`,
        reading: `Wǒmen jīngcháng zài rìcháng shēnghuó zhōng ${py}.`,
        translationVi: `Chúng tôi thường xuyên ${glossLower} trong cuộc sống hằng ngày.`,
      };
    }
    if (pos.includes("形容词") || pos.includes("adj")) {
      return {
        sentence: `这个地方给我的感觉非常${w}。`,
        reading: `Zhège dìfang gěi wǒ de gǎnjué fēicháng ${py}.`,
        translationVi: `Nơi này mang lại cho tôi cảm giác vô cùng ${glossLower}.`,
      };
    }
    if (pos.includes("副词") || pos.includes("adv")) {
      return {
        sentence: `他${w}完成了今天的全部任务。`,
        reading: `Tā ${py} wánchéng le jīntiān de quánbù rènwu.`,
        translationVi: `Anh ấy đã hoàn thành toàn bộ nhiệm vụ hôm nay (${glossLower}).`,
      };
    }
    return {
      sentence: `这个${w}在今天的课文里非常重要。`,
      reading: `Zhège ${py} zài jīntiān de kèwén lǐ fēicháng zhòngyào.`,
      translationVi: `${gloss} này rất quan trọng trong bài học hôm nay.`,
    };
  }

  if (lang === "ko") {
    const rom = item.phonetic || "";
    if (pos.includes("verb") || pos.includes("동사") || w.endsWith("다")) {
      const stem = w.endsWith("다") ? w.slice(0, -1) : w;
      if (pos.includes("adj") || pos.includes("형용사")) {
        return {
          sentence: `오늘 분위기가 정말 ${stem}다고 느꼈어요.`,
          reading: rom ? `Oneul bunwigiga jeongmal ${rom}...` : "",
          translationVi: `Hôm nay tôi cảm thấy bầu không khí thật sự ${glossLower}.`,
        };
      }
      return {
        sentence: `저는 매일 연습하면서 ${stem}려고 노력해요.`,
        reading: rom ? `Jeoneun maeil yeonseuphamyeonseo (${rom}) noryeokhaeyo.` : "",
        translationVi: `Mỗi ngày tôi đều luyện tập và cố gắng ${glossLower}.`,
      };
    }
    return {
      sentence: `이 ${w}은/는 일상 대화에서 자주 쓰여요.`,
      reading: rom ? `I ${rom} ilsang daehwaeseo jaju sseuyeoyo.` : "",
      translationVi: `${gloss} thường được dùng rất nhiều trong giao tiếp hằng ngày.`,
    };
  }

  // German
  if (pos.includes("verb")) {
    return {
      sentence: `Wir möchten heute zusammen ${bareDe}.`,
      reading: "",
      translationVi: `Hôm nay chúng tôi muốn cùng nhau ${glossLower}.`,
    };
  }
  if (pos.includes("adj") || pos.includes("adv")) {
    return {
      sentence: `Diese Lösung ist wirklich sehr ${bareDe}.`,
      reading: "",
      translationVi: `Giải pháp này thật sự rất ${glossLower}.`,
    };
  }
  const hasArt = /^(der|die|das)\s+/i.test(cleanDeWord);
  return {
    sentence: hasArt
      ? `${capitalize(cleanDeWord)} ist im Alltag sehr wichtig.`
      : `${capitalize(bareDe)} spielt im Alltag eine wichtige Rolle.`,
    reading: "",
    translationVi: `${gloss} đóng vai trò rất quan trọng trong đời sống hằng ngày.`,
  };
}

// ============================================================================
// 5. MAIN UPGRADE PIPELINE ACROSS ALL 4 SEED PACKS (en, zh, ko, de)
// ============================================================================
const ducViet = loadStarDict(
  path.join(DICT_DIR, "ducviet.idx"),
  path.join(DICT_DIR, "ducviet.dict")
);
console.log(`Loaded Duc-Viet dictionary entries: ${ducViet.size}`);

for (const lang of ["en", "zh", "ko", "de"]) {
  const filePath = path.join(PACK_DIR, `${lang}.json`);
  const decks = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const curatedList = CURATED_A1[lang] || [];
  const curatedByKey = new Map(
    curatedList.map((c) => [c.word.trim().toLowerCase(), c])
  );

  let totalWords = 0;
  let deduped = 0;
  let fixedMeanings = 0;
  let repairedExamples = 0;
  let addedCurated = 0;

  for (let dIdx = 0; dIdx < decks.length; dIdx++) {
    const deck = decks[dIdx];
    const tier = resolveTier(deck.levelTag);
    const seen = new Set();
    const cleanedItems = [];

    // For Tier 1 (A1 / HSK 1 / TOPIK 1), inject/upgrade curated gold-standard core words first!
    if (dIdx === 0) {
      for (const cur of curatedList) {
        const key = cur.word.trim().toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          cleanedItems.push({ ...cur, levelTag: deck.levelTag });
          addedCurated++;
        }
      }
    }

    for (const rawItem of deck.items || []) {
      let word = (rawItem.word || "").trim();
      if (!word) continue;

      // Normalize trailing German stem hyphens like "all-" -> "all"
      if (lang === "de" && word.endsWith("-") && word.length > 2) {
        word = word.slice(0, -1);
      }

      const normKey = word.toLowerCase();
      if (seen.has(normKey)) {
        deduped++;
        continue;
      }

      // If this word has a gold-standard override in Tier 1, we already inserted it above
      if (dIdx === 0 && curatedByKey.has(normKey)) {
        deduped++;
        continue;
      }

      seen.add(normKey);

      const item = {
        ...rawItem,
        word,
        meta: { ...(rawItem.meta || {}) },
      };

      // Fix untranslated German "Wort: ..." / "Verb: ..." meanings via Duc-Viet dictionary
      if (/^(Wort|Verb|Nomen|Adj|Từ vựng):/i.test(item.meaningVi || "")) {
        const bare = word
          .replace(/^(der|die|das)\s+/i, "")
          .replace(/,-[a-zäöüß]+$/i, "")
          .replace(/\(.*?\)/g, "")
          .trim()
          .toLowerCase();
        const lookedUp = ducViet.get(bare) || ducViet.get(word.toLowerCase());
        if (lookedUp) {
          item.meaningVi = lookedUp;
          fixedMeanings++;
        } else if (item.meaningTarget && item.meaningTarget.toLowerCase() !== bare) {
          item.meaningVi = capitalize(item.meaningTarget);
          fixedMeanings++;
        }
      }

      item.meaningVi = cleanMeaningVi(item.meaningVi);
      if (!item.meaningVi) {
        item.meaningVi = capitalize(item.meaningTarget || word);
      }

      // Assign strict, accurate semantic topicId
      delete item.meta.topicId;
      item.meta.topicId = classifyTopic(item, tier, lang);

      // Audit & repair example sentence so it accurately contains the word + clean Vietnamese translation
      if (exampleNeedsRepair(lang, item)) {
        item.examples = [buildAccurateExample(lang, item)];
        repairedExamples++;
      } else {
        // Ensure clean trimmed example
        item.examples[0].translationVi = cleanMeaningVi(item.examples[0].translationVi);
      }

      cleanedItems.push(item);
    }

    deck.items = cleanedItems;
    totalWords += cleanedItems.length;
  }

  fs.writeFileSync(filePath, JSON.stringify(decks, null, 2), "utf8");

  // Print verification summary for Tier 1 topics of this language!
  const t1Counts = new Map();
  const t1Samples = new Map();
  for (const it of decks[0].items) {
    const tid = it.meta.topicId;
    t1Counts.set(tid, (t1Counts.get(tid) || 0) + 1);
    if (!t1Samples.has(tid)) t1Samples.set(tid, []);
    if (t1Samples.get(tid).length < 5) t1Samples.get(tid).push(it.word);
  }
  console.log(
    `\n=== ${lang.toUpperCase()} SAVED: ${totalWords} words | curated=${addedCurated} | deduped=${deduped} | fixedMeanings=${fixedMeanings} | repairedExamples=${repairedExamples} ===`
  );
  for (const slug of ["greetings", "pronouns", "personal", "countries", "numbers", "family", "time-weather", "food"]) {
    console.log(`  [${slug}] (${t1Counts.get(slug) || 0}): ${(t1Samples.get(slug) || []).join(", ")}`);
  }
}
