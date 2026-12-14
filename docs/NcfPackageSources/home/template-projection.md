# NCF Template Projection and Release Validation

> This is the maintainer workflow for converting the runnable
> `NcfWebAdminBaseline` into the publishable backend content used by the
> independent `NeuCharFramework/NCF` repository.

## Responsibility boundaries

The repositories keep different responsibilities:

| Area                                                               | Authority                     |
| ------------------------------------------------------------------ | ----------------------------- |
| Framework and XNCF source code                                     | `NcfPackageSources`           |
| Source-referencing integration build                               | `tools/NcfWebAdminBaseline`   |
| Publishable Template metadata, release notes, and release pipeline | `NCF`                         |
| Final `dotnet new` package                                         | `NCF/src/NCF.Template.csproj` |

`NCF/src/back-end` is a release projection of the shared backend content. It
must not become a second hand-maintained copy of the same implementation.
Template-only files may remain owned by the NCF repository.

## Tool

The deterministic projection tool is:

```text
tools/NcfTemplateProjection/
```

The older `NcfWebAdminSyncTool` remains available for compatibility with the
legacy interactive workflow. New changes should use `NcfTemplateProjection`.

## Daily workflow

Run these commands from the `NcfPackageSources` repository root:

```bash
# 1. Inspect the planned source and target relationship.
tools/NcfTemplateProjection/run-template-projection.sh plan

# 2. Fail when the existing NCF projection has drifted.
tools/NcfTemplateProjection/run-template-projection.sh check

# 3. Generate the NCF projection after the target worktree is clean.
tools/NcfTemplateProjection/run-template-projection.sh generate
```

The default target is the sibling checkout:

```text
../NCF/src/back-end
```

The tool refuses to overwrite a target repository with uncommitted changes.
This is intentional: inspect and preserve independent NCF work before using
`--allow-dirty-target`.

## Project file transformation

The baseline uses `ProjectReference` so source projects can be built together.
The Template uses `PackageReference` so a generated user project does not
depend on the private source checkout.

The projection manifest is:

```text
tools/NcfTemplateProjection/template-projection.json
```

It controls:

- source and target roots;
- runtime and development files excluded from the projection;
- project files that receive XML transformation;
- project references that remain local to the Template repository;
- project references that are intentionally skipped;
- owned target prefixes used for orphan reporting.

Project files are parsed as XML. The tool does not use broad text replacement.
Existing target package versions are retained by default. This keeps a stable
release projection compatible with the current NCF package set.

### Local XNCF projects

Local XNCF projects that must ship as source in the Template can be declared
explicitly:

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

The projection copies the project tree, generates its project file, and adds
the project to `NCF.sln` when it is absent. Package-based XNCF dependencies
remain governed by the project transformation rules. A `ProjectReference`
whose source project is declared in `localProjects` is rewritten to the
corresponding relative project path inside the generated NCF backend.

## Versioning and generation logs

The Template version source of truth is:

```text
tools/NcfTemplateProjection/template-version.json
```

Normal generation does not increment the version. Use an explicit bump:

```bash
tools/NcfTemplateProjection/run-template-projection.sh plan \
  --version-bump patch

tools/NcfTemplateProjection/run-template-projection.sh generate \
  --version-bump patch
```

Supported bumps are `patch`, `minor`, and `major`. The tool updates
`NCF/src/NCF.Template.csproj` when the target NCF repository is available and
clean. It also writes a local JSON generation record under:

```text
tools/NcfTemplateProjection/logs/
```

The log records the old and new versions, source revision, target paths,
project transforms, local projects, warnings, and errors. The log directory is
local-only and is excluded from source control.

Projection state is also kept under
`tools/NcfTemplateProjection/state/`. The generated NCF Template does not
contain an internal `.ncf-template-projection.json` marker.

## Current-source package validation

To test the final Template shape against packages built from the current
checkout, use source versions and a private local feed:

```bash
tools/NcfTemplateProjection/run-template-projection.sh generate \
  --target-root /path/to/clean/NCF/src/back-end \
  --target-repository-root /path/to/clean/NCF \
  --package-version-mode source \
  --pack-local-packages
```

`--pack-local-packages` first runs `dotnet pack` on
`src/NcfPackageSources.sln` and writes the packages to
`tools/NcfTemplateProjection/local-feed/`. The generated project files use the
source project versions, so the local feed contains the exact package versions
that the Template references. Do not push these development packages to
NuGet.org.

The complete validation boundary is:

1. build and test the source-referencing baseline;
2. pack the source projects into a private local feed;
3. generate the Template projection with source package versions;
4. restore and build the generated NCF backend using only the intended local
   package source plus approved external sources;
5. pack `NCF/src/NCF.Template.csproj`;
6. install the generated `.nupkg` with `dotnet new install`;
7. create a temporary sample project and restore/build it.

A local build or package only proves local compilation and package generation.
It does not prove NuGet publication, GitHub Release creation, deployed runtime
behavior, or authenticated end-to-end behavior.

## `check` in CI

CI should run `plan` and `check` before a release projection is accepted.
The recommended ownership model is:

```text
NcfPackageSources change
    -> baseline build/test
    -> projection check or generated projection PR
    -> NCF Template build/test
    -> formal NCF release
```

The human review should focus on the generated diff, package versions, and
Template-only files. It should not require manually reconciling every copied
source file.

## Orphans and pruning

`plan` reports target files inside the configured owned prefixes that no longer
exist in the baseline. `generate` removes these owned files by default so the
generated backend is clean. Runtime, development, and explicitly ignored paths
are retained.

Use `--no-prune` only for an exceptional local test:

```bash
tools/NcfTemplateProjection/run-template-projection.sh generate --no-prune
```

Review the orphan list before generation. Runtime data, user files, release-only
files, and NCF-specific files must be included in the ignored paths before
generation.

## Rollback and troubleshooting

- Check both repositories with `git status` before generation.
- Prefer a clean NCF worktree or a temporary checkout.
- If `check` reports drift, inspect the generated diff before choosing a
  source-of-truth change.
- If a target file is intentionally maintained only by NCF, remove its path
  from the projection ownership scope rather than repeatedly reverse-syncing
  it.
- Keep the old `NcfWebAdminSyncTool` only for legacy cases while the projection
  manifest is being expanded.
