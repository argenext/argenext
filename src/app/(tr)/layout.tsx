import { RootShell } from "@/components/RootShell";
import { siteMetadata } from "@/lib/site-metadata";

export const metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="tr">{children}</RootShell>;
}
