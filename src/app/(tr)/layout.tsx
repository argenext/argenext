import { RootShell } from "@/components/RootShell";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="tr">{children}</RootShell>;
}
