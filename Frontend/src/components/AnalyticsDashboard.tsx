"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  Award,
  Bot,
  BookMarked,
  AlertCircle,
  Sparkles,
  Flame,
  Clock,
  CheckCircle2,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import { api } from "@/lib/api";
import { loadMistakes } from "@/lib/mistakes";
import { LANG_META, type AnalyticsOverviewDto, type LanguageCode } from "@/lib/types";

interface Props {
  activeLanguage?: LanguageCode;
  onNavigate: (section: "roleplay" | "grammar" | "mistakes" | "exams" | "store") => void;
}

const HEAT_COLORS = [
  "bg-[#24262d]",
  "bg-blue-950 border border-blue-800/60",
  "bg-blue-700/80",
  "bg-[#3b66f5]",
  "bg-emerald-400",
];

export default function AnalyticsDashboard({ activeLanguage, onNavigate }: Props) {
  const [data, setData] = useState<AnalyticsOverviewDto | null>(null);
  const [mistakeCount, setMistakeCount] = useState(0);

  useEffect(() => {
    api.getAnalytics().then(setData).catch(() => {});
    setMistakeCount(loadMistakes().length);
  }, []);

  if (!data) {
    return (
      <div className="p-6 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] text-xs text-zinc-400">
        Đang tải biểu đồ phân tích kỹ năng &amp; lịch nhiệt Streak...
      </div>
    );
  }

  // Compute SVG Radar Polygon points (center 110, 110, radius 75)
  const cx = 110;
  const cy = 110;
  const r = 74;
  const { listening, speaking, reading, writing } = data.skillRadar;
  const pTop = `${cx},${cy - (r * listening) / 100}`;
  const pRight = `${cx + (r * speaking) / 100},${cy}`;
  const pBottom = `${cx},${cy + (r * reading) / 100}`;
  const pLeft = `${cx - (r * writing) / 100},${cy}`;

  return (
    <div className="space-y-5">
      {/* Quick Studio Shortcuts */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => onNavigate("roleplay")}
          className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b7bec] text-left transition-all cursor-pointer group"
        >
          <Bot className="w-5 h-5 text-[#8ab4f8] mb-2" />
          <div className="font-bold text-white text-sm group-hover:text-[#93b8fa]">AI Hội thoại Nhập vai</div>
          <div className="text-[11px] text-zinc-400 mt-0.5">
            {activeLanguage ? `Luyện nói tình huống ${LANG_META[activeLanguage].name}` : "Luyện nói tình huống 4 ngôn ngữ"}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("grammar")}
          className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b7bec] text-left transition-all cursor-pointer group"
        >
          <BookMarked className="w-5 h-5 text-emerald-400 mb-2" />
          <div className="font-bold text-white text-sm group-hover:text-[#93b8fa]">Thư viện Ngữ pháp</div>
          <div className="text-[11px] text-zinc-400 mt-0.5">
            {activeLanguage ? `Chuyên đề ngữ pháp chuẩn ${LANG_META[activeLanguage].name}` : "Chủ điểm chuẩn A1→C2 / HSK / TOPIK"}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("mistakes")}
          className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b7bec] text-left transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <AlertCircle className="w-5 h-5 text-amber-400" />
            {mistakeCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold">
                {mistakeCount} câu
              </span>
            )}
          </div>
          <div className="font-bold text-white text-sm group-hover:text-[#93b8fa]">Sổ tay Lỗi sai</div>
          <div className="text-[11px] text-zinc-400 mt-0.5">Ôn kỹ các câu sai trước ngày thi</div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("store")}
          className="p-4 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b7bec] text-left transition-all cursor-pointer group"
        >
          <Sparkles className="w-5 h-5 text-cyan-400 mb-2" />
          <div className="font-bold text-white text-sm group-hover:text-[#93b8fa]">Nhiệm vụ &amp; Huy hiệu</div>
          <div className="text-[11px] text-zinc-400 mt-0.5">Nhận Gems mở khóa khung Avatar</div>
        </button>
      </div>

      {/* Heatmap + 4-Skill Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 16-week Streak Heatmap */}
        <div className="lg:col-span-7 p-5 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-400" /> Bản đồ nhiệt Chuyên cần (16 tuần gần nhất)
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                Tổng {data.totalStudyMinutes} phút học · {data.totalSessions} phiên luyện tập · {data.passedExamsCount} đề thi đạt chuẩn
              </p>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-zinc-400">
              <span>Ít</span>
              {HEAT_COLORS.map((cls, i) => (
                <span key={i} className={`w-3 h-3 rounded-[3px] ${cls}`} />
              ))}
              <span>Nhiều</span>
            </div>
          </div>

          <div className="grid grid-flow-col grid-rows-7 gap-1.5 overflow-x-auto pb-1">
            {data.heatmap.map((d) => (
              <div
                key={d.date}
                title={`${d.date}: ${d.xp} XP · ${d.minutes} phút`}
                className={`w-3.5 h-3.5 rounded-[3px] transition-transform hover:scale-125 ${
                  HEAT_COLORS[Math.min(4, Math.max(0, d.intensity))]
                }`}
              />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-1 text-xs">
            <div className="p-2.5 rounded-xl bg-[#141518] border border-[#2c2e36] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#8ab4f8]" />
              <div>
                <div className="font-bold text-white">{data.totalStudyMinutes} phút</div>
                <div className="text-[10px] text-zinc-400">Thời gian tích lũy</div>
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#141518] border border-[#2c2e36] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <div>
                <div className="font-bold text-white">{data.masteredWordsCount} từ</div>
                <div className="text-[10px] text-zinc-400">Đã thuộc sâu SRS</div>
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#141518] border border-[#2c2e36] flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <div>
                <div className="font-bold text-white">{data.passedExamsCount} đề</div>
                <div className="text-[10px] text-zinc-400">Thi thử đạt chuẩn</div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Skill Radar Chart */}
        <div className="lg:col-span-5 p-5 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] flex flex-col items-center justify-between">
          <div className="w-full">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#8ab4f8]" /> Biểu đồ Radar 4 Kỹ năng
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">Phân tích điểm mạnh &amp; kỹ năng cần bổ sung</p>
          </div>

          <svg viewBox="0 0 220 220" className="w-48 h-48 my-1">
            {[0.33, 0.66, 1].map((scale, i) => (
              <polygon
                key={i}
                points={`${cx},${cy - r * scale} ${cx + r * scale},${cy} ${cx},${cy + r * scale} ${cx - r * scale},${cy}`}
                fill="none"
                stroke="#323542"
                strokeWidth="1"
              />
            ))}
            <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} stroke="#323542" strokeWidth="1" />
            <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke="#323542" strokeWidth="1" />
            <polygon
              points={`${pTop} ${pRight} ${pBottom} ${pLeft}`}
              fill="rgba(59, 102, 245, 0.32)"
              stroke="#7aa2f7"
              strokeWidth="2.2"
            />
            <text x={cx} y={20} textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700">
              Nghe ({listening}%)
            </text>
            <text x={208} y={cy + 4} textAnchor="end" fill="#cbd5e1" fontSize="11" fontWeight="700">
              Nói ({speaking}%)
            </text>
            <text x={cx} y={210} textAnchor="middle" fill="#cbd5e1" fontSize="11" fontWeight="700">
              Đọc ({reading}%)
            </text>
            <text x={12} y={cy + 4} textAnchor="start" fill="#cbd5e1" fontSize="11" fontWeight="700">
              Viết ({writing}%)
            </text>
          </svg>
        </div>
      </div>

      {/* Certification Band Predictor */}
      {(() => {
        const visibleCerts = activeLanguage
          ? data.certEstimates.filter((c) => c.languageCode === activeLanguage)
          : data.certEstimates;
        if (visibleCerts.length === 0) return null;
        return (
          <div className="p-5 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                {activeLanguage
                  ? `Dự đoán Trình độ Chứng chỉ ${LANG_META[activeLanguage].name}`
                  : "Dự đoán Trình độ Chứng chỉ Quốc tế"}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate("exams")}
                className="text-xs text-[#8ab4f8] hover:underline font-semibold cursor-pointer"
              >
                Vào Phòng thi nâng hạng →
              </button>
            </div>

            <div className={`grid grid-cols-1 ${visibleCerts.length > 1 ? "sm:grid-cols-2 lg:grid-cols-4" : ""} gap-3`}>
              {visibleCerts.map((c) => (
                <div key={c.languageCode} className="p-3.5 rounded-xl bg-[#1a1b20] border border-[#2c2e36] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <FlagIcon code={c.languageCode} className="w-5 h-3.5 rounded-[2px]" />
                      <span className="text-xs font-bold text-white">{c.certName}</span>
                    </div>
                  </div>
                  <div className="text-base font-extrabold text-[#7aa2f7]">{c.estimatedTier}</div>
                  <div className="h-1.5 w-full rounded-full bg-[#141518] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#3b66f5] to-emerald-400"
                      style={{ width: `${c.readinessPercent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span>Sẵn sàng: {c.readinessPercent}%</span>
                    <span>{c.avgExamScore > 0 ? `TB thi: ${c.avgExamScore}%` : `${c.masteredWords} từ thuộc`}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
