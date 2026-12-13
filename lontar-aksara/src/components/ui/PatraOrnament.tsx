import { cn } from "@/lib/utils";

interface PatraOrnamentProps {
  className?: string;
}

export function PatraOrnament({ className }: PatraOrnamentProps) {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* Outer hairline frame */}
      <rect
        x="16"
        y="16"
        width="288"
        height="288"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <circle
        cx="160"
        cy="160"
        r="116"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 5"
        strokeOpacity="0.5"
      />
      {/* Traditional Balinese Patra curling leaf & tendril motifs */}
      <path
        d="M160 44C178 44 196 58 196 80C196 98 180 112 162 108C149 105 144 92 152 82C159 74 170 78 171 87"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M160 276C142 276 124 262 124 240C124 222 140 208 158 212C171 215 176 228 168 238C161 246 150 242 149 233"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M44 160C44 142 58 124 80 124C98 124 112 140 108 158C105 171 92 176 82 168C74 161 78 150 87 149"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M276 160C276 178 262 196 240 196C222 196 208 180 212 162C215 149 228 144 238 152C246 159 242 170 233 171"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Diagonal foliate curls */}
      <path
        d="M84 84C104 68 128 74 134 94C138 108 124 120 112 114"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M236 84C252 104 246 128 226 134C212 138 200 124 206 112"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M236 236C216 252 192 246 186 226C182 212 196 200 208 206"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M84 236C68 216 74 192 94 186C108 182 120 196 114 208"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Corner registration marks */}
      <path d="M16 32H32V16" stroke="currentColor" strokeWidth="1" />
      <path d="M288 16V32H304" stroke="currentColor" strokeWidth="1" />
      <path d="M16 288H32V304" stroke="currentColor" strokeWidth="1" />
      <path d="M288 304V288H304" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
