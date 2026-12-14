# 关于 NCF

<img src="./images/logo.png" width="300" />

NeuCharFramework（NCF）是一套面向 AI 原生应用的企业级通用 .NET 基础平台，以 DDD 和 XNCF 高度模块化架构为底座，按需组合 AI 模型、知识库与 RAG、Prompt、智能体协作、Function Calling、MCP、工作流、沙箱与 Workspace 等能力；同时提供缓存、数据库、仓储、服务、验证、权限、多租户及管理后台等企业级基础设施，帮助开发者快速构建、持续扩展经得起长期演进的业务系统。

NCF Web 项目模板：[![Senparc.NCF.Template](https://img.shields.io/nuget/vpre/Senparc.NCF.Template?label=Senparc.NCF.Template)](https://www.nuget.org/packages/Senparc.NCF.Template/)

XNCF 模块模板：[![Senparc.Xncf.XncfBuilder.Template](https://img.shields.io/nuget/vpre/Senparc.Xncf.XncfBuilder.Template?label=Senparc.Xncf.XncfBuilder.Template)](https://www.nuget.org/packages/Senparc.Xncf.XncfBuilder.Template/)

## 理念：简单、灵活、可扩展

### 简单

提供健壮、耐造的底层框架，不追求完美，但一定要实用。

### 灵活

更加严格的 DDD 模式设计，结合模块化应用灵活应对变化。

### 可扩展

提供高度模块化的架构，1 键安装、1 秒集成。

## 支持的 .NET 版本

当前 NCF 开发基线使用 .NET 10。升级旧项目时，请同时核对 SDK、NuGet 包、数据库驱动、CI 与部署运行时。

## 支持的数据库

目前已支持 SQLite、SQL Server、MySQL、PostgreSQL、Oracle、达梦（Dm） 等数据库。

[更多数据库设置信息](/zh/start/database/setting)

## 开源协议

Apache License V2.0

**100% 开源，支持商用**

## 源码地址

|                   | GitHub                                                                     | Gitee                                                                     | 说明                                                                                                                                                 |
| ----------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| NCF Web 模板      | [NCF](https://github.com/NeuCharFramework/NCF)                             | [NCF](https://gitee.com/NeuCharFramework/NCF)                             | 可直接用于开发的基础代码框架，常规开发只需要下载此项目或[使用模板创建项目](/zh/start/start-develop/get-ncf-template.html#方法一-从命令行安装-推荐)。 |
| NcfPackageSources | [NcfPackageSources](https://github.com/NeuCharFramework/NcfPackageSources) | [NcfPackageSources](https://gitee.com/NeuCharFramework/NcfPackageSources) | `NCF 模板`项目所引用的基础库代码，以 Nuget 包形式发布，被 `NCF 模板`引用，同样 100% 开源，如需深度开发或研究基础原理可以下载。                       |

注意：上述项目主分支为 GitHub 项目，Gitee 项目为镜像，更新可能存在延迟。

> 当前快速更新分支：[Developer](https://github.com/NeuCharFramework/NCF/tree/Developer)

## 说明

> NCF 由盛派（Senparc）团队多年迭代的 SenparcCore 整理而来，现已演进为面向 .NET 10 的高度模块化框架，并在多类大中型应用中持续验证。欢迎提交反馈、文档与代码贡献。

<center><img src="https://dev.senparc.com/images/NCF/login.jpg" /></center>

> 我们欢迎第三方开源组件提供自己的解决方案，我们将会测试并集成到 NCF 中。

## QQ 技术交流群

<img src="https://sdk.weixin.senparc.com/images/QQ_Group_Avatar/NCF/QQ-Group.jpg" width="380" />
