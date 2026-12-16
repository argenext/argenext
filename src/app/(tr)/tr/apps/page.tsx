import { AppsPage } from "@/components/AppsPage";
import { appsText } from "@/content/common";
import { pageMetadata } from "@/lib/metadata";
import { PATHS } from "@/lib/site";

export const metadata = pageMetadata({
  lang: "tr",
  paths: PATHS.apps,
  title: appsText.tr.metaTitle,
  description: appsText.tr.intro,
});

export default function Page() {
  return <AppsPage lang="tr" />;
}
