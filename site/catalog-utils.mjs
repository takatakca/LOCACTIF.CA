const allowedProtocol = "https:";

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

export function normalizeProduct(product, trustedOrigin) {
  if (!product || typeof product !== "object") return null;
  const id = Number(product.id);
  const link = safeBookingUrl(product.permalink, [trustedOrigin]);
  const name = typeof product.name === "string" ? product.name.replace(/<[^>]*>/g, "").trim().slice(0, 140) : "";
  if (!Number.isSafeInteger(id) || id <= 0 || !link || !name) return null;
  const shortDescription = typeof product.short_description === "string"
    ? product.short_description.replace(/<[^>]*>/g, " ").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ").trim().slice(0, 300)
    : "";
  const price = product.prices;
  const unit = Number(price?.currency_minor_unit ?? 2);
  const amount = price && typeof price.price === "string" && /^\d{1,15}$/.test(price.price) &&
    Number.isInteger(unit) && unit >= 0 && unit <= 6
    ? Number(price.price) / 10 ** unit
    : null;
  const currency = price && typeof price.currency_code === "string" && /^[A-Z]{3}$/.test(price.currency_code)
    ? price.currency_code : null;
  const categories = Array.isArray(product.categories)
    ? [...new Set(product.categories.filter((c) => c && typeof c.name === "string").map((c) => c.name.replace(/<[^>]*>/g, "").trim().slice(0, 50)).filter(Boolean))].slice(0, 8)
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
    && item.price>=0 && typeof item.currency==="string" && /^[A-Z]{3}$/.test(item.currency);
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
