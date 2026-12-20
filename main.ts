// Fastest CSV Dedupe Sprint in Node: this program writes the
// entry text (a short Node CSV deduplicator) to entry.txt in
// MAKEFUN_OUTPUT_DIR. The inner program prints the header once
// unchanged, removes exact duplicate data rows keeping the
// first occurrence in original order, compares rows as whole
// lines, ignores a single trailing empty line, and ends every
// output line with a newline.
// Entry code written by Gemini Neon (gemini-4-neon, high).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });

const entry = [
  "import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';",
  "import { join } from 'node:path';",
  "",
  "const inDir = '/input', outDir = '/output';",
  "mkdirSync(outDir, { recursive: true });",
  "",
  "for (const file of readdirSync(inDir)) {",
  "  if (!file.endsWith('.in')) continue;",
  "  const outPath = join(outDir, file.slice(0, -3) + '.out');",
  "  const text = readFileSync(join(inDir, file), 'utf8');",
  "  if (!text) { writeFileSync(outPath, ''); continue; }",
  "",
  "  const lines = text.split('\\n');",
  "  if (lines.at(-1) === '') lines.pop(); // ignore trailing empty line",
  "",
  "  // Print header once as-is; single-pass Set dedup for data rows",
  "  const out = [lines[0]];",
  "  const seen = new Set();",
  "  for (let i = 1; i < lines.length; i++) {",
  "    const line = lines[i];",
  "    if (seen.has(line)) continue;",
  "    seen.add(line);",
  "    out.push(line);",
  "  }",
  "  writeFileSync(outPath, out.join('\\n') + '\\n', 'utf8');",
  "}",
  "",
].join('\n');

writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
