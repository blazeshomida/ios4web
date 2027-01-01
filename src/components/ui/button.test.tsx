import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vite-plus/test";

import { Button, buttonVariants } from "./button";

describe("generated Base Luma Button compatibility", () => {
  it("renders native button semantics and preserves the provided label", () => {
    const markup = renderToStaticMarkup(<Button type="button">Continue</Button>);

    expect(markup).toMatch(/^<button\b/);
    expect(markup).toContain('type="button"');
    expect(markup).toContain('data-slot="button"');
    expect(markup).toContain(">Continue</button>");
  });

  it("keeps a disabled icon-only button named and non-interactive", () => {
    const markup = renderToStaticMarkup(
      <Button aria-label="Close" disabled size="icon" variant="outline" />,
    );

    expect(markup).toMatch(/^<button\b/);
    expect(markup).toMatch(/\bdisabled=""/);
    expect(markup).toContain('aria-label="Close"');
    expect(markup).toContain("size-9");
  });

  it("preserves the generated Luma radius and merges user sizing overrides", () => {
    expect(buttonVariants({ variant: "outline" })).toContain("rounded-4xl");
    const markup = renderToStaticMarkup(<Button className="h-12">Continue</Button>);

    expect(markup).toContain("h-12");
    expect(markup).not.toMatch(/\bh-9\b/);
  });
});
