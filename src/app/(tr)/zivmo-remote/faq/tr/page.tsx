import { FaqPage } from "@/components/FaqPage";
import { faqMetadata } from "@/lib/product";

export const metadata = faqMetadata("zivmo-remote", "tr");

export default function Page() {
  return <FaqPage product="zivmo-remote" lang="tr" />;
}
