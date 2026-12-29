import { api } from "./api";
import { LANG_META, type LanguageCode } from "./types";

let currentAudio: HTMLAudioElement | null = null;

export interface VoicePrefs {
  englishAccent: "en-US" | "en-GB";
  voiceGender: "auto" | "female" | "male";
  defaultRate: number;
}

const VOICE_PREFS_KEY = "dvocab_voice_prefs_v1";

export function getVoicePrefs(): VoicePrefs {
  if (typeof window === "undefined") {
    return { englishAccent: "en-US", voiceGender: "auto", defaultRate: 1.0 };
  }
  try {
    const raw = window.localStorage.getItem(VOICE_PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<VoicePrefs>;
      return {
        englishAccent: parsed.englishAccent === "en-GB" ? "en-GB" : "en-US",
        voiceGender:
          parsed.voiceGender === "female" || parsed.voiceGender === "male"
            ? parsed.voiceGender
            : "auto",
        defaultRate:
          typeof parsed.defaultRate === "number"
            ? Math.max(0.7, Math.min(1.3, parsed.defaultRate))
            : 1.0,
      };
    }
  } catch {
    // ignore
  }
  return { englishAccent: "en-US", voiceGender: "auto", defaultRate: 1.0 };
}

export function saveVoicePrefs(prefs: Partial<VoicePrefs>): VoicePrefs {
  const merged = { ...getVoicePrefs(), ...prefs };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(VOICE_PREFS_KEY, JSON.stringify(merged));
    } catch {
      // ignore
    }
  }
  return merged;
}

function pickBestBrowserVoice(
  voices: SpeechSynthesisVoice[],
  languageCode: LanguageCode,
  prefs: VoicePrefs
): SpeechSynthesisVoice | undefined {
  const targetBcp =
    languageCode === "en"
      ? prefs.englishAccent
      : LANG_META[languageCode]?.bcp47 || "en-US";

  const exactLang = voices.filter(
    (v) => v.lang.toLowerCase() === targetBcp.toLowerCase()
  );
  const familyLang =
    exactLang.length > 0
      ? exactLang
      : voices.filter((v) =>
          v.lang.toLowerCase().startsWith(languageCode.toLowerCase())
        );

  if (familyLang.length === 0) return undefined;

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const n = v.name.toLowerCase();
    let score = 0;
    if (n.includes("natural") || n.includes("neural") || n.includes("online")) score += 50;
    if (n.includes("google") || n.includes("microsoft")) score += 25;
    if (prefs.voiceGender === "female" && /(female|aria|jenny|xiaoxiao|sunhi|katja|samantha|libby|sonia|zira)/.test(n)) score += 30;
    if (prefs.voiceGender === "male" && /(male|guy|yunxi|injoon|conrad|daniel|ryan|david|george)/.test(n)) score += 30;
    return score;
  };

  return [...familyLang].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
}

export async function speakText(
  text: string,
  languageCode: LanguageCode,
  rate?: number
): Promise<string> {
  if (!text.trim()) return "none";
  const prefs = getVoicePrefs();
  const effectiveRate = rate ?? prefs.defaultRate;

  try {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio = null;
    }
    const res = await api.tts(text, languageCode, effectiveRate);
    if (!res.useBrowserFallback && res.audioBase64) {
      const audio = new Audio(`data:${res.contentType};base64,${res.audioBase64}`);
      currentAudio = audio;
      await audio.play();
      return res.provider;
    }
  } catch {
    // Fallback cleanly to browser Neural/Web Speech API
  }

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const bcp =
      languageCode === "en"
        ? prefs.englishAccent
        : LANG_META[languageCode]?.bcp47 || "en-US";
    utter.lang = bcp;
    utter.rate = Math.max(0.6, Math.min(1.5, effectiveRate));

    const voices = window.speechSynthesis.getVoices();
    const preferred = pickBestBrowserVoice(voices, languageCode, prefs);
    if (preferred) utter.voice = preferred;

    window.speechSynthesis.speak(utter);
    return preferred ? `NeuralSpeech (${preferred.name})` : "WebSpeechAPI";
  }
  return "unavailable";
}
