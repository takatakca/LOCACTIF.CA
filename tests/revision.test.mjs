import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { stampRevision, verifyRevision } from "../scripts/revision.mjs";
import { PUBLIC_FILES } from "../scripts/live-integrity.mjs";

const sha = "a1".repeat(20);
const base = "https://example.invalid/";
const response = (value, extra = {}) => async (url, options) => {
  assert.equal(options.redirect, "error");
  assert.equal(options.cache, "no-store");
  return {status: 200, url: url.href, redirected: false,
    arrayBuffer: async () => new TextEncoder().encode(value), ...extra};
};

test("the build emits only the supplied commit, never a stale marker", async () => {
  const dir = await mkdtemp(join(tmpdir(), "revision-"));
  try {
    for (const bad of [undefined, "", "0".repeat(40), sha.toUpperCase(), sha.slice(1), sha + "x"]) {
      await assert.rejects(stampRevision(bad, dir), /Git commit/);
    }
    assert.deepEqual(await readdir(dir), []);
    await stampRevision(sha, dir);
    assert.equal(await readFile(join(dir,"revision.txt"), "utf8"), sha);
    await assert.rejects(stampRevision("b".repeat(40), dir), { code: "EEXIST" });
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("release marker matches all 40 bytes", async () => {
  assert.equal(await verifyRevision(base, sha, response(sha)), sha);
});

for (const [name, body] of [
  ["old commit", "b".repeat(40)], ["prefix", sha.slice(0, 7)],
  ["uppercase", sha.toUpperCase()], ["newline", sha + "\n"],
  ["BOM", "\uFEFF" + sha], ["empty", ""], ["page", "<html></html>"]
]) {
  test("reject " + name, async () => {
    await assert.rejects(verifyRevision(base, sha, response(body)), /differs/);
  });
}

test("redirects and non-200 status must fail even when the body matches", async () => {
  for (const flags of [{status:404}, {status:302}, {redirected:true}, {url:base+"fallback"}]) {
    await assert.rejects(verifyRevision(base, sha, response(sha,flags)), /redirected/);
  }
});

test("invalid expected SHA fails before the first request", async () => {
  await assert.rejects(verifyRevision(base, undefined, () => assert.fail()), /Git commit/);
});

test("integrity manifest lists all static files including the 404 page", async () => {
  const files = await readdir(new URL("../site/", import.meta.url));
  assert.deepEqual([...PUBLIC_FILES].sort(),
    files.filter(f => !["vercel.json","revision.txt"].includes(f)).sort());
});

test("Vercel root build publishes a non-cacheable marker", async () => {
  const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url)));
  assert.equal(config.buildCommand, "node scripts/revision.mjs");
  const route = config.headers.find(h => h.source === "/revision.txt");
  assert.ok(route.headers.some(h => h.key === "Cache-Control" && h.value === "no-store"));
});

test("site-root build works without access to the parent directory", async () => {
  const { spawnSync } = await import("node:child_process");
  const nested = JSON.parse(await readFile(new URL("../site/vercel.json", import.meta.url)));
  const inline = /^node -e "([^"]+)"$/.exec(nested.buildCommand);
  assert.ok(inline);
  const dir = await mkdtemp(join(tmpdir(), "site-marker-"));
  const run = value => spawnSync(process.execPath, ["-e", inline[1]], {
    cwd: dir, env: value === undefined ? {} : { VERCEL_GIT_COMMIT_SHA: value }
  });
  try {
    for (const bad of [undefined, "", "0".repeat(40), sha.toUpperCase(), sha.slice(1)]) {
      assert.notEqual(run(bad).status, 0);
    }
    assert.deepEqual(await readdir(dir), []);
    assert.equal(run(sha).status, 0);
    assert.equal(await readFile(join(dir, "revision.txt"), "utf8"), sha);
    assert.notEqual(run(sha).status, 0);
  } finally {
    await rm(dir, {recursive:true,force:true});
  }
});

// Run the actual smoke CLI with a private in-process site. No requests leave Node.
const localSite = `
  import { readFileSync } from 'node:fs';
  const config = JSON.parse(readFileSync('site/vercel.json', 'utf8'));
  const headers = Object.fromEntries(config.headers.find(h => h.source === '/(.*)').headers.map(h => [h.key, h.value]));
  let revisions = 0;
  globalThis.fetch = async (url, options) => {
    const path = new URL(url).pathname;
    let body;
    if (path === '/revision.txt') {
      revisions++;
      const old = process.env.CHANGE_ON === String(revisions);
      body = old ? 'b'.repeat(40) : process.env.GITHUB_SHA;
      console.log("revision " + revisions);
    } else if (options.redirect === 'manual') {
      body = 'diagnostic';
    } else if (path === '/404.html' && process.env.BAD_PAGE) {
      body = 'stale asset';
    } else {
      body = readFileSync(path === '/' ? 'site/index.html' : 'site' + path);
    }
    const reply = new Response(body, {headers});
    Object.defineProperty(reply, 'url', { value: url.href });
    return reply;
  };
`;

async function runSmoke(extra) {
  const { spawnSync } = await import("node:child_process");
  const result = spawnSync(process.execPath, [
    "--import", "data:text/javascript," + encodeURIComponent(localSite),
    "scripts/smoke.mjs", base
  ], {
    cwd: new URL("../", import.meta.url), encoding: "utf8",
    env: { GITHUB_SHA: sha, LOCACTIF_SMOKE_ATTEMPTS: "1", ...extra },
    timeout: 15000
  });
  assert.ifError(result.error);
  return result;
}

test("smoke checks the release twice and all 18 files", async () => {
  const result = await runSmoke({});
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /revision 1[\s\S]*revision 2[\s\S]*passed for 18 public files/);
});

for (const point of ["1", "2"]) {
  test("smoke refuses a different release at read " + point, async () => {
    const result = await runSmoke({ CHANGE_ON: point });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Served revision differs/);
    assert.equal((result.stdout.match(/revision [12]/g) || []).length, Number(point));
    assert.doesNotMatch(result.stdout, /INTEGRITY passed/);
  });
}

test("smoke refuses an outdated error page even on the expected release", async () => {
  const result = await runSmoke({ BAD_PAGE: "1" });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /404\.html deployed bytes differ/);
  assert.doesNotMatch(result.stdout, /INTEGRITY passed/);
});

test("both build roots select the static directory and exclude the repository", async () => {
  const root = new URL("../", import.meta.url);
  const nested = new URL("./site/", root);
  for (const baseDir of [root, nested]) {
    const config = JSON.parse(await readFile(new URL("vercel.json", baseDir), "utf8"));
    assert.equal(typeof config.outputDirectory, "string");
    assert.equal(new URL(config.outputDirectory + "/", baseDir).href, nested.href);
  }
});
