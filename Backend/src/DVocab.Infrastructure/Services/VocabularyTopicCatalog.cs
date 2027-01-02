using System.Collections.Concurrent;
using System.Text.Json;
using DVocab.Application.DTOs;
using DVocab.Domain.Entities;

namespace DVocab.Infrastructure.Services;

public static class VocabularyTopicCatalog
{
    public sealed record TopicBucket(
        string TopicId,
        int OrderIndex,
        string Title,
        string Badge,
        List<Guid> ItemIds,
        List<string> SampleWords);

    private sealed record TopicSpec(
        string Slug,
        string Title,
        string Badge,
        string[] Keywords,
        string[]? PosHints = null);

    private static readonly ConcurrentDictionary<string, List<TopicBucket>> Cache = new();

    public static void ClearCache() => Cache.Clear();

    public static int ResolveTier(string? levelTag)
    {
        var t = (levelTag ?? "").Trim().ToUpperInvariant();
        if (t.Contains("A1") || t.Contains("HSK 1") || t.Contains("TOPIK 1")) return 1;
        if (t.Contains("A2") || t.Contains("HSK 2") || t.Contains("TOPIK 2")) return 2;
        if (t.Contains("B1") || t.Contains("HSK 3") || t.Contains("TOPIK 3")) return 3;
        if (t.Contains("B2") || t.Contains("HSK 4") || t.Contains("TOPIK 4")) return 4;
        if (t.Contains("C1") || t.Contains("HSK 5") || t.Contains("TOPIK 5")) return 5;
        if (t.Contains("C2") || t.Contains("HSK 6") || t.Contains("HSK 7") || t.Contains("TOPIK 6")) return 6;
        return 1;
    }

    public static List<TopicBucket> BuildTopicsForDeck(
        Guid deckId,
        string languageCode,
        string levelTag,
        List<(Guid Id, string Word, string MeaningVi, string? MeaningTarget, string PartOfSpeech, int OrderIndex, string? LanguageMetaJson)> items)
    {
        var cacheKey = $"{deckId}:{items.Count}";
        if (Cache.TryGetValue(cacheKey, out var cached))
            return cached;

        var specs = GetSpecsForDeck(levelTag);
        var buckets = new Dictionary<string, List<(Guid Id, string Word)>>(StringComparer.OrdinalIgnoreCase);
        foreach (var s in specs)
            buckets[s.Slug] = new List<(Guid, string)>();

        var verbSlug = specs.FirstOrDefault(s => s.Slug == "verbs")?.Slug;
        var adjSlug = specs.FirstOrDefault(s => s.Slug == "adjectives")?.Slug;
        var fallbackSlug = specs[^1].Slug;

        foreach (var item in items.OrderBy(i => i.OrderIndex))
        {
            // Priority 1: Use the verified pre-classified topicId persisted inside LanguageMetaJson!
            string? matched = ExtractPersistedTopicId(item.LanguageMetaJson);
            if (matched != null && !buckets.ContainsKey(matched))
                matched = null;

            var rawWord = (item.Word ?? "").Trim().ToLowerInvariant();
            var rawVi = (item.MeaningVi ?? "").ToLowerInvariant();
            var rawTarget = (item.MeaningTarget ?? "").ToLowerInvariant();
            var normWord = NormalizeTokenBlob(rawWord);
            var normBlob = NormalizeTokenBlob($"{rawWord} {rawVi} {rawTarget}");
            var pos = (item.PartOfSpeech ?? "").ToLowerInvariant();

            if (matched == null)
            {
                foreach (var spec in specs)
                {
                    if (spec.Slug == "pronouns")
                    {
                        if (pos.Contains("pronoun") || pos.Contains("đại từ") || pos.Contains("代词") || pos.Contains("대명사"))
                        {
                            matched = spec.Slug;
                            break;
                        }
                        foreach (var kw in spec.Keywords)
                        {
                            var k = kw.Trim().ToLowerInvariant();
                            if (k.Length == 0) continue;
                            bool isCjkOrHangul = k.Any(ch => (ch >= 0x4E00 && ch <= 0x9FFF) || (ch >= 0xAC00 && ch <= 0xD7A3));
                            bool hit = isCjkOrHangul
                                ? rawWord == k || rawWord.StartsWith(k, StringComparison.Ordinal)
                                : normWord.Contains($" {k} ", StringComparison.Ordinal);
                            if (hit)
                            {
                                matched = spec.Slug;
                                break;
                            }
                        }
                        if (matched != null) break;
                        continue;
                    }
                    if (spec.Keywords.Length == 0) continue;
                    foreach (var kw in spec.Keywords)
                    {
                        var k = kw.Trim().ToLowerInvariant();
                        if (k.Length == 0) continue;
                        bool isCjkOrHangul = k.Any(ch => (ch >= 0x4E00 && ch <= 0x9FFF) || (ch >= 0xAC00 && ch <= 0xD7A3));
                        bool hit = isCjkOrHangul
                            ? (rawWord == k || (k.Length >= 2 && rawWord.Contains(k, StringComparison.Ordinal)))
                            : normWord.Contains($" {k} ", StringComparison.Ordinal);
                        if (hit)
                        {
                            matched = spec.Slug;
                            break;
                        }
                    }
                    if (matched != null) break;
                }
            }

            if (matched == null)
            {
                if (verbSlug != null && (pos.Contains("verb") || pos.Contains("động từ") || pos.Contains("动词") || pos.Contains("동사")))
                    matched = verbSlug;
                else if (adjSlug != null && (pos.Contains("adj") || pos.Contains("adv") || pos.Contains("tính từ") || pos.Contains("trạng từ") || pos.Contains("形容词") || pos.Contains("형용사")))
                    matched = adjSlug;
                else
                    matched = fallbackSlug;
            }

            buckets[matched].Add((item.Id, item.Word ?? string.Empty));
        }

        // Build ordered final topic list; split oversized buckets (> 65 words) into bite-sized 40-word parts
        var result = new List<TopicBucket>();
        int order = 1;

        foreach (var spec in specs)
        {
            var list = buckets[spec.Slug];
            if (list.Count == 0) continue;

            if (list.Count <= 65)
            {
                result.Add(new TopicBucket(
                    spec.Slug,
                    order++,
                    spec.Title,
                    spec.Badge,
                    list.Select(x => x.Id).ToList(),
                    list.Take(4).Select(x => x.Word).ToList()));
            }
            else
            {
                int chunkSize = 45;
                int partNum = 1;
                for (int i = 0; i < list.Count; i += chunkSize)
                {
                    var slice = list.Skip(i).Take(chunkSize).ToList();
                    if (slice.Count < 10 && result.Count > 0 && result[^1].TopicId.StartsWith(spec.Slug))
                    {
                        // Merge tiny tail chunk into previous part so no awkward 3-word tail exists
                        var prev = result[^1];
                        prev.ItemIds.AddRange(slice.Select(x => x.Id));
                        continue;
                    }
                    result.Add(new TopicBucket(
                        $"{spec.Slug}-p{partNum}",
                        order++,
                        $"{spec.Title} — Phần {partNum}",
                        spec.Badge,
                        slice.Select(x => x.Id).ToList(),
                        slice.Take(4).Select(x => x.Word).ToList()));
                    partNum++;
                }
            }
        }

        Cache[cacheKey] = result;
        return result;
    }

    private static string? ExtractPersistedTopicId(string? metaJson)
    {
        if (string.IsNullOrWhiteSpace(metaJson) || !metaJson.Contains("topicId", StringComparison.OrdinalIgnoreCase))
            return null;
        try
        {
            using var doc = JsonDocument.Parse(metaJson);
            if (doc.RootElement.TryGetProperty("topicId", out var prop) ||
                doc.RootElement.TryGetProperty("TopicId", out prop))
            {
                var val = prop.GetString();
                if (!string.IsNullOrWhiteSpace(val)) return val.Trim();
            }
        }
        catch { }
        return null;
    }

    private static string NormalizeTokenBlob(string text)
    {
        var sb = new System.Text.StringBuilder(text.Length + 2);
        sb.Append(' ');
        foreach (var ch in text)
        {
            if (char.IsLetterOrDigit(ch)) sb.Append(ch);
            else sb.Append(' ');
        }
        sb.Append(' ');
        return sb.ToString();
    }

    private static List<TopicSpec> GetSpecsForDeck(string? levelTag)
    {
        var key = (levelTag ?? "").Trim().ToLowerInvariant();
        if (key == "ielts core")
            return new List<TopicSpec>
            {
                new("ielts-env", "Môi trường, Khí hậu & Phát triển bền vững", "IELTS Band 7+", Array.Empty<string>()),
                new("ielts-edu", "Giáo dục, Sư phạm & Nghiên cứu học thuật", "IELTS Band 7+", Array.Empty<string>()),
                new("ielts-tech", "Công nghệ số, AI & Đổi mới sáng tạo", "IELTS Band 7+", Array.Empty<string>()),
                new("ielts-soc", "Y tế cộng đồng, Nhân khẩu & Xã hội", "IELTS Band 7+", Array.Empty<string>()),
                new("ielts-econ", "Kinh tế vĩ mô, Thuế & Chính phủ", "IELTS Band 7+", Array.Empty<string>()),
                new("ielts-acad", "Từ vựng Viết luận & Lập luận Học thuật", "Writing Task 2", Array.Empty<string>()),
            };
        if (key == "ielts colloc")
            return new List<TopicSpec>
            {
                new("colloc-t1", "Writing Task 1 — Mô tả Biểu đồ & Số liệu", "Task 1", Array.Empty<string>()),
                new("colloc-t2", "Writing Task 2 — Collocations Lập luận", "Task 2", Array.Empty<string>()),
                new("colloc-spk", "Speaking — Thành ngữ & Diễn đạt tự nhiên", "Speaking", Array.Empty<string>()),
            };
        if (key == "toeic")
            return new List<TopicSpec>
            {
                new("toeic-contract", "Hợp đồng, Đàm phán & Pháp lý doanh nghiệp", "TOEIC RL", Array.Empty<string>()),
                new("toeic-finance", "Tài chính, Kế toán & Ngân sách", "TOEIC RL", Array.Empty<string>()),
                new("toeic-hr", "Nhân sự, Tuyển dụng & Đánh giá", "TOEIC RL", Array.Empty<string>()),
                new("toeic-ops", "Marketing, Logistics & Vận hành văn phòng", "TOEIC SW", Array.Empty<string>()),
            };
        if (key == "phrasal")
            return new List<TopicSpec>
            {
                new("pv-daily", "Cụm động từ (Phrasal Verbs) giao tiếp hằng ngày", "Phổ biến", Array.Empty<string>()),
                new("pv-work", "Cụm động từ công việc & học thuật", "Trọng tâm", Array.Empty<string>()),
                new("pv-irreg", "Động từ bất quy tắc thiết yếu (V1–V2–V3)", "Bất quy tắc", Array.Empty<string>()),
            };
        if (key == "lượng từ")
            return new List<TopicSpec>
            {
                new("zh-cl-common", "Lượng từ cho Người & Đồ vật thông dụng", "Phổ biến", Array.Empty<string>()),
                new("zh-cl-food", "Lượng từ cho Ăn uống & Vật chứa đựng", "Giao tiếp", Array.Empty<string>()),
                new("zh-cl-nature", "Lượng từ cho Động vật, Xe cộ & Thiên nhiên", "Phổ biến", Array.Empty<string>()),
                new("zh-cl-events", "Lượng từ cho Sự việc, Số lần & Tập hợp", "HSK 2-4", Array.Empty<string>()),
            };
        if (key == "k-drama")
            return new List<TopicSpec>
            {
                new("ko-comm-daily", "Giao tiếp đời sống & Công sở Hàn Quốc", "Phổ biến", Array.Empty<string>()),
                new("ko-kdrama", "Cảm xúc & Lời thoại K-Drama kinh điển", "K-Drama", Array.Empty<string>()),
                new("ko-comm-pat", "Cấu trúc ngữ pháp giao tiếp thông dụng", "TOPIK I-II", Array.Empty<string>()),
            };
        if (key == "thành ngữ")
            return new List<TopicSpec>
            {
                new("zh-id-effort", "Thành ngữ Học tập, Ý chí & Nỗ lực (成语)", "HSK 4-9", Array.Empty<string>()),
                new("zh-id-wisdom", "Thành ngữ Trí tuệ, Mưu lược & Đạo lý (成语)", "HSK 5-9", Array.Empty<string>()),
                new("zh-id-nature", "Thành ngữ Thiên nhiên, Phong cảnh & Muôn loài (成语)", "HSK 4-9", Array.Empty<string>()),
                new("zh-id-life", "Thành ngữ Đời sống & Đối nhân xử thế (成语)", "HSK 4-6", Array.Empty<string>()),
                new("ko-id-body", "Quán dụng ngữ Bộ phận cơ thể (관용어)", "TOPIK II", Array.Empty<string>()),
                new("ko-id-proverb", "Tục ngữ Hàn Quốc thông dụng (속담)", "TOPIK II", Array.Empty<string>()),
            };
        if (key == "thpt qg")
            return new List<TopicSpec>
            {
                new("thpt-edu", "Giáo dục, Học tập & Định hướng nghề nghiệp", "THPT QG", Array.Empty<string>()),
                new("thpt-env", "Môi trường, Thiên nhiên & Bảo tồn", "THPT QG", Array.Empty<string>()),
                new("thpt-tech", "Khoa học, Công nghệ & Đời sống số", "THPT QG", Array.Empty<string>()),
                new("thpt-soc", "Xã hội, Gia đình & Sức khỏe cộng đồng", "THPT QG", Array.Empty<string>()),
                new("thpt-culture", "Văn hóa, Lịch sử, Du lịch & Nghệ thuật", "THPT QG", Array.Empty<string>()),
                new("thpt-life", "Từ vựng Đọc hiểu & Đời sống cốt lõi", "THPT QG", Array.Empty<string>()),
            };
        if (key == "chuyên ngành")
            return new List<TopicSpec>
            {
                new("spec-med", "Y học, Dược phẩm & Chăm sóc sức khỏe", "Y tế", Array.Empty<string>()),
                new("spec-tech", "Công nghệ thông tin, Kỹ thuật & Cơ khí", "STEM", Array.Empty<string>()),
                new("spec-econ", "Kinh tế học, Tài chính & Thương mại", "Kinh tế", Array.Empty<string>()),
                new("spec-law", "Pháp lý, Chính trị & Quan hệ quốc tế", "Luật - Chính trị", Array.Empty<string>()),
                new("spec-sci", "Khoa học tự nhiên (Lý - Hóa - Sinh - Địa)", "Khoa học", Array.Empty<string>()),
                new("spec-arts", "Nhân văn, Kiến trúc & Nghệ thuật", "Học thuật", Array.Empty<string>()),
            };
        if (key == "mở rộng")
            return new List<TopicSpec>
            {
                new("ext-work", "Công sở, Quản trị & Nghề nghiệp hiện đại", "Nâng cao", Array.Empty<string>()),
                new("ext-travel", "Du lịch, Địa danh & Đô thị thế giới", "Nâng cao", Array.Empty<string>()),
                new("ext-media", "Báo chí, Văn học & Truyền thông", "Đọc báo", Array.Empty<string>()),
                new("ext-nature", "Thiên nhiên, Thời tiết & Sinh vật học", "Đọc hiểu", Array.Empty<string>()),
                new("ext-mind", "Tâm lý, Cảm xúc & Tư duy phản biện", "Nâng cao", Array.Empty<string>()),
                new("ext-daily", "Từ vựng Giao tiếp & Đời sống mở rộng", "Tổng hợp", Array.Empty<string>()),
            };
        if (key == "thương mại")
            return new List<TopicSpec>
            {
                new("zh-biz-trade", "Xuất nhập khẩu, Hợp đồng & Logistics", "BCT Thương mại", Array.Empty<string>()),
                new("zh-biz-fin", "Tài chính, Kế toán, Thuế & Ngân hàng", "BCT Tài chính", Array.Empty<string>()),
                new("zh-biz-mkt", "Marketing, Bán hàng & Thị trường", "BCT Kinh doanh", Array.Empty<string>()),
                new("zh-biz-office", "Quản trị Doanh nghiệp, Nhân sự & Công sở", "BCT Văn phòng", Array.Empty<string>()),
            };
        if (key == "khoa học")
            return new List<TopicSpec>
            {
                new("zh-spec-tech", "Công nghệ, Kỹ thuật, Khoa học & Tự nhiên", "Chuyên ngành", Array.Empty<string>()),
                new("zh-spec-med", "Y học, Dược phẩm & Đông Tây y", "Y tế", Array.Empty<string>()),
                new("zh-spec-law", "Pháp luật, Hành chính & Chính trị", "Pháp lý", Array.Empty<string>()),
                new("zh-spec-cult", "Văn hóa, Lịch sử, Triết học & Nghệ thuật Trung Hoa", "Văn hóa", Array.Empty<string>()),
            };
        if (key == "báo chí")
            return new List<TopicSpec>
            {
                new("zh-news-soc", "Xã hội, Chính sách, Giáo dục & Đô thị", "Đọc báo", Array.Empty<string>()),
                new("zh-news-econ", "Kinh tế, Công nghiệp & Phát triển thị trường", "Kinh tế", Array.Empty<string>()),
                new("zh-news-world", "Quốc tế, Ngoại giao & Toàn cầu hóa", "Thời sự", Array.Empty<string>()),
                new("zh-news-life", "Văn viết Hiện đại & Đời sống Hán-Việt", "Văn viết", Array.Empty<string>()),
            };
        if (key == "động từ tách")
            return new List<TopicSpec>
            {
                new("de-sep-daily", "Động từ tách sinh hoạt hằng ngày (A1–A2)", "Goethe A1-A2", Array.Empty<string>()),
                new("de-sep-work", "Động từ tách công việc & học tập (B1–B2)", "Goethe B1-B2", Array.Empty<string>()),
                new("de-verb-prep", "Động từ đi kèm Giới từ + Cách (Akk/Dat)", "Ngữ pháp Đức", Array.Empty<string>()),
            };
        if (key == "giao tiếp")
            return new List<TopicSpec>
            {
                new("comm-beg", "Cấu trúc giao tiếp Sơ cấp — Hằng ngày", "Sơ cấp", Array.Empty<string>()),
                new("comm-int", "Cấu trúc giao tiếp Trung cấp — Quan điểm", "Trung cấp", Array.Empty<string>()),
                new("comm-adv", "Cấu trúc giao tiếp Cao cấp — Công sở & Đàm phán", "Cao cấp", Array.Empty<string>()),
                new("zh-comm-beg", "Cấu trúc giao tiếp Tiếng Trung — Sơ cấp", "Sơ cấp", Array.Empty<string>()),
                new("zh-comm-int", "Cấu trúc giao tiếp Tiếng Trung — Trung cấp", "Trung cấp", Array.Empty<string>()),
                new("zh-comm-adv", "Cấu trúc giao tiếp Tiếng Trung — Cao cấp", "Cao cấp", Array.Empty<string>()),
                new("de-comm-beg", "Cấu trúc giao tiếp Tiếng Đức — Sơ cấp (A1–A2)", "Sơ cấp", Array.Empty<string>()),
                new("de-comm-int", "Cấu trúc giao tiếp Tiếng Đức — Trung cấp (B1–B2)", "Trung cấp", Array.Empty<string>()),
                new("de-comm-adv", "Cấu trúc giao tiếp Tiếng Đức — Cao cấp (C1–C2)", "Cao cấp", Array.Empty<string>()),
            };

        return GetSpecsForTier(ResolveTier(levelTag));
    }

    private static List<TopicSpec> GetSpecsForTier(int tier) => tier switch
    {
        1 => new List<TopicSpec>
        {
            new("greetings", "Chào hỏi và phép lịch sự cơ bản", "Phổ biến",
                new[] { "xin chào", "chào", "tạm biệt", "cảm ơn", "xin lỗi", "vui lòng", "làm ơn", "không có gì", "chúc", "hello", "goodbye", "thank", "sorry", "please", "excuse", "welcome", "你好", "再见", "谢谢", "对不起", "不客气", "请", "안녕", "감사", "죄송", "미안", "hallo", "danke", "bitte", "tschüss", "entschuldigung", "guten" }),
            new("pronouns", "Đại từ nhân xưng và cách xưng hô", "Phổ biến",
                new[] { "i", "you", "he", "she", "it", "we", "they", "me", "him", "her", "us", "them", "my", "your", "his", "our", "their", "myself", "yourself", "mr", "mrs", "ms", "miss", "sir", "madam", "who", "what", "which", "whose", "whom", "this", "that", "these", "those", "someone", "anyone", "everyone", "nobody", "我", "你", "您", "他", "她", "它", "我们", "你们", "他们", "大家", "自己", "谁", "什么", "这", "那", "先生", "小姐", "저", "나", "너", "우리", "그", "그녀", "당신", "자신", "누구", "무엇", "이것", "그것", "저것", "씨", "님", "ich", "du", "er", "sie", "es", "wir", "ihr", "mich", "dich", "uns", "euch", "mein", "dein", "sein", "unser", "euer", "herr", "frau", "wer", "was", "welch", "dieser", "jener", "jemand", "niemand" }),
            new("personal", "Thông tin cá nhân và giới thiệu bản thân", "Phổ biến",
                new[] { "tên", "tuổi", "sinh nhật", "địa chỉ", "số điện thoại", "email", "giới thiệu", "họ tên", "quê", "nghề", "nam", "nữ", "giới tính", "name", "age", "birthday", "address", "phone", "introduce", "hometown", "名字", "叫", "岁", "电话", "住", "이름", "나이", "생일", "주소", "전화", "heißen", "alter", "geburtstag", "adresse", "telefon" }),
            new("countries", "Quốc gia, quốc tịch và ngôn ngữ", "Phổ biến",
                new[] { "quốc gia", "đất nước", "việt nam", "trung quốc", "hàn quốc", "đức", "anh", "mỹ", "pháp", "nhật", "tiếng", "ngôn ngữ", "quốc tịch", "người nước ngoài", "country", "language", "nation", "english", "chinese", "korean", "german", "vietnam", "china", "korea", "germany", "中国", "汉语", "韩国", "英语", "越南", "国家", "한국", "중국", "영어", "나라", "언어", "deutschland", "sprache", "land", "ausland" }),
            new("numbers", "Số đếm, số thứ tự và số lượng", "Phổ biến",
                new[] { "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười", "trăm", "nghìn", "triệu", "số", "thứ nhất", "thứ hai", "bao nhiêu", "nhiều", "ít", "tất cả", "một nửa", "đôi", "cặp", "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "hundred", "thousand", "first", "second", "number", "count", "how many", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "百", "零", "多少", "几", "하나", "둘", "셋", "숫자", "몇", "eins", "zwei", "drei", "vier", "fünf", "zehn", "hundert", "zahl", "viel" }),
            new("family", "Gia đình và người thân", "Phổ biến",
                new[] { "gia đình", "bố", "mẹ", "cha", "anh trai", "chị gái", "em trai", "em gái", "ông", "bà", "con trai", "con gái", "vợ", "chồng", "bạn bè", "bạn thân", "người yêu", "họ hàng", "cô", "chú", "family", "father", "mother", "dad", "mom", "brother", "sister", "son", "daughter", "husband", "wife", "friend", "parent", "child", "baby", "爸爸", "妈妈", "哥哥", "姐姐", "弟弟", "妹妹", "儿子", "女儿", "家", "朋友", "가족", "아버지", "어머니", "형", "누나", "동생", "친구", "familie", "vater", "mutter", "bruder", "schwester", "kind", "freund", "eltern" }),
            new("time-weather", "Thời gian, ngày tháng và thời tiết", "Giao tiếp",
                new[] { "hôm nay", "ngày mai", "hôm qua", "tuần", "tháng", "năm", "giờ", "phút", "giây", "sáng", "trưa", "chiều", "tối", "đêm", "thứ ", "chủ nhật", "mùa", "xuân", "hạ", "thu", "đông", "thời tiết", "nắng", "mưa", "gió", "tuyết", "nóng", "lạnh", "mát", "today", "tomorrow", "yesterday", "week", "month", "year", "hour", "minute", "morning", "afternoon", "evening", "night", "monday", "sunday", "season", "weather", "rain", "sun", "snow", "wind", "cold", "hot", "今天", "明天", "昨天", "星期", "月", "年", "点", "分钟", "天气", "下雨", "冷", "热", "오늘", "내일", "어제", "시간", "날씨", "비", "눈", "봄", "여름", "heute", "morgen", "gestern", "woche", "monat", "jahr", "uhr", "zeit", "wetter", "regen", "sonne", "kalt", "warm" }),
            new("food", "Đồ ăn, thức uống và nhà hàng", "Giao tiếp",
                new[] { "ăn", "uống", "cơm", "bánh", "thịt", "cá", "rau", "trái cây", "hoa quả", "táo", "trứng", "sữa", "trà", "cà phê", "nước", "bia", "rượu", "nhà hàng", "quán ăn", "bữa sáng", "bữa trưa", "bữa tối", "ngon", "ngọt", "cay", "mặn", "đói", "khát", "food", "eat", "drink", "rice", "bread", "meat", "fish", "fruit", "apple", "egg", "milk", "tea", "coffee", "water", "restaurant", "breakfast", "lunch", "dinner", "delicious", "hungry", "吃", "喝", "米饭", "菜", "水果", "苹果", "茶", "水", "杯子", "饭店", "음식", "먹다", "마시다", "밥", "물", "커피", "빵", "과일", "식당", "essen", "trinken", "brot", "wasser", "kaffee", "tee", "fleisch", "obst", "apfel", "restaurant", "frühstück" }),
            new("home", "Nhà cửa, đồ vật và sinh hoạt hằng ngày", "Giao tiếp",
                new[] { "nhà", "phòng", "bàn", "ghế", "giường", "cửa", "cửa sổ", "bếp", "nhà vệ sinh", "tivi", "máy tính", "điện thoại", "sách", "bút", "túi", "chìa khóa", "đồng hồ", "ngủ", "thức dậy", "tắm", "rửa", "dọn", "quần áo", "áo", "quần", "giày", "mũ", "house", "home", "room", "table", "chair", "bed", "door", "window", "kitchen", "computer", "book", "pen", "bag", "key", "clock", "sleep", "wake", "clothes", "shirt", "shoe", "桌子", "椅子", "电视", "电脑", "书", "睡觉", "衣服", "房间", "집", "방", "책상", "의자", "침대", "문", "책", "옷", "자다", "haus", "wohnung", "zimmer", "tisch", "stuhl", "bett", "tür", "fenster", "küche", "buch", "kleidung", "schlafen" }),
            new("school-work", "Trường học, học tập và nghề nghiệp", "Giao tiếp",
                new[] { "trường", "học", "sinh viên", "học sinh", "giáo viên", "thầy", "cô giáo", "lớp", "bài tập", "thi", "điểm", "đại học", "thư viện", "công việc", "làm việc", "bác sĩ", "kỹ sư", "công ty", "văn phòng", "nhân viên", "school", "study", "learn", "student", "teacher", "class", "lesson", "homework", "exam", "university", "library", "work", "job", "doctor", "office", "company", "学校", "学习", "学生", "老师", "同学", "工作", "医生", "公司", "학교", "공부", "학생", "선생님", "수업", "직업", "회사", "일", "schule", "lernen", "schüler", "student", "lehrer", "arbeit", "beruf", "arzt", "büro", "firma" }),
            new("travel", "Di chuyển, phương tiện và hỏi đường", "Giao tiếp",
                new[] { "đi", "đến", "về", "xe", "ô tô", "xe buýt", "tàu", "máy bay", "xe đạp", "sân bay", "nhà ga", "đường", "phố", "trái", "phải", "thẳng", "gần", "xa", "bản đồ", "vé", "du lịch", "khách sạn", "bệnh viện", "ngân hàng", "công viên", "go", "come", "car", "bus", "train", "plane", "airport", "station", "street", "road", "left", "right", "straight", "near", "far", "map", "ticket", "travel", "hotel", "park", "去", "来", "车", "出租车", "飞机", "火车", "路", "医院", "商店", "가다", "오다", "버스", "지하철", "기차", "비행기", "길", "역", "여행", "fahren", "gehen", "auto", "bus", "zug", "flugzeug", "bahnhof", "straße", "links", "rechts", "reise", "hotel" }),
            new("shopping", "Mua sắm, tiền bạc và màu sắc", "Giao tiếp",
                new[] { "mua", "bán", "tiền", "giá", "đắt", "rẻ", "cửa hàng", "siêu thị", "chợ", "thẻ", "thanh toán", "màu", "đỏ", "xanh", "vàng", "trắng", "đen", "hồng", "tím", "cam", "nâu", "xám", "buy", "sell", "money", "price", "expensive", "cheap", "shop", "store", "market", "pay", "color", "colour", "red", "blue", "green", "yellow", "white", "black", "pink", "买", "卖", "钱", "块", "贵", "便宜", "颜色", "红", "白", "黑", "사다", "팔다", "돈", "값", "비싸다", "싸다", "가게", "시장", "색", "빨간", "파란", "kaufen", "verkaufen", "geld", "preis", "teuer", "billig", "geschäft", "farbe", "rot", "blau", "grün", "weiß", "schwarz" }),
            new("health", "Cơ thể, sức khỏe và cảm xúc", "Cơ bản",
                new[] { "cơ thể", "đầu", "mắt", "tai", "mũi", "miệng", "tay", "chân", "tim", "bụng", "ốm", "bệnh", "đau", "thuốc", "khỏe", "mệt", "vui", "buồn", "giận", "sợ", "thích", "yêu", "ghét", "hạnh phúc", "body", "head", "eye", "ear", "nose", "mouth", "hand", "foot", "heart", "sick", "ill", "pain", "medicine", "healthy", "tired", "happy", "sad", "angry", "love", "like", "身体", "病", "药", "高兴", "开心", "累", "喜欢", "爱", "몸", "머리", "눈", "손", "발", "아프다", "약", "기쁘다", "슬프다", "좋아하다", "사랑", "körper", "kopf", "auge", "hand", "fuß", "krank", "gesund", "müde", "glücklich", "traurig", "lieben" }),
            new("grammar-words", "Giới từ, liên từ và mạo từ cơ bản", "Ngữ pháp", Array.Empty<string>()),
            new("verbs", "Động từ hành động thiết yếu hằng ngày", "Trọng tâm", Array.Empty<string>()),
            new("adjectives", "Tính từ & Trạng từ mô tả cơ bản", "Trọng tâm", Array.Empty<string>()),
            new("core-extra", "Từ vựng nền tảng mở rộng", "Nền tảng", Array.Empty<string>())
        },

        2 => new List<TopicSpec>
        {
            new("social", "Giao tiếp hằng ngày và quan hệ xã hội", "Phổ biến",
                new[] { "gặp", "hẹn", "mời", "giúp", "nói chuyện", "trò chuyện", "hỏi", "trả lời", "đồng ý", "từ chối", "lịch sự", "hàng xóm", "đồng nghiệp", "bạn bè", "tiệc", "quà", "meet", "invite", "help", "talk", "chat", "ask", "answer", "agree", "party", "gift", "neighbor", "colleague", "帮助", "准备", "介绍", "欢迎", "希望", "约", "만나다", "초대", "돕다", "약속", "선물", "파티", "treffen", "einladen", "helfen", "sprechen", "fragen", "antworten", "geschenk", "nachbar" }),
            new("hobbies", "Sở thích, giải trí, thể thao và âm nhạc", "Phổ biến",
                new[] { "sở thích", "thể thao", "bóng đá", "bơi", "chạy", "nhạc", "hát", "nhảy", "phim", "chụp ảnh", "vẽ", "chơi", "game", "đọc sách", "câu lạc bộ", "concert", "hobby", "sport", "football", "soccer", "swim", "run", "music", "song", "sing", "dance", "movie", "film", "photo", "paint", "play", "运动", "踢足球", "游泳", "跑步", "唱歌", "跳舞", "电影", "音乐", "爱好", "취미", "운동", "축구", "수영", "음악", "노래", "영화", "사진", "hobby", "sport", "fußball", "schwimmen", "musik", "singen", "film", "foto", "spielen" }),
            new("travel", "Du lịch, khách sạn và trải nghiệm", "Phổ biến",
                new[] { "du lịch", "chuyến đi", "hành lý", "hộ chiếu", "khách sạn", "đặt phòng", "biển", "núi", "đảo", "phong cảnh", "máy bay", "vé", "hướng dẫn", "kỳ nghỉ", "travel", "trip", "luggage", "passport", "hotel", "book", "beach", "mountain", "island", "view", "vacation", "holiday", "flight", "旅游", "行李", "护照", "宾馆", "风景", "假期", "机票", "여행", "호텔", "예약", "바다", "산", "공항", "휴가", "reise", "urlaub", "koffer", "pass", "hotel", "strand", "berg", "flug", "ticket" }),
            new("shopping", "Mua sắm, thời trang và dịch vụ", "Giao tiếp",
                new[] { "quần áo", "váy", "áo khoác", "giày", "túi", "kích cỡ", "thử đồ", "giảm giá", "hóa đơn", "tiền mặt", "thẻ", "bưu điện", "ngân hàng", "cắt tóc", "giặt", "fashion", "dress", "coat", "jacket", "size", "discount", "sale", "receipt", "cash", "credit", "bank", "post", "service", "穿", "件", "便宜", "贵", "打折", "信用卡", "银行", "邮局", "쇼핑", "옷", "신발", "할인", "계산", "카드", "은행", "우체국", "kleidung", "kleid", "jacke", "größe", "rabatt", "rechnung", "bank", "post", "kasse" }),
            new("food", "Ẩm thực, nấu nướng và dinh dưỡng", "Giao tiếp",
                new[] { "nấu", "món ăn", "thực đơn", "nguyên liệu", "gia vị", "đường", "muối", "dầu", "canh", "súp", "mì", "thịt", "hải sản", "rau", "ngọt", "chua", "cay", "đắng", "tươi", "cook", "dish", "menu", "recipe", "sugar", "salt", "soup", "noodle", "vegetable", "fresh", "sweet", "sour", "spicy", "taste", "做饭", "菜单", "面条", "汤", "甜", "辣", "新鲜", "味道", "요리", "메뉴", "국", "면", "달다", "맵다", "짜다", "맛", "kochen", "gericht", "speisekarte", "zucker", "salz", "suppe", "gemüse", "frisch", "süß" }),
            new("work", "Công việc, văn phòng và lịch hẹn", "Giao tiếp",
                new[] { "công việc", "văn phòng", "cuộc họp", "lịch hẹn", "sếp", "giám đốc", "nhân viên", "khách hàng", "lương", "hợp đồng", "dự án", "báo cáo", "bận", "rảnh", "nghỉ phép", "office", "meeting", "appointment", "boss", "manager", "staff", "customer", "salary", "project", "report", "busy", "free", "上班", "会议", "经理", "同事", "客人", "忙", "计划", "회사", "회의", "사장", "직원", "손님", "월급", "바쁘다", "arbeit", "büro", "termin", "chef", "kollege", "kunde", "gehalt", "projekt" }),
            new("health", "Sức khỏe, bệnh viện và thói quen tốt", "Thiết yếu",
                new[] { "sức khỏe", "bệnh viện", "bác sĩ", "y tá", "khám", "cảm cúm", "sốt", "ho", "đau đầu", "đau bụng", "thuốc", "nghỉ ngơi", "tập thể dục", "ngủ", "thói quen", "health", "hospital", "nurse", "fever", "cough", "headache", "cold", "rest", "exercise", "habit", "生病", "发烧", "咳嗽", "头疼", "休息", "健康", "锻炼", "건강", "병원", "의사", "감기", "열", "기침", "약국", "쉬다", "gesundheit", "krankenhaus", "arzt", "fieber", "husten", "schmerz", "medikament", "apotheke" }),
            new("nature", "Thiên nhiên, động vật và môi trường", "Phổ biến",
                new[] { "thiên nhiên", "cây", "hoa", "rừng", "sông", "hồ", "biển", "động vật", "chó", "mèo", "chim", "cá", "ngựa", "bầu trời", "mây", "trăng", "sao", "không khí", "môi trường", "nature", "tree", "flower", "forest", "river", "lake", "sea", "animal", "dog", "cat", "bird", "sky", "cloud", "moon", "star", "air", "environment", "树", "花", "河", "动物", "狗", "猫", "鸟", "天空", "环境", "자연", "나무", "꽃", "강", "동물", "개", "고양이", "새", "하늘", "환경", "natur", "baum", "blume", "wald", "fluss", "see", "tier", "hund", "katze", "vogel", "himmel", "umwelt" }),
            new("tech", "Công nghệ cơ bản, điện thoại và mạng", "Hiện đại",
                new[] { "máy tính", "điện thoại", "mạng", "internet", "email", "tin nhắn", "ứng dụng", "mật khẩu", "tải", "gửi", "ảnh", "video", "màn hình", "pin", "wifi", "computer", "phone", "mobile", "internet", "message", "app", "password", "download", "send", "video", "screen", "battery", "手机", "网络", "短信", "发邮件", "照片", "电脑", "인터넷", "휴대폰", "메시지", "이메일", "컴퓨터", "사진", "핸드폰", "computer", "handy", "internet", "nachricht", "passwort", "bildschirm", "herunterladen" }),
            new("city", "Nhà ở, thành phố và địa điểm công cộng", "Giao tiếp",
                new[] { "thành phố", "làng", "quận", "đường", "cầu", "tòa nhà", "tầng", "căn hộ", "thuê nhà", "bảo tàng", "rạp chiếu phim", "nhà hát", "quảng trường", "công viên", "giao thông", "city", "town", "village", "bridge", "building", "floor", "apartment", "rent", "museum", "cinema", "theater", "square", "traffic", "城市", "楼", "公寓", "租", "博物馆", "电影院", "交通", "도시", "아파트", "건물", "박물관", "극장", "공원", "교통", "stadt", "dorf", "gebäude", "wohnung", "miete", "museum", "kino", "verkehr" }),
            new("education", "Giáo dục, thi cử và kỹ năng học", "Trọng tâm",
                new[] { "học", "thi", "kiểm tra", "điểm", "ôn tập", "từ vựng", "ngữ pháp", "phát âm", "đọc", "viết", "nghe", "nói", "hiểu", "nhớ", "quên", "từ điển", "exam", "test", "score", "grade", "review", "vocabulary", "grammar", "read", "write", "listen", "speak", "understand", "remember", "forget", "dictionary", "考试", "成绩", "复习", "预习", "词典", "语法", "问题", "시험", "성적", "복습", "단어", "문법", "사전", "질문", "prüfung", "note", "üben", "wörterbuch", "grammatik", "verstehen", "erinnern", "vergessen" }),
            new("verbs", "Động từ sinh hoạt & tương tác sơ cấp", "Trọng tâm", Array.Empty<string>()),
            new("adjectives", "Tính từ & Trạng từ miêu tả chi tiết", "Trọng tâm", Array.Empty<string>()),
            new("core-extra", "Từ vựng giao tiếp sơ cấp mở rộng", "Tổng hợp", Array.Empty<string>())
        },

        3 => new List<TopicSpec>
        {
            new("career", "Công sở, nghề nghiệp và phỏng vấn", "Phổ biến",
                new[] { "nghề", "phỏng vấn", "hồ sơ", "kinh nghiệm", "kỹ năng", "ứng tuyển", "công ty", "doanh nghiệp", "thăng chức", "đồng nghiệp", "nhiệm vụ", "trách nhiệm", "lương", "hợp đồng", "career", "interview", "resume", "cv", "experience", "skill", "apply", "promote", "responsibility", "contract", "colleague", "company", "面试", "经验", "能力", "招聘", "职业", "合同", "责任", "면접", "경험", "능력", "취업", "직장", "계약", "책임", "bewerbung", "vorstellungsgespräch", "erfahrung", "fähigkeit", "beruf", "vertrag", "verantwortung" }),
            new("education", "Giáo dục đại học, nghiên cứu và kỹ năng", "Trọng tâm",
                new[] { "giáo dục", "đại học", "tốt nghiệp", "học bổng", "chuyên ngành", "nghiên cứu", "bài giảng", "luận văn", "kiến thức", "phương pháp", "khóa học", "chứng chỉ", "education", "graduate", "scholarship", "major", "research", "lecture", "thesis", "knowledge", "method", "course", "certificate", "教育", "毕业", "奖学金", "专业", "研究", "知识", "方法", "课程", "교육", "졸업", "장학금", "전공", "연구", "지식", "방법", "강의", "bildung", "studium", "abschluss", "stipendium", "forschung", "wissen", "methode", "kurs" }),
            new("tech-media", "Công nghệ số, truyền thông và Internet", "Hiện đại",
                new[] { "công nghệ", "kỹ thuật", "dữ liệu", "phần mềm", "thiết bị", "trí tuệ", "mạng xã hội", "tin tức", "báo chí", "quảng cáo", "truyền hình", "thông tin", "technology", "software", "data", "device", "digital", "social media", "news", "press", "advertisement", "information", "online", "科技", "技术", "软件", "数据", "新闻", "广告", "信息", "网络", "기술", "데이터", "뉴스", "광고", "정보", "미디어", "온라인", "technologie", "technik", "daten", "software", "nachrichten", "werbung", "medien", "information" }),
            new("economy", "Kinh tế, tài chính cá nhân và tiêu dùng", "Trọng tâm",
                new[] { "kinh tế", "tài chính", "tiết kiệm", "chi tiêu", "thu nhập", "giá cả", "thị trường", "khách hàng", "sản phẩm", "chất lượng", "thương hiệu", "đầu tư", "economy", "finance", "save", "spend", "income", "market", "product", "quality", "brand", "invest", "budget", "consumer", "经济", "市场", "产品", "质量", "价格", "消费", "收入", "节约", "경제", "시장", "제품", "품질", "소비", "수입", "저축", "가격", "wirtschaft", "finanzen", "sparen", "einkommen", "markt", "produkt", "qualität", "preis" }),
            new("culture", "Du lịch tự túc, văn hóa và lễ hội", "Phổ biến",
                new[] { "văn hóa", "truyền thống", "lễ hội", "lịch sử", "di sản", "phong tục", "tôn giáo", "tín ngưỡng", "kỷ niệm", "tổ chức", "khám phá", "hành trình", "culture", "tradition", "festival", "history", "heritage", "custom", "celebrate", "explore", "journey", "文化", "传统", "节日", "历史", "风俗", "习惯", "庆祝", "문화", "전통", "축제", "역사", "명절", "풍습", "기념", "kultur", "tradition", "fest", "geschichte", "brauch", "feiern", "entdecken" }),
            new("lifestyle", "Sức khỏe, tâm lý và lối sống cân bằng", "Phổ biến",
                new[] { "tâm lý", "căng thẳng", "áp lực", "cân bằng", "lối sống", "dinh dưỡng", "giấc ngủ", "bảo hiểm", "chữa trị", "phòng ngừa", "thư giãn", "năng lượng", "stress", "pressure", "balance", "lifestyle", "nutrition", "insurance", "treatment", "prevent", "relax", "energy", "mental", "压力", "放松", "心理", "饮食", "保险", "治疗", "营养", "스트레스", "심리", "건강", "생활", "치료", "예방", "휴식", "stress", "druck", "ernährung", "lebensstil", "versicherung", "behandlung", "entspannung" }),
            new("environment", "Môi trường, khí hậu và năng lượng xanh", "Trọng tâm thi",
                new[] { "môi trường", "ô nhiễm", "rác thải", "tái chế", "khí hậu", "năng lượng", "bảo vệ", "thiên tai", "bão", "lũ", "hạn hán", "tài nguyên", "tiết kiệm điện", "environment", "pollution", "waste", "recycle", "climate", "energy", "protect", "disaster", "resource", "green", "污染", "垃圾", "保护", "气候", "能源", "自然", "环保", "오염", "쓰레기", "재활용", "기후", "에너지", "보호", "자원", "umwelt", "verschmutzung", "müll", "recyceln", "klima", "energie", "schutz", "ressource" }),
            new("society", "Xã hội, cộng đồng và luật lệ đời sống", "Trọng tâm thi",
                new[] { "xã hội", "cộng đồng", "luật", "quy định", "quyền", "nghĩa vụ", "an toàn", "giao thông", "dân số", "tình nguyện", "công dân", "chính phủ", "society", "community", "law", "rule", "regulation", "right", "safety", "population", "volunteer", "citizen", "government", "社会", "法律", "规定", "安全", "人口", "政府", "公共", "사회", "법", "규칙", "안전", "인구", "봉사", "정부", "gesellschaft", "gesetz", "regel", "sicherheit", "bevölkerung", "bürger", "regierung" }),
            new("opinion", "Cảm xúc, thái độ và tranh luận quan điểm", "Giao tiếp",
                new[] { "quan điểm", "ý kiến", "suy nghĩ", "tin tưởng", "nghi ngờ", "lo lắng", "thất vọng", "tự hào", "ngạc nhiên", "thuyết phục", "phản đối", "ủng hộ", "lý do", "kết luận", "opinion", "view", "believe", "doubt", "worry", "disappoint", "proud", "surprise", "persuade", "support", "oppose", "reason", "conclusion", "看法", "意见", "相信", "担心", "骄傲", "反对", "支持", "理由", "의견", "생각", "믿다", "걱정", "실망", "찬성", "반대", "이유", "meinung", "ansicht", "glauben", "zweifel", "sorge", "stolz", "überzeugen", "grund" }),
            new("arts", "Nghệ thuật, điện ảnh, sách báo và sáng tạo", "Văn hóa",
                new[] { "nghệ thuật", "hội họa", "kiến trúc", "tác phẩm", "nhà văn", "tiểu thuyết", "thơ", "sân khấu", "đạo diễn", "diễn viên", "sáng tạo", "thiết kế", "triển lãm", "art", "architecture", "novel", "poem", "author", "stage", "director", "actor", "creative", "design", "exhibition", "艺术", "文学", "小说", "作家", "设计", "表演", "展览", "예술", "문학", "소설", "작가", "디자인", "공연", "전시", "kunst", "literatur", "roman", "autor", "kreativ", "design", "ausstellung" }),
            new("verbs", "Động từ giao tiếp & tư duy trung cấp", "Trọng tâm", Array.Empty<string>()),
            new("adjectives", "Tính từ mô tả tính cách & đánh giá", "Trọng tâm", Array.Empty<string>()),
            new("grammar-words", "Liên từ, trạng từ mạch lạc câu văn", "Ngữ pháp",
                new[] { "tuy nhiên", "mặc dù", "bởi vì", "do đó", "vì vậy", "ngoài ra", "hơn nữa", "thay vì", "trong khi", "nếu", "trừ khi", "however", "although", "though", "because", "therefore", "moreover", "besides", "instead", "while", "unless", "whereas", "虽然", "但是", "因为", "所以", "而且", "不过", "既然", "只要", "하지만", "그러나", "따라서", "게다가", "때문에", "비록", "obwohl", "jedoch", "deshalb", "außerdem", "trotzdem", "während", "weil" }),
            new("core-extra", "Từ vựng trung cấp thực tế mở rộng", "Tổng hợp", Array.Empty<string>())
        },

        4 => new List<TopicSpec>
        {
            new("business", "Kinh doanh, quản trị và thị trường lao động", "Trọng tâm thi",
                new[] { "kinh doanh", "quản lý", "doanh nghiệp", "thị trường", "cạnh tranh", "chiến lược", "lợi nhuận", "đầu tư", "thương mại", "xuất khẩu", "nhập khẩu", "khởi nghiệp", "tuyển dụng", "business", "management", "enterprise", "competition", "strategy", "profit", "investment", "trade", "export", "import", "startup", "labor", "commercial", "商业", "管理", "企业", "竞争", "利润", "投资", "贸易", "经营", "경영", "기업", "경쟁", "이익", "투자", "무역", "사업", "geschäft", "unternehmen", "wettbewerb", "strategie", "gewinn", "investition", "handel", "arbeitsmarkt" }),
            new("science", "Khoa học, công nghệ và đổi mới sáng tạo", "Trọng tâm thi",
                new[] { "khoa học", "thí nghiệm", "phát minh", "đổi mới", "kỹ thuật", "tự động", "trí tuệ", "mạng", "hệ thống", "thiết bị", "nghiên cứu", "khám phá", "science", "experiment", "invent", "innovation", "automatic", "system", "research", "discovery", "laboratory", "scientific", "科学", "实验", "发明", "创新", "系统", "技术", "研究", "과학", "실험", "발명", "혁신", "시스템", "연구", "개발", "wissenschaft", "experiment", "erfindung", "innovation", "system", "forschung", "entwicklung" }),
            new("society", "Xã hội hiện đại, đô thị hóa và toàn cầu hóa", "Trọng tâm thi",
                new[] { "xã hội", "đô thị", "toàn cầu", "di cư", "dân số", "thế hệ", "bình đẳng", "giàu nghèo", "phát triển", "hiện đại", "cộng đồng", "quốc tế", "society", "urban", "global", "migration", "generation", "equality", "poverty", "modern", "international", "demographic", "社会", "城市化", "全球", "发展", "现代", "平等", "国际", "사회", "도시", "세계화", "세대", "평등", "국제", "발전", "gesellschaft", "globalisierung", "generation", "gleichheit", "entwicklung", "international" }),
            new("environment", "Môi trường, phát triển bền vững và tài nguyên", "Trọng tâm thi",
                new[] { "bền vững", "sinh thái", "môi trường", "khí thải", "ô nhiễm", "tài nguyên", "năng lượng", "tái tạo", "bảo tồn", "khí hậu", "rừng", "nước sạch", "sustainable", "ecology", "emission", "pollution", "renewable", "conservation", "climate", "ecosystem", "碳", "生态", "可持续", "环境", "资源", "保护", "能源", "지속", "생태", "환경", "자원", "기후", "오염", "보존", "nachhaltig", "ökologie", "umwelt", "ressource", "klima", "energie", "schutz" }),
            new("education", "Giáo dục, học thuật và định hướng sự nghiệp", "Phổ biến",
                new[] { "học thuật", "đào tạo", "giáo dục", "chuyên môn", "bằng cấp", "kỹ năng", "tư duy", "thành tích", "giảng viên", "học viện", "năng lực", "academic", "training", "qualification", "degree", "discipline", "achievement", "curriculum", "institute", "学术", "培训", "学位", "专业", "能力", "教育", "思维", "학문", "교육", "학위", "자격", "훈련", "전공", "성취", "akademisch", "ausbildung", "abschluss", "qualifikation", "bildung", "fähigkeit" }),
            new("health-psych", "Y tế, tâm lý học và phúc lợi cộng đồng", "Phổ biến",
                new[] { "y tế", "tâm lý", "chẩn đoán", "điều trị", "phẫu thuật", "miễn dịch", "dịch bệnh", "phúc lợi", "chăm sóc", "cảm xúc", "hành vi", "nhận thức", "medical", "psychology", "diagnosis", "therapy", "surgery", "immune", "welfare", "behavior", "cognitive", "医疗", "心理", "诊断", "治疗", "福利", "行为", "认知", "의료", "심리", "진단", "치료", "복지", "행동", "인식", "medizin", "psychologie", "diagnose", "therapie", "verhalten", "gesundheit" }),
            new("media", "Truyền thông, báo chí và văn hóa đại chúng", "Hiện đại",
                new[] { "truyền thông", "báo chí", "phóng viên", "biên tập", "dư luận", "quảng cáo", "khán giả", "độc giả", "xu hướng", "giải trí", "phát sóng", "media", "journalism", "reporter", "editor", "public opinion", "audience", "trend", "broadcast", "publish", "媒体", "记者", "舆论", "观众", "流行", "趋势", "出版", "언론", "기자", "여론", "대중", "유행", "방송", "출판", "medien", "presse", "journalist", "öffentlichkeit", "publikum", "trend" }),
            new("law-policy", "Pháp luật, chính sách và trách nhiệm công dân", "Học thuật",
                new[] { "pháp luật", "chính sách", "quy định", "tòa án", "thẩm phán", "tội phạm", "vi phạm", "phạt", "quyền lợi", "hiến pháp", "nhà nước", "cải cách", "law", "policy", "court", "judge", "crime", "violate", "penalty", "constitution", "state", "reform", "legal", "法律", "政策", "法院", "犯罪", "规定", "权利", "改革", "법률", "정책", "법원", "범죄", "규정", "권리", "개혁", "recht", "gesetz", "politik", "gericht", "strafe", "staat", "reform" }),
            new("argument", "Lập luận, phân tích và so sánh quan điểm", "Viết luận",
                new[] { "phân tích", "chứng minh", "nguyên nhân", "hậu quả", "ảnh hưởng", "tác động", "so sánh", "ưu điểm", "nhược điểm", "giải pháp", "mục tiêu", "giả thuyết", "kết quả", "analyze", "evidence", "cause", "consequence", "impact", "influence", "compare", "advantage", "disadvantage", "solution", "objective", "factor", "分析", "证明", "原因", "结果", "影响", "缺点", "优点", "解决", "분석", "증거", "원인", "결과", "영향", "장점", "단점", "해결", "analyse", "beweis", "ursache", "folge", "einfluss", "vorteil", "nachteil", "lösung" }),
            new("verbs", "Động từ học thuật & chuyên môn B2", "Trọng tâm", Array.Empty<string>()),
            new("adjectives", "Tính từ & Trạng từ sắc thái nâng cao", "Trọng tâm", Array.Empty<string>()),
            new("core-extra", "Từ vựng chứng chỉ B2 mở rộng", "Tổng hợp", Array.Empty<string>())
        },

        5 => new List<TopicSpec>
        {
            new("macro-econ", "Kinh tế vĩ mô, tài chính và chính sách công", "Học thuật",
                new[] { "lạm phát", "tăng trưởng", "ngân sách", "thuế", "tài chính", "đầu tư", "cổ phiếu", "kinh tế", "chính sách", "trợ cấp", "khủng hoảng", "inflation", "fiscal", "monetary", "budget", "tax", "subsidy", "recession", "asset", "capital", "equity", "通货膨胀", "财政", "预算", "税收", "资本", "危机", "经济", "재정", "예산", "세금", "자본", "경기", "투자", "경제", "inflation", "haushalt", "steuer", "kapital", "finanz", "wirtschaft", "krise" }),
            new("deep-sci", "Khoa học chuyên sâu, trí tuệ nhân tạo và y sinh", "Học thuật",
                new[] { "gen", "tế bào", "phân tử", "thuật toán", "trí tuệ nhân tạo", "vũ trụ", "vật lý", "hóa học", "sinh học", "lượng tử", "thần kinh", "gene", "cell", "molecule", "algorithm", "quantum", "neural", "physics", "chemistry", "biology", "biotech", "基因", "细胞", "分子", "算法", "物理", "化学", "生物", "유전자", "세포", "알고리즘", "물리", "화학", "생물", "gen", "zelle", "molekül", "algorithmus", "physik", "chemie", "biologie" }),
            new("politics", "Chính trị, ngoại giao và pháp lý quốc tế", "Trọng tâm thi",
                new[] { "chính trị", "ngoại giao", "hiệp định", "chủ quyền", "dân chủ", "nghị viện", "bầu cử", "xung đột", "hòa bình", "nhân quyền", "trừng phạt", "politics", "diplomacy", "treaty", "sovereignty", "democracy", "parliament", "election", "conflict", "sanction", "legislation", "政治", "外交", "条约", "主权", "民主", "选举", "冲突", "정치", "외교", "조약", "주권", "민주", "선거", "갈등", "politik", "diplomatie", "vertrag", "demokratie", "wahl", "konflikt", "gesetzgebung" }),
            new("philosophy", "Triết học, tâm lý và tư duy phản biện", "Học thuật",
                new[] { "triết học", "đạo đức", "nhận thức", "ý thức", "logic", "phản biện", "nghịch lý", "bản chất", "giá trị", "tư tưởng", "định kiến", "philosophy", "ethics", "morality", "consciousness", "paradox", "critical", "prejudice", "bias", "ideology", "essence", "哲学", "道德", "意识", "逻辑", "偏见", "本质", "思想", "철학", "도덕", "윤리", "논리", "편견", "본질", "사상", "philosophie", "ethik", "moral", "bewusstsein", "logik", "vorurteil", "wesen" }),
            new("literature", "Văn học, nghệ thuật và phê bình văn hóa", "Văn hóa",
                new[] { "văn học", "thẩm mỹ", "biểu tượng", "ẩn dụ", "phê bình", "di sản", "kịch", "hài kịch", "bi kịch", "tác giả", "phong cách", "literature", "aesthetic", "symbol", "metaphor", "critique", "tragedy", "comedy", "narrative", "genre", "文学", "审美", "象征", "隐喻", "批评", "风格", "遗产", "문학", "미학", "상징", "비평", "서사", "양식", "literatur", "ästhetik", "symbol", "metapher", "kritik", "stil" }),
            new("ecology", "Môi trường, sinh thái và khủng hoảng khí hậu", "Trọng tâm thi",
                new[] { "sinh thái", "đa dạng sinh học", "tuyệt chủng", "khí hậu", "hiệu ứng nhà kính", "băng tan", "năng lượng", "tài nguyên", "bền vững", "biodiversity", "extinction", "greenhouse", "ecosystem", "carbon", "deforestation", "sustainable", "生态", "灭绝", "温室", "气候", "碳", "可持续发展", "생태계", "멸종", "온실", "기후", "탄소", "지속가능", "ökosystem", "aussterben", "treibhaus", "klima", "nachhaltigkeit" }),
            new("leadership", "Quản trị chiến lược, lãnh đạo và đàm phán", "Chuyên sâu",
                new[] { "lãnh đạo", "đàm phán", "thỏa hiệp", "chiến lược", "điều phối", "giám sát", "tối ưu", "hiệu suất", "tổ chức", "cơ cấu", "ủy quyền", "leadership", "negotiate", "compromise", "coordinate", "supervise", "optimize", "efficiency", "hierarchy", "delegate", "领导", "谈判", "妥协", "协调", "效率", "组织", "结构", "리더십", "협상", "타협", "조정", "효율", "조직", "구조", "führung", "verhandlung", "kompromiss", "effizienz", "organisation", "struktur" }),
            new("discourse", "Báo chí phân tích, truyền thông và dư luận", "Chuyên sâu",
                new[] { "bình luận", "xã luận", "dư luận", "tuyên truyền", "kiểm duyệt", "minh bạch", "thông tin sai lệch", "tranh luận", "editorial", "propaganda", "censorship", "transparency", "misinformation", "controversy", "debate", "评论", "舆论", "透明", "争议", "辩论", "传播", "논평", "여론", "투명", "논란", "토론", "언론", "kommentar", "zensur", "transparenz", "kontroverse", "debatte" }),
            new("verbs", "Động từ học thuật & diễn ngôn C1", "Viết luận", Array.Empty<string>()),
            new("adjectives", "Tính từ tinh tế & sắc thái trang trọng", "Viết luận", Array.Empty<string>()),
            new("core-extra", "Từ vựng cao cấp C1 mở rộng", "Tổng hợp", Array.Empty<string>())
        },

        _ => new List<TopicSpec>
        {
            new("research", "Học thuật chuyên ngành & Nghiên cứu khoa học", "Chuyên sâu",
                new[] { "nghiên cứu", "học thuyết", "thực nghiệm", "luận cứ", "phương pháp", "khái niệm", "học thuật", "khoa học", "empirical", "hypothesis", "paradigm", "methodology", "theoretical", "rigorous", "scrutiny", "学说", "实证", "理论", "方法论", "学术", "이론", "실증", "가설", "학술", "연구", "empirisch", "hypothese", "theorie", "methodik", "wissenschaftlich" }),
            new("finance-gov", "Kinh tế, Tài chính & Quản trị cấp cao", "Chuyên sâu",
                new[] { "kinh tế", "tài chính", "độc quyền", "thị trường", "đầu cơ", "cổ tức", "ngân hàng", "doanh nghiệp", "thương mại", "monopoly", "liquidity", "macroeconomic", "arbitrage", "solvent", "tariff", "conglomerate", "垄断", "宏观", "金融", "关税", "资本", "독점", "거시", "금융", "관세", "자본", "monopol", "finanz", "konjunktur", "kapital", "wirtschaft" }),
            new("law-pol", "Pháp lý, Chính trị & Xã hội học nâng cao", "Chuyên sâu",
                new[] { "pháp lý", "hiến pháp", "tư pháp", "lập pháp", "hành pháp", "chính trị", "xã hội", "chủ quyền", "chế độ", "jurisdiction", "statute", "judiciary", "legislative", "sovereign", "hegemony", "bureaucracy", "司法", "立法", "宪法", "官僚", "霸权", "사법", "입법", "헌법", "관료", "제도", "justiz", "verfassung", "bürokratie", "gesetz", "politik" }),
            new("mind-ethics", "Tâm lý học, Triết học & Đạo đức học", "Học thuật",
                new[] { "triết", "đạo đức", "tâm lý", "nhận thức", "siêu hình", "hiện sinh", "tư duy", "nhân sinh", "epistemology", "altruism", "pragmatic", "cognitive", "existential", "dichotomy", "ethos", "伦理", "认知", "哲理", "利他", "存在", "윤리", "인지", "철학", "이타", "실존", "ethik", "erkenntnis", "philosophie", "moral", "bewusstsein" }),
            new("rhetoric", "Văn chương, Thành ngữ & Tu từ bậc thầy", "Bản xứ",
                new[] { "thành ngữ", "ẩn dụ", "tu từ", "châm biếm", "văn chương", "biểu đạt", "sắc thái", "ngôn từ", "rhetoric", "irony", "satire", "eloquent", "nuance", "idiom", "allegory", "prose", "成语", "讽刺", "修辞", "典故", "文学", "풍자", "수사", "은유", "관용", "문학", "rhetorik", "ironie", "satire", "nuance", "metapher" }),
            new("frontier-tech", "Y học, Sinh học & Công nghệ tiên phong", "Học thuật",
                new[] { "y học", "sinh học", "di truyền", "thần kinh", "công nghệ", "vũ trụ", "nguyên tử", "năng lượng", "pathogen", "genome", "neuroscience", "nanotech", "isotope", "catalyst", "synthesis", "基因", "神经", "催化", "病原", "量子", "신경", "유전체", "촉매", "양자", "의학", "genom", "neuro", "katalysator", "quanten", "medizin" }),
            new("verbs", "Động từ trang trọng & Sắc thái bản xứ", "Bản xứ", Array.Empty<string>()),
            new("adjectives", "Tính từ & Trạng từ biểu cảm tinh vi", "Bản xứ", Array.Empty<string>()),
            new("core-extra", "Từ vựng tinh hoa bậc thầy mở rộng", "Tổng hợp", Array.Empty<string>())
        }
    };
}
