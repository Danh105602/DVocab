"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Volume2,
  RotateCw,
  CheckCircle2,
  XCircle,
  Sparkles,
  Mic,
  MicOff,
  Eraser,
  Send,
  Brain,
  Layers,
  Grid2x2,
  Link2,
  ClipboardCheck,
  Headphones,
  PenTool,
  MessageSquare,
} from "lucide-react";
import { api } from "@/lib/api";
import { speakText } from "@/lib/speech";
import VocabDetailCard from "./VocabDetailCard";
import HanziStrokeGuide from "./HanziStrokeGuide";
import {
  LANG_META,
  type LanguageCode,
  type PronunciationAssessResponse,
  type VocabularyDeckDetailDto,
  type VocabularyItemDto,
  type WritingEvaluateResponse,
} from "@/lib/types";

export type ArenaMode =
  | "learn"
  | "cardflip"
  | "pairmatch"
  | "quiz"
  | "srs"
  | "listening"
  | "writing"
  | "speaking";

interface Props {
  deck: VocabularyDeckDetailDto;
  initialMode?: ArenaMode;
  onExit: () => void;
  onStreakUpdated: () => void;
}

const MODE_TABS: { id: ArenaMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "learn", label: "Học thẻ", icon: Layers },
  { id: "cardflip", label: "Ghép thẻ", icon: Grid2x2 },
  { id: "pairmatch", label: "Ghép cặp", icon: Link2 },
  { id: "quiz", label: "Kiểm tra", icon: ClipboardCheck },
  { id: "srs", label: "Lặp ngắt quãng", icon: Brain },
  { id: "listening", label: "Luyện nghe", icon: Headphones },
  { id: "writing", label: "Luyện viết", icon: PenTool },
  { id: "speaking", label: "Luyện nói", icon: MessageSquare },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function StudyArena({ deck, initialMode = "learn", onExit, onStreakUpdated }: Props) {
  const [mode, setMode] = useState<ArenaMode>(initialMode);
  const [banner, setBanner] = useState<string | null>(null);
  const lang = deck.summary.languageCode;
  const items = deck.items;

  async function finishMode(modeEnum: string, scorePercent: number, count: number, durationSec: number) {
    try {
      const res = await api.completeSession({
        deckId: deck.summary.id,
        languageCode: lang,
        mode: modeEnum,
        scorePercent,
        durationSeconds: Math.max(5, durationSec),
        itemsCount: count,
      });
      setBanner(
        `🎉 Hoàn thành! +${res.xpAwarded} XP · +${res.gemsAwarded} Gems · Chuỗi Streak: 🔥 ${res.streak.currentStreak} ngày`
      );
      onStreakUpdated();
    } catch {
      // ignore
    }
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded-md text-xs font-bold border ${LANG_META[lang].badge}`}>
                {LANG_META[lang].emoji} {LANG_META[lang].name} · {deck.summary.levelTag}
              </span>
              <h2 className="text-lg font-bold text-white">{deck.summary.title}</h2>
            </div>
            <p className="text-xs text-slate-400">{items.length} từ vựng · Chọn 1 trong 8 chế độ luyện tập bên dưới</p>
          </div>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2">
        {MODE_TABS.map((t) => {
          const Icon = t.icon;
          const active = mode === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setMode(t.id);
                setBanner(null);
              }}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                active
                  ? "bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-600/25"
                  : "bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-600"
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {banner && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 font-semibold flex items-center justify-between">
          <span>{banner}</span>
          <button type="button" onClick={() => setBanner(null)} className="text-xs underline cursor-pointer">
            Đóng
          </button>
        </div>
      )}

      {items.length === 0 ? (
        <div className="p-10 text-center rounded-2xl border border-slate-800 bg-slate-900/60 text-slate-400">
          Bộ từ vựng này chưa có từ nào. Hãy thêm từ mới trước khi luyện tập!
        </div>
      ) : (
        <>
          {mode === "learn" && (
            <LearnFlashcardMode items={items} lang={lang} onComplete={(sec) => finishMode("Learn", 100, items.length, sec)} />
          )}
          {mode === "cardflip" && (
            <CardFlipMemoryMode items={items} lang={lang} onComplete={(score, sec) => finishMode("CardFlip", score, items.length, sec)} />
          )}
          {mode === "pairmatch" && (
            <PairMatchMode items={items} lang={lang} onComplete={(score, sec) => finishMode("PairMatch", score, items.length, sec)} />
          )}
          {mode === "quiz" && (
            <QuizMode items={items} lang={lang} onComplete={(score, sec) => finishMode("Quiz", score, items.length, sec)} />
          )}
          {mode === "srs" && (
            <SrsReviewMode items={items} lang={lang} onStreakUpdated={onStreakUpdated} />
          )}
          {mode === "listening" && (
            <ListeningMode items={items} lang={lang} onComplete={(score, sec) => finishMode("Listening", score, items.length, sec)} />
          )}
          {mode === "writing" && (
            <WritingMode items={items} lang={lang} onComplete={(score, sec) => finishMode("Writing", score, items.length, sec)} />
          )}
          {mode === "speaking" && (
            <SpeakingMode items={items} lang={lang} onComplete={(score, sec) => finishMode("Speaking", score, items.length, sec)} />
          )}
        </>
      )}
    </div>
  );
}

/* ==================== 1. LEARN (3D FLASHCARD) ==================== */
function LearnFlashcardMode({
  items,
  lang,
  onComplete,
}: {
  items: VocabularyItemDto[];
  lang: LanguageCode;
  onComplete: (durationSec: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [start] = useState(Date.now());
  const item = items[idx];

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Thẻ {idx + 1} / {items.length}</span>
        <span>Nhấn vào thẻ để lật xem nghĩa & phân tích ngữ học</span>
      </div>

      <div className="perspective-1000">
        <div
          onClick={() => setFlipped((f) => !f)}
          className={`relative min-h-[320px] transition-transform duration-500 transform-style-3d cursor-pointer ${
            flipped ? "rotate-y-180" : ""
          }`}
        >
          {/* Front */}
          <div className="absolute inset-0 backface-hidden rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/80 p-8 flex flex-col items-center justify-center text-center shadow-2xl">
            <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4">
              {item.partOfSpeech} · {item.levelTag}
            </span>
            <h3 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
              {item.word}
            </h3>
            {item.secondaryScript && lang !== "de" && (
              <p className="text-lg text-slate-400 mt-2">{item.secondaryScript}</p>
            )}
            <p className="font-mono text-lg text-indigo-300 mt-3">{item.phonetic}</p>
            <div className="mt-6 flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => speakText(item.word, lang, 1.0)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold cursor-pointer"
              >
                <Volume2 className="w-4 h-4" /> Phát âm chuẩn
              </button>
              <button
                type="button"
                onClick={() => speakText(item.word, lang, 0.72)}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold cursor-pointer"
              >
                Chậm 0.75x
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-6 flex items-center gap-1">
              <RotateCw className="w-3.5 h-3.5" /> Chạm thẻ để lật mặt sau
            </p>
          </div>

          {/* Back */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl border border-emerald-500/30 bg-slate-900 p-6 overflow-y-auto shadow-2xl">
            <VocabDetailCard item={item} languageCode={lang} />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={idx === 0}
          onClick={() => {
            setIdx((i) => i - 1);
            setFlipped(false);
          }}
          className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white font-semibold text-sm cursor-pointer"
        >
          ← Thẻ trước
        </button>

        {idx < items.length - 1 ? (
          <button
            type="button"
            onClick={() => {
              setIdx((i) => i + 1);
              setFlipped(false);
            }}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm cursor-pointer"
          >
            Thẻ tiếp theo →
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onComplete(Math.round((Date.now() - start) / 1000))}
            className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm cursor-pointer"
          >
            ✅ Hoàn thành bộ thẻ (+XP)
          </button>
        )}
      </div>
    </div>
  );
}

/* ==================== 2. CARD FLIP (MEMORY MATCH GRID) ==================== */
interface MemoryCard {
  uid: string;
  itemId: string;
  side: "word" | "meaning";
  text: string;
  sub?: string;
}

function CardFlipMemoryMode({
  items,
  lang,
  onComplete,
}: {
  items: VocabularyItemDto[];
  lang: LanguageCode;
  onComplete: (score: number, sec: number) => void;
}) {
  const sample = useMemo(() => items.slice(0, 6), [items]);
  const [cards, setCards] = useState<MemoryCard[]>(() =>
    shuffle(
      sample.flatMap((it) => [
        { uid: `${it.id}-w`, itemId: it.id, side: "word" as const, text: it.word, sub: it.phonetic },
        { uid: `${it.id}-m`, itemId: it.id, side: "meaning" as const, text: it.meaningVi },
      ])
    )
  );
  const [openUids, setOpenUids] = useState<string[]>([]);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [moves, setMoves] = useState(0);
  const [start] = useState(Date.now());
  const [done, setDone] = useState(false);

  function handleClick(card: MemoryCard) {
    if (matchedIds.has(card.itemId) || openUids.includes(card.uid) || openUids.length >= 2) return;
    if (card.side === "word") speakText(card.text, lang, 1.0);

    const next = [...openUids, card.uid];
    setOpenUids(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [c1, c2] = next.map((id) => cards.find((c) => c.uid === id)!);
      if (c1.itemId === c2.itemId) {
        const updated = new Set(matchedIds);
        updated.add(c1.itemId);
        setMatchedIds(updated);
        setOpenUids([]);
        if (updated.size === sample.length && !done) {
          setDone(true);
          const score = Math.max(60, Math.min(100, Math.round((sample.length / Math.max(sample.length, moves + 1)) * 100)));
          onComplete(score, Math.round((Date.now() - start) / 1000));
        }
      } else {
        setTimeout(() => setOpenUids([]), 750);
      }
    }
  }

  function reset() {
    setCards(shuffle(cards));
    setOpenUids([]);
    setMatchedIds(new Set());
    setMoves(0);
    setDone(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm">
        <div className="text-slate-300">
          Đã ghép: <strong className="text-emerald-400">{matchedIds.size}/{sample.length}</strong> cặp · Số lượt lật: <strong>{moves}</strong>
        </div>
        <button type="button" onClick={reset} className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer">
          Xáo bài chơi lại
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {cards.map((card) => {
          const isMatched = matchedIds.has(card.itemId);
          const isOpen = isMatched || openUids.includes(card.uid);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleClick(card)}
              className={`min-h-[120px] p-4 rounded-2xl border text-center flex flex-col items-center justify-center transition-all cursor-pointer ${
                isMatched
                  ? "bg-emerald-500/20 border-emerald-500/60 text-emerald-200"
                  : isOpen
                  ? "bg-indigo-600/30 border-indigo-400 text-white scale-[1.02]"
                  : "bg-slate-900 border-slate-700 hover:border-indigo-500 text-slate-500"
              }`}
            >
              {isOpen ? (
                <>
                  <span className={`font-bold ${card.side === "word" ? "text-lg" : "text-sm"}`}>{card.text}</span>
                  {card.sub && <span className="text-xs text-indigo-300 font-mono mt-1">{card.sub}</span>}
                </>
              ) : (
                <span className="text-2xl font-black text-indigo-500/60">?</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== 3. PAIR MATCH (2-COLUMN SPEED MATCH) ==================== */
function PairMatchMode({
  items,
  lang,
  onComplete,
}: {
  items: VocabularyItemDto[];
  lang: LanguageCode;
  onComplete: (score: number, sec: number) => void;
}) {
  const sample = useMemo(() => items.slice(0, 6), [items]);
  const [rightCol, setRightCol] = useState<VocabularyItemDto[]>(() => shuffle(sample));
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [start] = useState(Date.now());

  function pickRight(targetId: string) {
    if (!selectedLeft || matched.has(targetId)) return;
    if (selectedLeft === targetId) {
      const next = new Set(matched);
      next.add(targetId);
      setMatched(next);
      setSelectedLeft(null);
      if (next.size === sample.length) {
        const score = Math.max(50, 100 - mistakes * 10);
        onComplete(score, Math.round((Date.now() - start) / 1000));
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongFlash(targetId);
      setTimeout(() => setWrongFlash(null), 500);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm text-slate-300">
        <span>Chọn 1 từ cột trái rồi nối với nghĩa đúng ở cột phải · Đã ghép <strong className="text-emerald-400">{matched.size}/{sample.length}</strong></span>
        <button
          type="button"
          onClick={() => {
            setRightCol(shuffle(sample));
            setMatched(new Set());
            setSelectedLeft(null);
            setMistakes(0);
          }}
          className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
        >
          Chơi lại
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2.5">
          {sample.map((item) => {
            const isDone = matched.has(item.id);
            const isSel = selectedLeft === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={isDone}
                onClick={() => {
                  setSelectedLeft(item.id);
                  speakText(item.word, lang, 1.0);
                }}
                className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                  isDone
                    ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300 opacity-60"
                    : isSel
                    ? "bg-indigo-600/30 border-indigo-400 text-white shadow-lg"
                    : "bg-slate-900 border-slate-800 hover:border-indigo-500 text-white"
                }`}
              >
                <div>
                  <div className="font-bold text-lg">{item.word}</div>
                  <div className="text-xs font-mono text-indigo-300">{item.phonetic}</div>
                </div>
                <Volume2 className="w-4 h-4 text-indigo-400" />
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          {rightCol.map((item) => {
            const isDone = matched.has(item.id);
            const isWrong = wrongFlash === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={isDone}
                onClick={() => pickRight(item.id)}
                className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  isDone
                    ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300 opacity-60"
                    : isWrong
                    ? "bg-rose-500/25 border-rose-500 text-rose-200"
                    : "bg-slate-900 border-slate-800 hover:border-emerald-500 text-slate-200"
                }`}
              >
                <div className="font-semibold text-sm">{item.meaningVi}</div>
                {item.hanVietOrRoot && (
                  <div className="text-xs text-amber-300/80 mt-0.5">{item.hanVietOrRoot}</div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ==================== 4. QUIZ (TEST MODE) ==================== */
function QuizMode({
  items,
  lang,
  onComplete,
}: {
  items: VocabularyItemDto[];
  lang: LanguageCode;
  onComplete: (score: number, sec: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [scoreCount, setScoreCount] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [wrongWords, setWrongWords] = useState<VocabularyItemDto[]>([]);
  const [finished, setFinished] = useState(false);
  const [start] = useState(Date.now());

  const current = items[idx];
  const options = useMemo(() => {
    const others = shuffle(items.filter((x) => x.id !== current.id)).slice(0, 3);
    return shuffle([current, ...others]);
  }, [items, current]);

  function choose(opt: VocabularyItemDto) {
    if (picked) return;
    setPicked(opt.id);
    const ok = opt.id === current.id;
    const nextScore = ok ? scoreCount + 1 : scoreCount;
    if (ok) setScoreCount(nextScore);
    else setWrongWords((prev) => [...prev, current]);

    setTimeout(() => {
      if (idx + 1 < items.length) {
        setIdx((i) => i + 1);
        setPicked(null);
      } else {
        setFinished(true);
        const pct = Math.round((nextScore / items.length) * 100);
        onComplete(pct, Math.round((Date.now() - start) / 1000));
      }
    }, 850);
  }

  if (finished) {
    const pct = Math.round((scoreCount / items.length) * 100);
    return (
      <div className="max-w-2xl mx-auto rounded-2xl border border-slate-800 bg-slate-900/90 p-6 space-y-4">
        <h3 className="text-2xl font-extrabold text-white">
          Kết quả Kiểm tra: <span className="text-emerald-400">{scoreCount}/{items.length} ({pct}%)</span>
        </h3>
        {wrongWords.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-semibold text-rose-300">Các từ bạn cần ôn lại trong SRS:</p>
            {wrongWords.map((w) => (
              <div key={w.id} className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 flex justify-between">
                <span className="font-bold text-white">{w.word} <span className="font-mono text-xs text-indigo-300">{w.phonetic}</span></span>
                <span className="text-sm text-slate-300">{w.meaningVi}</span>
              </div>
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            setIdx(0);
            setScoreCount(0);
            setPicked(null);
            setWrongWords([]);
            setFinished(false);
          }}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm cursor-pointer"
        >
          Làm bài kiểm tra lại
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
      <div className="flex justify-between text-xs text-slate-400">
        <span>Câu {idx + 1} / {items.length}</span>
        <span>Đúng: {scoreCount}</span>
      </div>

      <div className="text-center py-4 space-y-2">
        <div className="text-3xl font-extrabold text-white">{current.word}</div>
        <div className="font-mono text-indigo-300 text-sm">{current.phonetic}</div>
        <button
          type="button"
          onClick={() => speakText(current.word, lang, 1.0)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-indigo-600 text-xs text-slate-200 cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5" /> Nghe từ này
        </button>
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        {options.map((opt) => {
          let cls = "bg-slate-950/70 border-slate-700 hover:border-indigo-500 text-slate-200";
          if (picked) {
            if (opt.id === current.id) cls = "bg-emerald-500/20 border-emerald-500 text-emerald-200";
            else if (picked === opt.id) cls = "bg-rose-500/20 border-rose-500 text-rose-200";
          }
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => choose(opt)}
              className={`w-full text-left px-4 py-3.5 rounded-xl border font-medium transition-all cursor-pointer ${cls}`}
            >
              {opt.meaningVi}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== 5. SRS SM-2 SPACED REPETITION ==================== */
function SrsReviewMode({
  items,
  lang,
  onStreakUpdated,
}: {
  items: VocabularyItemDto[];
  lang: LanguageCode;
  onStreakUpdated: () => void;
}) {
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [lastFeedback, setLastFeedback] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const item = items[idx % items.length];

  async function rate(quality: number, label: string) {
    setSaving(true);
    try {
      const res = await api.submitSrsReview(item.id, quality);
      setLastFeedback(
        `Đã lưu SM-2 (${label}): Ôn lại sau ${res.nextIntervalDays} ngày · EaseFactor: ${res.easeFactor} · +${res.xpAwarded} XP`
      );
      onStreakUpdated();
      setRevealed(false);
      setIdx((i) => i + 1);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="rounded-2xl border border-indigo-500/30 bg-indigo-950/30 p-4 flex flex-wrap items-center justify-between gap-2 text-xs text-indigo-200">
        <span className="flex items-center gap-1.5 font-semibold">
          <Brain className="w-4 h-4 text-indigo-400" /> Thuật toán Lặp Ngắt Quãng SuperMemo-2 (SM-2) đồng bộ SQL Server
        </span>
        <span>Thẻ {(idx % items.length) + 1} / {items.length}</span>
      </div>

      {lastFeedback && (
        <div className="text-xs px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
          ✅ {lastFeedback}
        </div>
      )}

      {!revealed ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-10 text-center space-y-4">
          <p className="text-xs uppercase tracking-wider text-slate-400">Hãy nhớ lại nghĩa & cách dùng của từ này</p>
          <h3 className="text-4xl font-extrabold text-white">{item.word}</h3>
          <p className="font-mono text-indigo-300">{item.phonetic}</p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => speakText(item.word, lang, 1.0)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Nghe phát âm
            </button>
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="px-6 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold cursor-pointer"
            >
              Hiện đáp án
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <VocabDetailCard item={item} languageCode={lang} />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <button
              type="button"
              disabled={saving}
              onClick={() => rate(1, "Quên")}
              className="py-3 px-2 rounded-xl bg-rose-600/20 hover:bg-rose-600/40 border border-rose-500/50 text-rose-200 text-xs font-bold cursor-pointer"
            >
              Quên (10 phút)
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => rate(3, "Khó")}
              className="py-3 px-2 rounded-xl bg-amber-600/20 hover:bg-amber-600/40 border border-amber-500/50 text-amber-200 text-xs font-bold cursor-pointer"
            >
              Khó (1 ngày)
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => rate(4, "Tốt")}
              className="py-3 px-2 rounded-xl bg-sky-600/20 hover:bg-sky-600/40 border border-sky-500/50 text-sky-200 text-xs font-bold cursor-pointer"
            >
              Tốt (6 ngày)
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => rate(5, "Rất dễ")}
              className="py-3 px-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/40 border border-emerald-500/50 text-emerald-200 text-xs font-bold cursor-pointer"
            >
              Dễ (+EaseFactor)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ==================== 6. LISTENING & DICTATION ==================== */
function ListeningMode({
  items,
  lang,
  onComplete,
}: {
  items: VocabularyItemDto[];
  lang: LanguageCode;
  onComplete: (score: number, sec: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [rate, setRate] = useState(1.0);
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState<boolean | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [provider, setProvider] = useState<string>("");
  const [start] = useState(Date.now());

  const item = items[idx];

  async function play(customRate = rate) {
    const p = await speakText(item.word, lang, customRate);
    setProvider(p);
  }

  function checkDictation() {
    const norm = (s: string) => s.trim().toLowerCase().replace(/[.,!?]/g, "");
    const ok = norm(input) === norm(item.word) || norm(input) === norm(item.phonetic);
    setChecked(ok);
    if (ok) setCorrectCount((c) => c + 1);
  }

  function next() {
    if (idx + 1 < items.length) {
      setIdx((i) => i + 1);
      setInput("");
      setChecked(null);
    } else {
      const pct = Math.round((correctCount / items.length) * 100);
      onComplete(pct, Math.round((Date.now() - start) / 1000));
    }
  }

  return (
    <div className="max-w-2xl mx-auto rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Bài nghe chép chính tả {idx + 1} / {items.length}</span>
        <span>Đúng: <strong className="text-emerald-400">{correctCount}</strong> {provider ? `· Audio: ${provider}` : ""}</span>
      </div>

      <div className="p-6 rounded-2xl bg-slate-950/70 border border-slate-800 text-center space-y-4">
        <button
          type="button"
          onClick={() => play()}
          className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 hover:scale-105 transition-transform flex items-center justify-center text-white shadow-xl shadow-indigo-500/30 cursor-pointer"
        >
          <Volume2 className="w-9 h-9" />
        </button>

        <div className="flex justify-center gap-2">
          {[0.75, 1.0, 1.25].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRate(r);
                play(r);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                rate === r ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300"
              }`}
            >
              {r}x
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-400">Gợi ý nghĩa: <strong className="text-emerald-300">{item.meaningVi}</strong></p>
      </div>

      <div className="space-y-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && checked === null) checkDictation();
          }}
          placeholder={`Gõ lại từ bạn vừa nghe (${LANG_META[lang].native})...`}
          className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 focus:border-indigo-500 outline-none text-white text-lg"
        />

        {checked !== null && (
          <div className={`p-4 rounded-xl border ${checked ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-200" : "bg-rose-500/15 border-rose-500/40 text-rose-200"}`}>
            <div className="flex items-center gap-2 font-bold">
              {checked ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
              {checked ? "Chính xác tuyệt đối!" : `Đáp án đúng: ${item.word} (${item.phonetic})`}
            </div>
          </div>
        )}

        <div className="flex justify-end gap-2">
          {checked === null ? (
            <button
              type="button"
              onClick={checkDictation}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm cursor-pointer"
            >
              Kiểm tra chính tả
            </button>
          ) : (
            <button
              type="button"
              onClick={next}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm cursor-pointer"
            >
              {idx + 1 < items.length ? "Câu tiếp theo →" : "Hoàn thành Luyện nghe (+XP)"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ==================== 7. WRITING + HANDWRITING CANVAS + AI TUTOR ==================== */
function WritingMode({
  items,
  lang,
  onComplete,
}: {
  items: VocabularyItemDto[];
  lang: LanguageCode;
  onComplete: (score: number, sec: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [subMode, setSubMode] = useState<"sentence" | "canvas">(lang === "zh" || lang === "ko" ? "canvas" : "sentence");
  const [sentence, setSentence] = useState("");
  const [aiResult, setAiResult] = useState<WritingEvaluateResponse | null>(null);
  const [evaluating, setEvaluating] = useState(false);
  const [start] = useState(Date.now());

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);

  const item = items[idx];

  useEffect(() => {
    clearCanvas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, subMode]);

  function clearCanvas() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Tianzige (田字格) writing grid
    ctx.strokeStyle = "rgba(99, 102, 241, 0.25)";
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Faint ghost template character for tracing
    ctx.fillStyle = "rgba(148, 163, 184, 0.16)";
    ctx.font = "bold 120px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(item.word, canvas.width / 2, canvas.height / 2);
  }

  function getPos(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * e.currentTarget.width,
      y: ((e.clientY - rect.top) / rect.height) * e.currentTarget.height,
    };
  }

  function onPointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    drawing.current = true;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
  }

  function onPointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function onPointerUp() {
    drawing.current = false;
  }

  async function evaluateSentence() {
    if (!sentence.trim()) return;
    setEvaluating(true);
    try {
      const res = await api.evaluateWriting({
        languageCode: lang,
        prompt: `Hãy đặt 1 câu hoàn chỉnh sử dụng từ "${item.word}" (${item.meaningVi})`,
        userText: sentence,
        targetWord: item.word,
      });
      setAiResult(res);
    } finally {
      setEvaluating(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSubMode("sentence")}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              subMode === "sentence" ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300"
            }`}
          >
            ✍️ Đặt câu & AI Chấm Ngữ Pháp (OpenAI)
          </button>
          <button
            type="button"
            onClick={() => setSubMode("canvas")}
            className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              subMode === "canvas" ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300"
            }`}
          >
            🖌️ Bảng tập viết tay (Chữ Hán / Hangul / Từ)
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => {
              setIdx((i) => (i + 1) % items.length);
              setSentence("");
              setAiResult(null);
            }}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
          >
            Từ tiếp theo ({idx + 1}/{items.length}) →
          </button>
        </div>
      </div>

      {/* Word Prompt */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs text-slate-400">Từ mục tiêu:</span>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-extrabold text-white">{item.word}</span>
            <span className="font-mono text-sm text-indigo-300">{item.phonetic}</span>
          </div>
          <p className="text-sm text-emerald-300">{item.meaningVi}</p>
        </div>
        <button
          type="button"
          onClick={() => speakText(item.word, lang, 0.9)}
          className="px-3.5 py-2 rounded-xl bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <Volume2 className="w-4 h-4" /> Nghe mẫu
        </button>
      </div>

      {subMode === "sentence" ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
          {lang === "de" && (
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-slate-400 mr-1">Chèn nhanh ký tự Đức:</span>
              {["ä", "ö", "ü", "ß", "Ä", "Ö", "Ü"].map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setSentence((s) => s + ch)}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-amber-600 text-white font-bold cursor-pointer"
                >
                  {ch}
                </button>
              ))}
            </div>
          )}

          <textarea
            rows={3}
            value={sentence}
            onChange={(e) => setSentence(e.target.value)}
            placeholder={`Viết 1 câu bằng ${LANG_META[lang].name} có chứa từ "${item.word}"...`}
            className="w-full p-4 rounded-xl bg-slate-950 border border-slate-700 focus:border-indigo-500 outline-none text-white"
          />

          <div className="flex justify-between items-center">
            <button
              type="button"
              onClick={() => onComplete(aiResult?.score ?? 90, Math.round((Date.now() - start) / 1000))}
              className="px-4 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold cursor-pointer"
            >
              ✅ Lưu phiên Luyện viết (+XP)
            </button>
            <button
              type="button"
              disabled={evaluating || !sentence.trim()}
              onClick={evaluateSentence}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-bold cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              {evaluating ? "AI đang chấm bài..." : "Chấm bài bằng AI"}
            </button>
          </div>

          {aiResult && (
            <div className="p-4 rounded-xl bg-indigo-950/50 border border-indigo-500/40 space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-lg text-emerald-300">Điểm: {aiResult.score}/100</span>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300">Engine: {aiResult.provider}</span>
              </div>
              <p className="text-slate-200">{aiResult.feedbackVi}</p>
              {aiResult.betterSuggestion && (
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs">
                  <span className="text-indigo-300 font-semibold">Câu gợi ý tự nhiên hơn: </span>
                  <span className="text-white">{aiResult.betterSuggestion}</span>
                </div>
              )}
              {aiResult.grammarTips.length > 0 && (
                <ul className="list-disc pl-5 text-xs text-amber-200/90 space-y-1">
                  {aiResult.grammarTips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
          {lang === "zh" && (
            <HanziStrokeGuide
              word={item.word}
              strokeOrder={item.meta?.strokeOrder}
              writingRule={item.meta?.writingRule}
              autoAnimate
            />
          )}

          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Hoặc tự do luyện viết tay trên lưới chữ điền 田字格 bằng chuột / cảm ứng</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={clearCanvas}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold cursor-pointer"
              >
                <Eraser className="w-3.5 h-3.5" /> Xóa bảng
              </button>
              <button
                type="button"
                onClick={() => onComplete(95, Math.round((Date.now() - start) / 1000))}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer"
              >
                Hoàn thành viết nét (+XP)
              </button>
            </div>
          </div>

          <canvas
            ref={canvasRef}
            width={680}
            height={280}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
            className="w-full h-[260px] rounded-2xl bg-slate-950 border-2 border-indigo-500/30 touch-none cursor-crosshair"
          />
        </div>
      )}
    </div>
  );
}

/* ==================== 8. SPEAKING & AZURE PRONUNCIATION ASSESSMENT ==================== */
function SpeakingMode({
  items,
  lang,
  onComplete,
}: {
  items: VocabularyItemDto[];
  lang: LanguageCode;
  onComplete: (score: number, sec: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [assessing, setAssessing] = useState(false);
  const [result, setResult] = useState<PronunciationAssessResponse | null>(null);
  const [start] = useState(Date.now());
  const recRef = useRef<{ stop: () => void } | null>(null);

  const item = items[idx];
  const targetSentence = item.examples?.[0]?.sentence || item.word;

  function toggleRecord() {
    if (recording) {
      recRef.current?.stop();
      setRecording(false);
      return;
    }

    setResult(null);
    setTranscript("");

    // Use Web Speech Recognition for immediate live transcript + send to .NET Pronunciation Assessment API
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const win = window as any;
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setTranscript("(Trình duyệt chưa hỗ trợ Web Speech API — bạn có thể gõ hoặc dán câu đọc thử bên dưới)");
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = LANG_META[lang].bcp47;
    recognition.interimResults = true;
    recognition.continuous = false;

    let finalText = "";
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      let text = "";
      for (let i = 0; i < event.results.length; i++) {
        text += event.results[i][0].transcript;
      }
      finalText = text;
      setTranscript(text);
    };

    recognition.onend = () => {
      setRecording(false);
      if (finalText.trim()) {
        runAssessment(finalText.trim());
      }
    };

    recognition.onerror = () => {
      setRecording(false);
    };

    recRef.current = recognition;
    setRecording(true);
    recognition.start();
  }

  async function runAssessment(spokenText = transcript) {
    setAssessing(true);
    try {
      const res = await api.assessPronunciation({
        targetText: targetSentence,
        languageCode: lang,
        spokenTranscriptFallback: spokenText,
      });
      setResult(res);
    } finally {
      setAssessing(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Luyện nói & Chấm phát âm ({idx + 1} / {items.length})</span>
        <button
          type="button"
          onClick={() => {
            setIdx((i) => (i + 1) % items.length);
            setResult(null);
            setTranscript("");
          }}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
        >
          Câu tiếp theo →
        </button>
      </div>

      {/* Target Sentence Card */}
      <div className="p-6 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2 text-center">
        <span className="text-xs text-indigo-300 font-semibold uppercase">Hãy đọc to câu mẫu sau</span>
        <p className="text-2xl font-extrabold text-white leading-relaxed">{targetSentence}</p>
        {item.examples?.[0]?.reading && (
          <p className="text-sm font-mono text-indigo-300">{item.examples[0].reading}</p>
        )}
        <p className="text-xs text-slate-400">{item.examples?.[0]?.translationVi || item.meaningVi}</p>

        <div className="flex justify-center gap-2 pt-3">
          <button
            type="button"
            onClick={() => speakText(targetSentence, lang, 0.95)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-indigo-600 text-white text-xs font-bold cursor-pointer"
          >
            <Volume2 className="w-4 h-4" /> Nghe giọng mẫu
          </button>
          <button
            type="button"
            onClick={() => speakText(targetSentence, lang, 0.72)}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer"
          >
            Chậm 0.75x
          </button>
        </div>
      </div>

      {/* Microphone & Transcript Input */}
      <div className="flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={toggleRecord}
          className={`w-20 h-20 rounded-full flex items-center justify-center text-white shadow-xl transition-all cursor-pointer ${
            recording
              ? "bg-rose-600 animate-pulse shadow-rose-600/40 scale-105"
              : "bg-gradient-to-br from-indigo-600 to-purple-600 hover:scale-105 shadow-indigo-600/30"
          }`}
        >
          {recording ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
        </button>
        <p className="text-xs text-slate-400">
          {recording ? "🔴 Đang nghe giọng bạn... nhấn lần nữa để dừng" : "Nhấn Micro để nói (hỗ trợ Azure AI Speech + Web Speech)"}
        </p>

        <div className="w-full flex gap-2">
          <input
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Nội dung nhận diện giọng nói (hoặc nhập thử để chấm điểm)..."
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm outline-none focus:border-indigo-500"
          />
          <button
            type="button"
            disabled={assessing || !transcript.trim()}
            onClick={() => runAssessment()}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
          >
            <Send className="w-4 h-4" /> {assessing ? "Đang chấm..." : "Chấm phát âm"}
          </button>
        </div>
      </div>

      {/* Pronunciation Score Breakdown */}
      {result && (
        <div className="p-5 rounded-2xl bg-indigo-950/40 border border-indigo-500/40 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            {[
              { label: "Tổng phát âm", val: result.pronunciationScore, cls: "text-emerald-300" },
              { label: "Độ chính xác", val: result.accuracyScore, cls: "text-sky-300" },
              { label: "Độ trôi chảy", val: result.fluencyScore, cls: "text-violet-300" },
              { label: "Độ đầy đủ", val: result.completenessScore, cls: "text-amber-300" },
            ].map((m) => (
              <div key={m.label} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className={`text-2xl font-extrabold ${m.cls}`}>{m.val}</div>
                <div className="text-[11px] text-slate-400">{m.label}</div>
              </div>
            ))}
          </div>

          {result.words.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {result.words.map((w, i) => (
                <span
                  key={i}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${
                    w.accuracyScore >= 85
                      ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-200"
                      : w.accuracyScore >= 60
                      ? "bg-amber-500/20 border-amber-500/40 text-amber-200"
                      : "bg-rose-500/20 border-rose-500/40 text-rose-200"
                  }`}
                >
                  {w.word} · {w.accuracyScore}%
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <p className="text-slate-200">💡 {result.feedbackVi}</p>
            <button
              type="button"
              onClick={() => onComplete(result.pronunciationScore, Math.round((Date.now() - start) / 1000))}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer"
            >
              ✅ Lưu điểm nói (+XP)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
