<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import AgentExperience from "./components/AgentExperience.vue";
</script>

<template>
  <!-- CHANGED: doc runtime-url="/api/copilotkit" 404s on Vite (no proxy shown); harness runtime 8500 /tool-based -> backend/pages_tools.py (8502), an ADK agent with AGUIToolset(). -->
  <CopilotKitProvider runtime-url="http://localhost:8500/tool-based/api/copilotkit">
    <AgentExperience />
  </CopilotKitProvider>
</template>
