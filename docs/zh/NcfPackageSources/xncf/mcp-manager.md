# MCP Manager：服务查看与客户端连接

<a id="help-mcp-manager"></a>

## MCP Manager 管理页

本页有两类不同对象：“本站发布的 MCP”只读展示宿主实际映射的服务、模块、路由和访问端点，
可筛选、刷新和复制地址；发布开关及权限由所属模块管理。
“客户端连接配置”管理 NCF 连接外部 MCP 的 Endpoint，可新增、编辑、启用、测试或删除。
不要在客户端列表中寻找本站服务的发布开关，也不要把复制地址当作已经完成鉴权。
MCP 协议及 Server 开发方式另见 [MCP 模块](../../MCP/home/index.md)。

<a id="help-mcp-connections"></a>

## MCP 客户端连接配置

此问号对应连接外部服务的编辑器。选择“新增 Endpoint”，填写唯一名称、端点地址、
端点类型及可选协议版本、描述和授权配置；“保存前测试”检查当前表单，“保存”才保存连接。
列表的启用开关与“测试”不同；最近测试状态、工具数量和详情用于诊断连接。
连接或调用工具前核对目标端点。列表中存在地址不代表匿名或公网可访问。
参见 [MCP 基础使用](../../MCP/basic-usage.html)。

## 凭据处理与 Connector 互操作

MCP 鉴权 JSON 在持久化前通过 ASP.NET Core Data Protection 加密。Endpoint
列表接口只返回 `authConfigured`，不再返回 Token 或原始鉴权 JSON。编辑时留空
表示继续使用已有凭据，输入新 Token 则执行轮换。旧版本已存在的明文记录仍可读取，
并会在下一次保存时迁移为加密存储。

MCP 模块通过 `Senparc.Xncf.MCP.Abstractions` 发布 `IMcpEndpointGateway`。
其他模块只需要依赖抽象包，即可读取脱敏 Endpoint 元数据、测试连接并调用已发现
工具，不需要引用 MCP 的具体实现。Connector 正是通过这个边界动态生成 MCP
连接器，并在页面中支持从模板快速创建。

Connector 的动作授权是叠加式约束：MCP 连接只负责访问远端服务；Connector
的启用动作列表和 Agent/Chat 绑定决定调用者最终可以暴露哪些工具。
