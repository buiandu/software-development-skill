# Mermaid CLI Options & Troubleshooting

Reference for `@mermaid-js/mermaid-cli` (`mmdc`) flags, quality tuning, SVG portability, and headless Chromium troubleshooting.

## Resolution & Scale (`-s` / `--scale`)

`mmdc` defaults to `-s 1`, which produces low-resolution (`1x`) PNGs that appear blurry on Retina displays and presentation slides.

| Target Use Case | Recommended Scale | Typical Width |
| --- | --- | --- |
| Inline README / docs | `-s 2` | ~1200–1600 px |
| Slides / Notion / Confluence | `-s 3` (script default) | ~1800–2400 px |
| Print / large architecture poster | `-s 4` | ~2400–3600 px |

Note: `-s` only affects raster outputs (`.png`, `.pdf`); `.svg` is resolution-independent.

### Diagram Sizing (`--size`)

`mmdc` supports `--size <px>` to set the maximum dimension (width or height) of the rendered diagram. For SVG outputs, this controls the `max-width` CSS style. For PNG outputs, it bounds the rendered raster dimension. Use `--size 2048` or `--size 3840` when generating high-resolution poster or architecture overviews.

## Themes & Backgrounds

| Parameter | Values | Guidance |
| --- | --- | --- |
| `-t, --theme` | `default`, `neutral`, `dark`, `forest`, `base` | Use `neutral` for monochrome docs, `dark` for dark UI/slides, `base` when customizing `themeVariables`. |
| `-b, --background` | `transparent`, `white`, `#0f172a`, etc. | Use `transparent` for slides/docs; pair `dark` theme with `transparent` or `#0f172a`. |

When placing a `transparent` diagram onto a dark slide using `default` theme, node fills remain light so labels stay legible, though dark edge labels outside boxes may need `theme: dark` or a solid background.

## Vietnamese & Unicode Fonts

`mmdc` v12+ defaults to the `neo` look with `"Recursive Variable"` font, which causes two issues:

1. Mixed glyph fallback on extended Vietnamese diacritics (`ư`, `ơ`, `ệ`, `ỗ`, `ả`), making characters look uneven.
2. Embedding 4 WOFF2 `@font-face` subsets into every SVG (~160 KB overhead per file).

Set a unified system font stack in `assets/mermaid-config.json` (used automatically by `scripts/render-mermaid.mjs`):

```json
{
  "fontFamily": "\"Noto Sans\", \"Inter\", \"Segoe UI\", Arial, sans-serif",
  "themeVariables": {
    "fontFamily": "\"Noto Sans\", \"Inter\", \"Segoe UI\", Arial, sans-serif",
    "fontSize": "15px"
  }
}
```

Verify available Vietnamese fonts on Linux with `fc-list :lang=vi`. If producing SVGs for web embedding without inline fonts, pass `--no-font-embed`.

## SVG Portability (`htmlLabels` & Rasterizers)

Mermaid enables `htmlLabels: true` by default, emitting `<foreignObject>` HTML nodes inside the SVG.

- **Web browsers, GitHub, Chromium, modern viewers:** Render `<foreignObject>` accurately.
- **`rsvg-convert` / ImageMagick SVG delegate / Illustrator:** Often drop `<foreignObject>` text completely (rendering empty boxes).

**Rules:**

1. **Always render PNG directly with `mmdc` (Chromium)** — never convert Mermaid SVG to PNG via `rsvg-convert`.
2. If you specifically need pure SVG `<text>` elements for a vector editor, set `"flowchart": { "htmlLabels": false }` in a custom config file, and test the output visually (Mermaid may emit `<tspan>` elements without `xml:space="preserve"`, which can collapse word spaces in non-browser SVG engines).

## Headless Chromium & Sandbox Errors

In Docker containers, CI runners, or restricted Linux environments, Puppeteer/Chromium may fail with:

- `No usable sandbox!`
- `Failed to launch the browser process` / `SUID sandbox helper binary`

Pass `assets/puppeteer-config.json` via `-p`:

```bash
mmdc -i diagram.mmd -o diagram.png -p assets/puppeteer-config.json
```

`scripts/render-mermaid.mjs` detects sandbox errors and retries automatically with `assets/puppeteer-config.json`.

## `mmdc` Markdown Output Quirk

When invoking `mmdc -i doc.md -o out/diagram.svg` directly:

- `mmdc` writes `out/diagram-1.svg`, `out/diagram-2.svg`, etc.
- `mmdc` stdout prints `./diagram-2.svg` without the `out/` directory prefix and logs files out of order.

Prefer `node scripts/render-mermaid.mjs doc.md -o out/` to extract blocks cleanly with semantic heading-based filenames (`01-section-name.svg`) and accurate output reporting.
