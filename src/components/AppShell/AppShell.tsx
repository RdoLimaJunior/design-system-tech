import { useEffect, useState, type ReactNode } from 'react';
import { AppBar, Box, Drawer, IconButton, Toolbar, useMediaQuery, type Theme } from '@mui/material';
import { Menu } from 'lucide-react';
import { Sidebar, type SidebarProps } from '../Sidebar/Sidebar';
import { layout } from '../../theme/tokens';

export interface AppShellProps extends Omit<SidebarProps, 'width'> {
  children: ReactNode;
  /** Nome acessível do botão que abre o menu no celular. */
  menuLabel?: string;
}

/**
 * Estrutura base da aplicação, no modelo do template de dashboard do MUI: menu lateral permanente de 240px no desktop
 * e no tablet (≥ md) e, no celular, barra superior com a marca e um botão que abre o menu numa gaveta à direita.
 */
export function AppShell({ children, menuLabel = 'Abrir menu', onNavigate, logo, ...sidebar }: AppShellProps) {
  const celular = useMediaQuery((t: Theme) => t.breakpoints.down('md'));
  const [gaveta, setGaveta] = useState(false);

  useEffect(() => {
    if (!celular) setGaveta(false);
  }, [celular]);

  const menu = (
    <Sidebar
      {...sidebar}
      logo={logo}
      onNavigate={(item) => {
        setGaveta(false);
        onNavigate(item);
      }}
    />
  );

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        bgcolor: 'background.default',
        '--shell-sidebar-width': celular ? '0px' : layout.sidebarWidth,
        '--shell-appbar-height': celular ? layout.appBarHeight : '0px',
      }}
    >
      {celular ? (
        <>
          <AppBar position="fixed" color="inherit" elevation={0} sx={{ bgcolor: 'background.paper', backgroundImage: 'none', borderBottom: 1, borderColor: 'divider' }}>
            <Toolbar sx={{ minHeight: layout.appBarHeight, justifyContent: 'space-between' }}>
              <Box onClick={logo?.onClick} sx={{ display: 'flex', alignItems: 'center' }}>
                {logo?.node}
              </Box>
              <IconButton onClick={() => setGaveta(true)} aria-label={menuLabel} edge="end">
                <Menu size={22} />
              </IconButton>
            </Toolbar>
          </AppBar>
          <Drawer
            anchor="right"
            open={gaveta}
            onClose={() => setGaveta(false)}
            slotProps={{ paper: { sx: { width: layout.sidebarWidth, maxWidth: '85vw', boxSizing: 'border-box', overflowX: 'hidden', backgroundImage: 'none' } } }}
          >
            {menu}
          </Drawer>
        </>
      ) : (
        <Drawer
          variant="permanent"
          sx={{ width: layout.sidebarWidth, flexShrink: 0, '& .MuiDrawer-paper': { width: layout.sidebarWidth, maxWidth: '100%', boxSizing: 'border-box', overflowX: 'hidden', backgroundColor: 'background.paper', backgroundImage: 'none' } }}
        >
          {menu}
        </Drawer>
      )}
      <Box
        component="main"
        id="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          p: { xs: 2, md: 3 },
          pt: { xs: `calc(${layout.appBarHeight} + 1rem)`, md: 3 },
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
