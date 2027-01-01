export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url?: string;
  image?: string;
  type: "website" | "article";
}

export const siteConfig: SiteConfig = {
  name: "ios4web",
  title: "ios4web",
  description: "An iOS-inspired web component playground and documentation site.",
  type: "website",
};

export function absoluteUrl(path = "/"): string | undefined {
  return siteConfig.url ? new URL(path, siteConfig.url).toString() : undefined;
}
