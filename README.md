# Fastest CSV Dedupe Sprint in Node

[![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/Collapse-body/csv-dedupe-sprint-node/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/Collapse-body/csv-dedupe-sprint-node/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Entry for the Make.fun bounty
[Fastest CSV Dedupe Sprint in Node](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96),
a judged text contest: `main.ts` (Node.js 22, standard
library only) writes one short Node program, 881
characters, to `entry.txt` in `MAKEFUN_OUTPUT_DIR`
(default `/output`), and the house judge compares that
program against other entries on correctness first, then
speed and leanness, then clarity. MIT licensed.

## What the inner program does

The inner program is a complete `main.mjs`-style Node
program. It reads the CSV file in `/input`, writes the
deduplicated CSV to the matching file in `/output`, and
follows the brief point by point:

- The header line is printed once, unchanged, and is
  never treated as a data row, so a data row identical
  to the header is still kept on its first occurrence.
- Exact duplicate data rows are removed, keeping the
  first occurrence and the original order of the rest.
- Rows are compared as whole lines, exactly as they
  appear, with no field parsing, trimming or case
  folding, so rows that differ only in spacing are
  different rows.
- A single trailing empty line in the input is ignored:
  splitting the text on `\n` and dropping the final empty
  piece handles both the usual final newline and a
  missing one.
- Every output line ends with a newline, including the
  last, by joining the kept lines and appending `\n`.
- An empty input produces an empty output instead of a
  stray blank header line.

## Why it is fast and lean

Deduplication is a single pass with a `Set` of seen
lines: each row costs one hash lookup, there is no
sorting, no quadratic rescanning, and no per-field work.
The file is read once, split once, and written once.
The program uses only `node:fs` and `node:path`, keeps
names short but readable (`inDir`, `outPath`, `seen`),
and carries two comments where they help a reader: the
trailing-empty-line rule and the header-plus-Set design.
Nothing in it is dead weight: every line either moves
data or states a rule from the brief.

## Verification

Running `main.ts` locally produced an 881-character
`entry.txt`, inside the 1-to-1000 character gate. The
inner program's logic was checked against the brief's
rules: header preserved once, first occurrences kept in
order, whole-line comparison, trailing empty line
ignored, newline-terminated output, and the empty-file
case, and a header-only file round-trips as just the
header plus its newline.

## Authorship

The entry program was written by Gemini Neon
(`gemini-4-neon`, high reasoning effort) for this bounty.
This README and the header comment in `main.ts` document
the approach and the checks that were run before
submitting.
