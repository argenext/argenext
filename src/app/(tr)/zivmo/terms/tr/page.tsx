import { LegalPage } from "@/components/LegalPage";
import { productPaths } from "@/data/apps";
import { zivmoLegal } from "@/data/zivmo-legal";
import { legalMetadata } from "@/lib/legal";

const doc = zivmoLegal.terms.tr;

export const metadata = legalMetadata("zivmo", "terms", "tr", doc);

export default function Page() {
  return <LegalPage lang="tr" doc={doc} paths={productPaths("zivmo", "terms")} />;
}
