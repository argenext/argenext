import { LegalPage } from "@/components/LegalPage";
import { zivmoLegal } from "@/data/zivmo-legal";
import { legalMetadata, legalPath } from "@/lib/legal";

const doc = zivmoLegal.privacy.tr;

export const metadata = legalMetadata("zivmo", "privacy", "tr", doc);

export default function Page() {
  return (
    <LegalPage
      lang="tr"
      doc={doc}
      otherLanguagePath={legalPath("zivmo", "privacy", "en")}
    />
  );
}
