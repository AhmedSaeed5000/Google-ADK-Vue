// CHANGED: the Vue quickstart only registers BuiltInAgent and never connects an ADK agent (FINDINGS.md #1).
// This is the Vue quickstart's server.ts (createCopilotNodeListener) with an HttpAgent to this repo's ADK agents in
// place of BuiltInAgent. One CopilotRuntime per path prefix:
//   /api/copilotkit            -> 8501 ADK quickstart agent (backend/main.py)
//   /<page>/api/copilotkit     -> 8502 / 8504 / 8506 page agents (RUNTIMES below)
// Port 8500 (doc: 8200, QA-RULES §4).
import { createServer } from "node:http";
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { chatListeners } from "./server.chat"; // CHANGED (chat pages): their runtimes, see server.chat.ts

const AGENT_URL = process.env.AGENT_URL ?? "http://localhost:8501/"; // CHANGED: the ADK quickstart serves its agent at "/" (doc 8000 -> 8501)
const TOOLS = "http://localhost:8502"; // backend/pages_tools.py
const GENUI = "http://localhost:8504"; // backend/pages_genui.py
const INTERACT = "http://localhost:8506"; // backend/pages_interact.py

// Extra CopilotRuntime options per prefix (the MCP Apps block from the docs).
function runtimeFor(url: string, extra: Record<string, unknown> = {}) {
  return new CopilotRuntime({
    ...extra,
    agents: {
      // CHANGED: CopilotChat uses "default"; the pages' own agent ids are registered under the same agent.
      default: new HttpAgent({ url }),
      // Shared State uses agentId "workspace", State Streaming "writer", State Rendering "researcher".
      workspace: new HttpAgent({ url }),
      writer: new HttpAgent({ url }),
      researcher: new HttpAgent({ url }),
    },
  });
}

// prefix -> agent URL
const RUNTIMES: Record<string, string> = {
  "": AGENT_URL,
  "/frontend-tools": `${TOOLS}/frontend-tools`,
  "/tool-based": `${TOOLS}/tool-based`,
  "/mcp-apps": `${TOOLS}/mcp-apps`,
  "/governed-actions": `${TOOLS}/governed-actions`,
  "/webmcp": `${TOOLS}/webmcp`,
  "/tool-rendering": `${GENUI}/tool-rendering`,
  "/state-rendering": `${GENUI}/state-rendering`,
  "/shared-state": `${INTERACT}/shared-state`,
  "/shared-state-streaming": `${INTERACT}/shared-state-streaming`,
  "/hitl": `${INTERACT}/hitl`,
  "/subagents": `${INTERACT}/subagents`,
  "/agent-app-context": `${INTERACT}/agent-app-context`,
};

const RUNTIME_OPTIONS: Record<string, Record<string, unknown>> = {};
// doc (MCP Apps, server.ts), the mcpApps block verbatim except the url. The doc's `agents: { default: agent }`
// uses an `agent` it never defines: the HttpAgent from runtimeFor() stands in.
RUNTIME_OPTIONS["/mcp-apps"] = {
  mcpApps: {
    servers: [
      {
        type: "http",
        url: process.env.MCP_URL ?? "https://mcp.excalidraw.com/mcp", // CHANGED: doc placeholder https://mcp.example.com/mcp; Excalidraw is the page's own example server
        serverId: "support-tools",
      },
    ],
  },
};

const listeners = Object.entries(RUNTIMES)
  .sort((a, b) => b[0].length - a[0].length)
  .map(([prefix, url]) => ({
    prefix,
    listener: createCopilotNodeListener({
      runtime: runtimeFor(url, RUNTIME_OPTIONS[prefix]),
      basePath: `${prefix}/api/copilotkit`,
      cors: true,
    }),
  }));

listeners.unshift(...chatListeners); // chat pages: before the "" fallback

const port = Number(process.env.PORT ?? 8500);

createServer((req, res) => {
  const hit = listeners.find((l) => (req.url ?? "").startsWith(`${l.prefix}/api/copilotkit`));
  if (!hit) {
    res.statusCode = 404;
    res.end("not found");
    return;
  }
  return hit.listener(req, res);
}).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
});
