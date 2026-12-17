import type { Choice } from "./choice";
import type { PraxisSecretHost } from "./contracts";
import { listSecrets, listUseGrants, type CursorPage } from "./project-client";

async function all<T>(read: (cursor?: string) => Promise<CursorPage<T>>, signal: AbortSignal) {
  const result: T[] = [];
  const seen = new Set<string>();
  let cursor: string | undefined;
  do {
    signal.throwIfAborted();
    const page = await read(cursor);
    result.push(...page.items);
    cursor = page.nextCursor;
    if (cursor && seen.has(cursor)) throw new Error("invalid_cursor");
    if (cursor) seen.add(cursor);
  } while (cursor);
  return result;
}

export async function provideChoices(host: PraxisSecretHost, kind: string, signal: AbortSignal, parent?: string): Promise<Choice[]> {
  if (kind === "modelSecrets" || kind === "gitSecrets") {
    const results = await all(cursor => listSecrets(host, "tenant", cursor, signal), signal);
    return results.filter(item => item.status === "active").map(item =>
      ({ value: item.secretId, label: item.name, detail: new Date(item.lastRotatedAt).toLocaleString(host.locale) }));
  }
  if ((kind === "modelGrants" || kind === "gitGrants") && parent) {
    const purpose = kind === "modelGrants" ? "native_model_provider" : "git_discovery";
    const results = await all(cursor => listUseGrants(host, "tenant", parent, cursor, signal), signal);
    return results.filter(item => item.purpose === purpose && (item.status === "active" || item.status === "pending_activation" || item.status === "expired" && item.autoRenew) &&
      (item.autoRenew || Date.parse(item.expiresAt) > Date.now())).map(item => ({
        value: item.grantId, label: item.connectionKey,
        detail: item.routeKey + " · " + new Date(item.expiresAt).toLocaleString(host.locale),
        meta: { connectionKey: item.connectionKey, connectionRevision: item.connectionRevision },
      }));
  }
  return [];
}
