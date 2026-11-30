<script setup lang="ts">
import { CopilotChat, CopilotKitProvider } from "@copilotkit/vue/v2";
import Canvas from "../components/interact/rendering/Canvas.vue"; // CHANGED: path (doc: ./components/Canvas.vue)
</script>

<template>
  <!-- CHANGED: runtime-url -> harness runtime 8500 /shared-state (doc: /api/copilotkit). The page shows no backend and links Shared State for the agent side, so this uses the Shared State page agent (backend/pages_interact.py, 8506) -->
  <CopilotKitProvider runtime-url="http://localhost:8500/shared-state/api/copilotkit">
    <div class="app-shell">
      <Canvas />
      <CopilotChat />
    </div>
  </CopilotKitProvider>
</template>
