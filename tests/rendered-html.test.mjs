import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function source(path) {
  return readFile(new URL(path, root), "utf8");
}

test("uses the production domain for canonical and social metadata", async () => {
  const layout = await source("app/layout.tsx");

  assert.match(layout, /metadataBase:\s*new URL\("https:\/\/vishva6\.com"\)/);
  assert.match(layout, /canonical:\s*"\/"/);
  assert.match(layout, /url:\s*"\/"/);
  assert.doesNotMatch(layout, /yoydoicry\.here\.now/);
});

test("keeps names and image dimensions accurate", async () => {
  const page = await source("app/page.tsx");

  assert.match(page, /greek:\s*"ZEUS"/);
  assert.doesNotMatch(page, /greek:\s*"ZUES"/);
  assert.match(page, /width="872"[\s\S]*height="430"/);
  assert.match(page, /width="1254"[\s\S]*height="1254"/);
});
