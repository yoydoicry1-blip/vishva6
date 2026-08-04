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

test("keeps names and hero image dimensions accurate", async () => {
  const page = await source("app/page.tsx");

  assert.match(page, /greek:\s*"ZEUS"/);
  assert.doesNotMatch(page, /greek:\s*"ZUES"/);
  assert.match(page, /width=\{872\}[\s\S]*height=\{430\}/);
});

test("keeps accessibility and responsive-image safeguards", async () => {
  const [page, layout, css] = await Promise.all([
    source("app/page.tsx"),
    source("app/layout.tsx"),
    source("app/globals.css"),
  ]);

  assert.match(page, /import Image from "next\/image"/);
  assert.match(page, /className="skip-link"/);
  assert.match(page, /<main id="main-content" tabIndex=\{-1\}>/);
  assert.match(page, /<h3 className="names">/);
  assert.match(page, /className="sr-only"/);
  assert.doesNotMatch(layout, /next\/font\/google/);
  assert.match(css, /:focus-visible/);
  assert.doesNotMatch(css, /animation:\s*portrait-drift/);
});

test("uses the approved replacement videos without the old pictures", async () => {
  const page = await source("app/page.tsx");

  assert.match(page, /video:\s*"\/characters\/argus-visvajna\.mp4"/);
  assert.match(page, /video:\s*"\/characters\/steropes-tvashtr\.mp4"/);
  assert.match(page, /video:\s*"\/characters\/brontes-manu\.mp4"/);
  assert.match(page, /video:\s*"\/characters\/briareus-maya\.mp4"/);
  assert.match(page, /video:\s*"\/characters\/zeus-vishvakarma\.mp4"/);
  assert.match(page, /video:\s*"\/characters\/arges-shilpi\.mp4"/);
  assert.match(page, /<video[\s\S]*autoPlay[\s\S]*muted[\s\S]*loop[\s\S]*playsInline/);
  assert.doesNotMatch(page, /argus-visvajna\.jpg/);
  assert.doesNotMatch(page, /steropes-tvashtr\.jpg/);
  assert.doesNotMatch(page, /brontes-manu\.jpg/);
  assert.doesNotMatch(page, /briareus-maya\.jpg/);
  assert.doesNotMatch(page, /zues-vishvakarma\.jpg/);
  assert.doesNotMatch(page, /arges-shilpi\.jpg/);
  assert.doesNotMatch(page, /poster=\{member\.image\}/);
});

test("keeps the approved art behind all site content", async () => {
  const [layout, css] = await Promise.all([
    source("app/layout.tsx"),
    source("app/globals.css"),
  ]);

  assert.match(layout, /<div className="site-background" aria-hidden="true" \/>/);
  assert.doesNotMatch(layout, /site-background\.mp4/);
  assert.match(layout, /className="site-background-overlay"/);
  assert.match(layout, /<div className="site-content">\{children\}<\/div>/);
  assert.match(css, /body\s*\{[\s\S]*position:\s*relative/);
  assert.match(css, /\.site-background\s*\{[\s\S]*position:\s*absolute|\.site-background,[\s\S]*position:\s*absolute/);
  assert.match(css, /background:\s*url\("\/site-background\.jpg"\) center \/ cover no-repeat/);
  assert.match(css, /\.site-content\s*\{[\s\S]*z-index:\s*2/);
});
