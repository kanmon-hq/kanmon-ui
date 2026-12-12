<script setup lang="ts">
export type KanmonStatCardAccent = 'indigo' | 'purple' | 'cyan' | 'emerald' | 'amber' | 'rose'

export interface KanmonStatCardProps {
  label: string
  value: string | number
  unit?: string
  description?: string
  accent?: KanmonStatCardAccent
}

withDefaults(defineProps<KanmonStatCardProps>(), {
  unit: '',
  description: '',
  accent: 'indigo'
})
</script>

<template>
  <article class="kanmon-stat-card" :class="`kanmon-stat-card--${accent}`">
    <div class="kanmon-stat-card__heading">
      <span class="kanmon-stat-card__label">{{ label }}</span>
      <span v-if="$slots.icon" class="kanmon-stat-card__icon">
        <slot name="icon" />
      </span>
    </div>
    <div class="kanmon-stat-card__value-row">
      <span class="kanmon-stat-card__value">{{ value }}</span>
      <span v-if="unit" class="kanmon-stat-card__unit">{{ unit }}</span>
    </div>
    <p v-if="description" class="kanmon-stat-card__description">{{ description }}</p>
    <slot />
  </article>
</template>

<style scoped>
.kanmon-stat-card {
  min-width: 0;
  padding: 1.25rem;
  background: rgb(15 23 42 / 88%);
  border: 1px solid #1e293b;
  border-radius: 1rem;
  box-shadow: 0 8px 20px rgb(0 0 0 / 16%);
}

.kanmon-stat-card__heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.kanmon-stat-card__label {
  color: #94a3b8;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 1.4;
  text-transform: uppercase;
}

.kanmon-stat-card__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  color: var(--kanmon-stat-color);
  background: var(--kanmon-stat-bg);
  border: 1px solid var(--kanmon-stat-border);
  border-radius: 0.75rem;
}

.kanmon-stat-card__value-row {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.kanmon-stat-card__value {
  overflow: hidden;
  color: var(--kanmon-stat-color);
  font-size: clamp(1.25rem, 3vw, 1.875rem);
  font-weight: 850;
  line-height: 1.2;
  text-overflow: ellipsis;
}

.kanmon-stat-card__unit {
  flex: none;
  color: #64748b;
  font-size: 0.75rem;
  font-weight: 600;
}

.kanmon-stat-card__description {
  margin: 0.25rem 0 0;
  color: #94a3b8;
  font-size: 0.6875rem;
  line-height: 1.5;
}

.kanmon-stat-card--indigo {
  --kanmon-stat-color: #a5b4fc;
  --kanmon-stat-bg: rgb(99 102 241 / 12%);
  --kanmon-stat-border: rgb(99 102 241 / 24%);
}

.kanmon-stat-card--purple {
  --kanmon-stat-color: #c4b5fd;
  --kanmon-stat-bg: rgb(168 85 247 / 12%);
  --kanmon-stat-border: rgb(168 85 247 / 24%);
}

.kanmon-stat-card--cyan {
  --kanmon-stat-color: #67e8f9;
  --kanmon-stat-bg: rgb(6 182 212 / 12%);
  --kanmon-stat-border: rgb(6 182 212 / 24%);
}

.kanmon-stat-card--emerald {
  --kanmon-stat-color: #6ee7b7;
  --kanmon-stat-bg: rgb(16 185 129 / 12%);
  --kanmon-stat-border: rgb(16 185 129 / 24%);
}

.kanmon-stat-card--amber {
  --kanmon-stat-color: #fcd34d;
  --kanmon-stat-bg: rgb(245 158 11 / 12%);
  --kanmon-stat-border: rgb(245 158 11 / 24%);
}

.kanmon-stat-card--rose {
  --kanmon-stat-color: #fda4af;
  --kanmon-stat-bg: rgb(244 63 94 / 12%);
  --kanmon-stat-border: rgb(244 63 94 / 24%);
}
</style>
