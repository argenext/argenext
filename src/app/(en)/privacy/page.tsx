import { LegalPage } from "@/components/LegalPage";
import { sitePrivacy } from "@/content/site-privacy";
import { pageMetadata } from "@/lib/metadata";
import { PATHS } from "@/lib/site";

const doc = sitePrivacy.en;

export const metadata = pageMetadata({
  lang: "en",
  paths: PATHS.privacy,
  title: `${doc.title} | Argenext`,
  description: doc.description,
  type: "article",
});

export default function Page() {
  return <LegalPage lang="en" doc={doc} paths={PATHS.privacy} />;
}
