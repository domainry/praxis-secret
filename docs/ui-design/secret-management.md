# Praxis Secret 管理工作面设计

日期：2026-12-09

## 产品目标与边界

`praxis-secret` 是 Secret Metadata、Owner、Use Grant、轮换和吊销事实的唯一 Source Owner。本模块运行在 Praxis Console 的签名模块壳中，但前端源码、API Contract、国际化、测试和版本化制品全部由 `praxis-secret` 自己维护。

绝对边界：Tenant 是隔离根。界面中不存在“目标租户”“跨租户共享”“平台管理员代管其他租户”等选择器。`tenant-owned` 只表示同一 Tenant 内由具备 `secret.tenant.manage` 的 Human 管理；`user-owned` 只允许当前 Human 管理。浏览器永远不能读取、Reveal 或复制已经保存的 Secret Value，也不能调用 Service Use 数据面。

## 用户、JTBD 与成功判据

| 角色 | 高频任务 | 权限 | 成功判据 |
| --- | --- | --- | --- |
| 普通工程师 | 创建、轮换、吊销自己的 Provider/Git Secret | `secret.own.manage` | 60 秒内完成创建；列表和详情不出现 Value、Tenant ID、User ID |
| 租户安全管理员 | 管理本 Tenant 的组织级 Secret，并向精确 Gateway Route/Connection 发放短期 Use Grant | `secret.tenant.manage` | 不输入 Tenant；Grant 同时绑定 Route/Connection 的 Key + Revision、Purpose 和最长 24 小时 TTL |
| 审核/运维人员 | 识别状态、版本、最近轮换时间和授权范围 | 只读仍使用对应 manage capability 的 GET 能力 | 不通过日志、DOM、URL、埋点或错误信息获得 Value、Token 或跨租户标识 |

可度量验收：

- 列表、详情和错误响应中不存在 `secret_value`、Token、Ciphertext、Nonce、AWS Credential、Tenant/User 选择器。
- 创建和轮换 Value 只存在于当前 Dialog 的受控密码输入状态；成功、关闭或卸载立即清空，失败不写入 URL、Storage 或日志。
- 所有新增操作使用 Dialog；详情使用右侧 Drawer；吊销 Secret/Grant 使用 AlertDialog，不使用纵向堆叠的内联表单。
- 键盘可以完成打开、填写、提交、关闭和返回触发按钮；Modal 保持 Focus Trap，关闭后恢复焦点。
- `zh-CN`、`en-US`、`ja-JP` 三份独立 Locale 文件 Key 完全一致。

## 调研证据与取舍

1. [AWS Secrets Manager：创建 Secret](https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_secret.html)，访问日期 2026-12-09。
   - 借鉴：创建是明确的高风险任务；Secret 类型与 Value 在单独工作流中提交；审计由服务端形成。
   - 不采用：AWS 允许通用 Key/Value 或 Plaintext Reveal；Praxis 当前 API 只接受一个不透明字节 Value，且保存后不提供 Reveal。
2. [AWS Secrets Manager：立即轮换](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_now.html)，访问日期 2026-12-09。
   - 借鉴：从 Secret 详情进入轮换，并在独立 Dialog 中明确确认。
   - 不采用：Praxis 不伪造自动轮换配置；当前只实现人工提交新 Value，并使用强 `If-Match` 防并发覆盖。
3. [AWS Secrets Manager：删除与恢复窗口](https://docs.aws.amazon.com/secretsmanager/latest/userguide/manage_delete-secret.html)，访问日期 2026-12-09。
   - 借鉴：破坏性操作必须难以误触，并明确后果和恢复语义。
   - 不采用：Praxis 后端当前语义是立即吊销、不可恢复，因此 UI 必须写“吊销”而不是“删除”，并要求业务原因与二次确认，不能虚构恢复窗口。
4. [HashiCorp Vault UI](https://developer.hashicorp.com/vault/docs/ui)，访问日期 2026-12-09。
   - 借鉴：UI 与 API 使用同一权限事实；用户只能看到其 Token 有权限的能力。
   - 不采用：不提供浏览器 Web REPL、Root Token Copy 或工作负载认证入口；这些都会扩大低信任浏览器的 Secret 面。
5. [W3C WAI-ARIA Modal Dialog Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)，访问日期 2026-12-09。
   - 借鉴：Modal 外部内容必须 inert、Tab/Shift+Tab 留在 Dialog、打开时合理设置初始焦点、关闭后恢复触发点。
   - 不采用：仅添加 `aria-modal` 而不实现真实 Focus Trap 的“标记式无障碍”。

## 信息架构

模块发布两个互不混淆的路由：

- `/secrets/mine`：我的 Secret，仅要求 `secret.own.manage`。
- `/secrets/tenant`：组织 Secret，仅要求 `secret.tenant.manage`。

每个路由只有一个主工作面：

1. Page Header：解释 Owner Scope，不展示 Tenant ID。
2. Toolbar：创建主操作、状态筛选、名称/类型的当前页本地筛选；服务端尚未提供 Search/Sort 时必须明确“仅筛选当前页”。
3. TanStack Table：Name、Kind、Status、Version、Last Rotated；不显示 Secret Value、Owner User/Tenant、Backend Reference 或 Key Material。
4. Row/Keyboard 打开右侧 Drawer：只展示脱敏 Metadata 和允许的动作。
5. Dialog/AlertDialog：创建、轮换、签发 Grant、吊销 Secret、吊销 Grant。

Grant 在 Drawer 的独立 Tab 中显示。服务端必须提供当前 Secret 的 Tenant-scoped Grant 列表后才启用该 Tab；禁止依赖用户保存 Grant ID、浏览器缓存或猜测 ID 来实现撤销。

## 关键流程

### 创建

`创建 Secret → Dialog → Name/Kind/Value → 当前 Owner Scope 摘要 → 提交 → 关闭并刷新 → 聚焦新记录`

- Value 使用 `type=password`，默认不可见；本版不提供 Reveal/Copy。
- 请求只包含 `name/kind/secret_value`；不包含 Tenant/User/Owner/Audience。
- `secret_value` 按 UTF-8 字节转 Base64 以匹配 Go `[]byte` JSON 合同；前端限制非空与最大字节数，但服务端仍是事实校验者。

### 轮换

`详情 Drawer → 轮换 → Dialog → 新 Value + 当前 Version 摘要 → 提交 If-Match → 成功后清空并刷新`

- 409 表示版本冲突：保留输入但提示重新加载；用户明确重试前不得静默替换 `If-Match`。

### 吊销 Secret

`详情 Drawer → 吊销 → AlertDialog → 输入原因 → 明确不可恢复及所有旧 Grant 失效 → 确认`

- 已吊销记录不再提供轮换、签发 Grant 或再次吊销。

### 签发与吊销 Use Grant

`详情 Drawer/授权 → 新建授权 Dialog → Route Key/Revision + Connection Key/Revision + 固定 Purpose + TTL → 提交`

- Purpose 当前只允许后端合同 `native_model_call`，不做自由文本。
- TTL 使用受限选项（15 分钟、1 小时、8 小时、24 小时），不允许超过 24 小时。
- Grant 列表展示 Status、Route/Connection Revision、Expires At；吊销使用 AlertDialog 和原因。

## 状态矩阵

| 状态 | 列表/工作面行为 | 写操作行为 |
| --- | --- | --- |
| Loading | Skeleton Table，保留标题和边界说明 | 禁用 |
| Empty | 解释 Owner Scope，提供唯一“创建”主操作 | Capability 允许时启用 |
| No capability | Console 不加载路由；模块内部再次拒绝调用 | 不渲染写按钮 |
| Invalid response | Fail closed，不渲染部分记录 | 禁用并提供重试 |
| Cross-tenant/Not found | 使用统一低敏错误，不区分不存在与越权 | 不保留目标 ID |
| Conflict | Drawer 保留旧事实并标记已过期 | Dialog 保留输入，要求重新加载后再决定 |
| Rate limited | 显示有界 Retry-After | 倒计时前禁用重复提交 |
| Identity expired | 显示需要重新认证 | 不自动重放 Value 请求 |
| Dependency unavailable | 保留最后已显示的脱敏列表并标记非当前 | 禁止写入 |
| Revoked | 状态可见，详情只读 | 不允许轮换、Grant 或重复吊销 |
| Narrow viewport | Table 转为可横向滚动的紧凑列；Drawer 占满宽度 | Dialog 保持可滚动和固定操作区 |

## 安全与数据合同

- Fetch Broker 固定 Audience `praxis-secret`、Prefix `/api/secret-management/v1/`、Method `GET|POST`；模块不能自设 Authorization、Cookie、Tenant/User Header。
- API 仍独立执行 Human Principal、Exact Audience/Capability、Owner/Tenant、Origin、在线 Reauthorization、Idempotency、Rate Limit 和严格 JSON 校验。
- 不使用 `dangerouslySetInnerHTML`、`innerHTML`、`eval` 或全局 XSS 正则；所有服务端文本按 React Text Node 渲染。
- 不把 Secret/Grant/Reason 写入 URL、LocalStorage、SessionStorage、IndexedDB、Console、Analytics 或错误对象。
- Module Descriptor 与 Bundle 使用 SHA-256/SRI，服务启动时逐项验证；静态路由只允许精确 GET/HEAD，不开放 CORS。

## 实现前 Gate

- 产品目标：通过；功能恢复到 Secret Source Owner，不回流 Console。
- 交互合理性：通过；每个路由一个表格工作面，详情 Drawer，新增/轮换 Dialog，危险动作 AlertDialog。
- 视觉层级：通过；沿用 Console Semantic Theme，不添加重阴影或等权卡片墙。
- 组件语义：通过；Shadcn/Radix Dialog/AlertDialog、TanStack Table。
- 可访问性：通过设计；实现后必须补键盘与 Focus Restore 测试。
- 国际化：通过设计；三份 Locale 文件先于页面文本。
- 安全最小披露：通过；无 Reveal、无 Tenant/User 选择器、无跨租户或全局 Secret 概念。

实现阻断项：后端尚无 Use Grant 列表 API。Grant 管理 Tab 在该 API 以 Tenant/Owner/Secret 三重谓词完成前不得通过验收。

## 桌面与窄屏低保真线框（`< 900px`）

```text
Desktop (>= 1100px):
┌────────────────────────────────────────────────────────────────────────┐
│ Secrets / Tenant secrets                               [+ New secret]  │
│ Tenant-scoped metadata only · secret values are never revealed         │
├────────────────────────────────────────────────────────────────────────┤
│ [Search current page]  [Status ▾]  [Kind ▾]                 [Refresh]  │
├─────────────────┬──────────┬──────────┬─────────┬──────────────────────┤
│ Name            │ Kind     │ Status   │ Version │ Last rotated      ›  │
│ openai-prod-key │ provider │ Active   │ v3      │ 2026-12-14        ›  │
└─────────────────┴──────────┴──────────┴─────────┴──────────────────────┘
                                                ┌ Secret detail Drawer ──┐
                                                │ Masked metadata only   │
                                                │ [Metadata] [Use Grants]│
                                                │ [Rotate] [Revoke]      │
                                                └────────────────────────┘

Narrow (< 900px):
┌─────────────────────────────┐
│ Tenant secrets  [+ New]     │
│ [Search...]   [Status ▾]    │
├─────────────────────────────┤
│ openai-prod-key · Active  › │
│ provider · v3 · 2026-12-14  │
└─────────────────────────────┘
```

## 高风险流程约束（Masked Reveal / Copy / Rotate / Revoke）

- **禁止明文回显（No Reveal / No Copy Value）**：已保存的 Secret Value 永不从后端返回，界面与详情 Drawer 严禁提供“查看明文”或“复制 Secret Value”按钮；创建/轮换 Dialog 的输入控件固定 `type="password"`（遮罩态），关闭、取消、提交成功或组件卸载时立即清空内存态。
- **轮换（Rotate）**：仅在独立 Dialog 中提交新遮罩 Value，强制携带强 `If-Match` 版本与内存级 `Idempotency-Key`，后端执行在线 Reauthorization；版本冲突（409）保留用户输入但禁止静默覆盖。
- **吊销（Revoke）与不可恢复确认**：吊销 Secret 或 Use Grant 必须经由 AlertDialog 二次确认，默认初始焦点置于 `Cancel`，要求填写纯文本业务原因并明示所有关联 Use Grant 同步失效且不可恢复。
- **恢复边界**：吊销不可逆；如需恢复业务调用，管理员必须创建新 Secret 并重新绑定与签发短期 Use Grant。

## 完整 11 态交互矩阵补充

| 状态 | 工作面与弹框表现 | 安全与恢复边界 |
| --- | --- | --- |
| 加载 | 表格骨架保留标题与边界提示，写按钮禁用 | 不闪现旧租户或旧用户记录 |
| 空态 | 说明当前 Owner 范围并提供唯一“创建”动作 | 不伪造示例 Secret |
| 字段错误 | Dialog 内联字段错误并聚焦首错字段 | 保留非敏感名称/类型，不记录或日志打印遮罩 Value |
| 服务错误 | 保留最后有效脱敏列表并标 `stale`，提供显式重试 | 不反射后端内部堆栈或加密后端错误 |
| 无权限 403 | 隐藏无权限菜单，直达页面展示稳定拒绝态 | 不渲染写按钮，API 独立校验精确 Capability |
| 跨 Tenant 拒绝 | 返回统一低敏错误，不区分不存在与跨租户 | 请求与响应均不含 Tenant 选择器或他租户标识 |
| 冲突 409 | Drawer 标记数据过期，Rotate/Revoke 弹框提示重载 | 禁止静默替换 `If-Match` 自动覆盖 |
| 过期 401 | 触发 Shell 重新认证并立即清空输入中的遮罩 Value | 绝不自动重放含 Secret Value 的写请求 |
| 超时 | 列表标 `stale` 可重试；写操作保留幂等键提示核对结果 | 防止盲目换键导致重复创建或轮换 |
| 重试 | 用户显式触发重试，加载期间禁用重复点击 | 保持固定 Audience `praxis-secret` 边界 |
| 恢复 | 重新认证或重载最新 Version 后继续执行轮换/授权 | 成功后关闭 Dialog、清空 Value 并聚焦目标行 |

## 7 项 Design Review Gate 签核汇总

| 维度 | 签核结论 |
| --- | --- |
| 产品目标 | 通过：`praxis-secret` 独立拥有 Secret 与 Use Grant 生命周期，不回流 Console |
| 交互合理性 | 通过：单表格工作面 + 右侧 Drawer + 创建/轮换/授权 Dialog + 吊销 AlertDialog |
| 视觉层级 | 通过：沿用统一 Semantic Theme，薄边框高密度表格，无等权卡片墙 |
| 组件语义 | 通过：Radix Dialog/AlertDialog/Select + TanStack Table，0 处原生 `<select>`/`<input type="checkbox">`/`<details>` |
| 可访问性 | 通过：键盘打开/提交/Escape 关闭与焦点恢复、持久 Label、非颜色状态文案 |
| 国际化 | 通过：`en-US`/`zh-CN`/`ja-JP` 独立语言包 Key Parity，`Intl` 日期格式化 |
| 安全最小披露 | 通过：全程遮罩输入、无 Reveal/Copy Value、无 Tenant 选择器、严格白名单 Parser |

## 实现后验证回写（2026-12-14）

- **真实浏览器截图证据**：`final_step_96.png`（实测 `#secrets/tenant` 遮罩密码输入 Dialog、Drawer 与窄屏 `430x900` 响应式布局）、`final_step_65.png`（全模块壳层验证）。
- **自动化测试与静态检查**：`praxis-secret` 前端测试 `8/8` 通过；`tsc --noEmit` PASS；全仓 Radix 语义控件核查 `0` 处原生 `<select>`/`<input type="checkbox">`/`<details>`。
- **键盘路径实测**：`Tab` 遍历工具栏、表格行 `Enter`/`Space` 打开 Drawer、创建/轮换 Dialog 焦点圈定与 `Escape` 返回原触发按钮均通过。
- **状态矩阵与偏差**：加载、空态、字段错误、401/403/409、超时重试、遮罩清空及窄屏适配均通过验证；Use Grant 列表 API 已就绪并接入 Drawer，最终相对设计稿 **0 遗留偏差**。
