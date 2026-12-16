"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";
import { LangToggle } from "@/components/LangToggle";
import { useLanguage } from "@/hooks/useLanguage";
import { apps } from "@/data/apps";

export default function AppsPage() {
  const { lang, setLang, t } = useLanguage();

  return (
    <main className="max-w-6xl mx-auto px-6 sm:px-8 py-8 relative">
      <nav className="flex items-center justify-between mb-24 sm:mb-32">
        <Link href="/" className="font-mono text-base font-medium flex items-center gap-2.5">
          <Logo size={26} />
          <span>argenext<span className="text-blue-500">.</span></span>
        </Link>
        <LangToggle lang={lang} setLang={setLang} />
      </nav>

      <section className="mb-32 sm:mb-40">
        <p className="font-mono text-xs text-zinc-500 mb-3 tracking-wider">{t.apps.label}</p>
        <h1 className="text-4xl sm:text-5xl font-medium tracking-tight mb-4">{t.apps.title}</h1>
        <p className="text-lg text-zinc-400 max-w-xl mb-12">{t.apps.subtitle}</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {apps.map((app) => (
            <div
              key={app.slug}
              className="border border-zinc-800 rounded-lg p-6 hover:border-zinc-700 hover:-translate-y-0.5 motion-reduce:transform-none hover:shadow-[0_4px_24px_-8px_rgba(59,130,246,0.25)] transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-medium text-base">{app.name}</h2>
                <span className="font-mono text-xs px-2 py-0.5 border border-zinc-800 rounded-full text-zinc-400">
                  {app.status === "coming-soon" ? t.apps.statusComingSoon : t.apps.statusAvailable}
                </span>
              </div>
              <p className="text-sm text-zinc-500 leading-relaxed">{app.description[lang]}</p>
              {(app.storeUrl || app.privacyPath || app.termsPath) && (
                <ul className="flex flex-wrap gap-x-4 gap-y-1 mt-4 font-mono text-xs text-zinc-400">
                  {app.storeUrl && (
                    <li>
                      <a href={app.storeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                        {t.apps.store}
                      </a>
                    </li>
                  )}
                  {app.privacyPath && (
                    <li>
                      <Link href={app.privacyPath[lang]} className="hover:text-white transition">
                        {t.apps.privacy}
                      </Link>
                    </li>
                  )}
                  {app.termsPath && (
                    <li>
                      <Link href={app.termsPath[lang]} className="hover:text-white transition">
                        {t.apps.terms}
                      </Link>
                    </li>
                  )}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-zinc-900 pt-8 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <Logo size={24} />
            <p className="font-mono text-base font-medium">
              argenext<span className="text-blue-500">.</span>
            </p>
          </div>
          <p className="font-mono text-xs text-zinc-600">{t.footer.copyright}</p>
        </div>
        <Link href="/" className="font-mono text-xs text-zinc-400 hover:text-zinc-200 transition">
          {t.apps.back}
        </Link>
      </footer>
    </main>
  );
}
