# MCP Manager: published services and client connections

<a id="help-mcp-manager"></a>

## MCP Manager page

**MCP services published by this host** is a read-only view of mapped services, modules, routes and endpoints:
filter, refresh or copy their addresses. Publication and permissions belong to the owning module.
**Client connection configuration** manages NCF's connections to external MCP Endpoints: add, edit, enable, test or delete.
Do not look for local service publication switches in the client list, or treat copying an address as authentication.
Protocol and Server development are covered separately in [the MCP module](../../MCP/home/index.md).

<a id="help-mcp-connections"></a>

## MCP client connection configuration

This help belongs to the external-connection editor. **Add Endpoint** takes a unique name, address,
transport type and optional protocol version, description and authorization settings.
**Test before saving** checks the current form; **Save** persists it.
The enabled switch and **Test** are different actions. Last-test state, tool count and details help diagnose connectivity.
Check the selected endpoint before connecting or invoking a tool. An endpoint
being listed does not imply anonymous or public access.
See [MCP basic usage](../../MCP/basic-usage.html).

## Credential handling and Connector interoperability

MCP authentication JSON is protected by ASP.NET Core Data Protection before
persistence. Endpoint list APIs return only `authConfigured`; they no longer
return the token or raw authentication JSON. Editing with a blank token keeps
the existing credential, while entering a new token rotates it. Existing
plaintext records remain readable. To protect a legacy record, re-enter or rotate
its credential; saving with a blank token leaves the stored value unchanged.

The MCP module publishes `IMcpEndpointGateway` through
`Senparc.Xncf.MCP.Abstractions`. Other modules can list redacted endpoint
metadata, test an endpoint and call a discovered tool without depending on the
MCP implementation package. The Connector module uses this boundary to create
MCP-backed connector types and to provide quick creation from its templates.

Connector action authorization is additive: an MCP connection grants access to
the remote service, while the Connector enabled-action list and Agent/Chat
bindings decide which tools the caller may expose.
