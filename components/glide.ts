const running = new WeakMap<HTMLElement, () => void>();

/**
 * Slides a row sideways. Browsers jump instead of sliding when the computer's own animations are turned off,
 * so this moves the row itself. Touching or scrolling the row stops it.
 */
export function glide(row: HTMLElement, to: number, smooth: boolean) {
  running.get(row)?.();
  const left = Math.max(0, Math.min(to, row.scrollWidth - row.clientWidth));
  if (!smooth) {
    row.scrollTo({ left, behavior: "instant" });
    return;
  }
  const from = row.scrollLeft;
  const start = performance.now();
  let id = 0;
  const stop = () => {
    cancelAnimationFrame(id);
    row.style.scrollSnapType = "";
    row.removeEventListener("pointerdown", stop);
    row.removeEventListener("wheel", stop);
    running.delete(row);
  };
  const frame = (now: number) => {
    const t = Math.max(0, Math.min((now - start) / 850, 1));
    row.scrollLeft = from + (left - from) * (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
    if (t < 1) id = requestAnimationFrame(frame);
    else stop();
  };
  row.style.scrollSnapType = "none";
  row.addEventListener("pointerdown", stop);
  row.addEventListener("wheel", stop, { passive: true });
  running.set(row, stop);
  id = requestAnimationFrame(frame);
}
