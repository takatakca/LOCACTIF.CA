import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

// Every French aria-label must follow the language switch.
for (const page of ["explore", "experience"]) {
  test(page + ": static aria-labels are translated in FR and EN", async () => {
    const html = await readFile(new URL("../site/" + page + ".html", import.meta.url), "utf8");
    const script = await readFile(new URL("../site/" + page + ".js", import.meta.url), "utf8");
    const tags = (html.match(/<[^>]*\saria-label="[^"]*"[^>]*>/g) || [])
      // The language group has its own hook; the brand name is the same in both languages.
      .filter((tag) => !/data-lang(uage)?-group|aria-label="LOCACTIF"/.test(tag));
    assert.ok(tags.length > 0);
    for (const tag of tags) {
      const key = tag.match(/data-i18n-label="([^"]+)"/)?.[1];
      assert.ok(key, "untranslated label: " + tag);
      assert.equal(script.match(new RegExp("\\b" + key + ':"', "g"))?.length, 2, key);
    }
    assert.match(script, /querySelectorAll\("\[data-i18n-label\]"\)/);
  });
}
