import { useEffect, useState, type ReactNode } from 'react';
import { Box, Drawer, IconButton, useMediaQuery, type Theme } from '@mui/material';
import { Menu } from 'lucide-react';
import { Sidebar, type SidebarProps } from '../Sidebar/Sidebar';
import { layout } from '../../theme/tokens';

export interface AppShellProps extends Omit<SidebarProps, 'expanded' | 'onToggle' | 'width' | 'embedded'> {
  children: ReactNode;
  /** Estado inicial da sidebar no desktop. */
  defaultExpanded?: boolean;
  /** Nome acessível do botão que abre o menu no celular. */
  menuLabel?: string;
}

/**
 * Estrutura base da aplicação. Três visões: desktop (menu aberto), tablet (menu recolhido em trilho) e celular
 * (menu numa gaveta, aberta por um botão na barra superior). Origem: Layout do Tearis.
 */
export function AppShell({ children, defaultExpanded = false, menuLabel = 'Abrir menu', onNavigate, ...sidebar }: AppShellProps) {
  const celular = useMediaQuery((t: Theme) => t.breakpoints.down('md'));
  const tablet = useMediaQuery((t: Theme) => t.breakpoints.between('md', 'lg'));
  const [expanded, setExpanded] = useState(defaultExpanded && !tablet);
  const [gaveta, setGaveta] = useState(false);

  // Ao entrar no tablet o menu recolhe; ao voltar ao desktop, reabre como o padrão da aplicação.
  useEffect(() => {
    setExpanded(defaultExpanded && !tablet);
  }, [tablet, defaultExpanded]);
  useEffect(() => {
    if (!celular) setGaveta(false);
  }, [celular]);

  const width = celular ? '0px' : expanded ? layout.sidebarExpanded : layout.sidebarCollapsed;

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default', '--shell-sidebar-width': width }}>
      {celular ? (
        <Drawer open={gaveta} onClose={() => setGaveta(false)} ModalProps={{ keepMounted: false }} slotProps={{ paper: { sx: { width: layout.sidebarExpanded, maxWidth: '85vw' } } }}>
          <Sidebar
            {...sidebar}
            embedded
            expanded
            onToggle={() => setGaveta(false)}
            width="100%"
            onNavigate={(item) => {
              setGaveta(false);
              onNavigate(item);
            }}
          />
        </Drawer>
      ) : (
        <Sidebar {...sidebar} onNavigate={onNavigate} expanded={expanded} onToggle={() => setExpanded((e) => !e)} width={width} />
      )}
      <Box
        component="main"
        id="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          p: { xs: 2, md: 3 },
          ml: width,
          transition: (t) => t.transitions.create('margin', { easing: t.transitions.easing.sharp, duration: t.transitions.duration.leavingScreen }),
        }}
      >
        {celular && (
          <Box sx={{ mb: 1, mx: -0.5 }}>
            <IconButton onClick={() => setGaveta(true)} aria-label={menuLabel} edge="start">
              <Menu size={22} />
            </IconButton>
          </Box>
        )}
        {children}
      </Box>
    </Box>
  );
}
