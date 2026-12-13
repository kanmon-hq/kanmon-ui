<script setup lang="ts">
import { ref } from 'vue'
import type { KanmonBrandAccent } from '../types'
import KanmonButton from './KanmonButton.vue'
import KanmonInput from './KanmonInput.vue'

export interface KanmonTagSuggestion {
  value: string
  label?: string
  meta?: string
  description?: string
}

export interface KanmonTagInputProps {
  placeholder?: string
  emptyText?: string
  addButtonLabel?: string
  suggestions?: KanmonTagSuggestion[]
  suggestionsLabel?: string
  accent?: KanmonBrandAccent
}

withDefaults(defineProps<KanmonTagInputProps>(), {
  placeholder: '値を入力して追加',
  emptyText: '項目が選択されていません',
  addButtonLabel: '追加',
  suggestions: () => [],
  suggestionsLabel: '候補から選択',
  accent: 'indigo'
})

const model = defineModel<string[]>({ required: true })
const inputValue = ref('')

function addTag() {
  const val = inputValue.value.trim()
  if (!val) return
  if (!model.value.includes(val)) {
    model.value = [...model.value, val]
  }
  inputValue.value = ''
}

function removeTag(tag: string) {
  model.value = model.value.filter((t) => t !== tag)
}

function toggleTag(tag: string) {
  if (model.value.includes(tag)) {
    removeTag(tag)
  } else {
    model.value = [...model.value, tag]
  }
}
</script>

<template>
  <div class="kanmon-tags" :class="`kanmon-tags--${accent}`">
    <div class="kanmon-tags__selected">
      <span v-if="model.length === 0" class="kanmon-tags__empty">{{ emptyText }}</span>
      <span v-for="tag in model" :key="tag" class="kanmon-tags__chip">
        <span>{{ tag }}</span>
        <button
          type="button"
          class="kanmon-tags__remove"
          :aria-label="`${tag} を削除`"
          @click="removeTag(tag)"
        >
          &times;
        </button>
      </span>
    </div>

    <div class="kanmon-tags__input-row">
      <KanmonInput
        v-model="inputValue"
        :placeholder="placeholder"
        @keydown.enter.prevent="addTag"
      />
      <KanmonButton variant="secondary" @click="addTag">
        {{ addButtonLabel }}
      </KanmonButton>
    </div>

    <div v-if="suggestions.length > 0" class="kanmon-tags__suggestions">
      <span class="kanmon-tags__suggestions-label">{{ suggestionsLabel }}</span>
      <div class="kanmon-tags__suggestions-list">
        <button
          v-for="item in suggestions"
          :key="item.value"
          type="button"
          class="kanmon-tags__suggestion"
          :class="{ 'kanmon-tags__suggestion--active': model.includes(item.value) }"
          :title="item.description"
          @click="toggleTag(item.value)"
        >
          <span>{{ item.label ?? item.value }}</span>
          <span v-if="item.meta" class="kanmon-tags__suggestion-meta">{{ item.meta }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.kanmon-tags {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}

.kanmon-tags--indigo {
  --kanmon-tag-color: #a5b4fc;
  --kanmon-tag-bg: rgb(99 102 241 / 16%);
  --kanmon-tag-border: rgb(99 102 241 / 38%);
}

.kanmon-tags--purple {
  --kanmon-tag-color: #d8b4fe;
  --kanmon-tag-bg: rgb(168 85 247 / 16%);
  --kanmon-tag-border: rgb(168 85 247 / 38%);
}

.kanmon-tags--cyan {
  --kanmon-tag-color: #67e8f9;
  --kanmon-tag-bg: rgb(6 182 212 / 16%);
  --kanmon-tag-border: rgb(6 182 212 / 38%);
}

.kanmon-tags__selected {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  min-height: 2.25rem;
  padding: 0.5rem;
  background: rgb(2 6 23 / 65%);
  border: 1px solid #1e293b;
  border-radius: 0.75rem;
}

.kanmon-tags__empty {
  color: #64748b;
  font-size: 0.75rem;
  align-self: center;
}

.kanmon-tags__chip {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.1875rem 0.5rem;
  color: var(--kanmon-tag-color);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.75rem;
  font-weight: 600;
  background: var(--kanmon-tag-bg);
  border: 1px solid var(--kanmon-tag-border);
  border-radius: 0.5rem;
}

.kanmon-tags__remove {
  padding: 0 0.125rem;
  color: inherit;
  font-size: 0.875rem;
  line-height: 1;
  cursor: pointer;
  background: transparent;
  border: 0;
  opacity: 0.75;
}

.kanmon-tags__remove:hover {
  opacity: 1;
}

.kanmon-tags__input-row {
  display: flex;
  gap: 0.5rem;
}

.kanmon-tags__suggestions {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.kanmon-tags__suggestions-label {
  color: #94a3b8;
  font-size: 0.6875rem;
  font-weight: 600;
}

.kanmon-tags__suggestions-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
}

.kanmon-tags__suggestion {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.25rem 0.5rem;
  color: #cbd5e1;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.6875rem;
  cursor: pointer;
  background: rgb(15 23 42 / 90%);
  border: 1px solid #334155;
  border-radius: 0.5rem;
  transition: border-color 140ms ease, background-color 140ms ease, color 140ms ease;
}

.kanmon-tags__suggestion:hover {
  border-color: #64748b;
}

.kanmon-tags__suggestion--active {
  color: var(--kanmon-tag-color);
  background: var(--kanmon-tag-bg);
  border-color: var(--kanmon-tag-border);
}

.kanmon-tags__suggestion-meta {
  color: #64748b;
  font-family: inherit;
}
</style>
