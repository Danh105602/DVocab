export type CustomAiProvider = "gemini" | "groq" | "openai";

export interface CustomAiConfig {
  provider: CustomAiProvider;
  apiKey: string;
}

const KEY = "dvocab_custom_ai_config_v1";

export function loadCustomAiConfig(): CustomAiConfig {
  if (typeof window === "undefined") return { provider: "gemini", apiKey: "" };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return { provider: "gemini", apiKey: "" };
    const p = JSON.parse(raw) as Partial<CustomAiConfig>;
    return {
      provider: p.provider === "groq" || p.provider === "openai" ? p.provider : "gemini",
      apiKey: typeof p.apiKey === "string" ? p.apiKey : "",
    };
  } catch {
    return { provider: "gemini", apiKey: "" };
  }
}

export function saveCustomAiConfig(cfg: CustomAiConfig): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(cfg));
    window.dispatchEvent(new CustomEvent("dvocab:ai-config-updated"));
  } catch {
    // ignore
  }
}
