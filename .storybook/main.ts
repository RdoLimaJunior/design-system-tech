import type { StorybookConfig } from '@storybook/react-vite';
import { mergeConfig } from 'vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs'],
  framework: { name: '@storybook/react-vite', options: {} },
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, { base: process.env.STORYBOOK_BASE_PATH ?? '/' }),
};
export default config;
