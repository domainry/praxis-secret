import { secretAudience, type PraxisSecretHost, type SecretScope } from "./contracts";

export type SecretStatus = "active" | "revoked";
export type GrantStatus = "pending_activation" | "active" | "expired" | "revoked";

export interface Impact {
 count:number;expiring:number;failed:number;stale:number;nextExpiry?:string;
 examples:Array<{purpose:string;connection:string;route:string}>
}
export interface SecretMetadata {
  impact?:Impact;
  secretId: string;
  ownerType: "user" | "tenant";
  name: string;
  kind: string;
  status: SecretStatus;
  version: number;
  createdAt: string;
  updatedAt: string;
  lastRotatedAt: string;
}

export interface UseGrant {
  autoRenew?: boolean;
  renewalFailed?: boolean;
  grantId: string;
  revision: number;
  secretId: string;
  secretVersion: number;
  routeKey: string;
  routeRevision: string;
  connectionKey: string;
  connectionRevision: string;
  purpose: string;
  status: GrantStatus;
  issuedAt: string;
  expiresAt: string;
  revokedAt?: string;
}

export interface CursorPage<T> { items: T[]; nextCursor?: string }
export interface CreateSecretInput { name: string; kind: string; secretValue: string }
export interface RotateSecretInput { renewManaged?:string[]; secretId: string; expectedVersion: number; secretValue: string }
export interface RevokeSecretInput { secretId: string; expectedVersion: number; reason: string }
export interface IssueGrantInput {
  secretId: string;
  routeKey: string;
  routeRevision: string;
  connectionKey: string;
  connectionRevision: string;
  expiresInSeconds: number;
}
export interface RevokeGrantInput { secretId: string; grantId: string; expectedRevision: number; reason: string }

export class ApiFailure extends Error {
  constructor(readonly status: number, readonly code: string) {
    super(code);
    this.name = "ApiFailure";
  }
}

const basePath = "/api/secret-management/v1";
const identifier = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/;
const cursorPattern = /^[A-Za-z0-9_-]{1,1024}$/;

export async function listSecrets(
  host: PraxisSecretHost,
  scope: SecretScope,
  cursor?: string,
  signal?: AbortSignal,
  limit = 20,
): Promise<CursorPage<SecretMetadata>> {
  if (!positiveInteger(limit) || limit > 100) throw new ApiFailure(400, "invalid_request");
  const query = new URLSearchParams({ limit: String(limit) });
  if (cursor !== undefined) {
    if (!cursorPattern.test(cursor)) throw new ApiFailure(400, "invalid_request");
    query.set("cursor", cursor);
  }
  const response = await request(host, `${collection(scope)}?${query.toString()}`, { method: "GET", signal });
  return parseSecretPage(await responseJSON(response), scope);
}

export async function createSecret(
  host: PraxisSecretHost,
  scope: SecretScope,
  input: CreateSecretInput,
  signal?: AbortSignal,
): Promise<SecretMetadata> {
  const result = await write(host, collection(scope), {
    name: input.name,
    kind: input.kind,
    secret_value: encodeBase64(input.secretValue),
  }, signal);
  const value = parseSecret(result.value, scope);
  if (value.version !== result.revision) invalidResponse();
  return value;
}

export async function rotateSecret(
  host: PraxisSecretHost,
  scope: SecretScope,
  input: RotateSecretInput,
  signal?: AbortSignal,
): Promise<SecretMetadata> {
  assertIdentifier(input.secretId);
  const result = await write(host, `${collection(scope)}/${encodeURIComponent(input.secretId)}/rotate`, {
    secret_value: encodeBase64(input.secretValue),
    ...(input.renewManaged?.length?{renew_managed:input.renewManaged}:{}),
  }, signal, input.expectedVersion);
  const value = parseSecret(result.value, scope);
  if (value.version !== result.revision) invalidResponse();
  return value;
}

export async function revokeSecret(
  host: PraxisSecretHost,
  scope: SecretScope,
  input: RevokeSecretInput,
  signal?: AbortSignal,
): Promise<SecretMetadata> {
  assertIdentifier(input.secretId);
  const result = await write(host, `${collection(scope)}/${encodeURIComponent(input.secretId)}/revoke`, {
    reason: input.reason,
  }, signal, input.expectedVersion);
  const value = parseSecret(result.value, scope);
  if (value.version !== result.revision) invalidResponse();
  return value;
}

export async function listUseGrants(
  host: PraxisSecretHost,
  scope: SecretScope,
  secretId: string,
  cursor?: string,
  signal?: AbortSignal,
): Promise<CursorPage<UseGrant>> {
  assertIdentifier(secretId);
  const query = new URLSearchParams({ limit: "50" });
  if (cursor !== undefined) {
    if (!cursorPattern.test(cursor)) throw new ApiFailure(400, "invalid_request");
    query.set("cursor", cursor);
  }
  const response = await request(host, `${collection(scope)}/${encodeURIComponent(secretId)}/use-grants?${query.toString()}`, { method: "GET", signal });
  return parseGrantPage(await responseJSON(response), secretId);
}

export async function issueUseGrant(
  host: PraxisSecretHost,
  scope: SecretScope,
  input: IssueGrantInput,
  signal?: AbortSignal,
): Promise<void> {
  assertIdentifier(input.secretId);
  const result = await write(host, `${collection(scope)}/${encodeURIComponent(input.secretId)}/use-grants`, {
    route_key: input.routeKey,
    route_revision: input.routeRevision,
    connection_key: input.connectionKey,
    connection_revision: input.connectionRevision,
    purpose: "native_model_provider",
    expires_in_seconds: input.expiresInSeconds,
  }, signal);
  const revision = parseIssuedGrant(result.value, input.secretId);
  if (revision !== result.revision) invalidResponse();
}

export async function revokeUseGrant(
  host: PraxisSecretHost,
  scope: SecretScope,
  input: RevokeGrantInput,
  signal?: AbortSignal,
): Promise<void> {
  assertIdentifier(input.secretId);
  assertIdentifier(input.grantId);
  const result = await write(host, `${collection(scope)}/${encodeURIComponent(input.secretId)}/use-grants/${encodeURIComponent(input.grantId)}/revoke`, {
    reason: input.reason,
  }, signal, input.expectedRevision);
  const value = result.value;
  if (!isRecord(value) || !exactKeys(value, ["grant_id", "secret_id", "revision", "status", "revoked_at"]) ||
      value.grant_id !== input.grantId || value.secret_id !== input.secretId || !positiveInteger(value.revision) ||
      value.revision !== result.revision || value.status !== "revoked" || !validInstant(value.revoked_at)) {
    invalidResponse();
  }
}

function collection(scope: SecretScope): string {
  return scope === "own" ? `${basePath}/user-secrets` : `${basePath}/tenant-secrets`;
}

async function write(
  host: PraxisSecretHost,
  path: string,
  body: Record<string, unknown>,
  signal?: AbortSignal,
  expectedRevision?: number,
): Promise<{ value: unknown; revision: number }> {
  if (expectedRevision !== undefined && !positiveInteger(expectedRevision)) throw new ApiFailure(400, "invalid_request");
  const response = await request(host, path, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": crypto.randomUUID(),
      ...(expectedRevision === undefined ? {} : { "If-Match": `"${expectedRevision}"` }),
    },
    body: JSON.stringify(body),
    signal,
  });
  return { value: await responseJSON(response), revision: responseRevision(response) };
}

function request(host: PraxisSecretHost, path: string, init: RequestInit): Promise<Response> {
  return host.request({
    audience: secretAudience,
    path,
    init: { ...init, headers: { Accept: "application/json", ...(init.headers ?? {}) } },
  });
}

export function parseSecretPage(value: unknown, scope: SecretScope): CursorPage<SecretMetadata> {
  if (!isRecord(value) || !(exactKeys(value, ["items"]) || exactKeys(value, ["items", "next_cursor"])) ||
      !Array.isArray(value.items) || value.items.length > 100 ||
      ("next_cursor" in value && (typeof value.next_cursor !== "string" || !cursorPattern.test(value.next_cursor)))) invalidResponse();
  return {
    items: value.items.map(item=>{
      if(!isRecord(item)||!("impact" in item))return parseSecret(item,scope)
      const {impact,...raw}=item
      if(!isRecord(impact)||!exactKeys(impact,["count","expiring","failed","stale","examples",...("next_expiry" in impact?["next_expiry"]:[])])||
        !positiveInteger(impact.count)||![impact.expiring,impact.failed,impact.stale].every(n=>typeof n==="number"&&Number.isSafeInteger(n)&&n>=0&&n<=Number(impact.count))||
        ("next_expiry" in impact&&!validInstant(impact.next_expiry))||!Array.isArray(impact.examples)||impact.examples.length>3)invalidResponse()
      const examples=impact.examples.map(e=>{
        if(!isRecord(e)||!exactKeys(e,["purpose","connection","route"])||!validIdentifier(e.purpose)||!validIdentifier(e.connection)||!validIdentifier(e.route))invalidResponse()
        return {purpose:e.purpose,connection:e.connection,route:e.route}
      })
      return {...parseSecret(raw,scope),impact:{count:impact.count,expiring:Number(impact.expiring),failed:Number(impact.failed),stale:Number(impact.stale),nextExpiry:impact.next_expiry as string|undefined,examples}}
    }),
    ...(typeof value.next_cursor === "string" ? { nextCursor: value.next_cursor } : {}),
  };
}

export function parseSecret(value: unknown, scope: SecretScope): SecretMetadata {
  const ownerType = scope === "own" ? "user" : "tenant";
  if (!isRecord(value) || !exactKeys(value, ["secret_id", "owner_type", "name", "kind", "status", "version", "created_at", "updated_at", "last_rotated_at"]) ||
      !validIdentifier(value.secret_id) || value.owner_type !== ownerType ||
      !validText(value.name, 160) || !validIdentifier(value.kind) || (value.status !== "active" && value.status !== "revoked") ||
      !positiveInteger(value.version) || !validInstant(value.created_at) || !validInstant(value.updated_at) || !validInstant(value.last_rotated_at)) invalidResponse();
  return {
    secretId: value.secret_id, ownerType, name: value.name, kind: value.kind, status: value.status,
    version: value.version, createdAt: value.created_at, updatedAt: value.updated_at, lastRotatedAt: value.last_rotated_at,
  };
}

export function parseGrantPage(value: unknown, secretId: string): CursorPage<UseGrant> {
  if (!isRecord(value) || !(exactKeys(value, ["items"]) || exactKeys(value, ["items", "next_cursor"])) ||
      !Array.isArray(value.items) || value.items.length > 50 ||
      ("next_cursor" in value && (typeof value.next_cursor !== "string" || !cursorPattern.test(value.next_cursor)))) invalidResponse();
  return {
    items: value.items.map((item) => parseGrant(item, secretId)),
    ...(typeof value.next_cursor === "string" ? { nextCursor: value.next_cursor } : {}),
  };
}

function parseGrant(value: unknown, secretId: string): UseGrant {
  if (!isRecord(value)) invalidResponse();
  const keys = [...("renewal_failed" in value ? ["renewal_failed"] : []), ...("auto_renew" in value ? ["auto_renew"] : []), "grant_id", "revision", "secret_id", "secret_version", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "status", "issued_at", "expires_at", ...(value.status === "revoked" ? ["revoked_at"] : [])];
  if (("renewal_failed" in value && typeof value.renewal_failed !== "boolean") || ("auto_renew" in value && typeof value.auto_renew !== "boolean") || !exactKeys(value, keys) || !validIdentifier(value.grant_id) || !positiveInteger(value.revision) || value.secret_id !== secretId || !positiveInteger(value.secret_version) ||
      ![value.route_key, value.route_revision, value.connection_key, value.connection_revision, value.purpose].every(validIdentifier) ||
      !["pending_activation", "active", "expired", "revoked"].includes(String(value.status)) ||
      !validInstant(value.issued_at) || !validInstant(value.expires_at) ||
      (value.status === "revoked" && !validInstant(value.revoked_at))) invalidResponse();
  return {
    autoRenew: value.auto_renew === true, renewalFailed: value.renewal_failed === true, grantId: value.grant_id as string, revision: value.revision as number, secretId, secretVersion: value.secret_version as number,
    routeKey: value.route_key as string, routeRevision: value.route_revision as string,
    connectionKey: value.connection_key as string, connectionRevision: value.connection_revision as string,
    purpose: value.purpose as string, status: value.status as GrantStatus,
    issuedAt: value.issued_at as string, expiresAt: value.expires_at as string,
    ...(typeof value.revoked_at === "string" ? { revokedAt: value.revoked_at } : {}),
  };
}

function parseIssuedGrant(value: unknown, secretId: string): number {
  if (!isRecord(value) || !exactKeys(value, ["grant_id", "revision", "secret_id", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "status", "expires_at"]) ||
      !validIdentifier(value.grant_id) || !positiveInteger(value.revision) || value.secret_id !== secretId || ![value.route_key, value.route_revision, value.connection_key, value.connection_revision, value.purpose].every(validIdentifier) ||
      value.status !== "pending_activation" || !validInstant(value.expires_at)) invalidResponse();
  return value.revision;
}

function responseRevision(response: Response): number {
  const raw = response.headers.get("ETag");
  if (raw === null || !/^"[1-9][0-9]*"$/.test(raw)) invalidResponse();
  const token = raw.slice(1, -1);
  const revision = Number(token);
  if (!positiveInteger(revision) || String(revision) !== token) invalidResponse();
  return revision;
}

async function responseJSON(response: Response): Promise<unknown> {
  if (!response.ok) throw await failureFrom(response);
  const type = response.headers.get("Content-Type")?.split(";", 1)[0]?.trim().toLowerCase();
  if (type !== "application/json") invalidResponse();
  const text = await readLimitedText(response, 512 * 1024);
  try { return JSON.parse(text) as unknown; } catch { invalidResponse(); }
}

async function failureFrom(response: Response): Promise<ApiFailure> {
  let code = "request_failed";
  try {
    const text = await readLimitedText(response, 8 * 1024);
    const value = JSON.parse(text) as unknown;
    if (isRecord(value) && (validText(value.error, 128) || validText(value.code, 128))) code = String(value.error ?? value.code);
  } catch { /* Dependency details intentionally collapse to a local code. */ }
  return new ApiFailure(response.status, code);
}

async function readLimitedText(response: Response, limit: number): Promise<string> {
  const declared = Number(response.headers.get("Content-Length"));
  if (Number.isFinite(declared) && declared > limit) throw new ApiFailure(502, "response_too_large");
  if (!response.body) return "";
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let result = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) { await reader.cancel(); throw new ApiFailure(502, "response_too_large"); }
    result += decoder.decode(value, { stream: true });
  }
  return result + decoder.decode();
}

function encodeBase64(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}
function assertIdentifier(value: string): void { if (!validIdentifier(value)) throw new ApiFailure(400, "invalid_request"); }
function validIdentifier(value: unknown): value is string { return typeof value === "string" && identifier.test(value); }
function validText(value: unknown, maximum: number): value is string { return typeof value === "string" && value.length > 0 && value.length <= maximum && !/[\u0000\r\n<>]/.test(value); }
function validInstant(value: unknown): value is string { return typeof value === "string" && Number.isFinite(Date.parse(value)); }
function positiveInteger(value: unknown): value is number { return typeof value === "number" && Number.isSafeInteger(value) && value > 0; }
function isRecord(value: unknown): value is Record<string, unknown> { return typeof value === "object" && value !== null && !Array.isArray(value); }
function exactKeys(value: Record<string, unknown>, expected: string[]): boolean { const actual = Object.keys(value).sort(); return actual.length === expected.length && actual.every((key, index) => key === [...expected].sort()[index]); }
function invalidResponse(): never { throw new ApiFailure(502, "invalid_response"); }

export async function allGrants(host:PraxisSecretHost,scope:SecretScope,id:string,signal:AbortSignal){
 const items:UseGrant[]=[]
 const seen=new Set<string>()
 let cursor:string|undefined
 do{
 signal.throwIfAborted()
 const page=await listUseGrants(host,scope,id,cursor,signal)
 items.push(...page.items)
 cursor=page.nextCursor
 if(cursor&&seen.has(cursor))invalidResponse()
 if(cursor)seen.add(cursor)
 }while(cursor)
 return {items}
}
