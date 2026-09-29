import type { Preview } from '@storybook/react-vite';
import '../src/fonts';
import { DesignSystemProvider } from '../src/theme/DesignSystemProvider';

const preview: Preview = {
  decorators: [
    (Story) => (
      <DesignSystemProvider theme="tearis">
        <Story />
      </DesignSystemProvider>
    ),
  ],
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    options: { storySort: { order: ['Introdução', 'Fundamentos', 'Estrutura', 'Governança'] } },
  },
  tags: ['autodocs'],
};
export default preview;
