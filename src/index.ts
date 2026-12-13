import './styles/host.css'

export { default as KanmonAlert } from './components/KanmonAlert.vue'
export { default as KanmonBadge } from './components/KanmonBadge.vue'
export { default as KanmonButton } from './components/KanmonButton.vue'
export { default as KanmonCheckbox } from './components/KanmonCheckbox.vue'
export { default as KanmonConfirmDialog } from './components/KanmonConfirmDialog.vue'
export { default as KanmonConnectionModal } from './components/KanmonConnectionModal.vue'
export { default as KanmonConsoleShell } from './components/KanmonConsoleShell.vue'
export { default as KanmonCopyField } from './components/KanmonCopyField.vue'
export { default as KanmonDataTable } from './components/KanmonDataTable.vue'
export { default as KanmonEmptyState } from './components/KanmonEmptyState.vue'
export { default as KanmonFeatureGrid } from './components/KanmonFeatureGrid.vue'
export { default as KanmonFilterBar } from './components/KanmonFilterBar.vue'
export { default as KanmonFormField } from './components/KanmonFormField.vue'
export { default as KanmonFormModal } from './components/KanmonFormModal.vue'
export { default as KanmonInput } from './components/KanmonInput.vue'
export { default as KanmonKeyValue } from './components/KanmonKeyValue.vue'
export { default as KanmonModal } from './components/KanmonModal.vue'
export { default as KanmonPagination } from './components/KanmonPagination.vue'
export { default as KanmonPanel } from './components/KanmonPanel.vue'
export { default as KanmonProgress } from './components/KanmonProgress.vue'
export { default as KanmonSelect } from './components/KanmonSelect.vue'
export { default as KanmonStatCard } from './components/KanmonStatCard.vue'
export { default as KanmonTabs } from './components/KanmonTabs.vue'
export { default as KanmonTagInput } from './components/KanmonTagInput.vue'

export { useClipboard } from './composables/useClipboard'
export { useKanmonAction } from './composables/useKanmonAction'
export { useKanmonAlert } from './composables/useKanmonAlert'
export { useKanmonConnection } from './composables/useKanmonConnection'

export { KanmonApiError, createApiClient, fetchAcrossTenants } from './utils/api'
export { createKanmonElement } from './utils/ce'
export {
  parseTenantsJson,
  readKanmonStorage,
  removeKanmonStorage,
  resolveKanmonWindowConfig,
  writeKanmonStorage
} from './utils/config'
export {
  formatDateTime,
  formatNumber,
  formatUnixTimestamp,
  formatUsd,
  isUnixExpired
} from './utils/format'

export type { KanmonAlertProps, KanmonAlertVariant } from './components/KanmonAlert.vue'
export type { KanmonBadgeProps, KanmonBadgeTone, KanmonBadgeVariant } from './components/KanmonBadge.vue'
export type { KanmonButtonProps, KanmonButtonSize, KanmonButtonVariant } from './components/KanmonButton.vue'
export type { KanmonCheckboxProps } from './components/KanmonCheckbox.vue'
export type { KanmonConfirmDetail, KanmonConfirmDialogProps } from './components/KanmonConfirmDialog.vue'
export type { KanmonConnectionField, KanmonConnectionModalProps } from './components/KanmonConnectionModal.vue'
export type { KanmonConsoleShellProps, KanmonStatItem } from './components/KanmonConsoleShell.vue'
export type { KanmonCopyFieldProps } from './components/KanmonCopyField.vue'
export type { KanmonDataTableProps, KanmonTableColumn } from './components/KanmonDataTable.vue'
export type { KanmonEmptyStateProps } from './components/KanmonEmptyState.vue'
export type { KanmonFeatureGridProps, KanmonFeatureItem } from './components/KanmonFeatureGrid.vue'
export type { KanmonFormFieldProps } from './components/KanmonFormField.vue'
export type { KanmonFormFieldSchema, KanmonFormFieldType, KanmonFormModalProps } from './components/KanmonFormModal.vue'
export type { KanmonInputProps } from './components/KanmonInput.vue'
export type { KanmonKeyValueItem, KanmonKeyValueProps } from './components/KanmonKeyValue.vue'
export type { KanmonModalProps, KanmonModalSize } from './components/KanmonModal.vue'
export type { KanmonPaginationProps } from './components/KanmonPagination.vue'
export type { KanmonPanelPadding, KanmonPanelProps } from './components/KanmonPanel.vue'
export type { KanmonProgressProps, KanmonProgressSegment } from './components/KanmonProgress.vue'
export type { KanmonSelectOption, KanmonSelectProps } from './components/KanmonSelect.vue'
export type { KanmonStatCardAccent, KanmonStatCardProps } from './components/KanmonStatCard.vue'
export type { KanmonTabBadgeTone, KanmonTabItem, KanmonTabsAccent, KanmonTabsProps } from './components/KanmonTabs.vue'
export type { KanmonTagInputProps, KanmonTagSuggestion } from './components/KanmonTagInput.vue'

export type { KanmonActionOptions, KanmonAlertController } from './composables/useKanmonAction'
export type { UseKanmonAlertOptions } from './composables/useKanmonAlert'
export type { KanmonConnectionFieldConfig, UseKanmonConnectionOptions } from './composables/useKanmonConnection'
export type { KanmonApiClientOptions, KanmonRequestOptions } from './utils/api'
export type { CreateKanmonElementOptions } from './utils/ce'
export type {
  KanmonAccent,
  KanmonAlertState,
  KanmonBrandAccent,
  KanmonConnectionTestResult,
  KanmonHealthStatus,
  KanmonTenantOption
} from './types'
