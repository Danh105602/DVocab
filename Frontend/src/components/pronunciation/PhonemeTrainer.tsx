"use client";

import { useMemo, useState } from "react";
import { Volume2, Mic, CheckCircle2, Sparkles, AudioLines, Languages } from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import AlphabetTrainer from "@/components/pronunciation/AlphabetTrainer";
import { speakText } from "@/lib/speech";
import { PHONEME_CATALOG, type PhonemeItem } from "@/data/phonemeCatalog";
import { ALPHABET_GUIDES } from "@/data/alphabet";
import { LANG_META, type LanguageCode } from "@/lib/types";

const LANGUAGES: LanguageCode[] = ["en", "zh", "ko", "de"];

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: { results?: { [i: number]: { [j: number]: { transcript?: string } } } }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
}

function scoreSpoken(spoken: string, target: string, lang: LanguageCode): number {
  const norm = (s: string) =>
    s
      .toLowerCase()
      .replace(/[.,!?;:。！？，、"'""''-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  const a = norm(spoken);
  const b = norm(target);
  if (!a || !b) return 0;
  if (a === b) return 100;
  const toksA = lang === "zh" ? a.replace(/\s+/g, "").split("") : a.split(" ");
  const toksB = lang === "zh" ? b.replace(/\s+/g, "").split("") : b.split(" ");
  const setA = new Set(toksA);
  const hit = toksB.filter((t) => setA.has(t)).length;
  return Math.min(100, Math.round((hit / Math.max(1, toksB.length)) * 100));
}

export default function PhonemeTrainer() {
  const [lang, setLang] = useState<LanguageCode>("en");
  const [section, setSection] = useState<"alphabet" | "phonemes">("alphabet");
  const [selectedId, setSelectedId] = useState<string>(PHONEME_CATALOG.en[0].id);
  const [recording, setRecording] = useState(false);
  const [spoken, setSpoken] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const [micError, setMicError] = useState<string | null>(null);

  const list = PHONEME_CATALOG[lang];
  const active: PhonemeItem = useMemo(
    () => list.find((p) => p.id === selectedId) || list[0],
    [list, selectedId]
  );

  const grouped = useMemo(() => {
    const map = new Map<string, PhonemeItem[]>();
    for (const item of list) {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group)!.push(item);
    }
    return Array.from(map.entries());
  }, [list]);

  function selectLang(code: LanguageCode) {
    setLang(code);
    setSelectedId(PHONEME_CATALOG[code][0].id);
    setSpoken("");
    setScore(null);
    setMicError(null);
  }

  function recordPronunciation(targetText: string) {
    setMicError(null);
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) {
      setMicError("Trình duyệt chưa hỗ trợ Web Speech Recognition. Hãy dùng Chrome/Edge để chấm phát âm.");
      return;
    }
    const rec = new SR();
    rec.lang = LANG_META[lang].bcp47;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setRecording(true);
    setSpoken("");
    setScore(null);

    rec.onresult = (ev) => {
      const tr = ev.results?.[0]?.[0]?.transcript || "";
      setSpoken(tr);
      setScore(scoreSpoken(tr, targetText, lang));
      setRecording(false);
    };
    rec.onerror = () => {
      setMicError("Không thu được âm thanh. Vui lòng kiểm tra quyền Micro.");
      setRecording(false);
    };
    rec.onend = () => setRecording(false);
    rec.start();
  }

  return (
    <div className="rounded-2xl bg-[#1a1c22] border border-[#2f3340] p-5 sm:p-6 space-y-5">
      {/* Header + 4 Language Switcher */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <AudioLines className="w-5 h-5 text-[#7aa2f7]" />
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Bảng chữ cái Nhập môn &amp; Luyện Âm vị chuẩn 4 Ngôn ngữ
            </h2>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Học trọn bộ bảng chữ cái (A–Z · Pinyin 68 mục · Hangul 40 chữ + Batchim · 30 chữ Đức + Umlaut) và luyện phát âm chuyên sâu có chấm điểm Micro.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {LANGUAGES.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => selectLang(code)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                lang === code
                  ? "bg-[#243451] text-[#93b8fa] border-[#3d5b8c]"
                  : "bg-[#14161c] text-zinc-300 border-[#2b2e3a] hover:border-[#4b6cb7]"
              }`}
            >
              <FlagIcon code={code} className="w-4 h-3 rounded-[2px]" />
              <span>{LANG_META[code].name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Mode Tabs: Starter Alphabet vs Deep Phonemes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 rounded-xl bg-[#14161c] border border-[#2a2d38]">
        <button
          type="button"
          onClick={() => setSection("alphabet")}
          className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-bold cursor-pointer ${
            section === "alphabet"
              ? "bg-[#3b66f5] text-white shadow"
              : "text-zinc-300 hover:bg-[#1c1f29]"
          }`}
        >
          <Languages className="w-4 h-4 shrink-0" />
          <span>
            1. Bảng chữ cái Nhập môn ({ALPHABET_GUIDES[lang].entries.length} mục)
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSection("phonemes")}
          className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-bold cursor-pointer ${
            section === "phonemes"
              ? "bg-[#3b66f5] text-white shadow"
              : "text-zinc-300 hover:bg-[#1c1f29]"
          }`}
        >
          <AudioLines className="w-4 h-4 shrink-0" />
          <span>
            2. Luyện Âm vị &amp; Cặp âm dễ nhầm ({list.length} âm vị · Mic chấm điểm)
          </span>
        </button>
      </div>

      {/* TAB 1: FULL 4-LANGUAGE STARTER ALPHABET */}
      {section === "alphabet" && <AlphabetTrainer lang={lang} />}

      {/* TAB 2: DEEP PHONEME & MINIMAL PAIR TRAINER */}
      {section === "phonemes" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Soundboard */}
          <div className="lg:col-span-5 space-y-4">
            {grouped.map(([groupName, items]) => (
              <div key={groupName} className="space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  {groupName}
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => {
                    const isAct = item.id === active.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(item.id);
                          setSpoken("");
                          setScore(null);
                          speakText(item.sampleWord, lang, 0.85);
                        }}
                        className={`px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                          isAct
                            ? "bg-[#3b66f5] border-[#6b90ff] text-white shadow"
                            : "bg-[#14161c] border-[#2a2d38] text-zinc-200 hover:border-[#4b6cb7]"
                        }`}
                      >
                        <div className="font-mono font-extrabold text-sm">{item.symbol}</div>
                        <div className={`text-[10px] ${isAct ? "text-blue-100" : "text-zinc-400"}`}>
                          {item.sampleWord}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Right Detail & Mic Scorer */}
          <div className="lg:col-span-7 p-5 rounded-xl bg-[#14161c] border border-[#2a2d38] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="px-2 py-0.5 rounded bg-[#243451] text-[#8ab4f8] text-[11px] font-bold">
                  {active.group}
                </span>
                <h3 className="text-xl font-extrabold text-white mt-1.5">
                  {active.symbol} — {active.titleVi}
                </h3>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-100 leading-relaxed">
              <strong className="text-amber-300">Khẩu hình &amp; mẹo phát âm:</strong> {active.mouthTipVi}
            </div>

            {/* Sample Word & Contrast Minimal Pair */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => speakText(active.sampleWord, lang, 0.85)}
                className="p-3.5 rounded-xl bg-[#1c1f29] hover:bg-[#243451]/60 border border-[#323646] text-left cursor-pointer"
              >
                <div className="flex items-center justify-between text-[11px] text-emerald-400 font-bold">
                  <span>Từ mẫu chuẩn</span>
                  <Volume2 className="w-4 h-4" />
                </div>
                <div className="text-xl font-bold text-white mt-1">{active.sampleWord}</div>
                <div className="text-xs font-mono text-[#8ab4f8]">{active.samplePhonetic}</div>
                <div className="text-xs text-zinc-400 mt-0.5">{active.sampleMeaning}</div>
              </button>

              {active.contrastWord && (
                <button
                  type="button"
                  onClick={() => speakText(active.contrastWord!, lang, 0.85)}
                  className="p-3.5 rounded-xl bg-[#1c1f29] hover:bg-[#243451]/60 border border-[#323646] text-left cursor-pointer"
                >
                  <div className="flex items-center justify-between text-[11px] text-amber-300 font-bold">
                    <span>Cặp âm dễ nhầm (Minimal Pair)</span>
                    <Volume2 className="w-4 h-4" />
                  </div>
                  <div className="text-xl font-bold text-white mt-1">{active.contrastWord}</div>
                  <div className="text-xs font-mono text-amber-200">{active.contrastPhonetic}</div>
                  <div className="text-xs text-zinc-400 mt-0.5">{active.contrastMeaning}</div>
                </button>
              )}
            </div>

            {/* Practice Sentence + Live Mic Scoring */}
            <div className="p-4 rounded-xl bg-[#1a1d26] border border-[#2f3342] space-y-3">
              <div className="text-xs text-zinc-400 font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#8ab4f8]" /> Câu luyện tập âm {active.symbol}:
              </div>
              <p className="text-base font-bold text-white">{active.practiceSentence}</p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakText(active.practiceSentence, lang, 0.9)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Nghe câu mẫu
                </button>
                <button
                  type="button"
                  onClick={() => speakText(active.practiceSentence, lang, 0.7)}
                  className="px-3 py-2 rounded-xl bg-[#222530] hover:bg-[#2d3140] border border-[#323645] text-xs font-semibold text-zinc-200 cursor-pointer"
                >
                  Nghe chậm 0.7x
                </button>
                <button
                  type="button"
                  disabled={recording}
                  onClick={() => recordPronunciation(active.practiceSentence)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white cursor-pointer ${
                    recording ? "bg-rose-600 animate-pulse" : "bg-emerald-600 hover:bg-emerald-500"
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" />
                  {recording ? "Đang nghe..." : "Đọc & Chấm phát âm"}
                </button>
              </div>

              {micError && <p className="text-xs text-rose-400">{micError}</p>}

              {score !== null && (
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>
                      Bạn đọc: <strong className="text-white">&quot;{spoken}&quot;</strong>
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-300 font-extrabold">
                    Chuẩn {score}%
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
