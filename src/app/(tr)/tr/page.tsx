import { Home } from "@/components/home/Home";
import { home } from "@/content/home";
import { pageMetadata } from "@/lib/metadata";
import { PATHS } from "@/lib/site";

export const metadata = pageMetadata({
  lang: "tr",
  paths: PATHS.home,
  title: home.tr.metaTitle,
  description: home.tr.metaDescription,
});

export default function Page() {
  return <Home lang="tr" />;
}
