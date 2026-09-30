import { useState, type ComponentType, type ReactNode } from 'react';
import { Avatar, Box, Divider, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Menu, MenuItem, Stack, Typography } from '@mui/material';
import { LogOut, MoreVertical, UserRound, type LucideProps } from 'lucide-react';

export interface SidebarItem {
  id: string;
  label: string;
  icon: ComponentType<LucideProps>;
  /** Link externo (abre em nova aba). */
  href?: string;
}

export interface SidebarUser {
  name: string;
  email?: string;
  avatarUrl?: string;
}

export interface SidebarProps {
  /** Lista principal (em cima). */
  items: SidebarItem[];
  /** Lista de baixo (ex.: Sistema, Sobre), separada da principal como no template de dashboard do MUI. */
  secondaryItems?: SidebarItem[];
  /** id do item ativo (a aplicação decide a partir da rota). */
  activeId?: string;
  /** Chamado ao clicar num item interno. A aplicação faz a navegação (o DS não depende de router). */
  onNavigate: (item: SidebarItem) => void;
  /** Marca no topo (cada produto passa a sua). */
  logo?: { node: ReactNode; onClick?: () => void };
  /** Bloco fixo acima do usuário (ex.: barra de acessibilidade). */
  footer?: ReactNode;
  user?: SidebarUser;
  /** Abre "Meu perfil" a partir do menu do usuário. */
  onUserClick?: () => void;
  userActionLabel?: string;
  onLogout?: () => void;
  /** Largura. Padrão 100%: quem manda na largura é a gaveta onde o menu está (o `AppShell`), nunca o menu, senão ele estoura a gaveta e cria rolagem horizontal. */
  width?: number | string;
}

/**
 * Menu lateral no modelo do template de dashboard do MUI: marca no topo, lista principal, lista secundária embaixo,
 * bloco do usuário com menu "⋮". Largura fixa de 240px (15rem), sem recolher. O `AppShell` o põe numa gaveta
 * permanente (desktop e tablet) ou numa gaveta aberta pela barra superior (celular).
 */
export function Sidebar({ items, secondaryItems = [], activeId, onNavigate, logo, footer, user, onUserClick, userActionLabel = 'Meu perfil', onLogout, width = '100%' }: SidebarProps) {
  const [ancora, setAncora] = useState<HTMLElement | null>(null);

  const lista = (itens: SidebarItem[], rotulo: string) => (
    <List dense aria-label={rotulo}>
      {itens.map((item) => {
        const Icon = item.icon;
        const ativo = activeId === item.id;
        const externo = item.href ? { component: 'a' as const, href: item.href, target: '_blank', rel: 'noopener noreferrer' } : {};
        return (
          <ListItem key={item.id} disablePadding sx={{ display: 'block' }}>
            <ListItemButton {...externo} selected={ativo} onClick={item.href ? undefined : () => onNavigate(item)} aria-current={ativo ? 'page' : undefined}>
              <ListItemIcon>
                <Icon size={20} />
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );

  return (
    <Box component="nav" aria-label="Navegação principal" sx={{ width, maxWidth: '100%', minWidth: 0, height: '100%', display: 'flex', flexDirection: 'column', bgcolor: 'background.paper', overflowX: 'hidden' }}>
      {logo && (
        <Box
          onClick={logo.onClick}
          sx={{ display: 'flex', alignItems: 'center', p: 2, minHeight: '4.5rem', cursor: logo.onClick ? 'pointer' : 'default' }}
        >
          {logo.node}
        </Box>
      )}
      <Divider />
      <Box sx={{ overflowY: 'auto', overflowX: 'hidden', flexGrow: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <Stack sx={{ flexGrow: 1, p: 1, justifyContent: 'space-between' }}>
          {lista(items, 'Menu principal')}
          {secondaryItems.length > 0 && lista(secondaryItems, 'Menu do sistema')}
        </Stack>
      </Box>

      {footer && <Box sx={{ px: 1.5, py: 1, borderTop: 1, borderColor: 'divider', display: 'flex', justifyContent: 'center' }}>{footer}</Box>}

      {user && (
        <Stack direction="row" sx={{ p: 2, gap: 1, alignItems: 'center', borderTop: 1, borderColor: 'divider' }}>
          <Avatar src={user.avatarUrl} alt={user.name} sx={{ width: 36, height: 36 }}>
            {user.name.charAt(0)}
          </Avatar>
          <Box sx={{ mr: 'auto', minWidth: 0 }}>
            <Typography variant="body2" noWrap sx={{ fontWeight: 500, lineHeight: '1rem' }}>
              {user.name}
            </Typography>
            {user.email && (
              <Typography variant="caption" noWrap component="p" sx={{ color: 'text.secondary' }}>
                {user.email}
              </Typography>
            )}
          </Box>
          {(onUserClick || onLogout) && (
            <>
              <IconButton size="small" aria-label="Menu do usuário" aria-haspopup="menu" onClick={(e) => setAncora(e.currentTarget)}>
                <MoreVertical size={18} />
              </IconButton>
              <Menu
                anchorEl={ancora}
                open={!!ancora}
                onClose={() => setAncora(null)}
                onClick={() => setAncora(null)}
                transformOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'top' }}
              >
                {onUserClick && (
                  <MenuItem onClick={onUserClick}>
                    <ListItemIcon>
                      <UserRound size={18} />
                    </ListItemIcon>
                    <ListItemText>{userActionLabel}</ListItemText>
                  </MenuItem>
                )}
                {onUserClick && onLogout && <Divider />}
                {onLogout && (
                  <MenuItem onClick={onLogout}>
                    <ListItemIcon>
                      <LogOut size={18} />
                    </ListItemIcon>
                    <ListItemText>Sair</ListItemText>
                  </MenuItem>
                )}
              </Menu>
            </>
          )}
        </Stack>
      )}
    </Box>
  );
}
