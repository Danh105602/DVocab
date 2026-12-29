import { API_BASE } from "./api";
import { LANG_META, type LanguageCode } from "./types";

let sharedAudio: HTMLAudioElement | null = null;
let speechSessionId = 0;
let unlockedListenersBound = false;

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

function getOrCreateAudio(): HTMLAudioElement | null {
  if (typeof window === "undefined") return null;
  if (!sharedAudio) {
    const audio = new Audio();
    audio.preload = "auto";
    // Required for iOS Safari inline playback without fullscreen takeover
    audio.setAttribute("playsinline", "true");
    audio.setAttribute("webkit-playsinline", "true");
    sharedAudio = audio;
  }
  if (!unlockedListenersBound) {
    unlockedListenersBound = true;
    // Warm up speechSynthesis voices list early on mobile browsers
    if ("speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
    }
  }
  return sharedAudio;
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
    if (n.includes("google") || n.includes("microsoft") || n.includes("apple")) score += 25;
    if (prefs.voiceGender === "female" && /(female|aria|jenny|xiaoxiao|sunhi|katja|samantha|libby|sonia|zira|tingting|yuna|anna)/.test(n)) score += 30;
    if (prefs.voiceGender === "male" && /(male|guy|yunxi|injoon|conrad|daniel|ryan|david|george)/.test(n)) score += 30;
    return score;
  };

  return [...familyLang].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
}

function splitLongText(text: string, maxLen = 190): string[] {
  const clean = text.trim();
  if (clean.length <= maxLen) return [clean];
  const parts: string[] = [];
  let start = 0;
  while (start < clean.length) {
    let len = Math.min(maxLen, clean.length - start);
    if (start + len < clean.length) {
      const slice = clean.slice(start, start + len);
      const cut = Math.max(
        slice.lastIndexOf(". "),
        slice.lastIndexOf("! "),
        slice.lastIndexOf("? "),
        slice.lastIndexOf("。"),
        slice.lastIndexOf("！"),
        slice.lastIndexOf("？"),
        slice.lastIndexOf(", "),
        slice.lastIndexOf("，"),
        slice.lastIndexOf(" ")
      );
      if (cut > 30) len = cut + 1;
    }
    const piece = clean.slice(start, start + len).trim();
    if (piece) parts.push(piece);
    start += len;
  }
  return parts.slice(0, 12);
}

function speakWithBrowserFallback(
  text: string,
  languageCode: LanguageCode,
  effectiveRate: number,
  prefs: VoicePrefs
): string {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return "unavailable";
  }
  try {
    // Avoid calling cancel() when idle (fixes well-known iOS Safari silent-speech bug)
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }

    const utter = new SpeechSynthesisUtterance(text);
    const bcp =
      languageCode === "en"
        ? prefs.englishAccent
        : LANG_META[languageCode]?.bcp47 || "en-US";
    utter.lang = bcp;
    utter.rate = Math.max(0.6, Math.min(1.5, effectiveRate));
    utter.volume = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const preferred = pickBestBrowserVoice(voices, languageCode, prefs);
    if (preferred) utter.voice = preferred;

    window.speechSynthesis.speak(utter);
    return preferred ? `NeuralSpeech (${preferred.name})` : "WebSpeechAPI";
  } catch {
    return "unavailable";
  }
}

export function stopSpeaking(): void {
  speechSessionId += 1;
  if (sharedAudio) {
    sharedAudio.onended = null;
    sharedAudio.onerror = null;
    sharedAudio.pause();
    try {
      sharedAudio.currentTime = 0;
    } catch {
      // ignore
    }
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }
  }
}

/**
 * Mobile-safe pronunciation player:
 * Triggers a direct MP3 stream synchronously inside the user's tap gesture (zero `await` before `.play()`)
 * so iOS Safari, Android Chrome, and Zalo/Facebook in-app browsers always play audio reliably for all 4 languages.
 * Automatically falls back to Web Speech API if the network MP3 stream is unavailable.
 */
export function speakText(
  text: string,
  languageCode: LanguageCode,
  rate?: number
): Promise<string> {
  const clean = text.trim();
  if (!clean) return Promise.resolve("none");

  const prefs = getVoicePrefs();
  const effectiveRate = Math.max(0.65, Math.min(1.5, rate ?? prefs.defaultRate));
  stopSpeaking();
  const mySession = speechSessionId;

  const audio = getOrCreateAudio();
  if (!audio) {
    return Promise.resolve(
      speakWithBrowserFallback(clean, languageCode, effectiveRate, prefs)
    );
  }

  const chunks = splitLongText(clean, 190);
  let chunkIdx = 0;

  const buildUrl = (chunk: string) => {
    const sp = new URLSearchParams({
      text: chunk,
      lang: languageCode,
      rate: String(effectiveRate),
    });
    if (languageCode === "en") sp.set("accent", prefs.englishAccent);
    return `${API_BASE}/api/speech/audio?${sp.toString()}`;
  };

  return new Promise<string>((resolve) => {
    let settled = false;
    const finish = (provider: string) => {
      if (!settled) {
        settled = true;
        resolve(provider);
      }
    };

    const fallbackToBrowser = () => {
      if (mySession !== speechSessionId) {
        finish("cancelled");
        return;
      }
      audio.onended = null;
      audio.onerror = null;
      const p = speakWithBrowserFallback(clean, languageCode, effectiveRate, prefs);
      finish(p);
    };

    const playChunk = (idx: number) => {
      if (mySession !== speechSessionId) {
        finish("cancelled");
        return;
      }
      audio.onended = () => {
        if (mySession !== speechSessionId) return;
        if (idx + 1 < chunks.length) {
          playChunk(idx + 1);
        } else {
          finish("DVocabMP3");
        }
      };
      audio.onerror = () => {
        if (idx === 0) {
          fallbackToBrowser();
        } else {
          finish("DVocabMP3");
        }
      };

      // SYNCHRONOUSLY set src & invoke play() inside the user's tap gesture (critical for iOS Safari & Android!)
      audio.src = buildUrl(chunks[idx]);
      audio.playbackRate = effectiveRate;
      audio.volume = 1.0;

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            if (idx === 0) finish("DVocabMP3");
          })
          .catch(() => {
            fallbackToBrowser();
          });
      } else if (idx === 0) {
        finish("DVocabMP3");
      }
    };

    playChunk(chunkIdx);
  });
}
