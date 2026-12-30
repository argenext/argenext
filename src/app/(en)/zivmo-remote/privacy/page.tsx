import { LegalPage } from "@/components/LegalPage";
import { productPaths } from "@/data/apps";
import { zivmoRemoteLegal } from "@/data/zivmo-remote-legal";
import { legalMetadata } from "@/lib/legal";

const doc = zivmoRemoteLegal.privacy.en;

export const metadata = legalMetadata("zivmo-remote", "privacy", "en", doc);

export default function Page() {
  return <LegalPage lang="en" doc={doc} paths={productPaths("zivmo-remote", "privacy")} />;
}
