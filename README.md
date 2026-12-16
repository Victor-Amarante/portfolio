# Victor Amarante

English-language portfolio built with Next.js App Router, React and TypeScript.

## Local development

Use Node.js 22 and run `npm ci` on a fresh checkout. Start the site with
`npm run dev` and open [localhost:3000](http://localhost:3000/).

- `npm run typecheck` checks TypeScript.
- `npm run build` generates the static site in `out/` and validates public assets.
- `BASE_PATH` is empty by default. Set it only when serving from a subdirectory.

## Where to make changes

| Content | Source |
| --- | --- |
| Section order and structured data | `app/page.tsx` |
| Metadata and initial theme | `app/layout.tsx` |
| Styles, responsive layout and typography | `app/globals.css`, `app/fonts/` |
| Sections and interactive elements | `components/portfolio/` |
| Recife clock | `components/LocalTime.tsx` |
| Professional experience and projects | `components/portfolio/Experience.tsx`, `components/portfolio/Projects.tsx` |
| Public links and contact details | `data/contact.ts` |
| Photo order, captions and alt text | `data/talks.json` |
| Images, résumé and font licenses | `public/assets/` |
| Public URL helper and export checks | `lib/asset.ts`, `scripts/export-assets.mjs` |

To add a speaking photo, add one entry to `data/talks.json` and two WebP files
named `<slug>-sm.webp` and `<slug>-lg.webp` to `public/assets/img/talks/`.
The gallery and the export script use the same list. Strip EXIF and XMP before
adding images.

## Résumé

Keep the LaTeX project in the ignored `curriculo/` folder. Running
`npm run dev` or `npm run build` copies `curriculo/Victor-Amarante.pdf`
to `public/assets/Victor-Amarante.pdf` when it changes. To sync just the
PDF, run `node scripts/sync-resume.mjs`.

Commit the updated public PDF with the site. GitHub Pages uses that copy
when the local folder is absent and also serves it at the previous English
download URL.

## Deployment

Only files intended for visitors belong in `public/`. Local design references,
original photos and retired components can be stored under `.local/`, which
Git and TypeScript ignore. A local `preview/` is a static snapshot.
Neither directory is required to develop or build the site.

GitHub Pages uses the generated `out/` directory. Pushing to `main` triggers
the workflow in `.github/workflows/deploy.yml`.
