import test from "node:test";
import assert from "node:assert/strict";
import {assessSourceAvailability} from "../scripts/source-health.mjs";

test("a completed probe does not imply the historical WordPress is live",()=>{
  assert.deepEqual(assessSourceAvailability({dnsOk:false,homepageStatus:null,storeApiUsable:false}),{
    ok:false,problems:["DNS_UNAVAILABLE","HOMEPAGE_UNAVAILABLE","STORE_API_UNAVAILABLE"]
  });
  assert.deepEqual(assessSourceAvailability({dnsOk:true,homepageStatus:403,storeApiUsable:false}),{
    ok:false,problems:["HOMEPAGE_UNAVAILABLE","STORE_API_UNAVAILABLE"]
  });
  assert.deepEqual(assessSourceAvailability({dnsOk:true,homepageStatus:200,storeApiUsable:false}),{
    ok:false,problems:["STORE_API_UNAVAILABLE"]
  });
  assert.deepEqual(assessSourceAvailability({dnsOk:true,homepageStatus:200,storeApiUsable:true}),{ok:true,problems:[]});
});
