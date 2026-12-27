import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PAGES, SITE } from "../src/seo.js";
const titles=new Set();
for(const [route,meta] of Object.entries(PAGES)){
  const filename=route==="/"?"index.html":route.slice(1)+".html";
  const html=await readFile("dist/"+filename,"utf8");
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,route+" must have one H1");
  assert.ok(html.includes("<main"),route+" missing main content");
  assert.ok(!html.includes('<div id="root"></div>'),route+" empty root");
  assert.ok(html.includes('href="'+SITE+route+'"'),route+" canonical missing");
  const title=html.match(/<title[^>]*>([^<]+)<\/title>/)?.[1];
  assert.ok(title&&meta.title.replaceAll("&","&amp;")===title,route+" title mismatch");
  assert.ok(!titles.has(title),route+" duplicate title");
  titles.add(title);
  for(const key of ['name="description"','property="og:title"','property="og:image"','name="twitter:card"','type="application/ld+json"']){
    assert.ok(html.includes(key),route+" missing "+key);
  }
  assert.ok(!html.includes("noindex, follow"),route+" accidentally noindex");
  assert.ok(!html.includes("onelink-payments"),route+" payment route leaked");
  console.log("SEO PASS",route);
}
const sitemap=await readFile("dist/sitemap.xml","utf8");
for(const route of Object.keys(PAGES))assert.ok(sitemap.includes("<loc>"+SITE+route+"</loc>"),"Sitemap missing "+route);
const robots=await readFile("dist/robots.txt","utf8");
assert.ok(robots.includes("Sitemap: "+SITE+"/sitemap.xml"));
const notFound=await readFile("dist/404.html","utf8");
assert.ok(notFound.includes("noindex, follow"));
console.log("SEO PASS sitemap, robots, and 404");
