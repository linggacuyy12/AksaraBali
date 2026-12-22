interface PenganggeGlyphProps {
  kind:
    | "polos"
    | "none"
    | "ulu"
    | "suku"
    | "taleng"
    | "taleng_tedong"
    | "pepet"
    | "surang"
    | "cecek"
    | "bisah"
    | "adeg_adeg";
  className?: string;
}

/**
 * Clean architectural SVG icons for Balinese pengangge signs without using
 * Unicode dotted-circle placeholders (U+25CC).
 */
export function PenganggeGlyph({ kind, className = "w-9 h-9" }: PenganggeGlyphProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle architectural base slot representing the Wianjana anchor */}
      <rect
        x="14"
        y="15"
        width="12"
        height="11"
        rx="1.5"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.2"
        strokeDasharray="2 2"
      />

      {kind === "polos" && (
        <circle cx="20" cy="20.5" r="2.2" fill="currentColor" />
      )}

      {kind === "none" && (
        <path
          d="M15 20.5H25"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      )}

      {/* Ulu (i) — small ring curve perched above the letter */}
      {kind === "ulu" && (
        <circle
          cx="20"
          cy="9.5"
          r="3.4"
          stroke="currentColor"
          strokeWidth="2.1"
        />
      )}

      {/* Suku (u) — curved hook sweeping below the letter */}
      {kind === "suku" && (
        <path
          d="M16 28C16 32.2 19 34 22.8 33.2C25.2 32.6 26.2 31 25.6 29.2C24.8 27.6 22 28.4 22.6 30.8"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Taleng (é) — spiral mark standing to the left of the letter */}
      {kind === "taleng" && (
        <path
          d="M9.5 14C6.5 14 5.5 16.5 5.5 20.5C5.5 24.5 7 27 10 27C11.8 27 12.2 25.2 10.6 24.2"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      )}

      {/* Taleng Tedong (o) — flanking marks left and right */}
      {kind === "taleng_tedong" && (
        <>
          <path
            d="M9.5 14C6.5 14 5.5 16.5 5.5 20.5C5.5 24.5 7 27 10 27C11.6 27 11.8 25.2 10.3 24.2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M30.5 15V24.5C30.5 26.4 31.8 27 33.2 26.6C34.6 26.2 35.2 24.6 34.4 23"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Pepet (e) — larger rounded loop above the letter */}
      {kind === "pepet" && (
        <path
          d="M14.5 11.5C14.5 7.4 25.5 7.4 25.5 11.5C25.5 13 24.2 13.6 22.8 12.6C21.6 11.8 21.8 9.6 20 9.6"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      )}

      {/* Surang (-r) — sweeping horizontal stroke over top */}
      {kind === "surang" && (
        <path
          d="M13 11.5H27C28.5 11.5 29 10.2 28 9.2"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}

      {/* Cecek (-ng) — comma dot above right */}
      {kind === "cecek" && (
        <path
          d="M23.5 9.2C23.5 7.6 26 7.6 26 9.2C26 11 24.8 12.2 23.4 13"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}

      {/* Bisah (-h) — pair of stacked vertical dots to the right */}
      {kind === "bisah" && (
        <>
          <circle cx="31.5" cy="17.2" r="2.2" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="31.5" cy="24.5" r="2.2" stroke="currentColor" strokeWidth="1.9" />
        </>
      )}

      {/* Adeg-adeg (virama) — curving vertical slash to the right */}
      {kind === "adeg_adeg" && (
        <path
          d="M31.5 14C34.2 16 34.2 21.5 31.8 26.2C30.8 28 29.4 29.2 28 29.8"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
