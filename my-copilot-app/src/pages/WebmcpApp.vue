<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
// HARNESS: the WebMCP page shows OrderSearch.vue only ("must run inside your existing CopilotKitProvider"); provider + chat from the quickstart.
import OrderSearch from "../components/interact/webmcp/OrderSearch.vue";
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8500 /webmcp -> backend/pages_tools.py (8502), an ADK agent with AGUIToolset() (the page shows no agent) -->
  <CopilotKitProvider runtime-url="http://localhost:8500/webmcp/api/copilotkit">
    <OrderSearch />
    <CopilotChat />
  </CopilotKitProvider>
</template>
