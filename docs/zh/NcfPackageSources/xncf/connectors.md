# 连接器：受控接入外部工具

<a id="help-connectors"></a>

## 连接器配置页

`Senparc.Xncf.Connectors` 把外部工具账号保存为可选择的“连接器”。连接器类型
由已安装的模块提供；本页负责保存账号、保护密钥、启用动作，以及决定它是否可被
Chat、Workflow 或 Agent 模板使用。

连接器配置页仅允许 `AdminSuperAdmin` 使用。普通模块用户不应配置共享凭据。

## 可扩展架构

一个连接器目录统一承载两类来源：

1. **XNCF Provider**：实现 `IConnectorProvider`，适合强类型、由业务模块维护
   的专有 API。Provider 负责声明配置字段、动作与参数，执行连接测试和业务调用，
   并通过依赖注入注册。
2. **MCP Provider**：由已启用的 MCP Endpoint 动态生成。Connector 只依赖
   `Senparc.Xncf.MCP.Abstractions` 中的 `IMcpEndpointGateway`，不会直接创建 MCP
   transport，也不会直接读取 Endpoint 凭据。MCP 最近一次工具发现结果会被投影为
   Connector 动作和参数。

这样可以把传输协议、MCP 工具调用与外部鉴权统一留在 MCP 模块；Connector 只保存
Endpoint 引用、允许的动作、显示信息和连接器级授权。MCP 模块未启用时，原有 XNCF
Provider 仍可正常使用，MCP 模板会自动隐藏。

## MCP 模板与已有连接

连接器页面内置 GitHub、通用 Streamable HTTP、SSE 和 NCF 本站 MCP 模板。选择模板，
填写端点和可选 Token，点击 **测试并创建** 后，系统会：

1. 在 MCP 模块中保存 Endpoint；
2. 使用 ASP.NET Core Data Protection 加密鉴权配置；
3. 测试连接并自动发现工具；
4. 把发现到的 MCP 工具作为动作，创建一个 Connector 实例。

已经在 MCP Manager 中配置的 Endpoint 会直接出现在 **可用类型** 中，不会复制
凭据。可以像普通连接器一样选择它并限定允许 AI 使用的工具。工具定义变更时，
应重新测试 Endpoint，并重新检查连接器启用动作。

高级鉴权可通过 MCP Endpoint API 传入 JSON：支持 `token`（Bearer）、自定义
`headerName` + `value`、`headers` 对象，或 `username` + `password` Basic Auth。
Connector 的快速创建界面提供最常用的 Bearer Token。MCP 目录 DTO 与 Connector
实例视图都不会返回凭据明文。

## 第一次配置

1. 安装并启用提供连接器类型的模块。
2. 打开 **连接器**，选择 **配置这个连接器**。
3. 填写容易识别的名称，例如 `总部企业微信`。
4. 填写账号字段和密钥。密钥保存在服务端，编辑时不会以明文返回。
5. 只选择这个账号真正允许执行的动作。
6. 启用连接器并保存。
7. 点击 **测试**，确认外部服务接受凭据后，再在 Chat、Workflow 或 Agent
   模板中选择它。

已经保存的密钥如果留空，表示继续使用旧密钥；要替换密钥时输入新值。删除连接器
后，已有 Agent 引用也会停止工作。

### 第一次测试的安全顺序

如果还在整理凭据，可以先保存为禁用状态。保存后先测试一个影响较小的动作，
确认无误再让 Chat、Workflow 或 Agent 使用。测试成功只说明服务器当时接受了这个动作；
不代表所有动作都安全、不代表所有用户都有权限，也不代表外部服务一直可达。

编辑窗显示掩码密钥时，不要把掩码文字复制回输入框。留空表示继续保留服务端旧密钥；
密钥轮换后请输入新值。不要把外部服务密钥放进连接器名称、备注、Workflow 输入、
Agent 提示词、导出配置或截图。

## 权限如何生效

连接器页面只控制某个账号允许执行哪些动作，并不自动授予所有用户调用权限。
调用方仍需经过自己的授权和策略检查：

- Chat 可以在单次对话中进一步收窄动作范围；
- Workflow 在 Function 节点中选择连接器和动作；
- Agent 模板决定某个智能体可以使用哪些连接器。

请把连接器密钥和动作权限按生产凭据管理：遵循最小权限原则，通过外部服务轮换
密钥；修改或删除连接器后，检查 Agent 和 Workflow 的引用。

## 排障顺序

| 现象                   | 优先检查                                          |
| ---------------------- | ------------------------------------------------- |
| 没有连接器类型         | 是否安装并启用了注册该类型的模块。                |
| 保存被拒绝             | 名称、必填字段和动作值是否完整。                  |
| 测试失败               | 外部账号、网络、密钥是否已轮换，以及服务端日志。  |
| Chat 或 Agent 无法选择 | 连接器是否启用，以及调用方策略是否允许该动作。    |
| 删除后仍有引用         | 在 Agent 模板或 Workflow 节点中删除或替换旧引用。 |
| MCP Endpoint 没有工具  | 在 MCP Manager 中重新测试，并检查 Endpoint 类型和鉴权。 |
| Token 已变更           | 修改 MCP Endpoint，而不是 Connector 实例，已有引用可保持不变。 |

连接器模块负责保存配置和派发动作；外部服务的账号权限、网络可达性、限流和
提供方行为仍由外部系统决定。

<a id="help-microsoft365"></a>

## Microsoft 365 个人连接器

内置的 **Microsoft 365** Connector 适用于员工在自己 Windows、macOS 或 Linux
电脑上独立运行的单用户 NCF。它不需要 Power Automate，也不要求 NCF 对外开放
端口；NCF 只对 Microsoft 身份平台和 Microsoft Graph 发起出站 HTTPS 请求。

> 此连接器以“每个员工一套 NCF”为边界。不要把一个员工的 Token 放到共享的
> 多用户或服务器部署中。集中多用户部署必须另外实现按用户归属、授权策略和
> 审计，不能复用共享个人 Token。

### Microsoft Entra 管理员一次性配置

组织管理员只需要配置一次 NCF 应用：

1. 打开 **Microsoft Entra 管理中心 → 标识 → 应用程序 → 应用注册**，
   创建应用注册。
2. 单租户场景选择 **仅此组织目录中的帐户**；跨组织多租户仅在明确需要时使用。
3. 在 **身份验证** 中添加 **移动和桌面应用程序** 平台，填写 NCF 页面显示的
   完整重定向 URI，并启用“允许公共客户端流”。
4. 初期只添加以下委派 Microsoft Graph 权限：
   - `User.Read`
   - `Mail.Read`
   - `Calendars.Read`
   - `Tasks.Read`
   - `offline_access`（登录时自动请求）
5. 如果租户要求管理员同意，请集中同意这些委派权限。不要用 `Mail.Read.All`、
   `Calendars.Read.All`、`Group.Read.All` 或应用权限作为捷径。
6. 分发给员工的 NCF 只需要 Application（Client）ID 和 Tenant ID；Client
   Secret 不得复制到员工电脑。

Microsoft 官方参考：

- [注册应用程序](https://learn.microsoft.com/zh-cn/entra/identity-platform/quickstart-register-app)
- [桌面应用身份验证](https://learn.microsoft.com/zh-cn/entra/identity-platform/scenario-desktop-overview)
- [Microsoft Graph 委派权限](https://learn.microsoft.com/zh-cn/graph/permissions-reference)

### 员工登录

1. 打开 **连接器**，选择 **Microsoft 365**，保存 Client ID 和 Tenant ID。
2. 确认 NCF 显示的回调地址与 Entra 注册的 Redirect URI 完全一致。反向代理
   必须保留原始协议、主机、端口与路径。
3. 点击 **连接 Microsoft 365**。
4. NCF 使用系统浏览器打开 Microsoft 登录页。员工使用自己的工作账号，并按
   要求完成 MFA 或条件访问。
5. Microsoft 回调本机 NCF。NCF 校验加密的 PKCE State、交换一次性 Code，
   随后把个人 Token 加密保存到本机，并显示连接账号。
6. 点击 **测试**。成功只表示可以调用 Graph `/me`，并不代表所有可选动作都已授权。

NCF 不会把 Access Token 或 Refresh Token 放进页面、Workflow、Agent Prompt、
执行日志、Connector 导出或错误消息。Unix 系统中，保护后的 Token 文件只允许
当前操作系统用户读写。断开连接会删除该本地文件。

### 可用动作

连接器可向 Workflow/Agent 提供：

| 动作 | 数据与默认行为 |
| --- | --- |
| 读取每日数据摘要 | 指定时间范围的 Outlook 邮件、日历、Planner 任务和未完成 To Do |
| 读取 Outlook 邮件 | 收件箱元数据；默认不读取完整正文，减少泄露风险 |
| 读取 Outlook 日历 | 日历事件、组织者、位置和网页链接 |
| 读取 Planner 任务 | 分配给当前登录用户的任务 |
| 读取 To Do 任务 | 当前用户可见的任务列表及未完成任务 |
| 发送摘要给自己 | 使用当前用户邮箱给本人发纯文本邮件；默认关闭 |

`startTime`、`endTime` 接受 ISO 日期时间。未填写时，邮件和日历查询默认使用
当前 UTC 日期，最大查询范围为 31 天。

### 每日简报 Workflow

1. 创建 Workflow，选择 **间隔触发器**。
2. 调度模式选择 **每天固定时间**，填写 `09:00`，时区使用 `Asia/Shanghai`
   这样的 IANA 名称。
3. 添加 Connector Function 节点，选择 **Microsoft 365 / 读取每日数据摘要**。
4. 连接 Agent 节点，让它识别重点、逾期任务、会议冲突和今天的下一步行动。
5. 添加 **发送 NeuBell**。
6. 如果还要邮件通知，再添加 **发送摘要给自己**。启用动作后需重新连接一次
   Microsoft 365，以获得单独的委派 `Mail.Send` 授权。

邮件动作只发给当前连接的用户，不能让 Workflow 指定任意收件人。电脑睡眠或
NCF 未运行时不会准点执行；NCF 重新启动后会补偿执行一次当天错过的任务，然后
推进到下一天。是否允许电脑自动唤醒由操作系统策略决定。

### 排障与安全

| 现象 | 处理 |
| --- | --- |
| Microsoft 拒绝回调 | 在 Entra 注册 NCF 显示的完整回调 URI，并启用公共客户端流。 |
| `AADSTS...consent_required` | 添加对应委派权限，并按租户策略完成管理员同意。 |
| Token 无法解密 | ASP.NET Core Data Protection Key 或本地用户配置已变化；断开后重新连接。 |
| Graph 返回 403 | 启用新动作后重新连接，并确认 `Tasks.Read` 或 `Mail.Send` 已同意。 |
| 浏览器在另一台电脑打开 | 必须使用能访问同一本机 NCF Origin 的浏览器，或配置受保护的反向代理。 |
| Windows/macOS/Linux 登录用户改变 | 使用目标员工账号登录 NCF 并重新连接，不得复用上一系统用户的 Token 文件。 |

Connector 页面仍仅允许管理员使用。NCF 不会分发管理员 Access Token、Client
Secret 或其他员工的个人 Token。

## 实现自定义方法

由 NCF 模块提供的 API 建议注册一个 `IConnectorProvider`：

```csharp
services.AddSingleton<IConnectorProvider, MyCustomConnector>();
```

`Describe()` 使用稳定 key、resx 本地化标签和易序列化的参数；`TestAsync()`
只负责验证配置；`InvokeAsync()` 执行单个受权限约束的动作并返回可序列化结果。
如果目标是第三方 MCP Server，优先直接注册 Endpoint，而不是重新实现 Provider
适配层；MCP 模块已经统一负责传输、凭据、发现和工具调用。
