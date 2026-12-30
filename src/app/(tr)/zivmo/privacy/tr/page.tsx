import { LegalPage } from "@/components/LegalPage";
import { productPaths } from "@/data/apps";
import { zivmoLegal } from "@/data/zivmo-legal";
import { legalMetadata } from "@/lib/legal";

const doc = zivmoLegal.privacy.tr;

export const metadata = legalMetadata("zivmo", "privacy", "tr", doc);

export default function Page() {
  return <LegalPage lang="tr" doc={doc} paths={productPaths("zivmo", "privacy")} />;
}
