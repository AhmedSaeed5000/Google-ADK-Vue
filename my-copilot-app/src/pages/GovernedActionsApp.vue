<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import GovernedActionApproval from "../components/interact/governed/GovernedActionApproval.vue"; // HARNESS: path (doc: ./components/)
import GovernedActionTool from "../components/interact/governed/GovernedActionTool.vue"; // HARNESS: path (doc: ./components/)
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8500 /governed-actions (doc: /api/copilotkit) -> backend/pages_tools.py (8502), an ADK agent with AGUIToolset() (the page shows no agent) -->
  <CopilotKitProvider runtime-url="http://localhost:8500/governed-actions/api/copilotkit">
    <GovernedActionApproval />
    <GovernedActionTool />
    <CopilotChat />
  </CopilotKitProvider>
</template>
