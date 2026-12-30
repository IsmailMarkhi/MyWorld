import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { PAGES } from "../src/seo.js";

test("public output excludes private files and build artifacts", async () => {
  const files = await readdir("dist", { recursive: true });
  for (const file of files) {
    assert.doesNotMatch(file, /(?:^|[/\\])(?:\.env(?:\..*)?|\.git|\.npmrc|stats\.html)$|\.(?:pdf|pem|key|p12|pfx|map|sql|bak|zip)$/i);
    if (/\.(?:html|js|css|json|txt|xml|svg)$/i.test(file)) {
      const body = await readFile("dist/" + file, "utf8");
      assert.ok(!/-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----|github_pat_[a-zA-Z0-9_]{40,}|ghp_[a-zA-Z0-9]{36}/.test(body), "Possible credential in " + file);
    }
  }
});

test("browser rules restrict scripts, forms and embedding", async () => {
  const config = JSON.parse(await readFile("vercel.json", "utf8"));
  const rules = config.headers.find(rule => rule.source === "/(.*)").headers;
  const headers = new Map(rules.map(({key,value})=>[key.toLowerCase(),value]));
  const csp = headers.get("content-security-policy").split(";").map(s => s.trim());
  for (const rule of ["default-src 'none'", "script-src 'self'", "base-uri 'none'", "form-action 'none'", "frame-ancestors 'none'", "connect-src 'none'"]) {
    assert.ok(csp.includes(rule), rule);
  }
  assert.equal(headers.get("x-content-type-options"), "nosniff");
  assert.equal(headers.get("referrer-policy"), "no-referrer");
});

test("page resources and social images are present in the release", async () => {
  const assets = new Set(["/work/riad.webp","/work/terminal.webp","/ismail.webp","/im-gold.svg","/im-touch.png"]);
  for (const route of Object.keys(PAGES)) {
    const html = await readFile("dist" + (route === "/" ? "/index" : route) + ".html","utf8");
    for (const [,url] of html.matchAll(/(?:src|href)="(\/[^"?#+]+\.(?:js|css|woff2|webp|png|jpg|svg))(?:[?#][^"]*)?"/gi)) assets.add(url);
    const card = new URL(html.match(/property="og:image" content="([^"]+)"/)[1]);
    assert.equal(card.origin, "https://ismailmarkhi.dev");
    assets.add(card.pathname);
  }
  for (const path of assets) {
    const file = await stat("dist"+path);
    assert.ok(file.isFile() && file.size>0,path);
  }
});
