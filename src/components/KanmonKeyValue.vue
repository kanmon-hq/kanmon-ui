<script setup lang="ts">
import type { KanmonBadgeTone } from './KanmonBadge.vue'

export interface KanmonKeyValueItem {
  label: string
  value: string | number
  tone?: KanmonBadgeTone
  mono?: boolean
  span?: 1 | 2 | 3
}

export interface KanmonKeyValueProps {
  title?: string
  subtitle?: string
  items: KanmonKeyValueItem[]
  layout?: 'list' | 'grid'
  columns?: 2 | 3 | 4
}

withDefaults(defineProps<KanmonKeyValueProps>(), {
  title: '',
  subtitle: '',
  layout: 'list',
  columns: 4
})
</script>

<template>
  <div class="kanmon-kv" :class="`kanmon-kv--${layout}`">
    <div v-if="title || subtitle" class="kanmon-kv__header">
      <span v-if="title" class="kanmon-kv__title">{{ title }}</span>
      <span v-if="subtitle" class="kanmon-kv__subtitle">{{ subtitle }}</span>
    </div>
    <dl
      class="kanmon-kv__items"
      :class="layout === 'grid' ? `kanmon-kv__items--cols-${columns}` : ''"
    >
      <div
        v-for="item in items"
        :key="item.label"
        class="kanmon-kv__item"
        :class="item.span ? `kanmon-kv__span--${item.span}` : ''"
      >
        <dt class="kanmon-kv__label">{{ item.label }}</dt>
        <dd
          class="kanmon-kv__value"
          :class="[
            item.tone ? `kanmon-kv__value--${item.tone}` : '',
            { 'kanmon-kv__value--mono': item.mono !== false }
          ]"
        >
          {{ item.value }}
        </dd>
      </div>
    </dl>
    <slot />
  </div>
</template>

<style scoped>
.kanmon-kv {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.kanmon-kv--list {
  padding: 0.75rem;
  background: rgb(15 23 42 / 80%);
  border: 1px solid rgb(30 41 59 / 85%);
  border-radius: 0.75rem;
}

.kanmon-kv__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.6875rem;
}

.kanmon-kv__title {
  color: #94a3b8;
  font-weight: 600;
}

.kanmon-kv__subtitle {
  color: #f8fafc;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.kanmon-kv__items {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.kanmon-kv--grid .kanmon-kv__items {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
}

@media (min-width: 640px) {
  .kanmon-kv--grid .kanmon-kv__items--cols-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .kanmon-kv--grid .kanmon-kv__items--cols-4 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.kanmon-kv--list .kanmon-kv__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.6875rem;
}

.kanmon-kv--grid .kanmon-kv__item {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  font-size: 0.6875rem;
}

.kanmon-kv__span--2 { grid-column: span 2 / span 2; }
.kanmon-kv__span--3 { grid-column: span 3 / span 3; }

.kanmon-kv__label {
  color: #94a3b8;
}

.kanmon-kv--grid .kanmon-kv__label::after {
  content: ':';
}

.kanmon-kv__value {
  margin: 0;
  color: #e2e8f0;
  font-weight: 600;
  word-break: break-all;
}

.kanmon-kv__value--mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.kanmon-kv__value--indigo { color: #a5b4fc; }
.kanmon-kv__value--purple { color: #d8b4fe; }
.kanmon-kv__value--cyan { color: #67e8f9; }
.kanmon-kv__value--emerald { color: #6ee7b7; }
.kanmon-kv__value--amber { color: #fcd34d; }
.kanmon-kv__value--rose { color: #fda4af; }
.kanmon-kv__value--neutral { color: #94a3b8; }
</style>
