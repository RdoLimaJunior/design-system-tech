import { useState, type ReactNode } from 'react';
import { Box } from '@mui/material';
import { Sidebar, type SidebarProps } from '../Sidebar/Sidebar';
import { layout } from '../../theme/tokens';

export interface AppShellProps extends Omit<SidebarProps, 'expanded' | 'onToggle' | 'width'> {
  children: ReactNode;
  /** Estado inicial da sidebar. */
  defaultExpanded?: boolean;
}

/** Estrutura base da aplicação: Sidebar fixa + área de conteúdo. Origem: Layout do Tearis. */
export function AppShell({ children, defaultExpanded = false, ...sidebar }: AppShellProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const width = expanded ? layout.sidebarExpanded : layout.sidebarCollapsed;
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default', '--shell-sidebar-width': `${width}px` }}>
      <Sidebar {...sidebar} expanded={expanded} onToggle={() => setExpanded((e) => !e)} width={width} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          p: 3,
          ml: `${width}px`,
          transition: (t) => t.transitions.create('margin', { easing: t.transitions.easing.sharp, duration: t.transitions.duration.leavingScreen }),
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
