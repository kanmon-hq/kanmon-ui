<script setup lang="ts">
import { computed } from 'vue'
import type { KanmonBrandAccent } from '../types'
import KanmonButton from './KanmonButton.vue'
import KanmonSelect from './KanmonSelect.vue'

export interface KanmonPaginationProps {
  mode: 'offset' | 'cursor'
  pageSize: number
  pageSizeOptions?: number[]
  itemCount: number
  totalCount?: number
  currentPage?: number
  hasPrev?: boolean
  hasNext?: boolean
  loading?: boolean
  accent?: KanmonBrandAccent
}

const props = withDefaults(defineProps<KanmonPaginationProps>(), {
  pageSizeOptions: () => [10, 20, 50, 100],
  totalCount: 0,
  currentPage: 1,
  hasPrev: false,
  hasNext: false,
  loading: false,
  accent: 'indigo'
})

const emit = defineEmits<{
  'update:pageSize': [size: number]
  prev: []
  next: []
  goToPage: [page: number]
}>()

const totalPages = computed(() => {
  if (props.mode !== 'offset') return 1
  return Math.max(1, Math.ceil((props.totalCount ?? 0) / Math.max(1, props.pageSize)))
})

const rangeStart = computed(() => {
  if (props.totalCount === 0) return 0
  return (props.currentPage - 1) * props.pageSize + 1
})

const rangeEnd = computed(() => {
  return Math.min(props.currentPage * props.pageSize, props.totalCount ?? 0)
})

const canPrev = computed(() => (props.mode === 'offset' ? props.currentPage > 1 : props.hasPrev))
const canNext = computed(() => (props.mode === 'offset' ? props.currentPage < totalPages.value : props.hasNext))

const visiblePages = computed(() => {
  if (props.mode !== 'offset') return []
  const total = totalPages.value
  const current = props.currentPage
  const pages: number[] = []
  const start = Math.max(1, current - 2)
  const end = Math.min(total, start + 4)
  for (let p = Math.max(1, end - 4); p <= end; p++) {
    pages.push(p)
  }
  return pages
})

const pageSizeSelectModel = computed({
  get: () => props.pageSize,
  set: (v) => emit('update:pageSize', Number(v))
})

const selectOptions = computed(() =>
  props.pageSizeOptions.map((n) => ({ value: n, label: `${n}件` }))
)
</script>

<template>
  <div class="kanmon-pagination-wrap" :class="`kanmon-pagination--${accent}`">
    <div class="kanmon-pagination">
      <div class="kanmon-pagination__info">
      <template v-if="mode === 'offset'">
        全 <strong>{{ totalCount }}</strong> 件中
        <strong>{{ rangeStart }}〜{{ rangeEnd }}</strong> 件を表示
      </template>
      <template v-else>
        表示中: <strong>{{ itemCount }}</strong> 件
      </template>
    </div>

    <div class="kanmon-pagination__controls">
      <label class="kanmon-pagination__size">
        <span>表示件数</span>
        <KanmonSelect
          v-model="pageSizeSelectModel"
          size="small"
          :options="selectOptions"
          :disabled="loading"
          class="kanmon-pagination__select"
        />
      </label>

      <div class="kanmon-pagination__nav">
        <KanmonButton
          size="small"
          variant="secondary"
          :disabled="loading || !canPrev"
          @click="emit('prev')"
        >
          前へ
        </KanmonButton>

        <template v-if="mode === 'offset' && totalPages > 1">
          <button
            v-for="p in visiblePages"
            :key="p"
            type="button"
            class="kanmon-pagination__page"
            :class="{ 'kanmon-pagination__page--active': p === currentPage }"
            :disabled="loading"
            @click="emit('goToPage', p)"
          >
            {{ p }}
          </button>
        </template>
        <span v-else class="kanmon-pagination__badge">
          Page {{ currentPage }}
        </span>

        <KanmonButton
          size="small"
          variant="secondary"
          :disabled="loading || !canNext"
          @click="emit('next')"
        >
          次へ
        </KanmonButton>
      </div>
    </div>
    </div>
  </div>
</template>

<style scoped>
.kanmon-pagination-wrap {
  container-type: inline-size;
  border-top: 1px solid #1e293b;
}

.kanmon-pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  color: #94a3b8;
  font-size: 0.75rem;
}

@container (max-width: 560px) {
  .kanmon-pagination {
    flex-direction: column;
    align-items: stretch;
  }

  .kanmon-pagination__controls {
    justify-content: space-between;
  }
}

.kanmon-pagination--indigo { --kanmon-pg-bg: #4f46e5; }
.kanmon-pagination--purple { --kanmon-pg-bg: #7e22ce; }
.kanmon-pagination--cyan { --kanmon-pg-bg: #0891b2; }

.kanmon-pagination__info strong {
  color: #e2e8f0;
  font-weight: 700;
}

.kanmon-pagination__controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.875rem;
}

.kanmon-pagination__size {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.kanmon-pagination__select {
  width: auto;
}

.kanmon-pagination__nav {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
}

.kanmon-pagination__page {
  min-width: 1.875rem;
  height: 1.875rem;
  padding: 0 0.5rem;
  color: #cbd5e1;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 0.5rem;
  transition: background-color 140ms ease, color 140ms ease, border-color 140ms ease;
}

.kanmon-pagination__page:hover:not(:disabled) {
  background: #334155;
}

.kanmon-pagination__page--active {
  color: #fff;
  background: var(--kanmon-pg-bg);
  border-color: transparent;
}

.kanmon-pagination__badge {
  padding: 0.25rem 0.625rem;
  color: #cbd5e1;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-weight: 600;
  background: #0f172a;
  border: 1px solid #1e293b;
  border-radius: 0.5rem;
}
</style>
