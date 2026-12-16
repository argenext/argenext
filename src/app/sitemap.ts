import type { MetadataRoute } from "next";

const baseUrl = "https://argenext.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${baseUrl}/` },
    { url: `${baseUrl}/apps` },
    { url: `${baseUrl}/zivmo/privacy` },
    { url: `${baseUrl}/zivmo/privacy/tr` },
    { url: `${baseUrl}/zivmo/terms` },
    { url: `${baseUrl}/zivmo/terms/tr` },
  ];
}
