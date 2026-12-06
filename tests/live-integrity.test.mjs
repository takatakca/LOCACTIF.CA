import test from "node:test";
import assert from "node:assert/strict";
import { verifyLiveFiles, validateLiveBase, PUBLIC_FILES } from "../scripts/live-integrity.mjs";

test("live URL must be a bare HTTPS origin", () => {
  assert.equal(validateLiveBase("https://locactif-ca.vercel.app").origin,"https://locactif-ca.vercel.app");
  for (const value of ["http://example.com", "https://example.com/inside",
    "https://test:pass@example.com", "https://example.com/?token=secret",
    "https://example.com/#fragment"]) {
    assert.throws(()=>validateLiveBase(value));
  }
});

test("checks every requested byte against the checked-out static file",async()=>{
  let requests=0;
  const content=Buffer.from("An exact public asset, not a simulated offer.");
  const result=await verifyLiveFiles({
    baseUrl:"https://locactif-ca.vercel.app", files:["asset.js","robots.txt"],
    readImpl:async()=>content,
    fetchImpl:async (u, options)=>{
      requests++;
      assert.equal(u.origin,"https://locactif-ca.vercel.app");
      assert.equal(options.redirect,"error");
      return {ok:true,status:200,redirected:false,url:u.href,
        arrayBuffer:async()=>content};
    }
  });
  assert.equal(requests,2);
  assert.equal(result.length,2);
  assert.equal(result[0].sha256,result[1].sha256);
});

test("fails closed on stale files, redirects, missing status and duplicates",async()=>{
  const local=Buffer.from("v2");
  const fetchFor=(bytes,flags={})=>async u=>({
    ok:true,status:200,redirected:false,url:u.href,
    arrayBuffer:async()=>Buffer.from(bytes),...flags
  });
  const common={baseUrl:"https://locactif-ca.vercel.app",files:["explore.js"],readImpl:async()=>local};
  await assert.rejects(verifyLiveFiles({...common,fetchImpl:fetchFor("v1")}),/deployed bytes differ/);
  await assert.rejects(verifyLiveFiles({...common,fetchImpl:fetchFor(local,{redirected:true})}),/redirect mismatch/);
  await assert.rejects(verifyLiveFiles({...common,fetchImpl:fetchFor(local,{ok:false,status:404})}),/HTTP status/);
  await assert.rejects(verifyLiveFiles({...common,files:["../foo"],fetchImpl:fetchFor(local)}),/Invalid or duplicate/);
  await assert.rejects(verifyLiveFiles({...common,files:["a.js","a.js"],fetchImpl:fetchFor(local)}),/duplicate/);
});

test("all browser entrypoints and catalog source are in the integrity manifest",()=>{
  for (const name of ["index.html","explore.html","experience.html","app.js",
    "explore.js","experience.js","catalog.json","catalog-schema.mjs","catalog-utils.mjs",
    "translations.mjs","robots.txt","health.json"]) assert.ok(PUBLIC_FILES.includes(name),name);
});
