import { HelpPage } from "@/components/HelpPage";
import { helpMetadata } from "@/lib/zivmo-help";

export const metadata = helpMetadata("tr");

export default function Page() {
  return <HelpPage lang="tr" />;
}
