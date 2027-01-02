export type LanguageCode = "en" | "ko" | "zh" | "de";

export interface LanguageDto {
  code: LanguageCode;
  name: string;
  nativeName: string;
  bcp47: string;
  flagCode: string;
  defaultAzureVoice: string;
  proficiencySystem: string;
  accentColor: string;
  deckCount: number;
  wordCount: number;
}

export interface UserProfileDto {
  id: string;
  username: string;
  email: string;
  displayName: string;
  avatarColor: string;
  avatarUrl?: string | null;
  authProvider: "local" | "google" | "facebook" | "github" | string;
  isGuestDemo: boolean;
  activeLanguageCode: LanguageCode;
  totalXp: number;
  level: number;
  currentStreak: number;
  longestStreak: number;
  streakFreezes: number;
  gems: number;
  dailyGoalXp: number;
  todayXp: number;
  studiedToday: boolean;
}

export interface OAuthProviderStatusDto {
  provider: "google" | "facebook" | "github";
  displayName: string;
  configured: boolean;
  callbackPath: string;
}

export interface VocabExampleDto {
  sentence: string;
  reading: string;
  translationVi: string;
}

export interface LanguageMetaDto {
  wordFamily?: string[];
  collocations?: string[];
  synonyms?: string[];
  antonyms?: string[];
  irregularForms?: string;
  hanja?: string;
  politenessFormal?: string;
  politenessPolite?: string;
  politenessCasual?: string;
  honorific?: string;
  stem?: string;
  traditional?: string;
  hanViet?: string;
  tones?: string;
  radical?: string;
  strokeCount?: number;
  measureWord?: string;
  strokeOrder?: string;
  writingRule?: string;
  article?: string;
  plural?: string;
  verbPrasens?: string;
  verbPrateritum?: string;
  verbPerfekt?: string;
  caseGov?: string;
}

export interface VocabularyItemDto {
  id: string;
  deckId: string;
  word: string;
  secondaryScript?: string | null;
  phonetic: string;
  partOfSpeech: string;
  levelTag: string;
  meaningVi: string;
  meaningTarget?: string | null;
  hanVietOrRoot?: string | null;
  mnemonic?: string | null;
  audioUrl?: string | null;
  examples: VocabExampleDto[];
  meta: LanguageMetaDto;
  masteryState: "New" | "Learning" | "Reviewing" | "Mastered";
  nextReviewAtUtc?: string | null;
  repetitions: number;
}

export interface VocabularyDeckSummaryDto {
  id: string;
  title: string;
  description: string;
  languageCode: LanguageCode;
  category: string;
  levelTag: string;
  visibility: string;
  tags: string[];
  authorName: string;
  coverColor: string;
  wordCount: number;
  masteredCount: number;
  dueCount: number;
  cloneCount: number;
  createdAtUtc: string;
}

export interface VocabularyDeckDetailDto {
  summary: VocabularyDeckSummaryDto;
  items: VocabularyItemDto[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  activeTopicId?: string | null;
  activeTopicTitle?: string | null;
}

export interface DeckTopicSummaryDto {
  topicId: string;
  orderIndex: number;
  title: string;
  badge: string;
  wordCount: number;
  masteredCount: number;
  sampleWords: string[];
}

export interface DeckTopicsResponseDto {
  deck: VocabularyDeckSummaryDto;
  topics: DeckTopicSummaryDto[];
}

export interface SrsQueueItemDto {
  item: VocabularyItemDto;
  deckTitle: string;
  languageCode: LanguageCode;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReviewAtUtc: string;
}

export interface SrsForecastDayDto {
  date: string;
  dueCount: number;
}

export interface SrsDashboardDto {
  dueNowCount: number;
  learningCount: number;
  reviewingCount: number;
  masteredCount: number;
  dueItems: SrsQueueItemDto[];
  next7DaysForecast: SrsForecastDayDto[];
}

export interface DailyActivityDto {
  date: string;
  xpEarned: number;
  wordsReviewed: number;
  minutesStudied: number;
  usedStreakFreeze: boolean;
}

export interface StreakSummaryDto {
  currentStreak: number;
  longestStreak: number;
  streakFreezes: number;
  gems: number;
  todayXp: number;
  dailyGoalXp: number;
  goalReachedToday: boolean;
  streakExtendedNow: boolean;
  last14Days: DailyActivityDto[];
}

export interface SrsReviewResponse {
  vocabularyItemId: string;
  masteryState: string;
  nextIntervalDays: number;
  easeFactor: number;
  nextReviewAtUtc: string;
  xpAwarded: number;
  streak: StreakSummaryDto;
}

export interface CompleteSessionResponse {
  xpAwarded: number;
  gemsAwarded: number;
  newTotalXp: number;
  newLevel: number;
  streak: StreakSummaryDto;
}

export interface TtsResponse {
  useBrowserFallback: boolean;
  audioBase64?: string | null;
  contentType: string;
  voiceName: string;
  provider: string;
}

export interface WordPronunciationScoreDto {
  word: string;
  accuracyScore: number;
  errorType: string;
}

export interface PronunciationAssessResponse {
  accuracyScore: number;
  fluencyScore: number;
  completenessScore: number;
  pronunciationScore: number;
  recognizedText: string;
  words: WordPronunciationScoreDto[];
  feedbackVi: string;
  provider: string;
  usedFallback: boolean;
}

export interface WritingEvaluateResponse {
  score: number;
  correctedText: string;
  feedbackVi: string;
  grammarTips: string[];
  betterSuggestion: string;
  provider: string;
  usedFallback: boolean;
}

export interface ReadingGlossaryEntryDto {
  word: string;
  phonetic: string;
  meaningVi: string;
  partOfSpeech: string;
}

export interface ReadingQuestionDto {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface ReadingPassageDto {
  id: string;
  languageCode: LanguageCode;
  title: string;
  levelTag: string;
  topic: string;
  contentText: string;
  phoneticText: string;
  translationVi: string;
  glossary: ReadingGlossaryEntryDto[];
  questions: ReadingQuestionDto[];
  estimatedMinutes: number;
  xpReward: number;
}

export interface ExamSummaryDto {
  id: string;
  languageCode: LanguageCode;
  title: string;
  description: string;
  levelTag: string;
  examType: string;
  durationMinutes: number;
  passScorePercent: number;
  questionCount: number;
  xpReward: number;
  bestScorePercent?: number | null;
}

export interface ExamQuestionDto {
  id: string;
  section: "Vocabulary" | "Listening" | "Reading" | "Writing";
  prompt: string;
  audioText?: string | null;
  passageExcerpt?: string | null;
  options: string[];
  points: number;
  orderIndex: number;
}

export interface ExamDetailDto {
  summary: ExamSummaryDto;
  questions: ExamQuestionDto[];
}

export interface ExamQuestionFeedbackDto {
  questionId: string;
  prompt: string;
  userAnswer?: string | null;
  correctAnswer: string;
  isCorrect: boolean;
  explanationVi: string;
  earnedPoints: number;
  maxPoints: number;
}

export interface ExamResultDto {
  attemptId: string;
  scorePercent: number;
  earnedPoints: number;
  totalPoints: number;
  passed: boolean;
  xpAwarded: number;
  gemsAwarded: number;
  details: ExamQuestionFeedbackDto[];
  streak: StreakSummaryDto;
}

export interface ExamAttemptSummaryDto {
  attemptId: string;
  examId: string;
  examTitle: string;
  languageCode: LanguageCode;
  scorePercent: number;
  passed: boolean;
  completedAtUtc: string;
}

export interface StudyGroupSummaryDto {
  id: string;
  name: string;
  description: string;
  languageCode: LanguageCode;
  targetLevel: string;
  inviteCode: string;
  memberCount: number;
  maxMembers: number;
  isMember: boolean;
  totalWeeklyXp: number;
}

export interface GroupMemberDto {
  userId: string;
  displayName: string;
  avatarColor: string;
  role: string;
  currentStreak: number;
  weeklyXp: number;
  totalXp: number;
  level: number;
}

export interface GroupMessageDto {
  id: string;
  studyGroupId: string;
  userId: string;
  senderName: string;
  senderAvatarColor: string;
  content: string;
  sharedDeckId?: string | null;
  sharedDeckTitle?: string | null;
  sentAtUtc: string;
}

export interface StudyGroupDetailDto {
  summary: StudyGroupSummaryDto;
  members: GroupMemberDto[];
  recentMessages: GroupMessageDto[];
  sharedDecks: VocabularyDeckSummaryDto[];
}

export interface GroupActionResultDto {
  success: boolean;
  message: string;
  xpAwarded: number;
  broadcastMessage?: GroupMessageDto | null;
  streak?: StreakSummaryDto | null;
}

export interface GroupQuizAnswerResultDto {
  isCorrect: boolean;
  correctIndex: number;
  correctAnswer: string;
  explanationVi: string;
  xpAwarded: number;
  streak?: StreakSummaryDto | null;
}

export interface GroupPresenceUser {
  connectionId: string;
  displayName: string;
  isFocusing: boolean;
  focusTopic: string;
}

export interface RoleplayTurnResponse {
  aiReplyTarget: string;
  aiReplyPhonetic: string;
  aiReplyVi: string;
  naturalSuggestion: string;
  feedbackVi: string;
  fluencyScore: number;
  suggestedNextReplies: string[];
  xpAwarded: number;
  provider: string;
  streak?: StreakSummaryDto | null;
}

export interface RubricCriterionScore {
  name: string;
  score: number;
  maxScore: number;
  feedbackVi: string;
}

export interface EssayRubricResponse {
  overallScore: number;
  maxScore: number;
  estimatedBand: string;
  wordOrCharCount: number;
  criteria: RubricCriterionScore[];
  strengthsVi: string[];
  improvementsVi: string[];
  upgradedSample: string;
  xpAwarded: number;
  provider: string;
  streak?: StreakSummaryDto | null;
}

export interface ExtractedVocabWordDto {
  word: string;
  phonetic: string;
  meaningVi: string;
  levelTag: string;
  partOfSpeech: string;
  matchedInDictionary: boolean;
}

export interface SmartVocabExtractResponse {
  words: ExtractedVocabWordDto[];
  matchedCount: number;
  createdDeckId?: string | null;
  createdDeckTitle?: string | null;
}

export interface HeatmapDayDto {
  date: string;
  xp: number;
  minutes: number;
  intensity: number;
}

export interface SkillRadarDto {
  listening: number;
  speaking: number;
  reading: number;
  writing: number;
}

export interface CertEstimateDto {
  languageCode: LanguageCode;
  certName: string;
  estimatedTier: string;
  masteredWords: number;
  avgExamScore: number;
  readinessPercent: number;
}

export interface QuestItemDto {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  rewardGems: number;
  rewardXp: number;
  completed: boolean;
}

export interface AnalyticsOverviewDto {
  heatmap: HeatmapDayDto[];
  skillRadar: SkillRadarDto;
  certEstimates: CertEstimateDto[];
  quests: QuestItemDto[];
  totalStudyMinutes: number;
  totalSessions: number;
  passedExamsCount: number;
  masteredWordsCount: number;
}

export interface ClaimQuestResponse {
  claimed: boolean;
  message: string;
  newGems: number;
  newTotalXp: number;
  streak: StreakSummaryDto;
}

export interface LiveBattleQuestionDto {
  index: number;
  word: string;
  phonetic: string;
  languageCode: LanguageCode;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface LiveBattleStartResponse {
  battleId: string;
  groupId: string;
  languageCode: LanguageCode;
  startedBy: string;
  secondsPerQuestion: number;
  questions: LiveBattleQuestionDto[];
}

export interface AiChatTurnDto {
  role: "user" | "assistant";
  content: string;
}

export interface AiChatResponse {
  replyTarget: string;
  replyPhonetic: string;
  replyVi: string;
  correctionVi: string;
  suggestedReplies: string[];
  fluencyScore: number;
  xpAwarded: number;
  provider: string;
  isRealLlm: boolean;
  streak?: StreakSummaryDto | null;
}

export interface AiProviderStatusDto {
  hasServerGemini: boolean;
  hasServerGroq: boolean;
  hasServerOpenAi: boolean;
  activeServerProvider: string;
}

export interface DictionaryEntryDto {
  id: string;
  deckId: string;
  deckTitle: string;
  languageCode: LanguageCode;
  word: string;
  secondaryScript?: string | null;
  phonetic: string;
  partOfSpeech: string;
  levelTag: string;
  meaningVi: string;
  hanVietOrRoot?: string | null;
  examples: VocabExampleDto[];
  meta: LanguageMetaDto;
  masteryState: string;
}

export interface GradeTranslationResponse {
  score: number;
  verdict: string;
  feedbackVi: string;
  grammarTipVi: string;
  naturalVersion: string;
  matchedTokens: string[];
  missingTokens: string[];
  xpAwarded: number;
  streak?: StreakSummaryDto | null;
}

export interface TranslationTierDto {
  levelTag: string;
  title: string;
  category: string;
  totalSentences: number;
  readingArticlesCount: number;
  topics: string[];
}

export interface TranslationSentenceDto {
  id: string;
  levelTag: string;
  topic: string;
  vi: string;
  target: string;
  phonetic: string;
  focusWord: string;
  focusMeaningVi: string;
  partOfSpeech: string;
  grammarHint: string;
  sourceType: "reading" | "vocab_bank" | "curated";
}

export interface TranslationRandomPackDto {
  languageCode: LanguageCode;
  levelTag: string;
  packTitle: string;
  totalPoolCount: number;
  returnedCount: number;
  seed: number;
  sentences: TranslationSentenceDto[];
}

export interface TranslationArticleDto {
  id: string;
  languageCode: LanguageCode;
  levelTag: string;
  category: string;
  title: string;
  summaryVi: string;
  sentences: TranslationSentenceDto[];
}

export interface ReadingTierDto {
  levelTag: string;
  title: string;
  category: string;
  curatedPassagesCount: number;
  totalReadingPoolCount: number;
  totalQuestionsPoolCount: number;
  topics: string[];
}

export interface ReadingRandomPackDto {
  languageCode: LanguageCode;
  levelTag: string;
  totalPoolCount: number;
  totalQuestionsPoolCount: number;
  seed: number;
  passages: ReadingPassageDto[];
}

export const LANG_META: Record<
  LanguageCode,
  { name: string; native: string; emoji: string; bcp47: string; badge: string; gradient: string }
> = {
  en: {
    name: "Tiếng Anh",
    native: "English",
    emoji: "🇬🇧",
    bcp47: "en-US",
    badge: "bg-blue-500/20 text-blue-300 border-blue-500/40",
    gradient: "from-blue-600 to-indigo-600",
  },
  ko: {
    name: "Tiếng Hàn",
    native: "한국어",
    emoji: "🇰🇷",
    bcp47: "ko-KR",
    badge: "bg-pink-500/20 text-pink-300 border-pink-500/40",
    gradient: "from-pink-600 to-rose-600",
  },
  zh: {
    name: "Tiếng Trung",
    native: "中文",
    emoji: "🇨🇳",
    bcp47: "zh-CN",
    badge: "bg-red-500/20 text-red-300 border-red-500/40",
    gradient: "from-red-600 to-orange-600",
  },
  de: {
    name: "Tiếng Đức",
    native: "Deutsch",
    emoji: "🇩🇪",
    bcp47: "de-DE",
    badge: "bg-amber-500/20 text-amber-300 border-amber-500/40",
    gradient: "from-amber-500 to-yellow-600",
  },
};
