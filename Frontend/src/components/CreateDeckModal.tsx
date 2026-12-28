"use client";

import { useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";
import { api } from "@/lib/api";
import type { LanguageCode } from "@/lib/types";

interface Props {
  onClose: () => void;
  onCreated: () => void;
}

interface DraftWord {
  word: string;
  secondaryScript: string;
  phonetic: string;
  partOfSpeech: string;
  meaningVi: string;
  hanVietOrRoot: string;
  mnemonic: string;
  exampleSentence: string;
  exampleVi: string;
  // Language specific
  article: string;
  plural: string;
  measureWord: string;
  strokeOrder: string;
  politenessPolite: string;
}

const emptyWord = (): DraftWord => ({
  word: "",
  secondaryScript: "",
  phonetic: "",
  partOfSpeech: "noun",
  meaningVi: "",
  hanVietOrRoot: "",
  mnemonic: "",
  exampleSentence: "",
  exampleVi: "",
  article: "die",
  plural: "",
  measureWord: "",
  strokeOrder: "",
  politenessPolite: "",
});

export default function CreateDeckModal({ onClose, onCreated }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [languageCode, setLanguageCode] = useState<LanguageCode>("en");
  const [category, setCategory] = useState("Giao tiếp");
  const [levelTag, setLevelTag] = useState("B1");
  const [words, setWords] = useState<DraftWord[]>([emptyWord()]);
  const [saving, setSaving] = useState(false);

  function updateWord(index: number, field: keyof DraftWord, val: string) {
    setWords((prev) => prev.map((w, i) => (i === index ? { ...w, [field]: val } : w)));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      const items = words
        .filter((w) => w.word.trim() && w.meaningVi.trim())
        .map((w) => ({
          word: w.word,
          secondaryScript: languageCode === "de" ? w.article : w.secondaryScript || null,
          phonetic: w.phonetic,
          partOfSpeech: w.partOfSpeech,
          levelTag,
          meaningVi: w.meaningVi,
          hanVietOrRoot: w.hanVietOrRoot || null,
          mnemonic: w.mnemonic || null,
          examples: w.exampleSentence.trim()
            ? [{ sentence: w.exampleSentence, reading: "", translationVi: w.exampleVi }]
            : [],
          meta: {
            article: languageCode === "de" ? w.article : undefined,
            plural: languageCode === "de" && w.plural ? w.plural : undefined,
            traditional: languageCode === "zh" && w.secondaryScript ? w.secondaryScript : undefined,
            hanViet: languageCode === "zh" && w.hanVietOrRoot ? w.hanVietOrRoot : undefined,
            measureWord: languageCode === "zh" && w.measureWord ? w.measureWord : undefined,
            strokeOrder: languageCode === "zh" && w.strokeOrder ? w.strokeOrder : undefined,
            hanja: languageCode === "ko" && w.secondaryScript ? w.secondaryScript : undefined,
            politenessPolite: languageCode === "ko" && w.politenessPolite ? w.politenessPolite : undefined,
          },
        }));

      await api.createDeck({
        title,
        description,
        languageCode,
        category,
        levelTag,
        visibility: "Public",
        tags: [category, levelTag],
        items,
      });
      onCreated();
      onClose();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-3xl rounded-3xl border border-slate-700 bg-slate-900 p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white">Tạo Bộ Từ Vựng Mới (Chuẩn Đa Ngôn Ngữ)</h3>
            <p className="text-xs text-slate-400">Các trường ngữ học tự động thay đổi theo tiếng Anh / Hàn / Trung / Đức</p>
          </div>
          <button type="button" onClick={onClose} className="p-2 rounded-xl bg-slate-800 text-slate-300 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Tên bộ từ vựng..."
            className="sm:col-span-2 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm outline-none focus:border-indigo-500"
          />
          <select
            value={languageCode}
            onChange={(e) => setLanguageCode(e.target.value as LanguageCode)}
            className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm"
          >
            <option value="en">🇬🇧 Tiếng Anh (IPA · Word Family)</option>
            <option value="ko">🇰🇷 Tiếng Hàn (Hanja · Kính ngữ)</option>
            <option value="zh">🇨🇳 Tiếng Trung (Pinyin · Hán Việt · Lượng từ)</option>
            <option value="de">🇩🇪 Tiếng Đức (Der/Die/Das · Plural)</option>
          </select>
          <div className="flex gap-2">
            <input
              value={levelTag}
              onChange={(e) => setLevelTag(e.target.value)}
              placeholder="Cấp độ (A2, HSK3...)"
              className="w-1/2 px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm outline-none"
            />
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Chủ đề"
              className="w-1/2 px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm outline-none"
            />
          </div>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Mô tả bộ từ vựng..."
            className="sm:col-span-2 px-4 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm outline-none"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-sm text-indigo-300">Danh sách Từ vựng ({words.length})</h4>
            <button
              type="button"
              onClick={() => setWords((prev) => [...prev, emptyWord()])}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Thêm dòng từ
            </button>
          </div>

          {words.map((w, i) => (
            <div key={i} className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Từ #{i + 1}</span>
                {words.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setWords((prev) => prev.filter((_, idx) => idx !== i))}
                    className="text-rose-400 hover:text-rose-300 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  required
                  value={w.word}
                  onChange={(e) => updateWord(i, "word", e.target.value)}
                  placeholder="Từ gốc..."
                  className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-sm"
                />
                <input
                  value={w.phonetic}
                  onChange={(e) => updateWord(i, "phonetic", e.target.value)}
                  placeholder={languageCode === "zh" ? "Pinyin (vd: xuéxí)" : languageCode === "ko" ? "Romanization" : "Phiên âm IPA"}
                  className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-sm"
                />
                <input
                  required
                  value={w.meaningVi}
                  onChange={(e) => updateWord(i, "meaningVi", e.target.value)}
                  placeholder="Nghĩa tiếng Việt..."
                  className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {languageCode === "de" && (
                  <>
                    <select
                      value={w.article}
                      onChange={(e) => updateWord(i, "article", e.target.value)}
                      className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                    >
                      <option value="der">der (Giống đực - xanh dương)</option>
                      <option value="die">die (Giống cái - đỏ)</option>
                      <option value="das">das (Giống trung - xanh lá)</option>
                      <option value="Verb">Verb (Động từ)</option>
                    </select>
                    <input
                      value={w.plural}
                      onChange={(e) => updateWord(i, "plural", e.target.value)}
                      placeholder="Số nhiều (Plural) / Perfekt"
                      className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </>
                )}

                {languageCode === "zh" && (
                  <>
                    <input
                      value={w.secondaryScript}
                      onChange={(e) => updateWord(i, "secondaryScript", e.target.value)}
                      placeholder="Chữ Phồn thể (nếu khác)"
                      className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                    <input
                      value={w.measureWord}
                      onChange={(e) => updateWord(i, "measureWord", e.target.value)}
                      placeholder="Lượng từ (vd: 个, 本)"
                      className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                    <input
                      value={w.strokeOrder}
                      onChange={(e) => updateWord(i, "strokeOrder", e.target.value)}
                      placeholder="Cách viết / thứ tự nét (bút thuận)"
                      className="sm:col-span-3 px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </>
                )}

                {languageCode === "ko" && (
                  <>
                    <input
                      value={w.secondaryScript}
                      onChange={(e) => updateWord(i, "secondaryScript", e.target.value)}
                      placeholder="Chữ Hán-Hàn (Hanja)"
                      className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                    <input
                      value={w.politenessPolite}
                      onChange={(e) => updateWord(i, "politenessPolite", e.target.value)}
                      placeholder="Đuôi lịch sự 해요체"
                      className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </>
                )}

                <input
                  value={w.hanVietOrRoot}
                  onChange={(e) => updateWord(i, "hanVietOrRoot", e.target.value)}
                  placeholder="Âm Hán Việt / Gốc từ"
                  className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  value={w.exampleSentence}
                  onChange={(e) => updateWord(i, "exampleSentence", e.target.value)}
                  placeholder="Câu ví dụ bằng ngoại ngữ..."
                  className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                />
                <input
                  value={w.exampleVi}
                  onChange={(e) => updateWord(i, "exampleVi", e.target.value)}
                  placeholder="Dịch câu ví dụ sang tiếng Việt..."
                  className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold cursor-pointer">
            Hủy
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold cursor-pointer"
          >
            {saving ? "Đang lưu..." : "Tạo Bộ Từ Vựng"}
          </button>
        </div>
      </form>
    </div>
  );
}
