import {
  MAX_SYLLABLES,
  type SuaraId,
  type SyllableInput,
  type TengenanId,
} from "@/lib/balineseEngine";

type WorkbenchCategory = "wianjana" | "suara" | "tengenan";

export interface WorkbenchTile {
  id: string;
  label: string;
  glyph?: string;
  penganggeKind?: "ulu" | "suku" | "surang";
  category: WorkbenchCategory;
  /** Position over the lontar board photo as [left, top, width, height] in percent */
  box: [number, number, number, number];
  wianjanaId?: string;
  suaraId?: SuaraId;
  tengenanId?: TengenanId;
}

export interface WorkbenchPreset {
  id: string;
  labelId: string;
  labelEn: string;
  titleId: [string, string, string];
  titleEn: [string, string, string];
  tiles: string[];
  syllables: SyllableInput[];
}

export const WORKBENCH_CATEGORY_LABEL: Record<
  WorkbenchCategory,
  { id: string; en: string }
> = {
  wianjana: { id: "Huruf Dasar", en: "Base Letter" },
  suara: { id: "Tanda Vokal", en: "Vowel Mark" },
  tengenan: { id: "Tanda Mati", en: "Ending Mark" },
};

/**
 * 8 interactive script specimen tiles arranged cleanly around the central
 * Pis Bolong coin of /images/hero-lontar.webp so the coin stays unobstructed.
 */
export const WORKBENCH_TILES: WorkbenchTile[] = [
  {
    id: "ba",
    label: "Ba",
    glyph: "ᬩ",
    category: "wianjana",
    box: [4, 7, 20, 26],
    wianjanaId: "ba",
  },
  {
    id: "sa",
    label: "Sa",
    glyph: "ᬲ",
    category: "wianjana",
    box: [27, 6, 20, 26],
    wianjanaId: "sa",
  },
  {
    id: "ka",
    label: "Ka",
    glyph: "ᬓ",
    category: "wianjana",
    box: [53, 6, 20, 26],
    wianjanaId: "ka",
  },
  {
    id: "ra",
    label: "Ra",
    glyph: "ᬭ",
    category: "wianjana",
    box: [76, 8, 20, 26],
    wianjanaId: "ra",
  },
  {
    id: "la",
    label: "La",
    glyph: "ᬮ",
    category: "wianjana",
    box: [5, 65, 20, 26],
    wianjanaId: "la",
  },
  {
    id: "ulu",
    label: "-i (Ulu)",
    penganggeKind: "ulu",
    category: "suara",
    box: [28, 66, 20, 26],
    suaraId: "i",
  },
  {
    id: "suku",
    label: "-u (Suku)",
    penganggeKind: "suku",
    category: "suara",
    box: [52, 66, 20, 26],
    suaraId: "u",
  },
  {
    id: "surang",
    label: "-r (Surang)",
    penganggeKind: "surang",
    category: "tengenan",
    box: [75, 64, 20, 26],
    tengenanId: "r",
  },
];

export const WORKBENCH_TILE_MAP: Record<string, WorkbenchTile> = Object.fromEntries(
  WORKBENCH_TILES.map((tile) => [tile.id, tile]),
);

export const WORKBENCH_PRESETS: WorkbenchPreset[] = [
  {
    id: "all",
    labelId: "Semua",
    labelEn: "All",
    titleId: ["Merawat Taksu", "Lewat Goresan", "Aksara."],
    titleEn: ["Nurturing Taksu", "through The Strokes", "Of Script"],
    tiles: [],
    syllables: [],
  },
  {
    id: "bali",
    labelId: "Bali",
    labelEn: "Bali",
    titleId: ["Coba rangkai", "kata pertama", "Bali."],
    titleEn: ["Build your", "first word", "Bali."],
    tiles: ["ba", "la", "ulu"],
    syllables: [
      { wianjanaId: "ba", suaraId: "a", tengenanId: "none" },
      { wianjanaId: "la", suaraId: "i", tengenanId: "none" },
    ],
  },
  {
    id: "sari",
    labelId: "Sari",
    labelEn: "Sari",
    titleId: ["Ubah bunyi", "vokal menjadi", "Sari."],
    titleEn: ["Switch vowel", "sounds to", "Sari."],
    tiles: ["sa", "ra", "ulu"],
    syllables: [
      { wianjanaId: "sa", suaraId: "a", tengenanId: "none" },
      { wianjanaId: "ra", suaraId: "i", tengenanId: "none" },
    ],
  },
  {
    id: "kasur",
    labelId: "Kasur",
    labelEn: "Kasur",
    titleId: ["Gabung vokal", "dan akhiran", "Kasur."],
    titleEn: ["Mix vowels", "and endings", "Kasur."],
    tiles: ["ka", "sa", "suku", "surang"],
    syllables: [
      { wianjanaId: "ka", suaraId: "a", tengenanId: "none" },
      { wianjanaId: "sa", suaraId: "u", tengenanId: "r" },
    ],
  },
];

export const DEFAULT_PRESET_ID = "all";

export const SPLASH_STORAGE_KEY = "navaksara_intro_v3";

export function shouldShowSplash(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return window.sessionStorage.getItem(SPLASH_STORAGE_KEY) !== "1";
  } catch {
    return true;
  }
}

export function toggleWorkbenchTile(current: string[], tileId: string): string[] {
  if (current.includes(tileId)) {
    return current.filter((item) => item !== tileId);
  }
  const tile = WORKBENCH_TILE_MAP[tileId];
  if (!tile) return current;

  if (tile.category === "suara" || tile.category === "tengenan") {
    const filtered = current.filter(
      (item) => WORKBENCH_TILE_MAP[item]?.category !== tile.category,
    );
    return [...filtered, tileId];
  }

  const wianjanaCount = current.filter(
    (item) => WORKBENCH_TILE_MAP[item]?.category === "wianjana",
  ).length;
  if (wianjanaCount >= MAX_SYLLABLES) {
    return current;
  }

  return [...current, tileId];
}

/**
 * Converts either the active preset or a customized tile selection into valid
 * SyllableInput[] consumed by composeWord() and LabAksaraPage.
 */
export function resolveWorkbenchSyllables(
  presetId: string,
  selectedTiles: string[],
  isCustomised: boolean,
): SyllableInput[] {
  const preset = WORKBENCH_PRESETS.find((p) => p.id === presetId);
  if (!isCustomised && preset && preset.syllables.length > 0) {
    return preset.syllables.map((s) => ({ ...s }));
  }

  if (selectedTiles.length === 0) return [];

  const wianjanaIds: string[] = [];
  let suaraId: SuaraId = "a";
  let tengenanId: TengenanId = "none";

  for (const id of selectedTiles) {
    const tile = WORKBENCH_TILE_MAP[id];
    if (!tile) continue;
    if (tile.category === "wianjana" && tile.wianjanaId && wianjanaIds.length < MAX_SYLLABLES) {
      wianjanaIds.push(tile.wianjanaId);
    } else if (tile.category === "suara" && tile.suaraId) {
      suaraId = tile.suaraId;
    } else if (tile.category === "tengenan" && tile.tengenanId) {
      tengenanId = tile.tengenanId;
    }
  }

  const bases = wianjanaIds.length > 0 ? wianjanaIds : ["ha"];
  return bases.map((wianjanaId, idx) => {
    const isLast = idx === bases.length - 1;
    return {
      wianjanaId,
      suaraId: isLast ? suaraId : "a",
      tengenanId: isLast ? tengenanId : "none",
    };
  });
}
