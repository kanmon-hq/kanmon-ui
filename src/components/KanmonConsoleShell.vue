<script setup lang="ts">
import type { Component } from 'vue'
import type { KanmonAlertState, KanmonBrandAccent } from '../types'
import type { useKanmonConnection } from '../composables/useKanmonConnection'
import KanmonAlert from './KanmonAlert.vue'
import KanmonBadge, { type KanmonBadgeTone } from './KanmonBadge.vue'
import KanmonButton from './KanmonButton.vue'
import KanmonConnectionModal, { type KanmonConnectionField } from './KanmonConnectionModal.vue'
import KanmonStatCard, { type KanmonStatCardAccent } from './KanmonStatCard.vue'
import KanmonTabs, { type KanmonTabItem } from './KanmonTabs.vue'

export interface KanmonStatItem {
  label: string
  value: string | number
  unit?: string
  description?: string
  accent?: KanmonStatCardAccent
  icon?: Component
}

export interface KanmonConsoleShellProps {
  title: string
  subtitle?: string
  badge?: string
  badgeTone?: KanmonBadgeTone
  badgePulse?: boolean
  accent?: KanmonBrandAccent
  embedded?: boolean
  endpointLabel?: string
  isCustomizedEndpoint?: boolean
  loading?: boolean
  tabs: KanmonTabItem[]
  stats?: KanmonStatItem[]
  alert?: KanmonAlertState | null
  connection?: ReturnType<typeof useKanmonConnection<any>>
  connectionFields?: KanmonConnectionField[]
  connectionTitle?: string
  connectionSubtitle?: string
}

const props = withDefaults(defineProps<KanmonConsoleShellProps>(), {
  subtitle: '',
  badge: '',
  badgeTone: undefined,
  badgePulse: false,
  accent: 'indigo',
  embedded: false,
  endpointLabel: undefined,
  isCustomizedEndpoint: false,
  loading: false,
  stats: undefined,
  alert: null,
  connection: undefined,
  connectionFields: undefined,
  connectionTitle: '接続先設定',
  connectionSubtitle: 'API サーバーと認証キーを設定します'
})

const activeTab = defineModel<string>('activeTab', { required: true })

const emit = defineEmits<{
  openSettings: []
  refresh: []
  dismissAlert: []
  retryAlert: []
  connectionSaved: []
  connectionReset: []
}>()

function handleOpenSettings() {
  if (props.connection) {
    props.connection.openModal()
  } else {
    emit('openSettings')
  }
}

async function handleConnectionSave() {
  if (!props.connection) return
  await props.connection.save()
  emit('connectionSaved')
}

async function handleConnectionReset() {
  if (!props.connection) return
  await props.connection.reset()
  emit('connectionReset')
}
</script>

<template>
  <div class="kanmon-shell" :class="`kanmon-shell--${accent}`">
    <div class="kanmon-shell__inner">
      <header v-if="!embedded" class="kanmon-shell__header">
        <div class="kanmon-shell__brand">
          <div v-if="$slots.icon" class="kanmon-shell__icon">
            <slot name="icon" />
          </div>
          <div class="kanmon-shell__titles">
            <div class="kanmon-shell__title-row">
              <h1 class="kanmon-shell__title">{{ title }}</h1>
              <KanmonBadge
                v-if="badge"
                :tone="badgeTone ?? accent"
                variant="pill"
                :dot="badgePulse"
                :pulse="badgePulse"
              >
                {{ badge }}
              </KanmonBadge>
            </div>
            <p v-if="subtitle" class="kanmon-shell__subtitle">{{ subtitle }}</p>
          </div>
        </div>

        <div class="kanmon-shell__actions">
          <button
            v-if="connection || endpointLabel !== undefined"
            type="button"
            class="kanmon-shell__endpoint"
            title="接続先設定を変更"
            @click="handleOpenSettings"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
              <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
              <line x1="6" x2="6.01" y1="6" y2="6" />
              <line x1="6" x2="6.01" y1="18" y2="18" />
            </svg>
            <span class="kanmon-shell__endpoint-url">
              {{ (connection ? connection.values.apiBaseUrl : endpointLabel) || '同一オリジン' }}
            </span>
            <KanmonBadge v-if="connection ? connection.isCustomized.value : isCustomizedEndpoint" tone="amber" variant="tag">カスタム</KanmonBadge>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="kanmon-shell__endpoint-gear" aria-hidden="true">
              <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>

          <slot name="header-actions" />

          <KanmonButton
            variant="secondary"
            :disabled="loading"
            title="再読み込み"
            aria-label="再読み込み"
            @click="emit('refresh')"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              :class="{ 'kanmon-shell__spin': loading }"
              aria-hidden="true"
            >
              <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
              <path d="M21 3v5h-5" />
              <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
              <path d="M8 16H3v5" />
            </svg>
          </KanmonButton>
        </div>
      </header>

      <KanmonAlert
        v-if="alert"
        :variant="alert.variant"
        dismissible
        @dismiss="emit('dismissAlert')"
      >
        {{ alert.message }}
        <template v-if="alert.retryable" #action>
          <KanmonButton size="small" variant="secondary" @click="emit('retryAlert')">
            再試行
          </KanmonButton>
        </template>
      </KanmonAlert>

      <div v-if="$slots.stats || (stats && stats.length > 0)" class="kanmon-shell__stats">
        <slot name="stats">
          <KanmonStatCard
            v-for="item in stats"
            :key="item.label"
            :label="item.label"
            :value="item.value"
            :unit="item.unit"
            :description="item.description"
            :accent="item.accent"
          >
            <template v-if="item.icon" #icon>
              <component :is="item.icon" style="width: 1rem; height: 1rem" aria-hidden="true" />
            </template>
          </KanmonStatCard>
        </slot>
      </div>

      <KanmonTabs
        v-if="tabs.length > 0"
        v-model="activeTab"
        :tabs="tabs"
        :accent="accent"
      />

      <div class="kanmon-shell__content">
        <slot />
      </div>

      <KanmonConnectionModal
        v-if="connection && connectionFields"
        v-model:values="connection.form.value"
        :open="connection.showModal.value"
        :title="connectionTitle"
        :subtitle="connectionSubtitle"
        :accent="accent"
        :fields="connectionFields"
        :testing="connection.isTesting.value"
        :test-result="connection.testResult.value"
        @close="connection.closeModal"
        @test="connection.runTest"
        @reset="handleConnectionReset"
        @save="handleConnectionSave"
      />
    </div>
  </div>
</template>

<style scoped>
.kanmon-shell {
  container-type: inline-size;
  container-name: kanmon-shell;
  min-height: 600px;
  width: 100%;
  color: #f1f5f9;
  background: #020617;
  border: 1px solid #1e293b;
  border-radius: 1rem;
  box-shadow: 0 25px 50px -12px rgb(0 0 0 / 50%);
  box-sizing: border-box;
}

.kanmon-shell--indigo {
  --kanmon-shell-color: #a5b4fc;
  --kanmon-shell-bg: rgb(99 102 241 / 16%);
  --kanmon-shell-border: rgb(99 102 241 / 32%);
}

.kanmon-shell--purple {
  --kanmon-shell-color: #d8b4fe;
  --kanmon-shell-bg: rgb(168 85 247 / 16%);
  --kanmon-shell-border: rgb(168 85 247 / 32%);
}

.kanmon-shell--cyan {
  --kanmon-shell-color: #67e8f9;
  --kanmon-shell-bg: rgb(6 182 212 / 16%);
  --kanmon-shell-border: rgb(6 182 212 / 32%);
}

.kanmon-shell__inner {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  max-width: 80rem;
  margin: 0 auto;
  padding: 1rem;
  box-sizing: border-box;
}

@container kanmon-shell (min-width: 640px) {
  .kanmon-shell__inner {
    gap: 1.5rem;
    padding: 1.5rem;
  }
}

.kanmon-shell__header {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.875rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid #1e293b;
}

@container kanmon-shell (min-width: 720px) {
  .kanmon-shell__header {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.kanmon-shell__brand {
  display: flex;
  align-items: center;
  gap: 0.875rem;
  min-width: 0;
}

.kanmon-shell__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  color: var(--kanmon-shell-color);
  background: var(--kanmon-shell-bg);
  border: 1px solid var(--kanmon-shell-border);
  border-radius: 0.875rem;
}

.kanmon-shell__titles {
  min-width: 0;
}

.kanmon-shell__title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
}

.kanmon-shell__title {
  margin: 0;
  color: #f8fafc;
  font-size: clamp(1.0625rem, 2.6cqi, 1.375rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.25;
}

.kanmon-shell__subtitle {
  margin: 0.25rem 0 0;
  color: #94a3b8;
  font-size: 0.8125rem;
}

.kanmon-shell__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
}

.kanmon-shell__endpoint {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  max-width: 100%;
  min-width: 0;
  padding: 0.4375rem 0.75rem;
  color: #cbd5e1;
  font: inherit;
  font-size: 0.75rem;
  cursor: pointer;
  background: rgb(15 23 42 / 90%);
  border: 1px solid #334155;
  border-radius: 0.75rem;
  transition: border-color 140ms ease, background-color 140ms ease;
}

@container kanmon-shell (min-width: 720px) {
  .kanmon-shell__endpoint {
    max-width: 20rem;
  }
}

.kanmon-shell__endpoint:hover {
  background: #1e293b;
  border-color: #475569;
}

.kanmon-shell__endpoint-url {
  overflow: hidden;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.kanmon-shell__endpoint-gear {
  flex: none;
  color: #94a3b8;
}

.kanmon-shell__stats {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 0.875rem;
}

@container kanmon-shell (min-width: 500px) {
  .kanmon-shell__stats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container kanmon-shell (min-width: 900px) {
  .kanmon-shell__stats {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1rem;
  }
}

.kanmon-shell__content {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  min-width: 0;
}

.kanmon-shell__spin {
  animation: kanmon-shell-spin 1s linear infinite;
}

@keyframes kanmon-shell-spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}
</style>
