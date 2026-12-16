import { LegalPage } from "@/components/LegalPage";
import { zivmoLegal } from "@/data/zivmo-legal";
import { legalMetadata, legalPath } from "@/lib/legal";

const doc = zivmoLegal.terms.en;

export const metadata = legalMetadata("zivmo", "terms", "en", doc);

export default function Page() {
  return (
    <LegalPage
      lang="en"
      doc={doc}
      otherLanguagePath={legalPath("zivmo", "terms", "tr")}
    />
  );
}
