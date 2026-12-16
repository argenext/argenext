"use client";

import { useSyncExternalStore } from "react";
import { translations, type Language } from "@/lib/translations";

const STORAGE_KEY = "argenext-lang";
const DEFAULT_LANG: Language = "tr";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function getSnapshot(): Language {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "tr" || saved === "en" ? saved : DEFAULT_LANG;
}

function getServerSnapshot(): Language {
  return DEFAULT_LANG;
}

export function useLanguage() {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLang = (newLang: Language) => {
    localStorage.setItem(STORAGE_KEY, newLang);
    listeners.forEach((listener) => listener());
  };

  return {
    lang,
    setLang,
    t: translations[lang],
  };
}
