import Image from "next/image";
import { appsText } from "@/content/common";
import { apps } from "@/data/apps";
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
            <Heading>{app.name[lang]}</Heading>
            <p>{app.description[lang]} {t.status[app.status]}.</p>
            {links && (
              <p className={s.links}>
                {app.storeUrl && <a href={app.storeUrl}>{t.store}</a>}
                {app.helpPath && <a href={app.helpPath[lang]}>{t.help}</a>}
                {app.privacyPath && <a href={app.privacyPath[lang]}>{t.privacy}</a>}
                {app.termsPath && <a href={app.termsPath[lang]}>{t.terms}</a>}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
