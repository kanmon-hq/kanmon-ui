<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch, type Component } from 'vue'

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
const navRef = ref<HTMLElement | null>(null)
const canScrollLeft = ref(false)
const canScrollRight = ref(false)
let resizeObserver: ResizeObserver | null = null

function updateScrollHints() {
  const el = navRef.value
  if (!el) return
  canScrollLeft.value = el.scrollLeft > 4
  canScrollRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}

function scrollTabs(direction: -1 | 1) {
  const el = navRef.value
  if (!el) return
  el.scrollBy({ left: direction * Math.max(160, el.clientWidth * 0.6), behavior: 'smooth' })
}

function selectTab(tabId: string, event: Event) {
  activeTab.value = tabId
  const el = event.currentTarget as HTMLElement | null
  el?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
}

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
  const targetBtn = buttons?.[nextIndex]
  targetBtn?.focus()
  targetBtn?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
}

onMounted(() => {
  updateScrollHints()
  if (typeof ResizeObserver !== 'undefined' && navRef.value) {
    resizeObserver = new ResizeObserver(updateScrollHints)
    resizeObserver.observe(navRef.value)
  }
})

watch(() => props.tabs.length, () => {
  requestAnimationFrame(updateScrollHints)
})

onUnmounted(() => {
  resizeObserver?.disconnect()
})
</script>

<template>
  <div class="kanmon-tabs-wrap">
    <button
      v-if="canScrollLeft"
      type="button"
      class="kanmon-tabs__arrow kanmon-tabs__arrow--left"
      aria-label="前のタブへスクロール"
      @click="scrollTabs(-1)"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m15 18-6-6 6-6" />
      </svg>
    </button>

    <nav
      ref="navRef"
      class="kanmon-tabs"
      role="tablist"
      :aria-label="label"
      @scroll.passive="updateScrollHints"
    >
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
        @click="selectTab(tab.id, $event)"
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

    <button
      v-if="canScrollRight"
      type="button"
      class="kanmon-tabs__arrow kanmon-tabs__arrow--right"
      aria-label="次のタブへスクロール"
      @click="scrollTabs(1)"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m9 18 6-6-6-6" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.kanmon-tabs-wrap {
  container-type: inline-size;
  position: relative;
  border-bottom: 1px solid #1e293b;
}

.kanmon-tabs {
  display: flex;
  align-items: stretch;
  gap: 0.25rem;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: inline proximity;
  scroll-padding-inline: 2rem;
  scrollbar-width: none;
}

.kanmon-tabs::-webkit-scrollbar {
  display: none;
}

.kanmon-tabs__tab {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 0.4375rem;
  scroll-snap-align: start;
  padding: 0.625rem 0.75rem;
  color: #94a3b8;
  font: inherit;
  font-size: 0.75rem;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;
  background: transparent;
  border: 0;
  border-radius: 0.625rem 0.625rem 0 0;
  transition: color 140ms ease, background-color 140ms ease;
}

@container (min-width: 560px) {
  .kanmon-tabs__tab {
    gap: 0.5rem;
    padding: 0.75rem 1rem;
    font-size: 0.8125rem;
  }
}

.kanmon-tabs__tab:hover {
  color: #e2e8f0;
  background: rgb(30 41 59 / 35%);
}

.kanmon-tabs__tab:focus-visible {
  outline: 2px solid #a5b4fc;
  outline-offset: -2px;
}

.kanmon-tabs__tab--active::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 2px;
  background: currentcolor;
}

.kanmon-tabs__tab--indigo.kanmon-tabs__tab--active {
  color: #a5b4fc;
  background: rgb(99 102 241 / 10%);
}

.kanmon-tabs__tab--purple.kanmon-tabs__tab--active {
  color: #c4b5fd;
  background: rgb(168 85 247 / 10%);
}

.kanmon-tabs__tab--cyan.kanmon-tabs__tab--active {
  color: #67e8f9;
  background: rgb(6 182 212 / 10%);
}

.kanmon-tabs__icon {
  width: 0.9375rem;
  height: 0.9375rem;
  flex: none;
}

.kanmon-tabs__badge {
  padding: 0.125rem 0.4375rem;
  border-radius: 9999px;
  font-size: 0.625rem;
  font-weight: 650;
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

.kanmon-tabs__arrow {
  position: absolute;
  top: 0;
  bottom: 1px;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  color: #e2e8f0;
  cursor: pointer;
  border: 0;
  transition: color 140ms ease;
}

.kanmon-tabs__arrow:hover {
  color: #fff;
}

.kanmon-tabs__arrow--left {
  left: 0;
  background: linear-gradient(to right, #020617 55%, transparent);
}

.kanmon-tabs__arrow--right {
  right: 0;
  background: linear-gradient(to left, #020617 55%, transparent);
}
</style>
