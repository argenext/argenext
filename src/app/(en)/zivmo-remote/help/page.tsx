import { HelpPage } from "@/components/HelpPage";
import { helpMetadata } from "@/lib/help";

export const metadata = helpMetadata("zivmo-remote", "en");

export default function Page() {
  return <HelpPage product="zivmo-remote" lang="en" />;
}
