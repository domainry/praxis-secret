import { Checkbox } from "./components/ui";
import { flexRender, getCoreRowModel, useReactTable, type ColumnDef } from "@tanstack/react-table";
import { KeyRound, LockKeyhole, Plus, RotateCw, Search, ShieldCheck, Trash2 } from "lucide-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ApiFailure,
  createSecret,
  issueUseGrant,
  listSecrets,
  allGrants,
  revokeSecret,
  revokeUseGrant,
  rotateSecret,
  type CursorPage,
  type SecretMetadata,
  type SecretStatus,
  type UseGrant,
} from "./project-client";
import { AlertDialog, AlertDialogCancel, AlertDialogContent, Badge, Button, Dialog, DialogContent, Input, InspectorPane, RowActions, Select, SelectOption } from "./components/ui";
import type { PraxisSecretHost, SecretScope } from "./contracts";
import { translator, type Translator } from "./i18n";

type LoadState<T> = { loading: boolean; value?: T; error?: ApiFailure };
type SecretDialog = "create" | "rotate" | "grant" | undefined;

export function SecretPage({ host, scope }: { host: PraxisSecretHost; scope: SecretScope }) {
  const t = useMemo(() => translator(host.locale), [host.locale]);
  const [navigation, setNavigation] = useState<{ index: number; cursors: Array<string | undefined> }>({ index: 0, cursors: [undefined] });
  const [pageSize, setPageSize] = useState(20);
  const [state, setState] = useState<LoadState<CursorPage<SecretMetadata>>>({ loading: true });
  const [attempt, setAttempt] = useState(0);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | SecretStatus>("all");
  const [selected, setSelected] = useState<SecretMetadata>();
  const [dialog, setDialog] = useState<SecretDialog>();
  const [actionTarget, setActionTarget] = useState<SecretMetadata>();
  const [revokeSecret, setRevokeSecret] = useState<SecretMetadata>();

  useEffect(() => {
    const controller = new AbortController();
    setState((current) => ({ ...current, loading: true, error: undefined }));
    listSecrets(host, scope, navigation.cursors[navigation.index], controller.signal, pageSize).then(
      (value) => setState({ loading: false, value }),
      (error: unknown) => { if (!controller.signal.aborted) setState((current) => ({ ...current, loading: false, error: asFailure(error) })); },
    );
    return () => controller.abort();
  }, [host, scope, navigation.index, navigation.cursors, pageSize, attempt]);

  const hasFilters = search.trim() !== "" || status !== "all";
  function clearFilters() {
    setSearch("");
    setStatus("all");
  }
  const filtered = useMemo(() => {
    const needle = search.trim().toLocaleLowerCase(t.locale);
    return (state.value?.items ?? []).filter((item) => (status === "all" || item.status === status) &&
      (needle === "" || item.name.toLocaleLowerCase(t.locale).includes(needle) || [item.kind, item.secretId, kindLabel(item.kind, t)].some((text) => text.toLocaleLowerCase(t.locale).includes(needle))));
  }, [search, state.value?.items, status, t.locale]);
  const counts = useMemo(() => ({
    total: state.value?.items.length ?? 0,
    active: state.value?.items.filter((item) => item.status === "active").length ?? 0,
    revoked: state.value?.items.filter((item) => item.status === "revoked").length ?? 0,
  }), [state.value?.items]);
  const columns = useMemo<Array<ColumnDef<SecretMetadata>>>(() => [
    { id: "name", header: t.text("name"), cell: ({ row }) => <span className="ps-primary-cell"><strong>{row.original.name}</strong></span> },
    {id:"impact",header:t.locale==="zh-CN"?"使用位置":"Consumers and grants",cell:({row})=><ImpactCell item={row.original} t={t}/>},
    { id: "kind", header: t.text("kind"), cell: ({ row }) => kindLabel(row.original.kind, t) },
    { id: "status", header: t.text("status"), cell: ({ row }) => <StatusBadge status={row.original.status} t={t} /> },
    { id: "rotated", header: t.text("rotated"), cell: ({ row }) => <time dateTime={row.original.lastRotatedAt}>{t.dateTime(row.original.lastRotatedAt)}</time> },
    {
      id: "actions",
      header: t.text("actions"),
      cell: ({ row }) => {
        const item = row.original;
        const inactive = item.status !== "active";
        return <RowActions
          moreLabel={t.text("moreActions")}
          actions={[
            { key: "rotate", label: t.text("rotate"), disabled: inactive, onClick: () => { setActionTarget(item); setDialog("rotate"); } },
            { key: "grant", label: t.text("issueGrant"), disabled: inactive, onClick: () => { setActionTarget(item); setDialog("grant"); } },
            { key: "revoke", label: t.text("revokeSecret"), variant: "danger", disabled: inactive, onClick: () => setRevokeSecret(item) },
          ]}
        />;
      },
    },
  ], [t]);
  const table = useReactTable({ data: filtered, columns, getCoreRowModel: getCoreRowModel() });

  function refresh() { setAttempt((value) => value + 1); }
  function mutationComplete(value?: SecretMetadata) {
    if (value && selected?.secretId === value.secretId) setSelected(value);
    setDialog(undefined);
    setActionTarget(undefined);
    refresh();
  }
  function changePageSize(nextSize: number) {
    setPageSize(nextSize);
    setNavigation({ index: 0, cursors: [undefined] });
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
      <div className="praxis-title">
        <h1>{scope === "own" ? t.text("ownTitle") : host.keyManagement?.title ?? t.text("tenantTitle")}</h1>
        <praxis-tip
          label={t.text(scope === "own" ? "ownTitle" : "tenantTitle")}
          text={[t.text(scope === "own" ? "ownBoundaryTitle" : "tenantBoundaryTitle"), t.text(scope === "own" ? "ownDescription" : "tenantDescription")].filter(Boolean).join("：")}
        />
      </div>
      <Button variant="primary" onClick={() => setDialog("create")}><Plus aria-hidden="true" size={16} />{t.text("addSecret")}</Button>
    </header>
    {scope === "tenant" && host.keyManagement && <div ref={host.keyManagement.tabs} />}

    {state.value && <section className="ps-summary" aria-label={t.text("status")}>
      <SummaryFact label={t.text("totalSecrets")} value={counts.total} icon={<KeyRound aria-hidden="true" size={18} />} />
      <SummaryFact label={t.text("activeSecrets")} value={counts.active} tone="success" />
      <SummaryFact label={t.text("revokedSecrets")} value={counts.revoked} tone="danger" />
    </section>}

    <section className="ps-workspace">
      {state.error && state.value && <div className="ps-error" role="alert">{t.text("loadFailed")} <Button onClick={refresh}>{t.text("retry")}</Button></div>}
      <div className="ps-toolbar">
        <label className="ps-search"><span className="ps-sr-only">{t.text("search")}</span><Search aria-hidden="true" size={16} /><Input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t.text("searchPlaceholder")} /></label>
        <Select aria-label={t.text("status")} value={status} onChange={(event) => setStatus(event.target.value as "all" | SecretStatus)}>
          <SelectOption value="all">{t.text("allStatuses")}</SelectOption><SelectOption value="active">{t.text("active")}</SelectOption><SelectOption value="revoked">{t.text("revoked")}</SelectOption>
        </Select>
        {hasFilters && filtered.length > 0 && <Button variant="ghost" onClick={clearFilters}>{t.text("filterReset")}</Button>}
      </div>
      <div className="ps-table-boundary" data-praxis-records aria-busy={state.loading}>
        <table className="ps-table"><thead>{table.getHeaderGroups().map((group) => <tr key={group.id}>{group.headers.map((header) => <th key={header.id}>{flexRender(header.column.columnDef.header, header.getContext())}</th>)}</tr>)}</thead>
          <tbody>
            {state.loading && !state.value ? <StateRow columns={columns.length} text={t.text("loading")} /> : null}
            {!state.loading && state.error && !state.value ? <StateRow columns={columns.length} text={t.text("loadFailed")} action={t.text("retry")} onAction={refresh} /> : null}
            {!state.loading && !state.error && filtered.length === 0 ? <StateRow columns={columns.length} text={t.text(hasFilters ? "noMatch" : "empty")} action={hasFilters ? t.text("filterReset") : undefined} onAction={hasFilters ? clearFilters : undefined} /> : null}
            {table.getRowModel().rows.map((row) => <tr key={row.id} tabIndex={0} onClick={() => setSelected((current) => (current?.secretId === row.original.secretId ? undefined : row.original))} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelected((current) => (current?.secretId === row.original.secretId ? undefined : row.original)); } }}>{row.getVisibleCells().map((cell) => <td key={cell.id} data-label={typeof cell.column.columnDef.header === "string" ? cell.column.columnDef.header : undefined}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}</tr>)}
          </tbody></table>
      </div>
      {((state.value?.items.length ?? 0) > 0 || navigation.index > 0) && <footer className="ps-pagination"><span>{t.text("page", { page: navigation.index + 1 })}</span><div className="ps-pagination__controls"><label><span>{t.text("rowsPerPage")}</span><Select aria-label={t.text("rowsPerPage")} value={String(pageSize)} onChange={(event) => changePageSize(Number(event.target.value))}><SelectOption value="10">10</SelectOption><SelectOption value="20">20</SelectOption><SelectOption value="50">50</SelectOption><SelectOption value="100">100</SelectOption></Select></label><Button disabled={navigation.index === 0 || state.loading} onClick={() => setNavigation((current) => ({ ...current, index: current.index - 1 }))}>{t.text("previous")}</Button><Button disabled={!state.value?.nextCursor || state.loading} onClick={next}>{t.text("next")}</Button></div></footer>}
    </section>

    <SecretDrawer value={selected} host={host} scope={scope} t={t} onClose={() => setSelected(undefined)} onRotate={() => { setActionTarget(selected); setDialog("rotate"); }} onGrant={() => { setActionTarget(selected); setDialog("grant"); }} onRevoke={() => selected && setRevokeSecret(selected)} />
    <CreateDialog open={dialog === "create"} host={host} scope={scope} t={t} onOpenChange={(open) => { if (!open) setDialog(undefined); }} onComplete={mutationComplete} />
    <RotateDialog target={dialog === "rotate" ? (actionTarget ?? selected) : undefined} host={host} scope={scope} t={t} onOpenChange={(open) => { if (!open) { setDialog(undefined); setActionTarget(undefined); } }} onComplete={mutationComplete} />
    <GrantDialog target={dialog === "grant" ? (actionTarget ?? selected) : undefined} host={host} scope={scope} t={t} onOpenChange={(open) => { if (!open) { setDialog(undefined); setActionTarget(undefined); } }} onComplete={() => { setDialog(undefined); setActionTarget(undefined); refresh(); }} />
    <RevokeSecretDialog target={revokeSecret} host={host} scope={scope} t={t} onOpenChange={(open) => { if (!open) setRevokeSecret(undefined); }} onComplete={(value) => { setRevokeSecret(undefined); if (selected?.secretId === value.secretId) setSelected(value); refresh(); }} />
  </main>;
}

function SecretDrawer({ value, host, scope, t, onClose, onRotate, onGrant, onRevoke }: { value?: SecretMetadata; host: PraxisSecretHost; scope: SecretScope; t: Translator; onClose(): void; onRotate(): void; onGrant(): void; onRevoke(): void }) {
  return <InspectorPane open={Boolean(value)} title={value?.name ?? ""} description={t.text("detailsDescription")} collapseLabel={t.text("collapse")} onClose={onClose}>
    {value ? <>
      <div className="ps-detail-actions"><Button onClick={onRotate} disabled={value.status !== "active"}><RotateCw aria-hidden="true" size={15} />{t.text("rotate")}</Button><Button variant="danger" onClick={onRevoke} disabled={value.status !== "active"}><Trash2 aria-hidden="true" size={15} />{t.text("revokeSecret")}</Button></div>
      <div className="ps-security-note"><LockKeyhole aria-hidden="true" size={17} /><span>{t.text("securityNote")}</span></div>
      <DetailGrid values={[[t.text("kind"), kindLabel(value.kind, t)], [t.text("status"), t.text(value.status)], [t.text("created"), t.dateTime(value.createdAt)], [t.text("updated"), t.dateTime(value.updatedAt)], [t.text("rotated"), t.dateTime(value.lastRotatedAt)]]} />
      <details>
        <summary style={{cursor:"pointer"}}>{t.locale==="zh-CN"?"技术详情":t.locale==="ja-JP"?"技術情報":"Technical details"}</summary>
        <DetailGrid values={[[t.text("secretId"), value.secretId], [t.text("version"), "v"+value.version]]} />
      </details>
      <GrantPanel secret={value} host={host} scope={scope} t={t} onIssue={onGrant} />
    </> : null}
  </InspectorPane>;
}

function GrantPanel({ secret, host, scope, t, onIssue }: { secret: SecretMetadata; host: PraxisSecretHost; scope: SecretScope; t: Translator; onIssue(): void }) {
  const [state, setState] = useState<LoadState<CursorPage<UseGrant>>>({ loading: true });
  const [attempt, setAttempt] = useState(0);
  const [revoke, setRevoke] = useState<UseGrant>();
  useEffect(() => {
    const controller = new AbortController();
    setState((current) => ({ ...current, loading: true, error: undefined }));
    allGrants(host,scope,secret.secretId,controller.signal).then((value) => setState({ loading: false, value }), (error: unknown) => { if (!controller.signal.aborted) setState({ loading: false, error: asFailure(error) }); });
    return () => controller.abort();
  }, [host, scope, secret.secretId, attempt]);
  return <section className="ps-grants"><div className="ps-section-heading"><div><h2>{t.text("grants")}</h2><span>{state.value?.items.length ?? 0}</span></div><Button variant="primary" onClick={onIssue} disabled={secret.status !== "active"}><Plus aria-hidden="true" size={15} />{t.text("issueGrant")}</Button></div>
    {state.loading && !state.value ? <p className="ps-state">{t.text("loading")}</p> : null}
    {state.error && !state.value ? <p className="ps-state">{t.text("grantLoadFailed")} <Button variant="ghost" onClick={() => setAttempt((value) => value + 1)}>{t.text("retry")}</Button></p> : null}
    {!state.loading && state.value?.items.length === 0 ? <p className="ps-state">{t.text("noGrants")}</p> : null}
    <div className="ps-grant-list">{state.value?.items.map((grant) => {
      const msLeft = Date.parse(grant.expiresAt) - Date.now();
      const managed = grant.autoRenew && grant.status !== "revoked";
      const expiringSoon = !managed && grant.status !== "revoked" && Number.isFinite(msLeft) && msLeft > 0 && msLeft <= 6 * 3600 * 1000;
      return <article key={grant.grantId} className="ps-grant-card"><div><strong>{grant.routeKey}</strong> <ConsumerLink purpose={grant.purpose} connection={grant.connectionKey}/>
        {managed && grant.renewalFailed ? <p role="alert">{t.text("renewalFailed")}</p> : null}<div style={{ display: "flex", gap: "6px", alignItems: "center" }}>{expiringSoon ? <Badge tone="warning">{t.text("expiresSoon")}</Badge> : null}{managed && <Badge tone="neutral">{t.text("managedRenewal")}</Badge>}
        <Badge tone={grantTone(grant.status)}>{managed && !grant.renewalFailed && grant.status === "expired" ? t.text("awaitingRenewal") : t.text(grant.status)}</Badge></div></div><dl><dt>{t.text("connection")}</dt><dd>{grant.connectionKey}</dd><dt>{t.text("expires")}</dt><dd>{t.dateTime(grant.expiresAt)}</dd></dl><Button variant="ghost" disabled={grant.status === "revoked" || (!managed && grant.status === "expired")} onClick={() => setRevoke(grant)}>{t.text("revokeGrant")}</Button></article>;
    })}</div>
    <RevokeGrantDialog target={revoke} host={host} scope={scope} t={t} onOpenChange={(open) => { if (!open) setRevoke(undefined); }} onComplete={() => { setRevoke(undefined); setAttempt((value) => value + 1); }} />
  </section>;
}

function CreateDialog({ open, host, scope, t, onOpenChange, onComplete }: { open: boolean; host: PraxisSecretHost; scope: SecretScope; t: Translator; onOpenChange(open: boolean): void; onComplete(value: SecretMetadata): void }) {
  const [name, setName] = useState(""); const [kind, setKind] = useState("provider_api_key"); const [secretValue, setSecretValue] = useState("");
  const mutation = useMutation();
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; value?: string }>({});
  useEffect(() => { if (!open) { setName(""); setKind("provider_api_key"); setSecretValue(""); setFieldErrors({}); mutation.reset(); } }, [open]);
  async function submit(event: React.FormEvent) { event.preventDefault(); const next: { name?: string; value?: string } = {}; if (!validName(name)) next.name = t.text("invalidSecretName"); if (!validValue(secretValue)) next.value = t.text("invalidSecretValue"); setFieldErrors(next); if (next.name || next.value) { mutation.markInvalid(); return; } await mutation.run(() => createSecret(host, scope, { name, kind, secretValue }), onComplete); setSecretValue(""); }
  return <Dialog open={open} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}><DialogContent title={t.text("createTitle")} description={t.text("createDescription")} closeLabel={t.text("close")}><form className="ps-form" noValidate onSubmit={submit}><Field label={t.text("name")} error={fieldErrors.name}><Input value={name} onChange={(event) => setName(event.target.value)} maxLength={160} autoFocus /></Field><Field label={t.text("kind")}><Select value={kind} onChange={(event) => setKind(event.target.value)}><SelectOption value="provider_api_key">{kindLabel("provider_api_key", t)}</SelectOption><SelectOption value="bearer_token">{kindLabel("bearer_token", t)}</SelectOption><SelectOption value="generic_credential">{kindLabel("generic_credential", t)}</SelectOption></Select></Field><SecretValueField value={secretValue} setValue={setSecretValue} t={t} error={fieldErrors.value} /> <MutationError mutation={mutation} t={t} /><FormActions mutation={mutation} t={t} submit={t.text("save")} onCancel={() => onOpenChange(false)} /></form></DialogContent></Dialog>;
}

function RotateDialog({target,host,scope,t,onOpenChange,onComplete}:{target?:SecretMetadata;host:PraxisSecretHost;scope:SecretScope;t:Translator;onOpenChange(open:boolean):void;onComplete(value:SecretMetadata):void}){
 return target?<Rotation key={target.secretId} target={target} host={host} scope={scope} t={t} cancel={()=>onOpenChange(false)} complete={onComplete}/>:null
}

function Rotation({target,host,scope,t,cancel,complete}:{target:SecretMetadata;host:PraxisSecretHost;scope:SecretScope;t:Translator;cancel():void;complete(value:SecretMetadata):void}){
 const [value,setValue]=useState("")
 const [review,setReview]=useState<UseGrant[]>()
 const [failure,setFailure]=useState(false)
 const [attempt,retry]=useState(0)
 const [approved,approve]=useState(false)
 const [saved,setSaved]=useState<SecretMetadata>()
 const [results,report]=useState<string[]>([])
 const [checking,setChecking]=useState(false)
 const mutation=useMutation()
 const lifetime=useRef<AbortController|undefined>(undefined)
 useEffect(()=>{
 const ctrl=new AbortController()
 lifetime.current=ctrl
 setFailure(false)
 void allGrants(host,scope,target.secretId,ctrl.signal).then(page=>{
 if(!ctrl.signal.aborted)setReview(page.items.filter(g=>g.status!=="revoked"&&g.secretVersion===target.version&&(g.autoRenew||g.status!=="expired")))
 }).catch(()=>{if(!ctrl.signal.aborted)setFailure(true)})
 return ()=>ctrl.abort()
 },[host,scope,target,attempt])
 const managed=review?.filter(g=>g.autoRenew)??[]
 const zh=t.locale==="zh-CN"
 async function check(updated:SecretMetadata){
 const signal=lifetime.current!.signal
 setChecking(true);report([])
 try{
 const grants=(await allGrants(host,scope,updated.secretId,signal)).items
 const list:string[]=[]
 for(const grant of managed){
 signal.throwIfAborted()
 const current=grants.find(g=>g.grantId===grant.grantId)
 if(!current||current.secretVersion!==updated.version||current.status==="revoked"){
 list.push(grant.connectionKey+(zh?" · 授权已变化，请重新检查绑定。":" · Grant changed. Check the binding."))
 continue
 }
 if(!["git_discovery","model_discovery"].includes(grant.purpose)){
 list.push(grant.routeKey+" · "+grant.routeRevision+(zh?" · 已核对授权版本，未执行工作区或推理请求。":" · Grant version checked. No workspace or inference request sent."))
 continue
 }
 try{
 if(!host.verifyRotation)throw Error("permission")
 await host.verifyRotation(grant.purpose==="git_discovery"?"git":"model",grant.connectionKey,updated.secretId,grant.grantId,signal)
 list.push(grant.connectionKey+(zh?" · 已通过上游连接验证":" · Upstream verified"))
 }catch(e){
 const cause=e instanceof Error?e.message:""
 list.push(grant.connectionKey+" · "+(zh?(cause==="permission"?"缺少连接管理权限，请联系管理员验证。":cause==="changed"?"连接已停用或绑定变化，请检查关联。":"验证失败。检查上游访问权限，用有效凭据再次轮换后重新验证。"):"Verification failed. Check binding and permissions, then rotate with a valid credential and retry."))
 }
 report([...list])
 }
 report(list)
 }catch{if(!signal.aborted)report([zh?"授权回读失败，请重新检查。":"Grant lookup failed. Retry verification."])}
 finally{if(!signal.aborted)setChecking(false)}
 }
 function close(){if(mutation.loading)return;saved?complete(saved):cancel()}
 async function submit(event:React.FormEvent){
 event.preventDefault()
 if(!review||mutation.loading||saved||managed.length>512||review.length&&!approved||!validValue(value)){mutation.markInvalid();return}
 await mutation.run(()=>rotateSecret(host,scope,{secretId:target.secretId,secretValue:value,expectedVersion:target.version,renewManaged:managed.map(g=>g.grantId).sort()}),updated=>{
 setSaved(updated)
 if(managed.length)void check(updated)
 })
 setValue("")
 }
 return <Dialog open onOpenChange={open=>{if(!open)close()}}><DialogContent title={t.text("rotateTitle")} description={t.text("rotateDescription")} closeLabel={t.text("close")}>
 {!review?(failure?<p role="alert">{t.text("grantLoadFailed")} <Button onClick={()=>retry(n=>n+1)}>{t.text("retry")}</Button></p>:<p>{t.text("loading")}</p>):<>
 <strong>{target.name} · {review.length} {zh?"项授权受影响":"affected grants"}</strong>
 <div style={{maxHeight:"25vh",overflow:"auto",overflowWrap:"anywhere"}}>{review.map(g=><p key={g.grantId}><ConsumerLink purpose={g.purpose} connection={g.connectionKey}/> · {g.routeKey} · {g.routeRevision} · {g.autoRenew?(zh?"托管":"Managed"):(zh?"手动，需重新签发":"Manual, reissue required")}</p>)}</div>
 {saved?<><p role="status">{zh?"已更新密钥版本":"Secret updated"} {saved.version} {checking&&t.text("loading")}</p>
 <div style={{maxHeight:"24vh",overflow:"auto"}}>{results.map((message,i)=><p key={i}>{message}</p>)}</div>
 <div className="ps-form-actions">
   <Button type="button" onClick={close}>{t.text("close")}</Button>
   {managed.length > 0 && <Button type="button" variant="primary" disabled={checking} onClick={() => void check(saved)}>{zh ? "重新验证" : "Verify again"}</Button>}
 </div></>:<form className="ps-form" onSubmit={submit}>
 {review.length>0&&<label><Checkbox checked={approved} onChange={e=>approve(e.target.checked)}/>{zh?"确认影响范围，延续以上托管授权。手动授权将失效，需重新签发并更新绑定。":"Confirm scope and carry managed grants forward. Reissue and rebind manual grants."}</label>}
 {managed.length>512&&<p role="alert">{zh?"托管授权超过 512 项，请先清理不再使用的授权。":"Remove unused grants before rotating more than 512."}</p>}
 <SecretValueField value={value} setValue={setValue} t={t} autoFocus/>
 <MutationError mutation={mutation} t={t}/>
 <div className="ps-form-actions"><Button type="button" disabled={mutation.loading} onClick={close}>{t.text("cancel")}</Button><Button variant="primary" type="submit" disabled={mutation.loading||managed.length>512||!!review.length&&!approved}>{t.text("confirmRotate")}</Button></div>
 </form>}
 </>}
 </DialogContent></Dialog>
}

function GrantDialog({ target, host, scope, t, onOpenChange, onComplete }: { target?: SecretMetadata; host: PraxisSecretHost; scope: SecretScope; t: Translator; onOpenChange(open: boolean): void; onComplete(): void }) {
  const [fields, setFields] = useState({ routeKey: "", routeRevision: "", connectionKey: "", connectionRevision: "", expiresInSeconds: 86400 });
  const [fieldErrors, setFieldErrors] = useState<{ routeKey?: string; connectionKey?: string; routeRevision?: string; connectionRevision?: string }>({});
  const mutation = useMutation();
  useEffect(() => { if (!target) { setFields({ routeKey: "", routeRevision: "", connectionKey: "", connectionRevision: "", expiresInSeconds: 86400 }); setFieldErrors({}); mutation.reset(); } }, [target]);
  function update(name: string, value: string | number) { setFieldErrors((cur) => ({ ...cur, [name]: undefined })); setFields((current) => ({ ...current, [name]: value })); }
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const zh = t.locale === "zh-CN";
    const next: { routeKey?: string; connectionKey?: string; routeRevision?: string; connectionRevision?: string } = {};
    if (!validIdentifier(fields.routeKey)) next.routeKey = zh ? "请选择或输入有效的模型调用名称。" : "Select or enter a valid route key.";
    if (!validIdentifier(fields.connectionKey)) next.connectionKey = zh ? "请选择或输入有效的供应商连接。" : "Select or enter a valid connection key.";
    if (!validIdentifier(fields.routeRevision)) next.routeRevision = zh ? "请填写有效的路由版本。" : "Enter a valid route revision.";
    if (!validIdentifier(fields.connectionRevision)) next.connectionRevision = zh ? "请填写有效的连接版本。" : "Enter a valid connection revision.";
    setFieldErrors(next);
    if (!target || Object.keys(next).length > 0) { mutation.markInvalid(); return; }
    await mutation.run(() => issueUseGrant(host, scope, { secretId: target.secretId, ...fields }), onComplete);
  }
  const showAdvanced = Boolean((fields.routeKey && !fields.routeRevision) || (fields.connectionKey && !fields.connectionRevision) || fieldErrors.routeRevision || fieldErrors.connectionRevision);
  return <Dialog open={Boolean(target)} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}>{target ? <DialogContent title={t.text("grantTitle")} description={t.text("grantDescription")} closeLabel={t.text("close")}><form className="ps-form ps-form-grid" noValidate onSubmit={submit}><Field label={t.text("routeKey")} error={fieldErrors.routeKey}><praxis-choice aria-invalid={fieldErrors.routeKey ? "true" : undefined} config={{ label: t.text("routeKey"), value: fields.routeKey, custom: true, required: true, load: host.choices?.routes,
      onPick: (routeKey, item) => { setFieldErrors((cur) => ({ ...cur, routeKey: undefined, routeRevision: undefined })); setFields(current => ({ ...current, routeKey, routeRevision: item?.meta?.routeRevision ?? "",
        connectionKey: item?.meta?.connectionKey ?? "", connectionRevision: item?.meta?.connectionRevision ?? "" })); } }} /></Field><Field label={t.text("connectionKey")} error={fieldErrors.connectionKey}><praxis-choice aria-invalid={fieldErrors.connectionKey ? "true" : undefined} config={{ label: t.text("connectionKey"), value: fields.connectionKey, custom: true, required: true, load: host.choices?.connections,
      onPick: (value, item) => { setFieldErrors((cur) => ({ ...cur, connectionKey: undefined, connectionRevision: undefined })); setFields(current => ({ ...current, connectionKey: item?.meta?.connectionKey ?? value, connectionRevision: item?.meta?.connectionRevision ?? "" })); } }} /></Field><details style={{gridColumn:"1 / -1"}} open={showAdvanced}>
        <summary style={{cursor:"pointer"}}>{t.locale==="zh-CN"?"高级设置":t.locale==="ja-JP"?"詳細設定":"Advanced settings"}</summary>
        <Field label={t.text("routeRevision")} error={fieldErrors.routeRevision}><Input value={fields.routeRevision} onChange={(event) => update("routeRevision", event.target.value)} required /></Field>
        <Field label={t.text("connectionRevision")} error={fieldErrors.connectionRevision}><Input value={fields.connectionRevision} onChange={(event) => update("connectionRevision", event.target.value)} required /></Field>
      </details><Field label={t.text("ttl")}><Select value={fields.expiresInSeconds} onChange={(event) => update("expiresInSeconds", Number(event.target.value))}><SelectOption value={3600}>{t.text("oneHour")}</SelectOption><SelectOption value={21600}>{t.text("sixHours")}</SelectOption><SelectOption value={86400}>{t.text("oneDay")}</SelectOption></Select></Field><MutationError mutation={mutation} t={t} /><FormActions mutation={mutation} t={t} submit={t.text("confirmGrant")} onCancel={() => onOpenChange(false)} /></form></DialogContent> : null}</Dialog>;
}

function RevokeSecretDialog({ target, host, scope, t, onOpenChange, onComplete }: { target?: SecretMetadata; host: PraxisSecretHost; scope: SecretScope; t: Translator; onOpenChange(open: boolean): void; onComplete(value: SecretMetadata): void }) {
  return <ReasonDialog open={Boolean(target)} title={t.text("revokeSecretTitle")} description={t.text("revokeSecretDescription")} clientAction={(reason) => target ? revokeSecret(host, scope, { secretId: target.secretId, expectedVersion: target.version, reason }) : Promise.reject()} t={t} onOpenChange={onOpenChange} onComplete={onComplete} />;
}

function RevokeGrantDialog({ target, host, scope, t, onOpenChange, onComplete }: { target?: UseGrant; host: PraxisSecretHost; scope: SecretScope; t: Translator; onOpenChange(open: boolean): void; onComplete(): void }) {
  return <ReasonDialog open={Boolean(target)} title={t.text("revokeGrantTitle")} description={[target && target.routeKey+" · "+target.routeRevision, t.text("revokeGrantDescription")].filter(Boolean).join(" — ")} clientAction={(reason) => target ? revokeUseGrant(host, scope, { secretId: target.secretId, grantId: target.grantId, expectedRevision: target.revision, reason }) : Promise.reject()} t={t} onOpenChange={onOpenChange} onComplete={onComplete} />;
}

function ReasonDialog<T>({ open, title, description, clientAction, t, onOpenChange, onComplete }: { open: boolean; title: string; description: string; clientAction(reason: string): Promise<T>; t: Translator; onOpenChange(open: boolean): void; onComplete(value: T): void }) {
  const [reason, setReason] = useState(""); const mutation = useMutation();
  useEffect(() => { if (!open) { setReason(""); mutation.reset(); } }, [open]);
  async function submit(event: React.FormEvent) { event.preventDefault(); if (!validName(reason)) { mutation.markInvalid(); return; } await mutation.run(() => clientAction(reason), onComplete); }
  return <AlertDialog open={open} onOpenChange={(next) => { if (!mutation.loading) onOpenChange(next); }}><AlertDialogContent title={title} description={description}><form className="ps-form" noValidate onSubmit={submit}><Field label={t.text("reason")} error={mutation.invalidInput ? t.text("invalidSecretName") : undefined}><Input value={reason} onChange={(event) => setReason(event.target.value)} placeholder={t.text("reasonPlaceholder")} maxLength={256} required autoFocus /></Field><MutationError mutation={mutation} t={t} /><div className="ps-form-actions"><AlertDialogCancel asChild><Button type="button" disabled={mutation.loading}>{t.text("cancel")}</Button></AlertDialogCancel><Button variant="danger" disabled={mutation.loading}>{mutation.loading ? t.text("working") : t.text("confirmRevoke")}</Button></div></form></AlertDialogContent></AlertDialog>;
}

function useMutation() {
  const [state, setState] = useState<{ loading: boolean; error?: ApiFailure; invalidInput?: boolean }>({ loading: false });
  const mounted = useRef(true); useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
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
function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: React.ReactNode }) {
  // Mark the wrapped control invalid so the red border style and screen readers reflect the error.
  const control = error && React.isValidElement<{ "aria-invalid"?: boolean }>(children) ? React.cloneElement(children, { "aria-invalid": true }) : children;
  return <label className="ps-field"><span className={hint ? "praxis-title" : undefined}>{label}{hint ? <praxis-tip label={label} text={hint} /> : null}</span>{control}{error ? <small className="ps-field-error" role="alert">{error}</small> : null}</label>;
}
function SecretValueField({ value, setValue, t, autoFocus = false, error }: { value: string; setValue(value: string): void; t: Translator; autoFocus?: boolean; error?: string }) { return <Field label={t.text("secretValue")} hint={t.text("secretValueHint")} error={error}><Input type="password" value={value} onChange={(event) => setValue(event.target.value)} minLength={1} maxLength={49152} autoFocus={autoFocus} autoComplete="new-password" /></Field>; }
function kindLabel(kind: string, t: Translator) {
  if (kind === "provider_api_key") return t.text("kindProvider");
  if (kind === "api_key") return t.text("kindApi");
  if (kind === "bearer_token") return t.text("kindBearer");
  if (kind === "generic_credential") return t.text("kindGeneric");
  return kind;
}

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

function ConsumerLink({purpose,connection}:{purpose:string;connection:string}){
 const git=purpose==="git_repository"||purpose==="git_discovery"
 return <a href={git?"#code/repositories":"#models/connections"} onClick={e=>e.stopPropagation()} onKeyDown={e=>e.stopPropagation()}>{git?"Git":"API"} · {connection}</a>
}
function ImpactCell({item,t}:{item:SecretMetadata;t:Translator}){
 const v=item.impact
 if(!v)return <>—</>
 const zh=t.locale==="zh-CN"
 return <div className="ps-impact">
 <strong>{v.count} {zh?"处使用":"grants"}</strong>
 {v.examples.map((e,i)=><div key={i}><ConsumerLink {...e}/> {e.purpose==="native_model_provider"&&<a href="#models/routes" onClick={event=>event.stopPropagation()}>{e.route}</a>}</div>)}
 {v.expiring>0&&<span>{v.expiring} · {t.text("expiresSoon")} {v.nextExpiry&&t.dateTime(v.nextExpiry)}</span>}
 {v.failed>0&&<span>{v.failed} · {t.text("renewalFailed")}</span>}
 {v.stale>0&&<span>{v.stale} · {zh?"处需更新密钥":"Older version"}</span>}
 </div>
}
