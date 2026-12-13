import type { Preview } from '@storybook/vue3-vite'

const preview: Preview = {
  parameters: {
    backgrounds: {
      options: {
        kanmon: {
          name: 'Kanmon dark',
          value: '#020617'
        }
      }
    },
    controls: {
      expanded: true
    },
    layout: 'padded'
  }
}

export default preview
