import { HelpPage } from "@/components/HelpPage";
import { helpMetadata } from "@/lib/help";

export const metadata = helpMetadata("zivmo", "tr");

export default function Page() {
  return <HelpPage product="zivmo" lang="tr" />;
}
