import { useMemo, useState } from "react";
import { Check, Copy, Download, RotateCcw } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  MAX_TRANSLITERATION_LENGTH,
  transliterateLatinToBalinese,
} from "@/lib/balineseEngine";
import { cn } from "@/lib/utils";

type CardThemeId = "tridatu" | "lontar" | "papan";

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
    id: "tridatu",
    labelId: "Tridatu Noir",
    labelEn: "Tridatu Noir",
    previewClass: "bg-[#09090B] text-[#FAFAFA] border-white/[0.16]",
    scriptClass: "text-[#FAFAFA]",
    latinClass: "text-[#E6C27A]",
    metaClass: "text-[#A1A1AA]",
    ruleClass: "border-white/[0.12]",
  },
  {
    id: "lontar",
    labelId: "Lontar Prada",
    labelEn: "Lontar Prada",
    previewClass:
      "bg-gradient-to-br from-[#DEC08A] via-[#C79E5E] to-[#B48848] text-[#161412] border-[#6E4E2B]/55",
    scriptClass: "text-[#161412]",
    latinClass: "text-[#4A3217]",
    metaClass: "text-[#4A3217]/80",
    ruleClass: "border-[#6E4E2B]/35",
  },
  {
    id: "papan",
    labelId: "Papan Bali",
    labelEn: "Papan Bali",
    previewClass: "bg-[#F4F4F5] text-[#09090B] border-[#D4D4D8]",
    scriptClass: "text-[#09090B]",
    latinClass: "text-[#B93822]",
    metaClass: "text-[#52525B]",
    ruleClass: "border-[#D4D4D8]",
  },
];

const NAME_PRESETS = ["Putu", "Made", "Nyoman", "Ketut", "Ayu", "Ubud", "Rahajeng"];

function loadLogoImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawCardCanvas(
  canvas: HTMLCanvasElement,
  themeId: CardThemeId,
  balineseText: string,
  latinDisplay: string,
  tagline: string,
  logoImg: HTMLImageElement | null,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = 1200;
  const h = 630;
  canvas.width = w;
  canvas.height = h;

  // Background by theme
  if (themeId === "tridatu") {
    ctx.fillStyle = "#09090B";
    ctx.fillRect(0, 0, w, h);

    // Subtle Tridatu top bar
    ctx.fillStyle = "#F05237";
    ctx.fillRect(0, 0, w / 3, 10);
    ctx.fillStyle = "#FAFAFA";
    ctx.fillRect(w / 3, 0, w / 3, 10);
    ctx.fillStyle = "#3F3F46";
    ctx.fillRect((w / 3) * 2, 0, w / 3, 10);

    // Inner hairline frame
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, w - 96, h - 96);

    // Quiet radial glow
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.44, 40, w * 0.5, h * 0.44, 460);
    grad.addColorStop(0, "rgba(230,194,122,0.12)");
    grad.addColorStop(1, "rgba(230,194,122,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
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
    ctx.fillStyle = "#F4F4F5";
    ctx.fillRect(0, 0, w, h);

    // Top Tridatu bar
    ctx.fillStyle = "#F05237";
    ctx.fillRect(0, 0, w / 3, 10);
    ctx.fillStyle = "#09090B";
    ctx.fillRect(w / 3, 0, w / 3, 10);
    ctx.fillStyle = "#A1A1AA";
    ctx.fillRect((w / 3) * 2, 0, w / 3, 10);

    // Crisp museum plaque border
    ctx.strokeStyle = "#D4D4D8";
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, w - 96, h - 96);

    // Corner ticks
    ctx.strokeStyle = "#09090B";
    ctx.lineWidth = 3;
    const t = 22;
    const x1 = 48;
    const y1 = 48;
    const x2 = w - 48;
    const y2 = h - 48;
    ctx.beginPath();
    ctx.moveTo(x1, y1 + t); ctx.lineTo(x1, y1); ctx.lineTo(x1 + t, y1);
    ctx.moveTo(x2 - t, y1); ctx.lineTo(x2, y1); ctx.lineTo(x2, y1 + t);
    ctx.moveTo(x1, y2 - t); ctx.lineTo(x1, y2); ctx.lineTo(x1 + t, y2);
    ctx.moveTo(x2 - t, y2); ctx.lineTo(x2, y2); ctx.lineTo(x2, y2 - t);
    ctx.stroke();
  }

  // Eyebrow top left
  const metaColor =
    themeId === "tridatu" ? "#A1A1AA" : themeId === "lontar" ? "#4A3217" : "#52525B";
  const accentColor =
    themeId === "tridatu" ? "#E6C27A" : themeId === "lontar" ? "#4A3217" : "#B93822";
  const primaryColor =
    themeId === "tridatu" ? "#FAFAFA" : themeId === "lontar" ? "#161412" : "#09090B";
  const dividerColor =
    themeId === "tridatu"
      ? "rgba(255,255,255,0.14)"
      : themeId === "lontar"
        ? "rgba(110,78,43,0.4)"
        : "#D4D4D8";

  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = metaColor;
  ctx.font = '500 18px "IBM Plex Mono", monospace';
  ctx.fillText("KERTU AKSARA · NAVAKSARA", 96, 108);

  ctx.textAlign = "right";
  ctx.fillText("WARISAN BALI", w - 96, 108);

  // Auto-scale Balinese script to fit comfortably inside the card
  ctx.textAlign = "center";
  ctx.fillStyle = primaryColor;
  let scriptSize = 112;
  const maxWidth = w - 240;
  ctx.font = `600 ${scriptSize}px "Noto Sans Balinese Local", "Noto Sans Balinese", sans-serif`;
  while (ctx.measureText(balineseText).width > maxWidth && scriptSize > 52) {
    scriptSize -= 6;
    ctx.font = `600 ${scriptSize}px "Noto Sans Balinese Local", "Noto Sans Balinese", sans-serif`;
  }
  ctx.fillText(balineseText, w / 2, h * 0.44, maxWidth);

  // Latin uppercase subtitle
  ctx.fillStyle = accentColor;
  ctx.font = '600 28px "IBM Plex Mono", monospace';
  ctx.fillText(latinDisplay.toUpperCase(), w / 2, h * 0.65, w - 200);

  // Divider line near bottom
  ctx.strokeStyle = dividerColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(96, h - 134);
  ctx.lineTo(w - 96, h - 134);
  ctx.stroke();

  // Bottom footer row
  const textX = logoImg ? 144 : 96;
  if (logoImg) {
    ctx.drawImage(logoImg, 96, h - 106, 36, 36);
  }

  ctx.textAlign = "left";
  ctx.fillStyle = primaryColor;
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText("Navaksara", textX, h - 88);

  ctx.fillStyle = accentColor;
  ctx.font = '500 26px "Noto Sans Balinese Local", "Noto Sans Balinese", sans-serif';
  ctx.fillText("ᬦᬯᬓ᭄ᬱᬭ", textX + 140, h - 88);

  ctx.textAlign = "right";
  ctx.fillStyle = metaColor;
  ctx.font = '500 17px "IBM Plex Mono", monospace';
  ctx.fillText(tagline, w - 96, h - 88);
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
  const [themeId, setThemeId] = useState<CardThemeId>("tridatu");
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => transliterateLatinToBalinese(nameInput), [nameInput]);
  const activeTheme =
    CARD_THEMES.find((t) => t.id === themeId) ?? CARD_THEMES[0];

  const hasText = result.balineseText.trim().length > 0;
  const displayBalinese = hasText ? result.balineseText : "ᬧᬸᬢᬸ";
  const displayLatin = hasText ? result.input.trim() : "Putu";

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
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    if (!hasText) return;
    if ("fonts" in document) {
      await document.fonts.ready;
    }
    const logoSrc =
      themeId === "tridatu"
        ? "/images/logo-mark.png"
        : "/images/logo-mark-light.png";
    const logoImg = await loadLogoImage(logoSrc);
    const canvas = document.createElement("canvas");
    const tagline =
      language === "en" ? "LEARN BALINESE SCRIPT" : "PELAJARI AKSARA BALI";
    drawCardCanvas(
      canvas,
      themeId,
      result.balineseText,
      result.input.trim(),
      tagline,
      logoImg,
    );

    const link = document.createElement("a");
    link.download = `navaksara-${slugifyName(result.input)}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const notes = language === "en" ? result.notesEn : result.notesId;

  return (
    <section
      id="kertu-aksara"
      aria-labelledby="kertu-aksara-heading"
      className="nv-flow-studio relative overflow-x-clip border-t border-white/[0.07] py-20 sm:py-28 text-chalk scroll-mt-16"
    >
      <div
        aria-hidden="true"
        className="nv-arch-grid-dark pointer-events-none absolute inset-0 max-w-7xl mx-auto z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.08fr)] gap-10 lg:gap-14 items-start">
          {/* Left Column: Heading, Input, Presets, Live Breakdown */}
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="nv-tridatu-bar block h-[2px] w-8 shrink-0" />
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-graphite">
                {language === "en" ? "02 · Name Card Studio" : "02 · Kertu Aksara"}
              </p>
            </div>

            <h2
              id="kertu-aksara-heading"
              className="mt-4 font-display text-[clamp(2.1rem,4vw,3.35rem)] leading-[1.03] tracking-[-0.035em] text-chalk"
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
                ? "Type any name or Balinese greeting to see each syllable rule instantly, then save a crisp card to share."
                : "Ketik nama atau sapaan Bali untuk melihat kaidah setiap suku kata secara langsung, lalu unduh kartunya."}
            </p>

            {/* Input Field */}
            <div className="mt-7">
              <div className="flex items-center justify-between gap-2 mb-2">
                <label
                  htmlFor="kertu-name-input"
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
                  id="kertu-name-input"
                  type="text"
                  value={nameInput}
                  maxLength={MAX_TRANSLITERATION_LENGTH}
                  onChange={(event) => setNameInput(event.target.value)}
                  placeholder={language === "en" ? "e.g. Putu Ayu" : "mis. Putu Ayu"}
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full h-13 rounded-[8px] border border-white/[0.16] bg-[#111113] pl-4 pr-12 text-[17px] font-medium text-chalk placeholder:text-graphite/60 focus:border-champagne focus:outline-none transition-colors"
                />
                {nameInput.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setNameInput("")}
                    aria-label={language === "en" ? "Clear input" : "Hapus teks"}
                    title={language === "en" ? "Clear" : "Hapus"}
                    className="absolute right-2 grid size-9 place-items-center rounded-[6px] text-graphite hover:text-chalk hover:bg-white/[0.08] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="size-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Quick Name Presets */}
              <div className="mt-3 flex flex-wrap gap-2">
                {NAME_PRESETS.map((preset) => {
                  const isActive = nameInput.trim().toLowerCase() === preset.toLowerCase();
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setNameInput(preset)}
                      className={cn(
                        "px-3 py-1.5 rounded-[4px] border font-mono text-[11px] tracking-[0.06em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne",
                        isActive
                          ? "bg-chalk text-obsidian border-chalk font-semibold"
                          : "bg-[#111113] text-graphite border-white/[0.12] hover:border-white/[0.3] hover:text-chalk",
                      )}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Syllable Breakdown */}
            <div className="mt-7 rounded-[10px] border border-white/[0.11] bg-[#111113] p-4 sm:p-5">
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
                        <span className="w-px h-8 bg-white/[0.12]" />
                      </div>
                    ) : (
                      <div
                        key={`${token.latin}-${idx}`}
                        className="flex flex-col items-center justify-between min-w-[66px] rounded-[6px] border border-white/[0.11] bg-[#18181B] px-2.5 py-2"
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
                          <span className="font-mono text-[9px] text-graphite mt-0.5 whitespace-nowrap">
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
                <ul className="mt-4 pt-3 border-t border-white/[0.08] space-y-1.5 text-[12.5px] text-graphite leading-relaxed">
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
          <div className="min-w-0 flex flex-col gap-4">
            {/* Theme Selector */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-graphite">
                {language === "en" ? "Card Style" : "Gaya Kartu"}
              </p>
              <div
                role="radiogroup"
                aria-label={language === "en" ? "Card style" : "Gaya kartu"}
                className="inline-flex rounded-[6px] border border-white/[0.12] bg-[#111113] p-1 gap-1"
              >
                {CARD_THEMES.map((theme) => {
                  const active = theme.id === themeId;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setThemeId(theme.id)}
                      className={cn(
                        "px-3 py-1.5 rounded-[4px] font-mono text-[10.5px] uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-champagne",
                        active
                          ? "bg-chalk text-obsidian font-semibold"
                          : "text-graphite hover:text-chalk",
                      )}
                    >
                      {language === "en" ? theme.labelEn : theme.labelId}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Shareable Card Preview */}
            <div
              className={cn(
                "relative aspect-[1200/630] w-full rounded-[14px] border overflow-hidden shadow-[0_32px_68px_-32px_rgba(0,0,0,0.9)] flex flex-col justify-between p-5 sm:p-8 transition-colors duration-300",
                activeTheme.previewClass,
              )}
            >
              {/* Top Tridatu bar for Noir & Papan themes */}
              {themeId !== "lontar" && (
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 top-0 h-[4px]",
                    themeId === "tridatu"
                      ? "nv-tridatu-bar"
                      : "bg-[linear-gradient(90deg,#F05237_0_33.3%,#09090B_33.3%_66.6%,#A1A1AA_66.6%_100%)]",
                  )}
                />
              )}

              {/* Subtle palm-leaf lines & binding holes for Lontar Prada */}
              {themeId === "lontar" && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-30 bg-[repeating-linear-gradient(180deg,transparent_0_26px,#6E4E2B_26px_27px)]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-3.5 sm:left-5 top-1/2 -translate-y-1/2 size-2.5 sm:size-3 rounded-full bg-[#161412]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3.5 sm:right-5 top-1/2 -translate-y-1/2 size-2.5 sm:size-3 rounded-full bg-[#161412]"
                  />
                </>
              )}

              {/* Subtle inner frame */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-3 sm:inset-4 border rounded-[8px]",
                  activeTheme.ruleClass,
                )}
              />

              {/* Top Card Row */}
              <div className="relative flex items-center justify-between font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.16em]">
                <span className={activeTheme.metaClass}>Kertu Aksara</span>
                <span className={activeTheme.metaClass}>Warisan Bali</span>
              </div>

              {/* Center Script Display */}
              <div
                className={cn(
                  "relative flex flex-col items-center justify-center text-center my-auto px-4 transition-opacity duration-200",
                  !hasText && "opacity-35",
                )}
              >
                <p
                  lang="ban"
                  className={cn(
                    "font-balinese leading-[1.35] break-words max-w-full",
                    displayBalinese.length > 16
                      ? "text-[clamp(1.65rem,4vw,2.75rem)]"
                      : "text-[clamp(2.25rem,5.2vw,3.65rem)]",
                    activeTheme.scriptClass,
                  )}
                >
                  {displayBalinese}
                </p>
                <p
                  className={cn(
                    "mt-2 font-mono text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.22em]",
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
                  "relative flex items-center justify-between pt-3 border-t",
                  activeTheme.ruleClass,
                )}
              >
                <div className="flex items-center gap-2">
                  <img
                    src={
                      themeId === "tridatu"
                        ? "/images/logo-mark.png"
                        : "/images/logo-mark-light.png"
                    }
                    alt=""
                    width={20}
                    height={20}
                    className="size-5 object-contain shrink-0"
                  />
                  <span className="font-display text-[13px] sm:text-[15px] font-bold tracking-tight">
                    Navaksara
                  </span>
                  <span
                    className={cn("font-balinese text-sm leading-none", activeTheme.latinClass)}
                    lang="ban"
                  >
                    ᬦᬯᬓ᭄ᬱᬭ
                  </span>
                </div>
                <span
                  className={cn(
                    "font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em]",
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
                disabled={!hasText}
                className="nv-sheen relative inline-flex h-12 flex-1 items-center justify-center gap-2 overflow-hidden rounded-[6px] bg-chalk px-5 font-mono text-[11.5px] font-semibold uppercase tracking-[0.12em] text-obsidian hover:bg-champagne transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
              >
                <Download className="size-4" aria-hidden="true" />
                <span>
                  {language === "en" ? "Download Card (PNG)" : "Unduh Kartu (PNG)"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                disabled={!hasText}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border border-white/[0.18] bg-[#111113] px-5 font-mono text-[11.5px] font-medium uppercase tracking-[0.12em] text-chalk hover:border-champagne hover:text-champagne transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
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

            <p className="font-mono text-[10.5px] leading-relaxed text-graphite/80">
              {language === "en"
                ? "Basic mode writes consonant clusters linearly with adeg-adeg instead of stacked gantungan. Type é for mid-word taleng (e.g. Déwa, Kadék)."
                : "Mode dasar menulis gugus konsonan secara linear memakai adeg-adeg (tanpa tumpukan gantungan). Ketik é untuk bunyi taleng di tengah kata (mis. Déwa, Kadék)."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
