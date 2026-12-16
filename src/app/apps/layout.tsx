import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apps — ArgeNext",
  description:
    "Apps by ArgeNext. / ArgeNext tarafından geliştirilen uygulamalar.",
  alternates: { canonical: "/apps" },
  openGraph: {
    title: "Apps — ArgeNext",
    url: "https://argenext.com/apps",
    siteName: "ArgeNext",
    type: "website",
  },
};

export default function AppsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
