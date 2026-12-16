"use client";

import type { Language } from "@/lib/translations";

export function LangToggle({ lang, setLang }: { lang: Language; setLang: (l: Language) => void }) {
  return (
    <div className="font-mono text-xs flex items-center gap-1.5 text-zinc-500">
      <button
        onClick={() => setLang("tr")}
        aria-pressed={lang === "tr"}
        className={lang === "tr" ? "text-white" : "hover:text-zinc-300 transition"}
      >
        {lang === "tr" ? "[tr]" : "tr"}
      </button>
      <span className="text-zinc-700">/</span>
      <button
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={lang === "en" ? "text-white" : "hover:text-zinc-300 transition"}
      >
        {lang === "en" ? "[en]" : "en"}
      </button>
    </div>
  );
}
