import type { Meta, StoryObj } from '@storybook/vue3-vite'
import KanmonTabs from './KanmonTabs.vue'

const meta = {
  title: 'Components/Tabs',
  component: KanmonTabs,
  tags: ['autodocs'],
  args: {
    tabs: [
      { id: 'overview', label: 'Overview' },
      { id: 'services', label: 'Services', badge: 4 },
      { id: 'alerts', label: 'Alerts', badge: 2, badgeTone: 'danger' }
    ],
    modelValue: 'overview',
    accent: 'indigo',
    label: 'Storybook example tabs'
  },
  argTypes: {
    accent: {
      control: 'select',
      options: ['indigo', 'purple', 'cyan']
    }
  }
} satisfies Meta<typeof KanmonTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const AccentVariants: Story = {
  render: (args) => ({
    components: { KanmonTabs },
    setup: () => ({ args }),
    template: `
      <div style="display: grid; gap: 1.5rem">
        <KanmonTabs v-bind="args" accent="indigo" />
        <KanmonTabs v-bind="args" accent="purple" />
        <KanmonTabs v-bind="args" accent="cyan" />
      </div>
    `
  })
}
