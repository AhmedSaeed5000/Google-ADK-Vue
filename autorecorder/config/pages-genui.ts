/** Page group "frontend tools + genui": recorder entries (same shape as PAGES in pages.config.ts). */
import { type PageDefinition } from '../core/types';

const G = 'my-copilot-app/src/pages/genui';
const TOOLS = { filePath: 'backend/agent_frontend_tools.py', startLine: 1, endLine: 38 };

export const PAGES_GENUI: PageDefinition[] = [
  {
    id: 'frontend-tools', name: 'Frontend Tools (Vue)', videoName: 'FrontendTools', videoFile: '08-FrontendTools',
    docPath: 'frontend-tools', route: '/frontend-tools',
    ideFile: `${G}/frontend-tools/components/DashboardAgent.vue`, startLine: 1, endLine: 27,
    extraTabs: [{ filePath: `${G}/frontend-tools/App.vue`, startLine: 1, endLine: 11 }, TOOLS],
    prompt: 'Show only sev1 incidents.',
    waitAfterPromptMs: 3000,
  },
  {
    id: 'tool-based', name: 'Components as Tools (Vue)', videoName: 'ToolBased', videoFile: '09-ToolBased',
    docPath: 'generative-ui/tool-based', route: '/tool-based',
    ideFile: `${G}/tool-based/components/AgentExperience.vue`, startLine: 1, endLine: 18,
    extraTabs: [
      { filePath: `${G}/tool-based/components/WeatherCard.vue`, startLine: 1, endLine: 10 },
      { filePath: `${G}/tool-based/App.vue`, startLine: 1, endLine: 11 },
      TOOLS,
    ],
    prompt: 'Show me the weather card for Paris: 21 degrees, sunny.',
    waitAfterPromptMs: 3000,
  },
  {
    id: 'tool-rendering', name: 'Tool Call Rendering (Vue)', videoName: 'ToolRendering', videoFile: '10-ToolRendering',
    docPath: 'generative-ui/tool-rendering', route: '/tool-rendering',
    ideFile: `${G}/tool-rendering/components/AgentExperience.vue`, startLine: 1, endLine: 15,
    extraTabs: [
      { filePath: `${G}/tool-rendering/components/WeatherToolCard.vue`, startLine: 1, endLine: 15 },
      { filePath: 'backend/agents/tool_rendering_common.py', startLine: 1, endLine: 19 },
      { filePath: 'backend/agent_tool_rendering.py', startLine: 1, endLine: 15 },
    ],
    prompt: 'What is the weather in Tokyo?',
    waitAfterPromptMs: 3000,
  },
  {
    id: 'state-rendering', name: 'State Rendering (Vue)', videoName: 'StateRendering', videoFile: '11-StateRendering',
    docPath: 'generative-ui/state-rendering', route: '/state-rendering',
    ideFile: `${G}/state-rendering/components/ResearchProgress.vue`, startLine: 1, endLine: 22,
    extraTabs: [
      { filePath: `${G}/state-rendering/App.vue`, startLine: 1, endLine: 12 },
      { filePath: 'backend/agents/shared_state_streaming_agent.py', startLine: 1, endLine: 52 },
      { filePath: 'backend/pages_genui.py', startLine: 28, endLine: 37 },
    ],
    prompt: 'Write a short three sentence draft about why the sky is blue.',
    waitAfterPromptMs: 4000,
    // The doc promises the progress panel follows the agent state: status off Idle and the draft shown.
    expectUi: [{ name: 'progress-draft', selector: 'section[aria-live="polite"] article' }],
  },
  {
    id: 'mcp-apps', name: 'MCP Apps (Vue)', videoName: 'McpApps', videoFile: '12-McpApps',
    docPath: 'generative-ui/mcp-apps', route: '/mcp-apps',
    ideFile: 'my-copilot-app/server.runtime.ts', startLine: 48, endLine: 62,
    extraTabs: [{ filePath: `${G}/mcp-apps/App.vue`, startLine: 1, endLine: 10 }, TOOLS],
    prompt: 'Use Excalidraw to draw a simple flowchart with three boxes: Start, Process, End.',
    waitAfterPromptMs: 25000,
  },
];
