import type { MetadataRoute } from "next";

const baseUrl = "https://argenext.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${baseUrl}/` }, { url: `${baseUrl}/apps` }];
}
