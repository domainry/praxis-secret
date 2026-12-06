# domainry-secret

`domainry-secret` 是 Domainry 编码平台的密钥 Source Owner。它是固定监听 `31942` 的 HTTP 服务，没有 CLI 模式。

## 责任边界

- 加密保存 Provider、Git、部署平台等长期凭据。
- 普通查询只返回 `SecretReference` 元数据，永不回显明文。
- 通过绑定 `audience` 的短期一次性租约，把明文只交给实际消费方。
- 记录创建、轮换、吊销、租约签发和兑换事实，不把 Secret 或租约 Token 写入审计。

Console 可以管理元数据，但浏览器不能签发或兑换 Runtime 租约。编码 Node 使用 `domainry-code-node` 调用身份，根据 Control 下发的 Secret Reference 签发两分钟租约并立即兑换。模型目录只保存 `secret_id`，不保存 Provider 凭据。

## HTTP API

| Method | Path | 权限 | 用途 |
| --- | --- | --- | --- |
| `GET` | `/live` | 无 | 进程存活 |
| `GET` | `/ready` | 无 | SQLite 就绪 |
| `GET` | `/v1/secrets?tenant_id=...` | `metadata` | 脱敏列表 |
| `POST` | `/v1/secrets` | `write` | 创建 |
| `POST` | `/v1/secrets/{id}/rotate` | `write` | 轮换 |
| `POST` | `/v1/secrets/{id}/revoke` | `write` | 吊销并撤销未消费租约 |
| `POST` | `/v1/secret-leases` | `lease` | 签发 30 秒至 15 分钟租约 |
| `POST` | `/v1/secret-leases/redeem` | `redeem` | audience 一次性兑换 |

创建、轮换、吊销和签发租约要求 `Idempotency-Key`。Secret Value 使用 AES-256-GCM 加密；tenant、secret ID 和版本参与附加认证数据。幂等指纹使用主密钥 HMAC，租约 Token 可确定性重建而数据库只保存 Token 哈希。

## 本地配置

复制 `config/service-callers.example.json` 为 `config/service-callers.json`，并按其中路径创建至少 32 字符的调用方 Token 文件。服务之间必须使用不同 Token。

`domainry-code-node` 调用身份同时需要 `lease` 与 `redeem` 权限；Control、浏览器和 Workspace Volume 都不会接触 Secret Value 或 Lease Token。

私有 HTTPS Git 凭据使用 `kind=git_https_basic`，`scope.git_host` 必填，`scope.repository_path` 可选；Value 是 `{"username":"...","password":"..."}`。Node 在一次性兑换后再次校验 Kind、Host 和 Repository Path，轮换后下一次首次 Clone 使用新版本，吊销后不能再签发租约。SSH Key 不属于当前 Private Git Contract。

开发环境可以让服务首次生成本地主密钥：

```bash
DOMAINRY_SECRET_DEVELOPMENT=true go run .
```

生产环境不能设置 `DOMAINRY_SECRET_DEVELOPMENT=true`，必须通过 `DOMAINRY_SECRET_MASTER_KEY_FILE` 挂载权限收紧的已有主密钥文件。数据默认保存在同一个 `data/secret.db` SQLite 数据库中。

可配置项：

- `DOMAINRY_SECRET_BIND_HOST`：只配置主机，端口固定为 `31942`。
- `DOMAINRY_SECRET_DATA_DIRECTORY`：SQLite 和默认主密钥目录。
- `DOMAINRY_SECRET_MASTER_KEY_FILE`：base64 编码的 32 字节主密钥文件。
- `DOMAINRY_SECRET_CALLERS_FILE`：调用方权限文件。
- `DOMAINRY_SECRET_DEVELOPMENT`：仅本地开发时允许创建主密钥。
