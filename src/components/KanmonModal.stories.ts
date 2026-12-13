import type { Meta, StoryObj } from '@storybook/vue3-vite'
import KanmonButton from './KanmonButton.vue'
import KanmonModal from './KanmonModal.vue'

const meta = {
  title: 'Components/Modal',
  component: KanmonModal,
  tags: ['autodocs'],
  args: {
    open: true,
    size: 'medium'
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large', 'wide']
    }
  },
  render: (args) => ({
    components: { KanmonButton, KanmonModal },
    setup: () => ({ args }),
    template: `
      <KanmonModal v-bind="args">
        <template #header>Update connection</template>
        Review the connection details before saving your changes.
        <template #footer>
          <div style="display: flex; justify-content: flex-end; gap: 0.5rem">
            <KanmonButton variant="secondary">Cancel</KanmonButton>
            <KanmonButton variant="primary">Save</KanmonButton>
          </div>
        </template>
      </KanmonModal>
    `
  })
} satisfies Meta<typeof KanmonModal>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
