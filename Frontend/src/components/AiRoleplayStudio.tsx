"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Mic,
  MicOff,
  Send,
  Volume2,
  Sparkles,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import { api } from "@/lib/api";
import { getVoicePrefs, saveVoicePrefs, speakText, type VoicePrefs } from "@/lib/speech";
import { LANG_META, type LanguageCode } from "@/lib/types";

interface Props {
  initialLanguage?: LanguageCode;
  onStreakUpdated?: () => void;
}

interface ScenarioDef {
  id: string;
  lang: LanguageCode;
  title: string;
  level: string;
  role: string;
  openingTarget: string;
  openingPhonetic: string;
  openingVi: string;
  starterHints: string[];
}

const SCENARIOS: ScenarioDef[] = [
  {
    id: "en-interview",
    lang: "en",
    title: "Phỏng vấn Xin việc Quốc tế",
    level: "B2 · IELTS 6.5+",
    role: "Hiring Manager (London)",
    openingTarget: "Welcome! Thanks for joining today. Could you briefly introduce yourself and tell me why this role excites you?",
    openingPhonetic: "/ˈwelkəm! θæŋks fɔːr ˈdʒɔɪnɪŋ təˈdeɪ. kʊd juː ˈbriːfli ˌɪntrəˈdjuːs jɔːrˈself?/",
    openingVi: "Chào mừng bạn! Cảm ơn đã tham gia hôm nay. Bạn có thể giới thiệu ngắn gọn về bản thân và lý do hứng thú với vị trí này không?",
    starterHints: [
      "Hi! I'm a software developer with 2 years of experience building web apps.",
      "Thank you for having me. I really admire your team's product impact.",
      "I'm excited about this role because it matches my technical skills.",
    ],
  },
  {
    id: "en-hotel",
    lang: "en",
    title: "Nhận phòng Khách sạn & Yêu cầu Đặc biệt",
    level: "A2–B1",
    role: "Hotel Receptionist",
    openingTarget: "Good afternoon! Welcome to Grand Horizon Hotel. Do you have a reservation under your name?",
    openingPhonetic: "/ɡʊd ˌæftərˈnuːn! duː juː hæv ə ˌrezərˈveɪʃən ˈʌndər jɔːr neɪm?/",
    openingVi: "Chào buổi chiều! Chào mừng đến khách sạn Grand Horizon. Quý khách đã đặt phòng trước chưa ạ?",
    starterHints: [
      "Yes, I booked a double room for three nights under my name.",
      "Could I possibly get a quiet room on a higher floor?",
      "Is breakfast included in my reservation?",
    ],
  },
  {
    id: "zh-cafe",
    lang: "zh",
    title: "Gọi đồ uống tại Quán Trà sữa Bắc Kinh",
    level: "HSK 1–2",
    role: "Nhân viên Quán Trà (北京)",
    openingTarget: "你好，欢迎光临！请问您今天想喝点什么？我们的招牌是珍珠奶茶和热拿铁。",
    openingPhonetic: "Nǐ hǎo, huānyíng guānglín! Qǐngwèn nín jīntiān xiǎng hē diǎn shénme?",
    openingVi: "Xin chào, hoan nghênh quý khách! Hôm nay bạn muốn uống gì ạ? Món đặc trưng của quán là trà sữa trân châu và latte nóng.",
    starterHints: [
      "你好，我要一杯珍珠奶茶，少糖少冰。",
      "请问热拿铁多少钱一杯？",
      "我要中杯的，在这里喝。",
    ],
  },
  {
    id: "zh-business",
    lang: "zh",
    title: "Họp đối tác & Lên lịch công tác Thượng Hải",
    level: "HSK 4–5",
    role: "Quản lý Dự án (上海)",
    openingTarget: "您好！感谢您抽出时间参加今天的会议。关于下个月的合作方案，您有什么建议吗？",
    openingPhonetic: "Nín hǎo! Gǎnxiè nín chōuchū shíjiān cānjiā jīntiān de huìyì.",
    openingVi: "Xin chào! Cảm ơn anh/chị đã dành thời gian dự họp hôm nay. Về phương án hợp tác tháng tới, anh/chị có đề xuất gì không?",
    starterHints: [
      "我觉得这个方案很不错，我们可以先讨论时间表。",
      "关于预算部分，我想再确认一下细节。",
      "我们下周二上午再开一次会怎么样？",
    ],
  },
  {
    id: "ko-cafe",
    lang: "ko",
    title: "Gọi món tại Quán Cà phê Hongdae (Seoul)",
    level: "TOPIK 1–2",
    role: "Barista Seoul",
    openingTarget: "어서 오세요! 주문 도와드릴까요? 오늘 인기 메뉴는 아이스 바닐라 라떼예요.",
    openingPhonetic: "Eoseo oseyo! Jumun dowadeurilkkayo? Oneul ingi menyuneun aiseu banilla ratteyeyo.",
    openingVi: "Chào mừng quý khách! Tôi có thể giúp bạn gọi món không? Món bán chạy hôm nay là Vanilla Latte đá ạ.",
    starterHints: [
      "아이스 아메리카노 한 잔 주세요.",
      "바닐라 라떼는 얼마예요?",
      "여기서 마시고 갈게요. 카드로 결제할게요.",
    ],
  },
  {
    id: "ko-interview",
    lang: "ko",
    title: "Phỏng vấn Thực tập Công ty Hàn Quốc",
    level: "TOPIK 3–4",
    role: "Trưởng nhóm Nhân sự",
    openingTarget: "안녕하세요, 지원해 주셔서 감사합니다. 먼저 자기소개와 지원 동기를 말씀해 주시겠어요?",
    openingPhonetic: "Annyeonghaseyo, jiwonhae jusyeoseo gamsahamnida. Meonjeo jagisogaewa jiwon donggireul malsseumhae jusigesseoyo?",
    openingVi: "Xin chào, cảm ơn bạn đã ứng tuyển. Trước tiên bạn hãy giới thiệu bản thân và lý do ứng tuyển nhé?",
    starterHints: [
      "안녕하세요! 한국어와 IT 분야에 관심이 많은 지원자입니다.",
      "귀사의 혁신적인 프로젝트에 참여하고 싶어서 지원했습니다.",
      "팀원들과 소통하며 빠르게 배우는 것이 제 강점입니다.",
    ],
  },
  {
    id: "de-restaurant",
    lang: "de",
    title: "Đặt bàn & Gọi món tại Nhà hàng Berlin",
    level: "Goethe A1–A2",
    role: "Kellner (Berlin)",
    openingTarget: "Guten Abend! Herzlich willkommen. Haben Sie einen Tisch reserviert oder suchen Sie einen Platz für eine Person?",
    openingPhonetic: "/ˈɡuːtn̩ ˈaːbn̩t! ˈhɛʁtslɪç vɪlˈkɔmən. ˈhaːbn̩ ziː ˈaɪ̯nən tɪʃ ʁezɛʁˈviːɐ̯t?/",
    openingVi: "Chào buổi tối! Hoan nghênh quý khách. Bạn đã đặt bàn trước hay tìm chỗ cho một người ạ?",
    starterHints: [
      "Guten Abend! Ich hätte gern einen Tisch am Fenster, bitte.",
      "Könnte ich bitte die Speisekarte sehen?",
      "Ich nehme eine Suppe und ein Glas Mineralwasser.",
    ],
  },
  {
    id: "de-doctor",
    lang: "de",
    title: "Trao đổi Công việc & Lịch hẹn tại Đức",
    level: "Goethe B1–B2",
    role: "Teamleiter (München)",
    openingTarget: "Hallo! Schön, dass es heute klappt. Wie läuft das aktuelle Projekt und brauchen Sie Unterstützung?",
    openingPhonetic: "/ˈhalo! ʃøːn, das ɛs ˈhɔɪ̯tə klapt. viː lɔɪ̯ft das aktuˈɛlə pʁoˈjɛkt?/",
    openingVi: "Chào bạn! Rất vui vì hôm nay gặp được nhau. Dự án hiện tại tiến triển thế nào và bạn có cần hỗ trợ gì không?",
    starterHints: [
      "Das Projekt läuft gut, aber wir brauchen noch zwei Tage für den Test.",
      "Könnten wir den Termin auf Donnerstag verschieben?",
      "Vielen Dank für Ihre Hilfe, ich schicke heute Abend das Update.",
    ],
  },
];

interface ChatTurn {
  id: string;
  sender: "ai" | "user";
  text: string;
  phonetic?: string;
  vi?: string;
  naturalSuggestion?: string;
  feedbackVi?: string;
  fluencyScore?: number;
}

export default function AiRoleplayStudio({ initialLanguage = "en", onStreakUpdated }: Props) {
  const [lang, setLang] = useState<LanguageCode>(initialLanguage);
  const langScenarios = SCENARIOS.filter((s) => s.lang === lang);
  const [scenario, setScenario] = useState<ScenarioDef>(() => langScenarios[0] || SCENARIOS[0]);
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [hints, setHints] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [listeningMic, setListeningMic] = useState(false);
  const [voicePrefs, setVoicePrefs] = useState<VoicePrefs>(() => getVoicePrefs());
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const first = SCENARIOS.find((s) => s.lang === lang) || SCENARIOS[0];
    startScenario(first);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [turns.length]);

  function startScenario(sc: ScenarioDef) {
    setScenario(sc);
    setTurns([
      {
        id: `open-${sc.id}`,
        sender: "ai",
        text: sc.openingTarget,
        phonetic: sc.openingPhonetic,
        vi: sc.openingVi,
      },
    ]);
    setHints(sc.starterHints);
    setInput("");
  }

  function updateVoice(patch: Partial<VoicePrefs>) {
    const next = saveVoicePrefs(patch);
    setVoicePrefs(next);
  }

  function startVoiceInput() {
    if (typeof window === "undefined") return;
    const SR = (window as unknown as Record<string, unknown>).SpeechRecognition ||
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition;
    if (!SR) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rec = new (SR as any)();
    rec.lang = lang === "en" ? voicePrefs.englishAccent : LANG_META[lang].bcp47;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    setListeningMic(true);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (e: any) => {
      const transcript = e.results?.[0]?.[0]?.transcript || "";
      if (transcript) {
        setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
      setListeningMic(false);
    };
    rec.onerror = () => setListeningMic(false);
    rec.onend = () => setListeningMic(false);
    rec.start();
  }

  async function handleSend(e?: React.FormEvent, override?: string) {
    if (e) e.preventDefault();
    const text = (override ?? input).trim();
    if (!text || sending) return;

    const userTurn: ChatTurn = { id: `u-${Date.now()}`, sender: "user", text };
    setTurns((prev) => [...prev, userTurn]);
    if (!override) setInput("");
    setSending(true);

    try {
      const res = await api.roleplayReply({
        languageCode: lang,
        scenarioId: scenario.id,
        scenarioTitle: scenario.title,
        levelTag: scenario.level,
        userMessage: text,
        turnIndex: turns.filter((t) => t.sender === "user").length,
      });

      setTurns((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: res.aiReplyTarget,
          phonetic: res.aiReplyPhonetic,
          vi: res.aiReplyVi,
          naturalSuggestion: res.naturalSuggestion,
          feedbackVi: res.feedbackVi,
          fluencyScore: res.fluencyScore,
        },
      ]);
      if (res.suggestedNextReplies.length > 0) setHints(res.suggestedNextReplies);
      speakText(res.aiReplyTarget, lang);
      onStreakUpdated?.();
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#7aa2f7] flex items-center gap-2.5">
            <Bot className="w-6 h-6 shrink-0" />
            Phòng Hội thoại Nhập vai AI (Roleplay Speaking Studio)
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Luyện nói tình huống đời thực theo 4 ngôn ngữ — bật Mic nói trực tiếp, AI đáp lại bằng giọng bản xứ &amp; sửa câu tự nhiên ngay lập tức.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowVoiceSettings((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b7bec] text-xs font-semibold text-zinc-200 cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#8ab4f8]" /> Cài đặt giọng đọc Neural
        </button>
      </div>

      {/* Neural Voice Preferences Bar */}
      {showVoiceSettings && (
        <div className="p-4 rounded-xl bg-[#1a1b20] border border-[#3d5b8c] flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-zinc-400">Giọng Anh:</span>
            {(["en-US", "en-GB"] as const).map((acc) => (
              <button
                key={acc}
                type="button"
                onClick={() => updateVoice({ englishAccent: acc })}
                className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                  voicePrefs.englishAccent === acc ? "bg-[#3b66f5] text-white" : "bg-[#2a2c34] text-zinc-300"
                }`}
              >
                {acc === "en-US" ? "Anh – Mỹ (US)" : "Anh – Anh (UK)"}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-zinc-400">Giọng đọc:</span>
            {(["auto", "female", "male"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => updateVoice({ voiceGender: g })}
                className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                  voicePrefs.voiceGender === g ? "bg-[#3b66f5] text-white" : "bg-[#2a2c34] text-zinc-300"
                }`}
              >
                {g === "auto" ? "Tự động" : g === "female" ? "Giọng Nữ" : "Giọng Nam"}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-zinc-400">Tốc độ:</span>
            {[0.8, 0.95, 1.1].map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => updateVoice({ defaultRate: spd })}
                className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer ${
                  Math.abs(voicePrefs.defaultRate - spd) < 0.05
                    ? "bg-[#3b66f5] text-white"
                    : "bg-[#2a2c34] text-zinc-300"
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Language Selector */}
      <div className="flex flex-wrap items-center gap-2">
        {(["en", "zh", "ko", "de"] as LanguageCode[]).map((code) => (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
              lang === code
                ? "bg-[#243451] border-[#4b7bec] text-white"
                : "bg-[#1e1f24] border-[#2c2e36] text-zinc-300 hover:border-[#4b6cb7]"
            }`}
          >
            <FlagIcon code={code} className="w-5 h-3.5 rounded-[2px]" />
            <span>{LANG_META[code].name}</span>
          </button>
        ))}
      </div>

      {/* Main Grid: Scenario Picker + Live Dialogue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-4 space-y-2.5">
          {langScenarios.map((sc) => {
            const active = sc.id === scenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => startScenario(sc)}
                className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                  active
                    ? "bg-[#243451] border-[#4b7bec]"
                    : "bg-[#1e1f24] border-[#2c2e36] hover:border-[#4b6cb7]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded bg-[#141518] text-[#93b8fa] text-[10px] font-bold">
                    {sc.level}
                  </span>
                  <span className="text-[11px] text-zinc-400">{sc.role}</span>
                </div>
                <div className="font-bold text-white text-sm">{sc.title}</div>
                <div className="text-xs text-zinc-400 line-clamp-2">{sc.openingVi}</div>
              </button>
            );
          })}
        </div>

        {/* Conversation Box */}
        <div className="lg:col-span-8 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] overflow-hidden flex flex-col h-[560px]">
          <div className="p-4 border-b border-[#2c2e36] bg-[#1a1b20] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <FlagIcon code={lang} className="w-6 h-4 rounded-[2px]" />
              <div>
                <div className="font-bold text-white text-sm">{scenario.title}</div>
                <div className="text-[11px] text-zinc-400">
                  Vai trò AI: <strong className="text-[#8ab4f8]">{scenario.role}</strong> · {scenario.level}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => startScenario(scenario)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#2a2c34] hover:bg-[#353844] text-xs text-zinc-200 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Bắt đầu lại
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {turns.map((t) => (
              <div
                key={t.id}
                className={`flex flex-col ${t.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[86%] rounded-2xl p-3.5 border space-y-1.5 ${
                    t.sender === "user"
                      ? "bg-[#243451] border-[#3d5b8c] text-white rounded-tr-sm"
                      : "bg-[#1a1b20] border-[#2c2e36] text-zinc-100 rounded-tl-sm"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-sm font-semibold leading-relaxed">{t.text}</div>
                    {t.sender === "ai" && (
                      <button
                        type="button"
                        onClick={() => speakText(t.text, lang)}
                        className="p-1.5 rounded-lg bg-[#243451] hover:bg-[#3b66f5] text-[#93b8fa] hover:text-white shrink-0 cursor-pointer"
                        title="Nghe lại giọng bản xứ"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  {t.phonetic && <div className="text-xs font-mono text-[#8ab4f8]">{t.phonetic}</div>}
                  {t.vi && <div className="text-xs text-zinc-400">🇻🇳 {t.vi}</div>}

                  {t.feedbackVi && (
                    <div className="mt-2 pt-2 border-t border-[#2c2e36] space-y-1 text-xs">
                      <div className="flex items-center justify-between text-emerald-400 font-bold">
                        <span className="inline-flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5" /> Nhận xét AI Coach
                        </span>
                        {t.fluencyScore && <span>Độ tự nhiên: {t.fluencyScore}/100</span>}
                      </div>
                      <div className="text-zinc-300">{t.feedbackVi}</div>
                      {t.naturalSuggestion && (
                        <div className="p-2 rounded-lg bg-[#141518] text-[#93b8fa] text-[11px]">
                          💡 {t.naturalSuggestion}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Suggested Next Replies + Composer */}
          <div className="p-3 border-t border-[#2c2e36] bg-[#1a1b20] space-y-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {hints.map((h, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSend(undefined, h)}
                  className="px-2.5 py-1 rounded-full bg-[#1e1f24] hover:bg-[#243451] border border-[#2c2e36] text-[11px] text-zinc-300 hover:text-white whitespace-nowrap cursor-pointer"
                >
                  💬 {h}
                </button>
              ))}
            </div>
            <form onSubmit={handleSend} className="flex gap-2">
              <button
                type="button"
                onClick={startVoiceInput}
                title="Bật Mic nói trực tiếp"
                className={`px-3 py-2.5 rounded-xl border cursor-pointer flex items-center gap-1 text-xs font-bold ${
                  listeningMic
                    ? "bg-rose-600 border-rose-500 text-white animate-pulse"
                    : "bg-[#2a2c34] border-[#3a3d48] text-zinc-200 hover:bg-[#3b66f5] hover:text-white"
                }`}
              >
                {listeningMic ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                {listeningMic ? "Đang nghe..." : "Nói"}
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Nhập hoặc bấm Mic nói bằng ${LANG_META[lang].name}...`}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#141518] border border-[#2e3038] text-sm text-white outline-none focus:border-[#4b7bec]"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                className="px-4 py-2.5 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] disabled:opacity-40 text-white text-xs font-bold cursor-pointer inline-flex items-center gap-1.5"
              >
                <Send className="w-4 h-4" /> {sending ? "..." : "Gửi"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
