import { LegalPage } from "@/components/LegalPage";
import { zivmoLegal } from "@/data/zivmo-legal";
import { legalMetadata, legalPaths } from "@/lib/legal";

const doc = zivmoLegal.privacy.en;

export const metadata = legalMetadata("zivmo", "privacy", "en", doc);

export default function Page() {
  return <LegalPage lang="en" doc={doc} paths={legalPaths("zivmo", "privacy")} />;
}
