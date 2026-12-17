#!/usr/bin/env node
/*
 * Writes one page per card, such as tesco/index.html, so each card has an address of its own and its own picture in
 * a link preview. Each page is a copy of index.html with the head tags changed to describe that card.
 *
 * Run it from the repo root after changing index.html or data.js:
 *
 *     node tools/build-cards.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const SITE = "https://haveibeenrewarded.com/";
const HEADLINE = "Next customer's data, please";

const win = {};
vm.runInNewContext(readFileSync("data.js", "utf8"), { window: win });
const page = readFileSync("index.html", "utf8");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Swap one tag for another, and stop if index.html no longer has it exactly once.
function swap(html, pattern, replacement) {
  const hits = html.match(new RegExp(pattern.source, "g")) || [];
  if (hits.length !== 1) throw new Error(`expected one match for ${pattern}, found ${hits.length}`);
  return html.replace(pattern, () => replacement);
}

for (const card of win.CARDS) {
  const url = `${SITE}${card.id}/`;
  const image = `${SITE}og/${card.id}.jpg`;
  const title = esc(card.story.title);
  const about = esc(card.story.body[0]);
  const alt = esc(
    `An open leather wallet under a yellow checkout divider that reads ${HEADLINE}. One sleeve holds a parody ` +
      `${card.name} card with a sticker saying ${card.sticker}. The other holds a till receipt listing the details involved.`
  );

  let html = page;
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${title} | ${HEADLINE}</title>`);
  html = swap(html, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${about}">`);
  html = swap(html, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`);
  html = swap(html, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`);
  html = swap(html, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${title}">`);
  html = swap(
    html,
    /<meta property="og:description" content="[^"]*">/,
    `<meta property="og:description" content="${about}">`
  );
  html = swap(html, /<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${image}">`);
  html = swap(
    html,
    /<meta property="og:image:alt" content="[^"]*">/,
    `<meta property="og:image:alt" content="${alt}">`
  );
  html = swap(html, /<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${image}">`);

  // The page sits one folder down, so its own files are one folder up.
  html = swap(html, /href="fonts\//, 'href="../fonts/');
  html = swap(html, /href="styles\.css"/, 'href="../styles.css"');
  html = swap(html, /src="data\.js"/, 'src="../data.js"');
  html = swap(html, /src="app\.js"/, 'src="../app.js"');

  html = swap(
    html,
    /<!doctype html>\n/,
    "<!doctype html>\n<!-- Written by tools/build-cards.mjs. Edit index.html and run it again. -->\n"
  );

  mkdirSync(card.id, { recursive: true });
  writeFileSync(`${card.id}/index.html`, html);
  console.log(`${card.id}/index.html`);
}
