import type { MetadataRoute } from "next";
import { routes } from "@/data/routes";
import { SITE_URL } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const inner = ["about","services","fleet","routes","fare-estimator","book","faq","contact","privacy-policy","terms"];
  return [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency:"weekly", priority:1 },
    ...inner.map((path) => ({ url: `${SITE_URL}/${path}/`, lastModified:new Date(), changeFrequency:"monthly" as const, priority:0.7 })),
    ...routes.map((route) => ({ url:`${SITE_URL}/routes/${route.slug}/`, lastModified:new Date(), changeFrequency:"monthly" as const, priority:0.8 })),
  ];
}
