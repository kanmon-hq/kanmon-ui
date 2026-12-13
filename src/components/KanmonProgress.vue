<script setup lang="ts">
import { computed } from 'vue'
import type { KanmonAccent } from '../types'

export interface KanmonProgressSegment {
  value: number
  accent: KanmonAccent
}

export interface KanmonProgressProps {
  value?: number
  max?: number
  accent?: KanmonAccent
  warnThreshold?: number
  segments?: KanmonProgressSegment[]
}

const props = withDefaults(defineProps<KanmonProgressProps>(), {
  value: 0,
  max: 100,
  accent: 'indigo',
  warnThreshold: 0.9,
  segments: undefined
})

const pct = computed(() => {
  if (props.max <= 0) return 0
  return Math.min(100, Math.max(0, (props.value / props.max) * 100))
})

const resolvedAccent = computed<KanmonAccent>(() =>
  props.max > 0 && props.value / props.max > props.warnThreshold ? 'rose' : props.accent
)
</script>

<template>
  <div class="kanmon-progress">
    <template v-if="segments && segments.length > 0">
      <div
        v-for="(seg, idx) in segments"
        :key="idx"
        class="kanmon-progress__bar"
        :class="`kanmon-progress__bar--${seg.accent}`"
        :style="{ width: `${max > 0 ? Math.min(100, Math.max(0, (seg.value / max) * 100)) : 0}%` }"
      />
    </template>
    <div
      v-else
      class="kanmon-progress__bar"
      :class="`kanmon-progress__bar--${resolvedAccent}`"
      :style="{ width: `${pct}%` }"
    />
  </div>
</template>

<style scoped>
.kanmon-progress {
  display: flex;
  width: 100%;
  height: 0.375rem;
  overflow: hidden;
  background: #1e293b;
  border-radius: 9999px;
}

.kanmon-progress__bar {
  height: 100%;
  transition: width 200ms ease;
}

.kanmon-progress__bar--indigo { background: #6366f1; }
.kanmon-progress__bar--purple { background: #a855f7; }
.kanmon-progress__bar--cyan { background: #06b6d4; }
.kanmon-progress__bar--emerald { background: #10b981; }
.kanmon-progress__bar--amber { background: #f59e0b; }
.kanmon-progress__bar--rose { background: #f43f5e; }
</style>
