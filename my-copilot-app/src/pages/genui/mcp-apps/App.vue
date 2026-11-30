<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
</script>

<template>
  <!-- HARNESS: doc runtime-url="/api/copilotkit" 404s on Vite; harness runtime 8500, /mcp-apps prefix = runtime with the doc's mcpApps block (agent: backend/pages_tools.py, 8502). -->
  <CopilotKitProvider runtime-url="http://localhost:8500/mcp-apps/api/copilotkit">
    <main style="height: 100dvh"><CopilotChat /></main>
  </CopilotKitProvider>
</template>
