<script setup lang="ts">
import { onUnmounted, useId, watch } from 'vue'

export type KanmonModalSize = 'small' | 'medium' | 'large' | 'wide'

export interface KanmonModalProps {
  open: boolean
  size?: KanmonModalSize
  title?: string
  subtitle?: string
  closable?: boolean
  closeOnEsc?: boolean
  closeOnBackdrop?: boolean
}

const props = withDefaults(defineProps<KanmonModalProps>(), {
  size: 'medium',
  title: '',
  subtitle: '',
  closable: true,
  closeOnEsc: true,
  closeOnBackdrop: false
})

const emit = defineEmits<{
  close: []
}>()

const labelId = useId()

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.open && props.closeOnEsc) {
    emit('close')
  }
}

watch(
  () => props.open,
  (isOpen) => {
    if (typeof window === 'undefined') return
    if (isOpen && props.closeOnEsc) {
      window.addEventListener('keydown', handleKeydown)
    } else {
      window.removeEventListener('keydown', handleKeydown)
    }
  },
  { immediate: true }
)

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<template>
  <div
    v-if="open"
    class="kanmon-modal__backdrop"
    @click.self="closeOnBackdrop ? emit('close') : undefined"
  >
    <section
      class="kanmon-modal__panel"
      :class="`kanmon-modal__panel--${size}`"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="$slots.header || title ? labelId : undefined"
    >
      <header v-if="$slots.header || title" :id="labelId" class="kanmon-modal__header">
        <slot name="header">
          <div class="kanmon-modal__header-row">
            <div class="kanmon-modal__header-main">
              <span v-if="$slots.icon" class="kanmon-modal__icon">
                <slot name="icon" />
              </span>
              <div class="kanmon-modal__titles">
                <h2 class="kanmon-modal__title">{{ title }}</h2>
                <p v-if="subtitle" class="kanmon-modal__subtitle">{{ subtitle }}</p>
              </div>
            </div>
            <button
              v-if="closable"
              type="button"
              class="kanmon-modal__close"
              aria-label="閉じる"
              @click="emit('close')"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          </div>
        </slot>
      </header>
      <div class="kanmon-modal__body">
        <slot />
      </div>
      <footer v-if="$slots.footer || $slots['footer-left']" class="kanmon-modal__footer">
        <div v-if="$slots['footer-left']" class="kanmon-modal__footer-split">
          <div class="kanmon-modal__footer-left">
            <slot name="footer-left" />
          </div>
          <div class="kanmon-modal__footer-right">
            <slot name="footer" />
          </div>
        </div>
        <slot v-else name="footer" />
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

.kanmon-modal__header-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
}

.kanmon-modal__header-main {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
}

.kanmon-modal__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  color: #a5b4fc;
  background: rgb(99 102 241 / 14%);
  border: 1px solid rgb(99 102 241 / 28%);
  border-radius: 0.75rem;
}

.kanmon-modal__titles {
  min-width: 0;
}

.kanmon-modal__title {
  margin: 0;
  color: #f8fafc;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.35;
}

.kanmon-modal__subtitle {
  margin: 0.125rem 0 0;
  color: #94a3b8;
  font-size: 0.75rem;
  line-height: 1.4;
}

.kanmon-modal__close {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  padding: 0.375rem;
  color: #94a3b8;
  cursor: pointer;
  background: transparent;
  border: 0;
  border-radius: 0.5rem;
  transition: color 140ms ease, background-color 140ms ease;
}

.kanmon-modal__close:hover {
  color: #fff;
  background: #1e293b;
}

.kanmon-modal__body {
  min-height: 0;
  padding: 1.25rem 1.5rem;
  overflow: auto;
}

.kanmon-modal__footer {
  border-top: 1px solid #334155;
}

.kanmon-modal__footer-split {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.kanmon-modal__footer-left,
.kanmon-modal__footer-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}
</style>
