import Link from "next/link";
import { common } from "@/content/common";
import { other, PATHS, type Language } from "@/lib/site";
import s from "./site.module.css";

/** `paths` are the two addresses of the page that shows this header. */
export function SiteHeader({ lang, paths }: { lang: Language; paths: Record<Language, string> }) {
  const t = common[lang];
  const otherLang = other(lang);
  return (
    <header className={s.header}>
      <a className={s.skip} href="#content">{t.skip}</a>
      <Link href={PATHS.home[lang]} className={s.brand}>argenext<span>.</span></Link>
      <nav aria-label={t.mainNav} className={s.nav}>
        {t.nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      {/* A plain link: the languages have separate root layouts, so the page loads in full. */}
      <a href={paths[otherLang]} hrefLang={otherLang} lang={otherLang} className={s.language}>{t.otherLanguage}</a>
    </header>
  );
}
