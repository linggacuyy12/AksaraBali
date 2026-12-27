export interface ExportPlatform {
  isIOS: boolean;
  isAndroid: boolean;
  isInAppBrowser: boolean;
  isMobile: boolean;
  preferShareSheet: boolean;
}

export type CardExportOutcome =
  | "shared"
  | "downloaded"
  | "manual-preview"
  | "cancelled";

export function detectExportPlatform(
  userAgent?: string,
  maxTouchPoints?: number,
): ExportPlatform {
  const ua =
    userAgent ??
    (typeof navigator !== "undefined" ? navigator.userAgent : "");
  const touchPoints =
    maxTouchPoints ??
    (typeof navigator !== "undefined" ? navigator.maxTouchPoints || 0 : 0);

  const isIOS =
    /iPad|iPhone|iPod/i.test(ua) ||
    (/Macintosh/i.test(ua) && touchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const isInAppBrowser =
    /FBAN|FBAV|Instagram|Line\/|MicroMessenger|TikTok|BytedanceWebview|WhatsApp|Snapchat|Twitter|WebView|; wv\)/i.test(
      ua,
    );
  const isMobile =
    isIOS ||
    isAndroid ||
    /Mobile|Tablet|HarmonyOS|Opera Mini|IEMobile/i.test(ua);

  return {
    isIOS,
    isAndroid,
    isInAppBrowser,
    isMobile,
    preferShareSheet: isIOS || isInAppBrowser,
  };
}

export function dataUrlToBlob(dataUrl: string): Blob {
  const [header = "data:image/png;base64", base64 = ""] = dataUrl.split(",");
  const mimeMatch = header.match(/data:([^;]+)/i);
  const mimeType = mimeMatch ? mimeMatch[1] : "image/png";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

export function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    if (typeof canvas.toBlob === "function") {
      try {
        canvas.toBlob((blob) => {
          if (blob) {
            resolve(blob);
            return;
          }
          try {
            resolve(dataUrlToBlob(canvas.toDataURL("image/png")));
          } catch (fallbackErr) {
            reject(fallbackErr);
          }
        }, "image/png");
        return;
      } catch {
        // Fall through to dataURL conversion
      }
    }

    try {
      resolve(dataUrlToBlob(canvas.toDataURL("image/png")));
    } catch (err) {
      reject(err);
    }
  });
}

function triggerBlobDownload(blobUrl: string, filename: string): boolean {
  try {
    const link = document.createElement("a");
    link.download = filename;
    link.href = blobUrl;
    link.rel = "noopener";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}

export async function exportPngCard(params: {
  blob: Blob;
  filename: string;
  title: string;
  platform?: ExportPlatform;
}): Promise<{ outcome: CardExportOutcome; previewUrl: string }> {
  const platform = params.platform ?? detectExportPlatform();
  const previewUrl = URL.createObjectURL(params.blob);

  if (platform.preferShareSheet) {
    if (
      typeof File !== "undefined" &&
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      const file = new File([params.blob], params.filename, {
        type: "image/png",
      });
      const canShareFiles =
        typeof navigator.canShare !== "function" ||
        navigator.canShare({ files: [file] });

      if (canShareFiles) {
        try {
          await navigator.share({
            files: [file],
            title: params.title,
          });
          return { outcome: "shared", previewUrl };
        } catch (err) {
          if ((err as { name?: string })?.name === "AbortError") {
            return { outcome: "cancelled", previewUrl };
          }
        }
      }
    }

    return { outcome: "manual-preview", previewUrl };
  }

  const downloaded = triggerBlobDownload(previewUrl, params.filename);
  return {
    outcome: downloaded ? "downloaded" : "manual-preview",
    previewUrl,
  };
}

/**
 * Split multi-word text into at most two visually balanced lines so long
 * names wrap cleanly without leaving an awkward orphan word.
 */
export function wrapBalancedLines(
  text: string,
  maxWidth: number,
  measure: (sample: string) => number,
): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  if (measure(trimmed) <= maxWidth) return [trimmed];

  const words = trimmed.split(/\s+/);
  if (words.length <= 1) return [trimmed];

  let bestSplit = 1;
  let bestMaxWidth = Number.POSITIVE_INFINITY;

  for (let i = 1; i < words.length; i++) {
    const first = words.slice(0, i).join(" ");
    const second = words.slice(i).join(" ");
    const widest = Math.max(measure(first), measure(second));
    if (widest < bestMaxWidth) {
      bestMaxWidth = widest;
      bestSplit = i;
    }
  }

  return [
    words.slice(0, bestSplit).join(" "),
    words.slice(bestSplit).join(" "),
  ];
}

export interface InkBounds {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  inkWidth: number;
  inkHeight: number;
}

/**
 * Measure the exact rendered pixel bounding box inside an RGBA buffer.
 * Bypasses WebKit/Safari Canvas2D bugs where `measureText` and
 * `textAlign = "center"` miscalculate Balinese/complex-script widths.
 */
export function findInkBounds(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  alphaThreshold = 8,
): InkBounds | null {
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y += 2) {
    const rowOffset = y * width * 4;
    for (let x = 0; x < width; x += 2) {
      if (data[rowOffset + x * 4 + 3] > alphaThreshold) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) return null;

  const pad = 2;
  const paddedMinX = Math.max(0, minX - pad);
  const paddedMinY = Math.max(0, minY - pad);
  const paddedMaxX = Math.min(width - 1, maxX + pad);
  const paddedMaxY = Math.min(height - 1, maxY + pad);

  return {
    minX: paddedMinX,
    minY: paddedMinY,
    maxX: paddedMaxX,
    maxY: paddedMaxY,
    inkWidth: paddedMaxX - paddedMinX + 1,
    inkHeight: paddedMaxY - paddedMinY + 1,
  };
}

/**
 * Count approximate visual base units in Balinese script by ignoring combining
 * vowel/tengenan marks so multi-word names split evenly without relying on
 * inconsistent browser `measureText` metrics.
 */
export function countBalineseVisualUnits(text: string): number {
  const stripped = text.replace(/[\u1B00-\u1B04\u1B34-\u1B44]/g, "");
  return Array.from(stripped).length;
}

/**
 * Split spaceless nyejeh Balinese script into at most two visually balanced
 * lines strictly on complete akshara token boundaries (never splitting a
 * consonant from its attached gantungan or vowel sign).
 */
export function wrapBalancedTokens(
  tokens: string[],
  maxUnits: number,
  measure: (sample: string) => number,
): string[] {
  const nonEmpty = tokens.filter((t) => t.length > 0);
  if (nonEmpty.length === 0) return [];
  const joined = nonEmpty.join("");
  if (nonEmpty.length === 1 || measure(joined) <= maxUnits) {
    return [joined];
  }

  let bestSplit = -1;
  let bestMaxWidth = Number.POSITIVE_INFINITY;

  for (let i = 1; i < nonEmpty.length; i++) {
    // Keep Balinese punctuation (carik siki / carik kalih) glued to the previous syllable,
    // and never split a trailing adeg-adeg from a following Wianjana that shapes as gantungan.
    if (
      nonEmpty[i] === "\u1B5E" ||
      nonEmpty[i] === "\u1B5F" ||
      (nonEmpty[i - 1].endsWith("\u1B44") &&
        /^[\u1B13-\u1B33]/.test(nonEmpty[i]))
    ) {
      continue;
    }
    const first = nonEmpty.slice(0, i).join("");
    const second = nonEmpty.slice(i).join("");
    const widest = Math.max(measure(first), measure(second));
    if (widest < bestMaxWidth) {
      bestMaxWidth = widest;
      bestSplit = i;
    }
  }

  if (bestSplit === -1) {
    return [joined];
  }

  return [
    nonEmpty.slice(0, bestSplit).join(""),
    nonEmpty.slice(bestSplit).join(""),
  ];
}

export interface CardTextLayout {
  balineseLines: string[];
  balineseFontPx: number;
  latinLines: string[];
  latinFontPx: number;
}

const WIDE_WIANJANA = new Set([
  "\u1B16",
  "\u1B17",
  "\u1B1B",
  "\u1B1C",
  "\u1B21",
  "\u1B31",
]);

const GEMPELAN_WIANJANA = new Set([
  "\u1B27",
  "\u1B28",
  "\u1B31",
  "\u1B32",
  "\u1B33",
]);

const ZERO_WIDTH_BALINESE_MARKS = new Set([
  "\u1B00",
  "\u1B01",
  "\u1B02",
  "\u1B03",
  "\u1B34",
  "\u1B36",
  "\u1B37",
  "\u1B38",
  "\u1B39",
  "\u1B3A",
  "\u1B42",
]);

const POST_BASE_SPACING_MARKS = new Set([
  "\u1B04",
  "\u1B35",
  "\u1B3B",
  "\u1B3C",
  "\u1B3D",
  "\u1B43",
]);

/**
 * Estimate horizontal advance width (in em) of Balinese Unicode sequences
 * so live CSS preview and Canvas2D export share identical line-break decisions
 * without relying on inconsistent browser `measureText` metrics.
 */
export function estimateBalineseEmWidth(text: string): number {
  const chars = Array.from(text);
  let width = 0;

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const prev = i > 0 ? chars[i - 1] : "";
    const next = i + 1 < chars.length ? chars[i + 1] : "";

    if (ZERO_WIDTH_BALINESE_MARKS.has(ch)) {
      continue;
    }

    if (ch === "\u1B44") {
      width += /^[\u1B13-\u1B33]/.test(next) ? 0 : 0.52;
      continue;
    }

    if (/^[\u1B13-\u1B33]/.test(ch)) {
      if (prev === "\u1B44") {
        width += GEMPELAN_WIANJANA.has(ch) ? 0.82 : 0.08;
      } else {
        width += WIDE_WIANJANA.has(ch) ? 1.22 : 1.05;
      }
      continue;
    }

    if (/^[\u1B05-\u1B12\u1B50-\u1B59]/.test(ch)) {
      width += 1.1;
      continue;
    }

    if (ch === "\u1B40" || ch === "\u1B41") {
      width += 1.15;
      continue;
    }

    if (ch === "\u1B3E" || ch === "\u1B3F") {
      width += 0.65;
      continue;
    }

    if (POST_BASE_SPACING_MARKS.has(ch)) {
      width += 0.52;
      continue;
    }

    if (ch === "\u1B5E") {
      width += 0.55;
      continue;
    }

    if (ch === "\u1B5F") {
      width += 0.72;
      continue;
    }

    if (ch === " ") {
      width += 0.45;
      continue;
    }

    width += 0.85;
  }

  return width;
}

function clampPx(min: number, value: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/**
 * Shared single-source-of-truth text layout for both the live preview card
 * and the 1200x630 PNG export canvas.
 */
export function computeCardLayout(params: {
  balineseText: string;
  balineseTokens: string[];
  latinText: string;
  isOrnamen: boolean;
}): CardTextLayout {
  const { balineseText, balineseTokens, latinText, isOrnamen } = params;
  const maxWidth = isOrnamen ? 672 : 1008;
  const usableBalineseWidth = maxWidth * 0.95;

  const nonEmptyTokens = balineseTokens.filter((t) => t.length > 0);
  const fullBalinese =
    balineseText || nonEmptyTokens.join("");
  const totalEm = Math.max(1, estimateBalineseEmWidth(fullBalinese));

  const maxSingleBalinesePx = isOrnamen ? 96 : 108;
  const minSingleBalinesePx = isOrnamen ? 44 : 50;
  const idealSinglePx = Math.floor(usableBalineseWidth / totalEm);

  let balineseLines: string[] = [fullBalinese];
  let balineseFontPx = clampPx(32, idealSinglePx, maxSingleBalinesePx);

  if (idealSinglePx < minSingleBalinesePx && nonEmptyTokens.length > 1) {
    const wrapped = wrapBalancedTokens(
      nonEmptyTokens,
      totalEm / 2,
      estimateBalineseEmWidth,
    );
    if (wrapped.length === 2) {
      const widestLineEm = Math.max(
        1,
        estimateBalineseEmWidth(wrapped[0]),
        estimateBalineseEmWidth(wrapped[1]),
      );
      balineseLines = wrapped;
      balineseFontPx = clampPx(
        isOrnamen ? 36 : 42,
        Math.floor(usableBalineseWidth / widestLineEm),
        isOrnamen ? 68 : 78,
      );
    }
  }

  const upperLatin = latinText.trim().toUpperCase();
  const measureLatinEm = (sample: string) => Array.from(sample).length * 0.77;
  const usableLatinWidth = maxWidth * 0.96;
  const maxSingleLatinPx = isOrnamen ? 23 : 27;
  const minSingleLatinPx = isOrnamen ? 17 : 19;

  const totalLatinEm = Math.max(1, measureLatinEm(upperLatin));
  const idealLatinSinglePx = Math.floor(usableLatinWidth / totalLatinEm);

  let latinLines: string[] = upperLatin ? [upperLatin] : [""];
  let latinFontPx = clampPx(12, idealLatinSinglePx, maxSingleLatinPx);

  if (
    upperLatin &&
    idealLatinSinglePx < minSingleLatinPx &&
    upperLatin.includes(" ")
  ) {
    const wrappedLatin = wrapBalancedLines(
      upperLatin,
      totalLatinEm / 2,
      measureLatinEm,
    );
    if (wrappedLatin.length === 2) {
      const widestLatinEm = Math.max(
        1,
        measureLatinEm(wrappedLatin[0]),
        measureLatinEm(wrappedLatin[1]),
      );
      latinLines = wrappedLatin;
      latinFontPx = clampPx(
        isOrnamen ? 14 : 16,
        Math.floor(usableLatinWidth / widestLatinEm),
        isOrnamen ? 20 : 23,
      );
    }
  }

  return {
    balineseLines,
    balineseFontPx,
    latinLines,
    latinFontPx,
  };
}
