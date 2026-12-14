import { flexRender, getCoreRowModel, useReactTable, type ColumnDef } from "@tanstack/react-table";
import { ChevronRight, KeyRound, LockKeyhole, Plus, RotateCw, Search, ShieldCheck, Trash2 } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ApiFailure,
  createSecret,
  issueUseGrant,
  listSecrets,
  listUseGrants,
  revokeSecret,
  revokeUseGrant,
  rotateSecret,
  type CursorPage,
  type SecretMetadata,
  type SecretStatus,
  type UseGrant,
} from "./project-client";
import { AlertDialog, AlertDialogCancel, AlertDialogContent, Badge, Button, Dialog, DialogContent, Input, Select, SelectOption } from "./components/ui";
import type { PraxisSecretHost, SecretScope } from "./contracts";
import { translator, type Translator } from "./i18n";

type LoadState<T> = { loading: boolean; value?: T; error?: ApiFailure };
type SecretDialog = "create" | "rotate" | "grant" | undefined;

export function SecretPage({ host, scope }: { host: PraxisSecretHost; scope: SecretScope }) {
  const t = useMemo(() => translator(host.locale), [host.locale]);
  const [navigation, setNavigation] = useState<{ index: number; cursors: Array<string | undefined> }>({ index: 0, cursors: [undefined] });
  const [state, setState] = useState<LoadState<CursorPage<SecretMetadata>>>({ loading: true });
  const [attempt, setAttempt] = useState(0);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | SecretStatus>("all");
  const [selected, setSelected] = useState<SecretMetadata>();
  const [dialog, setDialog] = useState<SecretDialog>();
  const [revokeSecret, setRevokeSecret] = useState<SecretMetadata>();

  useEffect(() => {
    const controller = new AbortController();
    setState((current) => ({ ...current, loading: true, error: undefined }));
    listSecrets(host, scope, navigation.cursors[navigation.index], controller.signal).then(
      (value) => setState({ loading: false, value }),
      (error: unknown) => { if (!controller.signal.aborted) setState((current) => ({ ...current, loading: false, error: asFailure(error) })); },
    );
    return () => controller.abort();
  }, [host, scope, navigation.index, navigation.cursors, attempt]);

  const filtered = useMemo(() => {
    const needle = search.trim().toLocaleLowerCase(t.locale);
    return (state.value?.items ?? []).filter((item) => (status === "all" || item.status === status) &&
      (needle === "" || item.name.toLocaleLowerCase(t.locale).includes(needle) || item.kind.toLocaleLowerCase(t.locale).includes(needle)));
  }, [search, state.value?.items, status, t.locale]);
  const counts = useMemo(() => ({
    total: state.value?.items.length ?? 0,
    active: state.value?.items.filter((item) => item.status === "active").length ?? 0,
    revoked: state.value?.items.filter((item) => item.status === "revoked").length ?? 0,
  }), [state.value?.items]);
  const columns = useMemo<Array<ColumnDef<SecretMetadata>>>(() => [
    { id: "name", header: t.text("name"), cell: ({ row }) => <span className="ps-primary-cell"><strong>{row.original.name}</strong><small>{row.original.secretId}</small></span> },
    { id: "kind", header: t.text("kind"), cell: ({ row }) => <code>{row.original.kind}</code> },
    { id: "status", header: t.text("status"), cell: ({ row }) => <StatusBadge status={row.original.status} t={t} /> },
    { id: "version", header: t.text("version"), cell: ({ row }) => `v${row.original.version}` },
    { id: "rotated", header: t.text("rotated"), cell: ({ row }) => <time dateTime={row.original.lastRotatedAt}>{t.dateTime(row.original.lastRotatedAt)}</time> },
    { id: "open", header: "", cell: () => <ChevronRight aria-hidden="true" size={17} /> },
  ], [t]);
  const table = useReactTable({ data: filtered, columns, getCoreRowModel: getCoreRowModel() });

  function refresh() { setAttempt((value) => value + 1); }
  function mutationComplete(value?: SecretMetadata) {
    if (value && selected?.secretId === value.secretId) setSelected(value);
    setDialog(undefined);
    refresh();
  }
  function next() {
    const cursor = state.value?.nextCursor;
    if (!cursor) return;
    setNavigation((current) => {
      const index = current.index + 1;
      const cursors = current.cursors.slice(0, index);
      cursors[index] = cursor;
      return { index, cursors };
    });
  }

  return <main className="ps-page">
    <header className="ps-page-header">
      <div><p className="ps-eyebrow">{t.text("eyebrow")}</p><h1>{t.text(scope === "own" ? "ownTitle" : "tenantTitle")}</h1><p>{t.text(scope === "own" ? "ownDescription" : "tenantDescription")}</p></div>
      <Button variant="primary" onClick={() => setDialog("create")}><Plus aria-hidden="true" size={16} />{t.text("addSecret")}</Button>
    </header>

    <section className="ps-boundary"><ShieldCheck aria-hidden="true" size={20} /><div><strong>{t.text(scope === "own" ? "ownBoundaryTitle" : "tenantBoundaryTitle")}</strong><span>{t.text(scope === "own" ? "ownBoundaryDescription" : "tenantBoundaryDescription")}</span></div></section>

    <section className="ps-summary" aria-label={t.text("status")}>
      <SummaryFact label={t.text("totalSecrets")} value={counts.total} icon={<KeyRound aria-hidden="true" size={18} />} />
      <SummaryFact label={t.text("activeSecrets")} value={counts.active} tone="success" />
      <SummaryFact label={t.text("revokedSecrets")} value={counts.revoked} tone="danger" />
    </section>

    <section className="ps-workspace">
      <div className="ps-toolbar">
        <label className="ps-search"><span className="ps-sr-only">{t.text("search")}</span><Search aria-hidden="true" size={16} /><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t.text("searchPlaceholder")} /></label>
        <Select aria-label={t.text("status")} value={status} onChange={(event) => setStatus(event.target.value as "all" | SecretStatus)}>
          <SelectOption value="all">{t.text("allStatuses")}</SelectOption><SelectOption value="active">{t.text("active")}</SelectOption><SelectOption value="revoked">{t.text("revoked")}</SelectOption>
        </Select>
      </div>
      <div className="ps-table-boundary" aria-busy={state.loading}>
        <table className="ps-table"><thead>{table.getHeaderGroups().map((group) => <tr key={group.id}>{group.headers.map((header) => <th key={header.id}>{flexRender(header.column.columnDef.header, header.getContext())}</th>)}</tr>)}</thead>
          <tbody>
            {state.loading && !state.value ? <StateRow columns={columns.length} text={t.text("loading")} /> : null}
            {!state.loading && state.error && !state.value ? <StateRow columns={columns.length} text={t.text("loadFailed")} action={t.text("retry")} onAction={refresh} /> : null}
            {!state.loading && !state.error && filtered.length === 0 ? <StateRow columns={columns.length} text={t.text("empty")} /> : null}
            {table.getRowModel().rows.map((row) => <tr key={row.id} tabIndex={0} onClick={() => setSelected(row.original)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelected(row.original); } }}>{row.getVisibleCells().map((cell) => <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}</tr>)}
          </tbody></table>
      </div>
      <div className="ps-pagination"><span>{t.text("page", { page: navigation.index + 1 })}</span><div><Button disabled={navigation.index === 0 || state.loading} onClick={() => setNavigation((current) => ({ ...current, index: current.index - 1 }))}>{t.text("previous")}</Button><Button disabled={!state.value?.nextCursor || state.loading} onClick={next}>{t.text("next")}</Button></div></div>
    </section>

    <SecretDrawer value={selected} host={host} scope={scope} t={t} onClose={() => setSelected(undefined)} onRotate={() => setDialog("rotate")} onGrant={() => setDialog("grant")} onRevoke={() => selected && setRevokeSecret(selected)} />
    <CreateDialog open={dialog === "create"} host={host} scope={scope} t={t} onOpenChange={(open) => { if (!open) setDialog(undefined); }} onComplete={mutationComplete} />
    <RotateDialog target={dialog === "rotate" ? selected : undefined} host={host} scope={scope} t={t} onOpenChange={(open) => { if (!open) setDialog(undefined); }} onComplete={mutationComplete} />
    <GrantDialog target={dialog === "grant" ? selected : undefined} host={host} scope={scope} t={t} onOpenChange={(open) => { if (!open) setDialog(undefined); }} onComplete={() => { setDialog(undefined); refresh(); }} />
    <RevokeSecretDialog target={revokeSecret} host={host} scope={scope} t={t} onOpenChange={(open) => { if (!open) setRevokeSecret(undefined); }} onComplete={(value) => { setRevokeSecret(undefined); setSelected(value); refresh(); }} />
  </main>;
}

function SecretDrawer({ value, host, scope, t, onClose, onRotate, onGrant, onRevoke }: { value?: SecretMetadata; host: PraxisSecretHost; scope: SecretScope; t: Translator; onClose(): void; onRotate(): void; onGrant(): void; onRevoke(): void }) {
  return <Dialog open={Boolean(value)} onOpenChange={(open) => { if (!open) onClose(); }}>{value ? <DialogContent kind="drawer" title={value.name} description={t.text("detailsDescription")} closeLabel={t.text("close")}>
    <div className="ps-detail-actions"><Button onClick={onRotate} disabled={value.status !== "active"}><RotateCw aria-hidden="true" size={15} />{t.text("rotate")}</Button><Button variant="danger" onClick={onRevoke} disabled={value.status !== "active"}><Trash2 aria-hidden="true" size={15} />{t.text("revokeSecret")}</Button></div>
    <div className="ps-security-note"><LockKeyhole aria-hidden="true" size={17} /><span>{t.text("securityNote")}</span></div>
    <DetailGrid values={[[t.text("secretId"), value.secretId], [t.text("kind"), value.kind], [t.text("status"), t.text(value.status)], [t.text("version"), `v${value.version}`], [t.text("created"), t.dateTime(value.createdAt)], [t.text("updated"), t.dateTime(value.updatedAt)], [t.text("rotated"), t.dateTime(value.lastRotatedAt)]]} />
    <GrantPanel secret={value} host={host} scope={scope} t={t} onIssue={onGrant} />
  </DialogContent> : null}</Dialog>;
}

function GrantPanel({ secret, host, scope, t, onIssue }: { secret: SecretMetadata; host: PraxisSecretHost; scope: SecretScope; t: Translator; onIssue(): void }) {
  const [state, setState] = useState<LoadState<CursorPage<UseGrant>>>({ loading: true });
  const [attempt, setAttempt] = useState(0);
  const [revoke, setRevoke] = useState<UseGrant>();
  useEffect(() => {
    const controller = new AbortController();
    setState((current) => ({ ...current, loading: true, error: undefined }));
    listUseGrants(host, scope, secret.secretId, undefined, controller.signal).then((value) => setState({ loading: false, value }), (error: unknown) => { if (!controller.signal.aborted) setState({ loading: false, error: asFailure(error) }); });
    return () => controller.abort();
  }, [host, scope, secret.secretId, attempt]);
  return <section className="ps-grants"><div className="ps-section-heading"><div><h2>{t.text("grants")}</h2><span>{state.value?.items.length ?? 0}</span></div><Button variant="primary" onClick={onIssue} disabled={secret.status !== "active"}><Plus aria-hidden="true" size={15} />{t.text("issueGrant")}</Button></div>
    {state.loading && !state.value ? <p className="ps-state">{t.text("loading")}</p> : null}
    {state.error && !state.value ? <p className="ps-state">{t.text("grantLoadFailed")} <Button variant="ghost" onClick={() => setAttempt((value) => value + 1)}>{t.text("retry")}</Button></p> : null}
    {!state.loading && state.value?.items.length === 0 ? <p className="ps-state">{t.text("noGrants")}</p> : null}
    <div className="ps-grant-list">{state.value?.items.map((grant) => <article key={grant.grantId} className="ps-grant-card"><div><strong>{grant.routeKey}</strong><Badge tone={grantTone(grant.status)}>{t.text(grant.status)}</Badge></div><dl><dt>{t.text("connection")}</dt><dd>{grant.connectionKey}</dd><dt>{t.text("expires")}</dt><dd>{t.dateTime(grant.expiresAt)}</dd></dl><Button variant="ghost" disabled={grant.status === "revoked" || grant.status === "expired"} onClick={() => setRevoke(grant)}>{t.text("revokeGrant")}</Button></article>)}</div>
    <RevokeGrantDialog target={revoke} host={host} scope={scope} t={t} onOpenChange={(open) => { if (!open) setRevoke(undefined); }} onComplete={() => { setRevoke(undefined); setAttempt((value) => value + 1); }} />
  </section>;
}

function CreateDialog({ open, host, scope, t, onOpenChange, onComplete }: { open: boolean; host: PraxisSecretHost; scope: SecretScope; t: Translator; onOpenChange(open: boolean): void; onComplete(value: SecretMetadata): void }) {
  const [name, setName] = useState(""); const [kind, setKind] = useState("provider_api_key"); const [secretValue, setSecretValue] = useState("");
  const mutation = useMutation();
  useEffect(() => { if (!open) { setName(""); setKind("provider_api_key"); setSecretValue(""); mutation.reset(); } }, [open]);
  async function submit(event: React.FormEvent) { event.preventDefault(); if (!validName(name) || !validValue(secretValue)) { mutation.markInvalid(); return; } await mutation.run(() => createSecret(host, scope, { name, kind, secretValue }), onComplete); setSecretValue(""); }
  return <Dialog open={open} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}><DialogContent title={t.text("createTitle")} description={t.text("createDescription")} closeLabel={t.text("close")}><form className="ps-form" onSubmit={submit}><Field label={t.text("name")}><Input value={name} onChange={(event) => setName(event.target.value)} maxLength={160} required autoFocus /></Field><Field label={t.text("kind")}><Select value={kind} onChange={(event) => setKind(event.target.value)}><SelectOption value="provider_api_key">provider_api_key</SelectOption><SelectOption value="bearer_token">bearer_token</SelectOption><SelectOption value="generic_credential">generic_credential</SelectOption></Select></Field><SecretValueField value={secretValue} setValue={setSecretValue} t={t} /> <MutationError mutation={mutation} t={t} /><FormActions mutation={mutation} t={t} submit={t.text("save")} onCancel={() => onOpenChange(false)} /></form></DialogContent></Dialog>;
}

function RotateDialog({ target, host, scope, t, onOpenChange, onComplete }: { target?: SecretMetadata; host: PraxisSecretHost; scope: SecretScope; t: Translator; onOpenChange(open: boolean): void; onComplete(value: SecretMetadata): void }) {
  const [secretValue, setSecretValue] = useState(""); const mutation = useMutation();
  useEffect(() => { if (!target) { setSecretValue(""); mutation.reset(); } }, [target]);
  async function submit(event: React.FormEvent) { event.preventDefault(); if (!target || !validValue(secretValue)) { mutation.markInvalid(); return; } await mutation.run(() => rotateSecret(host, scope, { secretId: target.secretId, expectedVersion: target.version, secretValue }), onComplete); setSecretValue(""); }
  return <Dialog open={Boolean(target)} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}>{target ? <DialogContent title={t.text("rotateTitle")} description={t.text("rotateDescription")} closeLabel={t.text("close")}><form className="ps-form" onSubmit={submit}><SecretValueField value={secretValue} setValue={setSecretValue} t={t} autoFocus /><MutationError mutation={mutation} t={t} /><FormActions mutation={mutation} t={t} submit={t.text("confirmRotate")} onCancel={() => onOpenChange(false)} /></form></DialogContent> : null}</Dialog>;
}

function GrantDialog({ target, host, scope, t, onOpenChange, onComplete }: { target?: SecretMetadata; host: PraxisSecretHost; scope: SecretScope; t: Translator; onOpenChange(open: boolean): void; onComplete(): void }) {
  const [fields, setFields] = useState({ routeKey: "", routeRevision: "", connectionKey: "", connectionRevision: "", expiresInSeconds: 3600 }); const mutation = useMutation();
  useEffect(() => { if (!target) { setFields({ routeKey: "", routeRevision: "", connectionKey: "", connectionRevision: "", expiresInSeconds: 3600 }); mutation.reset(); } }, [target]);
  function update(name: string, value: string | number) { setFields((current) => ({ ...current, [name]: value })); }
  async function submit(event: React.FormEvent) { event.preventDefault(); if (!target || ![fields.routeKey, fields.routeRevision, fields.connectionKey, fields.connectionRevision].every(validIdentifier)) { mutation.markInvalid(); return; } await mutation.run(() => issueUseGrant(host, scope, { secretId: target.secretId, ...fields }), onComplete); }
  return <Dialog open={Boolean(target)} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}>{target ? <DialogContent title={t.text("grantTitle")} description={t.text("grantDescription")} closeLabel={t.text("close")}><form className="ps-form ps-form-grid" onSubmit={submit}><Field label={t.text("routeKey")}><Input value={fields.routeKey} onChange={(event) => update("routeKey", event.target.value)} required autoFocus /></Field><Field label={t.text("routeRevision")}><Input value={fields.routeRevision} onChange={(event) => update("routeRevision", event.target.value)} required /></Field><Field label={t.text("connectionKey")}><Input value={fields.connectionKey} onChange={(event) => update("connectionKey", event.target.value)} required /></Field><Field label={t.text("connectionRevision")}><Input value={fields.connectionRevision} onChange={(event) => update("connectionRevision", event.target.value)} required /></Field><Field label={t.text("ttl")}><Select value={fields.expiresInSeconds} onChange={(event) => update("expiresInSeconds", Number(event.target.value))}><SelectOption value={3600}>{t.text("oneHour")}</SelectOption><SelectOption value={21600}>{t.text("sixHours")}</SelectOption><SelectOption value={86400}>{t.text("oneDay")}</SelectOption><SelectOption value={604800}>{t.text("sevenDays")}</SelectOption></Select></Field><MutationError mutation={mutation} t={t} /><FormActions mutation={mutation} t={t} submit={t.text("confirmGrant")} onCancel={() => onOpenChange(false)} /></form></DialogContent> : null}</Dialog>;
}

function RevokeSecretDialog({ target, host, scope, t, onOpenChange, onComplete }: { target?: SecretMetadata; host: PraxisSecretHost; scope: SecretScope; t: Translator; onOpenChange(open: boolean): void; onComplete(value: SecretMetadata): void }) {
  return <ReasonDialog open={Boolean(target)} title={t.text("revokeSecretTitle")} description={t.text("revokeSecretDescription")} clientAction={(reason) => target ? revokeSecret(host, scope, { secretId: target.secretId, expectedVersion: target.version, reason }) : Promise.reject()} t={t} onOpenChange={onOpenChange} onComplete={onComplete} />;
}

function RevokeGrantDialog({ target, host, scope, t, onOpenChange, onComplete }: { target?: UseGrant; host: PraxisSecretHost; scope: SecretScope; t: Translator; onOpenChange(open: boolean): void; onComplete(): void }) {
  return <ReasonDialog open={Boolean(target)} title={t.text("revokeGrantTitle")} description={t.text("revokeGrantDescription")} clientAction={(reason) => target ? revokeUseGrant(host, scope, { secretId: target.secretId, grantId: target.grantId, expectedRevision: target.revision, reason }) : Promise.reject()} t={t} onOpenChange={onOpenChange} onComplete={onComplete} />;
}

function ReasonDialog<T>({ open, title, description, clientAction, t, onOpenChange, onComplete }: { open: boolean; title: string; description: string; clientAction(reason: string): Promise<T>; t: Translator; onOpenChange(open: boolean): void; onComplete(value: T): void }) {
  const [reason, setReason] = useState(""); const mutation = useMutation();
  useEffect(() => { if (!open) { setReason(""); mutation.reset(); } }, [open]);
  async function submit(event: React.FormEvent) { event.preventDefault(); if (!validName(reason)) { mutation.markInvalid(); return; } await mutation.run(() => clientAction(reason), onComplete); }
  return <AlertDialog open={open} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}><AlertDialogContent title={title} description={description}><form className="ps-form" onSubmit={submit}><Field label={t.text("reason")}><Input value={reason} onChange={(event) => setReason(event.target.value)} placeholder={t.text("reasonPlaceholder")} maxLength={256} required autoFocus /></Field><MutationError mutation={mutation} t={t} /><div className="ps-form-actions"><AlertDialogCancel asChild><Button type="button" disabled={mutation.loading}>{t.text("cancel")}</Button></AlertDialogCancel><Button variant="danger" disabled={mutation.loading}>{mutation.loading ? t.text("working") : t.text("confirmRevoke")}</Button></div></form></AlertDialogContent></AlertDialog>;
}

function useMutation() {
  const [state, setState] = useState<{ loading: boolean; error?: ApiFailure; invalidInput?: boolean }>({ loading: false });
  const mounted = useRef(true); useEffect(() => () => { mounted.current = false; }, []);
  return {
    ...state,
    async run<T>(action: () => Promise<T>, complete: (value: T) => void) { setState({ loading: true }); try { const value = await action(); if (mounted.current) { setState({ loading: false }); complete(value); } } catch (error) { if (mounted.current) setState({ loading: false, error: asFailure(error) }); } },
		markInvalid() { setState({ loading: false, invalidInput: true }); },
    reset() { setState({ loading: false }); },
  };
}

type MutationState = ReturnType<typeof useMutation>;
function MutationError({ mutation, t }: { mutation: MutationState; t: Translator }) { if (mutation.invalidInput) return <p className="ps-form-error" role="alert">{t.text("invalidForm")}</p>; if (!mutation.error) return null; return <p className="ps-form-error" role="alert">{failureText(mutation.error, t)}</p>; }
function FormActions({ mutation, t, submit, onCancel }: { mutation: MutationState; t: Translator; submit: string; onCancel(): void }) { return <div className="ps-form-actions"><Button type="button" onClick={onCancel} disabled={mutation.loading}>{t.text("cancel")}</Button><Button variant="primary" disabled={mutation.loading}>{mutation.loading ? t.text("working") : submit}</Button></div>; }
function Field({ label, children }: { label: string; children: React.ReactNode }) { return <label className="ps-field"><span>{label}</span>{children}</label>; }
function SecretValueField({ value, setValue, t, autoFocus = false }: { value: string; setValue(value: string): void; t: Translator; autoFocus?: boolean }) { return <Field label={t.text("secretValue")}><Input type="password" value={value} onChange={(event) => setValue(event.target.value)} minLength={1} maxLength={49152} required autoFocus={autoFocus} autoComplete="new-password" /><small>{t.text("secretValueHint")}</small></Field>; }
function SummaryFact({ label, value, tone, icon }: { label: string; value: number; tone?: string; icon?: React.ReactNode }) { return <div className={`ps-summary-item ${tone ? `ps-summary-item--${tone}` : ""}`}><span>{icon}{label}</span><strong>{value}</strong></div>; }
function StateRow({ columns, text, action, onAction }: { columns: number; text: string; action?: string; onAction?(): void }) { return <tr><td colSpan={columns}><div className="ps-state">{text}{action && onAction ? <Button variant="ghost" onClick={onAction}>{action}</Button> : null}</div></td></tr>; }
function DetailGrid({ values }: { values: Array<[string, string]> }) { return <dl className="ps-detail-grid">{values.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>; }
function StatusBadge({ status, t }: { status: SecretStatus; t: Translator }) { return <Badge tone={status === "active" ? "success" : "danger"}>{t.text(status)}</Badge>; }
function grantTone(status: UseGrant["status"]): "success" | "warning" | "danger" | "neutral" { if (status === "active") return "success"; if (status === "pending_activation") return "warning"; if (status === "revoked") return "danger"; return "neutral"; }
function validIdentifier(value: string): boolean { return /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/.test(value); }
function validName(value: string): boolean { return value === value.trim() && value.length > 0 && value.length <= 256 && !/[<>\u0000-\u001f\u007f]/.test(value); }
function validValue(value: string): boolean { return value.length > 0 && new TextEncoder().encode(value).length <= (48 << 10); }
function asFailure(value: unknown): ApiFailure { return value instanceof ApiFailure ? value : new ApiFailure(503, "request_failed"); }
function failureText(error: ApiFailure, t: Translator): string { if (error.status === 403) return t.text("forbidden"); if (error.status === 409) return t.text("conflict"); if (error.status === 429) return t.text("rateLimited"); return t.text("mutationFailed"); }
