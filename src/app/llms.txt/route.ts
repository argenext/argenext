import { appsText, common, productText } from "@/content/common";
import { home } from "@/content/home";
import { products } from "@/content/products";
import { apps, productPath } from "@/data/apps";
import { COMPANY, CONTACT_EMAIL, LEGAL_NAME, PATHS, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** The site in short, for AI assistants (llmstxt.org). Everything in it comes from the texts of the pages. */
export function GET() {
  const t = home.en;
  const link = (label: string, path: string, text?: string) => `- [${label}](${SITE_URL}${path})${text ? `: ${text}` : ""}`;
  const lines = [
    `# ${COMPANY}`,
    "",
    `> ${t.lead}`,
    "",
    `${LEGAL_NAME}. ${common.en.founded} Contact: ${CONTACT_EMAIL}. Every page is in English and Turkish.`,
    "",
    ...apps.flatMap(({ slug, name, status }) => {
      const text = products[slug].en;
      const path = (page: Parameters<typeof productPath>[1]) => productPath(slug, page, "en");
      return [
        `## ${name.en}${name.tr === name.en ? "" : ` (in Turkish: ${name.tr})`}`,
        "",
        text.description,
        "",
        `Status: ${appsText.en.status[status]}. ${text.status}`,
        "",
        ...text.does.map((item) => `- ${item.name}: ${item.text}`),
        ...text.facts.map((fact) => `- ${fact.title}: ${fact.paragraphs.join(" ")}`),
        "",
        link(name.en, path(""), text.description),
        link(productText.en.faq, path("faq"), text.faqDescription),
        link(appsText.en.help, path("help"), "Steps for the most frequent questions, in eight languages."),
        link(appsText.en.privacy, path("privacy")),
        link(appsText.en.terms, path("terms")),
        link("In Turkish", productPath(slug, "", "tr")),
        "",
      ];
    }),
    "## Services",
    "",
    ...t.services.items.map((item) => `- ${item.name}: ${item.text}`),
    "",
    link("Home page", PATHS.home.en),
    link(appsText.en.title, PATHS.apps.en),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
