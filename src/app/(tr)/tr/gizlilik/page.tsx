import { LegalPage } from "@/components/LegalPage";
import { sitePrivacy } from "@/content/site-privacy";
import { pageMetadata } from "@/lib/metadata";
import { PATHS } from "@/lib/site";

const doc = sitePrivacy.tr;

export const metadata = pageMetadata({
  lang: "tr",
  paths: PATHS.privacy,
  title: `${doc.title} | Argenext`,
  description: doc.description,
  type: "article",
});

export default function Page() {
  return <LegalPage lang="tr" doc={doc} paths={PATHS.privacy} />;
}
