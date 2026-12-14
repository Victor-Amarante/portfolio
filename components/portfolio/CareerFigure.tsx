"use client";
import { useEffect, useRef, useState } from "react";
import { watchScroll } from "./scroll";

const cloud = [
  [35, 126],
  [76, 63],
  [86, 144],
  [123, 99],
  [171, 42],
  [182, 146],
  [226, 94],
  [242, 172],
  [270, 33],
  [310, 119],
  [350, 58],
  [369, 156],
  [414, 98],
  [451, 41],
  [447, 151],
];
const edges = cloud.flatMap(([x, y], i) =>
  cloud.flatMap(([x2, y2], j) =>
    j > i && Math.hypot(x - x2, y - y2) < 113 ? [[i, j]] : [],
  ),
);
const curve = Array.from({ length: 37 }, (_, i) => {
  const delta = (i - 18) / 18;
  const arch = 147 - 78 * (1 - delta * delta);
  return {
    x: 24 + 12 * i,
    y: 180 - 146 * Math.exp(-0.5 * Math.pow(delta * 3.3, 2)),
    arch,
    level: i % 2 === 0 ? arch : 149,
  };
});
const archPoints = curve
  .filter((_, i) => i % 2 === 0)
  .map((p) => p.x + "," + p.arch)
  .join(" ");
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (x: number) => Math.min(1, Math.max(x, 0));
const ease = (t: number) => t * t * (3 - 2 * t);

export default function CareerFigure() {
  const figure = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(2);
  useEffect(() => {
    const pinned = figure.current!.parentElement!;
    const roles = Array.from(pinned.parentElement!.querySelectorAll("article"));
    let last = -1;
    const stop = watchScroll((reduced) => {
      const top = roles.map((el) => el.getBoundingClientRect().top);
      const center =
        innerWidth <= 730
          ? Math.max(
              pinned.getBoundingClientRect().bottom + 40,
              innerHeight * 0.51,
            )
          : Math.min(innerHeight * 0.43, 340);
      let t = 0;
      for (let i = 1; i < roles.length; i++)
        t += clamp((center - top[i - 1]) / (top[i] - top[i - 1]));
      roles.forEach((el, i) =>
        el.classList.toggle("active", i === Math.round(t)),
      );
      // Newest first: network for Getronics and Amigo, bridge for the
      // engineering roles, then the probability curve at Fisher.
      const value = ease(clamp(2 - t)) + ease(clamp(4 - t));
      const next = reduced ? Math.round(value) : value;
      if (Math.abs(next - last) >= 0.0003) {
        setProgress(next);
        last = next;
      }
    });
    return () => {
      stop();
      roles.forEach((role) => role.classList.remove("active"));
    };
  }, []);
  const bridge = ease(clamp(progress)),
    graph = ease(clamp(progress - 1));
  const points = curve.map((d, i) => {
    const [x, y] = cloud[i % cloud.length];
    return {
      x: mix(d.x, x, graph),
      y: mix(mix(d.y, d.level, bridge), y, graph),
      r: mix(
        i % 6 === 0 ? 4 : 2.4,
        i < cloud.length ? (i % 3 === 0 ? 7 : 4.8) : 0,
        graph,
      ),
    };
  });
  return (
    <figure ref={figure}>
      <svg
        id="morph"
        viewBox="0 0 480 210"
        role="img"
        aria-label="A network becomes a bridge and then a probability curve as the timeline moves back in time."
      >
        <g stroke="var(--rule)" strokeWidth=".9" opacity={1 - graph * 0.8}>
          {[30, 60, 90, 120, 150, 180].map((y) => (
            <path
              key={y}
              d={`M18 ${y}H462`}
              strokeDasharray={y < 180 ? "1 6" : "none"}
            />
          ))}
        </g>
        <g stroke="currentColor" opacity={bridge * (1 - graph)}>
          {[150, 154, 178, 182].map((y) => (
            <path key={y} d={`M18 ${y}H462`} strokeWidth={y < 170 ? 2 : 1} />
          ))}
          {curve.map(
            ({ x, arch }, i) =>
              i % 2 === 0 && (
                <g key={x}>
                  <path d={`M${x} 149V${arch}`} strokeWidth=".9" />
                  {i % 8 === 2 && (
                    <path d={`M${x - 6} 155v23h12v-23`} fill="currentColor" />
                  )}
                </g>
              ),
          )}
          <polyline points={archPoints} strokeWidth={3} />
        </g>
        <g stroke="currentColor" opacity={graph}>
          {edges.map(([i, j]) => (
            <line
              key={i + "-" + j}
              strokeWidth="1.1"
              x1={points[i].x}
              y1={points[i].y}
              x2={points[j].x}
              y2={points[j].y}
            />
          ))}
        </g>
        <polyline
          stroke="currentColor"
          strokeWidth="1.6"
          points={points.map((p) => p.x + "," + p.y).join(" ")}
          opacity={1 - graph}
        />
        {points.map(({ x, y, r }, i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={r}
            stroke="none"
            fill={i % 6 === 0 ? "var(--sun)" : "currentColor"}
          />
        ))}
      </svg>
      <figcaption id="phase">
        {progress < 0.5
          ? "Statistical modeling"
          : progress < 1.5
            ? "Software engineering"
            : "Distributed AI systems"}
      </figcaption>
    </figure>
  );
}
