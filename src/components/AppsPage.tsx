import { AppList } from "@/components/AppList";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { appsText } from "@/content/common";
import { PATHS, type Language } from "@/lib/site";
import s from "./site.module.css";

export function AppsPage({ lang }: { lang: Language }) {
  const t = appsText[lang];
  return (
    <>
      <SiteHeader lang={lang} paths={PATHS.apps} />
      <main id="content" className={s.page}>
        <h1>{t.title}</h1>
        <p className={s.intro}>{t.intro}</p>
        <div className={s.list}><AppList lang={lang} heading="h2" links /></div>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
