import { useCallback, useEffect, useState } from "react";

export type Language = "en" | "km";

const STORAGE_KEY = "portfolio_lang_v1";

type Listener = (lang: Language) => void;
const listeners = new Set<Listener>();

function readInitialLanguage(): Language {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "km" || saved === "en") return saved;
  } catch {
    // Ignore storage access errors
  }
  return "en";
}

let currentLang: Language = readInitialLanguage();

function applyLangToDom(lang: Language) {
  if (typeof document !== "undefined") {
    document.documentElement.lang = lang;
  }
}

if (typeof document !== "undefined") {
  applyLangToDom(currentLang);
}

export function getLanguage(): Language {
  return currentLang;
}

export function setGlobalLanguage(next: Language) {
  if (currentLang === next) return;
  currentLang = next;
  applyLangToDom(next);
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage access errors
  }
  listeners.forEach((fn) => fn(next));
}

export function useLanguage() {
  const [lang, setLangState] = useState<Language>(() => currentLang);

  useEffect(() => {
    applyLangToDom(currentLang);
    const onUpdate: Listener = (next) => setLangState(next);
    listeners.add(onUpdate);
    return () => {
      listeners.delete(onUpdate);
    };
  }, []);

  const setLang = useCallback((next: Language) => {
    setGlobalLanguage(next);
  }, []);

  const toggleLang = useCallback(() => {
    setGlobalLanguage(currentLang === "en" ? "km" : "en");
  }, []);

  return {
    lang,
    isKhmer: lang === "km",
    setLang,
    toggleLang,
  };
}
