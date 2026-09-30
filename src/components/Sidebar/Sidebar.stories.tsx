import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Box } from '@mui/material';
import { BookOpen, FolderKanban, LayoutDashboard, Building2, Settings, CircleHelp } from 'lucide-react';
import { Sidebar, type SidebarItem } from './Sidebar';

const items: SidebarItem[] = [
  { id: 'dashboard', label: 'Visão geral', icon: LayoutDashboard },
  { id: 'projetos', label: 'Projetos', icon: FolderKanban },
  { id: 'clientes', label: 'Clientes', icon: Building2 },
  { id: 'artefatos', label: 'Artefatos', icon: BookOpen },
];

const sistema: SidebarItem[] = [
  { id: 'config', label: 'Configurações', icon: Settings },
  { id: 'sobre', label: 'Sobre', icon: CircleHelp },
];

const Logo = () => <Box sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 700, fontSize: 20 }}>Vitrine Portfolio</Box>;

const meta: Meta<typeof Sidebar> = {
  title: 'Estrutura/Sidebar',
  component: Sidebar,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Menu lateral no modelo do template de dashboard do MUI: marca no topo, lista principal, lista secundária embaixo e o usuário com menu "⋮". O DS não conhece rotas: a aplicação passa `activeId` e trata `onNavigate`. Normalmente usada dentro do `AppShell`, que a põe numa gaveta permanente ou, no celular, aberta pela barra superior.',
      },
    },
  },
};
export default meta;
type S = StoryObj<typeof Sidebar>;

function Demo({ startActive }: { startActive: string }) {
  const [active, setActive] = useState(startActive);
  return (
    <Box sx={{ height: '100vh', display: 'flex' }}>
      <Sidebar
        items={items}
        secondaryItems={sistema}
        activeId={active}
        onNavigate={(i) => setActive(i.id)}
        logo={{ node: <Logo /> }}
        user={{ name: 'Consultor Portfolio', email: 'consultor@portfolio.com.br' }}
        onUserClick={() => setActive('perfil')}
        onLogout={() => {}}
      />
    </Box>
  );
}

export const Padrao: S = { name: 'Padrão', render: function Render() { return <Demo startActive="dashboard" />; } };
export const ItemDoSistemaAtivo: S = { name: 'Item do sistema ativo', render: function Render() { return <Demo startActive="sobre" />; } };
