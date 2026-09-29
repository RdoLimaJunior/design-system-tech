import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileSearch } from 'lucide-react';
import { EmptyState } from './EmptyState';

const meta: Meta<typeof EmptyState> = {
  title: 'Estrutura/EmptyState',
  component: EmptyState,
  args: {
    title: 'Nenhuma oportunidade cadastrada',
    description: 'Comece pelas oportunidades dos processos priorizados na Arquitetura de Processos.',
    actionLabel: 'Nova oportunidade',
    onAction: () => {},
  },
};
export default meta;
type S = StoryObj<typeof EmptyState>;

export const Padrao: S = {};
export const SemAcao: S = { args: { actionLabel: undefined, icon: <FileSearch size={40} />, title: 'Nada encontrado', description: 'Ajuste os filtros.' } };
