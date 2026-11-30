<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import StreamingDocument from "../components/interact/streaming/StreamingDocument.vue"; // HARNESS: path (doc: ./components/StreamingDocument.vue)
</script>

<template>
  <!-- HARNESS: runtime-url -> harness runtime 8500 /shared-state-streaming (doc: /api/copilotkit), the page's agent_server.py ADKAgent, backend/pages_interact.py on 8506 -->
  <CopilotKitProvider runtime-url="http://localhost:8500/shared-state-streaming/api/copilotkit">
    <StreamingDocument />
    <CopilotChat agent-id="writer" />
  </CopilotKitProvider>
</template>
