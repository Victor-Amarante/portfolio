"use client";
import { useRef, useEffect } from "react";

export default function Traveller() {
  const path = useRef<SVGPathElement>(null);
  const ball = useRef<SVGCircleElement>(null);
  useEffect(() => {
    const wave = path.current!,
      dot = ball.current!;
    const length = wave.getTotalLength();
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      frame = 0;
    function flow(ms: number) {
      const t = (ms % 8100) / 8100;
      const point = wave.getPointAtLength(t * length);
      dot.setAttribute("cx", String(point.x));
      dot.setAttribute("cy", String(point.y));
      dot.style.opacity = String(Math.min(t * 12, 1, (1 - t) * 10));
      frame = requestAnimationFrame(flow);
    }
    function animate() {
      cancelAnimationFrame(frame);
      if (visible && !motion.matches) frame = requestAnimationFrame(flow);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      animate();
    });
    observer.observe(wave.ownerSVGElement!);
    motion.addEventListener("change", animate);
    return () => {
      visible = false;
      observer.disconnect();
      motion.removeEventListener("change", animate);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <>
      <path
        ref={path}
        id="wave"
        d="M25 681Q350 680 493 610T752 514"
        fill="none"
        stroke="none"
      />
      <circle
        ref={ball}
        id="traveller"
        r="6"
        fill="#cb5127"
        stroke="none"
        opacity="0"
      />
    </>
  );
}
