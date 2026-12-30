import { RootShell } from "@/components/RootShell";
import { helpOnlyLanguages, type HelpLanguage } from "@/lib/help";

/** The languages of the app that the rest of the site does not have. */
export function generateStaticParams() {
  return helpOnlyLanguages.map((lang) => ({ lang }));
}

export const dynamicParams = false;

type Props = Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>;

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  return <RootShell lang={lang as HelpLanguage}>{children}</RootShell>;
}
