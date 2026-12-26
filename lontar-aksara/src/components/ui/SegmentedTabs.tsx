import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "framer-motion";
import {
  computeDragThumb,
  computeNormalizedProgress,
  type SegmentRect,
} from "@/lib/segmentedSlider";
import { cn } from "@/lib/utils";

export interface SegmentedTabItem<T extends string> {
  value: T;
  label: ReactNode;
  ariaLabel?: string;
  badge?: ReactNode;
  buttonClassName?: string;
}

export interface SegmentedTabsProps<T extends string> {
  items: readonly SegmentedTabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  onItemHover?: (value: T | null) => void;
  onDragProgress?: (progress: number | null, targetIndex: number) => void;
  ariaLabel: string;
  role?: "radiogroup" | "tablist";
  commitMode?: "live" | "release";
  className?: string;
  thumbClassName?: string;
  itemClassName?: string;
  activeItemClassName?: string;
  inactiveItemClassName?: string;
  maxOvershoot?: number;
}

interface MeasuredSegment extends SegmentRect {
  top: number;
  height: number;
}

interface DragState {
  active: boolean;
  dragging: boolean;
  pointerId: number;
  startClientX: number;
  startClientY: number;
  lastClientX: number;
  startedOnActive: boolean;
  pressedIndex: number;
  grabCenterOffset: number;
  targetIndex: number;
  abortedByScroll: boolean;
  holdTimer: ReturnType<typeof setTimeout> | null;
}

const DRAG_THRESHOLD_PX = 5;
const SCROLL_ABORT_PX = 10;
const HOLD_MOVE_TOLERANCE_PX = 6;
const ACTIVE_HOLD_MS = 140;
const INACTIVE_HOLD_MS = 180;
const CLICK_SUPPRESS_MS = 400;
const PRESS_SCALE = 0.97;
const DRAG_SCALE = 1.02;

const SNAP_SPRING = {
  type: "spring",
  stiffness: 460,
  damping: 34,
  mass: 0.75,
} as const;

const SCALE_SPRING = {
  type: "spring",
  stiffness: 520,
  damping: 32,
} as const;

const REDUCED_TWEEN = { duration: 0.08, ease: "easeOut" } as const;

function tryVibrate(durationMs: number) {
  try {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(durationMs);
    }
  } catch {
    // Ignore platforms that block or reject haptics.
  }
}

export function SegmentedTabs<T extends string>({
  items,
  value,
  onChange,
  onItemHover,
  onDragProgress,
  ariaLabel,
  role = "radiogroup",
  commitMode = "live",
  className,
  thumbClassName,
  itemClassName,
  activeItemClassName,
  inactiveItemClassName,
  maxOvershoot = 3,
}: SegmentedTabsProps<T>) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const trackRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rectsRef = useRef<MeasuredSegment[]>([]);
  const lastTargetRectRef = useRef<MeasuredSegment | null>(null);
  const initializedRef = useRef(false);
  const prevValueRef = useRef<T>(value);
  const suppressClickRef = useRef(false);
  const clickResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const orientationRafRef = useRef<number | null>(null);
  const windowCleanupRef = useRef<(() => void) | null>(null);

  const animsRef = useRef<{
    x: AnimationPlaybackControls | null;
    y: AnimationPlaybackControls | null;
    w: AnimationPlaybackControls | null;
    h: AnimationPlaybackControls | null;
    scaleX: AnimationPlaybackControls | null;
    scaleY: AnimationPlaybackControls | null;
  }>({
    x: null,
    y: null,
    w: null,
    h: null,
    scaleX: null,
    scaleY: null,
  });

  const dragRef = useRef<DragState>({
    active: false,
    dragging: false,
    pointerId: -1,
    startClientX: 0,
    startClientY: 0,
    lastClientX: 0,
    startedOnActive: false,
    pressedIndex: -1,
    grabCenterOffset: 0,
    targetIndex: -1,
    abortedByScroll: false,
    holdTimer: null,
  });

  const [isGrabbing, setIsGrabbing] = useState(false);
  const [dragPreviewIndex, setDragPreviewIndex] = useState<number | null>(null);

  const thumbX = useMotionValue(0);
  const thumbY = useMotionValue(0);
  const thumbW = useMotionValue(0);
  const thumbH = useMotionValue(0);
  const thumbScaleX = useMotionValue(1);
  const thumbScaleY = useMotionValue(1);
  const thumbOpacity = useMotionValue(0);

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.value === value),
  );

  const itemsRef = useRef(items);
  const activeIndexRef = useRef(activeIndex);
  const valueRef = useRef(value);
  const onChangeRef = useRef(onChange);
  const onItemHoverRef = useRef(onItemHover);
  const onDragProgressRef = useRef(onDragProgress);
  const commitModeRef = useRef(commitMode);
  const reducedMotionRef = useRef(prefersReducedMotion);
  const maxOvershootRef = useRef(maxOvershoot);

  useLayoutEffect(() => {
    itemsRef.current = items;
    activeIndexRef.current = activeIndex;
    valueRef.current = value;
    onChangeRef.current = onChange;
    onItemHoverRef.current = onItemHover;
    onDragProgressRef.current = onDragProgress;
    commitModeRef.current = commitMode;
    reducedMotionRef.current = prefersReducedMotion;
    maxOvershootRef.current = maxOvershoot;
  });

  const stopGeometryAnims = useCallback(() => {
    animsRef.current.x?.stop();
    animsRef.current.y?.stop();
    animsRef.current.w?.stop();
    animsRef.current.h?.stop();
    animsRef.current.x = null;
    animsRef.current.y = null;
    animsRef.current.w = null;
    animsRef.current.h = null;
  }, []);

  const stopScaleAnims = useCallback(() => {
    animsRef.current.scaleX?.stop();
    animsRef.current.scaleY?.stop();
    animsRef.current.scaleX = null;
    animsRef.current.scaleY = null;
  }, []);

  const animateThumbScale = useCallback(
    (target: number) => {
      stopScaleAnims();
      if (reducedMotionRef.current) {
        thumbScaleX.set(1);
        thumbScaleY.set(1);
        return;
      }
      animsRef.current.scaleX = animate(thumbScaleX, target, SCALE_SPRING);
      animsRef.current.scaleY = animate(thumbScaleY, target, SCALE_SPRING);
    },
    [stopScaleAnims, thumbScaleX, thumbScaleY],
  );

  const clearHoldTimer = useCallback(() => {
    if (dragRef.current.holdTimer !== null) {
      clearTimeout(dragRef.current.holdTimer);
      dragRef.current.holdTimer = null;
    }
  }, []);

  const clearSuppressTimer = useCallback(() => {
    if (clickResetTimerRef.current !== null) {
      clearTimeout(clickResetTimerRef.current);
      clickResetTimerRef.current = null;
    }
  }, []);

  const detachWindowListeners = useCallback(() => {
    if (windowCleanupRef.current) {
      windowCleanupRef.current();
      windowCleanupRef.current = null;
    }
  }, []);

  // Measure sub-pixel rects relative to the track's padding box so fractional CSS grids align crisply.
  const measureRects = useCallback((): MeasuredSegment[] => {
    const track = trackRef.current;
    if (!track) return [];

    const trackRect = track.getBoundingClientRect();
    const scaleX = track.offsetWidth > 0 ? trackRect.width / track.offsetWidth : 1;
    const scaleY = track.offsetHeight > 0 ? trackRect.height / track.offsetHeight : 1;
    const safeScaleX = scaleX > 0 ? scaleX : 1;
    const safeScaleY = scaleY > 0 ? scaleY : 1;

    const originLeft = trackRect.left + track.clientLeft * safeScaleX;
    const originTop = trackRect.top + track.clientTop * safeScaleY;

    const measured: MeasuredSegment[] = [];
    for (let i = 0; i < itemsRef.current.length; i++) {
      const btn = buttonRefs.current[i];
      if (!btn) continue;
      const btnRect = btn.getBoundingClientRect();
      measured.push({
        left: (btnRect.left - originLeft) / safeScaleX + track.scrollLeft,
        top: (btnRect.top - originTop) / safeScaleY + track.scrollTop,
        width: btnRect.width / safeScaleX,
        height: btnRect.height / safeScaleY,
      });
    }
    rectsRef.current = measured;
    return measured;
  }, []);

  const positionThumbAt = useCallback(
    (index: number, instant: boolean) => {
      const rect = rectsRef.current[index];
      if (!rect || rect.width <= 0) return;

      stopGeometryAnims();

      if (instant) {
        lastTargetRectRef.current = rect;
        thumbX.set(rect.left);
        thumbY.set(rect.top);
        thumbW.set(rect.width);
        thumbH.set(rect.height);
        thumbOpacity.set(1);
        return;
      }

      lastTargetRectRef.current = rect;
      const transition = reducedMotionRef.current ? REDUCED_TWEEN : SNAP_SPRING;
      animsRef.current.x = animate(thumbX, rect.left, transition);
      animsRef.current.y = animate(thumbY, rect.top, transition);
      animsRef.current.w = animate(thumbW, rect.width, transition);
      animsRef.current.h = animate(thumbH, rect.height, transition);
      thumbOpacity.set(1);
    },
    [stopGeometryAnims, thumbH, thumbOpacity, thumbW, thumbX, thumbY],
  );

  const resetThumbScale = useCallback(() => {
    animateThumbScale(1);
  }, [animateThumbScale]);

  // Measure on mount, resize, orientation change, and font readiness.
  useLayoutEffect(() => {
    const syncLayout = () => {
      const rects = measureRects();
      if (rects.length === 0 || dragRef.current.dragging) return;
      const target = rects[activeIndexRef.current];
      if (!target || target.width <= 0) return;

      const prev = lastTargetRectRef.current;
      const rectChanged =
        !prev ||
        Math.abs(prev.left - target.left) > 0.25 ||
        Math.abs(prev.top - target.top) > 0.25 ||
        Math.abs(prev.width - target.width) > 0.25 ||
        Math.abs(prev.height - target.height) > 0.25;

      if (!initializedRef.current || rectChanged) {
        positionThumbAt(activeIndexRef.current, true);
        initializedRef.current = true;
      }
    };

    const handleOrientationChange = () => {
      syncLayout();
      if (orientationRafRef.current !== null) {
        cancelAnimationFrame(orientationRafRef.current);
      }
      orientationRafRef.current = requestAnimationFrame(() => {
        orientationRafRef.current = null;
        syncLayout();
      });
    };

    syncLayout();

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            syncLayout();
          })
        : null;

    if (observer) {
      if (trackRef.current) observer.observe(trackRef.current);
      for (const btn of buttonRefs.current) {
        if (btn) observer.observe(btn);
      }
    }

    window.addEventListener("resize", syncLayout);
    window.addEventListener("orientationchange", handleOrientationChange);

    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) syncLayout();
      });
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener("resize", syncLayout);
      window.removeEventListener("orientationchange", handleOrientationChange);
      if (orientationRafRef.current !== null) {
        cancelAnimationFrame(orientationRafRef.current);
        orientationRafRef.current = null;
      }
    };
  }, [items.length, measureRects, positionThumbAt]);

  // Animate when the selected value changes; ResizeObserver handles label-width shifts.
  useLayoutEffect(() => {
    measureRects();
    if (dragRef.current.dragging) {
      prevValueRef.current = value;
      return;
    }

    const valueChanged = prevValueRef.current !== value;
    prevValueRef.current = value;

    if (!initializedRef.current) {
      positionThumbAt(activeIndex, true);
      initializedRef.current = true;
      return;
    }

    if (valueChanged) {
      positionThumbAt(activeIndex, false);
    }
  }, [value, activeIndex, measureRects, positionThumbAt]);

  // Block iOS/Android page scroll and edge back-swipe while scrubbing the pill.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleTouchMove = (event: TouchEvent) => {
      const drag = dragRef.current;
      if (!drag.active) return;
      if (drag.dragging || drag.startedOnActive) {
        if (event.cancelable) {
          event.preventDefault();
        }
      }
    };

    track.addEventListener("touchmove", handleTouchMove, { passive: false });
    return () => {
      track.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  useEffect(() => {
    return () => {
      clearHoldTimer();
      clearSuppressTimer();
      detachWindowListeners();
      stopGeometryAnims();
      stopScaleAnims();
    };
  }, [
    clearHoldTimer,
    clearSuppressTimer,
    detachWindowListeners,
    stopGeometryAnims,
    stopScaleAnims,
  ]);

  const engageDragMode = useCallback(
    (moveThumbToPressed: boolean) => {
      const drag = dragRef.current;
      if (!drag.active || drag.dragging || drag.abortedByScroll) return;

      clearHoldTimer();
      drag.dragging = true;
      setIsGrabbing(true);
      onItemHoverRef.current?.(null);

      animateThumbScale(DRAG_SCALE);
      tryVibrate(6);

      if (moveThumbToPressed && drag.pressedIndex >= 0) {
        drag.targetIndex = drag.pressedIndex;
        setDragPreviewIndex(drag.pressedIndex);
        positionThumbAt(drag.pressedIndex, false);
        const pressedRect = rectsRef.current[drag.pressedIndex];
        if (pressedRect) {
          const progress = computeNormalizedProgress(
            rectsRef.current,
            pressedRect.left + pressedRect.width / 2,
          );
          onDragProgressRef.current?.(progress, drag.pressedIndex);
        }
        if (commitModeRef.current === "live") {
          const item = itemsRef.current[drag.pressedIndex];
          if (item && item.value !== valueRef.current) {
            onChangeRef.current(item.value);
          }
        }
      } else {
        setDragPreviewIndex(activeIndexRef.current);
      }
    },
    [animateThumbScale, clearHoldTimer, positionThumbAt],
  );

  const cancelActiveGesture = useCallback(() => {
    const drag = dragRef.current;
    clearHoldTimer();
    detachWindowListeners();
    const wasDragging = drag.dragging;
    drag.active = false;
    drag.dragging = false;
    drag.abortedByScroll = false;
    setIsGrabbing(false);
    setDragPreviewIndex(null);
    resetThumbScale();
    if (wasDragging) {
      onDragProgressRef.current?.(null, activeIndexRef.current);
      positionThumbAt(activeIndexRef.current, false);
    }
  }, [clearHoldTimer, detachWindowListeners, positionThumbAt, resetThumbScale]);

  const handleGlobalPointerMove = useCallback(
    (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag.active || event.pointerId !== drag.pointerId) return;

      drag.lastClientX = event.clientX;
      const dx = event.clientX - drag.startClientX;
      const dy = event.clientY - drag.startClientY;

      if (!drag.dragging) {
        if (drag.abortedByScroll) return;

        if (
          !drag.startedOnActive &&
          Math.abs(dy) >= SCROLL_ABORT_PX &&
          Math.abs(dy) > Math.abs(dx)
        ) {
          clearHoldTimer();
          drag.abortedByScroll = true;
          resetThumbScale();
          return;
        }

        if (
          Math.abs(dx) >= DRAG_THRESHOLD_PX &&
          (drag.startedOnActive || Math.abs(dx) >= Math.abs(dy) * 1.1)
        ) {
          engageDragMode(false);
        } else {
          return;
        }
      }

      const track = trackRef.current;
      const rects = rectsRef.current;
      if (!track || rects.length === 0) return;

      const trackRect = track.getBoundingClientRect();
      const scaleX = track.offsetWidth > 0 ? trackRect.width / track.offsetWidth : 1;
      const safeScaleX = scaleX > 0 ? scaleX : 1;
      const originLeft = trackRect.left + track.clientLeft * safeScaleX;
      const localX = (event.clientX - originLeft) / safeScaleX + track.scrollLeft;
      const desiredCenterX = localX - drag.grabCenterOffset;
      const metrics = computeDragThumb(rects, desiredCenterX, maxOvershootRef.current);

      if (metrics.targetIndex < 0) return;

      stopGeometryAnims();
      thumbX.set(metrics.left);
      thumbW.set(metrics.width);
      const targetRect = rects[metrics.targetIndex];
      if (targetRect) {
        thumbY.set(targetRect.top);
        thumbH.set(targetRect.height);
      }
      if (reducedMotionRef.current) {
        thumbScaleX.set(1);
        thumbScaleY.set(1);
      } else {
        thumbScaleX.set(DRAG_SCALE * (1 - Math.abs(metrics.overshootRatio) * 0.035));
        thumbScaleY.set(DRAG_SCALE);
      }

      const progress = computeNormalizedProgress(
        rects,
        metrics.left + metrics.width / 2,
      );
      onDragProgressRef.current?.(progress, metrics.targetIndex);

      if (metrics.targetIndex !== drag.targetIndex) {
        drag.targetIndex = metrics.targetIndex;
        setDragPreviewIndex(metrics.targetIndex);
        tryVibrate(4);

        if (commitModeRef.current === "live") {
          const nextItem = itemsRef.current[metrics.targetIndex];
          if (nextItem && nextItem.value !== valueRef.current) {
            onChangeRef.current(nextItem.value);
          }
        }
      }
    },
    [
      clearHoldTimer,
      engageDragMode,
      resetThumbScale,
      stopGeometryAnims,
      thumbH,
      thumbScaleX,
      thumbScaleY,
      thumbW,
      thumbX,
      thumbY,
    ],
  );

  const handleGlobalPointerUp = useCallback(
    (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag.active || event.pointerId !== drag.pointerId) return;

      clearHoldTimer();
      detachWindowListeners();

      const wasDragging = drag.dragging;
      const finalIndex = drag.targetIndex;
      drag.active = false;
      drag.dragging = false;
      drag.abortedByScroll = false;

      if (wasDragging) {
        suppressClickRef.current = true;
        clearSuppressTimer();
        clickResetTimerRef.current = setTimeout(() => {
          suppressClickRef.current = false;
          clickResetTimerRef.current = null;
        }, CLICK_SUPPRESS_MS);

        setIsGrabbing(false);
        setDragPreviewIndex(null);
        resetThumbScale();

        const resolvedIndex = finalIndex >= 0 ? finalIndex : activeIndexRef.current;
        const finalItem = itemsRef.current[resolvedIndex];
        if (finalItem && finalItem.value !== valueRef.current) {
          onChangeRef.current(finalItem.value);
        }
        onDragProgressRef.current?.(null, resolvedIndex);
        positionThumbAt(resolvedIndex, false);
      } else {
        resetThumbScale();
      }
    },
    [
      clearHoldTimer,
      clearSuppressTimer,
      detachWindowListeners,
      positionThumbAt,
      resetThumbScale,
    ],
  );

  const handleGlobalPointerCancel = useCallback(
    (event: PointerEvent) => {
      if (event.pointerId !== dragRef.current.pointerId) return;
      cancelActiveGesture();
    },
    [cancelActiveGesture],
  );

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const track = trackRef.current;
    if (!track) return;

    const rects = measureRects();
    if (rects.length === 0) return;

    const trackRect = track.getBoundingClientRect();
    const scaleX = track.offsetWidth > 0 ? trackRect.width / track.offsetWidth : 1;
    const safeScaleX = scaleX > 0 ? scaleX : 1;
    const originLeft = trackRect.left + track.clientLeft * safeScaleX;
    const localX = (event.clientX - originLeft) / safeScaleX + track.scrollLeft;

    const targetEl = event.target as HTMLElement | null;
    const buttonEl = targetEl?.closest<HTMLButtonElement>("[data-segment-index]");
    const rawIdx = buttonEl?.dataset.segmentIndex;
    const pressedIndex = rawIdx !== undefined ? Number(rawIdx) : activeIndex;

    const startedOnActive = pressedIndex === activeIndex;
    const activeRect = rects[activeIndex];
    const activeCenter = activeRect ? activeRect.left + activeRect.width / 2 : localX;

    clearHoldTimer();
    detachWindowListeners();

    const drag = dragRef.current;
    drag.active = true;
    drag.dragging = false;
    drag.pointerId = event.pointerId;
    drag.startClientX = event.clientX;
    drag.startClientY = event.clientY;
    drag.lastClientX = event.clientX;
    drag.startedOnActive = startedOnActive;
    drag.pressedIndex = pressedIndex;
    drag.grabCenterOffset = startedOnActive ? localX - activeCenter : 0;
    drag.targetIndex = activeIndex;
    drag.abortedByScroll = false;

    window.addEventListener("pointermove", handleGlobalPointerMove, { passive: true });
    window.addEventListener("pointerup", handleGlobalPointerUp);
    window.addEventListener("pointercancel", handleGlobalPointerCancel);
    windowCleanupRef.current = () => {
      window.removeEventListener("pointermove", handleGlobalPointerMove);
      window.removeEventListener("pointerup", handleGlobalPointerUp);
      window.removeEventListener("pointercancel", handleGlobalPointerCancel);
    };

    if (startedOnActive) {
      animateThumbScale(PRESS_SCALE);
      drag.holdTimer = setTimeout(() => {
        if (
          drag.active &&
          !drag.dragging &&
          !drag.abortedByScroll &&
          Math.abs(drag.lastClientX - drag.startClientX) <= HOLD_MOVE_TOLERANCE_PX
        ) {
          engageDragMode(false);
        }
      }, ACTIVE_HOLD_MS);
    } else {
      drag.holdTimer = setTimeout(() => {
        if (
          drag.active &&
          !drag.dragging &&
          !drag.abortedByScroll &&
          Math.abs(drag.lastClientX - drag.startClientX) <= HOLD_MOVE_TOLERANCE_PX
        ) {
          engageDragMode(true);
        }
      }, INACTIVE_HOLD_MS);
    }
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const count = items.length;
    if (count === 0) return;

    let nextIndex = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (activeIndex + 1) % count;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (activeIndex - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex < 0) return;
    event.preventDefault();
    onChange(items[nextIndex].value);
    buttonRefs.current[nextIndex]?.focus();
  };

  const itemRole = role === "tablist" ? "tab" : "radio";
  const highlightedIndex = dragPreviewIndex !== null ? dragPreviewIndex : activeIndex;

  return (
    <div
      ref={trackRef}
      role={role}
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onContextMenu={(event) => event.preventDefault()}
      onDragStart={(event) => event.preventDefault()}
      onPointerLeave={() => {
        if (!dragRef.current.dragging) {
          onItemHover?.(null);
        }
      }}
      style={{ WebkitTouchCallout: "none" }}
      className={cn(
        "relative select-none touch-pan-y shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
        isGrabbing && "cursor-grabbing",
        className,
      )}
    >
      <motion.span
        aria-hidden="true"
        style={{
          x: thumbX,
          y: thumbY,
          width: thumbW,
          height: thumbH,
          scaleX: thumbScaleX,
          scaleY: thumbScaleY,
          opacity: thumbOpacity,
        }}
        className={cn(
          "pointer-events-none absolute top-0 left-0 z-0 shadow-[0_1px_3px_rgba(0,0,0,0.28)]",
          isGrabbing && "will-change-transform shadow-[0_8px_18px_-6px_rgba(0,0,0,0.5)]",
          thumbClassName,
        )}
      />

      {items.map((item, index) => {
        const isSelected = index === activeIndex;
        const isHighlighted = index === highlightedIndex;
        const ariaProps =
          itemRole === "tab"
            ? { "aria-selected": isSelected }
            : { "aria-checked": isSelected };

        return (
          <button
            key={item.value}
            ref={(node) => {
              buttonRefs.current[index] = node;
            }}
            type="button"
            role={itemRole}
            data-segment-index={index}
            data-highlighted={isHighlighted ? "true" : "false"}
            tabIndex={isSelected ? 0 : -1}
            aria-label={item.ariaLabel}
            {...ariaProps}
            onClick={(event) => {
              if (suppressClickRef.current) {
                event.preventDefault();
                suppressClickRef.current = false;
                clearSuppressTimer();
                return;
              }
              onChange(item.value);
            }}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse" && !dragRef.current.dragging) {
                onItemHover?.(item.value);
              }
            }}
            className={cn(
              "relative z-10 inline-flex items-center justify-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-champagne focus-visible:outline-offset-2",
              isSelected ? "touch-none" : "touch-pan-y",
              isGrabbing
                ? "cursor-grabbing"
                : isSelected
                  ? "cursor-grab"
                  : "cursor-pointer",
              itemClassName,
              item.buttonClassName,
              isHighlighted ? activeItemClassName : inactiveItemClassName,
            )}
          >
            {item.label}
            {item.badge}
          </button>
        );
      })}
    </div>
  );
}
