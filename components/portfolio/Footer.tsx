import { CONTACT } from "@/data/contact";
import { asset } from "@/lib/asset";
export default function Footer() {
  return (
    <footer className="wrap">
      <a className="logo" href="#top" aria-label="Return home">
        VA<span>.</span>
      </a>
      <span className="signature">victoramarante.dev</span>
      <div>
        <a href={CONTACT.github}>GitHub</a>
        <a href={CONTACT.linkedin}>LinkedIn</a>
        <a href={asset("assets/Victor-Amarante.pdf")} download>
          Résumé
        </a>
      </div>
      <a href="#top">Back to top</a>
    </footer>
  );
}
