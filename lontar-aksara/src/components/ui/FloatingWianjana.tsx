import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "framer-motion";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useLearning } from "@/context/LearningContext";
import { WIANJANA_DATA } from "@/data/wianjanaData";
import {
  clampDragPosition,
  computeDockedPosition,
  resolveSnapTarget,
  type DockBounds,
  type DockSide,
  type DockState,
} from "@/lib/floatingSnap";
import { cn } from "@/lib/utils";

const PANEL_EASE = [0.22, 1, 0.36, 1] as const;
const DOCK_STORAGE_KEY = "navaksara_wianjana_dock_v1";
const DEFAULT_DOCK_STATE: DockState = { side: "right", yRatio: 1 };
const DRAG_THRESHOLD_PX = 6;
const KEYBOARD_STEP_Y = 0.12;

interface DragSession {
  pointerId: number;
  startClientX: number;
  startClientY: number;
  startX: number;
  startY: number;
  lastClientX: number;
  lastTime: number;
  velocityX: number;
  moved: boolean;
  bounds: DockBounds;
}

function readStoredDockState(): DockState {
  if (typeof window === "undefined") return DEFAULT_DOCK_STATE;
  try {
    const raw = window.localStorage.getItem(DOCK_STORAGE_KEY);
    if (!raw) return DEFAULT_DOCK_STATE;
    const parsed = JSON.parse(raw) as Partial<DockState>;
    const side: DockSide =
      parsed.side === "left" || parsed.side === "right"
        ? parsed.side
        : DEFAULT_DOCK_STATE.side;
    const yRatio =
      typeof parsed.yRatio === "number" && Number.isFinite(parsed.yRatio)
        ? Math.min(1, Math.max(0, parsed.yRatio))
        : DEFAULT_DOCK_STATE.yRatio;
    return { side, yRatio };
  } catch {
    return DEFAULT_DOCK_STATE;
  }
}

function persistDockState(state: DockState): void {
  try {
    window.localStorage.setItem(DOCK_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage write failures in private browsing
  }
}

function readBounds(el: HTMLElement | null): DockBounds {
  const viewportWidth = typeof window === "undefined" ? 1280 : window.innerWidth;
  const viewportHeight = typeof window === "undefined" ? 720 : window.innerHeight;
  const edgeMargin = viewportWidth >= 640 ? 20 : 12;
  const headerHeight =
    typeof document === "undefined"
      ? 64
      : (document.querySelector("header")?.getBoundingClientRect().height ?? 64);
  const rect = el?.getBoundingClientRect();

  return {
    viewportWidth,
    viewportHeight,
    elementWidth: rect && rect.width > 0 ? rect.width : viewportWidth >= 1024 ? 136 : 44,
    elementHeight: rect && rect.height > 0 ? rect.height : 44,
    edgeMargin,
    topInset: headerHeight + edgeMargin,
    bottomInset: viewportWidth >= 640 ? edgeMargin : edgeMargin + 12,
  };
}

export function FloatingWianjana() {
  const { language, content } = useLanguage();
  const { isExamActive } = useLearning();
  const shouldReduceMotion = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [prevExamActive, setPrevExamActive] = useState(isExamActive);
  const [dockState, setDockState] = useState<DockState>(() => readStoredDockState());
  const [isDragging, setIsDragging] = useState(false);
  const [previewSide, setPreviewSide] = useState<DockSide | null>(null);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dragRef = useRef<DragSession | null>(null);
  const isDraggingRef = useRef(false);
  const suppressClickRef = useRef(false);
  const suppressTimerRef = useRef<number | null>(null);
  const activeAnimRef = useRef<{
    x: AnimationPlaybackControls | null;
    y: AnimationPlaybackControls | null;
  }>({ x: null, y: null });

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  if (isExamActive !== prevExamActive) {
    setPrevExamActive(isExamActive);
    if (isExamActive && open) {
      setOpen(false);
    }
  }

  const stopAnimations = useCallback(() => {
    activeAnimRef.current.x?.stop();
    activeAnimRef.current.y?.stop();
    activeAnimRef.current = { x: null, y: null };
  }, []);

  const syncDockedPosition = useCallback(
    (targetState: DockState, animated = false) => {
      const pos = computeDockedPosition(targetState, readBounds(triggerRef.current));
      stopAnimations();

      if (!animated) {
        x.set(pos.x);
        y.set(pos.y);
        return;
      }

      const transition = shouldReduceMotion
        ? { duration: 0.08 }
        : { type: "spring" as const, stiffness: 420, damping: 28, mass: 0.75 };

      activeAnimRef.current = {
        x: animate(x, pos.x, transition),
        y: animate(y, pos.y, transition),
      };
    },
    [shouldReduceMotion, stopAnimations, x, y],
  );

  useLayoutEffect(() => {
    if (open || isExamActive || isDraggingRef.current) return;
    syncDockedPosition(dockState, false);
  }, [dockState, isExamActive, open, syncDockedPosition]);

  useEffect(() => {
    if (open || isExamActive) return;

    const handleResize = () => {
      if (isDraggingRef.current) return;
      syncDockedPosition(dockState, false);
    };

    window.addEventListener("resize", handleResize);

    const el = triggerRef.current;
    const observer =
      el && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            if (!isDraggingRef.current) {
              syncDockedPosition(dockState, false);
            }
          })
        : null;
    if (el && observer) {
      observer.observe(el);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      observer?.disconnect();
    };
  }, [dockState, isExamActive, open, syncDockedPosition]);

  useEffect(() => {
    if (!isDragging) return;
    const handleBlur = () => {
      dragRef.current = null;
      isDraggingRef.current = false;
      setIsDragging(false);
      setPreviewSide(null);
      syncDockedPosition(dockState, true);
    };
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("blur", handleBlur);
    };
  }, [dockState, isDragging, syncDockedPosition]);

  useEffect(() => {
    return () => {
      stopAnimations();
      if (suppressTimerRef.current !== null) {
        window.clearTimeout(suppressTimerRef.current);
      }
    };
  }, [stopAnimations]);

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

  const handlePointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    stopAnimations();
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }

    dragRef.current = {
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      startX: x.get(),
      startY: y.get(),
      lastClientX: event.clientX,
      lastTime: performance.now(),
      velocityX: 0,
      moved: false,
      bounds: readBounds(event.currentTarget),
    };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const session = dragRef.current;
    if (!session || session.pointerId !== event.pointerId) return;

    const dx = event.clientX - session.startClientX;
    const dy = event.clientY - session.startClientY;

    if (!session.moved) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
      session.moved = true;
      isDraggingRef.current = true;
      setIsDragging(true);
    }

    const now = performance.now();
    const dtSec = Math.max(0.008, (now - session.lastTime) / 1000);
    const instantVx = (event.clientX - session.lastClientX) / dtSec;
    session.velocityX = session.velocityX * 0.65 + instantVx * 0.35;
    session.lastClientX = event.clientX;
    session.lastTime = now;

    const clamped = clampDragPosition(
      session.startX + dx,
      session.startY + dy,
      session.bounds,
    );
    x.set(clamped.x);
    y.set(clamped.y);

    const target = resolveSnapTarget(
      clamped.x,
      clamped.y,
      session.velocityX,
      session.bounds,
    );
    setPreviewSide((prev) => (prev === target.side ? prev : target.side));
  };

  const finishDrag = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const session = dragRef.current;
    if (!session || session.pointerId !== event.pointerId) return;

    dragRef.current = null;
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore if pointer already released
    }

    const wasMoved = session.moved;
    isDraggingRef.current = false;
    setIsDragging(false);
    setPreviewSide(null);

    if (!wasMoved) return;

    suppressClickRef.current = true;
    if (suppressTimerRef.current !== null) {
      window.clearTimeout(suppressTimerRef.current);
    }
    suppressTimerRef.current = window.setTimeout(() => {
      suppressClickRef.current = false;
      suppressTimerRef.current = null;
    }, 350);

    const target = resolveSnapTarget(
      x.get(),
      y.get(),
      session.velocityX,
      session.bounds,
    );
    const nextState: DockState = { side: target.side, yRatio: target.yRatio };

    setDockState(nextState);
    persistDockState(nextState);

    stopAnimations();
    const transition = shouldReduceMotion
      ? { duration: 0.08 }
      : { type: "spring" as const, stiffness: 420, damping: 28, mass: 0.75 };

    activeAnimRef.current = {
      x: animate(x, target.x, transition),
      y: animate(y, target.y, transition),
    };
  };

  const handleTriggerClick = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      if (suppressTimerRef.current !== null) {
        window.clearTimeout(suppressTimerRef.current);
        suppressTimerRef.current = null;
      }
      return;
    }
    setOpen(true);
  };

  const handleTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    let nextState: DockState | null = null;
    if (event.key === "ArrowLeft") {
      nextState = { side: "left", yRatio: dockState.yRatio };
    } else if (event.key === "ArrowRight") {
      nextState = { side: "right", yRatio: dockState.yRatio };
    } else if (event.key === "ArrowUp") {
      nextState = {
        side: dockState.side,
        yRatio: Math.max(0, Number((dockState.yRatio - KEYBOARD_STEP_Y).toFixed(3))),
      };
    } else if (event.key === "ArrowDown") {
      nextState = {
        side: dockState.side,
        yRatio: Math.min(1, Number((dockState.yRatio + KEYBOARD_STEP_Y).toFixed(3))),
      };
    }

    if (!nextState) return;
    event.preventDefault();
    setDockState(nextState);
    persistDockState(nextState);
    syncDockedPosition(nextState, true);
  };

  // Completely hidden during Exam Mode (Bilah 04 /ujian)
  if (isExamActive) {
    return null;
  }

  const triggerLabel =
    language === "en"
      ? "18 Wianjana Letter Chart (click to open, drag to left or right edge)"
      : "Daftar 18 Huruf Wianjana (klik untuk buka, geser ke tepi kiri atau kanan)";

  const dialogAlignClass =
    dockState.side === "left"
      ? "md:left-5 md:right-auto md:origin-bottom-left"
      : "md:right-5 md:left-auto md:origin-bottom-right";

  return (
    <AnimatePresence initial={false}>
      {isDragging && previewSide && (
        <motion.div
          key="wianjana-snap-rail"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className={cn(
            "fixed top-1/2 -translate-y-1/2 z-40 h-24 w-[3px] rounded-full bg-champagne/80 pointer-events-none",
            previewSide === "left" ? "left-1.5" : "right-1.5",
          )}
        />
      )}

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
          className={cn(
            "fixed z-50 inset-x-0 bottom-0 md:inset-x-auto md:bottom-5 w-full md:w-[720px] max-h-[85dvh] origin-bottom flex flex-col bg-obsidian-surface border border-line text-chalk shadow-2xl rounded-t-[14px] md:rounded-[12px] overflow-hidden pb-[env(safe-area-inset-bottom)] md:pb-0",
            dialogAlignClass,
          )}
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
              className="inline-flex items-center justify-center w-11 h-11 shrink-0 border border-line rounded-[8px] text-chalk hover:bg-chalk hover:text-obsidian transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2"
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
                  <span
                    className="font-balinese text-3xl sm:text-4xl text-champagne leading-tight my-1"
                    lang="ban"
                  >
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
          whileHover={shouldReduceMotion || isDragging ? undefined : { scale: 1.03 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.18, ease: PANEL_EASE }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onLostPointerCapture={finishDrag}
          onClick={handleTriggerClick}
          onKeyDown={handleTriggerKeyDown}
          aria-label={triggerLabel}
          title={triggerLabel}
          style={{
            x,
            y,
            background: "linear-gradient(180deg, #DEC08A 0%, #C79E5E 100%)",
          }}
          className={cn(
            "fixed top-0 left-0 z-40 h-11 w-11 lg:w-auto px-0 lg:px-3.5 rounded-[12px] border border-[#8A6338] overflow-hidden flex items-center justify-center gap-0 lg:gap-2.5 shadow-[0_12px_28px_rgba(0,0,0,0.6)] select-none touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne",
            isDragging ? "cursor-grabbing will-change-transform" : "cursor-grab",
          )}
        >
          {/* Subtle inner golden rim frame on compact mobile/tablet emblem */}
          <span
            aria-hidden="true"
            className="lg:hidden absolute inset-[3px] rounded-[9px] border border-[#6E4E2B]/30 pointer-events-none"
          />

          {/* 2 subtle pasihan lines */}
          <span
            aria-hidden="true"
            className="hidden lg:block absolute inset-x-2 top-2.5 h-px bg-[#6E4E2B]/30 pointer-events-none"
          />
          <span
            aria-hidden="true"
            className="hidden lg:block absolute inset-x-2 bottom-2.5 h-px bg-[#6E4E2B]/30 pointer-events-none"
          />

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
            <span
              className="font-balinese text-xl lg:text-lg text-ink-deep leading-none"
              lang="ban"
            >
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
