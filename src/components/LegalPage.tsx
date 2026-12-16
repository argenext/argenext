import Link from "next/link";
import { Logo } from "@/components/Logo";
import {
  LEGAL_CONTACT,
  LEGAL_UPDATED,
  type LegalDoc,
} from "@/lib/legal";
import type { Language } from "@/lib/translations";

type Props = {
  lang: Language;
  doc: LegalDoc;
  otherLanguagePath: string;
};

export function LegalPage({ lang, doc, otherLanguagePath }: Props) {
  return (
    <main lang={lang} className="max-w-3xl mx-auto px-6 sm:px-8 py-8">
      <nav className="flex items-center justify-between mb-16 sm:mb-24">
        <Link href="/" className="font-mono text-base font-medium flex items-center gap-2.5">
          <Logo size={26} />
          <span>argenext<span className="text-blue-500">.</span></span>
        </Link>
        <Link
          href={otherLanguagePath}
          hrefLang={lang === "tr" ? "en" : "tr"}
          lang={lang === "tr" ? "en" : "tr"}
          className="font-mono text-xs text-zinc-400 hover:text-zinc-200 transition inline-block py-1.5"
        >
          {doc.otherLanguageLabel}
        </Link>
      </nav>

      <article className="mb-24">
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight mb-4">{doc.title}</h1>
        <p className="font-mono text-xs text-zinc-400 mb-8">
          {doc.updatedLabel}: <time dateTime={LEGAL_UPDATED}>{LEGAL_UPDATED}</time>
        </p>
        <p className="text-zinc-300 leading-relaxed mb-10">{doc.intro}</p>

        {doc.sections.map((section) => (
          <section key={section.heading} className="mb-8">
            <h2 className="text-xl font-medium mb-3">{section.heading}</h2>
            {section.paragraphs?.map((p) => (
              <p key={p} className="text-zinc-400 leading-relaxed mb-3">{p}</p>
            ))}
            {section.links && (
              <ul className="list-disc pl-5 text-zinc-400 leading-relaxed space-y-1">
                {section.links.map((l) => (
                  <li key={l.href}>
                    {l.href.startsWith("/") ? (
                      <Link
                        href={l.href}
                        className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
                      >
                        {l.label}
                      </Link>
                    ) : (
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
                      >
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="mb-8">
          <h2 className="text-xl font-medium mb-3">{doc.contactLabel}</h2>
          <p className="text-zinc-400">
            <a
              href={`mailto:${LEGAL_CONTACT}`}
              className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
            >
              {LEGAL_CONTACT}
            </a>
          </p>
        </section>
      </article>

      <footer className="border-t border-zinc-900 pt-8 pb-4">
        <Link href="/" className="font-mono text-xs text-zinc-400 hover:text-zinc-200 transition inline-block py-1.5">
          {doc.homeLabel}
        </Link>
      </footer>
    </main>
  );
}
