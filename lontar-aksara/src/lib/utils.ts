import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function scrollWindowInstant(top: number): void {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  window.scrollTo(0, top);
  root.style.scrollBehavior = previous;
}

let cvUnlockTimer: number | null = null;

export function scrollToSectionById(
  targetId: string,
  behavior: ScrollBehavior = "smooth",
): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.dataset.cvUnlock = "1";
  if (cvUnlockTimer !== null) {
    window.clearTimeout(cvUnlockTimer);
  }
  const target = document.getElementById(targetId);
  target?.scrollIntoView({ behavior });
  cvUnlockTimer = window.setTimeout(() => {
    delete root.dataset.cvUnlock;
    cvUnlockTimer = null;
  }, 950);
}
