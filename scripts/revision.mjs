import { writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { validateLiveBase } from "./live-integrity.mjs";

function requireSha(sha) {
  if (typeof sha !== "string" || !/^[0-9a-f]{40}$/.test(sha) || /^0+$/.test(sha)) {
    throw new Error("Full lowercase Git commit SHA required");
  }
  return sha;
}

// Run at the repository root. Never bake a fallback or a checked-in SHA into the site.
export async function stampRevision(sha, site = "site") {
  await writeFile(resolve(site, "revision.txt"), requireSha(sha), { flag: "wx" });
}

export async function verifyRevision(baseUrl, expected, request = fetch) {
  requireSha(expected);
  const url = new URL("/revision.txt", validateLiveBase(baseUrl));
  const response = await request(url, {
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(15000)
  });
  if (response.status !== 200 || response.redirected || response.url !== url.href) {
    throw new Error("Missing or redirected deployment revision");
  }
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.length !== 40 || bytes.some((byte, i) => byte !== expected.charCodeAt(i))) {
    throw new Error("Served revision differs from the expected Git SHA");
  }
  return expected;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await stampRevision(process.env.VERCEL_GIT_COMMIT_SHA);
}
