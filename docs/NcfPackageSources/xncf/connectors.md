# Connectors: external tools with controlled access

<a id="help-connectors"></a>

## Connectors page

`Senparc.Xncf.Connectors` stores external tool accounts as selectable
connectors. A connector type is supplied by an installed module, while this
page stores the account, protected secrets, enabled actions, and whether the
account is available to Chat, Workflow, or Agent templates.

The page is restricted to `AdminSuperAdmin`. A normal module user should not
configure shared credentials.

## Extensible architecture

The module supports two provider sources through one connector catalog:

1. **XNCF providers** implement `IConnectorProvider`. This is the preferred
   option for strongly typed, module-owned APIs and business-specific methods.
   Each provider describes fields, actions and parameter metadata, owns its
   validation and invocation logic, and is registered with dependency injection.
2. **MCP-backed providers** are created from enabled MCP Endpoints. The
   Connector module resolves them through `IMcpEndpointGateway` from
   `Senparc.Xncf.MCP.Abstractions`; it never opens an MCP transport or reads an
   endpoint credential directly. The most recent MCP tool discovery result is
   projected into connector actions and parameter descriptors.

This boundary keeps transport negotiation, tool calls and external
authentication in the MCP module. Connector stores only the selected endpoint
reference, enabled actions, display metadata and connector-level authorization.
If the MCP module is not enabled, existing XNCF providers continue to work and
MCP templates are hidden.

## MCP templates and existing connections

The Connector page includes ready-to-use templates for GitHub, generic
Streamable HTTP, SSE and an NCF-published MCP service. Select a template,
provide the endpoint and optional token, then choose **Test and create**. The
system:

1. saves the endpoint in the MCP module;
2. protects its authentication configuration with ASP.NET Core Data
   Protection;
3. tests connectivity and discovers tools;
4. creates a Connector instance whose actions are the discovered MCP tools.

An MCP Endpoint that is already configured in MCP Manager appears in
**Available types** without duplicating its credentials. Configure it like any
other connector type and select the tools AI may use. If tool definitions
change, retest the endpoint and review the connector's enabled action list.

For advanced authentication, the MCP endpoint API accepts a JSON configuration
with a bearer `token`, a custom `headerName` plus `value`, a `headers` object,
or `username` and `password` for Basic authentication. Connector quick-create
provides the common bearer-token path. Credentials are never included in MCP
catalog DTOs or Connector instance views.

## First setup

1. Install and enable the module that provides the connector type.
2. Open **Connectors** and choose **Configure this connector**.
3. Enter a descriptive name, such as `Headquarters WeCom`.
4. Fill in the account fields and secrets. Secrets are stored server-side;
   they are not returned as plaintext when the record is edited.
5. Select only the actions the account is allowed to perform.
6. Enable the connector and save it.
7. Use **Test** and confirm the provider accepts the credentials before
   selecting it in Chat, Workflow, or an Agent template.

Leaving a saved secret blank keeps the existing secret. To replace it, enter a
new value. To remove an account, use **Delete**; existing Agent references to
that connector will stop working.

### Safe first test

Create the connector disabled if you are still collecting credentials. After saving, test
one low-impact action before enabling it for a Chat, Workflow, or Agent. A successful test
proves only that this server accepted that action at that time; it does not prove that every
action is safe, that every user is authorized, or that the provider will remain reachable.

If the editor shows a masked secret, do not copy the mask back into the field. Leave it blank
to keep the stored secret, or enter the newly rotated secret. Never place provider secrets in
the connector name, note, Workflow input, Agent prompt, exported configuration, or screenshots.

## How permissions work

The connector page controls which actions are enabled on an account. It does
not by itself grant every user permission to invoke those actions. The calling
surface still needs its own authorization and policy checks:

- Chat may narrow the available actions for one conversation.
- Workflow selects a connector and action in a Function node.
- Agent templates decide which connectors an agent may use.

Treat connector secrets and action access as production credentials. Use the
least-privilege action set, rotate provider secrets through the provider, and
review Agent and Workflow references after changing or deleting a connector.

## Troubleshooting

| Symptom                                 | Check first                                                                   |
| --------------------------------------- | ----------------------------------------------------------------------------- |
| No connector type appears               | Install and enable the module that registers it.                              |
| Save is rejected                        | Confirm the name, required fields, and selected action values.                |
| Test fails                              | Check the provider account, network access, secret rotation, and server logs. |
| Chat or Agent cannot select it          | Confirm the connector is enabled and the caller's policy allows the action.   |
| A deleted connector is still referenced | Remove or replace the reference in the Agent template or Workflow node.       |
| An MCP endpoint has no tools            | Retest it in MCP Manager and verify its endpoint type and authentication.         |
| A token changes                         | Edit the MCP endpoint, not the Connector instance, so every reference remains intact. |

The connector module stores configuration and dispatches actions; provider
behavior, network reachability, rate limits, and external account permissions
remain outside NCF.

<a id="help-microsoft365"></a>

## Microsoft 365 personal connector

The built-in **Microsoft 365** Connector is designed for a single-user NCF
installation running on the employee's own Windows, macOS, or Linux computer.
It does not send the employee to Power Automate and it does not require a public
NCF port. NCF only makes outbound HTTPS requests to Microsoft identity and
Microsoft Graph services.

> This connector is for an NCF installation owned by one employee. Do not use
> one shared employee token in a multi-user or server-hosted installation.
> Central multi-user deployments need an explicit per-user ownership layer and
> separate authorization policies.

### Administrator setup in Microsoft Entra

An organization administrator performs the following once for the NCF
application:

1. Open **Microsoft Entra admin center → Identity → Applications → App
   registrations** and create a new registration.
2. Choose **Accounts in this organizational directory only** for a
   single-tenant deployment. Use a validated multi-tenant registration only if
   that deployment is intentionally cross-organization.
3. Under **Authentication**, add a **Mobile and desktop applications**
   platform, register the exact redirect URI displayed in NCF, and enable
   public client flows.
4. Add only the delegated Microsoft Graph permissions required for the initial
   read-only feature:
   - `User.Read`
   - `Mail.Read`
   - `Calendars.Read`
   - `Tasks.Read`
   - `offline_access`, requested automatically during sign-in
5. Pre-consent the permissions when tenant policy requires administrator
   consent. Do **not** add `Mail.Read.All`, `Calendars.Read.All`, `Group.Read.All`
   or an application permission as a shortcut.
6. Distribute only the Application (client) ID and Tenant ID. A client secret
   must not be copied to NCF installations.

Microsoft references:

- [Register an application](https://learn.microsoft.com/entra/identity-platform/quickstart-register-app)
- [Desktop app authentication](https://learn.microsoft.com/entra/identity-platform/scenario-desktop-overview)
- [Microsoft Graph delegated permissions](https://learn.microsoft.com/graph/permissions-reference)

### Employee sign-in

1. Open **Connectors**, select **Microsoft 365**, and save the Client ID and
   Tenant ID.
2. Confirm that the connector callback URL shown by NCF matches the registered
   Entra redirect URI exactly. A reverse proxy must preserve the origin, path,
   scheme, and port.
3. Select **Connect Microsoft 365**.
4. NCF opens the Microsoft sign-in page in the system browser. The employee
   signs in with their own work account and completes MFA or Conditional Access
   when requested.
5. Microsoft redirects to the local NCF callback. NCF validates the encrypted
   PKCE state, exchanges the one-time code, protects the personal token locally,
   and displays the connected account.
6. Select **Test**. A successful test calls Microsoft Graph `/me`; it does not
   validate every optional action.

NCF does not expose the access token or refresh token in the page, Workflow,
Agent prompt, execution log, Connector export, or error response. On Unix-like
systems the protected token file is restricted to the current operating-system
user. Disconnecting the connector deletes that local file.

### Available actions

The connector exposes the following Workflow/Agent actions:

| Action | Data and defaults |
| --- | --- |
| Read daily brief data | Outlook mail in the requested range, calendar events, Planner tasks, and incomplete To Do tasks |
| Read Outlook mail | Inbox metadata; excludes full message body to reduce accidental disclosure |
| Read Outlook calendar | Calendar event metadata, organizer, location and web link |
| Read Planner tasks | Tasks assigned to the signed-in user |
| Read To Do tasks | All task lists visible to the signed-in user and their incomplete tasks |
| Send the summary to self | Plain-text email to the connected user's own mailbox only; disabled by default |

`startTime` and `endTime` accept ISO date/time values. When omitted, the mail and
calendar actions use the current UTC day. The maximum read range is 31 days.

### Daily brief Workflow

1. Create a Workflow with an **Interval trigger**.
2. Select **Daily at a fixed time**, enter `09:00`, and use an IANA time-zone
   such as `Asia/Shanghai`.
3. Add a Connector Function node and select **Microsoft 365 / Read daily brief
   data**.
4. Connect an Agent node with a concise instruction to identify priorities,
   overdue items, meeting conflicts, and today's next actions.
5. Add **Send NeuBell** for the NCF notification.
6. Optionally add a second Connector node for **Send the summary to self**.
   Reconnect Microsoft 365 after enabling this action because it requires
   delegated `Mail.Send`.

The email action always targets the connected account. It does not accept an
arbitrary recipient. If the computer is sleeping or NCF is stopped, the missed
daily trigger runs once when NCF next starts and then advances to the next local
day; Windows/macOS/Linux sleep behavior remains an operating-system concern.

### Troubleshooting and security

| Symptom | Resolution |
| --- | --- |
| Microsoft rejects the callback | Register the exact callback URI shown by NCF and ensure public client flows are enabled. |
| `AADSTS...consent_required` | Add the delegated permission and obtain the tenant consent required by policy. |
| Token cannot be decrypted | The ASP.NET Core Data Protection key or local application profile changed. Disconnect and reconnect. |
| Graph returns 403 | Reconnect after enabling the new action; verify `Tasks.Read` or `Mail.Send` is consented. |
| The browser opens on another computer | Authorization must complete in a browser that can reach the same local NCF origin, or use a protected reverse proxy. |
| A user changes their Windows/macOS/Linux account | Sign into NCF with the intended employee account and reconnect; do not reuse the prior OS user's token file. |

The Connector page is still administrator-only. NCF does not distribute
administrator access tokens, client secrets, or another employee's personal
token.

## Implementing a custom method

For an NCF module-owned API, register an `IConnectorProvider` implementation:

```csharp
services.AddSingleton<IConnectorProvider, MyCustomConnector>();
```

`Describe()` should provide stable keys, localized labels and JSON-friendly
parameters. `TestAsync()` validates only the configuration. `InvokeAsync()`
performs one permission-bounded action and returns a serializable result. For a
third-party MCP server, prefer endpoint registration over a provider adapter:
the MCP module already handles transport, credentials, discovery and tool
invocation.
