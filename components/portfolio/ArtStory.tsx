"use client";
import { useRef } from "react";
import { closeOnBackdrop } from "./dialog";
import { asset } from "@/lib/asset";
export default function ArtStory() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        onClick={() => dialog.current?.showModal()}
        id="artDetails"
        aria-haspopup="dialog"
      >
        <svg aria-hidden="true">
          <use href="#info" />
        </svg>
        Behind the illustration
      </button>
      <dialog
        ref={dialog}
        onClick={closeOnBackdrop}
        aria-labelledby="artTitle"
        id="art"
      >
        <form method="dialog">
          <button aria-label="Close">
            <span className="plus"></span>
          </button>
        </form>
        <img
          loading="lazy"
          width="1774"
          height="887"
          src={asset("assets/recife.webp")}
          alt="A dotted curve rises into an iron bridge on the Recife waterfront. A network appears above the buildings."
        />
        <div className="story">
          <h2 id="artTitle">
            Where it <em>all began.</em>
          </h2>
          <p>
            I started in statistics at UFPE. That’s the dotted curve on the
            left. As it rises, it becomes a bridge across the Capibaribe, a nod
            to my move into software engineering.
          </p>
          <p>
            Above the rooftops, the dots connect again. They’re the agents and
            services I work with today.
          </p>
          <p>
            I was born in Recife, so I chose its skyline to tell my story.
          </p>
        </div>
      </dialog>
    </>
  );
}
