import type { Meta, StoryObj } from '@storybook/react-vite';
import type { GridColDef } from '@mui/x-data-grid';
import { DataTable } from './DataTable';
import { StatusBadge } from '../StatusBadge/StatusBadge';

interface Processo {
  id: number;
  codigo: string;
  nome: string;
  macroprocesso: string;
  statusMapeamento: 'success' | 'warning' | 'error';
  responsavel: string;
}

const rows: Processo[] = [
  { id: 1, codigo: '1.1', nome: 'Planejamento Estratégico', macroprocesso: 'Gestão Estratégica', statusMapeamento: 'success', responsavel: 'Ana Souza' },
  { id: 2, codigo: '2.3', nome: 'Homologação de Fornecedores', macroprocesso: 'Suprimentos', statusMapeamento: 'warning', responsavel: 'Bruno Lima' },
  { id: 3, codigo: '3.2', nome: 'Admissão de Colaboradores', macroprocesso: 'Gente e Gestão', statusMapeamento: 'error', responsavel: 'Carla Nunes' },
];

const columns: GridColDef<Processo>[] = [
  { field: 'codigo', headerName: 'Código', width: 100 },
  { field: 'nome', headerName: 'Processo', flex: 1, minWidth: 220 },
  { field: 'macroprocesso', headerName: 'Macroprocesso', flex: 1, minWidth: 180 },
  {
    field: 'statusMapeamento',
    headerName: 'Status de mapeamento',
    width: 200,
    renderCell: (params) => <StatusBadge tone={params.value} label={params.row.statusMapeamento === 'success' ? 'Mapeado' : params.row.statusMapeamento === 'warning' ? 'Em revisão' : 'Não mapeado'} />,
  },
  { field: 'responsavel', headerName: 'Responsável', width: 160 },
];

const ProcessoDataTable = DataTable<Processo>;

const meta: Meta<typeof ProcessoDataTable> = { title: 'Estrutura/DataTable', component: ProcessoDataTable };
export default meta;
type S = StoryObj<typeof ProcessoDataTable>;

export const Padrao: S = {
  args: { rows, columns },
};

export const Carregando: S = {
  args: { rows: [], columns, loading: true },
};

export const Vazia: S = {
  args: {
    rows: [],
    columns,
    emptyTitle: 'Nenhum processo mapeado',
    emptyDescription: 'Ajuste os filtros ou cadastre o primeiro processo.',
  },
};
