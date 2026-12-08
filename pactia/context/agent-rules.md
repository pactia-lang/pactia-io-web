# Agent Rules for pactia.io

When generating or modifying the pactia.io website, follow these rules.

## General

1. **Never invent pages** not declared in the Pactia product spec.
2. **All external links** must open in a new tab with `rel="noopener noreferrer"`.
3. **Core message must be readable without JavaScript**. JS enhances, never gates.
4. **Respect `prefers-reduced-motion`** — the compile trace and smooth scrolling switch off; there are no reveal animations.
5. **WCAG 2.1 AA contrast** on all text and primary CTAs. Use ink (`#17171a`) text on both the paper and the blue; never white text on the blue.
6. **Show real compiler output.** IR on the site must come from running `pactiac`; trim with `# …` comments, never invent fields.

## Pages

### Landing (`/`)

The page is split by the intent line. See `design-system.md`.

- **Hero**: headline, slogan, one paragraph, two CTAs (Read the overview, Install), then the compile trace: real `fleet.pactia` source beside real `pactiac` output.
- **Problem**: "Every agent session starts cold." Prose only, no card grid.
- **Altitudes**: three tabs (0 prose only, 1 a few tags, 2 fully specified) over the same Fleet product.
- **Packages**: `pactia add` + `pactia.lock` terminal, three facts, the line "Users fork packages, not the language."
- **What Pactia is not**: four plain statements.
- **Intent line**: above-the-line text, the grey bar, below-the-line text on blue.
- **Open source** (below the line): four repo rows.
- **Install** (below the line): curl script plus `pactia init / add / build`.
- **Footer**: pactia-lang contributors, MIT, five links.

### Docs Overview (`/docs/overview.html`)

- **Body class**: `docs-page`; the Overview nav link has `aria-current="page"`
- **Sidebar**: sticky, hidden on mobile, auto-generated TOC from `#docs-content` headings
- **Content**: Pactia Overview — philosophy, three altitudes, intent line, packages, architecture, toolchain
- **Footer**: note about other spec pages on GitHub

### Docs Index (`/docs/index.html`)

- **Body class**: `docs-page`; the Docs nav link has `aria-current="page"`
- Nine doc entries; where each lives is stated in text ("On this site" / "GitHub ↗"), not coloured badges
- Overview links internally; all others link to GitHub spec repo

## Navigation

Static HTML in every page header (it must work without JavaScript):
- Overview → `docs/overview.html`
- Docs → `docs/index.html`
- GitHub → external `https://github.com/pactia-lang`

The brand mark links home. The active page's link gets `aria-current="page"`.

## Assets

| File | Page | Purpose |
|------|------|---------|
| `assets/site.css` | All | Global styles, design tokens, layout |
| `assets/docs.css` | Docs | Sidebar TOC, content, docs index |
| `assets/landing.js` | Landing | Header border, compile trace, altitude tabs |
| `assets/docs.js` | Docs | TOC generation, scroll-spy |
| `assets/pactia-mark.svg` | All | Brand mark and favicon (SVG redraw of the logo) |
| `assets/pactia-logo.png` | All | Social share image, PNG favicon fallback |

## Prohibited

- No login, signup, or dashboard links
- No third-party analytics or tracking
- No newsletter collection (v1)
- No invented routes, roles, or product features
