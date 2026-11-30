<script setup lang="ts">
// HARNESS: no Vue provider on the page (only React <CopilotKit runtimeUrl="/api/copilotkit-agent-config">).
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import "@copilotkit/vue/styles.css";
import AgentConfigChat from "../components/chat/AgentConfigChat.vue";
</script>

<template>
  <!-- HARNESS: runtime 8500 /agent-config registers "agent-config-demo" + default -> the ADK quickstart agent on 8501 (the page's agent_config_agent block is a fragment, FINDINGS.md #12) -->
  <CopilotKitProvider runtime-url="http://localhost:8500/agent-config/api/copilotkit">
    <AgentConfigChat />
  </CopilotKitProvider>
</template>
