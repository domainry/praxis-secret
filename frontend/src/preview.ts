import { mountPraxisSecretOwnModule } from "./index";
import type { BrokerRequest, PraxisSecretHost } from "./contracts";

const now = Date.now();
const secrets = [
  secret("secret-openai-production", "OpenAI production", "provider_api_key", "active", 4, now - 18 * 60 * 60 * 1000),
  secret("secret-anthropic-team", "Anthropic engineering", "provider_api_key", "active", 2, now - 3 * 24 * 60 * 60 * 1000),
  secret("secret-gateway-backup", "Gateway fallback", "bearer_token", "active", 7, now - 12 * 24 * 60 * 60 * 1000),
  secret("secret-retired-provider", "Retired provider", "provider_api_key", "revoked", 3, now - 40 * 24 * 60 * 60 * 1000),
];

const host: PraxisSecretHost = {
  locale: new URLSearchParams(location.search).get("locale") ?? "en-US",
  hasCapability: () => true,
  async request(input: BrokerRequest) {
    await new Promise((resolve) => setTimeout(resolve, 180));
    if (input.path.includes("/use-grants?")) return json({ items: [
      { grant_id: "grant-model-primary", revision: 2, secret_id: secretID(input.path), secret_version: 4, route_key: "route-primary", route_revision: "route-r12", connection_key: "openai-production", connection_revision: "connection-r8", purpose: "native_model_provider", status: "active", issued_at: new Date(now - 60 * 60 * 1000).toISOString(), expires_at: new Date(now + 5 * 60 * 60 * 1000).toISOString() },
      { grant_id: "grant-model-canary", revision: 1, secret_id: secretID(input.path), secret_version: 4, route_key: "route-canary", route_revision: "route-r3", connection_key: "openai-canary", connection_revision: "connection-r2", purpose: "native_model_provider", status: "pending_activation", issued_at: new Date(now - 10 * 60 * 1000).toISOString(), expires_at: new Date(now + 50 * 60 * 1000).toISOString() },
    ] });
    if (input.init?.method === "POST" && /\/use-grants\/[^/]+\/revoke$/.test(input.path)) return json({
      grant_id: grantID(input.path), secret_id: secretID(input.path), revision: 3,
      status: "revoked", revoked_at: new Date().toISOString(),
    });
    if (input.init?.method === "POST" && input.path.endsWith("/use-grants")) return json({
      grant_id: "grant-model-new", revision: 1, secret_id: secretID(input.path), route_key: "route-primary",
      route_revision: "route-r12", connection_key: "openai-production", connection_revision: "connection-r8",
      purpose: "native_model_provider", status: "pending_activation", expires_at: new Date(now + 60 * 60 * 1000).toISOString(),
    }, 201);
    if (input.init?.method === "POST") return json(secrets[0], 200);
    return json({ items: secrets });
  },
};

const root = document.querySelector<HTMLElement>("#root");
if (!root) throw new Error("preview root is missing");
mountPraxisSecretOwnModule(root, host);

function secret(secretId: string, name: string, kind: string, status: "active" | "revoked", version: number, rotatedAt: number) {
  return { secret_id: secretId, owner_type: "user", name, kind, status, version, created_at: new Date(rotatedAt - 14 * 24 * 60 * 60 * 1000).toISOString(), updated_at: new Date(rotatedAt).toISOString(), last_rotated_at: new Date(rotatedAt).toISOString() };
}
function secretID(path: string) { return path.match(/user-secrets\/([^/]+)/)?.[1] ?? "secret-openai-production"; }
function grantID(path: string) { return path.match(/use-grants\/([^/]+)/)?.[1] ?? "grant-model-primary"; }
function json(value: unknown, status = 200) {
  const revision = typeof value === "object" && value !== null && !Array.isArray(value) &&
    (typeof (value as { revision?: unknown }).revision === "number" ? (value as { revision: number }).revision :
      typeof (value as { version?: unknown }).version === "number" ? (value as { version: number }).version : undefined);
  return new Response(JSON.stringify(value), {
    status,
    headers: { "Content-Type": "application/json", ...(revision === undefined ? {} : { ETag: `"${revision}"` }) },
  });
}
