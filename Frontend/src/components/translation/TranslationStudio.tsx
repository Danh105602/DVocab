"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Languages,
  ArrowLeftRight,
  Volume2,
  CheckCircle2,
  Sparkles,
  Award,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import { api } from "@/lib/api";
import { speakText } from "@/lib/speech";
import { recordActiveStudySeconds } from "@/lib/studyTimer";
import { useDVocab } from "@/context/DVocabContext";
import { TRANSLATION_ARTICLES, type TranslationArticle } from "@/data/translationCatalog";
import { LANG_META, type GradeTranslationResponse, type LanguageCode } from "@/lib/types";

const LANGUAGES: LanguageCode[] = ["en", "zh", "ko", "de"];

export default function TranslationStudio() {
  const { refreshProgress, selectedLanguage } = useDVocab();

  const [lang, setLang] = useState<LanguageCode>(selectedLanguage || "en");
  const [direction, setDirection] = useState<"vi_to_target" | "target_to_vi">("vi_to_target");
  const [articleId, setArticleId] = useState<string>(
    () => TRANSLATION_ARTICLES.find((a) => a.languageCode === (selectedLanguage || "en"))?.id || TRANSLATION_ARTICLES[0].id
  );

  useEffect(() => {
    if (selectedLanguage && selectedLanguage !== lang) {
      setLang(selectedLanguage);
    }
  }, [selectedLanguage, lang]);
  const [sentenceIdx, setSentenceIdx] = useState(0);
  const [draft, setDraft] = useState("");
  const [grading, setGrading] = useState(false);
  const [results, setResults] = useState<Record<string, GradeTranslationResponse>>({});

  const articlesForLang = useMemo(
    () => TRANSLATION_ARTICLES.filter((a) => a.languageCode === lang),
    [lang]
  );

  const article: TranslationArticle = useMemo(
    () => articlesForLang.find((a) => a.id === articleId) || articlesForLang[0],
    [articlesForLang, articleId]
  );

  const activeSentence = article.sentences[sentenceIdx] || article.sentences[0];
  const currentResult = results[`${activeSentence.id}:${direction}`] || null;

  useEffect(() => {
    const first = TRANSLATION_ARTICLES.find((a) => a.languageCode === lang);
    if (first) setArticleId(first.id);
    setSentenceIdx(0);
    setDraft("");
  }, [lang]);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") recordActiveStudySeconds(5);
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  async function handleGrade() {
    if (!draft.trim()) return;
    setGrading(true);
    try {
      const sourceText = direction === "vi_to_target" ? activeSentence.vi : activeSentence.target;
      const referenceText = direction === "vi_to_target" ? activeSentence.target : activeSentence.vi;
      const res = await api.gradeTranslation({
        languageCode: article.languageCode,
        direction,
        sourceText,
        referenceText,
        userTranslation: draft.trim(),
        alternativeReferences: direction === "vi_to_target" ? activeSentence.alternatives : undefined,
        grammarHint: activeSentence.grammarHint,
      });
      setResults((prev) => ({ ...prev, [`${activeSentence.id}:${direction}`]: res }));
      refreshProgress();
    } finally {
      setGrading(false);
    }
  }

  function selectSentence(idx: number) {
    setSentenceIdx(idx);
    setDraft("");
  }

  const completedCount = article.sentences.filter(
    (s) => (results[`${s.id}:${direction}`]?.score ?? 0) >= 70
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Languages className="w-6 h-6 text-[#7aa2f7]" />
            <h1 className="text-2xl font-bold text-[#7aa2f7]">
              Đọc báo song ngữ &amp; Luyện dịch chấm điểm
            </h1>
          </div>
          <p className="text-sm text-zinc-400 mt-1">
            Dịch từng câu hai chiều (Việt ↔ Ngoại ngữ), chấm điểm sát nghĩa tự động, góp ý thì động từ, văn phong bản xứ và nhận XP.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setDirection((d) => (d === "vi_to_target" ? "target_to_vi" : "vi_to_target"));
            setDraft("");
          }}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#243451] hover:bg-[#3b66f5] border border-[#3d5b8c] text-xs font-bold text-white cursor-pointer"
        >
          <ArrowLeftRight className="w-3.5 h-3.5" />
          {direction === "vi_to_target"
            ? `Việt → ${LANG_META[lang].name}`
            : `${LANG_META[lang].name} → Việt`}
        </button>
      </div>

      {/* Active Language Indicator (or 4-Language Tabs when unscoped) */}
      {selectedLanguage ? (
        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#243451] text-[#93b8fa] border border-[#3d5b8c] text-xs font-semibold">
          <FlagIcon code={lang} className="w-4 h-3 rounded-[2px]" />
          <span>{LANG_META[lang].name} · {articlesForLang.length} bài báo song ngữ</span>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          {LANGUAGES.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLang(code)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                lang === code
                  ? "bg-[#243451] text-[#93b8fa] border-[#3d5b8c]"
                  : "bg-[#1e1f24] text-zinc-300 border-[#2c2e36] hover:border-zinc-500"
              }`}
            >
              <FlagIcon code={code} className="w-4 h-3 rounded-[2px]" />
              <span>{LANG_META[code].name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Article Selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {articlesForLang.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => {
              setArticleId(a.id);
              setSentenceIdx(0);
              setDraft("");
            }}
            className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
              a.id === article.id
                ? "bg-[#243451]/70 border-[#4c75c5]"
                : "bg-[#1e1f24] border-[#2c2e36] hover:border-zinc-500"
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="px-2 py-0.5 rounded bg-[#3b66f5]/20 text-[#8ab4f8] font-bold">
                {a.levelTag}
              </span>
              <span className="text-zinc-400">{a.sentences.length} câu</span>
            </div>
            <div className="font-bold text-white text-sm mt-2">{a.title}</div>
            <div className="text-xs text-zinc-400 mt-1 line-clamp-1">{a.summaryVi}</div>
          </button>
        ))}
      </div>

      {/* Split Bilingual Article + Interactive Translation Grader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Full Bilingual Article Sentences */}
        <div className="lg:col-span-5 rounded-2xl bg-[#1a1c22] border border-[#2f3340] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white">Đoạn văn bài dịch</h2>
            <span className="text-xs text-emerald-400 font-semibold">
              Đạt {completedCount}/{article.sentences.length} câu
            </span>
          </div>

          <div className="space-y-2">
            {article.sentences.map((s, idx) => {
              const r = results[`${s.id}:${direction}`];
              const active = idx === sentenceIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => selectSentence(idx)}
                  className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? "bg-[#243451]/60 border-[#4c75c5]"
                      : "bg-[#14161c] border-[#272a34] hover:border-zinc-500"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                    <span className="font-bold text-zinc-400">Câu {idx + 1}</span>
                    {r && (
                      <span
                        className={`px-1.5 py-0.5 rounded font-bold ${
                          r.score >= 85
                            ? "bg-emerald-500/20 text-emerald-300"
                            : r.score >= 65
                            ? "bg-amber-500/20 text-amber-300"
                            : "bg-rose-500/20 text-rose-300"
                        }`}
                      >
                        {r.score}/100 · {r.verdict}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-100 leading-relaxed">
                    {direction === "vi_to_target" ? s.vi : s.target}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Active Translation Grader Card */}
        <div className="lg:col-span-7 rounded-2xl bg-[#1a1c22] border border-[#2f3340] p-5 sm:p-6 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded bg-blue-500/15 text-[#8ab4f8] text-xs font-bold">
                Câu {sentenceIdx + 1} / {article.sentences.length}
              </span>
              <button
                type="button"
                onClick={() => speakText(activeSentence.target, article.languageCode)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#222530] hover:bg-[#2d3140] text-xs font-semibold text-zinc-200 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#8ab4f8]" /> Nghe câu bản xứ
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#14161c] border border-[#292c37]">
              <div className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold mb-1">
                Câu gốc cần dịch
              </div>
              <p className="text-base sm:text-lg font-bold text-white leading-relaxed">
                {direction === "vi_to_target" ? activeSentence.vi : activeSentence.target}
              </p>
              {direction === "target_to_vi" && (
                <p className="text-xs font-mono text-[#8ab4f8] mt-1">{activeSentence.phonetic}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-zinc-300">
              Bản dịch của bạn ({direction === "vi_to_target" ? LANG_META[lang].name : "Tiếng Việt"}):
            </label>
            <textarea
              rows={3}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.ctrlKey || !e.shiftKey)) {
                  e.preventDefault();
                  handleGrade();
                }
              }}
              placeholder="Nhập bản dịch của bạn rồi bấm Chấm điểm (hoặc nhấn Enter)..."
              className="w-full p-3.5 rounded-xl bg-[#121318] border border-[#323645] focus:border-[#5b8def] outline-none text-sm text-white"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                disabled={grading || !draft.trim()}
                onClick={handleGrade}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                {grading ? "Đang chấm điểm..." : "Chấm điểm & Góp ý"}
              </button>

              {sentenceIdx < article.sentences.length - 1 && (
                <button
                  type="button"
                  onClick={() => selectSentence(sentenceIdx + 1)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#222530] hover:bg-[#2c303e] text-xs font-semibold text-zinc-200 cursor-pointer"
                >
                  Câu tiếp theo <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Graded Feedback Box */}
          {currentResult && (
            <div className="p-4 sm:p-5 rounded-xl bg-[#151822] border border-[#363d52] space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {currentResult.score >= 72 ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-amber-400" />
                  )}
                  <span className="font-bold text-white text-sm">{currentResult.verdict}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-[#243451] text-[#8ab4f8] text-xs font-extrabold">
                    {currentResult.score} / 100 điểm
                  </span>
                  {currentResult.xpAwarded > 0 && (
                    <span className="px-2 py-1 rounded-lg bg-amber-500/15 text-amber-300 text-xs font-bold">
                      +{currentResult.xpAwarded} XP
                    </span>
                  )}
                </div>
              </div>

              <p className="text-xs text-zinc-200 leading-relaxed">{currentResult.feedbackVi}</p>

              {/* Natural Native Reference */}
              <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                <div className="text-[11px] font-bold text-emerald-300 uppercase">
                  Bản dịch tự nhiên tham khảo
                </div>
                <div className="text-sm font-semibold text-white">{currentResult.naturalVersion}</div>
                {direction === "vi_to_target" && (
                  <div className="text-xs font-mono text-emerald-200/80">{activeSentence.phonetic}</div>
                )}
              </div>

              {/* Grammar / Style Tip */}
              <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/25 text-xs text-amber-100 flex items-start gap-2">
                <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-amber-300">Góp ý ngữ pháp &amp; văn phong:</strong>{" "}
                  {currentResult.grammarTipVi}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
