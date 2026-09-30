import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatCardGrid } from './StatCardGrid';

const meta: Meta<typeof StatCardGrid> = {
  title: 'Estrutura/StatCardGrid',
  component: StatCardGrid,
  parameters: {
    docs: {
      description: {
        component: 'Faixa de indicadores no alto das páginas de lista, feita de `StatCard` (sem minigráfico). Reparte a largura igualmente, com 2 por linha no celular.',
      },
    },
  },
};
export default meta;
type S = StoryObj<typeof StatCardGrid>;

export const QuatroIndicadores: S = {
  args: {
    items: [
      { title: 'Clientes', value: 12, caption: 'cadastrados' },
      { title: 'Com projetos', value: 9, caption: 'têm ao menos um projeto' },
      { title: 'Sem projetos', value: 3, caption: 'ainda sem projeto' },
      { title: 'Projetos', value: 21, caption: 'somando todos os Clientes' },
    ],
  },
};
export const TresIndicadores: S = { args: { items: QuatroIndicadores.args!.items!.slice(0, 3) } };
