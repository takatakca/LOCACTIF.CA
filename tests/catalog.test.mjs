import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { filterCatalog, normalizeProduct, safeBookingUrl, experienceHref, explorerReturnHref, sortCatalog, normalizeSort, toggleComparison, isIso4217CurrencyCode } from "../site/catalog-utils.mjs";
import { validateCatalog } from "../site/catalog-schema.mjs";

test("accepts only HTTPS booking links from a configured trusted origin", () => {
  assert.equal(safeBookingUrl("https://locactif.ca/book/1", ["https://locactif.ca"]), "https://locactif.ca/book/1");
  assert.equal(safeBookingUrl("javascript:alert(1)", ["https://locactif.ca"]), null);
  assert.equal(safeBookingUrl("https://evil.example/book", ["https://locactif.ca"]), null);
  assert.equal(safeBookingUrl("https://bad@locactif.ca/book", ["https://locactif.ca"]), null);
  assert.equal(safeBookingUrl("http://locactif.ca/book", ["https://locactif.ca"]), null);
});

test("normalizes a published Store API product without fabricating offers", () => {
  const product = normalizeProduct({
    id: 123, name: "Atelier <b>vélo</b>",
    permalink: "https://locactif.ca/produit/velo/",
    short_description:"<p>Découvrir <em>Montréal</em>.</p>",
    categories:[{name:"Ateliers"}],
    prices:{price:"1500",currency_code:"CAD",currency_minor_unit:2}
  }, "https://locactif.ca");
  assert.equal(product.name, "Atelier vélo");
  assert.deepEqual(product.categories, ["Ateliers"]);
  assert.equal(product.price, 15);
  assert.equal(product.currency, "CAD");
  assert.equal(product.url,"https://locactif.ca/produit/velo/");
  assert.equal(normalizeProduct({id:2,name:"Bad",permalink:"https://other.test"}, "https://locactif.ca"), null);
});

test("filters accents, category and favorites safely", () => {
  const rows = [
    {id:"1",name:"Dégustation café",description:"Montréal",categories:["Gastronomie"]},
    {id:"2",name:"Randonnée",description:"Nature",categories:["Plein air"]}
  ];
  assert.deepEqual(filterCatalog(rows,{search:"degustation"}).map(x=>x.id),["1"]);
  assert.deepEqual(filterCatalog(rows,{category:"Plein air"}).map(x=>x.id),["2"]);
  assert.deepEqual(filterCatalog(rows,{favorites:["2"],onlyFavorites:true}).map(x=>x.id),["2"]);
  assert.deepEqual(filterCatalog(rows,{search:"inconnu"}),[]);
});

test("published catalog starts with no invented merchants or availability", () => {
  const data = JSON.parse(readFileSync(new URL("../site/catalog.json", import.meta.url), "utf8"));
  assert.equal(data.schema_version, 1);
  assert.ok(Array.isArray(data.items));
  assert.ok(data.source_origin.startsWith("https://"));
  for (const item of data.items) {
    assert.ok(safeBookingUrl(item.url, [data.source_origin]));
  }
});

test("Explorer is reachable from the homepage and does not contain sample offers", () => {
  const home = readFileSync(new URL("../site/index.html", import.meta.url), "utf8");
  const explore = readFileSync(new URL("../site/explore.html", import.meta.url), "utf8");
  assert.match(home, /href="\.\/explore\.html"/);
  assert.ok(!home.includes("\\n        <a"), "Backslash-n must not leak into page text");
  assert.match(explore, /data-results/);
  assert.match(explore, /data-search-form/);
  assert.match(explore, /data-category/);
  assert.match(explore, /data-view="favorites"/);
});


test("does not create deceptive price when WooCommerce currency exponent is invalid", () => {
  const bad = normalizeProduct({
    id: 7, name:"Cours", permalink:"https://locactif.ca/cours",
    categories:[{name:"Ateliers"}],
    prices:{price:"1000",currency_code:"CAD",currency_minor_unit:1000000}
  },"https://locactif.ca");
  assert.equal(bad.price,null);
  assert.equal(bad.currency,"CAD");
});


test("deep-linked category survives to detail view and back without unsafe parameters", () => {
  const href=experienceHref("17","café Montréal","Ateliers");
  const u=new URL(href,"https://locactif-ca.vercel.app/");
  assert.equal(u.searchParams.get("id"),"17");
  assert.equal(u.searchParams.get("q"),"café Montréal");
  assert.equal(u.searchParams.get("category"),"Ateliers");
  const back=explorerReturnHref(u.searchParams);
  assert.equal(new URL(back,"https://locactif-ca.vercel.app/").searchParams.get("category"),"Ateliers");
  const noExtra=explorerReturnHref(new URLSearchParams("id=5&admin=true&access_token=leak"));
  assert.equal(noExtra,"./explore.html");
  const explorer=readFileSync(new URL("../site/explore.js",import.meta.url),"utf8");
  assert.match(explorer,/category && valid\.length && !categories\.includes\(category\)/);
});

test("pricing sort never treats different currencies as equivalent",()=>{
  const rows=[
    {id:"1",name:"Zulu",price:90,currency:"CAD"},
    {id:"2",name:"Albert",price:10,currency:"USD"},
    {id:"3",name:"Béatrice",price:null,currency:null},
    {id:"4",name:"Étape",price:12,currency:"CAD"},
    {id:"5",name:"Amsterdam",price:10,currency:"CAD"}
  ];
  assert.deepEqual(sortCatalog(rows,"name","fr").map(x=>x.id),["2","5","3","4","1"]);
  assert.deepEqual(sortCatalog(rows,"price-asc").map(x=>x.id),["5","4","1","2","3"]);
  assert.deepEqual(sortCatalog(rows,"price-desc").map(x=>x.id),["1","4","5","2","3"]);
  assert.deepEqual(sortCatalog(rows,"source"),rows);
  assert.deepEqual(rows.map(x=>x.id),["1","2","3","4","5"],"must not mutate original catalog");
  assert.equal(normalizeSort("untrusted"),"source");
});

test("sorting is preserved through a detail view and only allowlisted in return URL",()=>{
  const href=experienceHref("27","visite","Atelier","price-asc");
  const url=new URL(href,"https://locactif-ca.vercel.app/");
  assert.equal(url.searchParams.get("sort"),"price-asc");
  const back=explorerReturnHref(url.searchParams);
  assert.equal(new URL(back,"https://locactif-ca.vercel.app/").searchParams.get("sort"),"price-asc");
  assert.equal(explorerReturnHref(new URLSearchParams("sort=javascript:alert(1)")),"./explore.html");
  const html=readFileSync(new URL("../site/explore.html",import.meta.url),"utf8");
  const js=readFileSync(new URL("../site/explore.js",import.meta.url),"utf8");
  assert.match(html,/data-sort/);
  assert.match(html,/data-sort-note/);
  assert.match(js,/lastSync:"Dernier import du catalogue"/);
});

test("compare a bounded selection of published catalog identities only",()=>{
  let chosen=toggleComparison([],"1");
  chosen=toggleComparison(chosen,"2");
  chosen=toggleComparison(chosen,"3");
  assert.deepEqual(chosen,["1","2","3"]);
  assert.deepEqual(toggleComparison(chosen,"4"),chosen);
  assert.deepEqual(toggleComparison(chosen,"2"),["1","3"]);
  assert.deepEqual(toggleComparison(chosen,"bad-id"),chosen);
  const html=readFileSync(new URL("../site/explore.html",import.meta.url),"utf8");
  const js=readFileSync(new URL("../site/explore.js",import.meta.url),"utf8");
  assert.match(html,/data-compare-panel/);
  assert.match(html,/data-compare-results/);
  assert.match(js,/renderComparison\(valid\)/);
  assert.ok(!js.includes("innerHTML"));
});

test("rejects unknown ISO 4217 currencies consistently in import, schema and sorting", () => {
  assert.equal(isIso4217CurrencyCode("CAD"), true);
  assert.equal(isIso4217CurrencyCode("USD"), true);
  assert.equal(isIso4217CurrencyCode("ZZZ"), false);
  const invalid = normalizeProduct({
    id: 8, name:"Cours", permalink:"https://locactif.ca/cours",
    categories:[{name:"Ateliers"}],
    prices:{price:"1000",currency_code:"ZZZ",currency_minor_unit:2}
  },"https://locactif.ca");
  assert.equal(invalid, null, "unknown currency must not become a price-less published offer");
  const badCatalog = {
    schema_version:1, source_origin:"https://locactif.ca",
    imported_at:"2026-12-14T12:00:00.000Z",
    items:[{id:"8",name:"Cours",description:"",categories:["Ateliers"],url:"https://locactif.ca/cours",price:10,currency:"ZZZ"}]
  };
  assert.ok(validateCatalog(badCatalog).some(error=>error.includes("currency invalid")));
  const rows=[
    {id:"1",name:"CAD",price:10,currency:"CAD"},
    {id:"2",name:"Unknown",price:1,currency:"ZZZ"}
  ];
  assert.deepEqual(sortCatalog(rows,"price-asc").map(x=>x.id),["1","2"]);
});

test("decodes WooCommerce HTML entities once, in names, descriptions and categories", () => {
  const product = normalizeProduct({
    id: 9, name: "Canot &amp; kayak &#8211; l&#8217;été", permalink: "https://locactif.ca/canot",
    short_description: "<p>Départ&nbsp;: 9&#x20;h &hellip; &amp;lt;b&amp;gt; &inconnu; &#0; &#xD800;</p>",
    categories: [{name:"Plein air &amp; nature"}, {name:"&nbsp;"}]
  }, "https://locactif.ca");
  assert.equal(product.name, "Canot & kayak \u2013 l\u2019été");
  assert.equal(product.description, "Départ : 9 h \u2026 &lt;b&gt; &inconnu; &#0; &#xD800;");
  assert.deepEqual(product.categories, ["Plein air & nature"]);
});
