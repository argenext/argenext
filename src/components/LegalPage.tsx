import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { LEGAL_CONTACT, LEGAL_UPDATED, type LegalDoc } from "@/lib/legal";
import type { Language } from "@/lib/site";
import s from "./site.module.css";

type Props = { lang: Language; doc: LegalDoc; paths: Record<Language, string> };

export function LegalPage({ lang, doc, paths }: Props) {
  const updated = doc.updated ?? LEGAL_UPDATED;
  return (
    <>
      <SiteHeader lang={lang} paths={paths} />
      <main id="content" className={s.page}>
        <article className={s.legal}>
          <h1>{doc.title}</h1>
          <p className={s.updated}>{doc.updatedLabel}: <time dateTime={updated}>{updated}</time></p>
          <p className={s.lead}>{doc.intro}</p>
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {section.links && (
                <ul>
                  {section.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("/") ? (
                        <Link href={link.href}>{link.label}</Link>
                      ) : (
                        <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <h2>{doc.contactLabel}</h2>
          <p><a href={`mailto:${LEGAL_CONTACT}`}>{LEGAL_CONTACT}</a></p>
        </article>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
