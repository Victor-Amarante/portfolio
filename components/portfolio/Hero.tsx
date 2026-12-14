import LocalTime from "../LocalTime";
import ArtStory from "./ArtStory";
import Traveller from "./Traveller";
import { CONTACT } from "@/data/contact";
import { asset } from "@/lib/asset";
export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="name">
      <div className="scene" aria-hidden="true">
        <img
          src={asset("assets/recife.webp")}
          width="1774"
          height="887"
          fetchPriority="high"
          alt=""
        />
        <svg viewBox="0 0 1774 887" className="overlay">
          <Traveller />
          <path
            d="M1397 279 1424 247 1490 232 1555 181 1604 141 1684 166 1747 122 M1490 232 1551 239 1604 141 M1555 181 1551 239 1590 286 M1424 247 1440 308 1490 232"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            opacity=".43"
          />
          <g fill="#e97034" stroke="none">
            <circle cx="1397" cy="279" r="5" />
            <circle cx="1490" cy="232" r="5" />
            <circle cx="1604" cy="141" r="5" />
            <circle cx="1747" cy="122" r="5" />
          </g>
        </svg>
      </div>
      <div className="wrap heroCopy">
        <div className="label">Senior Software Engineer, AI</div>
        <h1 id="name">
          Victor Amarante<span>.</span>
        </h1>
        <p>
          I build AI systems for banking and healthcare. <br className="wide" />
          Currently at <strong>Getronics</strong>, working with{" "}
          <strong>Banco do Brasil</strong>.
        </p>
        <div className="actions">
          <a href="#work" className="button">
            Explore my work
          </a>
          <div className="social">
            <a
              aria-label="GitHub"
              href={CONTACT.github}
              target="_blank"
              rel="noopener"
            >
              <svg aria-hidden="true">
                <use href="#git" />
              </svg>
            </a>
            <a
              aria-label="LinkedIn"
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener"
            >
              <svg aria-hidden="true">
                <use href="#li" />
              </svg>
            </a>
            <a aria-label="Email Victor" href={`mailto:${CONTACT.email}`}>
              <svg aria-hidden="true">
                <use href="#mail" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="wrap colophon">
        <div className="local">
          <svg aria-hidden="true">
            <use href="#pin" />
          </svg>
          Recife, Brazil <i></i>
          <LocalTime />
        </div>
        <ArtStory />
      </div>
    </section>
  );
}
