<script setup lang="ts">
export type KanmonAlertVariant = 'success' | 'error' | 'warning' | 'info'

export interface KanmonAlertProps {
  variant?: KanmonAlertVariant
  dismissible?: boolean
  title?: string
}

withDefaults(defineProps<KanmonAlertProps>(), {
  variant: 'info',
  dismissible: false,
  title: ''
})

defineEmits<{
  dismiss: []
}>()
</script>

<template>
  <div
    class="kanmon-alert"
    :class="`kanmon-alert--${variant}`"
    :role="variant === 'error' || variant === 'warning' ? 'alert' : 'status'"
    :aria-live="variant === 'error' ? 'assertive' : 'polite'"
  >
    <span v-if="$slots.icon" class="kanmon-alert__icon">
      <slot name="icon" />
    </span>
    <div class="kanmon-alert__content">
      <div v-if="title" class="kanmon-alert__title">{{ title }}</div>
      <slot />
    </div>
    <div v-if="$slots.action" class="kanmon-alert__action">
      <slot name="action" />
    </div>
    <button
      v-if="dismissible"
      type="button"
      class="kanmon-alert__close"
      aria-label="Dismiss notification"
      @click="$emit('dismiss')"
    >
      &times;
    </button>
  </div>
</template>

<style scoped>
.kanmon-alert {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid;
  border-radius: 1rem;
  font-size: 0.8125rem;
}

.kanmon-alert__icon {
  display: inline-flex;
  flex: none;
}

.kanmon-alert__content {
  min-width: 0;
  flex: 1;
}

.kanmon-alert__title {
  margin-bottom: 0.25rem;
  font-weight: 700;
}

.kanmon-alert__action {
  flex: none;
}

.kanmon-alert__close {
  flex: none;
  padding: 0.125rem 0.375rem;
  color: inherit;
  font: inherit;
  font-size: 1.125rem;
  line-height: 1;
  cursor: pointer;
  background: transparent;
  border: 0;
}

.kanmon-alert--success {
  color: #a7f3d0;
  background: rgb(6 78 59 / 30%);
  border-color: #065f46;
}

.kanmon-alert--error {
  color: #fecdd3;
  background: rgb(136 19 55 / 30%);
  border-color: #9f1239;
}

.kanmon-alert--warning {
  color: #fde68a;
  background: rgb(120 53 15 / 30%);
  border-color: #92400e;
}

.kanmon-alert--info {
  color: #bae6fd;
  background: rgb(12 74 110 / 30%);
  border-color: #075985;
}
</style>
