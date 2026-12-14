"use client";
import { useRef, useState, useEffect } from "react";
import { CONTACT } from "@/data/contact";

export default function Contact() {
  const address = useRef<HTMLAnchorElement>(null);
  const [message, setMessage] = useState("");
  const timer = useRef<number>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    let notice = "Email address copied.";
    try {
      await navigator.clipboard.writeText(CONTACT.email);
    } catch {
      if (!address.current) return;
      window.getSelection()?.selectAllChildren(address.current);
      notice = "Address selected. Use Copy to save it.";
    }
    if (!address.current) return;
    setMessage(notice);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(""), 3600);
  }
  return (
    <section className="wrap section" id="contact">
      <div className="label">Contact</div>
      <h2>
        Let’s <em>talk.</em>
      </h2>
      <p>Have a project in mind or a question about one of my talks?</p>
      <div className="email">
        <a ref={address} href={`mailto:${CONTACT.email}`}>
          {CONTACT.email}
        </a>
        <button onClick={copy} id="copy" aria-label="Copy email address">
          <svg viewBox="0 0 24 24">
            <rect x="8" y="8" width="13" height="13" rx="2" />
            <path d="M16 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2" />
          </svg>
        </button>
      </div>
      <div id="notice" aria-live="polite">
        {message}
      </div>
    </section>
  );
}
