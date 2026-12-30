import assert from "node:assert/strict";
import test from "node:test";
import { readFile, readdir } from "node:fs/promises";
import { services } from "../src/pages/work.js";
import { PAGES } from "../src/seo.js";
const html = (file) => readFile("dist/" + file + ".html", "utf8");
test("the public build contains the profile, services and contact routes only", async () => {
  const paths = Object.keys(PAGES).sort();
  assert.deepEqual(paths, ["/", "/about", "/contact", "/de", "/kontakt", "/services", "/skills", "/vision"]);
  const files = await readdir("dist");
  assert.ok(!files.includes("projects.html") && !files.includes("resume.pdf"));
  assert.deepEqual((await readdir("dist/work")).sort(), ["riad.webp", "terminal.webp"]);
  for (const route of paths) {
    const page = await html(route === "/" ? "index" : route.slice(1));
    assert.doesNotMatch(
      page,
      /href="\/projects|href="\/resume.pdf|github\.com\/|case study|project archive/i,
    );
    assert.ok(page.includes(['/de','/kontakt'].includes(route)?'href="/de#vision"':'href="/vision"'));
  }
});
test("every service links to the right inquiry topic", async () => {
  const home = await html("index"),
    page = await html("services"),
    contact = await html("contact");
  assert.equal(new Set(services.map((s) => s.topic)).size, services.length);
  for (const { id, topic } of services) {
    assert.ok(page.includes('id="' + id + '"'));
    assert.ok(page.includes('href="/contact?topic=' + encodeURIComponent(topic) + '"'));
    assert.ok(contact.includes(topic));
  }
  for (const link of home.matchAll(/href="\/services#([^"]+)"/g)) {
    assert.ok(services.some((s) => s.id === link[1]));
  }
});

test("the house is discoverable in the first HTML response", async () => {
  const content = await html("index");
  assert.ok(content.includes("/work/riad.webp"));
  assert.equal((content.match(/class="pin pin-/g) || []).length, 5);
  for (const route of ["/contact", "/de", "/services", "/skills", "/about", "/vision"])
    assert.ok(content.includes('href="' + route + '"'));
});
