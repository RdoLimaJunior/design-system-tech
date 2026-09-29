import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { BookOpen, FolderKanban, LayoutDashboard, Lightbulb, Network, Settings } from 'lucide-react';
import { AppShell } from './AppShell';
import type { SidebarItem } from '../Sidebar/Sidebar';
import { PageHeader } from '../PageHeader/PageHeader';
import { EmptyState } from '../EmptyState/EmptyState';
import { neutral } from '../../theme/tokens';

const items: SidebarItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'projetos', label: 'Projetos', icon: FolderKanban },
  {
    id: 'artefatos',
    label: 'Artefatos',
    icon: BookOpen,
    children: [
      { id: 'arquitetura', label: 'Arquitetura de Processos', icon: Network },
      { id: 'oportunidades', label: 'Oportunidades', icon: Lightbulb },
    ],
  },
  { id: 'vitrine', label: 'Vitrine de Templates', icon: BookOpen },
  { id: 'config', label: 'Configurações', icon: Settings },
];

// Placeholder de logo — a Vitrine precisa de marca própria (não usar a logo do Tearis).
const Logo = ({ small }: { small?: boolean }) => (
  <Box sx={{ color: neutral[0], fontFamily: '"Manrope", sans-serif', fontWeight: 700, fontSize: small ? 18 : 20 }}>{small ? 'VP' : 'Vitrine Portfolio'}</Box>
);

const meta: Meta<typeof AppShell> = { title: 'Estrutura/AppShell', component: AppShell, parameters: { layout: 'fullscreen' } };
export default meta;
type S = StoryObj<typeof AppShell>;

export const Vitrine: S = {
  render: function Render() {
    const [active, setActive] = useState('oportunidades');
    return (
      <AppShell
        items={items}
        activeId={active}
        onNavigate={(i) => setActive(i.id)}
        defaultExpanded
        logo={{ expanded: <Logo />, collapsed: <Logo small /> }}
        user={{ name: 'Consultor Portfolio', email: 'consultor@portfolio.com.br' }}
        onLogout={() => {}}
      >
        <PageHeader title="Oportunidades de Melhoria" subtitle="Projeto SEBRAE" addButtonLabel="Nova oportunidade" onAdd={() => {}} />
        <EmptyState title="Nenhuma oportunidade ainda" description="Use o menu à esquerda para navegar entre os artefatos do projeto." actionLabel="Criar" onAction={() => {}} />
        <Typography variant="caption" color="text.secondary">Item ativo: {active}</Typography>
      </AppShell>
    );
  },
};
