import { api } from "./api";
import { LANG_META, type LanguageCode } from "./types";

let currentAudio: HTMLAudioElement | null = null;

export async function speakText(
  text: string,
  languageCode: LanguageCode,
  rate = 1.0
): Promise<string> {
  if (!text.trim()) return "none";

  try {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio = null;
    }
    const res = await api.tts(text, languageCode, rate);
    if (!res.useBrowserFallback && res.audioBase64) {
      const audio = new Audio(`data:${res.contentType};base64,${res.audioBase64}`);
      currentAudio = audio;
      await audio.play();
      return res.provider;
    }
  } catch {
    // Fallback cleanly to browser Web Speech API
  }

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const bcp = LANG_META[languageCode]?.bcp47 || "en-US";
    utter.lang = bcp;
    utter.rate = Math.max(0.6, Math.min(1.5, rate));

    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang.toLowerCase().startsWith(languageCode)) ||
      voices.find((v) => v.lang.toLowerCase() === bcp.toLowerCase());
    if (preferred) utter.voice = preferred;

    window.speechSynthesis.speak(utter);
    return "WebSpeechAPI";
  }
  return "unavailable";
}
