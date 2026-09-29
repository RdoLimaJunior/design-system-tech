import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Portfolio Design System',
    colorPrimary: '#29847e',
    colorSecondary: '#29847e',
    fontBase: '"Inter", sans-serif',
  }),
});
