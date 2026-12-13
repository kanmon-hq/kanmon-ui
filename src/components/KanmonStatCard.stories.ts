import type { Meta, StoryObj } from '@storybook/vue3-vite'
import KanmonStatCard from './KanmonStatCard.vue'

const meta = {
  title: 'Components/Stat Card',
  component: KanmonStatCard,
  tags: ['autodocs'],
  args: {
    label: 'Active services',
    value: 128,
    description: 'Across all workspaces',
    accent: 'indigo'
  },
  argTypes: {
    accent: {
      control: 'select',
      options: ['indigo', 'purple', 'cyan', 'emerald', 'amber', 'rose']
    }
  }
} satisfies Meta<typeof KanmonStatCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const AccentPalette: Story = {
  render: () => ({
    components: { KanmonStatCard },
    template: `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: 1rem">
        <KanmonStatCard label="Requests" :value="128" accent="indigo" />
        <KanmonStatCard label="Connections" :value="24" accent="purple" />
        <KanmonStatCard label="Latency" :value="86" unit="ms" accent="cyan" />
        <KanmonStatCard label="Success rate" value="99.9%" accent="emerald" />
        <KanmonStatCard label="Warnings" :value="3" accent="amber" />
        <KanmonStatCard label="Errors" :value="1" accent="rose" />
      </div>
    `
  })
}
