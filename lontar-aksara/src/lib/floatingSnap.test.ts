import { describe, expect, it } from "vitest";
import {
  clampDragPosition,
  computeDockedPosition,
  resolveSnapTarget,
  type DockBounds,
} from "@/lib/floatingSnap";

const desktopBounds: DockBounds = {
  viewportWidth: 1280,
  viewportHeight: 720,
  elementWidth: 138,
  elementHeight: 44,
  edgeMargin: 20,
  topInset: 84,
  bottomInset: 20,
};

const mobileBounds: DockBounds = {
  viewportWidth: 390,
  viewportHeight: 844,
  elementWidth: 44,
  elementHeight: 44,
  edgeMargin: 12,
  topInset: 76,
  bottomInset: 12,
};

describe("floatingSnap", () => {
  it("snaps to the left edge when released in the left half", () => {
    const result = resolveSnapTarget(240, 300, 0, desktopBounds);
    expect(result.side).toBe("left");
    expect(result.x).toBe(20);
    expect(result.y).toBe(300);
  });

  it("snaps to the right edge when released in the right half or dead center", () => {
    const centerX = (desktopBounds.viewportWidth - desktopBounds.elementWidth) / 2;
    const centerResult = resolveSnapTarget(centerX, 300, 0, desktopBounds);
    expect(centerResult.side).toBe("right");
    expect(centerResult.x).toBe(1280 - 138 - 20);

    const rightResult = resolveSnapTarget(900, 300, 0, desktopBounds);
    expect(rightResult.side).toBe("right");
    expect(rightResult.x).toBe(1280 - 138 - 20);
  });

  it("uses horizontal flick velocity to bounce across to the opposite edge", () => {
    const centerX = (desktopBounds.viewportWidth - desktopBounds.elementWidth) / 2;
    const flickLeft = resolveSnapTarget(centerX + 40, 320, -900, desktopBounds);
    expect(flickLeft.side).toBe("left");
    expect(flickLeft.x).toBe(20);

    const flickRight = resolveSnapTarget(centerX - 40, 320, 900, desktopBounds);
    expect(flickRight.side).toBe("right");
    expect(flickRight.x).toBe(1280 - 138 - 20);
  });

  it("clamps vertical positions between topInset and bottomInset", () => {
    const tooHigh = clampDragPosition(-50, -100, desktopBounds);
    expect(tooHigh.x).toBe(20);
    expect(tooHigh.y).toBe(84);

    const tooLow = clampDragPosition(5000, 5000, desktopBounds);
    expect(tooLow.x).toBe(1280 - 138 - 20);
    expect(tooLow.y).toBe(720 - 44 - 20);

    const snappedTop = resolveSnapTarget(100, 0, 0, desktopBounds);
    expect(snappedTop.yRatio).toBe(0);
    expect(snappedTop.y).toBe(84);

    const snappedBottom = resolveSnapTarget(100, 1200, 0, desktopBounds);
    expect(snappedBottom.yRatio).toBe(1);
    expect(snappedBottom.y).toBe(656);
  });

  it("keeps the button flush with its docked edge across viewport sizes", () => {
    const desktopRight = computeDockedPosition({ side: "right", yRatio: 1 }, desktopBounds);
    expect(desktopRight.x).toBe(1280 - 138 - 20);
    expect(desktopRight.y).toBe(720 - 44 - 20);

    const mobileRight = computeDockedPosition({ side: "right", yRatio: 1 }, mobileBounds);
    expect(mobileRight.x).toBe(390 - 44 - 12);
    expect(mobileRight.y).toBe(844 - 44 - 12);

    const mobileLeft = computeDockedPosition({ side: "left", yRatio: 0.5 }, mobileBounds);
    expect(mobileLeft.x).toBe(12);
    expect(mobileLeft.y).toBe(76 + 0.5 * (844 - 44 - 12 - 76));
  });
});
