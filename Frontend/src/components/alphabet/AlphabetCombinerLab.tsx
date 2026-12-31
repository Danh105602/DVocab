"use client";

import { useState } from "react";
import { Volume2, Puzzle, Sparkles } from "lucide-react";
import { speakText } from "@/lib/speech";
import type { LanguageCode } from "@/lib/types";

interface AlphabetCombinerLabProps {
  lang: LanguageCode;
}

// ==================== KOREAN HANGUL 3-PART COMBINER ====================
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
  { ch: "ㅏ", rom: "a", idx: 0, dir: "dọc (bên phải)" },
  { ch: "ㅑ", rom: "ya", idx: 2, dir: "dọc (bên phải)" },
  { ch: "ㅓ", rom: "eo", idx: 4, dir: "dọc (bên phải)" },
  { ch: "ㅕ", rom: "yeo", idx: 6, dir: "dọc (bên phải)" },
  { ch: "ㅗ", rom: "o", idx: 8, dir: "ngang (bên dưới)" },
  { ch: "ㅛ", rom: "yo", idx: 12, dir: "ngang (bên dưới)" },
  { ch: "ㅜ", rom: "u", idx: 13, dir: "ngang (bên dưới)" },
  { ch: "ㅠ", rom: "yu", idx: 17, dir: "ngang (bên dưới)" },
  { ch: "ㅡ", rom: "eu", idx: 18, dir: "ngang (bên dưới)" },
  { ch: "ㅣ", rom: "i", idx: 20, dir: "dọc (bên phải)" },
];

const KO_BATCHIMS = [
  { ch: "Không", rom: "", idx: 0 },
  { ch: "ㄱ", rom: "k", idx: 1 },
  { ch: "ㄴ", rom: "n", idx: 4 },
  { ch: "ㄷ", rom: "t", idx: 7 },
  { ch: "ㄹ", rom: "l", idx: 8 },
  { ch: "ㅁ", rom: "m", idx: 16 },
  { ch: "ㅂ", rom: "p", idx: 17 },
  { ch: "ㅇ", rom: "ng", idx: 21 },
];

function combineHangul(initialIdx: number, vowelIdx: number, batchimIdx = 0): string {
  return String.fromCharCode(0xac00 + initialIdx * 588 + vowelIdx * 28 + batchimIdx);
}

// ==================== CHINESE TONE QUARTETS & 8 BASIC STROKES ====================
const ZH_TONE_DRILLS = [
  {
    base: "ma",
    tones: [
      { py: "mā", hz: "妈", vi: "mẹ" },
      { py: "má", hz: "麻", vi: "tê / cây gai" },
      { py: "mǎ", hz: "马", vi: "con ngựa" },
      { py: "mà", hz: "骂", vi: "mắng" },
    ],
  },
  {
    base: "ba",
    tones: [
      { py: "bā", hz: "八", vi: "số 8" },
      { py: "bá", hz: "拔", vi: "nhổ / rút" },
      { py: "bǎ", hz: "把", vi: "cầm / chữ 把" },
      { py: "bà", hz: "爸", vi: "bố, ba" },
    ],
  },
  {
    base: "shi",
    tones: [
      { py: "shī", hz: "师", vi: "thầy giáo" },
      { py: "shí", hz: "十", vi: "số 10" },
      { py: "shǐ", hz: "史", vi: "lịch sử" },
      { py: "shì", hz: "是", vi: "là" },
    ],
  },
  {
    base: "yi",
    tones: [
      { py: "yī", hz: "一", vi: "số 1" },
      { py: "yí", hz: "移", vi: "di chuyển" },
      { py: "yǐ", hz: "椅", vi: "cái ghế" },
      { py: "yì", hz: "意", vi: "ý nghĩa" },
    ],
  },
  {
    base: "wen",
    tones: [
      { py: "wēn", hz: "温", vi: "ấm áp" },
      { py: "wén", hz: "文", vi: "văn hóa / chữ" },
      { py: "wěn", hz: "稳", vi: "vững chắc" },
      { py: "wèn", hz: "问", vi: "hỏi" },
    ],
  },
];

const ZH_BASIC_STROKES = [
  { stroke: "一", name: "Ngang (横 héng)", dir: "Từ trái sang phải", sample: "三 (sān · số 3)" },
  { stroke: "丨", name: "Sổ (竖 shù)", dir: "Thẳng từ trên xuống dưới", sample: "十 (shí · số 10)" },
  { stroke: "丿", name: "Phẩy (撇 piě)", dir: "Cong chéo từ trên phải xuống dưới trái", sample: "人 (rén · người)" },
  { stroke: "㇏", name: "Mác (捺 nà)", dir: "Kéo chéo từ trên trái xuống dưới phải", sample: "大 (dà · to lớn)" },
  { stroke: "丶", name: "Chấm (点 diǎn)", dir: "Chấm nhẹ từ trên xuống hơi chếch phải", sample: "六 (liù · số 6)" },
  { stroke: "㇀", name: "Hất (提 tí)", dir: "Hất dứt khoát từ dưới trái lên trên phải", sample: "我 (wǒ · tôi)" },
  { stroke: "亅", name: "Sổ móc (竖钩)", dir: "Sổ thẳng xuống rồi móc nhỏ sang trái", sample: "小 (xiǎo · nhỏ)" },
  { stroke: "┐", name: "Ngang gập (横折)", dir: "Ngang sang phải rồi gập thẳng xuống dưới", sample: "口 (kǒu · miệng)" },
];

// ==================== ENGLISH PHONICS MAGIC-E & DIGRAPHS ====================
const EN_MAGIC_E = [
  { short: "cap", shortIpa: "/kæp/", shortVi: "mũ lưỡi trai", long: "cape", longIpa: "/keɪp/", longVi: "áo choàng" },
  { short: "bit", shortIpa: "/bɪt/", shortVi: "một chút", long: "bite", longIpa: "/baɪt/", longVi: "cắn" },
  { short: "hop", shortIpa: "/hɒp/", shortVi: "nhảy lò cò", long: "hope", longIpa: "/hoʊp/", longVi: "hy vọng" },
  { short: "cut", shortIpa: "/kʌt/", shortVi: "cắt", long: "cute", longIpa: "/kjuːt/", longVi: "dễ thương" },
  { short: "pet", shortIpa: "/pet/", shortVi: "thú cưng", long: "Pete", longIpa: "/piːt/", longVi: "tên riêng Pete" },
];

const EN_DIGRAPHS = [
  { combo: "sh", ipa: "/ʃ/", tip: "Cong môi xì 'sh' (không rung)", word: "shop", vi: "cửa hàng" },
  { combo: "ch", ipa: "/tʃ/", tip: "Bật hơi mạnh 'ch'", word: "chair", vi: "cái ghế" },
  { combo: "th (vô)", ipa: "/θ/", tip: "Lưỡi giữa 2 răng thổi hơi nhẹ", word: "thank", vi: "cảm ơn" },
  { combo: "th (hữu)", ipa: "/ð/", tip: "Lưỡi giữa 2 răng rung họng", word: "mother", vi: "mẹ" },
  { combo: "ph", ipa: "/f/", tip: "Luôn đọc như chữ 'f'", word: "phone", vi: "điện thoại" },
  { combo: "ee / ea", ipa: "/iː/", tip: "Đọc âm 'i' kéo dài", word: "coffee", vi: "cà phê" },
  { combo: "oo", ipa: "/uː/ · /ʊ/", tip: "Đọc 'u dài' (food) hoặc 'u ngắn' (book)", word: "school", vi: "trường học" },
  { combo: "ng", ipa: "/ŋ/", tip: "Âm mũi 'ng' ở cuối âm tiết", word: "morning", vi: "buổi sáng" },
];

// ==================== GERMAN GOLDEN READING RULES ====================
const DE_READING_RULES = [
  { rule: "V → đọc /f/ · W → đọc /v/", tip: "Ngược hoàn toàn tiếng Anh! Vater đọc 'Pha-tơ', Wasser đọc 'Va-xơ'.", words: ["Vater", "Wasser", "vier", "Wetter"] },
  { rule: "J → đọc /j/ (d/i) · Z → đọc /ts/ (tx)", tip: "Ja đọc 'da/ia' (không đọc gia); Zeit đọc 'txai-t' sắc gọn.", words: ["Jahr", "jung", "Zeit", "Zug"] },
  { rule: "ei → 'ai' · ie → 'i dài' · eu/äu → 'oi'", tip: "Mẹo vàng: ei & ie luôn đọc theo chữ đứng sau; eu & äu luôn đọc là 'oi'.", words: ["mein", "lieben", "heute", "Häuser"] },
  { rule: "sp / st đầu từ → 'shp / sht' · sch → 'sh'", tip: "S đứng trước p/t ở đầu từ/gốc từ luôn uốn môi thành 'sh'.", words: ["sprechen", "Stadt", "Schule", "schön"] },
  { rule: "ch mềm [ç] vs ch khàn [x]", tip: "Sau i, e, ä, ö, ü đọc gió nhẹ (ich, nicht); sau a, o, u đọc sâu cổ họng (Buch, Nacht).", words: ["ich", "nicht", "Buch", "Nacht"] },
  { rule: "b / d / g cuối từ → đọc p / t / k", tip: "Quy tắc vô thanh cuối từ (Auslautverhärtung): Tag → Tak, Kind → Kint, ab → ap.", words: ["Tag", "Kind", "ab", "Freund"] },
];

export default function AlphabetCombinerLab({ lang }: AlphabetCombinerLabProps) {
  const [koInit, setKoInit] = useState(13); // ㅎ
  const [koVowel, setKoVowel] = useState(0); // ㅏ
  const [koBat, setKoBat] = useState(2); // ㄴ -> 한!

  if (lang === "ko") {
    const ini = KO_INITIALS[koInit];
    const vow = KO_VOWELS[koVowel];
    const bat = KO_BATCHIMS[koBat];
    const resultChar = combineHangul(ini.idx, vow.idx, bat.idx);
    const resultRom = `${ini.rom}${vow.rom}${bat.rom}`;

    return (
      <div className="space-y-5">
        {/* 3-Part Interactive Block Builder */}
        <div className="p-5 rounded-2xl bg-[#14161c] border border-[#3d5b8c] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Puzzle className="w-4 h-4 text-[#8ab4f8]" />
                Bộ ghép khối âm tiết Hangul 3 thành phần (Phụ âm đầu + Nguyên âm + Batchim)
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                Mỗi chữ Hàn là một khối vuông hoàn chỉnh. Chọn bất kỳ tổ hợp nào bên dưới để xem cách ghép và nghe phát âm tức thì!
              </p>
            </div>
            <button
              type="button"
              onClick={() => speakText(resultChar, "ko", 0.78)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> Nghe âm tiết {resultChar}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 p-4 rounded-xl bg-[#1c1f29] border border-[#2e313e]">
            <div className="text-center px-3 py-1.5 rounded-lg bg-[#14161c] border border-[#2a2d38]">
              <div className="text-[10px] text-zinc-400">Phụ âm đầu</div>
              <div className="text-xl font-extrabold text-white">{ini.ch}</div>
            </div>
            <span className="text-zinc-500 font-bold">+</span>
            <div className="text-center px-3 py-1.5 rounded-lg bg-[#14161c] border border-[#2a2d38]">
              <div className="text-[10px] text-zinc-400">Nguyên âm ({vow.dir})</div>
              <div className="text-xl font-extrabold text-emerald-400">{vow.ch}</div>
            </div>
            {bat.idx > 0 && (
              <>
                <span className="text-zinc-500 font-bold">+</span>
                <div className="text-center px-3 py-1.5 rounded-lg bg-[#14161c] border border-[#2a2d38]">
                  <div className="text-[10px] text-zinc-400">Batchim cuối</div>
                  <div className="text-xl font-extrabold text-amber-300">{bat.ch}</div>
                </div>
              </>
            )}
            <span className="text-zinc-500 font-bold">=</span>
            <button
              type="button"
              onClick={() => speakText(resultChar, "ko", 0.78)}
              className="px-5 py-2 rounded-2xl bg-[#3b66f5] text-white text-4xl font-extrabold cursor-pointer shadow-lg"
            >
              {resultChar}
            </button>
            <div className="text-left">
              <div className="text-sm font-mono font-bold text-[#8ab4f8]">[{resultRom}]</div>
              <div className="text-[11px] text-zinc-400">Bấm chữ lớn để nghe</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase text-zinc-400">1. Phụ âm đầu (14)</div>
              <div className="flex flex-wrap gap-1.5">
                {KO_INITIALS.map((c, idx) => (
                  <button
                    key={c.ch}
                    type="button"
                    onClick={() => {
                      setKoInit(idx);
                      speakText(combineHangul(c.idx, vow.idx, bat.idx), "ko", 0.78);
                    }}
                    className={`w-9 h-9 rounded-lg text-sm font-bold border cursor-pointer ${
                      koInit === idx
                        ? "bg-[#3b66f5] text-white border-[#6b90ff]"
                        : "bg-[#1c1f29] text-zinc-200 border-[#2e313e] hover:border-[#4b6cb7]"
                    }`}
                  >
                    {c.ch}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase text-zinc-400">2. Nguyên âm cơ bản (10)</div>
              <div className="flex flex-wrap gap-1.5">
                {KO_VOWELS.map((v, idx) => (
                  <button
                    key={v.ch}
                    type="button"
                    onClick={() => {
                      setKoVowel(idx);
                      speakText(combineHangul(ini.idx, v.idx, bat.idx), "ko", 0.78);
                    }}
                    className={`w-9 h-9 rounded-lg text-sm font-bold border cursor-pointer ${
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

            <div className="space-y-2">
              <div className="text-[11px] font-bold uppercase text-zinc-400">3. Phụ âm cuối Batchim (tùy chọn)</div>
              <div className="flex flex-wrap gap-1.5">
                {KO_BATCHIMS.map((b, idx) => (
                  <button
                    key={b.ch}
                    type="button"
                    onClick={() => {
                      setKoBat(idx);
                      speakText(combineHangul(ini.idx, vow.idx, b.idx), "ko", 0.78);
                    }}
                    className={`px-2.5 h-9 rounded-lg text-xs font-bold border cursor-pointer ${
                      koBat === idx
                        ? "bg-amber-600 text-white border-amber-400"
                        : "bg-[#1c1f29] text-zinc-200 border-[#2e313e] hover:border-[#4b6cb7]"
                    }`}
                  >
                    {b.ch}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full 14 x 10 Basic Hangul Syllable Matrix (140 syllables clickable!) */}
        <div className="p-5 rounded-2xl bg-[#14161c] border border-[#2a2d38] space-y-3">
          <div>
            <h4 className="text-sm font-bold text-white">
              Bảng 140 âm tiết Hangul nền tảng (14 Phụ âm × 10 Nguyên âm — bấm bất kỳ ô nào để nghe)
            </h4>
            <p className="text-xs text-zinc-400 mt-0.5">
              Đọc trôi chảy trọn bảng 140 âm tiết này là bạn đã đọc được hầu hết bảng hiệu và từ vựng sơ cấp tiếng Hàn!
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse min-w-[560px]">
              <thead>
                <tr>
                  <th className="p-1.5 text-[11px] font-bold text-zinc-400 border border-[#2a2d38] bg-[#1c1f29]">
                    P.âm \ N.âm
                  </th>
                  {KO_VOWELS.map((v) => (
                    <th key={v.ch} className="p-1.5 text-xs font-extrabold text-emerald-400 border border-[#2a2d38] bg-[#1c1f29]">
                      {v.ch}
                      <div className="text-[9px] font-mono text-zinc-400">{v.rom}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {KO_INITIALS.map((c) => (
                  <tr key={c.ch}>
                    <td className="p-1.5 text-xs font-extrabold text-[#8ab4f8] border border-[#2a2d38] bg-[#1c1f29]">
                      {c.ch} <span className="text-[9px] font-mono text-zinc-400">{c.rom || "∅"}</span>
                    </td>
                    {KO_VOWELS.map((v) => {
                      const syl = combineHangul(c.idx, v.idx, 0);
                      return (
                        <td key={v.ch} className="p-0.5 border border-[#2a2d38]">
                          <button
                            type="button"
                            onClick={() => speakText(syl, "ko", 0.8)}
                            className="w-full py-1.5 rounded hover:bg-[#3b66f5] hover:text-white text-sm font-bold text-zinc-100 cursor-pointer transition-colors"
                            title={`${syl} [${c.rom}${v.rom}]`}
                          >
                            {syl}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (lang === "zh") {
    return (
      <div className="space-y-5">
        {/* 4 Tones Comparison Matrix */}
        <div className="p-5 rounded-2xl bg-[#14161c] border border-[#3d5b8c] space-y-3.5">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Thực hành so sánh 4 Thanh điệu cùng một âm tiết (bấm từng chữ để nghe sự khác biệt!)
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Trong tiếng Trung, sai thanh điệu là đổi hoàn toàn nghĩa của từ (VD: 妈 mẹ ≠ 马 ngựa). Hãy nghe liên tiếp 4 thanh từ trái sang phải!
            </p>
          </div>
          <div className="space-y-2.5">
            {ZH_TONE_DRILLS.map((row) => (
              <div key={row.base} className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {row.tones.map((t, idx) => (
                  <button
                    key={t.py}
                    type="button"
                    onClick={() => speakText(t.hz, "zh", 0.78)}
                    className="p-3 rounded-xl bg-[#1c1f29] hover:bg-[#243451] border border-[#2e313e] hover:border-[#5b8def] text-left cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold text-[#8ab4f8]">
                      <span>Thanh {idx + 1}</span>
                      <Volume2 className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-2xl font-extrabold text-white">{t.hz}</span>
                      <span className="text-sm font-mono font-bold text-amber-300">{t.py}</span>
                    </div>
                    <div className="text-xs text-zinc-400 mt-0.5">{t.vi}</div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 8 Basic Hanzi Strokes */}
        <div className="p-5 rounded-2xl bg-[#14161c] border border-[#2a2d38] space-y-3">
          <div>
            <h4 className="text-sm font-bold text-white">
              8 Nét cơ bản tạo nên mọi chữ Hán (Quy tắc viết: Ngang trước sổ sau · Phẩy trước mác sau · Trên trước dưới sau · Trái trước phải sau)
            </h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {ZH_BASIC_STROKES.map((s) => (
              <div key={s.name} className="p-3.5 rounded-xl bg-[#1c1f29] border border-[#2e313e] space-y-1">
                <div className="text-3xl font-extrabold text-[#8ab4f8] leading-none">{s.stroke}</div>
                <div className="text-xs font-bold text-white pt-1">{s.name}</div>
                <div className="text-[11px] text-zinc-400">{s.dir}</div>
                <div className="text-[11px] font-semibold text-emerald-400">VD: {s.sample}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (lang === "en") {
    return (
      <div className="space-y-5">
        {/* Magic-E Short vs Long Vowels */}
        <div className="p-5 rounded-2xl bg-[#14161c] border border-[#3d5b8c] space-y-3.5">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Quy tắc ghép vần &quot;Magic-E&quot; (Nguyên âm ngắn → Nguyên âm dài)
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Khi thêm chữ &quot;e&quot; câm ở cuối từ 1 âm tiết, nguyên âm đứng trước thường đổi sang đọc đúng theo TÊN CHỮ CÁI trong bảng A–Z!
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {EN_MAGIC_E.map((p) => (
              <div key={p.short} className="p-3 rounded-xl bg-[#1c1f29] border border-[#2e313e] space-y-2">
                <button
                  type="button"
                  onClick={() => speakText(p.short, "en", 0.85)}
                  className="w-full p-2 rounded-lg bg-[#14161c] hover:bg-[#243451] text-left cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-white">
                    <span>{p.short}</span>
                    <Volume2 className="w-3.5 h-3.5 text-[#8ab4f8]" />
                  </div>
                  <div className="text-[11px] font-mono text-zinc-400">{p.shortIpa} · {p.shortVi}</div>
                </button>
                <div className="text-center text-[10px] font-bold text-amber-300">↓ + e câm ↓</div>
                <button
                  type="button"
                  onClick={() => speakText(p.long, "en", 0.85)}
                  className="w-full p-2 rounded-lg bg-[#14161c] hover:bg-[#243451] text-left cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
                    <span>{p.long}</span>
                    <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-[11px] font-mono text-zinc-400">{p.longIpa} · {p.longVi}</div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 8 Core English Digraphs */}
        <div className="p-5 rounded-2xl bg-[#14161c] border border-[#2a2d38] space-y-3">
          <h4 className="text-sm font-bold text-white">
            8 Tổ hợp 2 chữ cái (Digraphs) ghép thành 1 âm đặc trưng Tiếng Anh
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {EN_DIGRAPHS.map((d) => (
              <button
                key={d.combo}
                type="button"
                onClick={() => speakText(d.word, "en", 0.85)}
                className="p-3.5 rounded-xl bg-[#1c1f29] hover:bg-[#243451] border border-[#2e313e] text-left cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-extrabold text-[#8ab4f8] font-mono">{d.combo}</span>
                  <Volume2 className="w-3.5 h-3.5 text-zinc-400" />
                </div>
                <div className="text-xs font-mono text-amber-300">{d.ipa}</div>
                <div className="text-[11px] text-zinc-300 mt-1">{d.tip}</div>
                <div className="text-xs font-bold text-white mt-1.5">
                  VD: {d.word} <span className="font-normal text-zinc-400">({d.vi})</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // German Golden Reading Rules
  return (
    <div className="p-5 rounded-2xl bg-[#14161c] border border-[#3d5b8c] space-y-4">
      <div>
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          6 Quy tắc vàng đọc chuẩn 95% từ Tiếng Đức ngay từ ngày đầu
        </h3>
        <p className="text-xs text-zinc-400 mt-0.5">
          Khác với tiếng Anh, tiếng Đức viết sao đọc theo quy tắc chuẩn xác như vậy. Bấm vào bất kỳ từ ví dụ nào để nghe phát âm Đức chuẩn!
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {DE_READING_RULES.map((r) => (
          <div key={r.rule} className="p-4 rounded-xl bg-[#1c1f29] border border-[#2e313e] space-y-2.5">
            <div className="text-sm font-bold text-[#8ab4f8]">{r.rule}</div>
            <p className="text-xs text-zinc-300 leading-relaxed">{r.tip}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {r.words.map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => speakText(w, "de", 0.85)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#14161c] hover:bg-[#3b66f5] text-zinc-100 hover:text-white border border-[#2a2d38] text-xs font-semibold cursor-pointer transition-colors"
                >
                  <Volume2 className="w-3 h-3" /> {w}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
