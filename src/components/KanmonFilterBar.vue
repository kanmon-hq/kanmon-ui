<script setup lang="ts">
import KanmonPanel from './KanmonPanel.vue'
</script>

<template>
  <KanmonPanel padding="small">
    <div class="kanmon-filter-bar-wrap">
      <div class="kanmon-filter-bar">
        <div class="kanmon-filter-bar__fields">
          <slot />
        </div>
        <div v-if="$slots.actions" class="kanmon-filter-bar__actions">
          <slot name="actions" />
        </div>
      </div>
    </div>
  </KanmonPanel>
</template>

<style scoped>
.kanmon-filter-bar-wrap {
  container-type: inline-size;
}

.kanmon-filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.kanmon-filter-bar__fields {
  display: flex;
  flex: 1 1 18rem;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
  min-width: 0;
}

.kanmon-filter-bar__actions {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

@container (max-width: 560px) {
  .kanmon-filter-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .kanmon-filter-bar__fields {
    flex: none;
  }

  .kanmon-filter-bar__actions {
    justify-content: flex-end;
  }
}
</style>
