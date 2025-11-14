import { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

/**
 * @description Generate the sitemap for the website
 * @returns {MetadataRoute.Sitemap} The sitemap for the website
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [""].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date().toISOString(),
  }));

  return routes;
}
