import { LegalPage } from "@/components/LegalPage";
import { productPaths } from "@/data/apps";
import { zivmoRemoteLegal } from "@/data/zivmo-remote-legal";
import { legalMetadata } from "@/lib/legal";

const doc = zivmoRemoteLegal.terms.tr;

export const metadata = legalMetadata("zivmo-remote", "terms", "tr", doc);

export default function Page() {
  return <LegalPage lang="tr" doc={doc} paths={productPaths("zivmo-remote", "terms")} />;
}
