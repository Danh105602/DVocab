import type {
  AiChatResponse,
  AiChatTurnDto,
  AiProviderStatusDto,
  AnalyticsOverviewDto,
  ClaimQuestResponse,
  CompleteSessionResponse,
  DeckTopicsResponseDto,
  DictionaryEntryDto,
  EssayRubricResponse,
  ExamAttemptSummaryDto,
  ExamDetailDto,
  ExamResultDto,
  ExamSummaryDto,
  GradeTranslationResponse,
  GroupActionResultDto,
  GroupMessageDto,
  GroupQuizAnswerResultDto,
  LanguageDto,
  LiveBattleStartResponse,
  OAuthProviderStatusDto,
  PronunciationAssessResponse,
  ReadingPassageDto,
  ReadingRandomPackDto,
  ReadingTierDto,
  RoleplayTurnResponse,
  SmartVocabExtractResponse,
  SrsDashboardDto,
  SrsReviewResponse,
  StreakSummaryDto,
  StudyGroupDetailDto,
  StudyGroupSummaryDto,
  TranslationArticleDto,
  TranslationRandomPackDto,
  TranslationTierDto,
  TtsResponse,
  UserProfileDto,
  VocabularyDeckDetailDto,
  VocabularyDeckSummaryDto,
  VocabularyItemDto,
  WritingEvaluateResponse,
} from "./types";

function resolveApiBase(): string {
  const envUrl = (process.env.NEXT_PUBLIC_API_URL || "").trim();
  let raw = envUrl;
  if (!raw) {
    const isBrowserProd =
      typeof window !== "undefined" &&
      window.location.hostname !== "localhost" &&
      window.location.hostname !== "127.0.0.1";
    raw = isBrowserProd ? "https://dvocab-api.onrender.com" : "http://localhost:5080";
  }
  // Guard against Render's internal service hostname (e.g. "dvocab-api") lacking ".onrender.com"
  if (!/^https?:\/\//i.test(raw) && !raw.includes(".") && !raw.startsWith("localhost")) {
    raw = `${raw}.onrender.com`;
  }
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withScheme.replace(/\/+$/, "");
}

export const API_BASE = resolveApiBase();

function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("dvocab_token");
}

export function setAuthToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) localStorage.setItem("dvocab_token", token);
  else localStorage.removeItem("dvocab_token");
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getAuthToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(init?.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  let res: Response | null = null;
  let lastNetworkError: unknown = null;

  // Retry once on Render Free cold-start (502/503/504 or transient network failure)
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      res = await fetch(`${API_BASE}${path}`, {
        ...init,
        headers,
        cache: "no-store",
      });
      if (attempt === 0 && (res.status === 502 || res.status === 503 || res.status === 504)) {
        await new Promise((r) => setTimeout(r, 2000));
        continue;
      }
      break;
    } catch (err) {
      lastNetworkError = err;
      if (attempt === 0) {
        await new Promise((r) => setTimeout(r, 1500));
        continue;
      }
    }
  }

  if (!res) {
    throw new Error(
      `Không thể kết nối máy chủ API (${API_BASE}). Nếu web vừa ngủ đông trên Render Free, vui lòng đợi vài giây rồi thử lại.${
        lastNetworkError instanceof Error ? "" : ""
      }`
    );
  }

  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try {
      const err = await res.json();
      if (err?.message) msg = err.message;
    } catch {
      if (res.status === 502 || res.status === 503 || res.status === 504) {
        msg = "Máy chủ đang khởi động lại (Render Free). Vui lòng thử lại sau vài giây.";
      }
    }
    throw new Error(msg);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const api = {
  // Auth
  me: () => request<UserProfileDto>("/api/auth/me"),
  login: (emailOrUsername: string, password: string) =>
    request<{ token: string; user: UserProfileDto }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ emailOrUsername, password }),
    }),
  register: (payload: {
    username: string;
    email: string;
    password: string;
    displayName: string;
    activeLanguageCode: string;
  }) =>
    request<{ token: string; user: UserProfileDto }>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateProfile: (payload: {
    displayName?: string;
    activeLanguageCode?: string;
    dailyGoalXp?: number;
  }) =>
    request<UserProfileDto>("/api/auth/profile", {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  changePassword: (currentPassword: string, newPassword: string) =>
    request<{ message: string }>("/api/auth/change-password", {
      method: "POST",
      body: JSON.stringify({ currentPassword, newPassword }),
    }),
  getAuthProviders: () => request<OAuthProviderStatusDto[]>("/api/auth/providers"),
  getOAuthStartUrl: (provider: "google" | "facebook" | "github") => {
    const returnUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}${window.location.pathname}`
        : "http://localhost:3001/";
    return `${API_BASE}/api/auth/oauth/${provider}/start?returnUrl=${encodeURIComponent(returnUrl)}`;
  },

  // Vocabulary
  getLanguages: () => request<LanguageDto[]>("/api/vocabulary/languages"),
  getDecks: (params?: {
    language?: string;
    level?: string;
    category?: string;
    search?: string;
  }) => {
    const sp = new URLSearchParams();
    if (params?.language && params.language !== "all")
      sp.set("language", params.language);
    if (params?.level && params.level !== "all") sp.set("level", params.level);
    if (params?.category && params.category !== "all")
      sp.set("category", params.category);
    if (params?.search) sp.set("search", params.search);
    const qs = sp.toString();
    return request<VocabularyDeckSummaryDto[]>(
      `/api/vocabulary/decks${qs ? `?${qs}` : ""}`
    );
  },
  getDeckTopics: (deckId: string) =>
    request<DeckTopicsResponseDto>(`/api/vocabulary/decks/${deckId}/topics`),
  getDeckDetail: (
    deckId: string,
    page = 1,
    pageSize = 25,
    search?: string,
    topicId?: string | null
  ) => {
    const sp = new URLSearchParams({
      page: String(page),
      pageSize: String(pageSize),
    });
    if (search?.trim()) sp.set("search", search.trim());
    if (topicId?.trim()) sp.set("topicId", topicId.trim());
    return request<VocabularyDeckDetailDto>(
      `/api/vocabulary/decks/${deckId}?${sp.toString()}`
    );
  },
  createDeck: (payload: Record<string, unknown>) =>
    request<VocabularyDeckDetailDto>("/api/vocabulary/decks", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  addWordToDeck: (deckId: string, payload: Record<string, unknown>) =>
    request<VocabularyItemDto>(`/api/vocabulary/decks/${deckId}/items`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  cloneDeck: (deckId: string) =>
    request<VocabularyDeckDetailDto>(`/api/vocabulary/decks/${deckId}/clone`, {
      method: "POST",
    }),

  // SRS & Streak
  getSrs: (language?: string) =>
    request<SrsDashboardDto>(
      `/api/learning/srs${language && language !== "all" ? `?language=${language}` : ""}`
    ),
  submitSrsReview: (vocabularyItemId: string, quality: number) =>
    request<SrsReviewResponse>("/api/learning/srs/review", {
      method: "POST",
      body: JSON.stringify({ vocabularyItemId, quality }),
    }),
  completeSession: (payload: {
    deckId?: string | null;
    languageCode: string;
    mode: string;
    scorePercent: number;
    durationSeconds: number;
    itemsCount: number;
  }) =>
    request<CompleteSessionResponse>("/api/learning/session/complete", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getStreak: () => request<StreakSummaryDto>("/api/learning/streak"),
  buyFreeze: () =>
    request<{
      success: boolean;
      message: string;
      streakFreezes: number;
      gems: number;
    }>("/api/learning/streak/buy-freeze", { method: "POST" }),

  // Speech & AI
  tts: (text: string, languageCode: string, rate = 1.0) =>
    request<TtsResponse>("/api/speech/tts", {
      method: "POST",
      body: JSON.stringify({ text, languageCode, rate }),
    }),
  assessPronunciation: (payload: {
    targetText: string;
    languageCode: string;
    audioBase64?: string | null;
    spokenTranscriptFallback?: string | null;
  }) =>
    request<PronunciationAssessResponse>("/api/speech/assess", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  evaluateWriting: (payload: {
    languageCode: string;
    prompt: string;
    userText: string;
    targetWord?: string;
  }) =>
    request<WritingEvaluateResponse>("/api/ai/evaluate-writing", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  // Reading & Exams
  getReadingPassages: (language?: string) =>
    request<ReadingPassageDto[]>(
      `/api/reading${language && language !== "all" ? `?language=${language}` : ""}`
    ),
  getReadingTiers: (language: string) =>
    request<ReadingTierDto[]>(
      `/api/reading/tiers?language=${encodeURIComponent(language)}`
    ),
  getRandomReadingPack: (params: {
    language: string;
    level: string;
    count?: number;
    topic?: string;
    excludeIds?: string[];
  }) => {
    const sp = new URLSearchParams({
      language: params.language,
      level: params.level,
      count: String(params.count ?? 6),
    });
    if (params.topic && params.topic !== "all") sp.set("topic", params.topic);
    if (params.excludeIds && params.excludeIds.length > 0) {
      sp.set("excludeIds", params.excludeIds.slice(-150).join(","));
    }
    return request<ReadingRandomPackDto>(`/api/reading/random?${sp.toString()}`);
  },
  submitReading: (
    passageId: string,
    answers: Record<string, number>,
    durationSeconds: number
  ) =>
    request<{
      correctCount: number;
      totalQuestions: number;
      scorePercent: number;
      xpAwarded: number;
      streak: StreakSummaryDto;
    }>("/api/reading/submit", {
      method: "POST",
      body: JSON.stringify({ passageId, answers, durationSeconds }),
    }),

  getExams: (language?: string, level?: string) => {
    const sp = new URLSearchParams();
    if (language && language !== "all") sp.set("language", language);
    if (level && level !== "all") sp.set("level", level);
    const qs = sp.toString();
    return request<ExamSummaryDto[]>(`/api/exams${qs ? `?${qs}` : ""}`);
  },
  getExamDetail: (examId: string) =>
    request<ExamDetailDto>(`/api/exams/${examId}`),
  generateExam: (languageCode: string, levelTag: string, questionCount = 12) =>
    request<ExamDetailDto>("/api/exams/generate", {
      method: "POST",
      body: JSON.stringify({ languageCode, levelTag, questionCount }),
    }),
  getExamAttempts: () => request<ExamAttemptSummaryDto[]>("/api/exams/attempts"),
  submitExam: (
    examId: string,
    answers: Record<string, string>,
    durationSeconds: number
  ) =>
    request<ExamResultDto>(`/api/exams/${examId}/submit`, {
      method: "POST",
      body: JSON.stringify({ answers, durationSeconds }),
    }),

  // Study Groups
  getGroups: (language?: string) =>
    request<StudyGroupSummaryDto[]>(
      `/api/groups${language && language !== "all" ? `?language=${language}` : ""}`
    ),
  getGroupDetail: (groupId: string) =>
    request<StudyGroupDetailDto>(`/api/groups/${groupId}`),
  createGroup: (payload: {
    name: string;
    description: string;
    languageCode: string;
    targetLevel: string;
  }) =>
    request<StudyGroupDetailDto>("/api/groups", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  joinGroup: (groupId: string) =>
    request<StudyGroupDetailDto>(`/api/groups/${groupId}/join`, {
      method: "POST",
    }),
  leaveGroup: (groupId: string) =>
    request<{ left: boolean }>(`/api/groups/${groupId}/leave`, {
      method: "POST",
    }),
  joinGroupByCode: (inviteCode: string) =>
    request<StudyGroupDetailDto>(
      `/api/groups/join-code/${encodeURIComponent(inviteCode)}`,
      { method: "POST" }
    ),
  postGroupMessage: (
    groupId: string,
    content: string,
    sharedDeckId?: string
  ) =>
    request<GroupMessageDto>(`/api/groups/${groupId}/messages`, {
      method: "POST",
      body: JSON.stringify({ content, sharedDeckId }),
    }),
  shareDeckToGroup: (groupId: string, deckId: string) =>
    request<{ shared: boolean }>(`/api/groups/${groupId}/share-deck`, {
      method: "POST",
      body: JSON.stringify({ deckId }),
    }),
  groupCheckIn: (groupId: string) =>
    request<GroupActionResultDto>(`/api/groups/${groupId}/checkin`, {
      method: "POST",
    }),
  nudgeGroupMember: (groupId: string, targetUserId: string) =>
    request<GroupActionResultDto>(`/api/groups/${groupId}/nudge/${targetUserId}`, {
      method: "POST",
    }),
  completeGroupPomodoro: (groupId: string, minutes: number, topic: string) =>
    request<GroupActionResultDto>(`/api/groups/${groupId}/pomodoro-complete`, {
      method: "POST",
      body: JSON.stringify({ minutes, topic }),
    }),
  createGroupQuizChallenge: (groupId: string) =>
    request<GroupActionResultDto>(`/api/groups/${groupId}/quiz-challenge`, {
      method: "POST",
    }),
  answerGroupQuiz: (groupId: string, messageId: string, selectedIndex: number) =>
    request<GroupQuizAnswerResultDto>(`/api/groups/${groupId}/quiz-answer`, {
      method: "POST",
      body: JSON.stringify({ messageId, selectedIndex }),
    }),
  startGroupBattle: (groupId: string) =>
    request<LiveBattleStartResponse>(`/api/groups/${groupId}/battle/start`, {
      method: "POST",
    }),
  finishGroupBattle: (
    groupId: string,
    scorePoints: number,
    correctCount: number,
    totalQuestions: number
  ) =>
    request<GroupActionResultDto>(`/api/groups/${groupId}/battle/finish`, {
      method: "POST",
      body: JSON.stringify({ scorePoints, correctCount, totalQuestions }),
    }),

  // AI Studio, Analytics, Quests & Smart Import
  getAiStatus: () => request<AiProviderStatusDto>("/api/ai-studio/status"),
  aiChat: (payload: {
    languageCode: string;
    mode: "free_tutor" | "roleplay" | "quick_help";
    message: string;
    history?: AiChatTurnDto[];
    scenarioTitle?: string;
    levelTag?: string;
    customProvider?: string;
    customApiKey?: string;
  }) =>
    request<AiChatResponse>("/api/ai-studio/chat", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  roleplayReply: (payload: {
    languageCode: string;
    scenarioId: string;
    scenarioTitle: string;
    levelTag: string;
    userMessage: string;
    turnIndex: number;
  }) =>
    request<RoleplayTurnResponse>("/api/ai-studio/roleplay", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  gradeEssayRubric: (payload: {
    languageCode: string;
    examSystem: string;
    levelTag: string;
    promptTitle: string;
    essayText: string;
  }) =>
    request<EssayRubricResponse>("/api/ai-studio/grade-essay", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  extractVocabSmart: (payload: {
    languageCode: string;
    rawText: string;
    mode: "article" | "csv";
    createDeck: boolean;
    deckTitle?: string;
  }) =>
    request<SmartVocabExtractResponse>("/api/ai-studio/extract-vocab", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getAnalytics: () => request<AnalyticsOverviewDto>("/api/ai-studio/analytics"),
  claimQuest: (questId: string, rewardGems: number, rewardXp: number) =>
    request<ClaimQuestResponse>("/api/ai-studio/claim-quest", {
      method: "POST",
      body: JSON.stringify({ questId, rewardGems, rewardXp }),
    }),
  searchDictionary: (q: string, language: string = "all", limit = 30) => {
    const sp = new URLSearchParams();
    if (q.trim()) sp.set("q", q.trim());
    if (language && language !== "all") sp.set("language", language);
    sp.set("limit", String(limit));
    return request<DictionaryEntryDto[]>(`/api/vocabulary/dictionary?${sp.toString()}`);
  },
  gradeTranslation: (payload: {
    languageCode: string;
    direction: "vi_to_target" | "target_to_vi";
    sourceText: string;
    referenceText: string;
    userTranslation: string;
    alternativeReferences?: string[];
    grammarHint?: string;
  }) =>
    request<GradeTranslationResponse>("/api/ai-studio/grade-translation", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getTranslationTiers: (language: string) =>
    request<TranslationTierDto[]>(
      `/api/ai-studio/translation-tiers?language=${encodeURIComponent(language)}`
    ),
  getRandomTranslationPack: (params: {
    language: string;
    level: string;
    count?: number;
    topic?: string;
    excludeIds?: string[];
  }) => {
    const sp = new URLSearchParams({
      language: params.language,
      level: params.level,
      count: String(params.count ?? 10),
    });
    if (params.topic && params.topic !== "all") sp.set("topic", params.topic);
    if (params.excludeIds && params.excludeIds.length > 0) {
      sp.set("excludeIds", params.excludeIds.slice(-150).join(","));
    }
    return request<TranslationRandomPackDto>(`/api/ai-studio/translation-random?${sp.toString()}`);
  },
  getTranslationArticles: (params: {
    language: string;
    level?: string;
    random?: boolean;
    limit?: number;
  }) => {
    const sp = new URLSearchParams({ language: params.language });
    if (params.level && params.level !== "all") sp.set("level", params.level);
    if (params.random) sp.set("random", "true");
    if (params.limit) sp.set("limit", String(params.limit));
    return request<TranslationArticleDto[]>(`/api/ai-studio/translation-articles?${sp.toString()}`);
  },
};
