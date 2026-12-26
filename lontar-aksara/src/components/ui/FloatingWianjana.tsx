import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { WIANJANA_DATA } from "@/data/wianjanaData";

const PANEL_EASE = [0.22, 1, 0.36, 1] as const;

export function FloatingWianjana() {
  const { language, content } = useLanguage();
  const { isExamActive } = useLearning();
  const shouldReduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [prevExamActive, setPrevExamActive] = useState(isExamActive);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  if (isExamActive !== prevExamActive) {
    setPrevExamActive(isExamActive);
    if (isExamActive && open) {
      setOpen(false);
    }
  }

  const closePanel = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!open || isExamActive) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePanel();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closePanel, isExamActive, open]);

  useEffect(() => {
    if (!open || isExamActive) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open, isExamActive]);

  // Completely hidden during Exam Mode (Bilah 04 /ujian)
  if (isExamActive) {
    return null;
  }

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="wianjana-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.18, ease: "easeOut" }}
          onClick={closePanel}
          className="fixed inset-0 z-50 bg-black/65"
          aria-hidden="true"
        />
      )}

      {open && (
        <motion.div
          key="wianjana-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="floating-wianjana-title"
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 16,
            scale: shouldReduceMotion ? 1 : 0.96,
          }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 12,
            scale: shouldReduceMotion ? 1 : 0.96,
          }}
          transition={{
            duration: shouldReduceMotion ? 0.12 : 0.22,
            ease: PANEL_EASE,
          }}
          className="fixed z-50 inset-x-0 bottom-0 md:inset-x-auto md:bottom-5 md:right-5 w-full md:w-[720px] max-h-[85dvh] origin-bottom md:origin-bottom-right flex flex-col bg-obsidian-surface border border-line text-chalk shadow-2xl rounded-t-[14px] md:rounded-[12px] overflow-hidden pb-[env(safe-area-inset-bottom)] md:pb-0 will-change-transform"
        >
          <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-line bg-obsidian text-chalk flex items-start justify-between gap-4">
            <div className="space-y-1">
              <h2
                id="floating-wianjana-title"
                className="font-display font-semibold text-xl sm:text-2xl text-chalk leading-tight"
              >
                {content.ui.floatingWianjana.panelTitle}
              </h2>
              <p className="text-xs text-graphite">
                {content.ui.floatingWianjana.panelSubtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={closePanel}
              aria-label={content.ui.floatingWianjana.closeLabel}
              className="inline-flex items-center justify-center w-10 h-10 shrink-0 border border-line rounded-[4px] text-chalk hover:bg-chalk hover:text-obsidian transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 sm:p-5 overflow-y-auto bg-obsidian-surface">
            {/* 6x3 Grid of 18 Wianjana */}
            <div className="grid grid-cols-3 md:grid-cols-6 border-t border-l border-line">
              {WIANJANA_DATA.map((item) => (
                <div
                  key={item.id}
                  className="border-r border-b border-line p-2.5 sm:p-3 bg-obsidian-well hover:bg-obsidian-elevated transition-colors flex flex-col items-center text-center gap-1"
                >
                  <span className="font-mono text-[10px] text-graphite self-start">
                    {item.order.toString().padStart(2, "0")}
                  </span>
                  <span className="font-balinese text-3xl sm:text-4xl text-champagne leading-tight my-1" lang="ban">
                    {item.glyph}
                  </span>
                  <span className="font-mono text-xs font-semibold text-chalk">
                    {item.latin}
                  </span>
                  <span className="text-[10px] text-graphite leading-snug line-clamp-2">
                    {language === "en" ? item.analogyEn : item.analogyId}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {!open && (
        <motion.button
          key="wianjana-trigger"
          ref={triggerRef}
          type="button"
          initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.92 }}
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.18, ease: PANEL_EASE }}
          onClick={() => setOpen(true)}
          aria-label={content.ui.floatingWianjana.panelTitle}
          title={content.ui.floatingWianjana.panelTitle}
          className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))] sm:bottom-[max(1.25rem,env(safe-area-inset-bottom))] sm:right-[max(1.25rem,env(safe-area-inset-right))] z-40 h-11 w-11 lg:w-auto px-0 lg:px-3.5 rounded-[12px] border border-[#8A6338] overflow-hidden flex items-center justify-center gap-0 lg:gap-2.5 shadow-[0_12px_28px_rgba(0,0,0,0.6)] select-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          style={{
            background: "linear-gradient(180deg, #DEC08A 0%, #C79E5E 100%)",
          }}
        >
          {/* Subtle inner golden rim frame on compact mobile/tablet emblem */}
          <span
            aria-hidden="true"
            className="lg:hidden absolute inset-[3px] rounded-[9px] border border-[#6E4E2B]/30 pointer-events-none"
          />

          {/* 2 subtle pasihan lines */}
          <span aria-hidden="true" className="hidden lg:block absolute inset-x-2 top-2.5 h-px bg-[#6E4E2B]/30 pointer-events-none" />
          <span aria-hidden="true" className="hidden lg:block absolute inset-x-2 bottom-2.5 h-px bg-[#6E4E2B]/30 pointer-events-none" />

          {/* Binding hole with Tridatu knot accent (desktop) */}
          <span
            aria-hidden="true"
            className="hidden lg:flex relative z-10 w-5 h-5 rounded-full bg-ink-deep/90 ring-1 ring-[#6E4E2B] items-center justify-center shrink-0"
          >
            <span className="flex flex-col gap-[1px]">
              <span className="w-2.5 h-[2px] bg-[#B85A3A]" />
              <span className="w-2.5 h-[2px] bg-[#F5F2EB]" />
              <span className="w-2.5 h-[2px] bg-[#161412]" />
            </span>
          </span>

          <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
            <span className="font-balinese text-xl lg:text-lg text-ink-deep leading-none" lang="ban">
              ᬳ
            </span>
            <span className="hidden lg:inline font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-deep">
              {content.ui.floatingWianjana.buttonLabel}
            </span>
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
