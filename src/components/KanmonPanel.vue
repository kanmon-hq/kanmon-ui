<script setup lang="ts">
export type KanmonPanelPadding = 'none' | 'small' | 'medium'

export interface KanmonPanelProps {
  padding?: KanmonPanelPadding
  overflow?: 'hidden' | 'visible'
}

withDefaults(defineProps<KanmonPanelProps>(), {
  padding: 'medium',
  overflow: 'visible'
})
</script>

<template>
  <section
    class="kanmon-panel"
    :class="[`kanmon-panel--padding-${padding}`, `kanmon-panel--overflow-${overflow}`]"
  >
    <slot />
  </section>
</template>

<style scoped>
.kanmon-panel {
  min-width: 0;
  background: rgb(15 23 42 / 82%);
  border: 1px solid #1e293b;
  border-radius: 1rem;
  box-shadow: 0 8px 20px rgb(0 0 0 / 14%);
}

.kanmon-panel--padding-none {
  padding: 0;
}

.kanmon-panel--padding-small {
  padding: 0.75rem;
}

.kanmon-panel--padding-medium {
  padding: 1.25rem;
}

.kanmon-panel--overflow-hidden {
  overflow: hidden;
}

.kanmon-panel--overflow-visible {
  overflow: visible;
}
</style>
