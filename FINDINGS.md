# Findings: CopilotKit docs, Google ADK (Python) + Vue

Open doc defects for https://docs.copilotkit.ai/vue/google-adk (Vue 3 + Vite frontend, Google ADK Python backend over ag-ui-adk), found by following each page verbatim in this harness.
Stack: @copilotkit/vue 1.93.1, @copilotkit/runtime 1.93.1 (CI installs npm latest), @ag-ui/client 1.0.5, vue 3.5.47, vite 8.4.2; google-adk 2.16.0, ag-ui-adk 0.15.1, litellm 1.113.1, fastapi, uvicorn; Python 3.13, Node 26.7.0, npm 12; Microsoft Windows 11 Pro. Docs: https://docs.copilotkit.ai/vue/google-adk (snapshot 2026-12-10).

## Dev blockers

### [State Rendering](https://docs.copilotkit.ai/vue/google-adk/generative-ui/state-rendering)
**#3 The UI reads state keys the agent never writes.**
- **Doc:** `type ResearchState = { status?: string; draft?: string; completed?: number; total?: number };` and `<article v-if="state.draft">`, while the page's agent (`shared_state_streaming_agent.py`) only has `write_document`, which sets `tool_context.state["document"]`.
- **Result:** after asking for a draft, the progress panel stays `Idle` with no draft: nothing the agent writes reaches the keys the UI reads.

### [Shared State](https://docs.copilotkit.ai/vue/google-adk/shared-state)
**#6 The read/write agent is a fragment; the full agent on the page is a different (streaming) one.**
- **Doc:** "Add `AGUIToolset()` to your agent" shows only `shared_state_read_write_agent = LlmAgent(..., instruction=_INSTRUCTION, tools=[set_notes, AGUIToolset()], before_model_callback=_inject_preferences, after_model_callback=stop_on_terminal_text)`. `set_notes`, `_inject_preferences`, `_INSTRUCTION`, `get_model` and every import are never shown or linked; the page's only complete Python file is `shared_state_streaming_agent.py`, which has no `set_notes` and no preferences.
- **Result:** the reader can't build the agent `SharedWorkspace.vue` talks to without guessing the tool and the callback. **Confirmed by harness:** `backend/agents/shared_state_read_write_agent.py` fills the missing parts (`ADDED:`) from the ADK docs' Code tab.

### [Render agent state in your app](https://docs.copilotkit.ai/vue/google-adk/shared-state/rendering-in-app)
**#4 No agent writes the canvas's items.**
- **Doc:** "Ask the agent to mark the prototype item as done. The item's `data-done` changes to `true` on the canvas without a page reload." The page shows only the Vue canvas (`Canvas.vue`, items with `done`, `setState` for clicks) and links [Shared state](/vue/shared-state); no agent or tool that writes `items` is shown here or there.
- **Result:** the only agent the reader can reach (Shared State's) has a `set_notes` tool writing `notes`, nothing that writes `items`, so the item never flips; the toggling tool isn't wired anywhere.

### [Agent Read-Only Context](https://docs.copilotkit.ai/vue/google-adk/shared-state/agent-readonly)
**#5 The ADK agent never sees the context.**
- **Doc:** "The agent sees them on every turn through the runtime's context injection". The page shows only `WorkspaceContext.vue` (`useAgentContext({ description: "Active workspace", value: workspaceId })`) and `App.vue`, no agent.
- **Result:** with a plain ADK agent the context never reaches the model, so asked which workspace it's in, it can't say. The Readables page itself warns that "an ADK agent does **not** receive this context automatically ... Nothing puts it in the prompt"; this page never says so and never shows the `InstructionProvider` step.

### [Sub-agents](https://docs.copilotkit.ai/vue/google-adk/multi-agent/subagents)
**#7 The delegation log, the page's main feature, has no Vue code.**
- **Doc:** subtitle "Decompose work across multiple specialized agents with a visible delegation log."; the agent code says the frontend subscribes to `state["delegations"]`. The page's snippets are `pip install ag-ui-adk` and two versions of `subagents_agent.py`; the only frontend files on the rendered page are Next.js (`src/app/demos/subagents/page.tsx`, `delegation-log.tsx`). No Vue code.
- **Result:** the supervisor replies in chat, but no delegation log shows; a Vue reader has nothing to render it with.

### [Readables](https://docs.copilotkit.ai/vue/google-adk/agent-app-context)
**#11 The only frontend snippet is React.**
- **Doc:** step "Share data with your agent", `YourComponent.tsx`: `"use client"`, `import { useAgentContext } from "@copilotkit/react-core/v2"; import { useState } from 'react';` returning JSX. No Vue tab or Vue code on the rendered page.
- **Result:** nothing to paste into a Vue app (wrong-framework code). **Confirmed by harness:** a hand-written Vue stand-in (`src/components/interact/app-context/YourComponent.vue`, `ADDED:`) drives the page's own `agent.py`.

### [Agent Config](https://docs.copilotkit.ai/vue/google-adk/agent-config) (linked from Inspector)
**#12 No Vue frontend; the agent block is a fragment.**
- **Doc:** "By the end of this guide, your UI will own a typed config object"; the only code is `pip install ag-ui-adk`, `agent_config_agent = LlmAgent(name="AgentConfigAgent", model=get_model(), instruction=_INSTRUCTION, tools=[AGUIToolset()], before_model_callback=_inject_config, after_model_callback=stop_on_terminal_text)` and a 3-line pseudo-code "Backend flow". No Vue code; `get_model`, `_INSTRUCTION`, `_inject_config`, `stop_on_terminal_text` are never shown.
- **Result:** neither the UI nor the agent can be built from the page. **Confirmed by harness:** a Vue `useAgentContext` stand-in (`AgentConfigChat.vue`) on the quickstart agent.

## Minor notes

- **#1** Quickstart (team doc ⚠️ Working; filmed as ✅ by user decision 2026-12-02): the page is the generic Vue starter (`server.ts` registers a `BuiltInAgent`); no `HttpAgent` / `ADKAgent` wiring, so the chat never reaches an ADK agent. The harness's other pages use the ADK quickstart's `main.py`.
- **#2** Frontend Tools, Components as Tools, Governed Action Approval UI, WebMCP, MCP Apps: no agent shown; an ADK `LlmAgent` only gets browser tools with `AGUIToolset()` (from the ADK Frontend Tools page). Harness: `backend/agent_frontend_tools.py`.
- **#8** HITL, State Streaming, State Rendering, Shared State, Sub-agents: the agents import `agents.shared_chat` (`get_model`, `stop_on_terminal_text`), never shown on the Vue pages.
- **#9** Tool Call Rendering: only the `get_weather` tool is shown, no agent; `WeatherToolCard` reads `parameters.city` but the tool argument is `location` (empty heading). CHANGED: the tool argument is `city` (`backend/agents/tool_rendering_common.py`).
- State Streaming: `streaming_function_call_arguments` is a Gemini feature. HARNESS: this agent runs on the doc's Gemini model (`GOOGLE_API_KEY`); on the harness's OpenAI swap the streamed tool call never ends and the run fails.
- **#10** WebMCP: `searchOrders()` (the reader's own app function) is never defined; stubbed in the harness.
- **#13** Prebuilt Components / Threads Drawer: `agent-id` "my-agent" / "support" that nothing registers.
- **#14** Headless Threads: `server.ts` uses `agent` and `verifyAppSession` without defining them.
- **#15** Slots: two different snippets are both titled `SupportChat.vue`.
- **#16** MCP Apps: `agents: { default: agent }` uses an undefined `agent`; server URL is the `mcp.example.com` placeholder.
- **#17** HITL Overview: the agent's instruction says to call `generate_task_steps`, while the page's Vue tool is `schedule_meeting`.
- **#18** All pages: `runtime-url="/api/copilotkit"` 404s on Vite (no proxy shown).
- **#19** Harness: no Google key, so every ADK agent runs on OpenAI `gpt-6-luna` through ADK's `LiteLlm` (`CHANGED: no Google key` lines); the docs use Gemini models.
- **#20** Pausing the Agent for Input: the page says "Use `useHumanInTheLoop` on this framework"; not testable on ADK.

## Build-only

- **#21** `vue-tsc` fails on the pages' own code (`vite build` passes): Governed Action Approval UI `z.record(...)` with one argument (TS2554) and its `render` component (TS2322), HITL `MeetingApproval.vue` `render` (TS2322), Tool Call Rendering `AgentExperience.vue` `useRenderTool` (TS2769).
