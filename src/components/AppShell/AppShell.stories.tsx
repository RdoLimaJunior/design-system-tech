import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { BookOpen, FolderKanban, LayoutDashboard, Lightbulb, Settings } from 'lucide-react';
import { AppShell } from './AppShell';
import type { SidebarItem } from '../Sidebar/Sidebar';
import { PageHeader } from '../PageHeader/PageHeader';
import { EmptyState } from '../EmptyState/EmptyState';

const items: SidebarItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'projetos', label: 'Projetos', icon: FolderKanban },
  { id: 'artefatos', label: 'Artefatos', icon: BookOpen },
  { id: 'oportunidades', label: 'Oportunidades', icon: Lightbulb },
];
const sistema: SidebarItem[] = [{ id: 'config', label: 'Configurações', icon: Settings }];

const Logo = () => <Box sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 700, fontSize: 20 }}>Vitrine Portfolio</Box>;

const meta: Meta<typeof AppShell> = { title: 'Estrutura/AppShell', component: AppShell, parameters: { layout: 'fullscreen' } };
export default meta;
type S = StoryObj<typeof AppShell>;

export const Vitrine: S = {
  render: function Render() {
    const [active, setActive] = useState('oportunidades');
    return (
      <AppShell
        items={items}
        secondaryItems={sistema}
        activeId={active}
        onNavigate={(i) => setActive(i.id)}
        logo={{ node: <Logo /> }}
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
