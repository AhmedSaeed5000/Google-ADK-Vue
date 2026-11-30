<script setup lang="ts">
// ADDED: the Readables page (vue/google-adk/agent-app-context) has no Vue code: its only frontend snippet is React
// (YourComponent.tsx: `useAgentContext` from @copilotkit/react-core/v2 with useState), FINDINGS.md #11. This root is
// a hand-written Vue stand-in for that snippet: the same colleagues list, published with @copilotkit/vue's useAgentContext.
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import YourComponent from "../components/interact/app-context/YourComponent.vue";
</script>

<template>
  <!-- CHANGED: harness runtime 8500 /agent-app-context -> the page's agent.py ADKAgent (backend/pages_interact.py, 8506) -->
  <CopilotKitProvider runtime-url="http://localhost:8500/agent-app-context/api/copilotkit">
    <YourComponent />
    <CopilotChat />
  </CopilotKitProvider>
</template>
