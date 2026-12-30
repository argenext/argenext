import { LegalPage } from "@/components/LegalPage";
import { productPaths } from "@/data/apps";
import { zivmoLegal } from "@/data/zivmo-legal";
import { legalMetadata } from "@/lib/legal";

const doc = zivmoLegal.privacy.en;

export const metadata = legalMetadata("zivmo", "privacy", "en", doc);

export default function Page() {
  return <LegalPage lang="en" doc={doc} paths={productPaths("zivmo", "privacy")} />;
}
