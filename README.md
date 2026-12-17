# praxis-secret

`praxis-secret` 是 Praxis 的 Secret Source Owner，固定监听 `31942`，只负责 Secret 元数据、Owner/Grant、Envelope 密文和低敏审计事实。

## 当前安全状态

当前可执行程序在同一个 `31942` 端口开放：

- `GET /live`
- `GET /ready`
- `GET /metrics`
- `GET /internal/monitoring/v2/descriptor`
- `GET /internal/monitoring/v2/snapshot`
- `GET|POST /api/secret-management/v1/user-secrets`
- `POST /api/secret-management/v1/user-secrets/{secretID}/rotate`
- `POST /api/secret-management/v1/user-secrets/{secretID}/revoke`
- `GET|POST /api/secret-management/v1/user-secrets/{secretID}/use-grants`
- `POST /api/secret-management/v1/user-secrets/{secretID}/use-grants/{grantID}/revoke`
- `GET|POST /api/secret-management/v1/tenant-secrets`
- `POST /api/secret-management/v1/tenant-secrets/{secretID}/rotate`
- `POST /api/secret-management/v1/tenant-secrets/{secretID}/revoke`
- `GET|POST /api/secret-management/v1/tenant-secrets/{secretID}/use-grants`
- `POST /api/secret-management/v1/tenant-secrets/{secretID}/use-grants/{grantID}/revoke`

同一 `31942` 端口还发布 Source Owner 前端：

- `GET /praxis/modules/praxis-secret/0.2.3/module.json`
- `GET /praxis/modules/praxis-secret/0.2.3/praxis-secret-module.v0.2.3.js`

Console 只通过签名 Catalog 加载 `/secrets/mine` 和 `/secrets/tenant`。页面分别要求 `secret.own.manage` 与 `secret.tenant.manage`，没有跨 Tenant 选择器，也没有 Reveal/Copy Secret Value 功能；新增、轮换和 Grant 发放使用 Dialog，详情使用 Drawer，撤销使用确认对话框。前端只支持 `en-US`、`zh-CN`、`ja-JP` 三个源码 Locale 文件。
- `POST /api/secret-service/v1/use`

旧静态 Caller Token、`/v1/secret-leases`、Node Redeem 和 SDK 已删除。Human 管理面通过正式发布的 `github.com/domainry/domainry-identity-sdk v0.1.58` 全局 Application Binding 接入 Human Principal 和在线授权，并通过正式 `github.com/domainry/praxis-protocol/go/v9 v9.3.0` 的 `managementhttp` 包执行 Endpoint Policy、Exact-Origin/Preflight、Bearer-only 请求形状和严格 DTO 内容语义；不使用 `replace`、`go.work`、vendor、源码复制或本地 path 依赖。Service Use 数据面使用正式 `github.com/domainry/praxis-identity-sdk/serviceidentity` 本地验证 `praxis-service+jwt`：只信任安全文件边界加载的 Identity JWKS、固定 Audience `praxis-secret`、唯一 Grant `secret_value.use`、Workload-Key Assurance、最长五分钟 TTL 和按用途匹配的服务身份（模型由 Gateway 使用，Git 读写由 Git Broker 使用，仓库发现由 Control 使用）。验签不再向 Identity 发送 Token，也不再持有 Application Service Verifier 静态凭据。

Human 管理面已经可创建、列表、轮换和吊销 User-private/Tenant-owned Secret，并可为精确 Route Key + Route Revision、Connection Key + Connection Revision、Purpose 和 TTL 签发 Pending Use Grant；Tenant/User 只能来自已验证 Principal。Secret 轮换/撤销和 Grant 撤销必须提交当前强 `If-Match`，成功响应返回强 `ETag`；Secret Version 与 Grant 独立 Revision 都在 Tenant-scoped SQL CAS 中单调推进，旧页面不能覆盖新状态。列表使用最大 200 条的 Keyset Pagination，按不可变的 `(created_at_ms DESC, secret_id ASC)` 稳定翻页，游标绑定 User-private/Tenant-owned 类型，不能使用 OFFSET 或静默截断。浏览器不能提交 Gateway Authorization Revision，首次通过当前 Service Token 验证的 `praxis-llm-gateway` Use 会在同一事务中把 Service Authorization Revision 固定到 Grant，后续不同 Revision 不能复用。Pending/Active Grant 都支持 Owner 管理面原子撤销，撤销使用显式 `revoked_at_ms`，与“尚未激活”状态物理区分；相同幂等键返回原撤销结果，不同键不能重复改写。Service Use 面还会使用 Secret 自己的 Workload Identity 向 Control 复核当前 Tenant/User/Runtime/Workspace 绑定，再以原始 `application/octet-stream` 返回本次授权的值。SQLite、PostgreSQL、MySQL 和 TiDB 已通过同一数据库事务与隔离合同；可选 AWS Secrets Manager 托管创建与客户预置完整 ARN 两种模式已经完成源码合同，真实 AWS 账号集成 Gate 仍未执行，因此当前版本仍不是可投入生产的完整 Secret 产品。

## 固定边界

- Human Principal 只能管理自己的 User-private Secret；持 `secret.tenant.manage` 的管理员只能管理本 Tenant 的组织级 Tenant-owned Secret，不能枚举、轮换或吊销其他用户的私有 Secret。
- Tenant 是绝对隔离边界，不存在跨 Tenant 共享 Secret；`OwnerTenant` 表示租户所有，不表示租户之间共享。
- Runtime Principal 不能 List、Get、Create、Rotate、Revoke 或 Use Secret。
- 只有 `praxis-llm-gateway` Service Principal 能使用模型 Credential。
- Gateway 用密必须同时满足当前、Audience 为 `praxis-secret` 的短期 Service Principal，并精确匹配 Tenant、User、Runtime、Workspace、Secret、Owner、Secret Version、Route Key、Route Revision、Connection Key、Connection Revision、Purpose 和 Authorization Revision；User-private Secret 还必须匹配 Owner User，Tenant-owned Secret 也只能在 Control 证明的同租户用户 Runtime/Workspace 中使用。任何新 Route/Connection Revision 都必须重新签发 Grant。
- Human 只能签发固定 Gateway Application/Audience 的 Pending Grant，不能从浏览器自报 Service Authorization Revision；只有精确匹配的已验证 Gateway 首次使用才能原子激活并固定 Revision。
- Human 只能撤销自己有权管理的 Secret 上的 Grant；Tenant Manager 不能借 Grant ID 撤销 User-private Secret Grant。撤销同时匹配 Tenant、Secret、Grant、Secret Version、Route/Connection 复合 Revision 和当前激活状态，成功状态、Audit 与幂等回执在一个事务提交。
- Use Grant 最长有效期为 24 小时；Secret 轮换会递增 Version，因此旧 Grant 即使尚未到期也不能读取新版本。知道 `secret_id`、`grant_id` 或同属一个 Tenant 都不构成授权。
- 持久化 Audit 使用显式 Human User、Runtime 或 Service Application 三种互斥 Actor，并记录 Audience、Secret Version、Grant、Route Key/Revision、Connection Key/Revision、Purpose 和稳定 Result；Audit 类型和表中没有 Secret Value、Token、Prompt、Output、Plaintext 或 Ciphertext 载荷字段。
- Management 拒绝统一经过低敏 Security Event；安全中间件和 Handler 内部的非法 JSON、Not Found、Conflict、Invalid、Dependency Error 都只能选择封闭 Reason 枚举。事件可记录已验证 Human 的 Tenant/User/Authorization Revision 和原始 Origin 的不可逆摘要，但不记录资源 ID、请求体、Secret Value、Token、Cookie、IP 或底层错误；部分解码后失败的 Secret Value 也会立即清零。
- Service Use 拒绝写入独立低敏 Security Event：认证前失败保持匿名，只有结构完整的已验证 Service Principal 才记录 Tenant、Application 和 Authorization Revision；只记录固定 Endpoint/Method 和枚举 Reason，不记录 Token、Credential ID、请求体、Secret/Grant/Route/Connection、Origin、IP 或底层错误。审计写入失败也不能改变或泄漏原拒绝结果。
- Node、Runtime、Console 浏览器都不能取得 Provider/LLM Token、Secret Service Credential 或明文 Data Key。
- 请求体和 Query 中不存在可扩大权限的 `tenant_id`；Tenant 从已验证 Principal 派生。
- 管理 List Query 只接受唯一的 `limit` 和 `cursor`；默认 50、最大 200。Cursor 是版本化、Owner 类型绑定的严格 Base64URL 合同，只携带不可变创建时间与 Secret ID 页边界；SQL 在 Tenant/Owner 谓词之后追加参数化 Keyset Predicate，多取一条生成 `next_cursor`。

## 代码分层

- `internal/domain/secretvault`：Principal、Owner、Metadata、Use Grant、不可日志化 Secret Value。
- `internal/handlers/secretvault`：`Create/List/Rotate/Revoke/IssueUseGrant/Use` 函数式用例和逐动作 Typed Capability，只依赖领域类型与窄端口，不建立通用 Service/Manager/Repository 对象图。
- `internal/runtimebindings/secretvault`：可移植 SQL Metadata Binding、Control Runtime/Workspace 授权客户端、独立 `SecretValueStore`、Envelope Encryption、本地开发 KEK Adapter 和可选 AWS Secrets Manager Value Adapter。
- `internal/composition/awssecretsmanager`：固定官方 Endpoint、Web Identity Bootstrap、逐操作 AssumeRole/TagSession 和不超过 STS 2048 字节的最小 Session Policy。
- `internal/composition/databasehost`：唯一连接池、Dialect/Profile 和 Checksum Migration Ledger。
- `internal/composition/identityclient`：正式 Human Identity Remote Binding、权限目录对账与 Human Principal；它不参与 Service Use 数据面验签。
- `internal/composition/serviceprincipal`：从只读 Identity JWKS Trust Bundle 构造 Praxis Service Principal 本地验证器，不持有远程 verifier 凭据。
- `internal/domain/secretmonitoring`、`internal/handlers/secretmonitoring`：只保存 Tenant 不可逆摘要、封闭事件类型、时间和成功结果，发布 Source Owner Typed Snapshot；不保存 Secret/Grant/Key/Provider 标识或任意请求、错误和密文内容。
- `internal/composition/secretmonitoring`：在正式 Repository、Envelope Protector 和 AWS KMS 端口外层观察结果，不绕过领域授权，也不改变 Value 生命周期。
- `internal/httpapi/secretmonitoring`：在同一 `31942` 端口发布两条不可交叉的监控链；Tenant Snapshot 只接受短期 `praxis-monitoring` Workload Principal，安装级 OpenMetrics 只接受短期 `praxis-prometheus-scraper` Workload Principal。浏览器上下文、自报 Scope、Query、Body 和歧义 Bearer 全部拒绝。
- `internal/httpapi/secretvault`：Human 管理面与仅供 Gateway、Git Broker 和 Control 按用途使用的 Service Use 面；管理面通过共享 `managementhttp` 包执行精确 Origin、Bearer-only、严格 JSON 和字段语义，并由 Secret 自己完成在线复核、数据库限流、Owner/Grant 授权和低敏拒绝审计；Service Use 保持独立 Service Principal、无浏览器 CORS，并使用独立的匿名/可信归因拒绝审计。

## 监控边界

监控只发布五分钟窗口内的 Secret Operation、Envelope Encryption/Decryption、Value Store 和（仅 `aws_kms` 模式）KMS 成败计数。所有内存事件按 Domain-separated SHA-256 Tenant 摘要进入最多 256 个独立桶、每 Tenant 最多 2048 条，单个 Tenant 的流量只能淘汰自己的旧事件；Tenant Snapshot 再按已验 Service Principal 的 Tenant 过滤，安装级 OpenMetrics 只在读取时对所有桶求和。OpenMetrics Label 只来自固定 Schema，不包含 Tenant/User/Secret/Grant/Route/Connection、Key Version/ARN、Value Store Locator、Authorization Revision、Token、Value、Data Key、Nonce、Ciphertext、Header、Body 或底层错误。

当前源码没有 Lease、Rotation 或 Revoke 后台队列：Secret/Grant 撤销和 Secret 轮换都是同步事务。因此 `secret.lease_queue`、`secret.rotation_queue` 和 `secret.revoke_queue` 明确为 `not_configured`，不会把 Use Grant TTL、Audit 行数或同步事务伪造成 Queue Depth。Local 开发 KEK 也不会伪装成 KMS 健康，`secret.kms` 在这种模式下同样为 `not_configured`。

Descriptor/Snapshot 只接受 Caller/Application/Subject `praxis-monitoring` 与精确单一 `monitoring.snapshot/read` Grant；`/metrics` 只接受 `praxis-prometheus-scraper` 与精确单一 `monitoring.metrics/read` Grant。两条链都要求 Audience `praxis-secret`、Workload-Key Assurance 和最长五分三十秒，且不能交叉调用。响应固定 `no-store`、无 CORS，验签、KMS、Value Store 或序列化错误只返回稳定错误码，不反射错误链；进程退出日志也不记录底层错误原文。

## 数据库

本地与部署只使用独立 PostgreSQL。其他方言适配只用于合同测试。真实集成测试在 PostgreSQL 16.16、MySQL 8.4.13 和 TiDB 8.5.8 上执行相同的迁移重放、事务回滚、唯一冲突、Tenant/User/Owner 隔离、Use Grant 并发首次激活、Rotate/Revoke 失效与 Keyset Pagination 合同；普通 `go test ./...` 没有显式测试 DSN 时会跳过外部引擎，不会把缺少容器误报为已验证。

配置：

- `DATABASE_DRIVER=postgres`
- `DATABASE_DSN`：由部署注入的 PostgreSQL DSN，错误和日志不会回显该值
- `DATABASE_SCHEMA`：仅 PostgreSQL 使用

真实数据库合同测试：

```bash
./scripts/test-databases.sh
```

脚本只创建本次运行唯一命名的临时容器和网络，数据库端口仅绑定 Loopback，退出时只清理本次创建的资源。

## 加密

每个 Secret 版本使用独立随机 Data Key 和 AES-256-GCM；Tenant、Secret ID 和 Version 同时绑定 Data Ciphertext 与 Encrypted Data Key。幂等指纹使用另一把独立 HMAC Key，不复用 KEK。Secret Value 的统一最大长度是 48 KiB，为版本化 Envelope Header、GCM Tag、KMS Encrypted Data Key 和 AWS Secrets Manager 64 KiB `SecretBinary` 上限保留确定开销，不能按 64 KiB 明文接收后再让可选 Backend 失败。

禁止复制 Verdent 私有化实现中的数据库明文 Secret 存储方式。Owner、Grant、Audit 和幂等回执所在的 Metadata 表只保存 `value_store_backend`、不透明 `value_store_reference` 和非敏感 Key Version，不保存 Ciphertext、Nonce 或 Encrypted Data Key。默认 `EncryptedDatabaseStore` 使用独立表和迁移保存 Envelope Ciphertext、Nonce 与 Encrypted Data Key，并与 Metadata 写入共用同一个数据库事务；幂等回放或 Metadata 写入失败不会留下孤儿密文。

`SecretValueStore` 只接收 Tenant/Secret/Version 组成的 Value Key、Envelope 和不透明引用；`KeyEncryptionProvider` 只接收 Data Key 与加密上下文。两个端口都不接收 Principal、Owner、Grant、Use Scope 或 Audit，因此接入 AWS Secrets Manager、Vault 或 KMS 时，云厂商 Adapter 不能成为 Praxis 授权事实源。外部 Secret Backend 只能保存一份 Secret Value，不能再向 Praxis 数据库复制同一份明文或密文 Value。

可选 `AWSSecretsManagerStore` 支持显式互斥的托管创建和客户预置完整 ARN 两种模式：每个 Praxis Secret Version 使用确定性、不含原始 Tenant/User/Secret ID 的 AWS Secret Name 和稳定 Version ID，Praxis Metadata 只保存最终完整 ARN + Version ID 引用，不在 Praxis 密文表重复保存 Envelope。AWS Resource/Session Tag 使用 `prx_tenant`、`prx_owner_type`、`prx_owner`、`prx_secret` 四个内部 Key，Value 是独立 Scope HMAC Key 派生的不可逆摘要；`OwnerTenant` 只是当前租户的组织级 Owner，不存在跨 Tenant 共享或 fallback。

创建前的 Provision Session 只允许单个确定性 Name 对应的 `CreateSecret + TagResource + DescribeSecret`、精确 KMS Key 和四个 Scope Tag；拿到最终 ARN 后，读取与补偿删除都会重新 AssumeRole，并把 Session Policy 收窄到该完整 ARN。策略不包含 List、Batch Get、Resource Policy、Replica 或通配读。进程在 AWS 创建后崩溃时，以同一 Name/Version ID 和加密 Envelope 内的幂等指纹恢复；数据库 Commit 返回歧义时重新核对 Metadata、完整引用和幂等回执，只有明确未提交才精确补偿删除，无法确认时保留外部值供同一操作恢复，避免误删已提交数据。

Local KEK 只允许开发模式使用，并生成两个权限为 `0600` 的独立 Key 文件：

```bash
PRAXIS_SECRET_DEVELOPMENT=true go -C backend run ./cmd/runtime
```

相关配置：

- `PRAXIS_SECRET_KEY_PROVIDER=local|aws_kms`：生产环境必须显式使用 `aws_kms`
- `PRAXIS_SECRET_VALUE_STORE=encrypted_database|aws_secrets_manager`：默认 `encrypted_database`
- `PRAXIS_SECRET_DATA_DIRECTORY`
- `PRAXIS_SECRET_KEK_FILE`：仅 Local 开发 Adapter
- `PRAXIS_SECRET_KEK_VERSION`：仅 Local 开发 Adapter
- `PRAXIS_SECRET_FINGERPRINT_KEY_FILE`
- `PRAXIS_SECRET_DEVELOPMENT`
- `PRAXIS_CONTROL_SERVICE_ENDPOINT`：生产必须是 HTTPS；Secret 在用密前通过该端点向 Control 复核 Runtime/Workspace 归属
- `PRAXIS_SECRET_DEVELOPMENT_CONTROL_HOST`：只允许开发模式显式声明本地 Docker Control 主机
- `PRAXIS_SECRET_BIND_HOST`
- `PRAXIS_SECRET_MANAGEMENT_ALLOWED_ORIGINS`：逗号分隔的精确 Console Origin；生产只允许 HTTPS，开发模式才允许 Loopback HTTP
- `IDENTITY_ENDPOINT`
- `IDENTITY_ISSUER`
- `IDENTITY_AUDIENCE=praxis-secret`
- `PRAXIS_SECRET_WORKLOAD_KEY_ID` / `PRAXIS_SECRET_WORKLOAD_PRIVATE_KEY_FILE`：只读 Workload Key，用于权限目录对账和向 Control 获取当前 Tenant 的短期精确 Service Token；禁止静态 Identity Access Token
- `PRAXIS_IDENTITY_TRUST_BUNDLE_FILE`：Identity `/praxis/.well-known/jwks.json` 的只读绝对路径；文件由部署系统原子更新，必须是安全父目录中的非符号链接普通文件，不能 group/world 可写

`IDENTITY_TENANT_ID` 必须为空：`praxis-secret` 使用全局 Application Binding，并从每次已验证 Principal 派生 Tenant。Bearer 管理请求出现 Cookie 会直接拒绝；写请求必须携带精确允许的 Origin，CORS 不开放 Credential。管理 Secret Value 使用 JSON `[]byte` 合同，即 Base64 字符串，并在策略中声明为 `Secret` 而非 PlainText/XSS 输入；解码后的字节会复制进不可日志化领域值并尽快清零。Service Use 请求不允许 Origin、Cookie、Forwarded、Tenant/User Header 或 Query，并要求 `Accept: application/octet-stream`。

生产 AWS KMS 配置：

- `PRAXIS_SECRET_AWS_REGION`
- `PRAXIS_SECRET_AWS_ROLE_ARN`
- `PRAXIS_SECRET_AWS_WEB_IDENTITY_TOKEN_FILE`
- `PRAXIS_SECRET_KMS_ACTIVE_KEY_VERSION`
- `PRAXIS_SECRET_KMS_KEYS_JSON`：Key Version 到完整 KMS Key ARN 的 JSON 对象；轮换后保留仍需解密历史 Envelope 的旧 Version 映射

KMS Adapter 只接受完整的对称 KMS Key ARN，不接受 Alias、裸 Key ID 或环境默认 Key。AWS 身份只从指定的只读 Web Identity Token 文件获得；不会读取静态 `AWS_ACCESS_KEY_ID/AWS_SECRET_ACCESS_KEY`、宿主机共享配置、EC2 Instance Role、代理地址或自定义 AWS Endpoint。STS Session Policy 只允许对配置中的精确 Key ARN 调用 `kms:GenerateDataKey` 和 `kms:Decrypt`，并要求 Praxis Encryption Context。Tenant/Secret 原始 ID 不写入可能进入 CloudTrail 的 Encryption Context，只写不可逆摘要、Secret Version 和 Key Version。

AWS KMS 按官方 `GenerateDataKey`/`Decrypt` 合同生成和解密 256-bit Data Key；根密钥不会进入 Praxis 进程，明文 Data Key 使用后立即清零。Vault Transit/HSM Adapter 尚未实现，但生产环境已经不能回退到 Local Key File Adapter。

可选 AWS Secrets Manager 配置：

- `PRAXIS_SECRET_AWS_SECRETS_MANAGER_BOOTSTRAP_ROLE_ARN`：只能换取下述 Access Role，不能直接访问 Secret
- `PRAXIS_SECRET_AWS_SECRETS_MANAGER_ACCESS_ROLE_ARN`：逐操作 AssumeRole 的受限 Value Role，必须与 Bootstrap Role 同分区、同账号且不是同一个 Role
- `PRAXIS_SECRET_AWS_SECRETS_MANAGER_KMS_KEY_ARN`：完整、同分区/Region/账号的对称 KMS Key ARN
- `PRAXIS_SECRET_AWS_SCOPE_KEY_FILE`：独立 32-byte Base64 HMAC Key 文件；不能复用 KEK 或幂等 Fingerprint Key
- `PRAXIS_SECRET_AWS_REGION`、`PRAXIS_SECRET_AWS_WEB_IDENTITY_TOKEN_FILE`：与 AWS KMS 相同的显式 Region 和私有 Web Identity Token 文件合同
- `PRAXIS_SECRET_AWS_SECRETS_MANAGER_RESOURCE_MODE=managed|preprovisioned`：必须显式选择，不能隐式回退
- `PRAXIS_SECRET_AWS_SECRETS_MANAGER_RESOURCE_MAP_FILE`：仅 `preprovisioned` 模式使用的绝对路径私有文件；`managed` 模式配置该文件会拒绝启动

预置映射文件只允许以下严格 JSON 结构，文件必须是安全目录中的非符号链接普通文件且不能对 Group/World 开放。`name` 是 Praxis 根据持久化 Tenant/Owner/Secret Scope 计算的确定性 HMAC 资源名，`arn` 必须是同分区、Region、账号且资源名完全一致的完整 ARN；重复 Name、重复 ARN、未知字段和尾随 JSON 都会拒绝启动。该文件由受信部署/Provisioning 流程生成，Human 管理 API、Console、Runtime、Node 和 Gateway 均不能提交或覆盖 ARN、Role、Session Tag 或 AWS Credential。

```json
{
  "version": 1,
  "resources": [
    {
      "name": "praxis/<tenant-scope>/<owner-type>/<owner-scope>/<secret-scope>/v1",
      "arn": "arn:aws:secretsmanager:<region>:<account>:secret:praxis/<same-scope-name>/v1-ABC123"
    }
  ]
}
```

预置模式先用精确完整 ARN 的 Write Session 校验 KMS Key 和四个 HMAC ResourceTag，再执行版本幂等的 `PutSecretValue`；读取另行取得只含 `DescribeSecret + GetSecretValue` 的精确 ARN Session。它不会使用 `CreateSecret`、List、Batch Get、Resource Policy、Replica 或跨 Tenant fallback。预置资源归客户所有，Praxis 在数据库事务失败时保留已写入的确定性加密版本供同一操作恢复，不会把客户资源作为补偿动作删除。

该 Backend 不读取 `AWS_ACCESS_KEY_ID`、`AWS_SECRET_ACCESS_KEY`、共享配置、代理或自定义 Endpoint。当前没有在本仓库凭据不足时伪造真实 AWS 集成通过；真实 AWS 账号上的托管创建、预置写入、Tag/Session Policy、故障恢复和跨 Scope 拒绝仍是生产 Gate。
