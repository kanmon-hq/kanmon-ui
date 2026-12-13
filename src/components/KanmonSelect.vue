<script setup lang="ts">
export interface KanmonSelectOption {
  value: string | number
  label: string
  disabled?: boolean
}

export interface KanmonSelectProps {
  options?: KanmonSelectOption[]
  size?: 'small' | 'medium'
}

defineOptions({ inheritAttrs: false })

withDefaults(defineProps<KanmonSelectProps>(), {
  options: undefined,
  size: 'medium'
})

const model = defineModel<string | number | null | undefined>({ required: true })
</script>

<template>
  <select
    v-bind="$attrs"
    v-model="model"
    class="kanmon-select"
    :class="`kanmon-select--${size}`"
  >
    <slot>
      <option
        v-for="opt in options"
        :key="String(opt.value)"
        :value="opt.value"
        :disabled="opt.disabled"
      >
        {{ opt.label }}
      </option>
    </slot>
  </select>
</template>

<style scoped>
.kanmon-select {
  display: block;
  width: 100%;
  min-width: 0;
  color: #f1f5f9;
  font: inherit;
  background: #020617;
  border: 1px solid #334155;
  border-radius: 0.75rem;
  transition: border-color 140ms ease, box-shadow 140ms ease;
}

.kanmon-select--medium {
  min-height: 2.5rem;
  padding: 0.5rem 0.875rem;
  font-size: 0.8125rem;
}

.kanmon-select--small {
  min-height: 2rem;
  padding: 0.375rem 0.75rem;
  font-size: 0.75rem;
}

.kanmon-select:focus {
  outline: none;
  border-color: #818cf8;
  box-shadow: 0 0 0 2px rgb(99 102 241 / 18%);
}

.kanmon-select:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}
</style>
