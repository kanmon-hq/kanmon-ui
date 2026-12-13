<script setup lang="ts">
import { computed } from 'vue'
import type { KanmonBrandAccent } from '../types'
import KanmonAlert from './KanmonAlert.vue'
import KanmonButton from './KanmonButton.vue'
import KanmonCheckbox from './KanmonCheckbox.vue'
import KanmonFormField from './KanmonFormField.vue'
import KanmonInput from './KanmonInput.vue'
import KanmonModal, { type KanmonModalSize } from './KanmonModal.vue'
import KanmonSelect, { type KanmonSelectOption } from './KanmonSelect.vue'
import KanmonTagInput, { type KanmonTagSuggestion } from './KanmonTagInput.vue'

export type KanmonFormFieldType =
  | 'text'
  | 'password'
  | 'number'
  | 'select'
  | 'checkbox'
  | 'tags'
  | 'segment'
  | 'readonly'

export interface KanmonFormFieldSchema {
  key: string
  label: string
  type?: KanmonFormFieldType
  required?: boolean
  placeholder?: string
  hint?: string
  hintTone?: 'neutral' | 'rose'
  description?: string
  options?: KanmonSelectOption[]
  datalist?: Array<{ value: string; label?: string }>
  suggestions?: KanmonTagSuggestion[]
  suggestionsLabel?: string
  emptyText?: string
  checkboxCard?: boolean
  checkboxLabel?: string
  checkboxDescription?: string
  readonlyBadge?: string
  readonlyDisplay?: string
  readonlyTone?: 'indigo' | 'cyan' | 'neutral'
  min?: number
  step?: number | string
  half?: boolean
  accent?: KanmonBrandAccent
  visible?: (values: Record<string, any>) => boolean
  labelAction?: {
    label: string
    onClick: (values: Record<string, any>) => void
  }
  onChange?: (value: any, values: Record<string, any>) => void
}

export interface KanmonFormModalProps {
  open: boolean
  title: string
  subtitle?: string
  size?: KanmonModalSize
  fields: KanmonFormFieldSchema[]
  error?: string | null
  loading?: boolean
  submitLabel?: string
  cancelLabel?: string
}

const props = withDefaults(defineProps<KanmonFormModalProps>(), {
  subtitle: '',
  size: 'medium',
  error: null,
  loading: false,
  submitLabel: '保存する',
  cancelLabel: 'キャンセル'
})

const values = defineModel<Record<string, any>>('values', { required: true })

const emit = defineEmits<{
  close: []
  submit: []
}>()

const visibleFields = computed(() =>
  props.fields.filter((f) => !f.visible || f.visible(values.value))
)

function updateField(field: KanmonFormFieldSchema, val: any) {
  values.value[field.key] = val
  field.onChange?.(val, values.value)
}
</script>

<template>
  <KanmonModal
    :open="open"
    :size="size"
    :title="title"
    :subtitle="subtitle"
    @close="emit('close')"
  >
    <template v-if="$slots.icon" #icon>
      <slot name="icon" />
    </template>

    <form class="kanmon-form" @submit.prevent="emit('submit')">
      <KanmonAlert v-if="error" variant="error">{{ error }}</KanmonAlert>

      <div class="kanmon-form__grid">
        <div
          v-for="field in visibleFields"
          :key="field.key"
          class="kanmon-form__cell"
          :class="{ 'kanmon-form__cell--half': field.half }"
        >
          <KanmonCheckbox
            v-if="field.type === 'checkbox'"
            :model-value="Boolean(values[field.key])"
            :card="field.checkboxCard"
            :label="field.checkboxLabel ?? field.label"
            :description="field.checkboxDescription ?? field.description"
            @update:model-value="(v) => updateField(field, v)"
          />

          <KanmonFormField
            v-else
            :label="field.label"
            :required="field.required"
            :description="field.description"
          >
            <template v-if="field.labelAction" #label-action>
              <button
                type="button"
                class="kanmon-form__label-action"
                @click="field.labelAction.onClick(values)"
              >
                {{ field.labelAction.label }}
              </button>
            </template>

            <template v-if="field.hint" #hint>
              <span
                class="kanmon-form__hint"
                :class="field.hintTone === 'rose' ? 'kanmon-form__hint--rose' : ''"
              >
                {{ field.hint }}
              </span>
            </template>

            <div v-if="field.type === 'readonly'" class="kanmon-form__readonly">
              <span
                class="kanmon-form__readonly-val"
                :class="field.readonlyTone ? `kanmon-form__readonly-val--${field.readonlyTone}` : ''"
              >
                {{ field.readonlyDisplay ?? values[field.key] ?? '-' }}
              </span>
              <span v-if="field.readonlyBadge" class="kanmon-form__readonly-badge">
                {{ field.readonlyBadge }}
              </span>
            </div>

            <div v-else-if="field.type === 'segment'" class="kanmon-form__segment">
              <KanmonButton
                v-for="opt in field.options"
                :key="String(opt.value)"
                size="small"
                block
                :variant="values[field.key] === opt.value ? 'primary' : 'secondary'"
                @click="updateField(field, opt.value)"
              >
                {{ opt.label }}
              </KanmonButton>
            </div>

            <KanmonSelect
              v-else-if="field.type === 'select'"
              :model-value="values[field.key]"
              :options="field.options"
              @update:model-value="(v) => updateField(field, v)"
            />

            <KanmonTagInput
              v-else-if="field.type === 'tags'"
              :model-value="Array.isArray(values[field.key]) ? values[field.key] : []"
              :accent="field.accent ?? 'indigo'"
              :placeholder="field.placeholder"
              :empty-text="field.emptyText"
              :suggestions="field.suggestions"
              :suggestions-label="field.suggestionsLabel"
              @update:model-value="(v) => updateField(field, v)"
            />

            <template v-else>
              <KanmonInput
                :model-value="values[field.key]"
                :type="field.type ?? 'text'"
                :placeholder="field.placeholder"
                :min="field.min"
                :step="field.step"
                :list="field.datalist ? `kanmon-dl-${field.key}` : undefined"
                @update:model-value="(v) => updateField(field, field.type === 'number' && v !== '' && v !== undefined && v !== null ? Number(v) : v)"
              />
              <datalist v-if="field.datalist" :id="`kanmon-dl-${field.key}`">
                <option v-for="d in field.datalist" :key="d.value" :value="d.value">
                  {{ d.label ?? d.value }}
                </option>
              </datalist>
            </template>
          </KanmonFormField>
        </div>
      </div>

      <slot />
    </form>

    <template #footer>
      <div class="kanmon-form__actions">
        <KanmonButton variant="secondary" size="small" :disabled="loading" @click="emit('close')">
          {{ cancelLabel }}
        </KanmonButton>
        <KanmonButton variant="primary" size="small" :disabled="loading" @click="emit('submit')">
          {{ submitLabel }}
        </KanmonButton>
      </div>
    </template>
  </KanmonModal>
</template>

<style scoped>
.kanmon-form {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.kanmon-form__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.875rem;
}

.kanmon-form__cell {
  grid-column: span 2 / span 2;
  min-width: 0;
}

@container (min-width: 440px) {
  .kanmon-form__cell--half {
    grid-column: span 1 / span 1;
  }
}

.kanmon-form__label-action {
  padding: 0;
  color: #818cf8;
  font: inherit;
  font-size: 0.6875rem;
  font-weight: 600;
  cursor: pointer;
  background: transparent;
  border: 0;
}

.kanmon-form__label-action:hover {
  color: #a5b4fc;
}

.kanmon-form__hint {
  color: #64748b;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.6875rem;
}

.kanmon-form__hint--rose {
  color: #fb7185;
}

.kanmon-form__readonly {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.5625rem 0.875rem;
  background: #020617;
  border: 1px solid #1e293b;
  border-radius: 0.75rem;
  font-size: 0.75rem;
}

.kanmon-form__readonly-val {
  color: #e2e8f0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-weight: 700;
}

.kanmon-form__readonly-val--indigo { color: #a5b4fc; }
.kanmon-form__readonly-val--cyan { color: #67e8f9; }
.kanmon-form__readonly-val--neutral { color: #94a3b8; }

.kanmon-form__readonly-badge {
  color: #64748b;
  font-size: 0.6875rem;
}

.kanmon-form__segment {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
}

.kanmon-form__actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.625rem;
}
</style>
