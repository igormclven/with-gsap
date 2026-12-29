import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export function buildWebsiteJsonLd(siteUrl: string = SITE_URL) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${siteUrl}/`,
    description: SITE_DESCRIPTION,
    inLanguage: "es",
  };
}
