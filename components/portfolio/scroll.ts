// Coalesce scroll, layout changes and motion preference changes into one frame.
export function watchScroll(update: (reduced: boolean) => void) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  function draw() {
    frame = 0;
    update(motion.matches);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  const resize = new ResizeObserver(schedule);
  resize.observe(document.body);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  motion.addEventListener("change", schedule);
  draw();
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    motion.removeEventListener("change", schedule);
  };
}
