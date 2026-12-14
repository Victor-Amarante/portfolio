"use client";
import { useState, useRef, useEffect } from "react";
import { asset } from "@/lib/asset";
import { watchScroll } from "./scroll";

function followFragment() {
  const hash = location.hash.slice(1);
  const aliases: Record<string, string> = {
    now: "hero",
    philosophy: "about",
    research: "work-zup-sdd",
  };
  const id = Object.hasOwn(aliases, hash) ? aliases[hash] : hash;
  const node = document.getElementById(id);
  if (node instanceof HTMLDetailsElement) node.open = true;
  if (node && (id !== hash || node instanceof HTMLDetailsElement))
    node.scrollIntoView();
}

export default function Header() {
  const [night, setNight] = useState(false);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    setNight(document.documentElement.dataset.theme === "night");
    const bar = header.current!;
    const links = Array.from(nav.current!.querySelectorAll("a"), (link) => ({
      link,
      section: document.querySelector(link.hash)!,
    }));
    followFragment();
    window.addEventListener("hashchange", followFragment);
    const stop = watchScroll(() => {
      const bottom = scrollY + innerHeight >= document.body.offsetHeight - 5;
      const current = bottom
        ? links.at(-1)
        : links
            .filter(
              ({ section }) =>
                section.getBoundingClientRect().top < innerHeight * 0.35,
            )
            .at(-1);
      for (const item of links) {
        if (item === current)
          item.link.setAttribute("aria-current", "location");
        else item.link.removeAttribute("aria-current");
      }
      bar.classList.toggle("stuck", scrollY > 5);
    });
    return () => {
      stop();
      window.removeEventListener("hashchange", followFragment);
    };
  }, []);
  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", night ? "#102c36" : "#faf5ea");
  }, [night]);
  function toggleTheme() {
    document.documentElement.dataset.theme = night ? "light" : "night";
    setNight(!night);
    try {
      localStorage.setItem("va-night", String(!night));
    } catch {}
  }
  useEffect(() => {
    if (!open) return;
    nav.current?.querySelector("a")?.focus({ preventScroll: true });
    const desktop = matchMedia("(min-width: 941px)");
    const close = () => setOpen(false);
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  return (
    <header
      ref={header}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          menu.current?.focus();
        }
      }}
      onClick={(e) => {
        if (!menu.current?.contains(e.target as Node)) setOpen(false);
      }}
    >
      <div className="wrap head">
        <a className="logo" href="#top" aria-label="Victor Amarante, home">
          VA<span>.</span>
        </a>
        <nav
          ref={nav}
          className={open ? "open" : undefined}
          aria-label="Main"
          id="nav"
        >
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#work">Work</a>
          <a href="#speaking">Speaking</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="tools">
          <button
            id="theme"
            onClick={toggleTheme}
            aria-label={night ? "Use light theme" : "Use dark theme"}
          >
            <svg aria-hidden="true">
              <use href={night ? "#sun" : "#moon"} />
            </svg>
          </button>
          <a
            className="resume"
            href={asset("assets/Victor-Amarante.pdf")}
            download
          >
            <svg aria-hidden="true">
              <use href="#download" />
            </svg>
            Résumé
          </a>
          <button
            ref={menu}
            onClick={() => setOpen(!open)}
            id="hamburger"
            aria-expanded={open}
            aria-label="Toggle navigation"
            aria-controls="nav"
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
