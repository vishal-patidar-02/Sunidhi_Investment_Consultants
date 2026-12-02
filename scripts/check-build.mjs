import assert from "node:assert/strict";
import path from "node:path";
import { readFile, access } from "node:fs/promises";

const root = path.resolve(
  import.meta.dirname,
  "../artifacts/sunidhi-investments/dist/public",
);
const home = await readFile(path.join(root, "index.html"), "utf8");
const sitemap = await readFile(path.join(root, "sitemap.xml"), "utf8");
const feedback = await readFile(path.join(root, "feedback/index.html"), "utf8");
const portfolio = await readFile(
  path.join(root, "services/portfolio-management/index.html"),
  "utf8",
);
assert.match(
  home,
  /<title>Financial Planning &amp; Investment Services \| Sunidhi/,
);
assert.doesNotMatch(
  home.match(/<title>(.*?)<\/title>/s)?.[1] ?? "",
  /in Indore/i,
);
assert.doesNotMatch(
  portfolio.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? "",
  /in Indore/i,
);
assert.equal(
  (home.match(/<h1[\s>]/g) ?? []).length,
  1,
  "One main heading on the homepage",
);
assert.match(home, /application\/ld\+json/);
assert.match(feedback, /name="robots" content="noindex, nofollow"/);
assert.doesNotMatch(sitemap, /\/feedback/);
assert.doesNotMatch(home, /<!--app-head-->/);

const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => new URL(match[1]),
);
assert.equal(urls.length, 15, "Homepage, 12 services and two legal pages");
let assetCount = 0;
for (const url of urls) {
  const route = path.join(root, url.pathname, "index.html");
  const html = await readFile(route, "utf8");
  assert.match(html, /<title>.+<\/title>/);
  assert.match(html, /<link rel="canonical"/);
  for (const match of html.matchAll(
    /<(?:img|script|link)\b[^>]*\b(?:src|href)="(\/[^"?#]+)[^\"]*"/g,
  )) {
    const local = path.resolve(root, `.${match[1]}`);
    assert.ok(
      local.startsWith(`${root}${path.sep}`),
      "Assets must stay inside the output",
    );
    await access(local);
    assetCount++;
  }
}
await access(path.join(root, "images/goals/investment.webp"));
await access(path.join(root, "images/goals/education.webp"));
await access(path.join(root, "images/goals/retirement.webp"));
console.log(
  `Verified ${urls.length} sitemap routes, feedback noindex, page headings, structured data and ${assetCount} local asset references.`,
);
