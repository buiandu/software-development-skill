#!/usr/bin/env node
/**
 * Render Mermaid (.mmd/.mermaid) or Markdown (.md) diagrams to SVG and/or crisp PNG
 * via open-source @mermaid-js/mermaid-cli (mmdc).
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ASSETS_DIR = path.resolve(__dirname, '../assets');
const DEFAULT_MERMAID_CONFIG = path.join(ASSETS_DIR, 'mermaid-config.json');
const DEFAULT_MERMAID_DARK_CONFIG = path.join(ASSETS_DIR, 'mermaid-config.dark.json');
const DEFAULT_PUPPETEER_CONFIG = path.join(ASSETS_DIR, 'puppeteer-config.json');
const DEFAULT_THEME_CSS = path.join(ASSETS_DIR, 'mermaid.theme.css');

const HELP_TEXT = `Usage: node render-mermaid.mjs <input-file> [options]

Render a standalone .mmd/.mermaid file or extract and render all \`\`\`mermaid
blocks from a .md file into SVG and/or high-DPI PNG.

Options:
  -o, --out-dir <dir>           Output directory (default: input file's directory)
  -n, --name <stem>             Output filename stem for .mmd input (default: input stem)
  -f, --format <fmt>            Output format: svg | png | both (default: both)
  -m, --mode <mode>             Color mode preset: light | dark | transparent (default: light)
  -t, --theme <name>            Mermaid theme: base | default | neutral | dark | forest (default: base)
  -b, --background <color>      Background color override: transparent | white | #hex
  -s, --scale <num>             PNG scale factor 1-4 (default: 3)
      --size <px>               Maximum diagram size (width/height) passed to mmdc
  -c, --config <path>           Custom Mermaid JSON config override (default: assets/mermaid-config.json or .dark.json)
  -C, --css-file <path>         Custom CSS file for Mermaid (default: assets/mermaid.theme.css)
  -p, --puppeteer-config <path> Custom Puppeteer JSON config (auto-used on sandbox error)
      --no-font-embed           Pass --no-font-embed to mmdc for smaller SVGs
      --icon-packs <pkg...>     Installed Iconify npm packages (e.g. @iconify-json/logos)
      --icon-pack-urls <map...> Iconify CDN/local mappings (e.g. logos#https://cdn.jsdelivr.net/npm/@iconify-json/logos@1/icons.json)
  -h, --help                    Show this help message
`;

function splitList(val) {
  if (!val) return [];
  const items = Array.isArray(val) ? val : [val];
  return items.flatMap((s) => s.split(',')).map((s) => s.trim()).filter(Boolean);
}

function slugifyHeading(text) {
  return text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

/**
 * Extract fenced ```mermaid or ~~~mermaid blocks from Markdown, naming each
 * using the nearest preceding heading when available.
 */
function extractMermaidBlocks(markdown) {
  const lines = markdown.split(/\r?\n/);
  const blocks = [];
  let lastHeading = '';
  let inFence = false;
  let fenceChar = '';
  let fenceLen = 0;
  let inMermaid = false;
  let buffer = [];

  for (const line of lines) {
    if (!inFence) {
      const headingMatch = line.match(/^#{1,6}\s+(.+?)\s*#*$/);
      if (headingMatch) {
        lastHeading = headingMatch[1].replace(/^\d+[\.)]\s*/, '');
      }
      const openMatch = line.match(/^(`{3,}|~{3,})\s*([^\s]*)/);
      if (openMatch) {
        inFence = true;
        fenceChar = openMatch[1][0];
        fenceLen = openMatch[1].length;
        inMermaid = openMatch[2].toLowerCase() === 'mermaid';
        buffer = [];
      }
      continue;
    }

    const closeRegex = new RegExp(`^${fenceChar}{${fenceLen},}\\s*$`);
    if (closeRegex.test(line)) {
      if (inMermaid) {
        const index = String(blocks.length + 1).padStart(2, '0');
        const slug = slugifyHeading(lastHeading);
        const name = slug ? `${index}-${slug}` : `diagram-${index}`;
        blocks.push({ name, content: buffer.join('\n').trim() + '\n' });
      }
      inFence = false;
      inMermaid = false;
      buffer = [];
      continue;
    }

    if (inMermaid) {
      buffer.push(line);
    }
  }

  return blocks;
}

/**
 * Detect global/local mmdc binary, otherwise fall back to npx.
 */
function resolveRunner() {
  const direct = spawnSync('mmdc', ['--version'], { encoding: 'utf8' });
  if (direct.status === 0) {
    return { cmd: 'mmdc', baseArgs: [] };
  }
  return { cmd: 'npx', baseArgs: ['--yes', '@mermaid-js/mermaid-cli'] };
}

function buildMmdcArgs(baseArgs, inputPath, outputPath, opts, puppeteerConfigPath) {
  const args = [
    ...baseArgs,
    '-i', inputPath,
    '-o', outputPath,
    '-t', opts.theme,
    '-b', opts.background,
    '-c', opts.config,
    '-q',
  ];

  if (outputPath.endsWith('.png')) {
    args.push('-s', String(opts.scale));
  }
  if (opts.size) {
    args.push('--size', String(opts.size));
  }
  if (opts.noFontEmbed && outputPath.endsWith('.svg')) {
    args.push('--no-font-embed');
  }
  if (opts.iconPacks && opts.iconPacks.length > 0) {
    args.push('--iconPacks', ...opts.iconPacks);
  }
  if (opts.iconPackUrls && opts.iconPackUrls.length > 0) {
    args.push('--iconPacksNamesAndUrls', ...opts.iconPackUrls);
  }
  if (opts.cssFile && fs.existsSync(opts.cssFile)) {
    args.push('-C', opts.cssFile);
  }
  if (puppeteerConfigPath) {
    args.push('-p', puppeteerConfigPath);
  }
  return args;
}

function isSandboxFailure(output) {
  return /no usable sandbox|suid sandbox|zygote|sandbox_linux/i.test(output);
}

function runMmdc(runner, inputPath, outputPath, opts) {
  const initialPuppeteer = opts.puppeteerConfig || null;
  let args = buildMmdcArgs(runner.baseArgs, inputPath, outputPath, opts, initialPuppeteer);
  let res = spawnSync(runner.cmd, args, { encoding: 'utf8' });
  const combined = `${res.stdout || ''}\n${res.stderr || ''}`;

  if (res.status !== 0 && !initialPuppeteer && isSandboxFailure(combined)) {
    args = buildMmdcArgs(runner.baseArgs, inputPath, outputPath, opts, DEFAULT_PUPPETEER_CONFIG);
    res = spawnSync(runner.cmd, args, { encoding: 'utf8' });
  }

  if (res.status !== 0 || !fs.existsSync(outputPath)) {
    const details = `${res.stdout || ''}\n${res.stderr || ''}`.trim();
    throw new Error(`mmdc failed for ${outputPath} (exit ${res.status}):\n${details}`);
  }
}

function inspectOutput(filePath) {
  const stat = fs.statSync(filePath);
  if (filePath.endsWith('.png')) {
    const buf = fs.readFileSync(filePath);
    if (buf.length >= 26 && buf.toString('ascii', 1, 4) === 'PNG') {
      const width = buf.readUInt32BE(16);
      const height = buf.readUInt32BE(20);
      const colorType = buf[25];
      const mode = colorType === 6 ? 'RGBA' : colorType === 2 ? 'RGB' : `type-${colorType}`;
      return `${stat.size} bytes, ${width}x${height} px (${mode})`;
    }
  }
  if (filePath.endsWith('.svg')) {
    const svg = fs.readFileSync(filePath, 'utf8');
    const vbMatch = svg.match(/viewBox="([^"]+)"/);
    const viewBox = vbMatch ? `viewBox="${vbMatch[1]}"` : 'no viewBox';
    return `${stat.size} bytes, ${viewBox}`;
  }
  return `${stat.size} bytes`;
}

function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      'out-dir': { type: 'string', short: 'o' },
      name: { type: 'string', short: 'n' },
      format: { type: 'string', short: 'f', default: 'both' },
      mode: { type: 'string', short: 'm', default: 'light' },
      theme: { type: 'string', short: 't', default: 'base' },
      background: { type: 'string', short: 'b' },
      scale: { type: 'string', short: 's', default: '3' },
      size: { type: 'string' },
      config: { type: 'string', short: 'c' },
      'css-file': { type: 'string', short: 'C', default: DEFAULT_THEME_CSS },
      'puppeteer-config': { type: 'string', short: 'p' },
      'no-font-embed': { type: 'boolean', default: false },
      'icon-packs': { type: 'string', multiple: true },
      'icon-pack-urls': { type: 'string', multiple: true },
      help: { type: 'boolean', short: 'h', default: false },
    },
  });

  if (values.help || positionals.length === 0) {
    process.stdout.write(HELP_TEXT);
    process.exit(values.help ? 0 : 1);
  }

  const format = values.format.toLowerCase();
  if (!['svg', 'png', 'both'].includes(format)) {
    console.error(`Error: invalid --format "${values.format}". Use svg, png, or both.`);
    process.exit(1);
  }

  const mode = (values.mode || 'light').toLowerCase();
  if (!['light', 'dark', 'transparent'].includes(mode)) {
    console.error(`Error: invalid --mode "${values.mode}". Use light, dark, or transparent.`);
    process.exit(1);
  }

  const resolvedBg = values.background || (mode === 'dark' ? '#0F172A' : mode === 'transparent' ? 'transparent' : '#FFFFFF');
  const resolvedConfig = values.config || (mode === 'dark' ? DEFAULT_MERMAID_DARK_CONFIG : DEFAULT_MERMAID_CONFIG);

  const inputPath = path.resolve(positionals[0]);
  if (!fs.existsSync(inputPath)) {
    console.error(`Error: input file not found: ${inputPath}`);
    process.exit(1);
  }

  const outDir = path.resolve(values['out-dir'] || path.dirname(inputPath));
  fs.mkdirSync(outDir, { recursive: true });

  const ext = path.extname(inputPath).toLowerCase();
  const formats = format === 'both' ? ['svg', 'png'] : [format];
  const opts = {
    theme: values.theme,
    background: resolvedBg,
    scale: values.scale,
    size: values.size,
    config: path.resolve(resolvedConfig),
    cssFile: values['css-file'] ? path.resolve(values['css-file']) : null,
    puppeteerConfig: values['puppeteer-config'] ? path.resolve(values['puppeteer-config']) : null,
    noFontEmbed: values['no-font-embed'],
    iconPacks: splitList(values['icon-packs']),
    iconPackUrls: splitList(values['icon-pack-urls']),
  };

  let tempDir = null;
  try {
    let jobs = [];
    if (ext === '.md' || ext === '.markdown') {
      const mdContent = fs.readFileSync(inputPath, 'utf8');
      const blocks = extractMermaidBlocks(mdContent);
      if (blocks.length === 0) {
        console.error(`No \`\`\`mermaid blocks found in ${inputPath}`);
        process.exit(1);
      }
      tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mermaid-extract-'));
      jobs = blocks.map((block) => {
        const mmdPath = path.join(tempDir, `${block.name}.mmd`);
        fs.writeFileSync(mmdPath, block.content, 'utf8');
        return { stem: block.name, mmdPath };
      });
    } else {
      const stem = values.name || path.basename(inputPath, ext);
      jobs = [{ stem, mmdPath: inputPath }];
    }

    const runner = resolveRunner();
    for (const job of jobs) {
      for (const targetExt of formats) {
        const outPath = path.join(outDir, `${job.stem}.${targetExt}`);
        runMmdc(runner, job.mmdPath, outPath, opts);
        console.log(`${outPath} (${inspectOutput(outPath)})`);
      }
    }
  } finally {
    if (tempDir) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  }
}

main();
