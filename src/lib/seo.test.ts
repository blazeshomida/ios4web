import { describe, expect, it } from "vite-plus/test";

import { siteConfig } from "#/site.config";

import { seo } from "./seo";

describe("site metadata", () => {
  it("uses ios4web identity without advertising an unknown origin or social image", () => {
    const { meta, links } = seo();

    expect(meta).toContainEqual({ title: "ios4web" });
    expect(meta).toContainEqual({ name: "description", content: siteConfig.description });
    expect(meta).toContainEqual({ property: "og:title", content: "ios4web" });
    expect(meta).toContainEqual({ name: "twitter:card", content: "summary" });
    expect(meta.map((entry) => entry.property ?? entry.name)).not.toContain("og:url");
    expect(meta.map((entry) => entry.property ?? entry.name)).not.toContain("og:image");
    expect(meta.map((entry) => entry.property ?? entry.name)).not.toContain("twitter:image");
    expect(links).toEqual([]);
  });

  it("retains route overrides and opt-in noindex", () => {
    const { meta } = seo({
      title: "Components",
      description: "Component details",
      type: "article",
      noIndex: true,
    });

    expect(meta).toContainEqual({ title: "Components | ios4web" });
    expect(meta).toContainEqual({ name: "description", content: "Component details" });
    expect(meta).toContainEqual({ property: "og:type", content: "article" });
    expect(meta).toContainEqual({ name: "robots", content: "noindex,nofollow" });
  });

  it("emits canonical and social URLs once a real origin and image are configured", () => {
    const previous = { ...siteConfig };
    try {
      siteConfig.url = "https://ios4web.example";
      siteConfig.image = "/share.png";

      const { meta, links } = seo({ path: "/components", image: "/component.png" });

      expect(links).toEqual([{ rel: "canonical", href: "https://ios4web.example/components" }]);
      expect(meta).toContainEqual({
        property: "og:url",
        content: "https://ios4web.example/components",
      });
      expect(meta).toContainEqual({
        property: "og:image",
        content: "https://ios4web.example/component.png",
      });
      expect(meta).toContainEqual({
        name: "twitter:image",
        content: "https://ios4web.example/component.png",
      });
      expect(meta).toContainEqual({ name: "twitter:card", content: "summary_large_image" });
      expect(seo().meta).toContainEqual({
        property: "og:image",
        content: "https://ios4web.example/share.png",
      });
    } finally {
      if (previous.url === undefined) delete siteConfig.url;
      else siteConfig.url = previous.url;
      if (previous.image === undefined) delete siteConfig.image;
      else siteConfig.image = previous.image;
    }
  });
});
