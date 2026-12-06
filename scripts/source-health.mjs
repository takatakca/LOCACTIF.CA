// Pure classification of observed public origin signals.
// A completed audit job does not imply the historical site is live.
export function assessSourceAvailability({dnsOk=false, homepageStatus=null, storeApiUsable=false}={}) {
  const problems=[];
  if (dnsOk !== true) problems.push("DNS_UNAVAILABLE");
  if (homepageStatus !== 200) problems.push("HOMEPAGE_UNAVAILABLE");
  if (storeApiUsable !== true) problems.push("STORE_API_UNAVAILABLE");
  return {ok:problems.length===0,problems};
}
