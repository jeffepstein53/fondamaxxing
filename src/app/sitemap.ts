import type { MetadataRoute } from "next";
import { getAllConcepts, getFamilles, readJson } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${SITE_URL}${p}`;
  const fixed = ["/", "/domaine", "/parcours", "/glossaire", "/guide-de-lecture", "/a-propos", "/avertissement"];
  const profils = readJson<{ slug: string }[]>("parcours.json").map((p) => `/parcours/${p.slug}`);
  const fams = getFamilles().flatMap((f) => [`/${f.slug}`, ...f.sousBranches.map((s) => `/${f.slug}/${s.slug}`)]);
  const concepts = getAllConcepts().map((c) => `/${c.famille}/${c.slug}`);
  return [...fixed, ...profils, ...fams, ...concepts].map((p) => ({ url: u(p) }));
}
