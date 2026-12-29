import { readFileSync } from "node:fs";
import { join } from "node:path";

const cache = new Map<string, string>();

/**
 * Turn an SVG from /public into a data: URI, at build time. Every separate
 * file counts as a CDN request on each visit, so small icons ship in the HTML.
 *
 * A data: URI is used instead of inline <svg> markup because the icons reuse
 * ids ("a", "b", ...) for gradients and masks, which would clash in one page.
 */
export function inlineIcon(path: string): string {
  let uri = cache.get(path);
  if (!uri) {
    const svg = readFileSync(join(process.cwd(), "public", path), "utf8")
      .trim()
      .replace(/\s+/g, " ");
    // Characters that are safe in a data: URI stay readable, and smaller.
    const encoded = encodeURIComponent(svg).replace(
      /%(20|2C|2F|3A|3B|3D)/g,
      decodeURIComponent,
    );
    uri = `data:image/svg+xml,${encoded}`;
    cache.set(path, uri);
  }
  return uri;
}
