import type { StorybookConfig } from '@storybook/react-vite';

import tailwindcss from '@tailwindcss/postcss';

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
  viteFinal: viteConfig => ({
    ...viteConfig,
    css: { ...viteConfig.css, postcss: { plugins: [tailwindcss()] } },
  }),
};

export default config;
