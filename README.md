# Kinema — a motion design and film portfolio template

A loud, cinematic portfolio for a motion designer, film editor or small motion studio. Plain HTML, CSS and JavaScript: no framework, no build step, no dependencies.

**Live demo:** https://kinema-4tg.pages.dev

## What it is

Kinema is built for people whose work moves: brand films, music videos, title sequences, documentary. Oversized uppercase type on a near-black canvas, a single volt accent, monospace timecodes, and a reel block that looks like a player because that is what buyers expect to click.

For: motion designers, editors, colourists, small film studios, VFX generalists.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Full-bleed hero, services marquee, showreel block, selected work rows, horizontal frame strip, process steps, numbers |
| `work.html` | The full archive as rows with discipline and running time |
| `project.html` | Case study: hero frame, facts, body copy, credits table |
| `about.html` | Portrait, biography, clients, recognition |
| `contact.html` | Brief form, studio details, availability |

## Design system

- **Type:** Space Grotesk for everything structural, JetBrains Mono for labels, timecodes and metadata. Both self-hosted in `assets/fonts`.
- **Colour:** `#08080a` ink, `#f4f4f0` paper, one volt `#d8ff3e`. All tokens in `:root` in `assets/css/main.css`.
- **Layout:** full-width rows and edge-to-edge media; a horizontal scroll strip for stills; a fixed header that only gains a background after the hero.
- **Motion:** scroll reveals, hover states on rows, a marquee, and a live Berlin clock in the header. All of it switches off under `prefers-reduced-motion`.

## Customising it

1. **Colour** — change `--volt` and the two neutrals in `:root`; the whole site follows.
2. **Stills** — replace `assets/img`. Landscape 16:9 or 16:10 works everywhere; the about portrait is 4:5.
3. **Reel** — swap the `.reel` block for a `<video>` or an embed; the play button and the bar are separate elements and can be removed.
4. **Work rows** — duplicate a `<li class="row">`; each row is a link to a project page.
5. **Contact form** — opens the visitor's mail app by default. Set `data-endpoint` on the `<form>` to a Formspree, Web3Forms or custom endpoint to collect messages directly.

## Deploying

Any static host. Cloudflare Pages from this folder:

```bash
npx wrangler pages deploy . --project-name your-project
```

## Accessibility and performance

Semantic landmarks, skip link, visible focus, labelled fields, `width`/`height` on every image, lazy loading below the fold, self-hosted fonts. Tested at 360, 768, 1024 and 1440+.

## Content

All projects, clients, awards and stills are sample content for the demo. Replace them before publishing.

## Licence

One licence per end product. No resale or redistribution of the template itself.

---

Built by [Kodgrid](https://github.com/kodgrid).
