<script setup lang="ts">
import { useClipboard } from '../composables/useClipboard'
import KanmonButton from './KanmonButton.vue'

export interface KanmonCopyFieldProps {
  value: string
  label?: string
  copyLabel?: string
  copiedLabel?: string
  mono?: boolean
}

const props = withDefaults(defineProps<KanmonCopyFieldProps>(), {
  label: '',
  copyLabel: 'コピー',
  copiedLabel: 'コピー済',
  mono: true
})

const emit = defineEmits<{
  copied: [value: string]
}>()

const { copied, copy } = useClipboard()

async function handleCopy() {
  const ok = await copy(props.value)
  if (ok) {
    emit('copied', props.value)
  }
}
</script>

<template>
  <div class="kanmon-copy">
    <span v-if="label" class="kanmon-copy__label">{{ label }}</span>
    <div class="kanmon-copy__box">
      <code class="kanmon-copy__value" :class="{ 'kanmon-copy__value--mono': mono }">
        {{ value }}
      </code>
      <KanmonButton
        size="small"
        :variant="copied ? 'primary' : 'secondary'"
        @click="handleCopy"
      >
        {{ copied ? copiedLabel : copyLabel }}
      </KanmonButton>
    </div>
  </div>
</template>

<style scoped>
.kanmon-copy {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.kanmon-copy__label {
  color: #94a3b8;
  font-size: 0.75rem;
  font-weight: 600;
}

.kanmon-copy__box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.625rem 0.75rem;
  background: #020617;
  border: 1px solid #334155;
  border-radius: 0.75rem;
}

.kanmon-copy__value {
  min-width: 0;
  flex: 1;
  color: #6ee7b7;
  font-size: 0.8125rem;
  word-break: break-all;
}

.kanmon-copy__value--mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}
</style>
