import type { SidebarConfig } from '@vuepress/theme-default'

export const sidebarEn: SidebarConfig = {
  '/start/': [
    {
      text: 'NCF Overview',
      children: [
        '/start/home/index.md',
        '/start/instruction/about-ncf',
        '/start/instruction/environment',
        '/start/instruction/front-mode',
        '/start/instruction/index_xncf',
      ],
    },
    {
      text: 'Prepare Development',
      children: [
        '/start/start-develop/get-ncf-template',
        '/start/start-develop/run-ncf',
        '/start/start-develop/run-ncf-with-cli',
        '/start/start-develop/install-app',
        '/start/start-develop/admin-login',
        '/start/start-develop/admin-background',
        '/start/start-develop/appsettings',
        '/start/start-develop/admin-module-manage',
        '/start/start-develop/get-docs',
      ],
    },
    {
      text: 'Configuration',
      children: [
        '/start/developer/entrance',
        '/start/database/setting',
        '/start/config/appsettings',
        '/start/config/docker',
        '/start/config/dapr',
        '/start/config/mutiple-tenant',
        '/start/config/redis',
      ],
    },
    {
      text: 'Template-Based Development',
      children: [
        '/start/xncf-develop/thought',
        '/start/xncf-develop/about-xncf',
        '/start/xncf-develop/contracts-and-interfaces',
        '/start/xncf-develop/create-xncf',
        '/start/xncf-develop/isolated-xncf-development',
        '/start/xncf-develop/about-custom-xncf',
        '/start/xncf-develop/dev-xncf',
        '/start/xncf-develop/update-xncf',
        '/start/xncf-develop/invoke-between-modules',
        '/start/xncf-develop/publish_xncf_modules_to_nuget',
        '/start/xncf-develop/update_basic_library',
        '/start/developer/xncf_module',
        '/start/developer/embedded_static_to_ncf',
        '/start/developer/issue_local_nuget',
        '/start/developer/advanced',
      ],
    },
    {
      text: 'Database',
      children: [
        '/start/database/setting',
        '/start/database/mutil_database_support',
        '/start/database/appoint_database',
        '/start/database/add_migration_for_service_project',
        '/start/database/mutil_database_principle',
        '/start/database/database_plant',
        '/start/database/add_migration_with_database_plant',
      ],
    },
    {
      text: 'Unit Testing',
      children: [
        '/start/unit-test/introduce',
        '/start/unit-test/development',
        '/start/unit-test/advanced',
        '/start/unit-test/attachment',
      ],
    },
    {
      text: 'Q&A',
      children: ['/start/qa/explanation_of_terms', '/start/qa/common_problem'],
    },
    {
      text: 'Release',
      children: [
        '/start/release/new_function',
        '/start/release/update',
        '/start/release/log',
      ],
    },
  ],
  '/Front/': [
    {
      text: 'Preparation',
      children: ['/Front/home/ready.md'],
    },
    {
      text: 'Run',
      children: [
        '/Front/run/main',
        '/Front/run/database',
        '/Front/run/role',
        '/Front/run/webapi',
        '/Front/run/demo',
      ],
    },
  ],
  '/NcfPackageSources/': [
    {
      text: 'Source Development',
      children: [
        '/NcfPackageSources/home/beginner-quickstart',
        '/NcfPackageSources/home/index.md',
        '/NcfPackageSources/home/project-relationships',
        '/NcfPackageSources/home/template-projection',
        '/NcfPackageSources/home/version-upgrade-notes',
        '/NcfPackageSources/home/solution-project-map',
      ],
    },
    {
      text: 'XNCF Source Analysis',
      children: [
        '/NcfPackageSources/home/capability-guide',
        '/NcfPackageSources/home/xncf-extension-modules',
        '/NcfPackageSources/xncf/module-documentation-map',
        '/NcfPackageSources/xncf/senparc-web-admin',
        '/NcfPackageSources/xncf/xncfbuilder-isolated-development',
      ],
    },
    {
      text: 'Admin Feature Guides',
      children: [
        '/NcfPackageSources/xncf/admin-operations',
        '/NcfPackageSources/xncf/admin-logs',
        '/NcfPackageSources/xncf/adminchat',
        '/NcfPackageSources/xncf/adminchat-memory',
        '/NcfPackageSources/xncf/neubell-webhooks',
        '/NcfPackageSources/xncf/neuchar-pivot',
        '/NcfPackageSources/xncf/mcp-manager',
        '/NcfPackageSources/xncf/connectors',
        '/NcfPackageSources/xncf/aikernel-admin',
        '/NcfPackageSources/xncf/aikernel-local-fine-tuning',
        '/NcfPackageSources/xncf/knowledge-base',
        '/NcfPackageSources/xncf/prompt-range',
        '/NcfPackageSources/xncf/skills',
        '/NcfPackageSources/xncf/file-manager',
        '/NcfPackageSources/xncf/agents-manager',
        '/NcfPackageSources/xncf/agents-manager-3d-status',
        '/NcfPackageSources/xncf/agents-manager-human-in-the-loop',
        '/NcfPackageSources/xncf/neuchar-workflow',
        '/NcfPackageSources/xncf/workspace-adminchat',
        '/NcfPackageSources/xncf/sandbox-environment',
        '/NcfPackageSources/xncf/dynamic-data',
        '/NcfPackageSources/xncf/senmapic',
        '/NcfPackageSources/xncf/weixin-manager',
        '/NcfPackageSources/xncf/weixin-bot',
      ],
    },
    {
      text: 'NCF Library Source Analysis',
      children: [
        '/NcfPackageSources/libs/Senparc.Ncf.Core',
        '/NcfPackageSources/libs/Senparc.Ncf.Database',
        '/NcfPackageSources/libs/Senparc.Ncf.Repository',
        '/NcfPackageSources/libs/Senparc.Ncf.Service',
        '/NcfPackageSources/libs/Senparc.Ncf.SMS',
        '/NcfPackageSources/libs/Senparc.Ncf.Mvc.UI',
        '/NcfPackageSources/libs/Senparc.Ncf.Log',
        '/NcfPackageSources/libs/Senparc.Ncf.Utility',
        '/NcfPackageSources/libs/Senparc.Ncf.XncfBase',
        '/NcfPackageSources/libs/Senparc.Ncf.AreaBase',
        '/NcfPackageSources/libs/Senparc.Ncf.DatabasePlant',
      ],
    },
    {
      text: 'Core Interface Source Analysis',
      children: ['/NcfPackageSources/libs/Senparc.Ncf.AreaBase/IxncfRegister'],
    },
  ],
  '/DynamicWebApi/': [
    {
      text: 'Dynamic WebApi',
      children: ['/DynamicWebApi/home/index.md'],
    },
  ],
  '/Deploy/': [
    {
      text: 'Windows Deployment',
      children: ['/Deploy/windows/ncf-website.md'],
    },
    {
      text: 'Linux Deployment',
      children: ['/Deploy/linux/ncf-website.md'],
    },
    {
      text: 'Docker Deployment',
      children: ['/Deploy/docker/ncf-website.md'],
    },
  ],
  '/MCP/': [
    {
      text: 'MCP Module',
      children: [
        '/MCP/home/index.md',
        '/MCP/installation.md',
        '/MCP/basic-usage.md',
        '/MCP/advanced-features.md',
        '/MCP/api-reference.md',
        '/MCP/faq.md',
      ],
    },
  ],
  '/SenparcAI/': [
    {
      text: 'Senparc.AI',
      children: ['/SenparcAI/home/index.md'],
    },
    {
      text: 'Senparc.AI.Agents',
      children: ['/SenparcAI/agents/index.md'],
    },
    {
      text: 'Senparc.AI.Kernel',
      children: ['/SenparcAI/kernel/index.md'],
    },
  ],
}
