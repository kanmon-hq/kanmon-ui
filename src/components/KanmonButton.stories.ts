import type { Meta, StoryObj } from '@storybook/vue3-vite'
import KanmonButton from './KanmonButton.vue'

const meta = {
  title: 'Components/Button',
  component: KanmonButton,
  tags: ['autodocs'],
  args: {
    variant: 'primary',
    size: 'medium',
    disabled: false
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'quiet', 'danger']
    },
    size: {
      control: 'select',
      options: ['small', 'medium']
    }
  },
  render: (args) => ({
    components: { KanmonButton },
    setup: () => ({ args }),
    template: '<KanmonButton v-bind="args">Save changes</KanmonButton>'
  })
} satisfies Meta<typeof KanmonButton>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}

export const AllVariants: Story = {
  render: () => ({
    components: { KanmonButton },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem">
        <KanmonButton variant="primary">Primary</KanmonButton>
        <KanmonButton variant="secondary">Secondary</KanmonButton>
        <KanmonButton variant="quiet">Quiet</KanmonButton>
        <KanmonButton variant="danger">Danger</KanmonButton>
        <KanmonButton variant="primary" disabled>Disabled</KanmonButton>
      </div>
    `
  })
}
