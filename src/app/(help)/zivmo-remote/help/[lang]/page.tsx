import type { Metadata } from "next";
import { HelpPage } from "@/components/HelpPage";
import { helpMetadata, type HelpLanguage } from "@/lib/help";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return helpMetadata("zivmo-remote", (await params).lang as HelpLanguage);
}

export default async function Page({ params }: Props) {
  return <HelpPage product="zivmo-remote" lang={(await params).lang as HelpLanguage} />;
}
