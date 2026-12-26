import {
  memo,
  useEffect,
  useRef,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Eye,
  Lock,
  MousePointerClick,
  Plus,
  RotateCcw,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PenganggeGlyph } from "@/components/aksara/PenganggeGlyph";
import { assetUrl } from "@/lib/assets";
import {
  WORKBENCH_CATEGORY_LABEL,
  WORKBENCH_PRESETS,
  WORKBENCH_TILES,
  WORKBENCH_TILE_MAP,
  type WorkbenchPreset,
  type WorkbenchTile,
} from "@/components/hero/workbenchData";
import { composeWord, type SyllableInput } from "@/lib/balineseEngine";
import { cn } from "@/lib/utils";
import type { Language } from "@/types/curriculum";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const RULER_MARKS = Array.from({ length: 11 }, (_, index) => index * 10);
const LAMP_REST = { x: 24, y: 14 };
const SHADOW_REACH = 28;
const LIFT_SPRING = { type: "spring", stiffness: 260, damping: 24, mass: 0.7 } as const;

/* ----------------------------- Preset Picker ----------------------------- */

interface PresetPickerProps {
  language: Language;
  active: string;
  hoveredTile: string | null;
  onPick: (id: string) => void;
  onPeek: (id: string | null) => void;
}

export function PresetPicker({
  language,
  active,
  hoveredTile,
  onPick,
  onPeek,
}: PresetPickerProps) {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIndex = WORKBENCH_PRESETS.findIndex((preset) => preset.id === active);

  const handlePointerEnter = (event: ReactPointerEvent<HTMLButtonElement>, id: string) => {
    if (event.pointerType === "mouse") {
      onPeek(id === active ? null : id);
    }
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (activeIndex + step + WORKBENCH_PRESETS.length) % WORKBENCH_PRESETS.length;
    onPick(WORKBENCH_PRESETS[next].id);
    buttonRefs.current[next]?.focus();
  };

  return (
    <div className="flex flex-col gap-2 2xl:flex-row 2xl:items-center 2xl:justify-between">
      <p className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-graphite shrink-0">
        {language === "en" ? "Pick a word example" : "Pilih contoh kata"}
      </p>

      <div
        role="radiogroup"
        aria-label={language === "en" ? "Pick a word example" : "Pilih contoh kata"}
        onKeyDown={handleKeyDown}
        onPointerLeave={() => onPeek(null)}
        className="nv-picker flex gap-1 overflow-x-auto no-scrollbar rounded-[12px] p-1"
      >
        {WORKBENCH_PRESETS.map((preset, index) => {
          const isActive = preset.id === active;
          const usesTile =
            Boolean(hoveredTile) && preset.id !== "all" && preset.tiles.includes(hoveredTile as string);
          const label = language === "en" ? preset.labelEn : preset.labelId;

          return (
            <button
              key={preset.id}
              ref={(node) => {
                buttonRefs.current[index] = node;
              }}
              type="button"
              role="radio"
              aria-checked={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onPick(preset.id)}
              onPointerEnter={(event) => handlePointerEnter(event, preset.id)}
              className={cn(
                "relative flex h-11 flex-1 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[9px] px-2.5 sm:px-3.5 text-[12.5px] sm:text-[13px] font-medium whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2",
                isActive ? "text-obsidian" : "text-chalk/75 hover:text-chalk",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="nv-picker-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-[9px] bg-chalk"
                />
              )}
              <span className="relative">{label}</span>
              <AnimatePresence>
                {usesTile && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 28 }}
                    className={cn(
                      "absolute top-1.5 right-1.5 size-1.5 rounded-full",
                      isActive ? "bg-obsidian" : "bg-champagne",
                    )}
                  />
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ----------------------------- Board Tile ----------------------------- */

interface BoardGlyphTileProps {
  tile: WorkbenchTile;
  language: Language;
  selected: boolean;
  active: boolean;
  order: number;
  reduceMotion: boolean;
  onToggle: (id: string) => void;
  onActive: (id: string | null) => void;
}

const BoardGlyphTile = memo(function BoardGlyphTile({
  tile,
  language,
  selected,
  active,
  order,
  reduceMotion,
  onToggle,
  onActive,
}: BoardGlyphTileProps) {
  const [left, top, width, height] = tile.box;
  const labelBelow = top < 40;
  const center = left + width / 2;
  const tooltipAlignClass =
    center < 34 ? "left-0" : center > 66 ? "right-0" : "left-1/2 -translate-x-1/2";
  const shortLabel = tile.label.split(" ")[0];
  const lifted = selected && !reduceMotion;
  const delay = selected && !reduceMotion ? Math.max(0, order) * 0.055 : 0;

  const style = {
    left: `${left}%`,
    top: `${top}%`,
    width: `${width}%`,
    height: `${height}%`,
    "--tx": left + width / 2,
    "--ty": top + height / 2,
    zIndex: active ? 40 : selected ? 20 + Math.max(0, order) : 12,
  } as CSSProperties;

  const categoryText = WORKBENCH_CATEGORY_LABEL[tile.category][language];

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-label={`${tile.label}, ${categoryText}`}
      onClick={() => onToggle(tile.id)}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") onActive(tile.id);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") onActive(null);
      }}
      onFocus={() => onActive(tile.id)}
      onBlur={() => onActive(null)}
      style={style}
      className="group absolute cursor-pointer rounded-[10px] focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-3 active:scale-[0.97] transition-transform duration-150"
    >
      <motion.div
        initial={false}
        animate={{
          opacity: selected || active ? 1 : 0.72,
          y: lifted ? -6 : 0,
          scale: lifted ? 1.035 : active ? 1.02 : 1,
        }}
        transition={{
          opacity: { duration: 0.3, delay, ease: EASE_OUT },
          default: { ...LIFT_SPRING, delay },
        }}
        className={cn(
          "size-full rounded-[10px] border flex flex-col items-center justify-center gap-0.5 px-1 py-0.5 sm:px-1.5 sm:py-1 transition-colors duration-250 backdrop-blur-[6px]",
          selected
            ? "nv-lifted bg-[#141419]/95 border-[#F0CE86]/90 text-white"
            : "nv-preview bg-[#0B0B0E]/78 border-white/[0.2] text-white/95 hover:border-[#F0CE86]/70 hover:bg-[#141419]/90",
        )}
      >
        {tile.glyph ? (
          <span
            className="font-balinese text-[clamp(1.1rem,4.2vw,2rem)] sm:text-[clamp(1.35rem,2.4vw,2rem)] leading-none text-[#F0CE86]"
            lang="ban"
          >
            {tile.glyph}
          </span>
        ) : tile.penganggeKind ? (
          <PenganggeGlyph
            kind={tile.penganggeKind}
            className="w-7 h-7 sm:w-9 sm:h-9 text-white"
          />
        ) : null}
        <span className="font-mono text-[9px] sm:text-[10.5px] tracking-[0.06em] sm:tracking-[0.08em] text-white/92 truncate max-w-full">
          <span className="sm:hidden">{shortLabel}</span>
          <span className="hidden sm:inline">{tile.label}</span>
        </span>
      </motion.div>

      <AnimatePresence>
        {active && (
          <motion.span
            initial={{ opacity: 0, y: labelBelow ? -4 : 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className={cn(
              "nv-tag pointer-events-none absolute z-50 hidden sm:flex items-center gap-2 rounded-full py-1.5 pr-3 pl-1.5 whitespace-nowrap",
              tooltipAlignClass,
              labelBelow ? "top-[calc(100%+8px)]" : "bottom-[calc(100%+8px)]",
            )}
          >
            <span
              className={cn(
                "grid size-5 place-items-center rounded-full",
                selected ? "bg-[#F0CE86] text-[#0B0B0E]" : "bg-white/14 text-white",
              )}
            >
              {selected ? (
                <Check className="size-3" strokeWidth={3} aria-hidden="true" />
              ) : (
                <Plus className="size-3" strokeWidth={3} aria-hidden="true" />
              )}
            </span>
            <span className="text-[12px] font-semibold text-white">{tile.label}</span>
            <span className="font-mono text-[9.5px] tracking-[0.12em] uppercase text-[#B8B8C4]">
              {selected ? (language === "en" ? "Picked" : "Dipilih") : categoryText}
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
});

/* ----------------------------- Lontar Board ----------------------------- */

interface LontarBoardProps {
  language: Language;
  presetId: string;
  selectedTiles: string[];
  preview: WorkbenchPreset | null;
  hoveredTile: string | null;
  finePointer: boolean;
  reduceMotion: boolean;
  opened: boolean;
  onToggleTile: (id: string) => void;
  onHoverTile: (id: string | null) => void;
}

export function LontarBoard({
  language,
  presetId,
  selectedTiles,
  preview,
  hoveredTile,
  finePointer,
  reduceMotion,
  opened,
  onToggleTile,
  onHoverTile,
}: LontarBoardProps) {
  const boardRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const lampRef = useRef(LAMP_REST);

  const displayTiles = preview ? preview.tiles : selectedTiles;
  const bright = (preview ? preview.id : presetId) === "all" && displayTiles.length === 0;

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  const moveLamp = (x: number, y: number) => {
    lampRef.current = { x, y };
    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      boardRef.current?.style.setProperty("--lx", String(lampRef.current.x));
      boardRef.current?.style.setProperty("--ly", String(lampRef.current.y));
    });
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!finePointer || reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    moveLamp(
      ((event.clientX - rect.left) / rect.width) * 100,
      ((event.clientY - rect.top) / rect.height) * 100,
    );
  };

  const boardStyle = {
    "--lx": LAMP_REST.x,
    "--ly": LAMP_REST.y,
    "--nv-reach": `${SHADOW_REACH / 100}px`,
  } as CSSProperties;

  return (
    <div className="nv-mat relative rounded-[14px] sm:rounded-[18px] p-1.5 pt-6 pl-6 sm:p-2.5 sm:pt-8 sm:pl-8">
      <div
        aria-hidden="true"
        className="nv-ruler-x absolute top-1.5 right-2 left-6 h-4 sm:top-2 sm:right-2.5 sm:left-[40px] sm:h-5"
      >
        {RULER_MARKS.map((mark) => (
          <span
            key={mark}
            className="absolute top-0 -translate-x-1/2"
            style={{ left: `${mark}%` }}
          >
            {mark / 10}
          </span>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="nv-ruler-y absolute top-6 bottom-2 left-1.5 w-4 sm:top-[40px] sm:bottom-2.5 sm:left-2 sm:w-5"
      >
        {RULER_MARKS.filter((mark) => mark < 100).map((mark) => (
          <span
            key={mark}
            className="absolute left-0 -translate-y-1/2"
            style={{ top: `${mark}%` }}
          >
            {mark / 10}
          </span>
        ))}
      </div>

      <div
        ref={boardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => moveLamp(LAMP_REST.x, LAMP_REST.y)}
        style={boardStyle}
        data-bright={bright ? "true" : undefined}
        className="nv-board relative isolate aspect-[4/3] w-full overflow-hidden rounded-[12px]"
      >
        <motion.img
          initial={
            reduceMotion
              ? false
              : { opacity: 0.01, scale: 1.03 }
          }
          animate={
            opened || reduceMotion
              ? { opacity: 1, scale: 1 }
              : { opacity: 0.01, scale: 1.03 }
          }
          transition={{ duration: reduceMotion ? 0.35 : 0.95, ease: EASE_OUT }}
          src={assetUrl("/images/hero-lontar.webp")}
          alt={
            language === "en"
              ? "Traditional Balinese lontar palm-leaf manuscript with a central pis bolong coin"
              : "Naskah daun lontar Bali tradisional dengan koin pis bolong di tengah"
          }
          width={1152}
          height={864}
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover"
        />

        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ opacity: bright ? 0.14 : displayTiles.length > 0 ? 0.68 : 0.25 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="absolute inset-0 bg-[#070709]"
        />

        <div aria-hidden="true" className="nv-lamp pointer-events-none absolute inset-0" />

        {!reduceMotion && (
          <AnimatePresence initial={false}>
            <motion.div
              key={presetId}
              aria-hidden="true"
              initial={{ x: "-60%", opacity: 0.9 }}
              animate={{ x: "160%", opacity: 0 }}
              transition={{ duration: 1.05, ease: EASE_OUT }}
              className="nv-sweep pointer-events-none absolute inset-y-0 left-0 z-[24] w-1/2"
            />
          </AnimatePresence>
        )}

        {WORKBENCH_TILES.map((tile) => (
          <BoardGlyphTile
            key={tile.id}
            tile={tile}
            language={language}
            selected={displayTiles.includes(tile.id)}
            active={hoveredTile === tile.id}
            order={displayTiles.indexOf(tile.id)}
            reduceMotion={reduceMotion}
            onToggle={onToggleTile}
            onActive={onHoverTile}
          />
        ))}

        <AnimatePresence>
          {preview && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="font-mono pointer-events-none absolute top-3 right-3 z-30 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[10px] tracking-[0.12em] uppercase text-[#0B0B0E]"
            >
              <Eye className="size-3.5" aria-hidden="true" />
              <span>
                {language === "en" ? "Preview" : "Pratinjau"} ·{" "}
                {language === "en" ? preview.labelEn : preview.labelId} ·{" "}
                {preview.tiles.length} {language === "en" ? "items" : "unsur"}
              </span>
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence initial={false}>
          {opened && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.25, ease: EASE_OUT }}
              className="font-mono pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 z-30 hidden sm:flex items-center gap-1.5 rounded-full bg-[#0B0B0E]/82 border border-white/[0.18] px-3 py-1 text-[9.5px] tracking-[0.12em] text-white/90 uppercase backdrop-blur-sm whitespace-nowrap"
            >
              <MousePointerClick className="size-3 text-[#F0CE86]" aria-hidden="true" />
              <span>
                {language === "en"
                  ? "Tap letters on the board"
                  : "Klik huruf di meja lontar"}
              </span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ----------------------------- Lontar Dock ----------------------------- */

interface LontarDockProps {
  language: Language;
  preset: WorkbenchPreset;
  selectedTiles: string[];
  syllables: SyllableInput[];
  customised: boolean;
  isExamActive: boolean;
  onRemoveTile: (id: string) => void;
  onReset: () => void;
}

export const LontarDock = memo(function LontarDock({
  language,
  preset,
  selectedTiles,
  syllables,
  customised,
  isExamActive,
  onRemoveTile,
  onReset,
}: LontarDockProps) {
  const navigate = useNavigate();
  const count = selectedTiles.length;
  const composed = syllables.length > 0 ? composeWord(syllables) : null;
  const presetLabel = language === "en" ? preset.labelEn : preset.labelId;
  const statusLabel =
    preset.id === "all"
      ? language === "en"
        ? "Custom"
        : "Pilihanmu"
      : customised
        ? language === "en"
          ? "Custom"
          : "Kustom"
        : presetLabel;

  const handleOpenLab = () => {
    if (isExamActive) return;
    navigate("/lab", {
      state: syllables.length > 0 ? { initialSyllables: syllables } : undefined,
    });
  };

  return (
    <div className="nv-dock flex flex-col gap-3.5 rounded-[14px] p-3 sm:flex-row sm:items-center sm:gap-4 sm:pl-4">
      <div className="min-w-0 shrink-0">
        <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-graphite">
          {language === "en" ? "Live preview" : "Hasil baca"}
        </p>
        <span className="sr-only" aria-live="polite">
          {count} {language === "en" ? "items selected" : "unsur dipilih"}
          {composed ? `, ${composed.latinText}` : ""}
        </span>

        {composed ? (
          <div className="mt-0.5 flex items-baseline gap-2.5">
            <span
              className="font-balinese text-xl leading-none text-chalk"
              lang="ban"
            >
              {composed.balineseText}
            </span>
            <span className="text-[13px] font-semibold text-champagne">
              {composed.latinText}
            </span>
          </div>
        ) : (
          <p className="mt-0.5 flex items-center text-[13.5px] font-medium text-chalk">
            <span className="relative inline-flex h-[1.25em] overflow-hidden tabular-nums">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={count}
                  initial={{ y: "100%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                  className="block"
                >
                  {count}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="ml-1 text-graphite">
              {language === "en" ? "items" : "unsur"} · {statusLabel}
            </span>
          </p>
        )}
      </div>

      <ul className="flex min-h-10 min-w-0 flex-1 items-center gap-1.5 overflow-x-auto no-scrollbar">
        <AnimatePresence initial={false} mode="popLayout">
          {selectedTiles.map((id) => {
            const tile = WORKBENCH_TILE_MAP[id];
            if (!tile) return null;
            return (
              <motion.li
                key={id}
                layout
                initial={{ opacity: 0, scale: 0.65 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.65 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                className="shrink-0"
              >
                <button
                  type="button"
                  onClick={() => onRemoveTile(id)}
                  aria-label={
                    language === "en"
                      ? `Remove ${tile.label}`
                      : `Hapus ${tile.label}`
                  }
                  title={tile.label}
                  className="group relative grid size-10 sm:size-9 cursor-pointer place-items-center rounded-[8px] border border-line bg-tint text-chalk transition-colors hover:bg-obsidian-elevated focus-visible:outline-2 focus-visible:outline-champagne"
                >
                  {tile.glyph ? (
                    <span className="font-balinese text-base leading-none text-champagne" lang="ban">
                      {tile.glyph}
                    </span>
                  ) : tile.penganggeKind ? (
                    <PenganggeGlyph kind={tile.penganggeKind} className="w-5 h-5 text-chalk" />
                  ) : null}
                  <span className="absolute -top-1 -right-1 grid size-4 scale-100 sm:scale-0 place-items-center rounded-full bg-chalk text-obsidian transition-transform duration-150 sm:group-hover:scale-100 sm:group-focus-visible:scale-100">
                    <X className="size-2.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                </button>
              </motion.li>
            );
          })}
        </AnimatePresence>

        {count === 0 && (
          <li className="text-[12.5px] text-graphite">
            {language === "en"
              ? "Pick tiles above to compose."
              : "Pilih aksara di atas untuk merangkai."}
          </li>
        )}
      </ul>

      <div className="flex shrink-0 items-center gap-2">
        {customised && (
          <button
            type="button"
            onClick={onReset}
            aria-label={language === "en" ? "Reset preset" : "Ulangi contoh"}
            title={language === "en" ? "Reset preset" : "Ulangi contoh"}
            className="grid size-11 cursor-pointer place-items-center rounded-[8px] border border-line text-graphite hover:text-chalk hover:bg-tint transition-colors focus-visible:outline-2 focus-visible:outline-champagne"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={handleOpenLab}
          disabled={isExamActive}
          title={
            isExamActive
              ? language === "en"
                ? "Locked during Exam"
                : "Terkunci saat Ujian"
              : undefined
          }
          className="nv-sheen group relative inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[6px] bg-chalk px-4 text-[13px] font-semibold text-obsidian transition-colors duration-250 hover:bg-champagne disabled:cursor-not-allowed disabled:opacity-45 sm:flex-none focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
        >
          <span className="relative">
            {language === "en" ? "Try in Lab" : "Rangkai di Lab"}
          </span>
          {isExamActive ? (
            <Lock className="relative size-3.5" aria-hidden="true" />
          ) : (
            <ArrowRight
              className="relative size-4 transition-transform duration-250 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          )}
        </button>
      </div>
    </div>
  );
});
