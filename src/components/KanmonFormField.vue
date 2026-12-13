<script setup lang="ts">
export interface KanmonFormFieldProps {
  label: string
  forId?: string
  required?: boolean
  hint?: string
  description?: string
  error?: string
}

withDefaults(defineProps<KanmonFormFieldProps>(), {
  forId: undefined,
  required: false,
  hint: '',
  description: '',
  error: ''
})
</script>

<template>
  <div class="kanmon-field">
    <div class="kanmon-field__header">
      <label class="kanmon-field__label" :for="forId">
        <span>{{ label }}</span>
        <span v-if="required" class="kanmon-field__required" aria-hidden="true">*</span>
      </label>
      <div v-if="$slots['label-action'] || $slots.hint || hint" class="kanmon-field__meta">
        <slot name="label-action" />
        <slot name="hint">
          <span v-if="hint" class="kanmon-field__hint">{{ hint }}</span>
        </slot>
      </div>
    </div>
    <slot />
    <p v-if="error" class="kanmon-field__error" role="alert">{{ error }}</p>
    <p v-else-if="$slots.description || description" class="kanmon-field__description">
      <slot name="description">{{ description }}</slot>
    </p>
  </div>
</template>

<style scoped>
.kanmon-field {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.kanmon-field__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.kanmon-field__label {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  color: #cbd5e1;
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.3;
}

.kanmon-field__required {
  color: #fb7185;
}

.kanmon-field__meta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.kanmon-field__hint {
  color: #64748b;
  font-size: 0.6875rem;
}

.kanmon-field__description {
  margin: 0;
  color: #64748b;
  font-size: 0.6875rem;
  line-height: 1.45;
}

.kanmon-field__error {
  margin: 0;
  color: #fda4af;
  font-size: 0.75rem;
  line-height: 1.4;
}
</style>
