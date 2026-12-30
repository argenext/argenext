import { LegalPage } from "@/components/LegalPage";
import { zivmoRemoteLegal } from "@/data/zivmo-remote-legal";
import { legalMetadata, legalPaths } from "@/lib/legal";

const doc = zivmoRemoteLegal.privacy.en;

export const metadata = legalMetadata("zivmo-remote", "privacy", "en", doc);

export default function Page() {
  return <LegalPage lang="en" doc={doc} paths={legalPaths("zivmo-remote", "privacy")} />;
}
