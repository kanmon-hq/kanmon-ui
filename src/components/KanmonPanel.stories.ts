import type { Meta, StoryObj } from '@storybook/vue3-vite'
import KanmonPanel from './KanmonPanel.vue'

const meta = {
  title: 'Components/Panel',
  component: KanmonPanel,
  tags: ['autodocs'],
  args: {
    padding: 'medium',
    overflow: 'visible'
  },
  argTypes: {
    padding: {
      control: 'select',
      options: ['none', 'small', 'medium']
    },
    overflow: {
      control: 'select',
      options: ['hidden', 'visible']
    }
  },
  render: (args) => ({
    components: { KanmonPanel },
    setup: () => ({ args }),
    template: `
      <KanmonPanel v-bind="args">
        <h2 style="margin: 0 0 0.5rem">Connection details</h2>
        <p style="margin: 0; color: #94a3b8">Shared bordered surface for related content.</p>
      </KanmonPanel>
    `
  })
} satisfies Meta<typeof KanmonPanel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
