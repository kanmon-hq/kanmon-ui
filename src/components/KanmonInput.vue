<script setup lang="ts">
export interface KanmonInputProps {
  type?: string
}

defineOptions({ inheritAttrs: false })

withDefaults(defineProps<KanmonInputProps>(), {
  type: 'text'
})

const model = defineModel<string | number | null | undefined>({ required: true })
</script>

<template>
  <input
    v-bind="$attrs"
    v-model="model"
    :type="type"
    class="kanmon-input"
  />
</template>

<style scoped>
.kanmon-input {
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 2.5rem;
  padding: 0.625rem 0.875rem;
  color: #f1f5f9;
  font: inherit;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.8125rem;
  background: #020617;
  border: 1px solid #334155;
  border-radius: 0.75rem;
  transition: border-color 140ms ease, box-shadow 140ms ease;
}

.kanmon-input::placeholder {
  color: #64748b;
}

.kanmon-input:focus {
  outline: none;
  border-color: #818cf8;
  box-shadow: 0 0 0 2px rgb(99 102 241 / 18%);
}

.kanmon-input:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}
</style>
