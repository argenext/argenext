import { Home } from "@/components/home/Home";
import { home } from "@/content/home";
import { pageMetadata } from "@/lib/metadata";
import { PATHS } from "@/lib/site";

export const metadata = pageMetadata({
  lang: "en",
  paths: PATHS.home,
  title: home.en.metaTitle,
  description: home.en.metaDescription,
});

export default function Page() {
  return <Home lang="en" />;
}
