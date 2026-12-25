import type { Preview } from '@storybook/react-vite';

import './preview.css';

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    actions: { argTypesRegex: '^on[A-Z].*' },
  },
  globalTypes: {
    theme: {
      description: 'Color scheme of the story canvas',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: ['light', 'dark'],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, { globals }) => (
      // `Canvas` and `CanvasText` are CSS system colors that follow
      // `color-scheme`.
      <div
        style={{ colorScheme: globals.theme }}
        className="min-h-screen bg-[Canvas] p-4 font-sans text-[CanvasText]"
      >
        <Story />
      </div>
    ),
  ],
};

export default preview;
