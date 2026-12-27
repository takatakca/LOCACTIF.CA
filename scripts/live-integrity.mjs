import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

// This is a static site: compare deployed bytes against THIS checkout, not just
// the presence of old routes. site/vercel.json is consumed by Vercel, not served.
export const PUBLIC_FILES = Object.freeze([
  "index.html", "explore.html", "experience.html", "404.css", "404.html",
  "app.js", "translations.mjs", "explore.js", "experience.js",
  "catalog-utils.mjs", "catalog-schema.mjs",
  "styles.css", "explore.css", "experience.css",
  "catalog.json", "health.json", "robots.txt", "favicon.svg"
]);

const digest = bytes => createHash("sha256").update(bytes).digest("hex");

export function validateLiveBase(input) {
  const url = new URL(input);
  if (url.protocol !== "https:" || url.username || url.password ||
      url.pathname !== "/" || url.search || url.hash ||
      url.origin + "/" !== url.href) {
    throw new Error("The live site must be a bare HTTPS origin");
  }
  return url;
}

export async function verifyLiveFiles({
  baseUrl, siteDirectory = resolve("site"),
  fetchImpl = fetch, readImpl = readFile, files = PUBLIC_FILES
}) {
  const base = validateLiveBase(baseUrl);
  const fingerprints = [];
  const seen = new Set();
  for (const file of files) {
    if (typeof file !== "string" || !/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(file) || seen.has(file)) {
      throw new Error("Invalid or duplicate public file name");
    }
    seen.add(file);
    const local = await readImpl(resolve(siteDirectory,file));
    const expected = digest(local);
    const requested = new URL("/" + file,base);
    const response = await fetchImpl(requested,{
      redirect:"error",cache:"no-store",signal:AbortSignal.timeout(15000),
      headers:{"accept":"*/*","cache-control":"no-cache"}
    });
    if (!response.ok || response.redirected || (response.url && new URL(response.url).href !== requested.href)) {
      throw new Error(file + " HTTP status or redirect mismatch: " + (response.status ?? "unknown"));
    }
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.byteLength > 1500000) throw new Error(file + " is unexpectedly large");
    const actual = digest(bytes);
    if (actual !== expected) {
      throw new Error(file + " deployed bytes differ from checked-out source (expected " +
        expected.slice(0,12) + ", observed " + actual.slice(0,12) + ")");
    }
    fingerprints.push({file,sha256:actual});
  }
  return fingerprints;
}
