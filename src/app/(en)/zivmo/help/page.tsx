import { HelpPage } from "@/components/HelpPage";
import { helpMetadata } from "@/lib/zivmo-help";

export const metadata = helpMetadata("en");

export default function Page() {
  return <HelpPage lang="en" />;
}
