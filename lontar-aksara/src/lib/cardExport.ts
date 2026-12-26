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

export function triggerBlobDownload(blobUrl: string, filename: string): boolean {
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
