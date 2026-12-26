import { describe, expect, it } from "vitest";
import { resolveAssetUrl } from "@/lib/assets";

describe("resolveAssetUrl", () => {
  it("returns local path unchanged when CDN base is empty", () => {
    expect(resolveAssetUrl("/images/hero-lontar.webp", "")).toBe(
      "/images/hero-lontar.webp",
    );
    expect(resolveAssetUrl("/images/logo-mark.webp", "   ")).toBe(
      "/images/logo-mark.webp",
    );
  });

  it("prepends normalized CDN base and ensures a single slash", () => {
    expect(
      resolveAssetUrl("/images/hero-lontar.webp", "https://cdn.example.com/"),
    ).toBe("https://cdn.example.com/images/hero-lontar.webp");
    expect(
      resolveAssetUrl("images/logo-mark.webp", "https://cdn.example.com///"),
    ).toBe("https://cdn.example.com/images/logo-mark.webp");
  });

  it("leaves absolute HTTP(S) and data URLs unchanged", () => {
    expect(
      resolveAssetUrl("https://other.cdn/a.webp", "https://cdn.example.com"),
    ).toBe("https://other.cdn/a.webp");
    expect(
      resolveAssetUrl("data:image/png;base64,abc", "https://cdn.example.com"),
    ).toBe("data:image/png;base64,abc");
  });
});
