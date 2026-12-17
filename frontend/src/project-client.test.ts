import assert from "node:assert/strict";
import test from "node:test";
import { ApiFailure, createSecret, parseGrantPage, parseSecretPage, rotateSecret } from "./project-client";
import type { BrokerRequest, PraxisSecretHost } from "./contracts";

const secret = {
  secret_id: "secret-a", owner_type: "user", name: "Provider credential", kind: "provider_api_key", status: "active", version: 1,
  created_at: "2026-12-09T01:00:00Z", updated_at: "2026-12-09T01:00:00Z", last_rotated_at: "2026-12-09T01:00:00Z",
};

test("secret response parser enforces owner route and exact low-sensitivity fields", () => {
  assert.equal(parseSecretPage({ items: [secret] }, "own").items[0]?.secretId, "secret-a");
  assert.throws(() => parseSecretPage({ items: [{ ...secret, owner_type: "tenant" }] }, "own"), ApiFailure);
  assert.throws(() => parseSecretPage({ items: [{ ...secret, tenant_id: "tenant-a" }] }, "own"), ApiFailure);
  assert.throws(() => parseSecretPage({ items: [{ ...secret, secret_value: "provider-token" }] }, "own"), ApiFailure);
});

test("grant response parser is secret-bound and rejects authorization material", () => {
  const grant = {
    grant_id: "grant-a", revision: 2, secret_id: "secret-a", secret_version: 1, route_key: "route-a", route_revision: "route-revision-a",
    connection_key: "connection-a", connection_revision: "connection-revision-a", purpose: "native_model_provider",
    status: "active", issued_at: "2026-12-09T01:00:00Z", expires_at: "2026-12-09T02:00:00Z",
  };
  assert.equal(parseGrantPage({ items: [{...grant, auto_renew: true}] }, "secret-a").items[0]?.autoRenew, true);
  assert.equal(parseGrantPage({ items: [grant] }, "secret-a").items[0]?.grantId, "grant-a");
  assert.throws(() => parseGrantPage({ items: [{ ...grant, secret_id: "secret-b" }] }, "secret-a"), ApiFailure);
  assert.throws(() => parseGrantPage({ items: [{ ...grant, authorization_revision: "revision-a" }] }, "secret-a"), ApiFailure);
});

test("client uses source broker without tenant identity headers and encodes the value as Go byte JSON", async () => {
  const requests: BrokerRequest[] = [];
  const host: PraxisSecretHost = {
    locale: "en-US", hasCapability: () => true,
    async request(input) {
      requests.push(input);
      return jsonResponse(secret, 201);
    },
  };
  await createSecret(host, "own", { name: "Provider credential", kind: "provider_api_key", secretValue: "token-value" });
  assert.equal(requests[0]?.audience, "praxis-secret");
  assert.equal(requests[0]?.path, "/api/secret-management/v1/user-secrets");
  const headers = new Headers(requests[0]?.init?.headers);
  assert.equal(headers.has("Authorization"), false);
  assert.equal(headers.has("X-Tenant-ID"), false);
  const body = JSON.parse(String(requests[0]?.init?.body)) as Record<string, unknown>;
  assert.equal(body.secret_value, btoa("token-value"));
  assert.equal("tenant_id" in body, false);
  assert.equal("user_id" in body, false);
});

test("versioned mutations use strong If-Match and keep the version out of JSON", async () => {
  const requests: BrokerRequest[] = [];
  const host: PraxisSecretHost = {
    locale: "en-US", hasCapability: () => true,
    async request(input) {
      requests.push(input);
      return jsonResponse({ ...secret, version: 2 }, 200, 2);
    },
  };
  await rotateSecret(host, "own", { secretId: "secret-a", expectedVersion: 1, secretValue: "token-v2" });
  const headers = new Headers(requests[0]?.init?.headers);
  assert.equal(headers.get("If-Match"), `"1"`);
  const body = JSON.parse(String(requests[0]?.init?.body)) as Record<string, unknown>;
  assert.equal("expected_version" in body, false);
});

function jsonResponse(value: unknown, status = 200, revision = 1): Response {
  return new Response(JSON.stringify(value), { status, headers: { "Content-Type": "application/json", ETag: `"${revision}"` } });
}
