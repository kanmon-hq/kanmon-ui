<script setup lang="ts" generic="T extends Record<string, any>">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import KanmonEmptyState from './KanmonEmptyState.vue'
import KanmonPanel from './KanmonPanel.vue'

export interface KanmonTableColumn {
  key: string
  label: string
  align?: 'left' | 'center' | 'right'
  mono?: boolean
  width?: string
}

export interface KanmonDataTableProps<T = Record<string, any>> {
  title?: string
  subtitle?: string
  count?: number
  columns: KanmonTableColumn[]
  rows: T[]
  rowKey: (row: T) => string
  loading?: boolean
  emptyMessage?: string
  emptyDescription?: string
  expandable?: boolean
  expandedKey?: string | null
}

const props = withDefaults(defineProps<KanmonDataTableProps<T>>(), {
  title: '',
  subtitle: '',
  count: undefined,
  loading: false,
  emptyMessage: 'データがありません',
  emptyDescription: '',
  expandable: false,
  expandedKey: null
})

const emit = defineEmits<{
  rowClick: [row: T]
  toggleExpand: [key: string, row: T]
}>()

const scrollRef = ref<HTMLElement | null>(null)
const hasOverflowRight = ref(false)
let resizeObserver: ResizeObserver | null = null

function updateOverflowHint() {
  const el = scrollRef.value
  if (!el) return
  hasOverflowRight.value = el.scrollWidth > el.clientWidth + 4 && el.scrollLeft + el.clientWidth < el.scrollWidth - 4
}

onMounted(() => {
  updateOverflowHint()
  if (typeof ResizeObserver !== 'undefined' && scrollRef.value) {
    resizeObserver = new ResizeObserver(updateOverflowHint)
    resizeObserver.observe(scrollRef.value)
  }
})

watch(() => props.rows.length, () => {
  requestAnimationFrame(updateOverflowHint)
})

onUnmounted(() => {
  resizeObserver?.disconnect()
})
</script>

<template>
  <KanmonPanel padding="none" overflow="hidden">
    <div v-if="title || $slots.icon || $slots['header-extra']" class="kanmon-table__header">
      <div class="kanmon-table__title-group">
        <span v-if="$slots.icon" class="kanmon-table__icon">
          <slot name="icon" />
        </span>
        <div class="kanmon-table__title-wrap">
          <div class="kanmon-table__title-row">
            <h3 v-if="title" class="kanmon-table__title">{{ title }}</h3>
            <span v-if="count !== undefined" class="kanmon-table__count">{{ count }}</span>
          </div>
          <p v-if="subtitle" class="kanmon-table__subtitle">{{ subtitle }}</p>
        </div>
      </div>
      <div v-if="$slots['header-extra']" class="kanmon-table__header-extra">
        <slot name="header-extra" />
      </div>
    </div>

    <div class="kanmon-table__container" :class="{ 'kanmon-table__container--overflow-right': hasOverflowRight }">
      <div
        ref="scrollRef"
        class="kanmon-table__scroll"
        tabindex="0"
        role="region"
        :aria-label="title || 'データテーブル'"
        @scroll.passive="updateOverflowHint"
      >
        <table class="kanmon-table">
          <thead>
            <tr>
              <th v-if="expandable" class="kanmon-table__th kanmon-table__th--expand" />
              <th
                v-for="col in columns"
                :key="col.key"
                class="kanmon-table__th"
                :class="`kanmon-table__align--${col.align ?? 'left'}`"
                :style="col.width ? { width: col.width } : undefined"
              >
                {{ col.label }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="rows.length === 0" class="kanmon-table__empty-row">
              <td :colspan="columns.length + (expandable ? 1 : 0)" class="kanmon-table__empty-cell">
                <slot name="empty">
                  <KanmonEmptyState :message="emptyMessage" :description="emptyDescription" compact />
                </slot>
              </td>
            </tr>
            <template v-for="row in rows" :key="rowKey(row)">
              <tr
                class="kanmon-table__row"
                :class="{
                  'kanmon-table__row--clickable': expandable,
                  'kanmon-table__row--expanded': expandable && expandedKey === rowKey(row)
                }"
                @click="expandable ? emit('toggleExpand', rowKey(row), row) : emit('rowClick', row)"
              >
                <td v-if="expandable" class="kanmon-table__td kanmon-table__td--expand">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="kanmon-table__chevron"
                    :class="{ 'kanmon-table__chevron--open': expandedKey === rowKey(row) }"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </td>
                <td
                  v-for="(col, colIdx) in columns"
                  :key="col.key"
                  :data-label="col.label"
                  class="kanmon-table__td"
                  :class="[
                    `kanmon-table__align--${col.align ?? 'left'}`,
                    {
                      'kanmon-table__td--mono': col.mono,
                      'kanmon-table__td--primary': colIdx === 0,
                      'kanmon-table__td--actions': col.key === 'actions'
                    }
                  ]"
                >
                  <div class="kanmon-table__cell-value">
                    <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">
                      {{ row[col.key] ?? '-' }}
                    </slot>
                  </div>
                </td>
              </tr>
              <tr v-if="expandable && expandedKey === rowKey(row)" class="kanmon-table__expanded-row">
                <td :colspan="columns.length + 1" class="kanmon-table__expanded-cell">
                  <slot name="expanded" :row="row" />
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>
    </div>

    <slot name="footer" />
  </KanmonPanel>
</template>

<style scoped>
.kanmon-table__header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  border-bottom: 1px solid #1e293b;
}

.kanmon-table__title-group {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  min-width: 0;
}

.kanmon-table__title-wrap {
  min-width: 0;
}

.kanmon-table__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  color: #94a3b8;
}

.kanmon-table__title-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.kanmon-table__title {
  margin: 0;
  color: #f8fafc;
  font-size: 0.875rem;
  font-weight: 700;
}

.kanmon-table__count {
  padding: 0.125rem 0.5rem;
  color: #cbd5e1;
  font-size: 0.6875rem;
  font-weight: 650;
  background: #1e293b;
  border-radius: 9999px;
}

.kanmon-table__subtitle {
  margin: 0.125rem 0 0;
  color: #64748b;
  font-size: 0.75rem;
}

.kanmon-table__header-extra {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.kanmon-table__container {
  position: relative;
}

.kanmon-table__container--overflow-right::after {
  content: '';
  pointer-events: none;
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 2rem;
  background: linear-gradient(to left, rgb(2 6 23 / 85%), transparent);
}

.kanmon-table__scroll {
  container-type: inline-size;
  container-name: kanmon-table;
  overflow-x: auto;
}

.kanmon-table__scroll:focus-visible {
  outline: 2px solid #818cf8;
  outline-offset: -2px;
}

.kanmon-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 0.8125rem;
}

.kanmon-table__th {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 0.75rem 1rem;
  color: #94a3b8;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  white-space: nowrap;
  background: #070d1d;
  border-bottom: 1px solid #1e293b;
}

.kanmon-table__th--expand {
  width: 2.25rem;
}

.kanmon-table__row {
  border-bottom: 1px solid rgb(30 41 59 / 70%);
  transition: background-color 120ms ease, border-color 120ms ease;
}

.kanmon-table__row:last-child {
  border-bottom: 0;
}

.kanmon-table__row:hover {
  background: rgb(30 41 59 / 35%);
}

.kanmon-table__row--clickable {
  cursor: pointer;
}

.kanmon-table__td {
  padding: 0.75rem 1rem;
  color: #e2e8f0;
  vertical-align: middle;
}

.kanmon-table__td--expand {
  color: #64748b;
}

.kanmon-table__td--mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.kanmon-table__align--left { text-align: left; }
.kanmon-table__align--center { text-align: center; }
.kanmon-table__align--right { text-align: right; }

.kanmon-table__chevron {
  transition: transform 150ms ease;
}

.kanmon-table__chevron--open {
  transform: rotate(90deg);
}

.kanmon-table__empty-cell {
  padding: 0;
}

.kanmon-table__expanded-row {
  background: rgb(2 6 23 / 55%);
  border-bottom: 1px solid #1e293b;
}

.kanmon-table__expanded-cell {
  padding: 1rem 1.25rem;
}

.kanmon-table__cell-value {
  min-width: 0;
}

@container kanmon-table (max-width: 760px) {
  .kanmon-table,
  .kanmon-table tbody,
  .kanmon-table tr,
  .kanmon-table td {
    display: block;
    width: 100%;
    box-sizing: border-box;
  }

  .kanmon-table thead {
    display: none;
  }

  .kanmon-table tbody {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding: 0.75rem;
    background: rgb(2 6 23 / 55%);
  }

  .kanmon-table__empty-row {
    background: transparent;
    border: 0;
  }

  .kanmon-table__row {
    position: relative;
    padding: 0.875rem 1rem;
    background: rgb(15 23 42 / 92%);
    border: 1px solid #1e293b;
    border-radius: 0.875rem;
    box-shadow: 0 4px 12px rgb(0 0 0 / 18%);
  }

  .kanmon-table__row:last-child {
    border-bottom: 1px solid #1e293b;
  }

  .kanmon-table__row--expanded {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
    border-color: rgb(99 102 241 / 45%);
  }

  .kanmon-table__td {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.4375rem 0;
    text-align: right;
    border-bottom: 1px solid rgb(30 41 59 / 55%);
  }

  .kanmon-table__td:last-child {
    border-bottom: 0;
  }

  .kanmon-table__td::before {
    content: attr(data-label);
    flex: none;
    color: #94a3b8;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 0.6875rem;
    font-weight: 600;
    text-align: left;
  }

  /* 1列目: カードヘッダー化 */
  .kanmon-table__td--primary {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
    padding: 0 1.75rem 0.625rem 0;
    margin-bottom: 0.25rem;
    text-align: left;
    border-bottom: 1px solid #334155;
  }

  .kanmon-table__td--primary::before {
    font-size: 0.625rem;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #64748b;
  }

  .kanmon-table__td--primary .kanmon-table__cell-value {
    align-items: flex-start;
    text-align: left;
    width: 100%;
  }

  /* 操作列: カードフッター化 */
  .kanmon-table__td--actions {
    padding: 0.625rem 0 0;
    margin-top: 0.25rem;
    border-top: 1px solid #1e293b;
    border-bottom: 0;
    justify-content: flex-end;
  }

  .kanmon-table__td--actions::before {
    content: none;
  }

  .kanmon-table__td--expand {
    position: absolute;
    top: 0.875rem;
    right: 0.875rem;
    width: auto;
    padding: 0.25rem;
    border: 0;
  }

  .kanmon-table__td--expand::before {
    content: none;
  }

  .kanmon-table__cell-value {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    word-break: break-word;
  }

  .kanmon-table__expanded-row {
    margin-top: -0.75rem;
    border: 1px solid rgb(99 102 241 / 45%);
    border-top: 0;
    border-radius: 0 0 0.875rem 0.875rem;
  }

  .kanmon-table__expanded-cell {
    padding: 0.75rem;
  }
}
</style>
