// Writes every generated brand file: the logos, the app icons, and the favicon, all from scripts/logo.ts. Run
// `pnpm assets` after changing the logo or a brand colour; scripts/assets.test.ts fails while a committed file
// differs from what this would write. docs/guidelines/brand.md, Files, lists them.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { MARKS, appIcon, lockup, mark, parseWordmark, toSvg } from "./logo.ts";

/** The brand colours docs/guidelines/brand.md#colours records, as their sRGB hex values. */
export const COLORS = {
  lamp: "#f1453f",
  lampDeep: "#c92324",
  ink: "#0a0a0a",
  paper: "#fafafa",
} as const;

// "dark" and "light" name the artwork's own colour: dark artwork goes on a light ground.
const VERSIONS = {
  dark: { body: COLORS.ink, cursor: COLORS.lampDeep },
  light: { body: COLORS.paper, cursor: COLORS.lamp },
  "mono-dark": { body: COLORS.ink, cursor: COLORS.ink },
  "mono-light": { body: COLORS.paper, cursor: COLORS.paper },
} as const;

/**
 * Builds every generated file.
 *
 * @param wordmarkSvg - The contents of scripts/wordmark-outlines.svg.
 * @returns The files' contents, by path from the repository root.
 */
export function generate(wordmarkSvg: string): Map<string, string> {
  const wordmark = parseWordmark(wordmarkSvg);
  const files = new Map<string, string>();
  for (const [version, ink] of Object.entries(VERSIONS)) {
    files.set(`assets/logo/logo-${version}.svg`, toSvg(lockup(wordmark, ink)));
    files.set(`assets/logo/mark-${version}.svg`, toSvg(mark(MARKS.regular, ink)));
    files.set(`assets/logo/mark-small-${version}.svg`, toSvg(mark(MARKS.small, ink)));
  }
  // Every icon is the light mark on the ink plate, the Coden family's app icon.
  const favicon = toSvg(appIcon(MARKS.small, VERSIONS.light, COLORS.ink));
  files.set("assets/icon/app-icon.svg", toSvg(appIcon(MARKS.regular, VERSIONS.light, COLORS.ink)));
  files.set("assets/icon/app-icon-small.svg", favicon);
  files.set("assets/favicon/favicon.svg", favicon);
  files.set("apps/web/src/public/favicon.svg", favicon);
  return files;
}

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const WORDMARK = join(ROOT, "scripts", "wordmark-outlines.svg");

if (import.meta.main) {
  for (const [path, contents] of generate(readFileSync(WORDMARK, "utf8"))) {
    mkdirSync(dirname(join(ROOT, path)), { recursive: true });
    writeFileSync(join(ROOT, path), contents);
  }
}
