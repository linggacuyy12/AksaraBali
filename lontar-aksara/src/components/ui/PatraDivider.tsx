import { cn } from "@/lib/utils";

interface PatraDividerProps {
  className?: string;
}

export function PatraDivider({ className }: PatraDividerProps) {
  return (
    <div
      className={cn("relative w-full flex items-center justify-center py-6", className)}
      aria-hidden="true"
    >
      <div className="h-[1px] w-full bg-lontar-border" />
      <div className="bg-parchment px-4 flex-shrink-0">
        <svg
          width="56"
          height="20"
          viewBox="0 0 56 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-gold-dark"
        >
          <path
            d="M2 10H16C19 10 21 4 25 4C27.5 4 28 7 28 10C28 13 28.5 16 31 16C35 16 37 10 40 10H54"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            d="M28 10C28 6.5 31 4 33.5 5.5C35.5 6.8 34.5 10 31.5 10"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            d="M28 10C28 13.5 25 16 22.5 14.5C20.5 13.2 21.5 10 24.5 10"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <circle cx="28" cy="10" r="1.5" fill="currentColor" />
        </svg>
      </div>
      <div className="h-[1px] w-full bg-lontar-border" />
    </div>
  );
}
