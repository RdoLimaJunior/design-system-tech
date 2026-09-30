import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, CardContent, Typography } from '@mui/material';
import { CardGrid } from './CardGrid';

interface Item {
  id: string;
  nome: string;
}

const itens: Item[] = Array.from({ length: 7 }, (_, i) => ({ id: String(i), nome: `Empresa ${i + 1}` }));

const meta: Meta<typeof CardGrid<Item>> = {
  title: 'Estrutura/CardGrid',
  component: CardGrid<Item>,
  parameters: {
    docs: {
      description: {
        component: 'Grade da visão "cards" das páginas de lista: 1 coluna no celular, 2 no tablet e 3 no desktop. O card em si é de quem usa; a grade só dá o espaçamento e a semântica de lista.',
      },
    },
  },
};
export default meta;
type S = StoryObj<typeof CardGrid<Item>>;

export const Padrao: S = {
  args: {
    label: 'Empresas em cards',
    items: itens,
    getKey: (i) => i.id,
    renderCard: (i) => (
      <Card variant="outlined">
        <CardContent>
          <Typography variant="subtitle1">{i.nome}</Typography>
        </CardContent>
      </Card>
    ),
  },
};
