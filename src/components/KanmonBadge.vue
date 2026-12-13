<script setup lang="ts">
export type KanmonBadgeTone = 'neutral' | 'indigo' | 'purple' | 'cyan' | 'emerald' | 'amber' | 'rose'
export type KanmonBadgeVariant = 'tag' | 'pill'

export interface KanmonBadgeProps {
  tone?: KanmonBadgeTone
  variant?: KanmonBadgeVariant
  mono?: boolean
  dot?: boolean
  pulse?: boolean
  uppercase?: boolean
}

withDefaults(defineProps<KanmonBadgeProps>(), {
  tone: 'neutral',
  variant: 'tag',
  mono: false,
  dot: false,
  pulse: false,
  uppercase: false
})
</script>

<template>
  <span
    class="kanmon-badge"
    :class="[
      `kanmon-badge--${tone}`,
      `kanmon-badge--${variant}`,
      {
        'kanmon-badge--mono': mono,
        'kanmon-badge--uppercase': uppercase
      }
    ]"
  >
    <span
      v-if="dot"
      class="kanmon-badge__dot"
      :class="{ 'kanmon-badge__dot--pulse': pulse }"
      aria-hidden="true"
    />
    <slot />
  </span>
</template>

<style scoped>
.kanmon-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.125rem 0.5rem;
  color: var(--kanmon-badge-color);
  font-size: 0.6875rem;
  font-weight: 650;
  line-height: 1.4;
  white-space: nowrap;
  background: var(--kanmon-badge-bg);
  border: 1px solid var(--kanmon-badge-border);
}

.kanmon-badge--tag {
  border-radius: 0.375rem;
}

.kanmon-badge--pill {
  padding: 0.125rem 0.625rem;
  border-radius: 9999px;
}

.kanmon-badge--mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.kanmon-badge--uppercase {
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.kanmon-badge__dot {
  width: 0.375rem;
  height: 0.375rem;
  flex: none;
  background: currentcolor;
  border-radius: 9999px;
}

.kanmon-badge__dot--pulse {
  animation: kanmon-badge-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes kanmon-badge-pulse {
  0%, 100% {
    opacity: 1;
  }

  50% {
    opacity: 0.4;
  }
}

.kanmon-badge--neutral {
  --kanmon-badge-color: #cbd5e1;
  --kanmon-badge-bg: rgb(30 41 59 / 85%);
  --kanmon-badge-border: #334155;
}

.kanmon-badge--indigo {
  --kanmon-badge-color: #a5b4fc;
  --kanmon-badge-bg: rgb(99 102 241 / 14%);
  --kanmon-badge-border: rgb(99 102 241 / 32%);
}

.kanmon-badge--purple {
  --kanmon-badge-color: #d8b4fe;
  --kanmon-badge-bg: rgb(168 85 247 / 14%);
  --kanmon-badge-border: rgb(168 85 247 / 32%);
}

.kanmon-badge--cyan {
  --kanmon-badge-color: #67e8f9;
  --kanmon-badge-bg: rgb(6 182 212 / 14%);
  --kanmon-badge-border: rgb(6 182 212 / 32%);
}

.kanmon-badge--emerald {
  --kanmon-badge-color: #6ee7b7;
  --kanmon-badge-bg: rgb(16 185 129 / 14%);
  --kanmon-badge-border: rgb(16 185 129 / 32%);
}

.kanmon-badge--amber {
  --kanmon-badge-color: #fcd34d;
  --kanmon-badge-bg: rgb(245 158 11 / 14%);
  --kanmon-badge-border: rgb(245 158 11 / 32%);
}

.kanmon-badge--rose {
  --kanmon-badge-color: #fda4af;
  --kanmon-badge-bg: rgb(244 63 94 / 14%);
  --kanmon-badge-border: rgb(244 63 94 / 32%);
}
</style>
