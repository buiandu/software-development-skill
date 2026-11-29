---
name: render-mermaid-diagram
description: Use when creating, converting, or exporting Mermaid diagrams (.mmd, .mermaid, or fenced mermaid blocks in Markdown) to SVG or PNG images, or when fixing blurry PNGs, broken Unicode/multilingual fonts, clipping, or headless browser sandbox errors in mermaid-cli.
license: MIT
compatibility: Compatible with all agents adhering to the Agent Skills specification (Claude Code, Cursor, OpenCode, GitHub Copilot, Codex, etc.)
metadata:
  author: open-skills
  category: documentation
parameters:
  - name: format
    type: string
    enum: ["both", "svg", "png"]
    default: "both"
    description: Output image format ("both" renders SVG and PNG, "svg" only, or "png" only).
  - name: mode
    type: string
    enum: ["light", "dark", "transparent"]
    default: "light"
    description: Theme mode preset ("light" = white canvas, "dark" = #0F172A canvas, "transparent" = clear canvas).
  - name: theme
    type: string
    enum: ["base", "default", "neutral", "dark", "forest"]
    default: "base"
    description: Mermaid theme applied during rendering ("base" uses Modern Engineering themeVariables).
  - name: background
    type: string
    description: Optional canvas background color override (transparent, white, #hex).
  - name: scale
    type: integer
    default: 3
    description: PNG resolution multiplier (1-4). Use 2 for inline docs, 3-4 for slides and print.
  - name: language
    type: string
    default: "en"
    description: "Language for diagram text and node labels when authoring new diagrams (e.g. 'en', 'vi', 'ja'). Defaults to 'en' (English). If another language is requested, generate node labels and annotations in that language."
---

# Render Mermaid Diagrams (SVG & PNG)

Render `.mmd`/`.mermaid` files, fenced `mermaid` blocks inside Markdown, or newly authored diagrams to crisp SVG and PNG images using open-source `@mermaid-js/mermaid-cli` (`mmdc`) with preconfigured Unicode/multilingual font support, high-DPI scaling, and automatic Chromium sandbox fallback.

## When to Use

- Converting `.mmd` or `.mermaid` files into `.svg` and/or high-DPI `.png` assets.
- Extracting and rendering all `mermaid` code blocks from a `.md` document into standalone image files.
- Authoring a new diagram from a user description and exporting publication-ready SVG/PNG outputs.
- Fixing blurry `1x` PNG exports, uneven diacritics, missing `<foreignObject>` text, or Puppeteer sandbox errors.

**When NOT to Use:** Editing non-Mermaid diagram formats (Graphviz `.dot`, PlantUML, Excalidraw) or embedding live Mermaid code blocks directly in Markdown without image export.

## Quick Reference

| Asset / Reference | Purpose |
| --- | --- |
| `scripts/render-mermaid.mjs` | Zero-dependency wrapper invoking `mmdc` with Modern Engineering presets (`--mode light\|dark\|transparent`), CSS styling, and sandbox retry |
| [assets/mermaid-config.json](assets/mermaid-config.json) | Modern Engineering Light theme configuration (`theme: base`, `look: classic`, Inter/Noto Sans fonts) |
| [assets/mermaid-config.dark.json](assets/mermaid-config.dark.json) | Modern Engineering Dark theme configuration (Slate `#0F172A`/`#1E293B`, high contrast text) |
| [assets/mermaid.theme.css](assets/mermaid.theme.css) | Custom CSS with rounded nodes (`rx: 8px`), dashed cluster borders, and clean typography |
| [assets/puppeteer-config.json](assets/puppeteer-config.json) | Chromium `--no-sandbox` args for Docker, CI, and restricted Linux sandboxes |
| [assets/diagram-template.mmd](assets/diagram-template.mmd) | Starter `.mmd` template preconfigured with the 8 semantic `classDef` styles |
| [assets/architecture-template.mmd](assets/architecture-template.mmd) | Starter `.mmd` template for cloud infrastructure using Mermaid `architecture-beta` syntax |
| [references/diagram-guidelines.md](references/diagram-guidelines.md) | Modern Engineering visual style, 8-color semantic palette (Light & Dark), and autonomous decision matrix |
| [references/mermaid-cli-options.md](references/mermaid-cli-options.md) | Scale/DPI presets, theme + background pairing, sizing, SVG portability, troubleshooting |
| [references/diagram-authoring-guide.md](references/diagram-authoring-guide.md) | Multi-diagram guide (Flowchart, Architecture-beta, Sequence, State, ER, Class), grouping rules, connection syntax cheat sheet, and safe quoting |
| [references/architecture-beta-guide.md](references/architecture-beta-guide.md) | Comprehensive 8-point rulebook for `architecture-beta` (grid mental model, port & junction rules, group hierarchy, canonical template, pre-render checklist) |

## Execution Workflow

1. **Determine the input source & language:**
   - **Language handling:** Default is English (`en`). If user specifies another language (such as Vietnamese `vi`), author all node labels and descriptions in that language while preserving ASCII node IDs.
   - **Existing `.mmd`/`.mermaid` file:** Use it directly.
   - **Existing `.md` file:** Pass the `.md` file to the wrapper script; it extracts each `mermaid` block and names outputs sequentially by nearest heading (`01-section-slug.svg`, `01-section-slug.png`).
   - **User description (no file yet):** Consult [references/diagram-authoring-guide.md](references/diagram-authoring-guide.md) to select the diagram type (Flowchart, Architecture, Sequence, State, ER, Class). For business/system flows, use [assets/diagram-template.mmd](assets/diagram-template.mmd); for cloud/network architecture, use [assets/architecture-template.mmd](assets/architecture-template.mmd). Write a `.mmd` file using ASCII node IDs and double-quoted labels, then render it.
2. **Autonomous Theme Mode Decision:**
   - Follow [references/diagram-guidelines.md](references/diagram-guidelines.md) to choose `--mode`:
     - **Explicit user request:** Follow the requested mode (`dark`, `light`, or `transparent`).
     - **Embedding in README.md / general docs:** Choose `--mode transparent` (adapts cleanly to both GitHub Light and Dark modes).
     - **Slide Decks (Keynote/Slides/Pitch decks):** Choose `--mode transparent` (or `--mode dark` if the deck is dark).
     - **Formal PRD, Architecture Spec, or printable PDF:** Choose `--mode light` (solid `#FFFFFF` white background for contrast).
     - **DevOps, Terminal, or Observability tools:** Choose `--mode dark` (`#0F172A` background).
3. **Run the bundled wrapper via Node** (never execute the script path bare):

   ```bash
   node <skill-dir>/scripts/render-mermaid.mjs <input-file> \
     --out-dir <output-dir> \
     --mode light \
     --format both \
     --scale 3
   ```

   Pass `--help` to inspect `--size`, `--background`, `--name`, `--config`, `--css-file`, `--no-font-embed`, `--icon-pack-urls`, and `--icon-packs`.
4. **Verify rendered outputs:**
   - Confirm exit code `0` and check the printed byte sizes, PNG pixel dimensions, and SVG `viewBox`.
   - Visually inspect PNG outputs when available to catch label clipping, overlapping edges, or syntax error banners before delivering.

## Example

Author and render a flowchart to `diagrams/auth-flow.svg` and crisp `3x` transparent `diagrams/auth-flow.png`:

```bash
node skills/render-mermaid-diagram/scripts/render-mermaid.mjs \
  skills/render-mermaid-diagram/assets/diagram-template.mmd \
  --out-dir /tmp/diagrams \
  --name auth-flow \
  --mode transparent \
  --format both \
  --scale 3
```

## Common Mistakes

| Mistake | Why It Fails | Fix |
| --- | --- | --- |
| Converting Mermaid SVG to PNG via `rsvg-convert` | Mermaid uses `<foreignObject>` HTML labels; `rsvg-convert` drops all text | Render PNG directly via `mmdc` / `render-mermaid.mjs` |
| Omitting `-s` / `--scale` for PNG | `mmdc` defaults to `1x`, producing blurry text on slides/Retina | Use `-s 2` to `-s 4` (script defaults to `3`) |
| Using default `Recursive Variable` font with multilingual characters | Causes mixed glyph fallback and adds ~160 KB `@font-face` bloat per SVG | Use [assets/mermaid-config.json](assets/mermaid-config.json) with Inter / Noto Sans |
| Unquoted parentheses or colons in node labels | `A[Service (v2)]` fails Mermaid parser | Always quote labels: `A["Service (v2)"]` |
| Assuming `mmdc -i doc.md` stdout paths are exact | `mmdc` prints `./file-1.svg` omitting the output directory prefix | Use `render-mermaid.mjs` for accurate paths and heading-based names |
