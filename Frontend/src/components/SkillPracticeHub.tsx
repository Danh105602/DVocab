"use client";

import { useMemo, useState } from "react";
import {
  Headphones,
  Mic,
  PenTool,
  Volume2,
  Search,
  Sparkles,
  Layers,
  AudioLines,
  CheckCircle2,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import { speakText } from "@/lib/speech";
import type { ArenaMode } from "@/components/StudyArena";
import {
  type LanguageCode,
  type VocabularyDeckSummaryDto,
} from "@/lib/types";

interface Props {
  variant: "listen_speak" | "pronunciation_writing";
  allDecks: VocabularyDeckSummaryDto[];
  initialLanguage?: LanguageCode;
  onOpenDeck: (deckId: string, mode: ArenaMode) => void;
}

interface SoundSample {
  term: string;
  phonetic: string;
  meaning: string;
  tip: string;
}

interface LangProfile {
  code: LanguageCode;
  name: string;
  nativeName: string;
  certSystem: string;
  listenSummary: string;
  pronunciationSummary: string;
  scriptBadge: string;
  levels: string[];
  samples: SoundSample[];
}

const LANG_PROFILES: LangProfile[] = [
  {
    code: "en",
    name: "Tiếng Anh",
    nativeName: "English",
    certSystem: "CEFR · A1 → C2",
    listenSummary: "Giọng chuẩn US/UK · Nối âm & ngữ điệu tự nhiên",
    pronunciationSummary: "Phiên âm IPA chuẩn · Trọng âm từ & âm cuối (-ed, -s, th)",
    scriptBadge: "Luyện phát âm IPA & chính tả",
    levels: ["A1", "A2", "B1", "B2", "C1", "C2"],
    samples: [
      { term: "thought", phonetic: "/θɔːt/", meaning: "suy nghĩ", tip: "Đặt đầu lưỡi giữa hai răng cho âm /θ/" },
      { term: "schedule", phonetic: "/ˈskedʒ.uːl/", meaning: "lịch trình", tip: "Trọng âm rơi vào âm tiết đầu tiên" },
      { term: "pronunciation", phonetic: "/prəˌnʌn.siˈeɪ.ʃən/", meaning: "sự phát âm", tip: "Âm /ʌ/ ở 'nun', không đọc thành 'noun'" },
      { term: "comfortable", phonetic: "/ˈkʌmf.tə.bəl/", meaning: "thoải mái", tip: "Rút gọn 3 âm tiết tự nhiên khi nói nhanh" },
    ],
  },
  {
    code: "zh",
    name: "Tiếng Trung",
    nativeName: "中文 (普通话)",
    certSystem: "HSK 1 → HSK 6",
    listenSummary: "Giọng Phổ thông Bắc Kinh · Phân biệt 4 thanh điệu",
    pronunciationSummary: "Pinyin · 4 thanh điệu & Hoạt ảnh bút thuận viết từng nét Chữ Hán",
    scriptBadge: "Có hoạt ảnh viết từng nét Chữ Hán",
    levels: ["HSK 1", "HSK 2", "HSK 3", "HSK 4", "HSK 5", "HSK 6"],
    samples: [
      { term: "妈", phonetic: "mā (Thanh 1)", meaning: "mẹ", tip: "Đọc cao, phẳng và kéo đều (55)" },
      { term: "麻", phonetic: "má (Thanh 2)", meaning: "tê / cây gai", tip: "Lên giọng dứt khoát như dấu hỏi ngược (35)" },
      { term: "马", phonetic: "mǎ (Thanh 3)", meaning: "con ngựa", tip: "Xuống thấp rồi vồng nhẹ lên (214)" },
      { term: "骂", phonetic: "mà (Thanh 4)", meaning: "mắng", tip: "Xuống giọng mạnh, dứt khoát từ cao xuống thấp (51)" },
    ],
  },
  {
    code: "ko",
    name: "Tiếng Hàn",
    nativeName: "한국어",
    certSystem: "TOPIK 1 → TOPIK 6",
    listenSummary: "Giọng chuẩn Seoul · Luyện nghe biến âm & nối phụ âm cuối",
    pronunciationSummary: "Phụ âm thường/căng/bật hơi & ghép khối âm tiết Hangul",
    scriptBadge: "Ghép khối âm tiết Hangul & phát âm Seoul",
    levels: ["TOPIK 1", "TOPIK 2", "TOPIK 3", "TOPIK 4", "TOPIK 5", "TOPIK 6"],
    samples: [
      { term: "안녕하세요", phonetic: "an-nyeong-ha-se-yo", meaning: "xin chào", tip: "Ngữ điệu lên nhẹ ở cuối câu chào lịch sự" },
      { term: "감사합니다", phonetic: "gam-sa-ham-ni-da", meaning: "cảm ơn", tip: "Biến âm ㅂ + ㄴ → phát âm thành 'm-n'" },
      { term: "가 · 까 · 카", phonetic: "ga · kka · ka", meaning: "thường · căng · bật hơi", tip: "Phân biệt độ bật hơi ở 3 nhóm phụ âm Hàn" },
      { term: "한국어", phonetic: "han-gu-geo", meaning: "tiếng Hàn", tip: "Nối phụ âm cuối ㄱ sang nguyên âm 어 phía sau" },
    ],
  },
  {
    code: "de",
    name: "Tiếng Đức",
    nativeName: "Deutsch",
    certSystem: "Goethe A1 → C2",
    listenSummary: "Giọng chuẩn Hochdeutsch · Luyện nghe tốc độ thực tế",
    pronunciationSummary: "Nguyên âm Umlaut (ä, ö, ü), chữ ß, tổ hợp ch/sch & viết hoa danh từ",
    scriptBadge: "Luyện Umlaut (ä, ö, ü, ß) & danh từ viết hoa",
    levels: ["A1", "A2", "B1", "B2", "C1", "C2"],
    samples: [
      { term: "schön", phonetic: "/ʃøːn/", meaning: "đẹp", tip: "Tròn môi như đọc 'ô' nhưng lưỡi đẩy như 'ê'" },
      { term: "Übung", phonetic: "/ˈyːbʊŋ/", meaning: "bài tập", tip: "Tròn môi như 'u' nhưng đọc âm 'i' kéo dài" },
      { term: "Straße", phonetic: "/ˈʃtʁaːsə/", meaning: "con đường", tip: "Chữ ß luôn đọc là /s/ vô thanh, 'st' đầu từ đọc /ʃt/" },
      { term: "Entschuldigung", phonetic: "/ɛntˈʃʊldɪɡʊŋ/", meaning: "xin lỗi", tip: "Trọng âm rơi vào âm tiết 'schul', 'sch' đọc /ʃ/" },
    ],
  },
];

export default function SkillPracticeHub({
  variant,
  allDecks,
  initialLanguage = "en",
  onOpenDeck,
}: Props) {
  const [selectedLang, setSelectedLang] = useState<LanguageCode | "all">(initialLanguage);
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [sampleSpeed, setSampleSpeed] = useState<number>(0.9);
  const [playingTerm, setPlayingTerm] = useState<string | null>(null);

  const isListenSpeak = variant === "listen_speak";

  const statsByLang = useMemo(() => {
    const map: Record<LanguageCode, { decks: number; words: number }> = {
      en: { decks: 0, words: 0 },
      zh: { decks: 0, words: 0 },
      ko: { decks: 0, words: 0 },
      de: { decks: 0, words: 0 },
    };
    for (const d of allDecks) {
      if (map[d.languageCode]) {
        map[d.languageCode].decks += 1;
        map[d.languageCode].words += d.wordCount;
      }
    }
    return map;
  }, [allDecks]);

  const activeProfile = useMemo(
    () => (selectedLang === "all" ? null : LANG_PROFILES.find((p) => p.code === selectedLang) ?? LANG_PROFILES[0]),
    [selectedLang]
  );

  const filteredDecks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allDecks.filter((d) => {
      if (selectedLang !== "all" && d.languageCode !== selectedLang) return false;
      if (selectedLang !== "all" && selectedLevel !== "all" && d.levelTag !== selectedLevel) {
        return false;
      }
      if (q) {
        return (
          d.title.toLowerCase().includes(q) ||
          d.levelTag.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allDecks, selectedLang, selectedLevel, query]);

  const groupedByLang = useMemo(() => {
    return LANG_PROFILES.map((profile) => ({
      profile,
      decks: filteredDecks.filter((d) => d.languageCode === profile.code),
    })).filter((g) => g.decks.length > 0);
  }, [filteredDecks]);

  function handleSelectLang(lang: LanguageCode | "all") {
    setSelectedLang(lang);
    setSelectedLevel("all");
  }

  async function playSample(term: string, lang: LanguageCode) {
    setPlayingTerm(term);
    await speakText(term, lang, sampleSpeed);
    setTimeout(() => {
      setPlayingTerm((cur) => (cur === term ? null : cur));
    }, 900);
  }

  function renderDeckCard(d: VocabularyDeckSummaryDto, profile: LangProfile) {
    const pct = d.wordCount > 0 ? Math.min(100, Math.round((d.masteredCount / d.wordCount) * 100)) : 0;
    return (
      <div
        key={d.id}
        className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b6cb7] transition-all flex flex-col justify-between gap-3"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <FlagIcon code={d.languageCode} className="w-7 h-5 rounded-[3px] shrink-0 mt-0.5 shadow-sm" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-md bg-[#243451] text-[#93b8fa] text-[11px] font-bold">
                  {d.levelTag}
                </span>
                <span className="text-[11px] text-zinc-400">
                  {d.wordCount.toLocaleString("vi-VN")} từ
                </span>
              </div>
              <div className="font-semibold text-white text-sm mt-1 truncate" title={d.title}>
                {d.title}
              </div>
              <div className="text-xs text-zinc-400 mt-0.5 truncate">
                {isListenSpeak
                  ? `${profile.name} · Nghe 3 tốc độ & chấm điểm nói AI`
                  : profile.scriptBadge}
              </div>
            </div>
          </div>
          {pct > 0 && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" /> {pct}%
            </span>
          )}
        </div>

        {/* Mini mastery bar */}
        <div className="h-1.5 w-full rounded-full bg-[#2a2c34] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#3b66f5] transition-all"
            style={{ width: `${Math.max(pct, 3)}%`, opacity: pct > 0 ? 1 : 0.25 }}
          />
        </div>

        {/* Direct Action Buttons */}
        <div className="flex items-center justify-end gap-2 pt-0.5">
          {isListenSpeak ? (
            <>
              <button
                type="button"
                onClick={() => onOpenDeck(d.id, "listening")}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#243451] hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Headphones className="w-3.5 h-3.5" /> Nghe chép
              </button>
              <button
                type="button"
                onClick={() => onOpenDeck(d.id, "speaking")}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#2a2c34] hover:bg-[#3b66f5] text-zinc-200 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Mic className="w-3.5 h-3.5" /> Nói theo
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenDeck(d.id, "speaking")}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#243451] hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <AudioLines className="w-3.5 h-3.5" /> Luyện phát âm
              </button>
              <button
                type="button"
                onClick={() => onOpenDeck(d.id, "writing")}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <PenTool className="w-3.5 h-3.5" /> Luyện viết
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#7aa2f7] flex items-center gap-2.5">
            {isListenSpeak ? (
              <Headphones className="w-6 h-6 shrink-0" />
            ) : (
              <AudioLines className="w-6 h-6 shrink-0" />
            )}
            {isListenSpeak ? "Nghe chép & Nói theo" : "Phát âm & Chữ viết"}
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            {isListenSpeak
              ? "Chọn ngôn ngữ và cấp độ để luyện nghe chép chính tả (0.75x / 1x / 1.25x) và chấm điểm nói theo giọng bản xứ."
              : "Tách riêng từng ngôn ngữ để luyện phát âm chuẩn, thanh điệu, nối âm và viết chữ Hán / Hangul / Umlaut Đức."}
          </p>
        </div>

        {/* Toggle "Xem tất cả 4 ngôn ngữ" */}
        <button
          type="button"
          onClick={() => handleSelectLang(selectedLang === "all" ? "en" : "all")}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
            selectedLang === "all"
              ? "bg-[#243451] text-[#93b8fa] border-[#3d5b8c]"
              : "bg-[#1e1f24] text-zinc-300 border-[#2c2e36] hover:border-[#4b6cb7] hover:text-white"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          {selectedLang === "all" ? "Đang hiện cả 4 ngôn ngữ" : "Xem tất cả 4 ngôn ngữ"}
        </button>
      </div>

      {/* STEP 1: LANGUAGE CARDS */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="w-[3px] h-4 rounded-full bg-[#3b66f5]" />
          <h2 className="text-sm font-bold text-white">Bước 1 · Chọn ngôn ngữ luyện tập</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {LANG_PROFILES.map((lang) => {
            const active = selectedLang === lang.code;
            const st = statsByLang[lang.code];
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleSelectLang(lang.code)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                  active
                    ? "bg-[#243451] border-[#4b7bec] shadow-md shadow-blue-950/30"
                    : "bg-[#1e1f24] border-[#2c2e36] hover:border-[#4b6cb7] hover:bg-[#23252c]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FlagIcon code={lang.code} className="w-7 h-5 rounded-[3px] shrink-0 shadow-sm" />
                    <div className="min-w-0">
                      <div className={`font-bold text-sm truncate ${active ? "text-white" : "text-zinc-100"}`}>
                        {lang.name}
                      </div>
                      <div className="text-[11px] text-zinc-400 truncate">{lang.nativeName}</div>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${
                      active ? "bg-[#3b66f5] text-white" : "bg-[#2a2c34] text-zinc-300"
                    }`}
                  >
                    {st.decks} bộ
                  </span>
                </div>

                <div className="text-[11px] text-zinc-400 mt-2.5 line-clamp-2 leading-relaxed">
                  {isListenSpeak ? lang.listenSummary : lang.pronunciationSummary}
                </div>

                <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between text-[11px]">
                  <span className="text-[#8ab4f8] font-medium">{lang.certSystem}</span>
                  <span className="text-zinc-400">{st.words.toLocaleString("vi-VN")} từ</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* QUICK PRONUNCIATION & LISTENING SOUNDBOARD FOR SELECTED LANGUAGE */}
      {activeProfile && (
        <div className="p-4 sm:p-5 rounded-xl bg-[#1a1b20] border border-[#2c2e36] space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FlagIcon code={activeProfile.code} className="w-6 h-4 rounded-[2px]" />
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  Nghe mẫu &amp; Chuẩn hóa phát âm {activeProfile.name}
                </div>
                <div className="text-xs text-zinc-400">
                  Bấm vào từng thẻ để nghe trực tiếp giọng chuẩn {activeProfile.nativeName} trước khi vào luyện tập.
                </div>
              </div>
            </div>

            {/* Speed selector */}
            <div className="flex items-center gap-1 bg-[#141518] p-1 rounded-lg border border-[#2c2e36]">
              <span className="text-[11px] text-zinc-400 px-1.5">Tốc độ:</span>
              {[0.75, 0.9, 1.1].map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setSampleSpeed(spd)}
                  className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
                    sampleSpeed === spd
                      ? "bg-[#3b66f5] text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {activeProfile.samples.map((s) => {
              const playing = playingTerm === s.term;
              return (
                <button
                  key={s.term}
                  type="button"
                  onClick={() => playSample(s.term, activeProfile.code)}
                  className={`text-left p-3 rounded-lg border transition-all cursor-pointer ${
                    playing
                      ? "bg-[#243451] border-[#4b7bec]"
                      : "bg-[#1e1f24] border-[#2c2e36] hover:border-[#4b6cb7]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-white text-base">{s.term}</span>
                    <Volume2
                      className={`w-4 h-4 shrink-0 ${
                        playing ? "text-[#8ab4f8] animate-pulse" : "text-zinc-400"
                      }`}
                    />
                  </div>
                  <div className="text-xs font-mono text-[#8ab4f8] mt-0.5">{s.phonetic}</div>
                  <div className="text-xs text-zinc-200 font-medium mt-1">{s.meaning}</div>
                  <div className="text-[11px] text-zinc-400 mt-1 leading-snug">{s.tip}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STEP 2: LEVEL FILTER & SEARCH */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {activeProfile ? (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedLevel("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                selectedLevel === "all"
                  ? "bg-[#3b66f5] text-white border-[#3b66f5]"
                  : "bg-[#1e1f24] text-zinc-300 border-[#2c2e36] hover:border-[#4b6cb7]"
              }`}
            >
              Tất cả cấp độ
            </button>
            {activeProfile.levels.map((lvl) => {
              const active = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#3b66f5] text-white border-[#3b66f5]"
                      : "bg-[#1e1f24] text-zinc-300 border-[#2c2e36] hover:border-[#4b6cb7]"
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="w-[3px] h-4 rounded-full bg-amber-400" />
            <h2 className="text-sm font-bold text-white">
              Tất cả bộ luyện tập phân nhóm theo 4 ngôn ngữ ({filteredDecks.length} bộ)
            </h2>
          </div>
        )}

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              activeProfile ? `Tìm bộ ${activeProfile.name}...` : "Tìm bộ từ hoặc cấp độ..."
            }
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#1c1d22] border border-[#2e3038] text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#4b7bec]"
          />
        </div>
      </div>

      {/* STEP 3: DECK LIST (EITHER SINGLE LANGUAGE OR GROUPED BY 4 LANGUAGES) */}
      {filteredDecks.length === 0 ? (
        <div className="p-8 rounded-xl bg-[#1e1f24] border border-[#2c2e36] text-center text-sm text-zinc-400">
          Không tìm thấy bộ luyện tập phù hợp với bộ lọc hiện tại.
        </div>
      ) : activeProfile ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FlagIcon code={activeProfile.code} className="w-5 h-3.5 rounded-[2px]" />
              <h2 className="text-sm font-bold text-white">
                {activeProfile.name}
                {selectedLevel !== "all" ? ` · ${selectedLevel}` : ` · ${activeProfile.certSystem}`}
              </h2>
              <span className="text-xs text-zinc-400">({filteredDecks.length} bộ)</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredDecks.map((d) => renderDeckCard(d, activeProfile))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {groupedByLang.map(({ profile, decks }) => (
            <section key={profile.code} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#2c2e36]">
                <div className="flex items-center gap-2.5">
                  <FlagIcon code={profile.code} className="w-6 h-4 rounded-[2px] shadow-sm" />
                  <h2 className="text-[15px] font-bold text-white">{profile.name}</h2>
                  <span className="px-2 py-0.5 rounded-md bg-[#243451] text-[#8ab4f8] text-[11px] font-semibold">
                    {profile.certSystem}
                  </span>
                  <span className="text-xs text-zinc-400">· {decks.length} bộ</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectLang(profile.code)}
                  className="text-xs text-[#8ab4f8] hover:underline font-medium cursor-pointer"
                >
                  Lọc riêng {profile.name} →
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {decks.map((d) => renderDeckCard(d, profile))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
