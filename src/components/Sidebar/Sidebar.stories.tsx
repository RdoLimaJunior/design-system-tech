import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Box } from '@mui/material';
import { BookOpen, FileSearch, FolderKanban, LayoutDashboard, Lightbulb, Network, Settings, Workflow } from 'lucide-react';
import { Sidebar, type SidebarItem } from './Sidebar';
import { layout, neutral } from '../../theme/tokens';

// Menu na ordem da Trilha Contínua (espelha docs/spec/artefatos.json da Vitrine).
const items: SidebarItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'projetos', label: 'Projetos', icon: FolderKanban },
  {
    id: 'diagnostico',
    label: 'Diagnóstico',
    icon: FileSearch,
    children: [
      { id: 'arquitetura', label: 'Arquitetura de processos', icon: Network },
      { id: 'escopo', label: 'Diagrama de escopo', icon: Workflow },
      { id: 'oportunidades', label: 'Oportunidades de melhoria', icon: Lightbulb },
    ],
  },
  { id: 'vitrine', label: 'Vitrine de Templates', icon: BookOpen, section: 'Catálogo' },
  { id: 'manual', label: 'Manual (link externo)', icon: BookOpen, href: 'https://example.com', section: 'Catálogo' },
  { id: 'config', label: 'Configurações', icon: Settings, section: 'Sistema' },
];

const Logo = ({ small }: { small?: boolean }) => (
  <Box sx={{ color: neutral[0], fontFamily: '"Manrope", sans-serif', fontWeight: 700, fontSize: small ? 18 : 20 }}>{small ? 'VP' : 'Vitrine Portfolio'}</Box>
);

const meta: Meta<typeof Sidebar> = {
  title: 'Estrutura/Sidebar',
  component: Sidebar,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Navegação lateral recolhível. O DS não conhece rotas: a aplicação passa `activeId` e trata `onNavigate`. Normalmente usada dentro do `AppShell`.' } },
  },
};
export default meta;
type S = StoryObj<typeof Sidebar>;

function Demo({ startExpanded, startActive, tone }: { startExpanded: boolean; startActive: string; tone?: 'brand' | 'light' }) {
  const [expanded, setExpanded] = useState(startExpanded);
  const [active, setActive] = useState(startActive);
  return (
    <Box sx={{ height: '100vh', display: 'flex' }}>
      <Sidebar
        items={items}
        activeId={active}
        onNavigate={(i) => setActive(i.id)}
        expanded={expanded}
        onToggle={() => setExpanded((e) => !e)}
        width={expanded ? layout.sidebarExpanded : layout.sidebarCollapsed}
        tone={tone}
        logo={{ expanded: <Logo />, collapsed: <Logo small /> }}
        user={{ name: 'Consultor Portfolio', email: 'consultor@portfolio.com.br' }}
        onUserClick={() => setActive('perfil')}
        onLogout={() => {}}
      />
    </Box>
  );
}

export const Expandida: S = { render: function Render() { return <Demo startExpanded startActive="dashboard" />; } };
export const Recolhida: S = { render: function Render() { return <Demo startExpanded={false} startActive="dashboard" />; } };
export const SubitemAtivo: S = { name: 'Subitem ativo (grupo abre sozinho)', render: function Render() { return <Demo startExpanded startActive="oportunidades" />; } };

export const ClaraVitrine: S = { name: 'Clara (tema vitrine)', render: function Render() { return <Demo startExpanded startActive="projetos" tone="light" />; } };
export const ClaraRecolhida: S = { name: 'Clara recolhida', render: function Render() { return <Demo startExpanded={false} startActive="projetos" tone="light" />; } };
