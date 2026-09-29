import { useState, type ComponentType, type ReactNode } from 'react';
import { Avatar, Box, Button, Collapse, IconButton, Tooltip, Typography } from '@mui/material';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, LogOut, type LucideProps } from 'lucide-react';
import { gradients, neutral } from '../../theme/tokens';

export interface SidebarItem {
  id: string;
  label: string;
  icon: ComponentType<LucideProps>;
  /** Link externo (abre em nova aba). */
  href?: string;
  /** Subitens (vira acordeão). */
  children?: Omit<SidebarItem, 'children'>[];
}

export interface SidebarUser {
  name: string;
  email?: string;
  avatarUrl?: string;
}

export interface SidebarProps {
  items: SidebarItem[];
  /** id do item ativo (a aplicação decide a partir da rota). */
  activeId?: string;
  /** Chamado ao clicar num item interno. A aplicação faz a navegação (o DS não depende de router). */
  onNavigate: (item: Omit<SidebarItem, 'children'>) => void;
  expanded: boolean;
  onToggle: () => void;
  width: number;
  /** Logo para sidebar expandida e recolhida (cada produto passa a sua). */
  logo?: { expanded: ReactNode; collapsed: ReactNode; onClick?: () => void };
  user?: SidebarUser;
  onLogout?: () => void;
}

/** Navegação lateral recolhível, com degradê da marca. Origem: Tearis (generalizada — sem rotas fixas). */
export function Sidebar({ items, activeId, onNavigate, expanded, onToggle, width, logo, user, onLogout }: SidebarProps) {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  const navSx = (active: boolean) => ({
    justifyContent: expanded ? 'flex-start' : 'center',
    minWidth: 0,
    width: '100%',
    minHeight: 44,
    px: expanded ? 2 : 0,
    py: 1,
    gap: 1.5,
    borderRadius: 2,
    bgcolor: active ? neutral[0] : 'transparent',
    color: active ? 'primary.main' : 'rgba(255,255,255,0.85)',
    '&:hover': { bgcolor: active ? neutral[0] : 'rgba(255,255,255,0.1)', color: active ? 'primary.main' : neutral[0] },
  });

  const renderLeaf = (item: Omit<SidebarItem, 'children'>, small = false) => {
    const Icon = item.icon;
    const active = activeId === item.id;
    const external = item.href ? { component: 'a' as const, href: item.href, target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <Tooltip key={item.id} title={!expanded ? item.label : ''} placement="right" arrow>
        <Button {...external} onClick={item.href ? undefined : () => onNavigate(item)} sx={navSx(active)} aria-current={active ? 'page' : undefined}>
          <Icon size={small ? 18 : 22} />
          {expanded && <Box component="span" sx={{ whiteSpace: 'nowrap' }}>{item.label}</Box>}
        </Button>
      </Tooltip>
    );
  };

  const renderGroup = (item: SidebarItem) => {
    const Icon = item.icon;
    const kids = item.children ?? [];
    const activeParent = activeId === item.id || kids.some((k) => k.id === activeId);
    const open = openGroups[item.id] ?? activeParent;
    return (
      <Box key={item.id}>
        <Tooltip title={!expanded ? item.label : ''} placement="right" arrow>
          <Button
            onClick={() => (expanded ? setOpenGroups((g) => ({ ...g, [item.id]: !open })) : kids[0] && onNavigate(kids[0]))}
            sx={navSx(activeParent && !expanded)}
            aria-expanded={expanded ? open : undefined}
          >
            <Icon size={22} />
            {expanded && (
              <>
                <Box component="span" sx={{ whiteSpace: 'nowrap', flex: 1, textAlign: 'left' }}>{item.label}</Box>
                {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </>
            )}
          </Button>
        </Tooltip>
        <Collapse in={expanded && open} timeout="auto" unmountOnExit>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, pl: 2, pt: 0.5 }}>{kids.map((k) => renderLeaf(k, true))}</Box>
        </Collapse>
      </Box>
    );
  };

  return (
    <Box
      component="nav"
      sx={{
        width,
        background: gradients.sidebar,
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: (t) => t.zIndex.drawer,
        display: 'flex',
        flexDirection: 'column',
        transition: (t) => t.transitions.create('width', { easing: t.transitions.easing.sharp, duration: t.transitions.duration.enteringScreen }),
        boxShadow: 4,
      }}
    >
      <IconButton
        onClick={onToggle}
        aria-label={expanded ? 'Recolher menu' : 'Expandir menu'}
        sx={{ position: 'absolute', top: 12, right: -16, zIndex: 1, width: 32, height: 32, bgcolor: neutral[0], color: 'primary.main', boxShadow: 2, '&:hover': { bgcolor: neutral[100] } }}
      >
        {expanded ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
      </IconButton>

      {logo && (
        <Box
          onClick={logo.onClick}
          sx={{ display: 'flex', alignItems: 'center', px: expanded ? 2.5 : 0, py: 2.5, justifyContent: expanded ? 'flex-start' : 'center', cursor: logo.onClick ? 'pointer' : 'default', minHeight: 84 }}
        >
          {expanded ? logo.expanded : logo.collapsed}
        </Box>
      )}

      <Box sx={{ flex: 1, p: 1, display: 'flex', flexDirection: 'column', gap: 0.5, overflowY: 'auto', overflowX: 'hidden' }}>
        {items.map((it) => (it.children?.length ? renderGroup(it) : renderLeaf(it)))}
      </Box>

      {user && (
        <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', bgcolor: 'rgba(0,0,0,0.1)', p: expanded ? 2 : 1, mt: 'auto' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, justifyContent: expanded ? 'flex-start' : 'center' }}>
            <Avatar src={user.avatarUrl} alt={user.name} sx={{ width: 40, height: 40, border: '2px solid rgba(255,255,255,0.5)' }}>
              {user.name.charAt(0)}
            </Avatar>
            {expanded && (
              <Box sx={{ overflow: 'hidden' }}>
                <Typography variant="body2" sx={{ color: neutral[0], fontWeight: 700 }} noWrap>{user.name}</Typography>
                {user.email && <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }} noWrap>{user.email}</Typography>}
              </Box>
            )}
            {expanded && onLogout && (
              <IconButton onClick={onLogout} aria-label="Sair" sx={{ ml: 'auto', color: 'rgba(255,255,255,0.7)', '&:hover': { color: neutral[0], bgcolor: 'rgba(239,68,68,0.2)' } }}>
                <LogOut size={18} />
              </IconButton>
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
}
