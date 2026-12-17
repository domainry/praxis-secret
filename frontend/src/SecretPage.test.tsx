import assert from "node:assert/strict";
import test from "node:test";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { SecretPage } from "./SecretPage";
import type { BrokerRequest, PraxisSecretHost } from "./contracts";

const metadata = {
  secret_id: "secret-a", owner_type: "user", name: "Provider credential", kind: "provider_api_key", status: "active", version: 1,
  created_at: "2026-12-09T01:00:00Z", updated_at: "2026-12-09T01:00:00Z", last_rotated_at: "2026-12-09T01:00:00Z",
};

test.afterEach(cleanup);

test("page separates user boundary and keeps create form in a modal", async () => {
  const requests: BrokerRequest[] = [];
  const host = hostWith(requests);
  render(<SecretPage host={host} scope="own" />);
  assert.ok(await screen.findByRole("heading", {name:"My secrets"}));
  assert.match(document.querySelector("praxis-tip")?.getAttribute("text") ?? "", /Private to your user identity/);
  assert.equal(screen.queryByLabelText("Secret value"), null);
  const statusTrigger = screen.getByRole("combobox", { name: "Status" });
  fireEvent.keyDown(statusTrigger, { key: "ArrowDown" });
  fireEvent.click(await screen.findByRole("option", { name: "Revoked" }));
  assert.equal(screen.queryByText("Provider credential"), null);
  fireEvent.keyDown(statusTrigger, { key: "ArrowDown" });
  fireEvent.click(await screen.findByRole("option", { name: "All statuses" }));
  assert.ok(await screen.findByText("Provider credential"));
  fireEvent.click(screen.getByRole("button", { name: "Add secret" }));
  const dialog = await screen.findByRole("dialog");
  assert.ok(dialog);
  assert.ok(dialog.querySelector('input[type="password"][autocomplete="new-password"]'));
  assert.equal(dialog.textContent?.includes("Secret value"), true);
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  await waitFor(() => assert.equal(screen.queryByRole("dialog"), null));
  assert.equal(requests.some((request) => request.path.includes("tenant-secrets")), false);
});

test("saved secret opens a drawer with no reveal or copy action", async () => {
  const requests: BrokerRequest[] = [];
  render(<SecretPage host={hostWith(requests)} scope="own" />);
  fireEvent.click(await screen.findByText("Provider credential"));
  assert.ok(await screen.findByText("Saved values cannot be revealed or copied. Rotate the secret to replace it."));
  assert.equal(screen.queryByRole("button", { name: /reveal/i }), null);
  assert.equal(screen.queryByRole("button", { name: /copy/i }), null);
  await waitFor(() => assert.ok(requests.some((request) => request.path.endsWith("/user-secrets/secret-a/use-grants?limit=50"))));
});

function hostWith(requests: BrokerRequest[]): PraxisSecretHost {
  return {
    locale: "en-US", hasCapability: () => true,
    async request(input) {
      requests.push(input);
      if (input.path.includes("/use-grants?")) return jsonResponse({ items: [] });
      return jsonResponse({ items: [metadata] });
    },
  };
}

function jsonResponse(value: unknown): Response { return new Response(JSON.stringify(value), { status: 200, headers: { "Content-Type": "application/json" } }); }

test("managed grant renewal failure remains visible and revocable", async () => {
  const host: PraxisSecretHost = {
    locale:"en-US", hasCapability:()=>true,
    async request(input) {
      if (input.path.includes("/use-grants?")) return jsonResponse({items:[{
        grant_id:"grant-one", revision:2, secret_id:"secret-a", secret_version:1, route_key:"engineering", route_revision:"r2",
        connection_key:"connection-a", connection_revision:"v1", purpose:"native_model_provider", auto_renew:true, renewal_failed:true,
        status:"expired", issued_at:"2026-12-09T01:00:00Z", expires_at:"2026-12-10T01:00:00Z",
      }]});
      return jsonResponse({items:[{...metadata, owner_type:"tenant"}]});
    },
  };
  render(<SecretPage host={host} scope="tenant" />);
  fireEvent.click(await screen.findByText("Provider credential"));
  assert.match((await screen.findByRole("alert")).textContent ?? "", /Grant renewal failed/);
  assert.equal(screen.getByRole("button",{name:/revoke grant/i}).hasAttribute("disabled"), false);
});

test("shows consumers, expiring grants and links for both scopes",async()=>{
 for(const scope of ["own","tenant"] as const){
 const host:PraxisSecretHost={locale:"zh-CN",hasCapability:()=>true,request:async()=>Response.json({items:[{...metadata,owner_type:scope==="own"?"user":"tenant",impact:{count:2,failed:0,stale:0,expiring:1,next_expiry:"2030-01-01T00:00:00Z",examples:[{purpose:"git_repository",connection:"corp-git",route:"repo"},{purpose:"native_model_provider",connection:"corp-model",route:"chat"}]}}]})}
 const view=render(<SecretPage host={host} scope={scope}/>)
 assert.ok(await screen.findByText(/2 处使用/))
 assert.equal(screen.queryByText("secret-a"), null)
 assert.equal(screen.queryByRole("columnheader", { name: "版本" }), null)
 assert.equal(screen.getByText(/corp-git/).getAttribute("href"),"#code/repositories")
 assert.equal(screen.getByText("chat").getAttribute("href"),"#models/routes")
 assert.ok(screen.getByText(/2030/))
 view.unmount()
 }
})

test("rotation asks for explicit approval and verifies the new grant before reporting success",async()=>{
 let version=1
 const host:PraxisSecretHost={locale:"en-US",hasCapability:()=>true,verifyRotation:async(kind,key,id,gid)=>{
 assert.deepEqual([kind,key,id,gid,version],["git","conn","secret-a","grant-a",2])
 },request:async input=>{
 const item={...metadata,owner_type:"tenant",version}
 if(input.path.includes("/use-grants?"))return jsonResponse({items:[{grant_id:"grant-a",revision:2,secret_id:"secret-a",secret_version:version,route_key:"conn",route_revision:"r1",connection_key:"conn",connection_revision:"r1",purpose:"git_discovery",auto_renew:true,status:"active",issued_at:"2026-12-09T01:00:00Z",expires_at:"2026-12-10T01:00:00Z"}]})
 if(input.path.endsWith("/rotate")){
 assert.deepEqual(JSON.parse(String(input.init?.body)).renew_managed,["grant-a"])
 version=2
 return Response.json({...item,version},{headers:{ETag:'"2"'}})
 }
 return jsonResponse({items:[item]})
 }}
 render(<SecretPage host={host} scope="tenant"/>)
 fireEvent.click(await screen.findByText("Provider credential"))
 fireEvent.click((await screen.findAllByRole("button",{name:"Rotate"}))[0]!)
 const approve=await screen.findByRole("checkbox")
 const button=screen.getByRole("button",{name:"Rotate secret"})
 assert.equal((button as HTMLButtonElement).disabled,true)
 fireEvent.click(approve)
 fireEvent.change(document.querySelector('input[type=password]')!,{target:{value:"replacement"}})
 fireEvent.click(button)
 assert.ok(await screen.findByText(/Upstream verified/))
})
