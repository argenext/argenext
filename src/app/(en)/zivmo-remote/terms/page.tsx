import { LegalPage } from "@/components/LegalPage";
import { zivmoRemoteLegal } from "@/data/zivmo-remote-legal";
import { legalMetadata, legalPaths } from "@/lib/legal";

const doc = zivmoRemoteLegal.terms.en;

export const metadata = legalMetadata("zivmo-remote", "terms", "en", doc);

export default function Page() {
  return <LegalPage lang="en" doc={doc} paths={legalPaths("zivmo-remote", "terms")} />;
}
