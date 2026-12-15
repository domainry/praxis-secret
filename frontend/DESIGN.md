# Praxis Secret 前端设计契约

## Identity

Praxis Secret 是 Secret Metadata、Owner Scope、Use Grant、轮换与吊销事实的唯一 Source Owner 工作面，运行于 Praxis Console 签名模块壳中。视觉承诺是“最小披露、高信噪比的密钥治理工作台”：严格隔离 Tenant/Owner 边界，将状态、版本、轮换时间与短期授权范围放在首位，绝不向浏览器回显或复制已保存的 Secret Value。

属性为克制、精确、零明文披露、高危动作可逆性透明；非目标是通用 KV 编辑器、明文 Reveal/Copy 面板、跨租户选择器、重阴影卡片墙或纵向堆叠内联表单。

## Color roles

- Canvas `#F6F7F8` (`--ps-canvas`)；Surface `#FFFFFF` (`--ps-surface`)；Subtle `#FAFAFA` (`--ps-subtle`)；Muted `#F1F3F5` (`--ps-muted`)。
- Text `#18191B` (`--ps-text`)；Secondary `#656970` (`--ps-secondary`)；Tertiary `#8C9198` (`--ps-tertiary`)。
- Border `#E1E3E6` (`--ps-border`)；Strong border `#CBD0D6` (`--ps-border-strong`)。
- Primary action `#315FB5` (`--ps-action`)；Hover `#264D96` (`--ps-action-hover`)；Focus `#78A0EA` (`--ps-focus`)。
- Semantic states：Success `#17734A` / `#EAF7F0`；Warning `#985B0C` / `#FFF4E2`；Danger `#AD342D` / `#FFF0EF`；Boundary Banner `#2E5188` / `#F5F8FE` (`#DBE4F4` border)。

Action blue 仅用于主操作与选中态；Danger red 专用于 Revoked、不可恢复吊销与错误提示；所有状态均配文本标签，不单独依赖颜色。

## Typography

- UI：`Inter, -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Hiragino Sans", "Yu Gothic UI", "Microsoft YaHei", sans-serif`，基准 `14px / 1.5`。
- Secret/Grant ID、Revision、Route/Connection Key 与时间戳：`"SFMono-Regular", Consolas, monospace`，`overflow-wrap: anywhere`。
- 层级：Page title `28px / 680`；Summary metric `27px / 680`；Modal/Drawer heading `19px` / Alert `18px`；Section `15px`；Body `14px`；Select/Boundary title `13px`；Label/Badge/Table header/Metadata/Hint `12px`（全站最小字号 `>= 12px`）。

## Geometry and rhythm

- 内容最大宽度 `1520px`，桌面页面内边距 `28px`（`<760px` 收敛为 `18px`），区块间距 `14px`–`18px`，控件间距 `>= 8px`。
- 控件高度：Input / Select Trigger `>= 38px`，Button `>= 36px`，Icon button `34px`，Table header `38px`，Table row `56px`。
- 圆角：Button/Input `7px`，Banner/Summary `9px`，Workspace `10px`，Modal/Alert `11px`，Badge `999px`。
- 1px 细边框定义区域边界；投影仅用于 Modal、AlertDialog、Drawer 与 Select Popover。

## Layout and responsiveness

- 发布两条独立路由：`/secrets/mine`（需 `secret.own.manage`）与 `/secrets/tenant`（需 `secret.tenant.manage`），不复刻 Console 侧边栏、顶栏或租户切换器。
- 主工作面依次为：Page Header（唯一主操作“创建”）、Owner Scope 安全边界横幅、三列只读摘要栏、工具栏（当前页搜索 + Radix Select 状态筛选）+ TanStack Table + 游标分页。
- 详情使用右侧 Drawer（最大 `600px`，`<760px` 占满 `100vw`），展示脱敏 Metadata 与 Use Grant 列表；新增、轮换与签发 Grant 使用居中 Dialog（最大 `560px`）；吊销 Secret/Grant 使用 AlertDialog（最大 `480px`）。
- `<760px` 时 Header、Summary、Toolbar、Detail Grid、Form Grid 与 Grant Card 自动收敛为单列，表格保持横向可滚动边界。

## Component contracts & High-risk states

- 所有交互控件均由 `src/components/ui/` 封装，使用 `@radix-ui/react-dialog`、`@radix-ui/react-alert-dialog`、`@radix-ui/react-select` 与 `@tanstack/react-table`，业务页面禁止裸 `<button>`/`<input>`/`<select>`/`<option>`/`<textarea>`。
- Tailwind 仅构建时启用并关闭 preflight，所有样式限定在 `.ps-*` 作用域，不污染宿主 Console。
- **No Reveal / No Copy Value**：后端永不返回已保存的 Secret Value，详情 Drawer 与列表严禁提供明文回显或复制按钮；创建与轮换 Dialog 的密钥输入固定 `type="password"`，提交成功、关闭或组件卸载时立即清空内存态，绝不写入 URL、Storage、错误对象或日志。
- **Rotation（轮换）**：仅从 Active Secret 详情进入独立 Dialog，提交新遮罩 Value 并携带强 `If-Match` 与 `Idempotency-Key`；`409` 版本冲突保留输入并提示重载，禁止静默覆盖。
- **Revocation（不可恢复吊销）**：吊销 Secret 或 Use Grant 必须经由 AlertDialog 二次确认，要求填写纯文本原因并明示关联 Use Grant 立即失效且不可恢复；Revoked Secret 只读，不再渲染轮换、签发 Grant 或重复吊销动作。
- **Use Grant**：限定精确 Route/Connection Key + Revision、固定白名单 Purpose 与最长 24 小时 TTL；列表按租户/Owner/Secret 三重隔离游标分页加载。
- 完整覆盖 Loading、Empty、Field error、401 过期、403 无权限、404/跨租户统一低敏拒绝、409 冲突、429 限流、超时、依赖不可用与显式重试状态。

## Motion and accessibility

- Overlay 淡入 `120ms ease-out`，`prefers-reduced-motion: reduce` 禁用动画。
- 所有可交互元素与可聚焦表格行具备 `3px` 清晰 `:focus-visible` 焦点环。
- Radix Dialog / AlertDialog / Select 提供完整 Focus Trap、`Escape` 关闭、`aria-modal`、`aria-label` 与关闭后焦点恢复；`en-US`、`zh-CN`、`ja-JP` 三语 Catalog Key 严格一致。

## 列表与详情

个人与组织范围在标题区明确区分。计数和搜索仅描述已载入的当前页。列表优先显示名称、状态、类型、版本与轮换时间，完整标识和授权记录在详情中核对。手机按字段重排，保留行级键盘操作。创建、轮换和撤销仍在独立确认流程中完成。
