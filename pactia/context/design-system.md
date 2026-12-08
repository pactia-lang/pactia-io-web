# Pactia.io Design System

The palette and layout come from the logo. The logo is a P whose butter-yellow
bowl sits above a grey bar and whose blue stem sits below it: the intent line,
drawn as a letter. The site uses it literally.

- **Above the line** (yellow paper): what you write. The language, prose, altitudes, packages.
- **The line**: one full-width grey bar labelled "conformance gate". It appears once per page, on the landing page only.
- **Below the line** (blue): implementation. The repos, install, footer.

## Colors

Light theme only.

| Token | Value | Usage |
| --- | --- | --- |
| `--paper` | `#f2ecc2` | Page background above the line (legal-pad yellow, from the logo's butter) |
| `--ink` | `#17171a` | Text, rules, filled buttons |
| `--ink-2` | `#4b483d` | Secondary text on paper |
| `--ink-3` | `#66624f` | Captions and meta on paper (≥ 4.5:1) |
| `--bar` | `#797d80` | The intent line; prose markers in code |
| `--blue` | `#518dcc` | Background below the line (logo blue). Ink text on it, never white. |
| `--blue-ink-2` | `#12253b` | Secondary text on blue |
| `--tile` | `#161616` | Code tiles (the logo's tile) |
| `--butter` | `#e3db9d` | Prose inside code; GUIDANCE stamp; trace highlight |
| `--sky` | `#8fb9ec` | Tags and macros inside code; Pactia stamp |
| `--clay` | `#e0b07f` | Strings, paths, numbers inside code |

Never introduce a new accent colour. Every colour on the site must trace back to the logo.

## Typography: the typeface says who wrote it

| Role | Face | Used for |
| --- | --- | --- |
| Structure | **Archivo** (variable width; headings at 108–118% stretch, 700) | Headings, nav, buttons, labels |
| Prose | **Newsreader** (serif, optical sizes) | Body copy, and every `>` prose line inside code blocks |
| Machine | **IBM Plex Mono** | Pactia syntax, YAML/JSON IR, terminals |

Setting `>` prose in the serif inside a monospace code block is deliberate: in Pactia, prose is
first-class input, so it is typeset as prose. Do not "fix" it back to monospace.

Sentence case everywhere. No uppercase headings, no letter-spaced eyebrow labels.

## Layout

| Token | Value |
| --- | --- |
| `--max` | `1200px` |
| `--gutter` | `clamp(1.25rem, 4vw, 2.5rem)` |
| `--header-h` | `60px` (sticky, paper background, hairline on scroll) |
| `--radius-tile` | `18px` (code tiles echo the logo's rounded tile) |
| `--radius-ctl` | `8px` (buttons, tabs) |

Landing sections are "bands": a 2px ink rule on top, the heading in a narrow left column (4/12),
content on the right (8/12). Single column below 60rem.

## Signature: the compile trace

The hero pairs a real `.pactia` file with the real `pactiac` output it compiles to. Pointing at
(or focusing) a source line dims everything else and highlights the IR it produced, with its
provenance stamp. Output shown must be genuine compiler output (trimmed with `# …` comments),
never hand-invented IR.

## Motion

Minimal by design. No scroll-reveal animations. The only motion is the compile trace
(opacity/background, 150ms) and smooth scrolling of the IR pane, both disabled under
`prefers-reduced-motion`.

## Docs pages

Same paper and type. Sticky "On this page" TOC (docs.js) left at ≥ 64rem; content column
max 46rem at 19px Newsreader; h2 sections start with a 2px ink rule. Code blocks use the dark tile.

## Syntax highlighting

Class names come from the vscode-pactia TextMate grammar (`pactia-tm-*`); the landing snippets
are generated with `pactia-io-web-vit/scripts/lib/pactia-highlight.mjs`.

| Scope | Colour |
| --- | --- |
| keyword | `#f6f3e6`, weight 500 |
| tag / macro / constant | `--sky` |
| prose | `--butter`, Newsreader italic |
| prose marker `>` | `--bar` |
| key | `#a9a69a` |
| type | `#ece7cf` |
| string / path / number | `--clay` |
| punctuation | `#8a8d91` |
