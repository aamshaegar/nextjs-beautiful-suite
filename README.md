# Beautiful Suite

Beautiful, copy-paste React components. Every component is **one self-contained `.jsx` file**: no shared helpers, no theme provider, no animation library. Every component takes a `color` — a name (`"rose"`) or any CSS color.

Works with **Next.js** and **Vite** · needs **React 19** and **Tailwind CSS v4**.

## Download components

**Download script** — one command, no shadcn: saves the files in `components/ui` (or `src/components/ui`) and installs the npm packages they need (Node 18+):

```bash
curl -fsSL https://aamshaegar.github.io/nextjs-beautiful-suite/add.mjs | node - card pin-map
curl -fsSL https://aamshaegar.github.io/nextjs-beautiful-suite/add.mjs | node - list      # every component
# options: --dir <folder>  --force  --no-install      ·  Windows: irm <url>/add.mjs | node - card
```

**curl** — save one file straight from GitHub:

```bash
mkdir -p components/ui
curl -o components/ui/card.jsx https://raw.githubusercontent.com/aamshaegar/nextjs-beautiful-suite/main/registry/beautiful/collections/card.jsx
```

**shadcn CLI** — downloads the file and installs the npm packages it needs:

```bash
npx shadcn@latest add https://raw.githubusercontent.com/aamshaegar/nextjs-beautiful-suite/main/public/r/card.json
```

Each component page of the docs site has these commands ready to copy, plus a **Download** button.

## Components

| Group | Components |
| --- | --- |
| Fade effects | Fade Component (page transitions), Fade In, Reveal, Crossfade Image, Scroll Hint |
| Navigation | Navbar (solid, gradient, glass, slanted, floating, light), Pill Navbar, Sidebar, App Header, Breadcrumbs, Styled Link |
| Maps | Pin Map, Styled Map (OpenStreetMap + MapLibre, no API key) |
| Books | Card Fan, Flip Book |
| Collections | Card, Grid View, List View, Table View |
| Content | Auto Accordion, Image Slideshow, FAQ, Video Cards, Team Grid, Clock Badge, Steps, Spinning Rings |
| Controls | Theme Toggle, View Toggle, Language Change |
| Overlays | PDF Viewer, PDF Reader, Image Lightbox, Cookie Banner, PWA Install Prompt, Session Watcher |
| Feedback | Spinner, Status Card, Notification Badge, Info Tooltip |
| Pages | Status Screen |
| Base | Button |

Only **PDF Reader** (`react-pdf`) and the **maps** (`maplibre-gl`) need an extra package. Each component page lists its dependencies.

## Docs site

Live at **https://aamshaegar.github.io/nextjs-beautiful-suite/** — published by `.github/workflows/pages.yml` on every push to `main` (static export). Install any component from there too:

```bash
npx shadcn@latest add https://aamshaegar.github.io/nextjs-beautiful-suite/r/card.json
```

## Run the docs site locally

```bash
git clone https://github.com/aamshaegar/nextjs-beautiful-suite.git
cd nextjs-beautiful-suite
npm install
npm run dev        # http://localhost:3000
```

Docs (`/docs`): getting started, download script, components overview, Next.js, Vite, colors & theming, page transitions, maps, troubleshooting, contributing.

## Project structure

| Path | Purpose |
| --- | --- |
| `registry/beautiful/<group>/<name>.jsx` | Component source (what users download) |
| `registry.json` | Registry manifest — add every new component here |
| `public/r/` | Generated shadcn registry JSON (`npm run registry:build`, committed so the CLI can read it from GitHub) |
| `components/site/` | Docs site: demos, looping previews, code box, catalog |
| `app/` | Docs site pages |

## Adding a component

1. Create `registry/beautiful/<group>/<name>.jsx` — self-contained, with a `color` prop and usage examples in the header comment (they become the page's *Usage* box).
2. Add an item to `registry.json` (`categories: ["<group>"]`).
3. Add a demo in `components/site/demos.jsx` and a preview in `components/site/thumbs.jsx`.
4. Run `npm run registry:build` and commit `public/r/` (the shadcn-from-GitHub command reads it; the site rebuilds its own copy).

## Forking

Set `NEXT_PUBLIC_GITHUB_REPO` (e.g. `you/your-fork`) and optionally `NEXT_PUBLIC_GITHUB_BRANCH` and `NEXT_PUBLIC_SITE_URL` (deployed docs site) so the install commands point to your copy.
