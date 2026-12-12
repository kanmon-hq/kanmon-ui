<script setup lang="ts">
import type { Component } from 'vue'

export type KanmonTabsAccent = 'indigo' | 'purple' | 'cyan'
export type KanmonTabBadgeTone = 'neutral' | 'danger'

export interface KanmonTabItem {
  id: string
  label: string
  icon?: Component
  badge?: string | number
  badgeTone?: KanmonTabBadgeTone
}

export interface KanmonTabsProps {
  tabs: KanmonTabItem[]
  accent?: KanmonTabsAccent
  label?: string
}

const props = withDefaults(defineProps<KanmonTabsProps>(), {
  accent: 'indigo',
  label: 'Console views'
})

const activeTab = defineModel<string>({ required: true })

function handleKeydown(event: KeyboardEvent, currentIndex: number) {
  let nextIndex = currentIndex
  if (event.key === 'ArrowRight') {
    nextIndex = (currentIndex + 1) % props.tabs.length
  } else if (event.key === 'ArrowLeft') {
    nextIndex = (currentIndex - 1 + props.tabs.length) % props.tabs.length
  } else if (event.key === 'Home') {
    nextIndex = 0
  } else if (event.key === 'End') {
    nextIndex = props.tabs.length - 1
  } else {
    return
  }

  const nextTab = props.tabs[nextIndex]
  if (!nextTab) return
  event.preventDefault()
  activeTab.value = nextTab.id
  const buttons = (event.currentTarget as HTMLButtonElement).parentElement
    ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
  buttons?.[nextIndex]?.focus()
}
</script>

<template>
  <nav class="kanmon-tabs" role="tablist" :aria-label="label">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      type="button"
      role="tab"
      class="kanmon-tabs__tab"
      :class="[
        `kanmon-tabs__tab--${accent}`,
        { 'kanmon-tabs__tab--active': activeTab === tab.id }
      ]"
      :aria-selected="activeTab === tab.id"
      :tabindex="activeTab === tab.id ? 0 : -1"
      @keydown="handleKeydown($event, tabs.indexOf(tab))"
      @click="activeTab = tab.id"
    >
      <component :is="tab.icon" v-if="tab.icon" class="kanmon-tabs__icon" aria-hidden="true" />
      <span>{{ tab.label }}</span>
      <span
        v-if="tab.badge !== undefined"
        class="kanmon-tabs__badge"
        :class="`kanmon-tabs__badge--${tab.badgeTone ?? 'neutral'}`"
      >
        {{ tab.badge }}
      </span>
    </button>
  </nav>
</template>

<style scoped>
.kanmon-tabs {
  display: flex;
  align-items: stretch;
  gap: 0.25rem;
  overflow-x: auto;
  border-bottom: 1px solid #1e293b;
}

.kanmon-tabs__tab {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  color: #94a3b8;
  font: inherit;
  font-size: 0.8125rem;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  background: transparent;
  border: 0;
  border-bottom: 2px solid transparent;
  transition: color 140ms ease, border-color 140ms ease;
}

.kanmon-tabs__tab:hover {
  color: #e2e8f0;
}

.kanmon-tabs__tab:focus-visible {
  outline: 2px solid #a5b4fc;
  outline-offset: -2px;
}

.kanmon-tabs__tab--indigo.kanmon-tabs__tab--active {
  color: #a5b4fc;
  border-bottom-color: #6366f1;
}

.kanmon-tabs__tab--purple.kanmon-tabs__tab--active {
  color: #c4b5fd;
  border-bottom-color: #a855f7;
}

.kanmon-tabs__tab--cyan.kanmon-tabs__tab--active {
  color: #67e8f9;
  border-bottom-color: #06b6d4;
}

.kanmon-tabs__icon {
  width: 1rem;
  height: 1rem;
  flex: none;
}

.kanmon-tabs__badge {
  padding: 0.125rem 0.5rem;
  border-radius: 9999px;
  font-size: 0.625rem;
  font-weight: 600;
  line-height: 1.4;
}

.kanmon-tabs__badge--neutral {
  color: #cbd5e1;
  background: #1e293b;
}

.kanmon-tabs__badge--danger {
  color: #fecdd3;
  background: rgb(244 63 94 / 20%);
  border: 1px solid rgb(244 63 94 / 40%);
}
</style>
