import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { PageHeader, type ViewMode } from './PageHeader';
import { ProposalBadge } from '../ProposalBadge/ProposalBadge';

const meta: Meta<typeof PageHeader> = {
  title: 'Estrutura/PageHeader',
  component: PageHeader,
  args: { title: 'Arquitetura de Processos', subtitle: 'SEBRAE · 108 processos' },
};
export default meta;
type S = StoryObj<typeof PageHeader>;

export const Completo: S = {
  render: function Render(args) {
    const [view, setView] = useState<ViewMode>('list');
    return (
      <PageHeader
        {...args}
        viewMode={view}
        onViewModeChange={setView}
        availableViews={['list', 'grid', 'kanban']}
        onExportPdf={() => {}}
        onExportExcel={() => {}}
        addButtonLabel="Novo processo"
        onAdd={() => {}}
      />
    );
  },
};

export const ComProposta: S = { args: { badge: <ProposalBadge />, onExportPdf: () => {} } };
export const SoTitulo: S = {};

export const BarraDeComandos: S = {
  name: 'Barra de comandos (tema vitrine)',
  args: { variant: 'bar', breadcrumbs: <span>Projetos / Mapeamento de Processos</span>, addButtonLabel: 'Novo processo', onAdd: () => {}, onExportPdf: () => {} },
};
