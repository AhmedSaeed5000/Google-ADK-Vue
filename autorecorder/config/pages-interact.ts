/** Page group "interact": recorder entries (same shape as PAGES in pages.config.ts). */
import { type PageDefinition } from '../core/types';

const C = 'my-copilot-app/src/components/interact';
const P = 'my-copilot-app/src/pages';
const A = 'backend/agents';
const SHARED_CHAT = { filePath: `${A}/shared_chat.py`, startLine: 1, endLine: 45 };
const TOOLS = { filePath: 'backend/agent_frontend_tools.py', startLine: 1, endLine: 38 };

export const PAGES_INTERACT: PageDefinition[] = [
  {
    id: 'shared-state', name: 'Shared State (Vue)', videoName: 'SharedState', videoFile: '13-SharedState',
    docPath: 'shared-state', route: '/shared-state',
    ideFile: `${C}/shared-state/SharedWorkspace.vue`, startLine: 1, endLine: 34,
    extraTabs: [
      { filePath: `${A}/shared_state_read_write_agent.py`, startLine: 130, endLine: 146 },
      { filePath: `${P}/SharedStateApp.vue`, startLine: 1, endLine: 12 },
    ],
    prompt: 'Please remember that my favourite colour is green.',
    waitAfterPromptMs: 4000,
  },
  {
    id: 'shared-state-rendering', name: 'Render agent state in your app (Vue)', videoName: 'SharedStateRendering', videoFile: '14-SharedStateRendering',
    docPath: 'shared-state/rendering-in-app', route: '/shared-state-rendering',
    ideFile: `${C}/rendering/Canvas.vue`, startLine: 1, endLine: 53,
    extraTabs: [{ filePath: `${P}/RenderingInAppApp.vue`, startLine: 1, endLine: 14 }],
    prompt: 'Mark the prototype item as done.', // the doc's own check step
    waitAfterPromptMs: 8000,
    // The doc promises the prototype item's data-done flips to true on the canvas.
    expectUi: [{ name: 'prototype-done', selector: 'li[data-done="true"]', text: 'Build a prototype' }],
  },
  {
    id: 'shared-state-streaming', name: 'State Streaming (Vue)', videoName: 'SharedStateStreaming', videoFile: '15-SharedStateStreaming',
    docPath: 'shared-state/streaming', route: '/shared-state-streaming',
    ideFile: `${C}/streaming/StreamingDocument.vue`, startLine: 1, endLine: 24,
    extraTabs: [
      { filePath: `${A}/shared_state_streaming_agent.py`, startLine: 1, endLine: 52 },
      { filePath: 'backend/pages_interact.py', startLine: 39, endLine: 52 },
      SHARED_CHAT,
      { filePath: `${P}/StreamingApp.vue`, startLine: 1, endLine: 12 },
    ],
    prompt: 'Write a short four line poem about the sea.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'shared-state-readonly', name: 'Agent Read-Only Context (Vue)', videoName: 'SharedStateReadonly', videoFile: '16-SharedStateReadonly',
    docPath: 'shared-state/agent-readonly', route: '/shared-state-readonly',
    ideFile: `${C}/readonly/WorkspaceContext.vue`, startLine: 1, endLine: 15,
    extraTabs: [{ filePath: `${P}/AgentReadonlyApp.vue`, startLine: 1, endLine: 12 }],
    prompt: 'Which workspace am I in right now?',
    waitAfterPromptMs: 3000,
  },
  {
    id: 'hitl', name: 'HITL Overview (Vue)', videoName: 'HumanInTheLoop', videoFile: '17-HumanInTheLoop',
    docPath: 'human-in-the-loop', route: '/hitl',
    ideFile: `${C}/hitl/MeetingApproval.vue`, startLine: 1, endLine: 17,
    extraTabs: [
      { filePath: `${A}/hitl_in_chat_agent.py`, startLine: 1, endLine: 26 },
      SHARED_CHAT,
      { filePath: `${C}/hitl/TimePickerCard.vue`, startLine: 1, endLine: 17 },
    ],
    prompt: 'Please book an onboarding call with the sales team, my name is Sam.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'governed-actions', name: 'Governed Actions (Vue)', videoName: 'GovernedActions', videoFile: '18-GovernedActions',
    docPath: 'human-in-the-loop/governed-actions', route: '/governed-actions',
    ideFile: `${C}/governed/GovernedActionTool.vue`, startLine: 1, endLine: 24,
    extraTabs: [
      { filePath: `${C}/governed/GovernedActionCard.vue`, startLine: 1, endLine: 44 },
      { filePath: `${C}/governed/GovernedActionApproval.vue`, startLine: 1, endLine: 58 },
      { filePath: `${P}/GovernedActionsApp.vue`, startLine: 1, endLine: 14 },
      TOOLS,
    ],
    prompt: 'Send an email to bob at example dot com saying hi. Before sending, call approve_governed_action with id a1, summary Send email to Bob, tool send_email, reference POL-7, verdict require_approval.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'webmcp', name: 'WebMCP (Vue)', videoName: 'WebMcp', videoFile: '19-WebMcp',
    docPath: 'webmcp', route: '/webmcp',
    ideFile: `${C}/webmcp/OrderSearch.vue`, startLine: 1, endLine: 19,
    extraTabs: [{ filePath: `${P}/WebmcpApp.vue`, startLine: 1, endLine: 12 }, TOOLS],
    prompt: 'Use the searchOrders tool to find my open orders.',
    waitAfterPromptMs: 5000,
  },
  {
    id: 'agent-app-context', name: 'Readables (Vue)', videoName: 'AgentAppContext', videoFile: '20-AgentAppContext',
    docPath: 'agent-app-context', route: '/agent-app-context',
    ideFile: 'backend/agent_app_context.py', startLine: 1, endLine: 51,
    extraTabs: [
      { filePath: `${C}/app-context/YourComponent.vue`, startLine: 1, endLine: 24 },
      { filePath: `${P}/AgentAppContextApp.vue`, startLine: 1, endLine: 15 },
    ],
    prompt: 'Who are my colleagues and what are their roles?',
    waitAfterPromptMs: 4000,
  },
  {
    id: 'subagents', name: 'Sub-Agents (Vue)', videoName: 'SubAgents', videoFile: '21-SubAgents',
    docPath: 'multi-agent/subagents', route: '/subagents',
    ideFile: `${A}/subagents_agent.py`, startLine: 1, endLine: 60,
    extraTabs: [
      SHARED_CHAT,
      { filePath: `${P}/SubagentsApp.vue`, startLine: 1, endLine: 10 },
    ],
    prompt: 'Write a short paragraph about why the sky is blue.',
    waitAfterPromptMs: 15000,
  },
];
