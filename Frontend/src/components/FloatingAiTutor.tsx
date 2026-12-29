"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, X, Send, Volume2, Maximize2, MessageCircle } from "lucide-react";
import { api } from "@/lib/api";
import { loadCustomAiConfig } from "@/lib/aiConfig";
import { speakText } from "@/lib/speech";
import type { AiChatTurnDto, LanguageCode } from "@/lib/types";

interface Props {
  activeLanguage: LanguageCode;
  onOpenFullStudio: () => void;
  onStreakUpdated?: () => void;
}

interface MiniMsg {
  id: string;
  role: "user" | "assistant";
  text: string;
  vi?: string;
}

export default function FloatingAiTutor({
  activeLanguage,
  onOpenFullStudio,
  onStreakUpdated,
}: Props) {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<LanguageCode>(activeLanguage);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [msgs, setMsgs] = useState<MiniMsg[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Chào bạn! Mình là Gia sư AI DVocab 🤖",
      vi: "Hỏi nhanh nghĩa từ vựng (vd: 'tra từ resilient'), hỏi ngữ pháp, dịch câu hoặc trò chuyện ngay tại đây!",
    },
  ]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setLang(activeLanguage);
  }, [activeLanguage]);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs.length, open]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || sending) return;

    const history: AiChatTurnDto[] = msgs.slice(-6).map((m) => ({
      role: m.role,
      content: m.text,
    }));

    setMsgs((prev) => [...prev, { id: `u-${Date.now()}`, role: "user", text }]);
    setInput("");
    setSending(true);

    try {
      const cfg = loadCustomAiConfig();
      const res = await api.aiChat({
        languageCode: lang,
        mode: "quick_help",
        message: text,
        history,
        customProvider: cfg.apiKey.trim() ? cfg.provider : undefined,
        customApiKey: cfg.apiKey.trim() || undefined,
      });

      setMsgs((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: res.replyTarget || res.replyVi,
          vi: res.replyTarget ? res.replyVi : res.correctionVi,
        },
      ]);
      onStreakUpdated?.();
    } catch (err) {
      setMsgs((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          text: err instanceof Error ? `⚠️ ${err.message}` : "⚠️ Mất kết nối tạm thời, vui lòng thử lại.",
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="fixed bottom-16 right-5 z-50">
      {open ? (
        <div className="w-[340px] sm:w-[375px] h-[460px] rounded-2xl bg-[#1e1f24] border border-[#3d5b8c] shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="px-3.5 py-3 bg-[#243451] border-b border-[#3d5b8c] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#3b66f5] flex items-center justify-center text-white">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-white leading-tight">Gia sư AI DVocab</div>
                <div className="text-[10px] text-[#93b8fa]">Trò chuyện &amp; Hỏi đáp 24/7</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as LanguageCode)}
                className="px-1.5 py-1 rounded-md bg-[#141518] border border-[#3d5b8c] text-[10px] font-bold text-white"
              >
                <option value="en">EN</option>
                <option value="zh">ZH</option>
                <option value="ko">KO</option>
                <option value="de">DE</option>
              </select>
              <button
                type="button"
                title="Mở toàn màn hình AI Studio"
                onClick={() => {
                  setOpen(false);
                  onOpenFullStudio();
                }}
                className="p-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
            {msgs.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3 py-2 text-xs border space-y-1 ${
                    m.role === "user"
                      ? "bg-[#3b66f5] border-[#4c75ff] text-white"
                      : "bg-[#17181c] border-[#2c2e36] text-zinc-100"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="leading-relaxed whitespace-pre-wrap">{m.text}</span>
                    {m.role === "assistant" && m.id !== "welcome" && (
                      <button
                        type="button"
                        onClick={() => speakText(m.text, lang)}
                        className="p-1 rounded text-[#8ab4f8] hover:text-white shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  {m.vi && <div className="text-[11px] text-zinc-400 leading-snug">{m.vi}</div>}
                </div>
              </div>
            ))}
            {sending && <div className="text-[11px] text-[#8ab4f8] animate-pulse">AI đang trả lời...</div>}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="p-2.5 border-t border-[#2c2e36] bg-[#1a1b20] flex gap-1.5">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Hỏi AI hoặc tra từ nhanh..."
              className="flex-1 px-3 py-2 rounded-lg bg-[#141518] border border-[#2e3038] text-xs text-white outline-none focus:border-[#4b7bec]"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              className="px-3 py-2 rounded-lg bg-[#3b66f5] hover:bg-[#4c75ff] disabled:opacity-40 text-white cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          title="Trò chuyện nhanh với Gia sư AI DVocab"
          className="w-13 h-13 rounded-full bg-[#3b66f5] hover:bg-[#4c75ff] text-white shadow-xl shadow-blue-600/35 flex items-center justify-center transition-transform hover:scale-105 cursor-pointer border-2 border-[#7aa2f7]/50"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}
