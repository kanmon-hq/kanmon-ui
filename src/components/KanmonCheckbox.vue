<script setup lang="ts">
export interface KanmonCheckboxProps {
  label?: string
  description?: string
  card?: boolean
  disabled?: boolean
}

withDefaults(defineProps<KanmonCheckboxProps>(), {
  label: '',
  description: '',
  card: false,
  disabled: false
})

const model = defineModel<boolean>({ required: true })
</script>

<template>
  <label
    class="kanmon-checkbox"
    :class="{
      'kanmon-checkbox--card': card,
      'kanmon-checkbox--disabled': disabled
    }"
  >
    <input
      v-model="model"
      type="checkbox"
      :disabled="disabled"
      class="kanmon-checkbox__input"
    />
    <span class="kanmon-checkbox__text">
      <span v-if="label || $slots.default" class="kanmon-checkbox__label">
        <slot>{{ label }}</slot>
      </span>
      <span v-if="description" class="kanmon-checkbox__description">{{ description }}</span>
    </span>
  </label>
</template>

<style scoped>
.kanmon-checkbox {
  display: inline-flex;
  align-items: flex-start;
  gap: 0.625rem;
  cursor: pointer;
  user-select: none;
}

.kanmon-checkbox--card {
  display: flex;
  width: 100%;
  padding: 0.75rem 0.875rem;
  background: rgb(2 6 23 / 65%);
  border: 1px solid #334155;
  border-radius: 0.75rem;
  transition: border-color 140ms ease;
}

.kanmon-checkbox--card:hover:not(.kanmon-checkbox--disabled) {
  border-color: #475569;
}

.kanmon-checkbox--disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.kanmon-checkbox__input {
  width: 1rem;
  height: 1rem;
  margin-top: 0.125rem;
  flex: none;
  accent-color: #6366f1;
  cursor: inherit;
}

.kanmon-checkbox__text {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
}

.kanmon-checkbox__label {
  color: #e2e8f0;
  font-size: 0.8125rem;
  font-weight: 600;
  line-height: 1.35;
}

.kanmon-checkbox__description {
  color: #94a3b8;
  font-size: 0.75rem;
  line-height: 1.45;
}
</style>
