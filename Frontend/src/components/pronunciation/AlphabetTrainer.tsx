"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Volume2,
  Play,
  Square,
  Lightbulb,
  Sparkles,
  CheckCircle2,
  XCircle,
  Shuffle,
  Puzzle,
} from "lucide-react";
import { ALPHABET_GUIDES, type AlphabetEntry } from "@/data/alphabet";
import { speakText } from "@/lib/speech";
import type { LanguageCode } from "@/lib/types";

interface AlphabetTrainerProps {
  lang: LanguageCode;
}

// Unicode Hangul Syllable Combiner constants
const KO_INITIALS = [
  { ch: "ㄱ", rom: "g", idx: 0 },
  { ch: "ㄴ", rom: "n", idx: 2 },
  { ch: "ㄷ", rom: "d", idx: 3 },
  { ch: "ㄹ", rom: "r", idx: 5 },
  { ch: "ㅁ", rom: "m", idx: 6 },
  { ch: "ㅂ", rom: "b", idx: 7 },
  { ch: "ㅅ", rom: "s", idx: 9 },
  { ch: "ㅇ", rom: "", idx: 11 },
  { ch: "ㅈ", rom: "j", idx: 12 },
  { ch: "ㅊ", rom: "ch", idx: 14 },
  { ch: "ㅋ", rom: "k", idx: 15 },
  { ch: "ㅌ", rom: "t", idx: 16 },
  { ch: "ㅍ", rom: "p", idx: 17 },
  { ch: "ㅎ", rom: "h", idx: 18 },
];

const KO_VOWELS = [
  { ch: "ㅏ", rom: "a", idx: 0 },
  { ch: "ㅑ", rom: "ya", idx: 2 },
  { ch: "ㅓ", rom: "eo", idx: 4 },
  { ch: "ㅕ", rom: "yeo", idx: 6 },
  { ch: "ㅗ", rom: "o", idx: 8 },
  { ch: "ㅛ", rom: "yo", idx: 12 },
  { ch: "ㅜ", rom: "u", idx: 13 },
  { ch: "ㅠ", rom: "yu", idx: 17 },
  { ch: "ㅡ", rom: "eu", idx: 18 },
  { ch: "ㅣ", rom: "i", idx: 20 },
];

function combineHangul(initialIdx: number, vowelIdx: number): string {
  return String.fromCharCode(0xac00 + initialIdx * 588 + vowelIdx * 28);
}

export default function AlphabetTrainer({ lang }: AlphabetTrainerProps) {
  const guide = ALPHABET_GUIDES[lang];
  const groups = useMemo(() => {
    const map = new Map<string, AlphabetEntry[]>();
    for (const entry of guide.entries) {
      if (!map.has(entry.group)) map.set(entry.group, []);
      map.get(entry.group)!.push(entry);
    }
    return Array.from(map.entries());
  }, [guide]);

  const [selectedGroup, setSelectedGroup] = useState<string>("ALL");
  const [selectedId, setSelectedId] = useState<string>(guide.entries[0].id);
  const [autoPlaying, setAutoPlaying] = useState(false);
  const autoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hangul interactive combiner state
  const [koInit, setKoInit] = useState(0);
  const [koVowel, setKoVowel] = useState(0);

  // Mini listening quiz state
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizTarget, setQuizTarget] = useState<AlphabetEntry | null>(null);
  const [quizOptions, setQuizOptions] = useState<AlphabetEntry[]>([]);
  const [quizPickedId, setQuizPickedId] = useState<string | null>(null);
  const [quizStreak, setQuizStreak] = useState(0);

  // Reset cleanly on language change
  useEffect(() => {
    stopAutoPlay();
    setSelectedGroup("ALL");
    setSelectedId(ALPHABET_GUIDES[lang].entries[0].id);
    setQuizOpen(false);
    setQuizPickedId(null);
    setQuizStreak(0);
  }, [lang]);

  useEffect(() => {
    return () => {
      if (autoTimerRef.current) clearTimeout(autoTimerRef.current);
    };
  }, []);

  const visibleEntries = useMemo(() => {
    if (selectedGroup === "ALL") return guide.entries;
    return guide.entries.filter((e) => e.group === selectedGroup);
  }, [guide, selectedGroup]);

  const activeEntry = useMemo(
    () => guide.entries.find((e) => e.id === selectedId) || visibleEntries[0] || guide.entries[0],
    [guide, selectedId, visibleEntries]
  );

  function stopAutoPlay() {
    if (autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    setAutoPlaying(false);
  }

  function startAutoPlay() {
    stopAutoPlay();
    if (visibleEntries.length === 0) return;
    setAutoPlaying(true);

    const startIdx = Math.max(
      0,
      visibleEntries.findIndex((e) => e.id === activeEntry.id)
    );

    let idx = startIdx;
    const step = () => {
      if (idx >= visibleEntries.length) {
        setAutoPlaying(false);
        return;
      }
      const item = visibleEntries[idx];
      setSelectedId(item.id);
      speakText(item.speakLetter, lang, 0.82);
      idx += 1;
      autoTimerRef.current = setTimeout(step, 1250);
    };
    step();
  }

  function nextQuizRound(pool = visibleEntries) {
    const src = pool.length >= 4 ? pool : guide.entries;
    const target = src[Math.floor(Math.random() * src.length)];
    const distractors = src
      .filter((e) => e.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    setQuizTarget(target);
    setQuizOptions(options);
    setQuizPickedId(null);
    setQuizOpen(true);
    speakText(target.speakLetter, lang, 0.82);
  }

  function handleQuizAnswer(opt: AlphabetEntry) {
    if (!quizTarget || quizPickedId) return;
    setQuizPickedId(opt.id);
    if (opt.id === quizTarget.id) {
      setQuizStreak((s) => s + 1);
    } else {
      setQuizStreak(0);
    }
  }

  const combinedKoChar = combineHangul(KO_INITIALS[koInit].idx, KO_VOWELS[koVowel].idx);
  const combinedKoRom = `${KO_INITIALS[koInit].rom}${KO_VOWELS[koVowel].rom}`;

  return (
    <div className="space-y-5">
      {/* Intro Banner + Quick Actions */}
      <div className="p-4 rounded-xl bg-[#14161c] border border-[#2a2d38] flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-bold text-white">{guide.titleVi}</h3>
            <span className="px-2 py-0.5 rounded-md bg-[#243451] text-[#93b8fa] text-[11px] font-bold">
              {guide.totalNoteVi}
            </span>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">{guide.subtitleVi}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {autoPlaying ? (
            <button
              type="button"
              onClick={stopAutoPlay}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-current" /> Dừng đọc tự động
            </button>
          ) : (
            <button
              type="button"
              onClick={startAutoPlay}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> Đọc lần lượt cả nhóm
            </button>
          )}

          <button
            type="button"
            onClick={() => (quizOpen ? setQuizOpen(false) : nextQuizRound())}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#243451] hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white border border-[#3d5b8c] text-xs font-bold cursor-pointer transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {quizOpen ? "Đóng bài kiểm tra nghe" : "Kiểm tra Nghe – Chọn chữ"}
          </button>
        </div>
      </div>

      {/* Mini Listening Recognition Quiz */}
      {quizOpen && quizTarget && (
        <div className="p-4 sm:p-5 rounded-xl bg-[#14161c] border border-[#3d5b8c] space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#8ab4f8]">
              <Sparkles className="w-4 h-4" />
              <span>Kiểm tra nhận diện chữ cái nhập môn · Chuỗi đúng: {quizStreak}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => speakText(quizTarget.speakLetter, lang, 0.8)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe lại âm
              </button>
              <button
                type="button"
                onClick={() => speakText(quizTarget.sampleWord, lang, 0.85)}
                className="px-3 py-1.5 rounded-lg bg-[#222530] hover:bg-[#2d3140] border border-[#323645] text-xs font-semibold text-zinc-200 cursor-pointer"
              >
                Gợi ý từ mẫu ({quizTarget.sampleMeaningVi})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {quizOptions.map((opt) => {
              const isCorrect = opt.id === quizTarget.id;
              const isPicked = opt.id === quizPickedId;
              let cls = "bg-[#1c1f29] border-[#323646] hover:border-[#5b8def] text-white";
              if (quizPickedId) {
                if (isCorrect) cls = "bg-emerald-500/20 border-emerald-500 text-emerald-200";
                else if (isPicked) cls = "bg-rose-500/20 border-rose-500 text-rose-200";
                else cls = "bg-[#1c1f29]/60 border-[#2a2d38] text-zinc-500";
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={!!quizPickedId}
                  onClick={() => handleQuizAnswer(opt)}
                  className={`p-3.5 rounded-xl border text-center transition-all cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <div className="text-2xl font-extrabold font-mono">{opt.symbol}</div>
                  <div className="text-[11px] opacity-80 mt-0.5">{opt.phonetic}</div>
                </button>
              );
            })}
          </div>

          {quizPickedId && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
              <div className="flex items-center gap-2">
                {quizPickedId === quizTarget.id ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-400" />
                )}
                <span className="text-zinc-200">
                  Đáp án chuẩn: <strong className="text-white">{quizTarget.symbol}</strong> ({quizTarget.name} · {quizTarget.sampleWord} = {quizTarget.sampleMeaningVi})
                </span>
              </div>
              <button
                type="button"
                onClick={() => nextQuizRound()}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] text-white font-bold cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" /> Câu tiếp theo
              </button>
            </div>
          )}
        </div>
      )}

      {/* Group Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            stopAutoPlay();
            setSelectedGroup("ALL");
          }}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
            selectedGroup === "ALL"
              ? "bg-[#3b66f5] text-white border-[#6b90ff]"
              : "bg-[#14161c] text-zinc-300 border-[#2b2e3a] hover:border-[#4b6cb7]"
          }`}
        >
          Tất cả ({guide.entries.length})
        </button>
        {groups.map(([groupName, items]) => (
          <button
            key={groupName}
            type="button"
            onClick={() => {
              stopAutoPlay();
              setSelectedGroup(groupName);
              if (items[0]) setSelectedId(items[0].id);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
              selectedGroup === groupName
                ? "bg-[#3b66f5] text-white border-[#6b90ff]"
                : "bg-[#14161c] text-zinc-300 border-[#2b2e3a] hover:border-[#4b6cb7]"
            }`}
          >
            {groupName} ({items.length})
          </button>
        ))}
      </div>

      {/* Main Split: Alphabet Grid + Selected Letter Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Interactive Alphabet Grid */}
        <div className="lg:col-span-7 space-y-4">
          {(selectedGroup === "ALL" ? groups : groups.filter(([g]) => g === selectedGroup)).map(
            ([groupName, items]) => (
              <div key={groupName} className="space-y-2">
                <div className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  {groupName}
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 gap-2">
                  {items.map((item) => {
                    const isAct = item.id === activeEntry.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          stopAutoPlay();
                          setSelectedId(item.id);
                          speakText(item.speakLetter, lang, 0.85);
                        }}
                        className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                          isAct
                            ? "bg-[#3b66f5] border-[#6b90ff] text-white shadow-md scale-[1.03]"
                            : "bg-[#14161c] border-[#2a2d38] text-zinc-100 hover:border-[#4b6cb7] hover:bg-[#1c1f29]"
                        }`}
                      >
                        <div className="text-base sm:text-lg font-extrabold leading-tight">
                          {item.symbol}
                        </div>
                        <div
                          className={`text-[10px] mt-0.5 truncate ${
                            isAct ? "text-blue-100" : "text-zinc-400"
                          }`}
                        >
                          {item.sampleWord}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )
          )}
        </div>

        {/* Right Selected Letter Inspector */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-20">
          <div className="p-5 rounded-xl bg-[#14161c] border border-[#2a2d38] space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="px-2 py-0.5 rounded bg-[#243451] text-[#8ab4f8] text-[11px] font-bold">
                  {activeEntry.group}
                </span>
                <div className="text-4xl font-extrabold text-white mt-2 tracking-tight">
                  {activeEntry.symbol}
                </div>
                <div className="text-sm font-semibold text-[#8ab4f8] mt-1">
                  {activeEntry.name} · <span className="font-mono">{activeEntry.phonetic}</span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => speakText(activeEntry.speakLetter, lang, 0.85)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" /> Nghe chữ
                </button>
                <button
                  type="button"
                  onClick={() => speakText(activeEntry.speakLetter, lang, 0.65)}
                  className="px-3 py-1.5 rounded-lg bg-[#222530] hover:bg-[#2d3140] border border-[#323645] text-[11px] font-semibold text-zinc-200 cursor-pointer"
                >
                  Chậm 0.65x
                </button>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-100 leading-relaxed">
              <strong className="text-amber-300">Cách phát âm &amp; ghi nhớ nhanh:</strong>{" "}
              {activeEntry.pronunciationTipVi}
            </div>

            {/* Sample Word Card */}
            <button
              type="button"
              onClick={() => speakText(activeEntry.sampleWord, lang, 0.88)}
              className="w-full p-4 rounded-xl bg-[#1c1f29] hover:bg-[#243451]/60 border border-[#323646] text-left cursor-pointer transition-colors"
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-emerald-400">
                <span>Từ ví dụ nhập môn (bấm để nghe)</span>
                <Volume2 className="w-4 h-4" />
              </div>
              <div className="text-2xl font-bold text-white mt-1">{activeEntry.sampleWord}</div>
              <div className="text-xs font-mono text-[#8ab4f8] mt-0.5">{activeEntry.samplePhonetic}</div>
              <div className="text-xs text-zinc-400 mt-0.5">{activeEntry.sampleMeaningVi}</div>
            </button>

            {/* Starter Rules Tips */}
            <div className="p-3.5 rounded-xl bg-[#1c1f29] border border-[#2a2d38] space-y-2">
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Quy tắc nhập môn cần nhớ
              </div>
              <ul className="space-y-1.5 text-[11px] text-zinc-300 leading-relaxed list-disc pl-4">
                {guide.starterTipsVi.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bonus Interactive Hangul Combiner for Korean Beginners */}
          {lang === "ko" && (
            <div className="p-4 rounded-xl bg-[#14161c] border border-[#3d5b8c] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-bold text-[#8ab4f8] flex items-center gap-1.5">
                  <Puzzle className="w-4 h-4" /> Thực hành ghép chữ Hangul trực tiếp
                </div>
                <button
                  type="button"
                  onClick={() => speakText(combinedKoChar, "ko", 0.8)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#3b66f5] text-white text-[11px] font-bold cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Nghe {combinedKoChar}
                </button>
              </div>

              <div className="flex items-center justify-center gap-3 p-3 rounded-xl bg-[#1c1f29] border border-[#2e313e]">
                <span className="text-xl font-bold text-zinc-300">{KO_INITIALS[koInit].ch}</span>
                <span className="text-zinc-500">+</span>
                <span className="text-xl font-bold text-zinc-300">{KO_VOWELS[koVowel].ch}</span>
                <span className="text-zinc-500">=</span>
                <button
                  type="button"
                  onClick={() => speakText(combinedKoChar, "ko", 0.8)}
                  className="px-4 py-1.5 rounded-xl bg-[#3b66f5] text-white text-3xl font-extrabold cursor-pointer shadow"
                >
                  {combinedKoChar}
                </button>
                <span className="text-xs font-mono text-[#8ab4f8]">[{combinedKoRom}]</span>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] font-bold uppercase text-zinc-400">1. Chọn Phụ âm đầu</div>
                <div className="flex flex-wrap gap-1.5">
                  {KO_INITIALS.map((c, idx) => (
                    <button
                      key={c.ch}
                      type="button"
                      onClick={() => {
                        setKoInit(idx);
                        speakText(combineHangul(c.idx, KO_VOWELS[koVowel].idx), "ko", 0.8);
                      }}
                      className={`w-8 h-8 rounded-lg text-sm font-bold border cursor-pointer ${
                        koInit === idx
                          ? "bg-[#3b66f5] text-white border-[#6b90ff]"
                          : "bg-[#1c1f29] text-zinc-200 border-[#2e313e] hover:border-[#4b6cb7]"
                      }`}
                    >
                      {c.ch}
                    </button>
                  ))}
                </div>
                <div className="text-[10px] font-bold uppercase text-zinc-400">2. Chọn Nguyên âm</div>
                <div className="flex flex-wrap gap-1.5">
                  {KO_VOWELS.map((v, idx) => (
                    <button
                      key={v.ch}
                      type="button"
                      onClick={() => {
                        setKoVowel(idx);
                        speakText(combineHangul(KO_INITIALS[koInit].idx, v.idx), "ko", 0.8);
                      }}
                      className={`w-8 h-8 rounded-lg text-sm font-bold border cursor-pointer ${
                        koVowel === idx
                          ? "bg-emerald-600 text-white border-emerald-400"
                          : "bg-[#1c1f29] text-zinc-200 border-[#2e313e] hover:border-[#4b6cb7]"
                      }`}
                    >
                      {v.ch}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
