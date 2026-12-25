const allowedProtocol = "https:";

// Stable ISO 4217 currency-code allowlist. Keep this deterministic across Node
// and browser runtimes so importer, CI and UI reject the same unknown codes.
const ISO_4217_CURRENCY_CODES = new Set(
  "AED AFN ALL AMD ANG AOA ARS AUD AWG AZN BAM BBD BDT BGN BHD BIF BMD BND BOB BRL BSD BTN BWP BYN BZD CAD CDF CHF CLP CNY COP CRC CUC CUP CVE CZK DJF DKK DOP DZD EGP ERN ETB EUR FJD FKP GBP GEL GHS GIP GMD GNF GTQ GYD HKD HNL HRK HTG HUF IDR ILS INR IQD IRR ISK JMD JOD JPY KES KGS KHR KMF KPW KRW KWD KYD KZT LAK LBP LKR LRD LSL LYD MAD MDL MGA MKD MMK MNT MOP MRU MUR MVR MWK MXN MYR MZN NAD NGN NIO NOK NPR NZD OMR PAB PEN PGK PHP PKR PLN PYG QAR RON RSD RUB RWF SAR SBD SCR SDG SEK SGD SHP SLL SOS SRD SSP STN SVC SYP SZL THB TJS TMT TND TOP TRY TTD TWD TZS UAH UGX USD UYU UZS VES VND VUV WST XAF XCD XDR XOF XPF XSU YER ZAR ZMW ZWL".split(" ")
);

export function isIso4217CurrencyCode(value) {
  return typeof value === "string" && ISO_4217_CURRENCY_CODES.has(value);
}

export function safeBookingUrl(input, trustedOrigins = []) {
  if (typeof input !== "string" || !input) return null;
  try {
    const url = new URL(input);
    if (url.protocol !== allowedProtocol || url.username || url.password) return null;
    if (!trustedOrigins.includes(url.origin)) return null;
    return url.href;
  } catch {
    return null;
  }
}

// WooCommerce's Store API returns text with HTML entities (&amp;, &#8217;).
// The UI writes through textContent, so decode once here, after tags are removed.
const HTML_ENTITIES = {
  amp:"&", lt:"<", gt:">", quot:'"', apos:"'", nbsp:" ",
  lsquo:"\u2018", rsquo:"\u2019", ldquo:"\u201c", rdquo:"\u201d", laquo:"\u00ab", raquo:"\u00bb",
  ndash:"\u2013", mdash:"\u2014", hellip:"\u2026",
  agrave:"\u00e0", acirc:"\u00e2", ccedil:"\u00e7", egrave:"\u00e8", eacute:"\u00e9", ecirc:"\u00ea",
  icirc:"\u00ee", ocirc:"\u00f4", ugrave:"\u00f9", ucirc:"\u00fb", Eacute:"\u00c9"
};

export function decodeHtmlEntities(text) {
  return String(text).replace(/&(#\d{1,7}|#[xX][0-9a-fA-F]{1,6}|[a-zA-Z]{2,8});/g, (match, body) => {
    if (body[0] !== "#") return Object.hasOwn(HTML_ENTITIES, body) ? HTML_ENTITIES[body] : match;
    const code = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : Number(body.slice(1));
    const valid = code >= 32 && code <= 0x10ffff && !(code >= 0x7f && code <= 0x9f) && !(code >= 0xd800 && code <= 0xdfff);
    return valid ? String.fromCodePoint(code) : match;
  });
}

export function plainText(value, tagReplacement = "") {
  return decodeHtmlEntities(String(value).replace(/<[^>]*>/g, tagReplacement)).replace(/\s+/g, " ").trim();
}

export function normalizeProduct(product, trustedOrigin) {
  if (!product || typeof product !== "object") return null;
  const id = Number(product.id);
  const link = safeBookingUrl(product.permalink, [trustedOrigin]);
  const name = typeof product.name === "string" ? plainText(product.name).slice(0, 140) : "";
  if (!Number.isSafeInteger(id) || id <= 0 || !link || !name) return null;
  const shortDescription = typeof product.short_description === "string"
    ? plainText(product.short_description, " ").slice(0, 300)
    : "";
  const price = product.prices;
  const unit = Number(price?.currency_minor_unit ?? 2);
  const amount = price && typeof price.price === "string" && /^\d{1,15}$/.test(price.price) &&
    Number.isInteger(unit) && unit >= 0 && unit <= 6
    ? Number(price.price) / 10 ** unit
    : null;
  const rawCurrency = price?.currency_code;
  const currency = isIso4217CurrencyCode(rawCurrency) ? rawCurrency : null;
  if (price && rawCurrency !== undefined && rawCurrency !== null && currency === null) return null;
  const categories = Array.isArray(product.categories)
    ? [...new Set(product.categories.filter((c) => c && typeof c.name === "string").map((c) => plainText(c.name).slice(0, 50)).filter(Boolean))].slice(0, 8)
    : [];
  return {
    id: String(id),
    name, description: shortDescription, categories, url: link,
    price: amount !== null && Number.isFinite(amount) && amount >= 0 && currency ? amount : null,
    currency
  };
}

export function filterCatalog(items, {search = "", category = "", favorites = [], onlyFavorites = false} = {}) {
  const q = String(search).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase().trim().slice(0, 120);
  const normalize = (value) => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
  const saved = new Set(favorites);
  return items.filter((item) =>
    (!onlyFavorites || saved.has(item.id)) &&
    (!category || item.categories.includes(category)) &&
    (!q || normalize([item.name, item.description, ...item.categories].join(" ")).includes(q))
  );
}


// Preserve discovery filters when opening a card and returning to results.
export function experienceHref(id, search = "", category = "", sort = "source") {
  const params = new URLSearchParams({id:String(id)});
  if (String(search).trim()) params.set("q",String(search).trim().slice(0,120));
  if (String(category).trim()) params.set("category",String(category).trim().slice(0,50));
  if (normalizeSort(sort) !== "source") params.set("sort",normalizeSort(sort));
  return "./experience.html?" + params.toString();
}

export function explorerReturnHref(params) {
  const safe = new URLSearchParams();
  const q = params.get("q");
  const category = params.get("category");
  const sort = normalizeSort(params.get("sort"));
  if (sort !== "source") safe.set("sort",sort);
  if (q?.trim()) safe.set("q",q.trim().slice(0,120));
  if (category?.trim()) safe.set("category",category.trim().slice(0,50));
  const query=safe.toString();
  return "./explore.html" + (query ? "?" + query : "");
}

export function normalizeSort(value) {
  return ["source","name","price-asc","price-desc"].includes(value) ? value : "source";
}

// Only compare prices within one currency. Prices from distinct currencies
// cannot be ranked as monetary equivalents without a verified FX provider.
export function sortCatalog(items, requestedSort="source", locale="fr") {
  const mode=normalizeSort(requestedSort);
  const copy=[...items];
  if (mode==="source") return copy;
  const collator=new Intl.Collator(locale==="en"?"en-CA":"fr-CA",{sensitivity:"base",numeric:true});
  const byName=(a,b)=>collator.compare(a.name,b.name);
  if (mode==="name") return copy.sort(byName);
  const isPriced=item=>typeof item.price==="number" && Number.isFinite(item.price)
    && item.price>=0 && isIso4217CurrencyCode(item.currency);
  const direction=mode==="price-asc"?1:-1;
  return copy.sort((a,b)=>{
    const pricedA=isPriced(a),pricedB=isPriced(b);
    if (pricedA!==pricedB) return pricedA ? -1 : 1;
    if (!pricedA) return byName(a,b);
    if (a.currency!==b.currency) return collator.compare(a.currency,b.currency);
    return direction*(a.price-b.price) || byName(a,b);
  });
}

export function toggleComparison(selected,id,maximum=3) {
  const safe=Array.isArray(selected) ? selected.filter(x=>typeof x==="string") : [];
  if (typeof id!=="string" || !/^[1-9][0-9]{0,15}$/.test(id)) return safe.slice(0,maximum);
  if (safe.includes(id)) return safe.filter(x=>x!==id);
  if (!Number.isSafeInteger(maximum) || maximum<1 || maximum>3 || safe.length>=maximum) return safe.slice(0,3);
  return [...safe,id];
}
