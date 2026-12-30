import type { MetadataRoute } from "next";
import { apps, PRODUCT_PAGES, productPaths } from "@/data/apps";
import { helpAlternates } from "@/lib/help";
import { PATHS, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Record<string, string>[] = [
    ...Object.values(PATHS),
    ...apps.flatMap(({ slug }) =>
      PRODUCT_PAGES.map((page) => (page === "help" ? helpAlternates(slug) : productPaths(slug, page))),
    ),
  ];
  return pages.flatMap((page) => {
    const languages = Object.fromEntries(Object.entries(page).map(([lang, path]) => [lang, `${SITE_URL}${path}`]));
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}
