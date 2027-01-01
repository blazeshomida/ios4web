import { createFileRoute } from "@tanstack/react-router";

import { seo } from "#/lib/seo";
import { siteConfig } from "#/site.config";

export const Route = createFileRoute("/")({
  head: () => seo({ path: "/" }),
  component: HomeRoute,
});

function HomeRoute() {
  return (
    <main className="space-y-2 p-4">
      <h1 className="text-2xl font-semibold">{siteConfig.name}</h1>
      <p className="text-muted-foreground">{siteConfig.description}</p>
    </main>
  );
}
