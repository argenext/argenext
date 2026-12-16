import type { Metadata } from "next";

export const siteMetadata: Metadata = {
  metadataBase: new URL("https://argenext.com"),
  title: "ArgeNext — Software Studio",
  description:
    "Web, mobil ve gömülü sistemler için uçtan uca dijital çözümler geliştiren küçük ama deneyimli bir yazılım stüdyosu.",
  openGraph: {
    title: "ArgeNext — Software Studio",
    description:
      "Web, mobil ve gömülü sistemler için uçtan uca dijital çözümler.",
    url: "https://argenext.com",
    siteName: "ArgeNext",
    locale: "tr_TR",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ArgeNext — Software Studio",
    description:
      "Web, mobil ve gömülü sistemler için uçtan uca dijital çözümler.",
    images: ["/opengraph-image"],
  },
};
