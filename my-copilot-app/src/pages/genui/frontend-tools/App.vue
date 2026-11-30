<script setup lang="ts">
import { CopilotKitProvider } from "@copilotkit/vue/v2";
import DashboardAgent from "./components/DashboardAgent.vue";
</script>

<template>
  <!-- CHANGED: doc runtime-url="/api/copilotkit" 404s on Vite (no proxy shown); harness runtime 8500 /frontend-tools -> backend/pages_tools.py (8502), an ADK agent with AGUIToolset(). -->
  <CopilotKitProvider runtime-url="http://localhost:8500/frontend-tools/api/copilotkit">
    <DashboardAgent />
  </CopilotKitProvider>
</template>
