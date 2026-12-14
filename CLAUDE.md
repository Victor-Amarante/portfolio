# Portfolio maintenance

See [README.md](README.md) for commands, paths, gallery assets and export behavior.
Read the relevant installed Next.js guide as described in AGENTS.md before changing code.

## Content

Keep the site in English. The public title is **Senior Software Engineer, AI**.
Consult [professional positioning](context-system/PROFESSIONAL_POSITIONING.md)
and the current résumé in `public/assets/Victor-Amarante.pdf` when editing career details.
Keep the approved titles in `components/portfolio/Experience.tsx` unless Victor asks for changes.
Keep project descriptions consistent with those roles.

- The banking assistant was designed for millions of users. Amigo Flow supports tens of thousands of appointments per month. Describe percentage increases accurately and limit the 90%+ efficiency figure to selected workflows.
- Statistics was undergraduate study (internal transfer), not a completed degree; the Information Systems B.Sc. is expected Dec 2026. The SLM research is ongoing — no fine-tuning or distillation results.
- Enterprise work stays at a non-confidential level; collaborative decisions aren't presented as sole ownership. No "visionary", "frontier", "staff-level" or similar inflation.

## Visual direction and behavior

- The active design lives in `app/globals.css` and `components/portfolio/`. The previous blue design guide is historical.
- Preserve Fraunces, DM Sans, DM Mono, the VA monogram and the Recife illustrations. Keep the hero image aligned with the 1774 × 887 SVG in Hero and Traveller.
- Light mode is the default. The header persists the optional night theme in `va-night`. Keep the initial theme script and the CSS variables in sync. Define colors for both themes.
- Preserve accessible navigation, keyboard focus, dialog dismissal and reduced-motion support. Clean up timers, event listeners, observers and animation frames.
- Keep the rescheduling demonstration illustrative. Preserve the distinction between leading AI engineering for Amigo Flow and leading the entire platform.
- Use `asset()` for public URLs so the site also works under a configured base path. Keep original photos and local reference material outside `public/`.
- Confirm authorization before deploying or pushing to production. The downloadable résumé includes a phone number and email address.
