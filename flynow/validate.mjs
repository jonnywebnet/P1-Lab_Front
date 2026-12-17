import { readFileSync, readdirSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const read = (k) => JSON.parse(readFileSync("src/data/" + k + ".json", "utf8"));
const cities = read("cities"),
  cats = read("categories"),
  ids = new Set();
function url(s) {
  const u = new URL(s);
  assert(u.protocol === "https:" && !u.username && !u.password, s);
}
function date(d) {
  assert(
    /^\d{4}-\d\d-\d\d$/.test(d) && new Date(d).toISOString().startsWith(d),
    d,
  );
}
function base(p) {
  assert(p.id && !ids.has(p.id) && p.name.trim(), p.id);
  ids.add(p.id);
  date(p.verifiedAt);
  assert(p.verifiedAt <= new Date().toISOString().slice(0, 10));
}
const slug = /^[a-z0-9]+(-[a-z0-9]+)*$/;
for (const c of cities) {
  base(c);
  url(c.source);
  assert(slug.test(c.id) && c.summary.trim());
  if (c.cover) {
    const m = c.cover;
    url(m.source);
    assert(
      m.author.trim() &&
        /^by(-sa)?\/[234]\.0$/.test(m.license) &&
        /^\/[\w-]+\.webp$/.test(m.src) &&
        existsSync("public" + m.src),
    );
  }
  const rows = read("places/" + c.id);
  assert(rows.length);
  for (const p of rows) {
    base(p);
    assert(
      p.id.startsWith(c.id + "/") &&
        slug.test(p.id.slice(c.id.length + 1)) &&
        Object.hasOwn(cats, p.category) &&
        p.summary.trim() &&
        p.sources.length,
      p.id,
    );
    p.sources.forEach(url);
    if (p.website) url(p.website);
    if (p.coords) {
      let [a, b] = p.coords;
      assert(
        p.coords.length === 2 &&
          p.coords.every(Number.isFinite) &&
          a >= -90 &&
          a <= 90 &&
          b >= -180 &&
          b <= 180,
      );
    }
  }
}
assert.equal(
  readdirSync("src/data/places").filter((f) => f.endsWith(".json")).length,
  cities.length,
);
for (const e of read("events")) {
  base(e);
  url(e.source);
  date(e.start);
  date(e.end);
  assert(
    cities.some((c) => c.id === e.city) &&
      e.start <= e.end &&
      e.venue.trim() &&
      ["programado", "cancelado"].includes(e.status),
  );
}
console.log(
  "Catálogo válido:",
  cities.length,
  "cidades,",
  ids.size - cities.length - read("events").length,
  "locais",
);
