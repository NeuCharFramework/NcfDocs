# NCF Template 投影与发布验证

> 本页面向维护人员，说明如何把可运行的
> `NcfWebAdminBaseline` 转换为独立 `NeuCharFramework/NCF` 仓库使用的
> 可发布后端内容。

## 职责边界

两个仓库保留不同职责：

| 范围                                  | 权威来源                      |
| ------------------------------------- | ----------------------------- |
| 框架和 XNCF 源码                      | `NcfPackageSources`           |
| 使用源码项目引用的集成构建            | `tools/NcfWebAdminBaseline`   |
| Template 元数据、发布说明和发布流水线 | `NCF`                         |
| 最终 `dotnet new` 模板包              | `NCF/src/NCF.Template.csproj` |

`NCF/src/back-end` 是共享后端内容的发布投影，不应再次成为同一份实现代码的
手工维护副本。只属于模板的文件可以继续由 NCF 仓库负责。

## 工具

确定性的投影工具位于：

```text
tools/NcfTemplateProjection/
```

旧的 `NcfWebAdminSyncTool` 仍然保留，用于兼容原有交互式流程；新的修改应优先
使用 `NcfTemplateProjection`。

## 日常流程

在 `NcfPackageSources` 仓库根目录执行：

```bash
# 1. 查看源码与目标的投影计划。
tools/NcfTemplateProjection/run-template-projection.sh plan

# 2. 检查现有 NCF 投影是否发生漂移。
tools/NcfTemplateProjection/run-template-projection.sh check

# 3. 确认目标工作区干净后生成 NCF 投影。
tools/NcfTemplateProjection/run-template-projection.sh generate
```

默认目标为同级检出目录：

```text
../NCF/src/back-end
```

目标仓库存在未提交修改时，工具默认拒绝覆盖。这是有意的保护机制；只有在确认
并保留 NCF 独立修改后，才可以显式使用 `--allow-dirty-target`。

## 项目文件转换

Baseline 使用 `ProjectReference`，便于源码项目一起构建；Template 使用
`PackageReference`，避免用户生成的项目依赖开发者本地源码路径。

投影清单位于：

```text
tools/NcfTemplateProjection/template-projection.json
```

清单控制：

- 源目录和目标目录；
- 投影时排除的运行时文件和开发文件；
- 使用 XML 转换的项目文件；
- Template 仓库中仍保留为本地项目引用的项目；
- 有意跳过的项目引用；
- 用于报告孤儿文件的目标目录前缀。

项目文件通过 XML 解析，不使用大范围字符串替换。默认保留目标文件当前的稳定
包版本，使正式 Template 投影与现有 NCF 包版本兼容。

### 本地 XNCF 项目

需要以源码形式进入 Template 的本地 XNCF 项目可以显式声明：

```json
{
  "localProjects": [
    {
      "source": "src/Extensions/Example.Xncf.Module",
      "target": "Example.Xncf.Module",
      "projectFile": "Example.Xncf.Module.csproj",
      "solutionFolder": "XncfModules"
    }
  ]
}
```

投影工具会复制项目目录、生成项目文件，并在项目尚未存在时将其加入
`NCF.sln`。如果某个 `ProjectReference` 指向 `localProjects` 中声明的项目，
工具会把它改写为生成后 NCF 后端目录中的相对项目引用；其他源码引用仍由项目
转换规则决定是否转换为 NuGet 包引用。

## 版本管理与生成日志

Template 版本的源码权威配置为：

```text
tools/NcfTemplateProjection/template-version.json
```

普通生成不会自动递增版本。需要显式指定递增：

```bash
tools/NcfTemplateProjection/run-template-projection.sh plan \
  --version-bump patch

tools/NcfTemplateProjection/run-template-projection.sh generate \
  --version-bump patch
```

支持 `patch`、`minor` 和 `major` 三种递增方式。目标 NCF 仓库存在且工作区
干净时，工具会同步更新 `NCF/src/NCF.Template.csproj`，并在下面的目录写入
本地 JSON 生成记录：

```text
tools/NcfTemplateProjection/logs/
```

日志包含旧版本、新版本、源码提交号、目标路径、项目转换、本地项目、警告和
错误。该日志目录仅用于本地审计，已排除在源码版本控制之外。

投影状态同样保存在 `tools/NcfTemplateProjection/state/`。生成后的 NCF
Template 不再包含内部 `.ncf-template-projection.json` 标记文件。

## 使用当前源码进行包验证

如果要使用当前检出源码构建的包验证最终 Template 形态，可以使用源码版本：

```bash
tools/NcfTemplateProjection/run-template-projection.sh generate \
  --target-root /path/to/clean/ncf-backend \
  --package-version-mode source \
  --pack-local-packages
```

`--pack-local-packages` 会先对 `src/NcfPackageSources.sln` 执行
`dotnet pack`，并把包写入 `tools/NcfTemplateProjection/local-feed/`。
生成的项目文件使用源码项目版本，因此本地 feed 中的包版本就是 Template
实际引用的版本。不要把这些开发包推送到 NuGet.org。

完整验证边界为：

1. 构建并测试使用源码项目引用的 Baseline；
2. 把源码项目打包到临时本地 feed；
3. 使用源码包版本生成 Template 投影；
4. 使用指定的本地包源和允许的外部包源恢复、构建生成的 NCF 后端；
5. 执行 `NCF/src/NCF.Template.csproj` 的 `dotnet pack`；
6. 使用 `dotnet new install` 安装生成的 `.nupkg`；
7. 创建临时示例项目并执行 restore/build。

本地构建或生成包只能证明本地编译和打包，不能证明已经发布到 NuGet、创建
GitHub Release、完成部署运行或通过鉴权后的真实端到端验证。

## 在 CI 中执行 `check`

发布投影被接受前，CI 应执行 `plan` 和 `check`。推荐链路：

```text
NcfPackageSources 修改
    -> Baseline 构建/测试
    -> 投影检查或生成投影 PR
    -> NCF Template 构建/测试
    -> 正式 NCF 发布
```

人工审核重点应是生成后的差异、包版本和 Template 专属文件，不应再逐个手工
判断所有复制源码文件。

## 孤儿文件与清理

`plan` 会报告目标目录中属于配置所有权范围、但源 Baseline 已不存在的文件。
`generate` 默认会删除这些属于投影范围的文件，使生成后的后端保持干净。
运行时目录、开发文件和明确排除的路径会保留。

如果只是特殊的本地测试需要保留孤儿文件，可以使用 `--no-prune`：

```bash
tools/NcfTemplateProjection/run-template-projection.sh generate --no-prune
```

生成前必须审核孤儿列表。运行时数据、用户文件、发布专用文件和 NCF 自有文件
应先加入忽略路径，避免被清理。

## 回退与排查

- 生成前先在两个仓库分别执行 `git status`。
- 优先使用干净的 NCF 工作区或临时检出目录。
- `check` 发现漂移后，先查看生成差异，再决定修改哪一侧。
- 如果某个文件明确只由 NCF 维护，应从投影所有权中移除，而不是反复做反向同步。
- 在投影清单逐步完善期间，旧的 `NcfWebAdminSyncTool` 继续作为兼容入口保留。
