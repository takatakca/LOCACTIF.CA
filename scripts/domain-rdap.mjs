import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Registry .ca RDAP base is published by IANA.
// Read only: never use registrar actions, expose contacts, or interpret billing dates.
export const CIRA_RDAP = "https://rdap.ca.fury.ca/rdap/domain/locactif.ca";

export async function inspectRegistration(fetchImpl = fetch) {
  const response = await fetchImpl(CIRA_RDAP, {
    method:"GET",redirect:"error",signal:AbortSignal.timeout(15000),
    headers:{"accept":"application/rdap+json,application/json;q=0.9"}
  });
  if (!response.ok || response.redirected ||
      (response.url && response.url !== CIRA_RDAP)) {
    throw new Error("CIRA RDAP unavailable: HTTP " + (response.status ?? "unknown") + " or unexpected redirect");
  }
  const type=response.headers?.get?.("content-type") || "";
  if (type && !/application\/(?:rdap\+json|json)/i.test(type)) {
    throw new Error("CIRA RDAP did not return JSON");
  }
  // Avoid logging private entities or contact details. Parse bounded data only.
  const text=await response.text();
  if (text.length > 250000) throw new Error("CIRA RDAP response exceeded safe limit");
  const record=JSON.parse(text);
  if (String(record.ldhName || "").toLowerCase() !== "locactif.ca") {
    throw new Error("CIRA RDAP record does not describe locactif.ca");
  }
  const events=Array.isArray(record.events) ? record.events : [];
  const expiration=events.filter(x=>x?.eventAction==="expiration")
    .map(x=>x.eventDate)
    .find(x=>typeof x==="string" && Number.isFinite(Date.parse(x))) || null;
  const statuses=Array.isArray(record.status)
    ? record.status.filter(x=>typeof x==="string").slice(0,16)
    : [];
  const nameservers=Array.isArray(record.nameservers)
    ? record.nameservers.map(x=>String(x.ldhName || "").toLowerCase()).filter(Boolean).slice(0,16)
    : [];
  return {domain:"locactif.ca",registry:"CIRA (.ca)",expiration, statuses,nameservers};
}

export function assessRegistryDelegation(summary) {
  const statuses = Array.isArray(summary?.statuses)
    ? summary.statuses.filter(x=>typeof x==="string").map(x=>x.trim().toLowerCase())
    : [];
  const holds = statuses.filter(x=>x==="client hold" || x==="server hold");
  if (holds.length) return {state:"blocked",holds};
  if (!statuses.length) return {state:"unknown",holds:[]};
  return {state:"not-held",holds:[]}; // Does not prove DNS or HTTP reachability.
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const summary=await inspectRegistration();
    console.log("CIRA RDAP registration status (not hosting renewal):",JSON.stringify(summary));
    if (!summary.expiration) console.log("CIRA expiration: not publicly confirmed");
    const delegation = assessRegistryDelegation(summary);
    if (delegation.state === "blocked") {
      console.error("::error title=LOCACTIF registry hold::CIRA reports "+delegation.holds.join(", ")+"; registrar action required. Registration expiration is not proof of payment.");
      process.exitCode = 1;
    } else if (delegation.state === "unknown") {
      console.error("::warning title=LOCACTIF registry unknown::CIRA returned no public registration status; do not assume the domain is healthy.");
      process.exitCode = 2;
    } else console.log("CIRA registry: no hold reported (DNS/WordPress must still be checked).");
  } catch(error) {
    // The domain is critical, but this monitoring probe is advisory: do not
    // mark all deploy checks red when registry rate-limits public RDAP.
    console.warn("CIRA RDAP could not be verified; no registrar status inferred:",error.message);
    process.exitCode = 2; // Unknown is not healthy.
  }
}
