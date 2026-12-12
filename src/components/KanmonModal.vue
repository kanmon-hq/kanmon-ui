<script setup lang="ts">
import { useId } from 'vue'

export type KanmonModalSize = 'small' | 'medium' | 'large' | 'wide'

export interface KanmonModalProps {
  open: boolean
  size?: KanmonModalSize
}

withDefaults(defineProps<KanmonModalProps>(), {
  size: 'medium'
})

const labelId = useId()
</script>

<template>
  <div v-if="open" class="kanmon-modal__backdrop">
    <section
      class="kanmon-modal__panel"
      :class="`kanmon-modal__panel--${size}`"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="$slots.header ? labelId : undefined"
    >
      <header v-if="$slots.header" :id="labelId" class="kanmon-modal__header">
        <slot name="header" />
      </header>
      <div class="kanmon-modal__body">
        <slot />
      </div>
      <footer v-if="$slots.footer" class="kanmon-modal__footer">
        <slot name="footer" />
      </footer>
    </section>
  </div>
</template>

<style scoped>
.kanmon-modal__backdrop {
  position: fixed;
  z-index: 50;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: rgb(0 0 0 / 72%);
  backdrop-filter: blur(5px);
}

.kanmon-modal__panel {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-height: min(90vh, 60rem);
  overflow: hidden;
  color: #e2e8f0;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 1.25rem;
  box-shadow: 0 24px 64px rgb(0 0 0 / 45%);
}

.kanmon-modal__panel--small {
  max-width: 24rem;
}

.kanmon-modal__panel--medium {
  max-width: 32rem;
}

.kanmon-modal__panel--large {
  max-width: 42rem;
}

.kanmon-modal__panel--wide {
  max-width: 56rem;
}

.kanmon-modal__header,
.kanmon-modal__footer {
  flex: none;
  padding: 1rem 1.5rem;
}

.kanmon-modal__header {
  border-bottom: 1px solid #334155;
}

.kanmon-modal__body {
  min-height: 0;
  padding: 1.25rem 1.5rem;
  overflow: auto;
}

.kanmon-modal__footer {
  border-top: 1px solid #334155;
}
</style>
