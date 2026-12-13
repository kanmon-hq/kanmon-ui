<script setup lang="ts">
import type { KanmonBadgeTone } from './KanmonBadge.vue'
import KanmonButton from './KanmonButton.vue'
import KanmonModal from './KanmonModal.vue'

export interface KanmonConfirmDetail {
  label: string
  value: string
  tone?: KanmonBadgeTone
}

export interface KanmonConfirmDialogProps {
  open: boolean
  title: string
  subtitle?: string
  description?: string
  variant?: 'danger' | 'warning' | 'primary'
  confirmLabel?: string
  loadingLabel?: string
  cancelLabel?: string
  loading?: boolean
  details?: KanmonConfirmDetail[]
}

withDefaults(defineProps<KanmonConfirmDialogProps>(), {
  subtitle: '',
  description: '',
  variant: 'danger',
  confirmLabel: '実行する',
  loadingLabel: '処理中...',
  cancelLabel: 'キャンセル',
  loading: false,
  details: () => []
})

const emit = defineEmits<{
  close: []
  confirm: []
}>()
</script>

<template>
  <KanmonModal
    :open="open"
    size="small"
    :title="title"
    :subtitle="subtitle"
    @close="emit('close')"
  >
    <template v-if="$slots.icon" #icon>
      <slot name="icon" />
    </template>

    <div class="kanmon-confirm">
      <p v-if="description" class="kanmon-confirm__desc">{{ description }}</p>

      <dl v-if="details.length > 0" class="kanmon-confirm__details">
        <div v-for="item in details" :key="item.label" class="kanmon-confirm__row">
          <dt class="kanmon-confirm__label">{{ item.label }}</dt>
          <dd class="kanmon-confirm__value" :class="item.tone ? `kanmon-confirm__value--${item.tone}` : ''">
            {{ item.value }}
          </dd>
        </div>
      </dl>

      <slot />
    </div>

    <template #footer>
      <div class="kanmon-confirm__actions">
        <KanmonButton variant="quiet" :disabled="loading" @click="emit('close')">
          {{ cancelLabel }}
        </KanmonButton>
        <KanmonButton
          :variant="variant === 'danger' ? 'danger' : 'primary'"
          :disabled="loading"
          @click="emit('confirm')"
        >
          {{ loading ? loadingLabel : confirmLabel }}
        </KanmonButton>
      </div>
    </template>
  </KanmonModal>
</template>

<style scoped>
.kanmon-confirm {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
}

.kanmon-confirm__desc {
  margin: 0;
  color: #cbd5e1;
  font-size: 0.8125rem;
  line-height: 1.55;
}

.kanmon-confirm__details {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0;
  padding: 0.75rem 0.875rem;
  background: rgb(2 6 23 / 70%);
  border: 1px solid #1e293b;
  border-radius: 0.75rem;
}

.kanmon-confirm__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.75rem;
}

.kanmon-confirm__label {
  color: #94a3b8;
  font-weight: 600;
}

.kanmon-confirm__value {
  margin: 0;
  color: #f1f5f9;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-weight: 600;
  word-break: break-all;
}

.kanmon-confirm__value--indigo { color: #a5b4fc; }
.kanmon-confirm__value--purple { color: #d8b4fe; }
.kanmon-confirm__value--cyan { color: #67e8f9; }
.kanmon-confirm__value--emerald { color: #6ee7b7; }
.kanmon-confirm__value--amber { color: #fcd34d; }
.kanmon-confirm__value--rose { color: #fda4af; }

.kanmon-confirm__actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.625rem;
}
</style>
