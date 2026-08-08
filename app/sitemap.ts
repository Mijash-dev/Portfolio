import type { MetadataRoute } from "next";

const sitemap: MetadataRoute.Sitemap = [
  {
    url: "https://mijashgaunkuri.com.np/",
  },
];

export default function sitemapRoute(): MetadataRoute.Sitemap {
  return sitemap;
}
