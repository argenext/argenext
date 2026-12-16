import { AppsPage } from "@/components/AppsPage";
import { appsText } from "@/content/common";
import { pageMetadata } from "@/lib/metadata";
import { PATHS } from "@/lib/site";

export const metadata = pageMetadata({
  lang: "en",
  paths: PATHS.apps,
  title: appsText.en.metaTitle,
  description: appsText.en.intro,
});

export default function Page() {
  return <AppsPage lang="en" />;
}
