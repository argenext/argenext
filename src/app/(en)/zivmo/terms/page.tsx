import { LegalPage } from "@/components/LegalPage";
import { productPaths } from "@/data/apps";
import { zivmoLegal } from "@/data/zivmo-legal";
import { legalMetadata } from "@/lib/legal";

const doc = zivmoLegal.terms.en;

export const metadata = legalMetadata("zivmo", "terms", "en", doc);

export default function Page() {
  return <LegalPage lang="en" doc={doc} paths={productPaths("zivmo", "terms")} />;
}
