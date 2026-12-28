"use client";

import type { LanguageCode } from "@/lib/types";

interface Props {
  code: LanguageCode;
  className?: string;
}

export default function FlagIcon({ code, className = "w-7 h-5 rounded-[3px] shadow-sm shrink-0" }: Props) {
  if (code === "en") {
    return (
      <svg viewBox="0 0 60 40" className={className} aria-label="UK Flag">
        <rect width="60" height="40" fill="#012169" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="7" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="3.5" />
        <path d="M30,0 V40 M0,20 H60" stroke="#fff" strokeWidth="11" />
        <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="6.5" />
      </svg>
    );
  }
  if (code === "zh") {
    return (
      <svg viewBox="0 0 60 40" className={className} aria-label="China Flag">
        <rect width="60" height="40" fill="#DE2910" />
        <polygon points="12,6 13.8,11.5 19.6,11.5 14.9,14.9 16.7,20.4 12,17 7.3,20.4 9.1,14.9 4.4,11.5 10.2,11.5" fill="#FFDE00" />
        <circle cx="24" cy="7" r="1.8" fill="#FFDE00" />
        <circle cx="27.5" cy="11.5" r="1.8" fill="#FFDE00" />
        <circle cx="27.5" cy="17.5" r="1.8" fill="#FFDE00" />
        <circle cx="24" cy="22" r="1.8" fill="#FFDE00" />
      </svg>
    );
  }
  if (code === "ko") {
    return (
      <svg viewBox="0 0 60 40" className={className} aria-label="South Korea Flag">
        <rect width="60" height="40" fill="#FFFFFF" />
        <circle cx="30" cy="20" r="9.5" fill="#CD2E3A" />
        <path d="M20.5,20 A9.5,9.5 0 0,0 39.5,20 A4.75,4.75 0 0,0 30,20 A4.75,4.75 0 0,1 20.5,20 Z" fill="#0047A0" />
        <g stroke="#111827" strokeWidth="1.7">
          <line x1="11" y1="12" x2="16" y2="7" />
          <line x1="13" y1="14" x2="18" y2="9" />
          <line x1="15" y1="16" x2="20" y2="11" />
          <line x1="44" y1="7" x2="49" y2="12" />
          <line x1="42" y1="9" x2="47" y2="14" />
          <line x1="40" y1="11" x2="45" y2="16" />
          <line x1="11" y1="28" x2="16" y2="33" />
          <line x1="13" y1="26" x2="18" y2="31" />
          <line x1="44" y1="33" x2="49" y2="28" />
          <line x1="42" y1="31" x2="47" y2="26" />
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 60 40" className={className} aria-label="Germany Flag">
      <rect width="60" height="13.34" y="0" fill="#111111" />
      <rect width="60" height="13.34" y="13.33" fill="#DD0000" />
      <rect width="60" height="13.34" y="26.66" fill="#FFCE00" />
    </svg>
  );
}
