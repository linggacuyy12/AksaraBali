import { describe, expect, it } from "vitest";
import { transliterateLatinToBalinese } from "@/lib/balineseEngine";
import {
  computeCardLayout,
  countBalineseVisualUnits,
  dataUrlToBlob,
  detectExportPlatform,
  estimateBalineseEmWidth,
  findInkBounds,
  wrapBalancedLines,
  wrapBalancedTokens,
} from "@/lib/cardExport";

describe("detectExportPlatform", () => {
  it("treats desktop Windows and macOS browsers as direct download", () => {
    const win = detectExportPlatform(
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
      0,
    );
    expect(win.isIOS).toBe(false);
    expect(win.isAndroid).toBe(false);
    expect(win.isInAppBrowser).toBe(false);
    expect(win.isMobile).toBe(false);
    expect(win.preferShareSheet).toBe(false);

    const mac = detectExportPlatform(
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15",
      0,
    );
    expect(mac.isIOS).toBe(false);
    expect(mac.preferShareSheet).toBe(false);
  });

  it("detects iPhone Safari and modern iPadOS desktop UA as iOS preferring share sheet", () => {
    const iphone = detectExportPlatform(
      "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1",
      5,
    );
    expect(iphone.isIOS).toBe(true);
    expect(iphone.isMobile).toBe(true);
    expect(iphone.preferShareSheet).toBe(true);

    const ipadDesktopUa = detectExportPlatform(
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15",
      5,
    );
    expect(ipadDesktopUa.isIOS).toBe(true);
    expect(ipadDesktopUa.isMobile).toBe(true);
    expect(ipadDesktopUa.preferShareSheet).toBe(true);
  });

  it("detects standard Android Chrome as direct download", () => {
    const android = detectExportPlatform(
      "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36",
      5,
    );
    expect(android.isAndroid).toBe(true);
    expect(android.isMobile).toBe(true);
    expect(android.isInAppBrowser).toBe(false);
    expect(android.preferShareSheet).toBe(false);
  });

  it("detects Android WebView and social in-app browsers as preferring share sheet", () => {
    const samples = [
      "Mozilla/5.0 (Linux; Android 14; SM-S918B; wv) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36",
      "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Instagram 350.0",
      "Mozilla/5.0 (Linux; Android 13; CPH2411) AppleWebKit/537.36 WhatsApp/2.24.20",
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_6 like Mac OS X) AppleWebKit/605.1.15 Line/14.15.0",
    ];
    for (const ua of samples) {
      const p = detectExportPlatform(ua, 5);
      expect(p.isInAppBrowser).toBe(true);
      expect(p.preferShareSheet).toBe(true);
    }
  });
});

describe("dataUrlToBlob", () => {
  it("decodes a base64 PNG data URL into a PNG Blob", () => {
    // 1x1 transparent PNG
    const dataUrl =
      "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";
    const blob = dataUrlToBlob(dataUrl);
    expect(blob.type).toBe("image/png");
    expect(blob.size).toBeGreaterThan(0);
  });
});

describe("wrapBalancedLines", () => {
  const charMeasure = (s: string) => s.length;

  it("keeps short text or single unbroken words on one line", () => {
    expect(wrapBalancedLines("Putu Ayu", 16, charMeasure)).toEqual(["Putu Ayu"]);
    expect(wrapBalancedLines("KertanegaraPanjang", 10, charMeasure)).toEqual([
      "KertanegaraPanjang",
    ]);
    expect(wrapBalancedLines("   ", 10, charMeasure)).toEqual([]);
  });

  it("splits long multi-word names into two balanced lines without orphans", () => {
    const lines = wrapBalancedLines(
      "I Gusti Ngurah Made Surya Wijaya",
      20,
      charMeasure,
    );
    expect(lines).toEqual(["I Gusti Ngurah", "Made Surya Wijaya"]);
  });
});

describe("findInkBounds", () => {
  it("returns null for a fully transparent buffer", () => {
    const data = new Uint8ClampedArray(20 * 20 * 4);
    expect(findInkBounds(data, 20, 20)).toBeNull();
  });

  it("detects visible pixel bounds with a clamped anti-aliasing safety pad", () => {
    const width = 40;
    const height = 30;
    const data = new Uint8ClampedArray(width * height * 4);

    for (let y = 6; y <= 14; y++) {
      for (let x = 10; x <= 22; x++) {
        data[(y * width + x) * 4 + 3] = 255;
      }
    }

    const bounds = findInkBounds(data, width, height);
    expect(bounds).not.toBeNull();
    expect(bounds).toEqual({
      minX: 8,
      minY: 4,
      maxX: 24,
      maxY: 16,
      inkWidth: 17,
      inkHeight: 13,
    });
  });
});

describe("countBalineseVisualUnits", () => {
  it("ignores combining Balinese marks so multi-word names split evenly", () => {
    const phrase = "ᬦᬶ ᬧᬸᬢᬸ ᬘᬶᬢ᭄ᬢ ᬦᬶᬭᬶᬫ ᬧ᭄ᬭᬩᬦ᭄";
    const total = countBalineseVisualUnits(phrase);
    const wrapped = wrapBalancedLines(
      phrase,
      Math.ceil(total / 2),
      countBalineseVisualUnits,
    );

    expect(wrapped.length).toBe(2);
    expect(
      Math.abs(
        countBalineseVisualUnits(wrapped[0]) -
          countBalineseVisualUnits(wrapped[1]),
      ),
    ).toBeLessThanOrEqual(4);
  });
});

describe("wrapBalancedTokens", () => {
  it("wraps spaceless nyejeh tokens cleanly on akshara boundaries without spaces", () => {
    const tokens = [
      "ᬦᬶ",
      "ᬧᬸ",
      "ᬢᬸ",
      "ᬘᬶ",
      "ᬢ᭄ᬢ",
      "ᬦᬶ",
      "ᬭᬶ",
      "ᬫ",
      "ᬧ᭄ᬭ",
      "ᬩᬦ᭄",
    ];
    const total = countBalineseVisualUnits(tokens.join(""));
    const wrapped = wrapBalancedTokens(
      tokens,
      Math.ceil(total / 2),
      countBalineseVisualUnits,
    );

    expect(wrapped.length).toBe(2);
    expect(wrapped.join("")).toBe(tokens.join(""));
    expect(wrapped[0].includes(" ")).toBe(false);
    expect(wrapped[1].includes(" ")).toBe(false);
    expect(wrapped[0].endsWith("\u1B44")).toBe(false);
  });

  it("never places carik siki (᭞) or carik kalih (᭟) at the start of line 2", () => {
    const tokens = ["ᬧᬸ", "ᬢᬸ", "᭞", "ᬫ", "ᬤᬾ", "᭟"];
    const wrapped = wrapBalancedTokens(tokens, 3, countBalineseVisualUnits);
    expect(wrapped.length).toBe(2);
    expect(wrapped[1].startsWith("\u1B5E")).toBe(false);
    expect(wrapped[1].startsWith("\u1B5F")).toBe(false);
    expect(wrapped.join("")).toBe(tokens.join(""));

    expect(wrapBalancedTokens(["ᬧᬸ", "᭟"], 1, countBalineseVisualUnits)).toEqual([
      "ᬧᬸ᭟",
    ]);
  });

  it("keeps trailing adeg-adeg attached to a following Wianjana while allowing breaks before Aksara Suara", () => {
    const smk = ["ᬏᬲ᭄", "ᬏᬫ᭄", "ᬓ"];
    const wrapped = wrapBalancedTokens(smk, 2, countBalineseVisualUnits);
    expect(wrapped).toEqual(["ᬏᬲ᭄", "ᬏᬫ᭄ᬓ"]);
    expect(wrapped.join("")).toBe(smk.join(""));
  });
});

describe("estimateBalineseEmWidth", () => {
  it("treats stacked gantungan and combining vowels as far narrower than separate consonants", () => {
    const stacked = estimateBalineseEmWidth("ᬦ᭄ᬢᬶ");
    const separate = estimateBalineseEmWidth("ᬦᬢᬭ");
    expect(stacked).toBeLessThan(separate);
  });
});

describe("computeCardLayout", () => {
  it("keeps 1-to-5 word names on a single line across both Ornamen and Lontar/Papan themes", () => {
    const samples = [
      "Putu",
      "Muhammad Rizki Firmansyah",
      "Ni Putu Citta Nirima Praban",
    ];

    for (const name of samples) {
      const result = transliterateLatinToBalinese(name);
      for (const isOrnamen of [true, false]) {
        const layout = computeCardLayout({
          balineseText: result.balineseText,
          balineseTokens: result.tokens.map((t) => t.glyph),
          latinText: result.input,
          isOrnamen,
        });

        expect(layout.balineseLines.length).toBe(1);
        expect(layout.balineseLines[0]).toBe(result.balineseText);
        expect(layout.latinLines.length).toBe(1);
      }
    }
  });

  it("wraps extra-long multi-word names into 2 balanced lines on valid akshara boundaries", () => {
    const longName = "I Gusti Ngurah Made Surya Wijaya Kusuma Negara";
    const result = transliterateLatinToBalinese(longName);
    const layout = computeCardLayout({
      balineseText: result.balineseText,
      balineseTokens: result.tokens.map((t) => t.glyph),
      latinText: result.input,
      isOrnamen: true,
    });

    expect(layout.balineseLines.length).toBe(2);
    expect(layout.balineseLines.join("")).toBe(result.balineseText);
    expect(layout.balineseLines[0].includes(" ")).toBe(false);
    expect(layout.balineseLines[1].includes(" ")).toBe(false);
    expect(layout.balineseLines[0].endsWith("\u1B44")).toBe(false);
  });
});
