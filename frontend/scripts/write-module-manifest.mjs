import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "../backend/internal/httpapi/frontendmodule/assets");
const entry = "praxis-secret-module.v0.2.0.js";
const moduleBasePath = "/praxis/modules/praxis-secret/0.2.0";
const bytes = await readFile(resolve(output, entry));
const source = bytes.toString("utf8");
for (const forbidden of [
  "process.env.NODE_ENV", "sourceMappingURL=", "BEGIN PRIVATE KEY", "Authorization: Bearer",
  "@layer base{", ":root,:host{", "*,:after,:before,::backdrop", "button,input,select,optgroup,textarea",
  ".visible{", ".fixed{", ".container{", ".table{",
]) {
  if (source.includes(forbidden)) throw new Error(`frontend asset contains forbidden browser artifact: ${forbidden}`);
}
for (const file of await sourceFiles(resolve(root, "src"))) {
  const content = await readFile(file, "utf8");
  for (const forbidden of ["dangerouslySetInnerHTML", ".innerHTML", "eval(", "new Function(", "localStorage", "sessionStorage"]) {
    if (content.includes(forbidden)) throw new Error(`frontend source contains forbidden sensitive or executable browser sink: ${forbidden}`);
  }
}
const digestBytes = createHash("sha256").update(bytes).digest();
const descriptor = {
  schema: "praxis-console-source-module-v1",
  module_key: "praxis-secret",
  owner_service: "praxis-secret",
  version: "0.2.0",
  shell_contract_version: "praxis-console-shell-v1",
  frontend_entry: `${moduleBasePath}/${entry}`,
  content_digest_sha256: digestBytes.toString("hex"),
  integrity: `sha256-${digestBytes.toString("base64")}`,
  routes: [
    { path: "/secrets/mine", export: "mountPraxisSecretOwnModule", required_capabilities: ["secret.own.manage"] },
    { path: "/secrets/tenant", export: "mountPraxisSecretTenantModule", required_capabilities: ["secret.tenant.manage"] },
  ],
  navigation: [
    { group: "resources", key: "my-secrets", route: "/secrets/mine", icon: "key-round", labels: { "en-US": "My secrets", "zh-CN": "我的 Secret", "ja-JP": "自分の Secret" }, required_capabilities: ["secret.own.manage"] },
    { group: "resources", key: "organization-secrets", route: "/secrets/tenant", icon: "key-round", labels: { "en-US": "Organization secrets", "zh-CN": "组织 Secret", "ja-JP": "組織の Secret" }, required_capabilities: ["secret.tenant.manage"] },
  ],
  api_bindings: [{ audience: "praxis-secret", path_prefixes: ["/api/secret-management/v1/"], methods: ["GET", "POST"], browser_session_path: "/api/secret/v1/auth" }],
  locales: ["en-US", "zh-CN", "ja-JP"],
  minimum_console_version: "0.1.0",
};
await writeFile(resolve(output, "module.json"), `${JSON.stringify(descriptor, null, 2)}\n`, { mode: 0o644 });

async function sourceFiles(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) result.push(...await sourceFiles(path));
    else if (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx")) result.push(path);
  }
  return result;
}
