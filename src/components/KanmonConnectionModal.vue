<script setup lang="ts">
import type { KanmonBrandAccent, KanmonConnectionTestResult } from '../types'
import KanmonAlert from './KanmonAlert.vue'
import KanmonButton from './KanmonButton.vue'
import KanmonFormField from './KanmonFormField.vue'
import KanmonInput from './KanmonInput.vue'
import KanmonModal from './KanmonModal.vue'

export interface KanmonConnectionField {
  key: string
  label: string
  type?: 'text' | 'password'
  placeholder?: string
  hint?: string
  description?: string
}

export interface KanmonConnectionModalProps {
  open: boolean
  title?: string
  subtitle?: string
  accent?: KanmonBrandAccent
  fields: KanmonConnectionField[]
  testing?: boolean
  testResult?: KanmonConnectionTestResult | null
  showReset?: boolean
  saveLabel?: string
  testLabel?: string
  resetLabel?: string
}

withDefaults(defineProps<KanmonConnectionModalProps>(), {
  title: '接続先設定',
  subtitle: 'API サーバーと認証キーを設定します',
  accent: 'indigo',
  testing: false,
  testResult: null,
  showReset: true,
  saveLabel: '保存して接続',
  testLabel: '接続テスト',
  resetLabel: '初期値に戻す'
})

const values = defineModel<Record<string, string>>('values', { required: true })

const emit = defineEmits<{
  close: []
  test: []
  reset: []
  save: []
}>()
</script>

<template>
  <KanmonModal
    :open="open"
    size="medium"
    :title="title"
    :subtitle="subtitle"
    @close="emit('close')"
  >
    <template #icon>
      <slot name="icon">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
          <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
          <line x1="6" x2="6.01" y1="6" y2="6" />
          <line x1="6" x2="6.01" y1="18" y2="18" />
        </svg>
      </slot>
    </template>

    <form class="kanmon-conn" @submit.prevent="emit('save')">
      <KanmonFormField
        v-for="field in fields"
        :key="field.key"
        :label="field.label"
        :hint="field.hint"
        :description="field.description"
      >
        <KanmonInput
          v-model="values[field.key]"
          :type="field.type ?? 'text'"
          :placeholder="field.placeholder"
        />
      </KanmonFormField>

      <KanmonAlert
        v-if="testResult"
        :variant="testResult.ok ? 'success' : 'error'"
      >
        <div class="kanmon-conn__result">
          <span>{{ testResult.message }}</span>
          <span v-if="testResult.latencyMs !== undefined" class="kanmon-conn__latency">
            ({{ testResult.latencyMs }}ms)
          </span>
        </div>
      </KanmonAlert>
    </form>

    <template #footer-left>
      <KanmonButton
        size="small"
        variant="secondary"
        :disabled="testing"
        @click="emit('test')"
      >
        {{ testing ? 'テスト中...' : testLabel }}
      </KanmonButton>
      <KanmonButton
        v-if="showReset"
        size="small"
        variant="quiet"
        :disabled="testing"
        @click="emit('reset')"
      >
        {{ resetLabel }}
      </KanmonButton>
    </template>

    <template #footer>
      <KanmonButton variant="quiet" @click="emit('close')">
        キャンセル
      </KanmonButton>
      <KanmonButton variant="primary" :disabled="testing" @click="emit('save')">
        {{ saveLabel }}
      </KanmonButton>
    </template>
  </KanmonModal>
</template>

<style scoped>
.kanmon-conn {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.kanmon-conn__result {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.375rem;
}

.kanmon-conn__latency {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.75rem;
  opacity: 0.85;
}
</style>
