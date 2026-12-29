"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bot,
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  Sparkles,
  RotateCcw,
  SlidersHorizontal,
  KeyRound,
  MessageSquare,
  Theater,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import FlagIcon from "@/components/FlagIcon";
import { api } from "@/lib/api";
import {
  loadCustomAiConfig,
  saveCustomAiConfig,
  type CustomAiConfig,
  type CustomAiProvider,
} from "@/lib/aiConfig";
import { getVoicePrefs, saveVoicePrefs, speakText, type VoicePrefs } from "@/lib/speech";
import {
  LANG_META,
  type AiChatTurnDto,
  type AiProviderStatusDto,
  type LanguageCode,
} from "@/lib/types";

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

const FREE_OPENINGS: Record<LanguageCode, { target: string; phonetic: string; vi: string; hints: string[] }> = {
  en: {
    target: "Hi! I'm your DVocab AI Tutor. We can chat freely in English about any topic, practice IELTS speaking, look up words, or fix your sentences!",
    phonetic: "/haɪ! aɪm jɔːr diː-voʊkæb eɪ-aɪ ˈtjuːtər. wiː kæn tʃæt ˈfriːli ɪn ˈɪŋɡlɪʃ!/",
    vi: "Xin chào! Mình là Gia sư AI của DVocab. Bạn có thể trò chuyện tự do bằng tiếng Anh, nhờ dịch & giải thích ngữ pháp, tra từ điển hoặc luyện nói IELTS ngay tại đây!",
    hints: ["Hello! How are you today? Let's talk about travel.", "tra từ resilient", "Lộ trình ôn IELTS 7.0 nên học thế nào?"],
  },
  zh: {
    target: "你好！我是你的 DVocab AI 汉语老师。你可以随时用中文自由聊天、查生词、练HSK口语或者让我帮你改句子！",
    phonetic: "Nǐ hǎo! Wǒ shì nǐ de DVocab AI Hànyǔ lǎoshī. Nǐ kěyǐ suíshí yòng Zhōngwén zìyóu liáotiān!",
    vi: "Xin chào! Mình là Gia sư AI Tiếng Trung của DVocab. Bạn có thể trò chuyện tiếng Trung tự do, tra từ HSK, luyện nói hoặc nhờ sửa câu bất kỳ lúc nào!",
    hints: ["你好！我今天想练习中文自由对话。", "tra từ 坚持", "Ôn thi HSK 4 nên tập trung phần nào?"],
  },
  ko: {
    target: "안녕하세요! 저는 DVocab AI 한국어 튜터예요. 자유롭게 한국어로 대화하거나 단어·문법 질문, TOPIK 연습을 함께 해요!",
    phonetic: "Annyeonghaseyo! Jeoneun DVocab AI Hangugeo tyuteoyeyo. Jayuropge daehwahaeyo!",
    vi: "Xin chào! Mình là Gia sư AI Tiếng Hàn của DVocab. Hãy trò chuyện tự do bằng tiếng Hàn, hỏi từ vựng – ngữ pháp hoặc luyện TOPIK cùng mình nhé!",
    hints: ["안녕하세요! 오늘 한국어로 자유롭게 이야기해요.", "tra từ 노력", "Mẹo viết TOPIK II câu 53–54?"],
  },
  de: {
    target: "Hallo! Ich bin dein DVocab AI Deutsch-Tutor. Lass uns frei auf Deutsch plaudern, Wörter nachschlagen oder für Goethe A1–C2 üben!",
    phonetic: "/ˈhalo! ɪç bɪn daɪ̯n diː-voʊkæb eɪ-aɪ dɔɪ̯tʃ-ˈtuːtoːɐ̯./",
    vi: "Xin chào! Mình là Gia sư AI Tiếng Đức của DVocab. Hãy trò chuyện tự do bằng tiếng Đức, tra từ vựng der/die/das hoặc luyện thi Goethe A1–C2 cùng nhau!",
    hints: ["Hallo! Lass uns heute frei auf Deutsch sprechen.", "tra từ Erfahrung", "Mẹo nhớ giống der/die/das & thi Goethe B1?"],
  },
};

interface ChatTurn {
  id: string;
  sender: "ai" | "user";
  text: string;
  phonetic?: string;
  vi?: string;
  correctionVi?: string;
  fluencyScore?: number;
  provider?: string;
  isRealLlm?: boolean;
}

export default function AiRoleplayStudio({ initialLanguage = "en", onStreakUpdated }: Props) {
  const [studioMode, setStudioMode] = useState<"free_tutor" | "roleplay">("free_tutor");
  const [lang, setLang] = useState<LanguageCode>(initialLanguage);
  const langScenarios = SCENARIOS.filter((s) => s.lang === lang);
  const [scenario, setScenario] = useState<ScenarioDef>(() => langScenarios[0] || SCENARIOS[0]);
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [hints, setHints] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [listeningMic, setListeningMic] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [voicePrefs, setVoicePrefs] = useState<VoicePrefs>(() => getVoicePrefs());
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [showAiKeyModal, setShowAiKeyModal] = useState(false);
  const [serverStatus, setServerStatus] = useState<AiProviderStatusDto | null>(null);
  const [customAi, setCustomAi] = useState<CustomAiConfig>(() => loadCustomAiConfig());
  const [keySavedBanner, setKeySavedBanner] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    api.getAiStatus().then(setServerStatus).catch(() => {});
  }, []);

  useEffect(() => {
    if (studioMode === "free_tutor") {
      startFreeChat(lang);
    } else {
      const first = SCENARIOS.find((s) => s.lang === lang) || SCENARIOS[0];
      startScenario(first);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, studioMode]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [turns.length]);

  function startFreeChat(code: LanguageCode) {
    const o = FREE_OPENINGS[code];
    setTurns([
      {
        id: `free-${code}-${Date.now()}`,
        sender: "ai",
        text: o.target,
        phonetic: o.phonetic,
        vi: o.vi,
      },
    ]);
    setHints(o.hints);
    setInput("");
  }

  function startScenario(sc: ScenarioDef) {
    setScenario(sc);
    setTurns([
      {
        id: `open-${sc.id}-${Date.now()}`,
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
    setVoicePrefs(saveVoicePrefs(patch));
  }

  function handleSaveAiConfig(e: React.FormEvent) {
    e.preventDefault();
    saveCustomAiConfig(customAi);
    setKeySavedBanner(
      customAi.apiKey.trim()
        ? `✅ Đã lưu khóa ${customAi.provider.toUpperCase()} trên trình duyệt! Mọi cuộc trò chuyện AI bây giờ dùng mô hình LLM thật.`
        : "Đã xóa khóa cá nhân — sử dụng cấu hình mặc định của máy chủ."
    );
    setTimeout(() => setKeySavedBanner(null), 4000);
  }

  function startVoiceInput() {
    if (typeof window === "undefined") return;
    const SR =
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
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

    const historyPayload: AiChatTurnDto[] = turns.slice(-8).map((t) => ({
      role: t.sender === "user" ? "user" : "assistant",
      content: t.text,
    }));

    const userTurn: ChatTurn = { id: `u-${Date.now()}`, sender: "user", text };
    setTurns((prev) => [...prev, userTurn]);
    if (!override) setInput("");
    setSending(true);

    try {
      const res = await api.aiChat({
        languageCode: lang,
        mode: studioMode,
        message: text,
        history: historyPayload,
        scenarioTitle: studioMode === "roleplay" ? scenario.title : undefined,
        levelTag: studioMode === "roleplay" ? scenario.level : undefined,
        customProvider: customAi.apiKey.trim() ? customAi.provider : undefined,
        customApiKey: customAi.apiKey.trim() || undefined,
      });

      setTurns((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: "ai",
          text: res.replyTarget,
          phonetic: res.replyPhonetic,
          vi: res.replyVi,
          correctionVi: res.correctionVi,
          fluencyScore: res.fluencyScore,
          provider: res.provider,
          isRealLlm: res.isRealLlm,
        },
      ]);
      if (res.suggestedReplies.length > 0) setHints(res.suggestedReplies);
      if (autoSpeak && res.replyTarget) speakText(res.replyTarget, lang);
      onStreakUpdated?.();
    } catch (err) {
      setTurns((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: "ai",
          text: "",
          vi: err instanceof Error ? `⚠️ ${err.message}` : "⚠️ Không thể kết nối AI lúc này, vui lòng thử gửi lại.",
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  const hasLiveLlm =
    Boolean(customAi.apiKey.trim()) ||
    Boolean(serverStatus?.hasServerGemini || serverStatus?.hasServerGroq || serverStatus?.hasServerOpenAi);

  const activeAiBadge = customAi.apiKey.trim()
    ? `🟢 ${customAi.provider.toUpperCase()} AI Trực tuyến`
    : serverStatus?.hasServerGemini || serverStatus?.hasServerGroq || serverStatus?.hasServerOpenAi
    ? `🟢 ${serverStatus.activeServerProvider}`
    : "🟡 Gia sư 21k Từ điển (Gắn Gemini Free để mở khóa LLM)";

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl font-bold text-[#7aa2f7] flex items-center gap-2.5">
              <Bot className="w-6 h-6 shrink-0" />
              Trò chuyện với AI &amp; Nhập vai Gia sư
            </h1>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                hasLiveLlm
                  ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-300"
                  : "bg-amber-500/15 border-amber-500/35 text-amber-200"
              }`}
            >
              {activeAiBadge}
            </span>
          </div>
          <p className="text-sm text-zinc-400 mt-1">
            Trò chuyện tự do 24/7, hỏi nghĩa từ vựng – ngữ pháp, sửa câu tự nhiên hoặc nhập vai tình huống bằng giọng nói cho cả 4 ngôn ngữ.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoSpeak((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
              autoSpeak
                ? "bg-[#243451] border-[#3d5b8c] text-[#93b8fa]"
                : "bg-[#1e1f24] border-[#2c2e36] text-zinc-400"
            }`}
          >
            {autoSpeak ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            {autoSpeak ? "Tự đọc AI: Bật" : "Tự đọc AI: Tắt"}
          </button>

          <button
            type="button"
            onClick={() => setShowVoiceSettings((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1e1f24] border border-[#2c2e36] hover:border-[#4b7bec] text-xs font-semibold text-zinc-200 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#8ab4f8]" /> Giọng đọc
          </button>

          <button
            type="button"
            onClick={() => setShowAiKeyModal((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#3b66f5] hover:bg-[#4c75ff] text-white text-xs font-bold cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5" /> Kết nối AI thật (Gemini Free)
          </button>
        </div>
      </div>

      {/* Connect Real AI Drawer (Gemini FREE / Groq FREE / OpenAI) */}
      {showAiKeyModal && (
        <form
          onSubmit={handleSaveAiConfig}
          className="p-4 sm:p-5 rounded-2xl bg-[#1a1b20] border border-[#3d5b8c] space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" /> Kết nối AI Mô hình Lớn thật (Gemini / Groq / OpenAI)
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                Dán khóa API miễn phí từ Google AI Studio (Gemini 2.0 Flash) hoặc Groq (Llama 3.3 70B) để trò chuyện tự do thông minh 100% có nhớ ngữ cảnh. Khóa chỉ lưu an toàn trên trình duyệt của bạn.
              </p>
            </div>
            <a
              href="https://aistudio.google.com/apikey"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[#8ab4f8] hover:underline font-semibold"
            >
              Lấy Gemini API Key miễn phí <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <select
              value={customAi.provider}
              onChange={(e) =>
                setCustomAi((c) => ({ ...c, provider: e.target.value as CustomAiProvider }))
              }
              className="sm:col-span-3 px-3 py-2 rounded-xl bg-[#141518] border border-[#2e3038] text-xs text-white"
            >
              <option value="gemini">Google Gemini (Miễn phí)</option>
              <option value="groq">Groq Llama 3.3 (Miễn phí)</option>
              <option value="openai">OpenAI GPT-4o-mini</option>
            </select>
            <input
              type="password"
              value={customAi.apiKey}
              onChange={(e) => setCustomAi((c) => ({ ...c, apiKey: e.target.value }))}
              placeholder="Dán API Key (vd: AIzaSy... hoặc gsk_... hoặc sk-...)"
              className="sm:col-span-7 px-3.5 py-2 rounded-xl bg-[#141518] border border-[#2e3038] text-xs text-white outline-none focus:border-[#4b7bec]"
            />
            <button
              type="submit"
              className="sm:col-span-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer"
            >
              Lưu &amp; Bật AI
            </button>
          </div>

          {keySavedBanner && (
            <div className="text-xs text-emerald-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" /> {keySavedBanner}
            </div>
          )}
        </form>
      )}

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

      {/* Mode Switch + 4 Languages */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center p-1 rounded-xl bg-[#1e1f24] border border-[#2c2e36]">
          <button
            type="button"
            onClick={() => setStudioMode("free_tutor")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              studioMode === "free_tutor" ? "bg-[#3b66f5] text-white" : "text-zinc-400 hover:text-white"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" /> Trò chuyện tự do với AI
          </button>
          <button
            type="button"
            onClick={() => setStudioMode("roleplay")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
              studioMode === "roleplay" ? "bg-[#3b66f5] text-white" : "text-zinc-400 hover:text-white"
            }`}
          >
            <Theater className="w-3.5 h-3.5" /> Nhập vai Tình huống (8 kịch bản)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(["en", "zh", "ko", "de"] as LanguageCode[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLang(code)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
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
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Sidebar: Either Free Chat Capabilities or Roleplay Scenarios */}
        <div className="lg:col-span-4 space-y-2.5">
          {studioMode === "free_tutor" ? (
            <div className="p-4 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] space-y-3">
              <div className="text-xs font-bold text-[#8ab4f8] uppercase tracking-wider">
                Chủ đề trò chuyện nhanh ({LANG_META[lang].name})
              </div>
              <div className="space-y-2">
                {[
                  { label: "🗣️ Luyện hội thoại đời sống tự do", prompt: lang === "zh" ? "你好！我们用中文聊聊今天的日常吧。" : lang === "ko" ? "안녕하세요! 오늘 일상 이야기를 나눠요." : lang === "de" ? "Hallo! Lass uns über unseren Alltag sprechen." : "Hi! Let's have a casual conversation about daily life." },
                  { label: "📖 Tra nhanh từ trong kho 21.300 từ", prompt: lang === "zh" ? "tra từ 坚持" : lang === "ko" ? "tra từ 노력" : lang === "de" ? "tra từ Erfahrung" : "tra từ resilient" },
                  { label: "🎯 Tư vấn ôn thi Chứng chỉ Quốc tế", prompt: lang === "zh" ? "Mình muốn ôn thi HSK 4 hiệu quả thì học sao?" : lang === "ko" ? "Lộ trình ôn TOPIK 3–4 nên tập trung gì?" : lang === "de" ? "Kinh nghiệm thi đỗ Goethe B1 nhanh nhất?" : "How should I prepare to reach IELTS 7.0?" },
                  { label: "✍️ Nhờ AI sửa câu & nâng band tự nhiên", prompt: lang === "zh" ? "我昨天去了图书馆学习三个小时，请帮我改得更自然。" : lang === "ko" ? "어제 도서관에서 3시간 공부했어요. 더 자연스럽게 고쳐 주세요." : lang === "de" ? "Gestern ich habe drei Stunden Deutsch gelernt. Bitte korrigiere das." : "Yesterday I go to library for study 3 hours. Can you fix this naturally?" },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSend(undefined, item.prompt)}
                    className="w-full text-left p-3 rounded-xl bg-[#17181c] hover:bg-[#243451] border border-[#2c2e36] hover:border-[#4b7bec] text-xs font-semibold text-zinc-200 hover:text-white transition-all cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed pt-1">
                💡 Bạn có thể gõ tiếng Việt, gõ ngoại ngữ hoặc bấm nút <strong>Nói (Mic)</strong> để đàm thoại trực tiếp.
              </p>
            </div>
          ) : (
            langScenarios.map((sc) => {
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
            })
          )}
        </div>

        {/* Right: Live AI Conversation Box */}
        <div className="lg:col-span-8 rounded-2xl bg-[#1e1f24] border border-[#2c2e36] overflow-hidden flex flex-col h-[570px]">
          <div className="p-4 border-b border-[#2c2e36] bg-[#1a1b20] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <FlagIcon code={lang} className="w-6 h-4 rounded-[2px]" />
              <div>
                <div className="font-bold text-white text-sm">
                  {studioMode === "free_tutor"
                    ? `Gia sư AI ${LANG_META[lang].name} · Trò chuyện tự do`
                    : scenario.title}
                </div>
                <div className="text-[11px] text-zinc-400">
                  {studioMode === "free_tutor"
                    ? "Nhớ ngữ cảnh hội thoại · Hỗ trợ Mic & Giọng đọc bản xứ"
                    : `Vai trò AI: ${scenario.role} · ${scenario.level}`}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                studioMode === "free_tutor" ? startFreeChat(lang) : startScenario(scenario)
              }
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#2a2c34] hover:bg-[#353844] text-xs text-zinc-200 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Cuộc trò chuyện mới
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {turns.map((t) => (
              <div
                key={t.id}
                className={`flex flex-col ${t.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl p-3.5 border space-y-1.5 ${
                    t.sender === "user"
                      ? "bg-[#243451] border-[#3d5b8c] text-white rounded-tr-sm"
                      : "bg-[#1a1b20] border-[#2c2e36] text-zinc-100 rounded-tl-sm"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-sm font-semibold leading-relaxed whitespace-pre-wrap">
                      {t.text}
                    </div>
                    {t.sender === "ai" && t.text && (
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
                  {t.vi && (
                    <div className="text-xs text-zinc-300 whitespace-pre-wrap leading-relaxed">
                      🇻🇳 {t.vi}
                    </div>
                  )}

                  {t.correctionVi && (
                    <div className="mt-2 pt-2 border-t border-[#2c2e36] space-y-1 text-xs">
                      <div className="flex items-center justify-between text-emerald-400 font-bold">
                        <span className="inline-flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          {t.provider || "DVocab AI Coach"}
                        </span>
                        {t.fluencyScore && <span>Độ tự nhiên: {t.fluencyScore}/100</span>}
                      </div>
                      <div className="text-zinc-300 leading-relaxed">{t.correctionVi}</div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {sending && (
              <div className="text-xs text-[#8ab4f8] animate-pulse px-2">
                🤖 Gia sư AI đang suy nghĩ câu trả lời...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggested Replies + Composer */}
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
                placeholder={`Nhắn tin tự do bằng tiếng Việt hoặc ${LANG_META[lang].name}...`}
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
