import type { Meta, StoryObj } from '@storybook/vue3-vite'
import KanmonInput from './KanmonInput.vue'

const meta = {
  title: 'Components/Input',
  component: KanmonInput,
  tags: ['autodocs'],
  args: {
    modelValue: 'service-account',
    type: 'text'
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'search', 'password', 'number']
    }
  },
  render: (args) => ({
    components: { KanmonInput },
    setup: () => ({ args }),
    template: '<div style="max-width: 24rem"><KanmonInput v-bind="args" placeholder="Enter a value" /></div>'
  })
} satisfies Meta<typeof KanmonInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Disabled: Story = {
  args: {
    modelValue: 'Read-only value'
  },
  render: (args) => ({
    components: { KanmonInput },
    setup: () => ({ args }),
    template: '<div style="max-width: 24rem"><KanmonInput v-bind="args" disabled /></div>'
  })
}
