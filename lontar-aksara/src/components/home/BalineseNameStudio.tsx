import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Copy, Download, RotateCcw, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SegmentedTabs } from "@/components/ui/SegmentedTabs";
import { assetUrl } from "@/lib/assets";
import {
  canvasToPngBlob,
  countBalineseVisualUnits,
  exportPngCard,
  findInkBounds,
  wrapBalancedLines,
  wrapBalancedTokens,
  type InkBounds,
} from "@/lib/cardExport";
import {
  MAX_TRANSLITERATION_LENGTH,
  transliterateLatinToBalinese,
} from "@/lib/balineseEngine";
import { cn } from "@/lib/utils";

type CardThemeId = "ornamen" | "lontar" | "papan";

interface CardThemeConfig {
  id: CardThemeId;
  labelId: string;
  labelEn: string;
  previewClass: string;
  scriptClass: string;
  latinClass: string;
  metaClass: string;
  ruleClass: string;
}

const CARD_THEMES: CardThemeConfig[] = [
  {
    id: "ornamen",
    labelId: "Ornamen Bali",
    labelEn: "Balinese Ornament",
    previewClass: "bg-[#0C0C0F] text-[#FFFFFF] border-[#F0CE86]/45",
    scriptClass: "text-[#FFFFFF]",
    latinClass: "text-[#F0CE86]",
    metaClass: "text-[#D4D4DC]",
    ruleClass: "border-[#F0CE86]/32",
  },
  {
    id: "lontar",
    labelId: "Lontar",
    labelEn: "Lontar",
    previewClass:
      "bg-gradient-to-br from-[#DEC08A] via-[#C79E5E] to-[#B48848] text-[#161412] border-[#6E4E2B]/55",
    scriptClass: "text-[#161412]",
    latinClass: "text-[#4A3217]",
    metaClass: "text-[#4A3217]/85",
    ruleClass: "border-[#6E4E2B]/35",
  },
  {
    id: "papan",
    labelId: "Papan Putih",
    labelEn: "White Plaque",
    previewClass: "bg-[#FFFFFF] text-[#09090B] border-[#D4D4D8]",
    scriptClass: "text-[#09090B]",
    latinClass: "text-[#52525B]",
    metaClass: "text-[#52525B]",
    ruleClass: "border-[#E4E4E7]",
  },
];

const NAME_PRESETS = ["Putu", "Made", "Nyoman", "Ketut", "Lingga", "Ayu", "Rahajeng"];

const imageCache = new Map<string, Promise<HTMLImageElement | null>>();

function loadImage(src: string): Promise<HTMLImageElement | null> {
  const cached = imageCache.get(src);
  if (cached) return cached;

  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    if (/^https?:\/\//i.test(src)) {
      img.crossOrigin = "anonymous";
    }
    img.onload = () => resolve(img);
    img.onerror = () => {
      imageCache.delete(src);
      resolve(null);
    };
    img.src = src;
  });

  imageCache.set(src, promise);
  return promise;
}

function warmCardAssets(themeId: CardThemeId) {
  const logoSrc = assetUrl(
    themeId === "ornamen"
      ? "/images/logo-mark.webp"
      : "/images/logo-mark-light.webp",
  );
  void loadImage(logoSrc);
  if (themeId === "ornamen") {
    void loadImage(assetUrl("/images/kartu-ornamen-bali.webp"));
  }
}

function renderBalineseLineToScratch(
  text: string,
  fontSize: number,
  color: string,
): { canvas: HTMLCanvasElement; bounds: InkBounds } | null {
  try {
    const scratch = document.createElement("canvas");
    const scratchWidth = Math.max(
      1600,
      Math.min(4096, Math.ceil(text.length * fontSize * 1.15) + 320),
    );
    const scratchHeight = Math.ceil(fontSize * 3.2);
    scratch.width = scratchWidth;
    scratch.height = scratchHeight;

    const sctx = scratch.getContext("2d");
    if (!sctx) return null;

    // Always draw left-aligned with no maxWidth to avoid Safari/WebKit's
    // Canvas2D bug where `textAlign = "center"` shifts Balinese script right.
    sctx.textAlign = "left";
    sctx.textBaseline = "alphabetic";
    sctx.fillStyle = color;
    sctx.font = `600 ${fontSize}px "Noto Sans Balinese Local", "Noto Sans Balinese", sans-serif`;
    sctx.fillText(text, 120, Math.round(scratchHeight * 0.56));

    const imageData = sctx.getImageData(0, 0, scratchWidth, scratchHeight);
    const bounds = findInkBounds(
      imageData.data,
      scratchWidth,
      scratchHeight,
    );
    if (!bounds) return null;

    return { canvas: scratch, bounds };
  } catch {
    return null;
  }
}

function drawCardCanvas(
  canvas: HTMLCanvasElement,
  themeId: CardThemeId,
  balineseText: string,
  balineseTokens: string[],
  latinDisplay: string,
  tagline: string,
  logoImg: HTMLImageElement | null,
  ornamenBgImg: HTMLImageElement | null,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = 1200;
  const h = 630;
  canvas.width = w;
  canvas.height = h;

  const isOrnamen = themeId === "ornamen";
  const sidePad = isOrnamen ? 264 : 96;
  const maxWidth = w - sidePad * 2;

  // Background by theme
  if (isOrnamen) {
    if (ornamenBgImg) {
      ctx.drawImage(ornamenBgImg, 0, 0, w, h);
    } else {
      ctx.fillStyle = "#0C0C0F";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(230,194,122,0.28)";
      ctx.lineWidth = 2;
      ctx.strokeRect(48, 48, w - 96, h - 96);
    }
  } else if (themeId === "lontar") {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#DEC08A");
    bg.addColorStop(0.55, "#C79E5E");
    bg.addColorStop(1, "#B48848");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle palm-leaf horizontal fiber lines
    ctx.strokeStyle = "rgba(110,78,43,0.22)";
    ctx.lineWidth = 1.5;
    for (let y = 70; y < h - 40; y += 52) {
      ctx.beginPath();
      ctx.moveTo(40, y);
      ctx.lineTo(w - 40, y);
      ctx.stroke();
    }

    // Left and right binding holes
    ctx.fillStyle = "#161412";
    ctx.beginPath();
    ctx.arc(82, h / 2, 16, 0, Math.PI * 2);
    ctx.arc(w - 82, h / 2, 16, 0, Math.PI * 2);
    ctx.fill();

    // Inner frame
    ctx.strokeStyle = "rgba(110,78,43,0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 42, w - 84, h - 84);
  } else {
    // Plain minimalist white plaque (Papan Putih)
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "#E4E4E7";
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, w - 96, h - 96);
  }

  // Palette by theme (high-contrast crisp tones)
  const metaColor =
    isOrnamen ? "#D4D4DC" : themeId === "lontar" ? "#4A3217" : "#52525B";
  const accentColor =
    isOrnamen ? "#F0CE86" : themeId === "lontar" ? "#4A3217" : "#52525B";
  const primaryColor =
    isOrnamen ? "#FFFFFF" : themeId === "lontar" ? "#161412" : "#09090B";
  const dividerColor =
    isOrnamen
      ? "rgba(240,206,134,0.34)"
      : themeId === "papan"
        ? "#E4E4E7"
        : "rgba(110,78,43,0.4)";

  // Eyebrow top row
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = metaColor;
  ctx.font = isOrnamen
    ? '500 14px "IBM Plex Mono", monospace'
    : '500 18px "IBM Plex Mono", monospace';
  ctx.fillText(isOrnamen ? "KARTU AKSARA" : "KARTU AKSARA · NAVAKSARA", sidePad, 96);

  ctx.textAlign = "right";
  ctx.fillText("WARISAN BALI", w - sidePad, 96);

  // Render Balinese script via untainted scratch canvas + exact ink bounds
  // so WebKit/iOS Safari centers and wraps glyphs accurately inside safe bounds.
  const boxTop = 142;
  const boxBottom = 386;
  const boxH = boxBottom - boxTop;
  const boxCenterY = (boxTop + boxBottom) / 2;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const singleBaseSize = isOrnamen ? 96 : 108;
  const single = renderBalineseLineToScratch(
    balineseText,
    singleBaseSize,
    primaryColor,
  );

  if (single) {
    let drewTwoLines = false;
    if (single.bounds.inkWidth > maxWidth * 1.2 && balineseTokens.length > 1) {
      const targetUnits = Math.max(
        1,
        Math.ceil(countBalineseVisualUnits(balineseText) / 2),
      );
      const wrapped = wrapBalancedTokens(
        balineseTokens,
        targetUnits,
        countBalineseVisualUnits,
      );
      if (wrapped.length === 2) {
        const twoLineSize = isOrnamen ? 78 : 88;
        const line1 = renderBalineseLineToScratch(
          wrapped[0],
          twoLineSize,
          primaryColor,
        );
        const line2 = renderBalineseLineToScratch(
          wrapped[1],
          twoLineSize,
          primaryColor,
        );
        if (line1 && line2) {
          const gap = 22;
          const combinedW = Math.max(
            line1.bounds.inkWidth,
            line2.bounds.inkWidth,
          );
          const combinedH =
            line1.bounds.inkHeight + gap + line2.bounds.inkHeight;
          const scale = Math.min(1, maxWidth / combinedW, boxH / combinedH);
          const startY = boxCenterY - (combinedH * scale) / 2;

          ctx.drawImage(
            line1.canvas,
            line1.bounds.minX,
            line1.bounds.minY,
            line1.bounds.inkWidth,
            line1.bounds.inkHeight,
            w / 2 - (line1.bounds.inkWidth * scale) / 2,
            startY,
            line1.bounds.inkWidth * scale,
            line1.bounds.inkHeight * scale,
          );
          ctx.drawImage(
            line2.canvas,
            line2.bounds.minX,
            line2.bounds.minY,
            line2.bounds.inkWidth,
            line2.bounds.inkHeight,
            w / 2 - (line2.bounds.inkWidth * scale) / 2,
            startY + (line1.bounds.inkHeight + gap) * scale,
            line2.bounds.inkWidth * scale,
            line2.bounds.inkHeight * scale,
          );
          drewTwoLines = true;
        }
      }
    }

    if (!drewTwoLines) {
      const scale = Math.min(
        1,
        maxWidth / single.bounds.inkWidth,
        boxH / single.bounds.inkHeight,
      );
      const drawW = single.bounds.inkWidth * scale;
      const drawH = single.bounds.inkHeight * scale;
      ctx.drawImage(
        single.canvas,
        single.bounds.minX,
        single.bounds.minY,
        single.bounds.inkWidth,
        single.bounds.inkHeight,
        w / 2 - drawW / 2,
        boxCenterY - drawH / 2,
        drawW,
        drawH,
      );
    }
  } else {
    ctx.textAlign = "center";
    ctx.fillStyle = primaryColor;
    ctx.font = `600 ${isOrnamen ? 64 : 76}px "Noto Sans Balinese Local", "Noto Sans Balinese", sans-serif`;
    ctx.fillText(balineseText, w / 2, h * 0.37, maxWidth);
  }

  // Latin uppercase subtitle placed well below Balinese descenders
  ctx.textAlign = "center";
  ctx.fillStyle = accentColor;
  const upperLatin = latinDisplay.toUpperCase();
  const setLatinFont = (size: number) => {
    ctx.font = `600 ${size}px "IBM Plex Mono", monospace`;
  };
  let latinSize = isOrnamen ? 23 : 28;
  const latinSingleLineMin = isOrnamen ? 17 : 20;
  setLatinFont(latinSize);

  while (
    ctx.measureText(upperLatin).width > maxWidth &&
    latinSize > latinSingleLineMin
  ) {
    latinSize -= 2;
    setLatinFont(latinSize);
  }

  let latinLines: string[] = [upperLatin];
  if (ctx.measureText(upperLatin).width > maxWidth && upperLatin.includes(" ")) {
    const latinTwoLineMin = isOrnamen ? 15 : 18;
    latinLines = wrapBalancedLines(upperLatin, maxWidth, (s) =>
      ctx.measureText(s).width,
    );
    while (
      latinLines.some((line) => ctx.measureText(line).width > maxWidth) &&
      latinSize > latinTwoLineMin
    ) {
      latinSize -= 1;
      setLatinFont(latinSize);
      latinLines = wrapBalancedLines(upperLatin, maxWidth, (s) =>
        ctx.measureText(s).width,
      );
    }
  }

  if (latinLines.length === 1) {
    ctx.fillText(latinLines[0], w / 2, h * 0.695, maxWidth);
  } else {
    const latinLineHeight = latinSize * 1.35;
    const latinCenterY = h * 0.695;
    ctx.fillText(
      latinLines[0],
      w / 2,
      latinCenterY - latinLineHeight * 0.48,
      maxWidth,
    );
    ctx.fillText(
      latinLines[1],
      w / 2,
      latinCenterY + latinLineHeight * 0.52,
      maxWidth,
    );
  }

  // Divider line near bottom
  ctx.strokeStyle = dividerColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(sidePad, h - 134);
  ctx.lineTo(w - sidePad, h - 134);
  ctx.stroke();

  // Bottom footer row
  const logoSize = isOrnamen ? 28 : 36;
  const textX = logoImg ? sidePad + logoSize + 12 : sidePad;
  if (logoImg) {
    ctx.drawImage(logoImg, sidePad, h - 88 - logoSize / 2, logoSize, logoSize);
  }

  ctx.textAlign = "left";
  ctx.fillStyle = primaryColor;
  ctx.font = isOrnamen
    ? '700 20px "Bricolage Grotesque", sans-serif'
    : '700 24px "Bricolage Grotesque", sans-serif';
  ctx.fillText("Navaksara", textX, h - 88);
  const brandWidth = ctx.measureText("Navaksara").width;

  ctx.fillStyle = accentColor;
  ctx.font = isOrnamen
    ? '500 20px "Noto Sans Balinese Local", "Noto Sans Balinese", sans-serif'
    : '500 26px "Noto Sans Balinese Local", "Noto Sans Balinese", sans-serif';
  ctx.fillText("ᬦᬯᬓ᭄ᬱᬭ", textX + brandWidth + (isOrnamen ? 10 : 14), h - 88);

  ctx.textAlign = "right";
  ctx.fillStyle = metaColor;
  ctx.font = isOrnamen
    ? '500 13px "IBM Plex Mono", monospace'
    : '500 17px "IBM Plex Mono", monospace';
  ctx.fillText(tagline, w - sidePad, h - 88);
}

function slugifyName(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || "aksara";
}

export function BalineseNameStudio() {
  const { language } = useLanguage();
  const [nameInput, setNameInput] = useState("Putu");
  const [themeId, setThemeId] = useState<CardThemeId>("ornamen");
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportStatus, setExportStatus] = useState<
    "idle" | "downloaded" | "shared" | "manual-preview"
  >("idle");
  const [previewCard, setPreviewCard] = useState<{
    url: string;
    filename: string;
  } | null>(null);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const previewUrlRef = useRef<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleInsertAcuteE = () => {
    const input = inputRef.current;
    const start = input?.selectionStart ?? nameInput.length;
    const end = input?.selectionEnd ?? start;
    const nextValue = `${nameInput.slice(0, start)}é${nameInput.slice(end)}`.slice(
      0,
      MAX_TRANSLITERATION_LENGTH,
    );
    const nextCaret = Math.min(start + 1, nextValue.length);
    setNameInput(nextValue);
    setExportStatus("idle");
    warmCardAssets(themeId);
    requestAnimationFrame(() => {
      const el = inputRef.current;
      if (!el) return;
      el.focus({ preventScroll: true });
      el.setSelectionRange(nextCaret, nextCaret);
    });
  };

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
        previewUrlRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!saveModalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSaveModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [saveModalOpen]);

  const replacePreviewCard = (url: string, filename: string) => {
    if (previewUrlRef.current && previewUrlRef.current !== url) {
      URL.revokeObjectURL(previewUrlRef.current);
    }
    previewUrlRef.current = url;
    setPreviewCard({ url, filename });
  };

  const result = useMemo(() => transliterateLatinToBalinese(nameInput), [nameInput]);
  const activeTheme =
    CARD_THEMES.find((t) => t.id === themeId) ?? CARD_THEMES[0];

  const hasText = result.balineseText.trim().length > 0;
  const displayBalinese = hasText ? result.balineseText : "ᬧᬸᬢᬸ";
  const displayLatin = hasText ? result.input.trim() : "Putu";
  const isLongBalinese =
    displayBalinese.length > (themeId === "ornamen" ? 26 : 28);
  const isLongLatin = displayLatin.length > 26;

  const handleCopy = async () => {
    if (!hasText) return;
    try {
      await navigator.clipboard.writeText(result.balineseText);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = result.balineseText;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2000);
  };

  const handleDownload = async () => {
    if (!hasText || isExporting) return;
    setIsExporting(true);
    try {
      if ("fonts" in document) {
        await document.fonts.ready;
      }
      const logoSrc = assetUrl(
        themeId === "ornamen"
          ? "/images/logo-mark.webp"
          : "/images/logo-mark-light.webp",
      );
      const [logoImg, ornamenBgImg] = await Promise.all([
        loadImage(logoSrc),
        themeId === "ornamen"
          ? loadImage(assetUrl("/images/kartu-ornamen-bali.webp"))
          : Promise.resolve(null),
      ]);
      const canvas = document.createElement("canvas");
      const tagline =
        language === "en" ? "LEARN BALINESE SCRIPT" : "PELAJARI AKSARA BALI";
      drawCardCanvas(
        canvas,
        themeId,
        result.balineseText,
        result.tokens.map((t) => t.glyph),
        result.input.trim(),
        tagline,
        logoImg,
        ornamenBgImg,
      );

      const blob = await canvasToPngBlob(canvas);
      const filename = `navaksara-${slugifyName(result.input)}.png`;
      const { outcome, previewUrl } = await exportPngCard({
        blob,
        filename,
        title: `Navaksara · ${result.input.trim()}`,
      });

      replacePreviewCard(previewUrl, filename);

      if (outcome === "manual-preview") {
        setExportStatus("manual-preview");
        setSaveModalOpen(true);
      } else if (outcome === "downloaded" || outcome === "shared") {
        setExportStatus(outcome);
      } else {
        setExportStatus("idle");
      }
    } catch {
      setExportStatus("idle");
    } finally {
      setIsExporting(false);
    }
  };

  const notes = language === "en" ? result.notesEn : result.notesId;

  return (
    <section
      id="kartu-aksara"
      aria-labelledby="kartu-aksara-heading"
      className="nv-flow-studio nv-cv-auto relative overflow-x-clip border-t border-line py-12 sm:py-16 lg:py-24 [@media(orientation:landscape)_and_(max-height:520px)]:py-10 text-chalk scroll-mt-[var(--nv-nav-h)]"
    >
      <div
        aria-hidden="true"
        className="nv-arch-grid-dark pointer-events-none absolute inset-0 max-w-7xl mx-auto z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto nv-safe-x">
        <div className="grid grid-cols-1 [@media(min-width:640px)_and_(orientation:landscape)]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-8 lg:gap-14 items-start">
          {/* Left Column: Heading, Input, Presets, Live Breakdown */}
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="nv-tridatu-bar block h-[2px] w-8 shrink-0" />
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-graphite">
                {language === "en" ? "02 · Name Card Studio" : "02 · Kartu Aksara Bali"}
              </p>
            </div>

            <h2
              id="kartu-aksara-heading"
              className="mt-4 font-display text-[clamp(1.75rem,6.4vw,3.35rem)] leading-[1.06] tracking-[-0.018em] text-chalk"
            >
              {language === "en" ? (
                <>
                  Write your name
                  <span className="block text-champagne">in Balinese Script.</span>
                </>
              ) : (
                <>
                  Tulis namamu
                  <span className="block text-champagne">dalam Aksara Bali.</span>
                </>
              )}
            </h2>

            <p className="mt-4 max-w-[34rem] text-[15.5px] leading-[1.68] text-graphite">
              {language === "en"
                ? "Type any name or Balinese greeting to see how each syllable is written, then save the card as an image."
                : "Ketik nama atau sapaan Bali untuk melihat cara tulis tiap suku katanya, lalu simpan kartunya jadi gambar."}
            </p>

            {/* Input Field */}
            <div className="mt-7">
              <div className="flex items-center justify-between gap-2 mb-2">
                <label
                  htmlFor="kartu-name-input"
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-chalk/85"
                >
                  {language === "en" ? "Your name or word" : "Nama atau kata"}
                </label>
                <span className="font-mono text-[11px] text-graphite tabular-nums">
                  {nameInput.length}/{MAX_TRANSLITERATION_LENGTH}
                </span>
              </div>

              <div className="relative flex items-center">
                <input
                  ref={inputRef}
                  id="kartu-name-input"
                  type="text"
                  value={nameInput}
                  maxLength={MAX_TRANSLITERATION_LENGTH}
                  onChange={(event) => {
                    setNameInput(event.target.value);
                    setExportStatus("idle");
                  }}
                  onFocus={() => warmCardAssets(themeId)}
                  placeholder={language === "en" ? "Example: Putu" : "Contoh: Putu"}
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full h-13 rounded-[8px] border border-line bg-obsidian-surface pl-4 pr-12 text-[17px] font-medium text-chalk placeholder:text-graphite/60 focus:border-champagne focus:outline-none transition-colors"
                />
                {nameInput.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setNameInput("");
                      setExportStatus("idle");
                      inputRef.current?.focus();
                    }}
                    aria-label={language === "en" ? "Clear input" : "Hapus teks"}
                    title={language === "en" ? "Clear" : "Hapus"}
                    className="absolute right-2 grid size-9 place-items-center rounded-[6px] text-graphite hover:text-chalk hover:bg-tint transition-colors cursor-pointer"
                  >
                    <RotateCcw className="size-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2.5 rounded-[8px] border border-champagne/35 bg-champagne/[0.07] px-3.5 py-2.5">
                <p className="text-xs leading-relaxed text-chalk/90 min-w-0 flex-1">
                  {language === "en" ? (
                    <>
                      Tip: type{" "}
                      <strong className="font-mono text-champagne font-semibold">
                        é
                      </strong>{" "}
                      for a sharp &apos;é&apos; sound (like Déwa, Kadék, Saté);
                      plain{" "}
                      <code className="font-mono text-chalk">e</code> reads as
                      soft &apos;e&apos;.
                    </>
                  ) : (
                    <>
                      Penting: ketik{" "}
                      <strong className="font-mono text-champagne font-semibold">
                        é
                      </strong>{" "}
                      untuk bunyi &apos;é&apos; tegas (seperti Déwa, Kadék,
                      Saté), sedangkan{" "}
                      <code className="font-mono text-chalk">e</code> biasa
                      dibaca &apos;e&apos; lemah.
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={handleInsertAcuteE}
                  className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-[6px] border border-champagne/55 bg-obsidian-surface px-3 py-1.5 font-mono text-xs font-semibold text-champagne hover:bg-champagne hover:text-obsidian transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
                >
                  {language === "en" ? "Insert é" : "Sisipkan é"}
                </button>
              </div>

              {/* Quick Name Presets */}
              <div className="mt-3 flex flex-wrap gap-2">
                {NAME_PRESETS.map((preset) => {
                  const isActive = nameInput.trim().toLowerCase() === preset.toLowerCase();
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setNameInput(preset);
                        setExportStatus("idle");
                      }}
                      className={cn(
                        "min-h-11 px-3 py-2 rounded-[6px] border font-mono text-[11px] tracking-[0.06em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne",
                        isActive
                          ? "bg-chalk text-obsidian border-chalk font-semibold"
                          : "bg-obsidian-surface text-graphite border-line hover:border-champagne hover:text-chalk",
                      )}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Syllable Breakdown */}
            <div className="mt-7 rounded-[10px] border border-line bg-obsidian-surface p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-graphite">
                  {language === "en" ? "Syllable Breakdown" : "Rincian Suku Kata"}
                </p>
                {hasText && (
                  <span className="font-mono text-[10.5px] text-champagne tabular-nums">
                    {result.tokens.filter((t) => !t.isSpace).length}{" "}
                    {language === "en" ? "parts" : "unsur"}
                  </span>
                )}
              </div>

              {hasText ? (
                <div className="flex flex-wrap gap-2">
                  {result.tokens.map((token, idx) =>
                    token.isSpace ? (
                      <div
                        key={`space-${idx}`}
                        aria-hidden="true"
                        className="w-3 self-stretch flex items-center justify-center"
                      >
                        <span className="w-px h-8 bg-line" />
                      </div>
                    ) : (
                      <div
                        key={`${token.latin}-${idx}`}
                        className="flex flex-col items-center justify-between min-w-[66px] rounded-[6px] border border-line bg-obsidian-elevated px-2.5 py-2"
                      >
                        <span
                          className="font-balinese text-[26px] leading-snug text-champagne"
                          lang="ban"
                        >
                          {token.glyph}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-chalk mt-0.5">
                          {token.latin}
                        </span>
                        {token.ruleId && (
                          <span className="font-mono text-[9px] text-graphite mt-0.5 text-center leading-tight">
                            {language === "en" ? token.ruleEn : token.ruleId}
                          </span>
                        )}
                      </div>
                    ),
                  )}
                </div>
              ) : (
                <p className="text-[13.5px] text-graphite">
                  {language === "en"
                    ? "Enter a name above to inspect its Balinese syllables."
                    : "Masukkan nama di atas untuk melihat rincian suku kata Bali."}
                </p>
              )}

              {notes.length > 0 && (
                <ul className="mt-4 pt-3 border-t border-line space-y-1.5 text-[12.5px] text-graphite leading-relaxed">
                  {notes.slice(0, 2).map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1 rounded-full bg-tridatu shrink-0"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Right Column: Live Card Preview & Export Controls */}
          <div className="min-w-0 max-w-[520px] [@media(min-width:640px)_and_(orientation:landscape)]:max-w-none md:max-w-none mx-auto w-full flex flex-col gap-4">
            {/* Theme Selector */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-graphite">
                {language === "en" ? "Card Style" : "Gaya Kartu"}
              </p>
              <SegmentedTabs
                items={CARD_THEMES.map((theme) => ({
                  value: theme.id,
                  label: language === "en" ? theme.labelEn : theme.labelId,
                }))}
                value={themeId}
                onChange={(nextThemeId) => {
                  setThemeId(nextThemeId);
                  setExportStatus("idle");
                  warmCardAssets(nextThemeId);
                }}
                role="radiogroup"
                ariaLabel={language === "en" ? "Card style" : "Gaya kartu"}
                className="grid w-full grid-cols-3 xl:inline-flex xl:w-auto rounded-[10px] border border-line bg-obsidian-surface p-1 gap-1"
                thumbClassName="rounded-[7px] bg-chalk"
                itemClassName="min-h-11 sm:min-h-10 min-w-0 px-1.5 sm:px-3 py-2 sm:py-1.5 rounded-[7px] font-mono text-[10px] sm:text-[10.5px] leading-tight text-center uppercase tracking-[0.04em] sm:tracking-[0.08em] xl:whitespace-nowrap"
                activeItemClassName="text-obsidian font-semibold"
                inactiveItemClassName="text-graphite hover:text-chalk"
              />
            </div>

            {/* Live Shareable Card Preview */}
            <div
              className={cn(
                "relative aspect-[1200/630] w-full rounded-[14px] border overflow-hidden shadow-[0_32px_68px_-32px_rgba(0,0,0,0.9)] flex flex-col justify-between transition-colors duration-300",
                themeId === "ornamen"
                  ? "py-2.5 sm:py-6 px-[20.5%] sm:px-[22%]"
                  : "p-3.5 sm:p-7",
                activeTheme.previewClass,
              )}
            >
              {/* Carved Balinese ornament plaque artwork (Ornamen Bali) */}
              {themeId === "ornamen" && (
                <img
                  src={assetUrl("/images/kartu-ornamen-bali.webp")}
                  alt=""
                  aria-hidden="true"
                  width={1200}
                  height={630}
                  loading="lazy"
                  decoding="async"
                  className="pointer-events-none absolute inset-0 size-full object-cover"
                />
              )}

              {/* Subtle palm-leaf lines & binding holes for Lontar */}
              {themeId === "lontar" && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-30 bg-[repeating-linear-gradient(180deg,transparent_0_26px,#6E4E2B_26px_27px)]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 size-2 sm:size-3 rounded-full bg-[#161412]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 size-2 sm:size-3 rounded-full bg-[#161412]"
                  />
                </>
              )}

              {/* Subtle inner frame for Lontar & Papan Putih */}
              {themeId !== "ornamen" && (
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-2 sm:inset-4 border rounded-[8px]",
                    activeTheme.ruleClass,
                  )}
                />
              )}

              {/* Top Card Row */}
              <div
                className={cn(
                  "relative flex items-center justify-between gap-2 font-mono uppercase tracking-[0.14em]",
                  themeId === "ornamen"
                    ? "text-[7.5px] sm:text-[9.5px]"
                    : "text-[8.5px] sm:text-[10.5px]",
                )}
              >
                <span className={cn(activeTheme.metaClass, "whitespace-nowrap")}>
                  Kartu Aksara
                </span>
                <span
                  className={cn(
                    activeTheme.metaClass,
                    "whitespace-nowrap",
                    themeId === "ornamen" && "hidden sm:inline",
                  )}
                >
                  Warisan Bali
                </span>
              </div>

              {/* Center Script Display */}
              <div
                className={cn(
                  "relative flex flex-col items-center justify-center text-center my-auto py-0.5 sm:py-2 transition-opacity duration-200",
                  themeId === "ornamen" ? "px-0.5 sm:px-1" : "px-3 sm:px-4",
                  !hasText && "opacity-35",
                )}
              >
                <p
                  lang="ban"
                  className={cn(
                    "font-balinese pb-1 sm:pb-2.5 break-words text-balance max-w-full",
                    isLongBalinese
                      ? themeId === "ornamen"
                        ? "text-[clamp(0.76rem,2.35vw,1.42rem)] leading-[1.4] sm:leading-[1.5]"
                        : "text-[clamp(0.9rem,2.85vw,1.85rem)] leading-[1.42] sm:leading-[1.52]"
                      : themeId === "ornamen"
                        ? displayBalinese.length > 14
                          ? "text-[clamp(0.95rem,3.1vw,1.95rem)] leading-[1.46] sm:leading-[1.58]"
                          : "text-[clamp(1.15rem,4.1vw,2.6rem)] leading-[1.46] sm:leading-[1.58]"
                        : displayBalinese.length > 16
                          ? "text-[clamp(1.15rem,3.8vw,2.65rem)] leading-[1.46] sm:leading-[1.58]"
                          : "text-[clamp(1.45rem,5vw,3.35rem)] leading-[1.46] sm:leading-[1.58]",
                    activeTheme.scriptClass,
                  )}
                >
                  {hasText
                    ? result.tokens.map((token, idx) => {
                        const prevGlyph =
                          idx > 0 ? result.tokens[idx - 1].glyph : "";
                        const allowBreak =
                          idx > 0 &&
                          token.glyph !== "\u1B5E" &&
                          token.glyph !== "\u1B5F" &&
                          !(
                            prevGlyph.endsWith("\u1B44") &&
                            /^[\u1B13-\u1B33]/.test(token.glyph)
                          );
                        return (
                          <Fragment key={`${token.latin}-${idx}`}>
                            {allowBreak && <wbr />}
                            {token.glyph}
                          </Fragment>
                        );
                      })
                    : displayBalinese}
                </p>
                <p
                  className={cn(
                    "font-mono font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] max-w-full line-clamp-2 text-balance break-words leading-snug",
                    isLongLatin ? "mt-1 sm:mt-3" : "mt-2 sm:mt-6",
                    themeId === "ornamen"
                      ? isLongLatin
                        ? "text-[7.5px] sm:text-[10px]"
                        : "text-[8.5px] sm:text-[11px]"
                      : isLongLatin
                        ? "text-[8.5px] sm:text-[11.5px]"
                        : "text-[9.5px] sm:text-[13px]",
                    activeTheme.latinClass,
                  )}
                >
                  {hasText
                    ? displayLatin
                    : language === "en"
                      ? "Type your name"
                      : "Ketik namamu"}
                </p>
              </div>

              {/* Bottom Card Row */}
              <div
                className={cn(
                  "relative flex items-center justify-between gap-2 pt-1.5 sm:pt-3 border-t",
                  activeTheme.ruleClass,
                )}
              >
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <img
                    src={assetUrl(
                      themeId === "ornamen"
                        ? "/images/logo-mark.webp"
                        : "/images/logo-mark-light.webp",
                    )}
                    alt=""
                    width={20}
                    height={20}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "object-contain shrink-0",
                      themeId === "ornamen" ? "size-3.5 sm:size-[18px]" : "size-4 sm:size-5",
                    )}
                  />
                  <span
                    className={cn(
                      "font-display font-bold tracking-tight truncate",
                      themeId === "ornamen"
                        ? "text-[10.5px] sm:text-[13px]"
                        : "text-[12px] sm:text-[15px]",
                    )}
                  >
                    Navaksara
                  </span>
                  <span
                    className={cn(
                      "font-balinese leading-none shrink-0",
                      themeId === "ornamen"
                        ? "hidden sm:inline text-xs"
                        : "hidden min-[420px]:inline text-xs sm:text-sm",
                      activeTheme.latinClass,
                    )}
                    lang="ban"
                  >
                    ᬦᬯᬓ᭄ᬱᬭ
                  </span>
                </div>
                <span
                  className={cn(
                    "font-mono uppercase tracking-[0.12em] whitespace-nowrap",
                    themeId === "ornamen"
                      ? "hidden sm:inline text-[8.5px]"
                      : "hidden min-[380px]:inline text-[8.5px] sm:text-[10px]",
                    activeTheme.metaClass,
                  )}
                >
                  {language === "en" ? "Learn Balinese Script" : "Pelajari Aksara Bali"}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleDownload}
                onPointerEnter={() => warmCardAssets(themeId)}
                onFocus={() => warmCardAssets(themeId)}
                disabled={!hasText || isExporting}
                className="nv-sheen relative inline-flex h-12 flex-1 items-center justify-center gap-2 overflow-hidden rounded-[6px] bg-chalk px-5 font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-obsidian hover:bg-champagne transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
              >
                <Download className="size-4" aria-hidden="true" />
                <span>
                  {isExporting
                    ? language === "en"
                      ? "Preparing..."
                      : "Menyiapkan..."
                    : language === "en"
                      ? "Download Card (PNG)"
                      : "Unduh Kartu (PNG)"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                disabled={!hasText}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border border-line bg-obsidian-surface px-5 font-mono text-[11.5px] font-medium uppercase tracking-[0.12em] text-chalk hover:border-champagne hover:text-champagne transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
              >
                {copied ? (
                  <>
                    <Check className="size-4 text-sage-light" aria-hidden="true" />
                    <span className="text-sage-light">
                      {language === "en" ? "Copied" : "Tersalin"}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="size-4" aria-hidden="true" />
                    <span>{language === "en" ? "Copy Script" : "Salin Aksara"}</span>
                  </>
                )}
              </button>
            </div>

            {previewCard && exportStatus !== "idle" && (
              <div
                aria-live="polite"
                className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-graphite"
              >
                <span>
                  {exportStatus === "downloaded"
                    ? language === "en"
                      ? "Card downloaded."
                      : "Kartu terunduh."
                    : language === "en"
                      ? "Card ready to save."
                      : "Kartu siap disimpan."}
                </span>
                <button
                  type="button"
                  onClick={() => setSaveModalOpen(true)}
                  className="inline-flex min-h-9 items-center font-mono text-[11px] text-champagne hover:text-chalk underline underline-offset-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
                >
                  {language === "en"
                    ? "Didn't download? Save manually"
                    : "Tidak terunduh? Simpan manual"}
                </button>
              </div>
            )}

            <p className="font-mono text-[10.5px] leading-relaxed text-graphite/80">
              {language === "en"
                ? "Written in Traditional Connected Orthography style (no spaces): closing consonants connect to the next word using gantungan or gempelan, while commas (,) become carik siki (᭞) and periods (.) become carik kalih (᭟)."
                : "Ditulis dengan pakem Pasang Jajar Sambung (tanpa spasi): huruf mati di akhir kata menyambung ke kata berikutnya dengan gantungan atau gempelan, koma (,) menjadi carik siki (᭞), dan titik (.) menjadi carik kalih (᭟)."}
            </p>
          </div>
        </div>
      </div>

      {saveModalOpen && previewCard && typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="save-card-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 sm:backdrop-blur-sm px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]"
            onClick={() => setSaveModalOpen(false)}
          >
            <div
              className="w-full max-w-xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-[12px] border border-line bg-obsidian-surface p-5 sm:p-6 space-y-4 shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3">
                <h3
                  id="save-card-modal-title"
                  className="font-display font-semibold text-lg sm:text-xl text-chalk"
                >
                  {language === "en" ? "Save Name Card" : "Simpan Kartu Aksara"}
                </h3>
                <button
                  type="button"
                  onClick={() => setSaveModalOpen(false)}
                  aria-label={language === "en" ? "Close" : "Tutup"}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[6px] border border-line text-graphite hover:text-chalk hover:border-champagne transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <img
                src={previewCard.url}
                alt={
                  language === "en"
                    ? `Balinese name card for ${result.input.trim()}`
                    : `Kartu Aksara Bali untuk ${result.input.trim()}`
                }
                width={1200}
                height={630}
                className="w-full h-auto rounded-[8px] border border-line"
              />

              <p className="text-xs sm:text-sm text-graphite leading-relaxed">
                {language === "en"
                  ? "On phone: press and hold the image above, then choose Save Image. On PC/laptop: right-click and Save Image As, or click download below."
                  : "Di HP: tekan dan tahan gambar di atas, lalu pilih Simpan Gambar. Di PC/laptop: klik kanan lalu Simpan Gambar Sebagai, atau klik tombol unduh di bawah."}
              </p>

              <div className="flex flex-col sm:flex-row sm:justify-end gap-2.5 pt-1">
                <a
                  href={previewCard.url}
                  download={previewCard.filename}
                  rel="noopener"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[6px] bg-chalk px-5 font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-obsidian hover:bg-champagne transition-colors focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
                >
                  <Download className="size-4" aria-hidden="true" />
                  <span>
                    {language === "en"
                      ? "Direct Download (PNG)"
                      : "Unduh Langsung (PNG)"}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setSaveModalOpen(false)}
                  className="inline-flex min-h-11 items-center justify-center rounded-[6px] border border-line bg-obsidian-well px-5 font-mono text-[11.5px] font-medium uppercase tracking-[0.1em] text-chalk hover:border-champagne transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
                >
                  {language === "en" ? "Close" : "Tutup"}
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
