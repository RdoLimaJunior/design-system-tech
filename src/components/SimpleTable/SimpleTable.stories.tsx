import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@mui/material';
import { SimpleTable, type SimpleTableColumn } from './SimpleTable';

interface Cliente {
  id: string;
  nome: string;
  segmento: string;
  projetos: number;
}

const segmentos = ['Serviços', 'Indústria', 'Varejo', 'Saúde'];
const clientes: Cliente[] = Array.from({ length: 27 }, (_, i) => ({
  id: String(i + 1),
  nome: `Empresa ${String.fromCharCode(65 + (i % 26))}${i + 1}`,
  segmento: segmentos[i % segmentos.length],
  projetos: (i * 7) % 5,
}));

const columns: SimpleTableColumn<Cliente>[] = [
  { id: 'nome', title: 'Cliente', bold: true, render: (c) => c.nome, sortValue: (c) => c.nome },
  { id: 'segmento', title: 'Segmento', render: (c) => c.segmento, sortValue: (c) => c.segmento },
  { id: 'projetos', title: 'Projetos', render: (c) => `${c.projetos} projetos`, sortValue: (c) => c.projetos },
  {
    id: 'acoes',
    title: 'Ações',
    align: 'right',
    noWrap: true,
    render: (c) => (
      <Button size="small" onClick={(e) => e.stopPropagation()} aria-label={`Histórico de ${c.nome}`}>
        Histórico
      </Button>
    ),
  },
];

const meta: Meta<typeof SimpleTable<Cliente>> = {
  title: 'Estrutura/SimpleTable',
  component: SimpleTable<Cliente>,
  parameters: {
    docs: {
      description: {
        component:
          'Tabela simples das páginas de lista: ordenação ao clicar no título (asc, desc, ordem original), paginação automática acima de 10 linhas e linha clicável. Colunas sem `sortValue` não ordenam. Para edição inline, filtros por coluna ou muitas linhas, use `DataTable`.',
      },
    },
  },
  args: { label: 'Clientes', rows: clientes, columns, getKey: (c) => c.id, onRowClick: () => {} },
};
export default meta;
type S = StoryObj<typeof SimpleTable<Cliente>>;

export const ComPaginacao: S = {};
export const PoucasLinhas: S = { args: { rows: clientes.slice(0, 4) } };
export const SemLinhaClicavel: S = { args: { onRowClick: undefined } };
