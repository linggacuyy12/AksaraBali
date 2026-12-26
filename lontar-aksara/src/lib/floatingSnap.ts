export type DockSide = "left" | "right";

export interface DockBounds {
  viewportWidth: number;
  viewportHeight: number;
  elementWidth: number;
  elementHeight: number;
  edgeMargin: number;
  topInset: number;
  bottomInset: number;
}

export interface DockState {
  side: DockSide;
  yRatio: number;
}

function getLimits(bounds: DockBounds) {
  const minX = bounds.edgeMargin;
  const maxX = Math.max(
    minX,
    bounds.viewportWidth - bounds.elementWidth - bounds.edgeMargin,
  );
  const minY = Math.max(bounds.edgeMargin, bounds.topInset);
  const maxY = Math.max(
    minY,
    bounds.viewportHeight -
      bounds.elementHeight -
      Math.max(bounds.edgeMargin, bounds.bottomInset),
  );
  return { minX, maxX, minY, maxY };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function clampDragPosition(
  x: number,
  y: number,
  bounds: DockBounds,
): { x: number; y: number } {
  const { minX, maxX, minY, maxY } = getLimits(bounds);
  return {
    x: clamp(x, minX, maxX),
    y: clamp(y, minY, maxY),
  };
}

export function computeDockedPosition(
  state: DockState,
  bounds: DockBounds,
): { x: number; y: number } {
  const { minX, maxX, minY, maxY } = getLimits(bounds);
  const ratio = clamp(state.yRatio, 0, 1);
  return {
    x: state.side === "left" ? minX : maxX,
    y: minY + ratio * (maxY - minY),
  };
}

export function resolveSnapTarget(
  currentX: number,
  currentY: number,
  velocityX: number,
  bounds: DockBounds,
): { side: DockSide; yRatio: number; x: number; y: number } {
  const { minX, maxX, minY, maxY } = getLimits(bounds);
  const clamped = clampDragPosition(currentX, currentY, bounds);
  const cappedVelocityX = clamp(velocityX, -1200, 1200);
  const projectedCenterX =
    clamped.x + bounds.elementWidth / 2 + cappedVelocityX * 0.12;

  const side: DockSide =
    projectedCenterX < bounds.viewportWidth / 2 ? "left" : "right";
  const spanY = maxY - minY;
  const yRatio = spanY > 0 ? clamp((clamped.y - minY) / spanY, 0, 1) : 1;

  return {
    side,
    yRatio,
    x: side === "left" ? minX : maxX,
    y: clamped.y,
  };
}
