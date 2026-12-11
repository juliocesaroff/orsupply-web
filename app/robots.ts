
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://orsupply.com.mx/sitemap.xml",
    host: "https://orsupply.com.mx",
  };
}
