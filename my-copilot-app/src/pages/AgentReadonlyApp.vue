<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import WorkspaceContext from "../components/interact/readonly/WorkspaceContext.vue"; // HARNESS: path (doc: ./components/WorkspaceContext.vue)
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8500 (doc: /api/copilotkit). The page shows no backend: "default" = the ADK quickstart agent on 8501 (plain instruction, as a reader has it) -->
  <CopilotKitProvider runtime-url="http://localhost:8500/api/copilotkit">
    <WorkspaceContext />
    <CopilotChat />
  </CopilotKitProvider>
</template>
