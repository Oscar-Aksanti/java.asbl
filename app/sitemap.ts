import type { MetadataRoute } from "next";
import { siteConfig, programmes, actualites } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/a-propos",
    "/valeurs",
    "/programmes",
    "/equipe",
    "/partenaires",
    "/actualites",
    "/galerie",
    "/don",
    "/contact",
    "/mentions-legales",
    "/confidentialite",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
  }));

  const programRoutes = programmes.map((p) => ({
    url: `${siteConfig.url}/programmes/${p.slug}`,
    lastModified: new Date(),
  }));

  const newsRoutes = actualites.map((a) => ({
    url: `${siteConfig.url}/actualites/${a.slug}`,
    lastModified: new Date(a.date),
  }));

  return [...staticRoutes, ...programRoutes, ...newsRoutes];
}
