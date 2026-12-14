"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TALK_ROWS, talkSrc } from "@/data/talks";
import { closeOnBackdrop } from "./dialog";

const photos = TALK_ROWS.flat();

export default function PhotoArchive() {
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<[number, number] | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const photo = index === null ? null : photos[index];
  function step(delta: number) {
    setIndex((i) => ((i ?? 0) + delta + photos.length) % photos.length);
  }
  return (
    <>
      <button
        className="line"
        aria-haspopup="dialog"
        onClick={() => {
          setIndex(0);
          dialog.current?.showModal();
        }}
      >
        View the photo archive
      </button>
      <dialog
        ref={dialog}
        className="archive"
        aria-label="Speaking photo archive"
        onClose={() => setIndex(null)}
        onClick={closeOnBackdrop}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <form method="dialog">
          <button aria-label="Close photo archive">
            <span className="plus" />
          </button>
        </form>
        {photo && index !== null && (
          <>
            <figure aria-live="polite" aria-atomic="true">
              <img
                src={talkSrc(photo.slug, "lg", "webp")}
                alt={photo.alt}
                onTouchStart={(e) => {
                  start.current =
                    e.touches.length === 1
                      ? [e.touches[0].clientX, e.touches[0].clientY]
                      : null;
                }}
                onTouchEnd={(e) => {
                  if (!start.current) return;
                  const dx = e.changedTouches[0].clientX - start.current[0],
                    dy = e.changedTouches[0].clientY - start.current[1];
                  start.current = null;
                  if (Math.abs(dx) > Math.max(48, Math.abs(dy)))
                    step(dx < 0 ? 1 : -1);
                }}
              />
              <figcaption>
                <small>
                  {photo.kicker} · {index + 1} / {photos.length}
                </small>
                <h3>{photo.title}</h3>
                <p>{photo.desc}</p>
              </figcaption>
            </figure>
            <div className="archive-controls">
              <button aria-label="Previous photo" onClick={() => step(-1)}>
                <ArrowLeft />
              </button>
              {photos.map((p, i) => (
                <button
                  key={p.slug}
                  aria-label={`Show photo ${i + 1}, ${p.title}`}
                  aria-pressed={index === i}
                  onClick={() => setIndex(i)}
                >
                  <img src={talkSrc(p.slug, "sm", "webp")} alt="" />
                </button>
              ))}
              <button aria-label="Next photo" onClick={() => step(1)}>
                <ArrowRight />
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
