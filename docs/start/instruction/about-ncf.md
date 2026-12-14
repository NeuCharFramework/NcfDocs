# About NCF

<img src="./images/logo.png" width="300" />

NeuCharFramework (NCF) is an enterprise-grade, general-purpose .NET platform for building AI-native applications. Built on DDD and a highly modular XNCF architecture, it lets developers compose AI models, knowledge bases and RAG, prompts, agent collaboration, function calling, MCP, workflows, sandboxes, and Workspace capabilities as needed. It also provides enterprise infrastructure for caching, databases, repositories, services, validation, permissions, multi-tenancy, and administration, helping developers build business systems that can evolve over time.

NCF Web Project Template: [![Senparc.NCF.Template](https://img.shields.io/nuget/vpre/Senparc.NCF.Template?label=Senparc.NCF.Template)](https://www.nuget.org/packages/Senparc.NCF.Template/)

XNCF Module Template: [![Senparc.Xncf.XncfBuilder.Template](https://img.shields.io/nuget/vpre/Senparc.Xncf.XncfBuilder.Template?label=Senparc.Xncf.XncfBuilder.Template)](https://www.nuget.org/packages/Senparc.Xncf.XncfBuilder.Template/)

## Philosophy: Simple, Flexible, Extensible

### Simple

Provide a robust and durable underlying framework, not pursuing perfection, but must be practical.

### Flexible

Stricter DDD model design, combined with modular applications to flexibly respond to changes.

### Extensible

Provide a highly modular architecture, one-click installation, one-second integration.

## Supported .NET Versions

The current NCF development baseline targets .NET 10. When upgrading an older project, verify the SDK, NuGet packages, database providers, CI, and deployment runtime together.

## Supported Databases

Currently supports SQLite, SQL Server, MySQL, PostgreSQL, Oracle, Dameng (Dm), and other databases.

[More database settings information](../../start/database/setting)

## Open Source License

Apache License V2.0

**100% open source, commercial use supported**

## Source Code

|                   | GitHub                                                                     | Gitee                                                                     | Description                                                                                                                                                                                                                               |
| ----------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NCF Web Template  | [NCF](https://github.com/NeuCharFramework/NCF)                             | [NCF](https://gitee.com/NeuCharFramework/NCF)                             | Basic code framework for direct development; download the project or [create one from the template](/start/start-develop/get-ncf-template.html#method-1-install-from-command-line-recommended).                                           |
| NcfPackageSources | [NcfPackageSources](https://github.com/NeuCharFramework/NcfPackageSources) | [NcfPackageSources](https://gitee.com/NeuCharFramework/NcfPackageSources) | The basic library code referenced by the `NCF Template` project, released in the form of Nuget packages, referenced by the `NCF Template`, also 100% open source, can be downloaded for deep development or research on basic principles. |

Note: GitHub is the primary repository. Gitee is a mirror and can be delayed.

> Current fast update branch: [Developer](https://github.com/NeuCharFramework/NCF/tree/Developer)

## Description

> NCF evolved from SenparcCore, which the Senparc team has iterated for many years. It is now a highly modular framework targeting .NET 10 and is continuously validated in a range of medium and large applications. Feedback, documentation, and code contributions are welcome.

<center><img src="https://dev.senparc.com/images/NCF/login.jpg" /></center>

> We welcome third-party open-source components to provide their solutions, which we will test and integrate into NCF.

## QQ Technical Exchange Group

<img src="https://sdk.weixin.senparc.com/images/QQ_Group_Avatar/NCF/QQ-Group.jpg" width="380" />
