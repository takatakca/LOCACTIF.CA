import test from "node:test";
import assert from "node:assert/strict";
import {CIRA_RDAP, inspectRegistration} from "../scripts/domain-rdap.mjs";

function fixture(body,{status=200,url=CIRA_RDAP,type="application/rdap+json"}={}) {
  return {ok:status===200,status,redirected:false,url,
    headers:new Headers({"content-type":type}),
    text:async()=>JSON.stringify(body)};
}

test("extracts registry dates and name servers without private contacts",async()=>{
  const sample={
    ldhName:"LOCACTIF.CA",
    events:[{eventAction:"registration",eventDate:"2021-01-01T00:00:00Z"},
      {eventAction:"expiration",eventDate:"2027-12-14T00:00:00Z"}],
    status:["active","client transfer prohibited"],
    nameservers:[{ldhName:"NS1.MYSECURECLOUDHOST.COM"}],
    entities:[{vcardArray:["vcard",[["fn",{},"text","Never show registrant"]]]}]
  };
  const seen=[];
  const data=await inspectRegistration(async(url,options)=>{
    seen.push([url,options]);return fixture(sample);
  });
  assert.equal(seen[0][0],CIRA_RDAP);
  assert.equal(seen[0][1].redirect,"error");
  assert.equal(data.expiration,"2027-12-14T00:00:00Z");
  assert.deepEqual(data.nameservers,["ns1.mysecurecloudhost.com"]);
  assert.ok(!JSON.stringify(data).includes("Never show registrant"));
});

test("rejects spoofed domains, redirects, invalid content and bad HTTP",async()=>{
  for(const response of [
    fixture({ldhName:"other.ca"}),
    fixture({ldhName:"locactif.ca"},{status:403}),
    fixture({ldhName:"locactif.ca"},{type:"text/html"}),
    fixture({ldhName:"locactif.ca"},{url:"https://evil.test/rdap"})
  ]) await assert.rejects(inspectRegistration(async()=>response));
});

test("supports absent or redacted expiry without inventing a date",async()=>{
  const r=await inspectRegistration(async()=>fixture({ldhName:"locactif.ca",status:[],events:[]}));
  assert.equal(r.expiration,null);
  assert.deepEqual(r.nameservers,[]);
});
