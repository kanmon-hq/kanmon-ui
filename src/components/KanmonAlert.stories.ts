import type { Meta, StoryObj } from '@storybook/vue3-vite'
import KanmonAlert from './KanmonAlert.vue'

const meta = {
  title: 'Components/Alert',
  component: KanmonAlert,
  tags: ['autodocs'],
  args: {
    variant: 'info',
    dismissible: false
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info']
    }
  },
  render: (args) => ({
    components: { KanmonAlert },
    setup: () => ({ args }),
    template: '<KanmonAlert v-bind="args">Your settings have been saved.</KanmonAlert>'
  })
} satisfies Meta<typeof KanmonAlert>

export default meta
type Story = StoryObj<typeof meta>

export const Informational: Story = {}

export const WithAction: Story = {
  render: (args) => ({
    components: { KanmonAlert },
    setup: () => ({ args }),
    template: `
      <KanmonAlert v-bind="args">
        A new API key is ready.
        <template #action><button type="button">View key</button></template>
      </KanmonAlert>
    `
  })
}
