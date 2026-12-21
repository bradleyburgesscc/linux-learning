# Down the Stack

A curated, sequenced list of **existing** books, courses, labs and tutorials for 18 months at ~6 hours/week: **C and the machine → Linux and OS internals → networking → Go and containers → platform engineering**, plus homelab, Azure and microcontroller (Pico 2) resource tracks.

It's an [Astro Starlight](https://starlight.astro.build/) site. All content is Markdown in [`src/content/docs/`](src/content/docs/), so you can read it on GitHub directly.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321/linux-learning/
npm run build    # static site in dist/
```

## Publish it

`.github/workflows/deploy.yml` deploys to GitHub Pages on every push to `main`.
Enable it once under **Settings → Pages → Build and deployment → Source: GitHub Actions**.
The site is then served at https://bradleyburgesscc.github.io/linux-learning/.

## Progress tracking

Checkboxes on the site are clickable and saved in your browser's localStorage.
For progress that syncs across machines, change `- [ ]` to `- [x]` in the Markdown and commit.

## Structure

| Path | What |
|---|---|
| `src/content/docs/start/` | How to use the guide, roadmap |
| `src/content/docs/phases/` | The main path, phases 0–6 |
| `src/content/docs/tracks/` | Homelab, Azure and microcontroller resources |
| `src/content/docs/beyond/` | After month 18 |
| `src/content/docs/reference/` | Bookshelf, hardware list, modern alternatives |
| `public/progress.js` | Checkbox persistence |
| `scripts/check-links.mjs` | Internal link checker (`npm run check-links` after a build) |
| `CONTEXT.md` | Project context and decision log, for whoever picks this up next |
