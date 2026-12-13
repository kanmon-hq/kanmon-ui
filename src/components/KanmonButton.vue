<script setup lang="ts">
export type KanmonButtonVariant = 'primary' | 'secondary' | 'quiet' | 'danger'
export type KanmonButtonSize = 'small' | 'medium'

export interface KanmonButtonProps {
  variant?: KanmonButtonVariant
  size?: KanmonButtonSize
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  block?: boolean
}

withDefaults(defineProps<KanmonButtonProps>(), {
  variant: 'secondary',
  size: 'medium',
  type: 'button',
  disabled: false,
  block: false
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    class="kanmon-button"
    :class="[`kanmon-button--${variant}`, `kanmon-button--${size}`, { 'kanmon-button--block': block }]"
  >
    <slot />
  </button>
</template>

<style scoped>
.kanmon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border: 1px solid transparent;
  border-radius: 0.75rem;
  font: inherit;
  font-weight: 650;
  line-height: 1.25;
  cursor: pointer;
  transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, opacity 140ms ease;
}

.kanmon-button:focus-visible {
  outline: 2px solid #a5b4fc;
  outline-offset: 2px;
}

.kanmon-button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.kanmon-button--small {
  padding: 0.375rem 0.75rem;
  font-size: 0.75rem;
}

.kanmon-button--medium {
  padding: 0.5rem 1rem;
  font-size: 0.8125rem;
}

.kanmon-button--primary {
  color: #fff;
  background: #4f46e5;
}

.kanmon-button--primary:hover:not(:disabled) {
  background: #6366f1;
}

.kanmon-button--secondary {
  color: #e2e8f0;
  background: #1e293b;
  border-color: #334155;
}

.kanmon-button--secondary:hover:not(:disabled) {
  background: #334155;
}

.kanmon-button--quiet {
  color: #cbd5e1;
  background: transparent;
}

.kanmon-button--quiet:hover:not(:disabled) {
  color: #fff;
  background: #1e293b;
}

.kanmon-button--danger {
  color: #fff;
  background: #be123c;
}

.kanmon-button--danger:hover:not(:disabled) {
  background: #e11d48;
}

.kanmon-button--block {
  width: 100%;
}
</style>
