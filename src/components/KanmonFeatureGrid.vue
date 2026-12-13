<script setup lang="ts">
import type { Component } from 'vue'
import type { KanmonAccent } from '../types'
import KanmonPanel from './KanmonPanel.vue'

export interface KanmonFeatureItem {
  title: string
  description: string
  icon?: Component
  accent?: KanmonAccent
}

export interface KanmonFeatureGridProps {
  items: KanmonFeatureItem[]
  columns?: 2 | 3
}

withDefaults(defineProps<KanmonFeatureGridProps>(), {
  columns: 3
})
</script>

<template>
  <div class="kanmon-features-wrap">
    <div class="kanmon-features" :class="`kanmon-features--cols-${columns}`">
    <KanmonPanel v-for="item in items" :key="item.title" padding="medium">
      <div class="kanmon-features__card" :class="`kanmon-features__card--${item.accent ?? 'indigo'}`">
        <div class="kanmon-features__header">
          <span v-if="item.icon" class="kanmon-features__icon">
            <component :is="item.icon" class="kanmon-features__icon-svg" aria-hidden="true" />
          </span>
          <h3 class="kanmon-features__title">{{ item.title }}</h3>
        </div>
        <p class="kanmon-features__desc">{{ item.description }}</p>
      </div>
    </KanmonPanel>
    </div>
  </div>
</template>

<style scoped>
.kanmon-features-wrap {
  container-type: inline-size;
}

.kanmon-features {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@container (min-width: 640px) {
  .kanmon-features--cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .kanmon-features--cols-3 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container (min-width: 860px) {
  .kanmon-features--cols-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.25rem;
  }
}

.kanmon-features__card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.kanmon-features__header {
  display: flex;
  align-items: center;
  gap: 0.625rem;
}

.kanmon-features__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  color: var(--kanmon-feat-color);
  background: var(--kanmon-feat-bg);
  border: 1px solid var(--kanmon-feat-border);
  border-radius: 0.625rem;
}

.kanmon-features__icon-svg {
  width: 1rem;
  height: 1rem;
}

.kanmon-features__title {
  margin: 0;
  color: #f8fafc;
  font-size: 0.875rem;
  font-weight: 700;
}

.kanmon-features__desc {
  margin: 0;
  color: #94a3b8;
  font-size: 0.8125rem;
  line-height: 1.6;
}

.kanmon-features__card--indigo { --kanmon-feat-color: #a5b4fc; --kanmon-feat-bg: rgb(99 102 241 / 12%); --kanmon-feat-border: rgb(99 102 241 / 25%); }
.kanmon-features__card--purple { --kanmon-feat-color: #d8b4fe; --kanmon-feat-bg: rgb(168 85 247 / 12%); --kanmon-feat-border: rgb(168 85 247 / 25%); }
.kanmon-features__card--cyan { --kanmon-feat-color: #67e8f9; --kanmon-feat-bg: rgb(6 182 212 / 12%); --kanmon-feat-border: rgb(6 182 212 / 25%); }
.kanmon-features__card--emerald { --kanmon-feat-color: #6ee7b7; --kanmon-feat-bg: rgb(16 185 129 / 12%); --kanmon-feat-border: rgb(16 185 129 / 25%); }
.kanmon-features__card--amber { --kanmon-feat-color: #fcd34d; --kanmon-feat-bg: rgb(245 158 11 / 12%); --kanmon-feat-border: rgb(245 158 11 / 25%); }
.kanmon-features__card--rose { --kanmon-feat-color: #fda4af; --kanmon-feat-bg: rgb(244 63 94 / 12%); --kanmon-feat-border: rgb(244 63 94 / 25%); }
</style>
