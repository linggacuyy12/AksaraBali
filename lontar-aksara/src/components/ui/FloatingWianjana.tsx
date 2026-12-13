import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Lock, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { WIANJANA_DATA } from "@/data/wianjanaData";
import { cn } from "@/lib/utils";

export function FloatingWianjana() {
  const { language, content } = useLanguage();
  const { isExamMode } = useLearning();
  const shouldReduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  const effectiveOpen = open && !isExamMode;

  useEffect(() => {
    if (!effectiveOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [effectiveOpen]);

  return (
    <>
      <AnimatePresence>
        {effectiveOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="wianjana-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-ink-deep/45 backdrop-blur-[1px]"
              aria-hidden="true"
            />

            {/* Expanded Reference Panel */}
            <motion.div
              key="wianjana-dialog"
              layoutId={shouldReduceMotion ? undefined : "wianjana-panel"}
              role="dialog"
              aria-modal="true"
              aria-labelledby="floating-wianjana-title"
              className="fixed z-50 inset-x-0 bottom-0 md:inset-x-auto md:bottom-5 md:right-5 w-full md:w-[680px] max-h-[85vh] flex flex-col bg-parchment border border-lontar-border shadow-2xl rounded-t-[4px] md:rounded-[2px] overflow-hidden"
            >
              <div className="px-5 py-4 border-b border-lontar-border bg-parchment-warm/70 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h2
                    id="floating-wianjana-title"
                    className="font-display font-semibold text-xl text-ink tracking-[-0.02em] leading-tight"
                  >
                    {content.ui.floatingWianjana.panelTitle}
                  </h2>
                  <p className="text-xs text-ink-muted">
                    {content.ui.floatingWianjana.panelSubtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={content.ui.floatingWianjana.closeLabel}
                  className="p-2 border border-lontar-border rounded-[2px] text-ink hover:bg-ink hover:text-parchment transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 sm:p-5 overflow-y-auto">
                <div className="grid grid-cols-3 md:grid-cols-6 border-t border-l border-lontar-border">
                  {WIANJANA_DATA.map((item) => (
                    <div
                      key={item.id}
                      className="border-r border-b border-lontar-border p-3 bg-parchment hover:bg-parchment-warm/60 transition-colors flex flex-col items-center text-center gap-1"
                    >
                      <span className="font-mono text-[10px] text-ink-muted self-start">
                        {item.order.toString().padStart(2, "0")}
                      </span>
                      <span
                        className="font-balinese text-4xl text-ink leading-tight my-1"
                        lang="ban"
                      >
                        {item.glyph}
                      </span>
                      <span className="font-mono text-xs font-semibold text-ink">
                        {item.latin}
                      </span>
                      <span className="text-[11px] text-ink-muted leading-snug line-clamp-2">
                        {language === "en" ? item.phoneticEn : item.phoneticId}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Closed Floating Mini-Lontar Trigger */}
      {!effectiveOpen && (
        <motion.button
          type="button"
          layoutId={shouldReduceMotion ? undefined : "wianjana-panel"}
          onClick={() => {
            if (!isExamMode) setOpen(true);
          }}
          aria-disabled={isExamMode}
          title={
            isExamMode
              ? content.ui.floatingWianjana.lockedLabel
              : content.ui.floatingWianjana.panelTitle
          }
          animate={{
            width: isExamMode ? 48 : 172,
            opacity: isExamMode ? 0.6 : 1,
          }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          className={cn(
            "fixed bottom-5 right-5 z-40 h-12 rounded-[14px] border border-[#8A6338] overflow-hidden flex items-center gap-2.5 px-3 shadow-lg select-none",
            isExamMode ? "cursor-not-allowed" : "cursor-pointer hover:-translate-y-0.5 transition-transform",
          )}
          style={{
            background: "linear-gradient(180deg, #DEC08A 0%, #C79E5E 100%)",
          }}
        >
          {/* 2 thin pasihan lines */}
          <span
            aria-hidden="true"
            className="absolute inset-x-2 top-3 h-[1px] bg-[#8A6338]/35 pointer-events-none"
          />
          <span
            aria-hidden="true"
            className="absolute inset-x-2 bottom-3 h-[1px] bg-[#8A6338]/35 pointer-events-none"
          />

          {/* Binding hole with Tridatu knot accent (Red, White, Black) */}
          <span
            aria-hidden="true"
            className="relative z-10 w-5 h-5 rounded-full bg-ink-deep/85 ring-1 ring-[#8A6338] flex items-center justify-center flex-shrink-0"
          >
            <span className="flex flex-col gap-[1px]">
              <span className="w-2.5 h-[2px] bg-[#9A462A]" />
              <span className="w-2.5 h-[2px] bg-[#F5F2EB]" />
              <span className="w-2.5 h-[2px] bg-[#161412]" />
            </span>
          </span>

          {isExamMode ? (
            <Lock className="relative z-10 w-4 h-4 text-ink-deep flex-shrink-0" />
          ) : (
            <span className="relative z-10 flex items-center gap-2 whitespace-nowrap">
              <span className="font-balinese text-xl text-ink-deep leading-none" lang="ban">
                ᬳ
              </span>
              <span className="text-xs font-semibold tracking-tight text-ink">
                {content.ui.floatingWianjana.buttonLabel}
              </span>
            </span>
          )}
        </motion.button>
      )}
    </>
  );
}
