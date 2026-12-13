<script setup lang="ts">
export interface KanmonEmptyStateProps {
  message: string
  description?: string
  compact?: boolean
}

withDefaults(defineProps<KanmonEmptyStateProps>(), {
  description: '',
  compact: false
})
</script>

<template>
  <div class="kanmon-empty" :class="{ 'kanmon-empty--compact': compact }">
    <div v-if="$slots.icon" class="kanmon-empty__icon">
      <slot name="icon" />
    </div>
    <p class="kanmon-empty__message">{{ message }}</p>
    <p v-if="description" class="kanmon-empty__description">{{ description }}</p>
    <div v-if="$slots.action" class="kanmon-empty__action">
      <slot name="action" />
    </div>
  </div>
</template>

<style scoped>
.kanmon-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 2.5rem 1.5rem;
  text-align: center;
}

.kanmon-empty--compact {
  padding: 1.75rem 1rem;
}

.kanmon-empty__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #475569;
}

.kanmon-empty__message {
  margin: 0;
  color: #94a3b8;
  font-size: 0.875rem;
  font-weight: 500;
}

.kanmon-empty__description {
  margin: 0;
  color: #64748b;
  font-size: 0.75rem;
}

.kanmon-empty__action {
  margin-top: 0.5rem;
}
</style>
