import { RootShell } from "@/components/RootShell";
import { helpLanguages, type HelpLanguage } from "@/lib/zivmo-help";

/** The languages of the app that the rest of the site does not have. */
export function generateStaticParams() {
  return helpLanguages.filter((lang) => lang !== "en" && lang !== "tr").map((lang) => ({ lang }));
}

export const dynamicParams = false;

type Props = Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>;

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  return <RootShell lang={lang as HelpLanguage}>{children}</RootShell>;
}
