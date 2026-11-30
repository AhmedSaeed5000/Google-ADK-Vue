<script setup lang="ts">
// ADDED: Vue stand-in for the page's React YourComponent.tsx (useState + useAgentContext); the doc gives no Vue version.
import { ref } from "vue";
import { useAgentContext } from "@copilotkit/vue/v2";

// Create colleagues state with some sample data
const colleagues = ref([
  { id: 1, name: "John Doe", role: "Developer" },
  { id: 2, name: "Jane Smith", role: "Designer" },
  { id: 3, name: "Bob Wilson", role: "Product Manager" },
]);

// Define agent context
useAgentContext({
  description: "The current user's colleagues",
  value: colleagues,
});
</script>

<template>
  <ul>
    <li v-for="c in colleagues" :key="c.id">{{ c.name }} ({{ c.role }})</li>
  </ul>
</template>
