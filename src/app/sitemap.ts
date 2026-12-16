import type { MetadataRoute } from "next";
import { apps } from "@/data/apps";
import { PATHS, SITE_URL, type Language } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pairs: Record<Language, string>[] = [
    ...Object.values(PATHS),
    ...apps.flatMap((app) => [app.privacyPath, app.termsPath].filter((p) => p !== undefined)),
  ];
  return pairs.flatMap((pair) => {
    const languages = { en: `${SITE_URL}${pair.en}`, tr: `${SITE_URL}${pair.tr}` };
    return [{ url: languages.en, alternates: { languages } }, { url: languages.tr, alternates: { languages } }];
  });
}
