import type { MetadataRoute } from "next";

const robots: MetadataRoute.Robots = {
  rules: [
    {
      userAgent: "*",
      allow: "/",
    },
  ],
  sitemap: "https://mijashgaunkuri.com.np/sitemap.xml",
};

export default function robotsRoute(): MetadataRoute.Robots {
  return robots;
}
