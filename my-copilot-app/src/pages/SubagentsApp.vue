<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
// HARNESS: the Sub-Agents page shows no frontend code at all ("Rendering a live delegation log" is empty); provider + chat from the quickstart.
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8500 /subagents (agents/subagents_agent.py from the page, backend/pages_interact.py on 8506) -->
  <CopilotKitProvider runtime-url="http://localhost:8500/subagents/api/copilotkit">
    <CopilotChat />
  </CopilotKitProvider>
</template>
