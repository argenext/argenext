import Link from "next/link";
import { common } from "@/content/common";
import { LEGAL_ADDRESS, LEGAL_NAME, PATHS, type Language } from "@/lib/site";
import s from "./site.module.css";

export function SiteFooter({ lang }: { lang: Language }) {
  const t = common[lang];
  return (
    <footer className={s.footer}>
      <p><span lang="tr">{LEGAL_NAME}<br />{LEGAL_ADDRESS}</span><br />{t.founded}</p>
      <nav aria-label={t.footerNav}>
        <Link href={PATHS.privacy[lang]}>{t.privacy}</Link>
      </nav>
    </footer>
  );
}
