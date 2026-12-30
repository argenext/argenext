import { LegalPage } from "@/components/LegalPage";
import { productPaths } from "@/data/apps";
import { zivmoRemoteLegal } from "@/data/zivmo-remote-legal";
import { legalMetadata } from "@/lib/legal";

const doc = zivmoRemoteLegal.terms.en;

export const metadata = legalMetadata("zivmo-remote", "terms", "en", doc);

export default function Page() {
  return <LegalPage lang="en" doc={doc} paths={productPaths("zivmo-remote", "terms")} />;
}
