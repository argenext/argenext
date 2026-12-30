import Image from "next/image";
import { appsText, productText } from "@/content/common";
import { apps, productPath } from "@/data/apps";
import type { Language } from "@/lib/site";
import s from "./site.module.css";

type Props = { lang: Language; limit?: number; heading?: "h2" | "h3"; links?: boolean };

export function AppList({ lang, limit, heading: Heading = "h3", links = false }: Props) {
  const t = appsText[lang];
  return (
    <ul className={s.apps}>
      {apps.slice(0, limit).map((app) => (
        <li key={app.slug}>
          <Image src={app.icon} alt="" width={56} height={56} unoptimized />
          <div>
            <Heading><a href={productPath(app.slug, "", lang)}>{app.name[lang]}</a></Heading>
            <p>{app.description[lang]} {t.status[app.status]}.</p>
            {links && (
              <p className={s.links}>
                {app.googlePlay && <a href={app.googlePlay}>Google Play</a>}
                {app.appStore && <a href={app.appStore}>App Store</a>}
                <a href={productPath(app.slug, "faq", lang)}>{productText[lang].faq}</a>
                <a href={productPath(app.slug, "help", lang)}>{t.help}</a>
                <a href={productPath(app.slug, "privacy", lang)}>{t.privacy}</a>
                <a href={productPath(app.slug, "terms", lang)}>{t.terms}</a>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
