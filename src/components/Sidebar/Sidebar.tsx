import { useState, type ComponentType, type ReactNode } from 'react';
import { Avatar, Box, Button, ButtonBase, Collapse, IconButton, Tooltip, Typography } from '@mui/material';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, LogOut, type LucideProps } from 'lucide-react';
import { brandVar as brand, gradients, neutralVar as neutral, sidebarTones } from '../../theme/tokens';
import { useThemeName } from '../../theme/ThemeNameContext';

export interface SidebarItem {
  id: string;
  label: string;
  icon: ComponentType<LucideProps>;
  /**
   * Seção do menu. Quando muda de um item para o seguinte, começa um novo grupo: com o menu aberto aparece o título
   * (se não for vazio); recolhido, uma linha separa os grupos.
   */
  section?: string;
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
  width: number | string;
  /** Logo para sidebar expandida e recolhida (cada produto passa a sua). */
  logo?: { expanded: ReactNode; collapsed: ReactNode; onClick?: () => void };
  user?: SidebarUser;
  /** Tom da sidebar: "brand" (degradê escuro, Tearis) ou "light" (clara, Vitrine). Padrão: pelo tema em uso. */
  tone?: 'brand' | 'light';
  /** Quando informado, o bloco do usuário vira um botão (ex.: abrir "Meu perfil"). */
  onUserClick?: () => void;
  /** Nome acessível do bloco do usuário quando ele é clicável. */
  userActionLabel?: string;
  onLogout?: () => void;
  /** Área fixa acima do bloco do usuário (ex.: barra de acessibilidade). Recebe se o menu está aberto. */
  footer?: ReactNode | ((expanded: boolean) => ReactNode);
  /** Dentro de uma gaveta (celular): sem posição fixa e sem botão de recolher. */
  embedded?: boolean;
}

/** Navegação lateral recolhível, com degradê da marca. Origem: Tearis (generalizada — sem rotas fixas). */
export function Sidebar({ items, activeId, onNavigate, expanded, onToggle, width, logo, user, tone, onUserClick, userActionLabel = 'Meu perfil', onLogout, footer, embedded = false }: SidebarProps) {
  const nomeDoTema = useThemeName();
  const light = (tone ?? (nomeDoTema === 'vitrine' ? 'light' : 'brand')) === 'light';
  const t = sidebarTones[light ? 'light' : 'brand'];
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
    bgcolor: active ? t.activeBg : 'transparent',
    color: active ? t.activeText : t.text,
    fontWeight: active && light ? 700 : undefined,
    // Sidebar clara: barra de destaque à esquerda do item ativo.
    boxShadow: active && light ? `inset 3px 0 0 ${brand.tealDark}` : undefined,
    '&:hover': { bgcolor: active ? t.activeBg : t.hoverBg, color: active ? t.activeText : t.hoverText },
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
        background: light ? neutral[0] : gradients.sidebar,
        borderRight: light ? `1px solid ${neutral[200]}` : undefined,
        height: '100vh',
        position: embedded ? 'relative' : 'fixed',
        left: 0,
        top: 0,
        zIndex: (t) => t.zIndex.drawer,
        display: 'flex',
        flexDirection: 'column',
        transition: (t) => t.transitions.create('width', { easing: t.transitions.easing.sharp, duration: t.transitions.duration.enteringScreen }),
        boxShadow: light ? 'none' : 4,
      }}
    >
      {!embedded && <IconButton
        onClick={onToggle}
        aria-label={expanded ? 'Recolher menu' : 'Expandir menu'}
        sx={{ position: 'absolute', top: 12, right: -16, zIndex: 1, width: 32, height: 32, bgcolor: neutral[0], color: 'primary.main', boxShadow: 2, border: light ? `1px solid ${neutral[200]}` : undefined, '&:hover': { bgcolor: neutral[100] } }}
      >
        {expanded ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
      </IconButton>}

      {logo && (
        <Box
          onClick={logo.onClick}
          sx={{ display: 'flex', alignItems: 'center', px: expanded ? 2.5 : 0, py: 2.5, justifyContent: expanded ? 'flex-start' : 'center', cursor: logo.onClick ? 'pointer' : 'default', minHeight: 84 }}
        >
          {expanded ? logo.expanded : logo.collapsed}
        </Box>
      )}

      <Box sx={{ flex: 1, p: 1, display: 'flex', flexDirection: 'column', gap: 0.5, overflowY: 'auto', overflowX: 'hidden' }}>
        {items.map((it, i) => {
          const novaSecao = i > 0 && (it.section ?? '') !== (items[i - 1]?.section ?? '');
          return (
            <Box key={it.id} sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
              {novaSecao &&
                (expanded && it.section ? (
                  <Typography variant="overline" component="p" sx={{ m: 0, mt: 1.5, px: 2, color: t.section, lineHeight: 2 }}>
                    {it.section}
                  </Typography>
                ) : (
                  <Box role="separator" sx={{ my: 1, mx: expanded ? 2 : 1, borderTop: `1px solid ${t.separator}` }} />
                ))}
              {it.children?.length ? renderGroup(it) : renderLeaf(it)}
            </Box>
          );
        })}
      </Box>

      {footer && (
        <Box sx={{ px: 1, py: 1, borderTop: `1px solid ${t.separator}`, display: 'flex', justifyContent: 'center' }}>
          {typeof footer === 'function' ? footer(expanded) : footer}
        </Box>
      )}

      {user && (
        <Box sx={{ borderTop: `1px solid ${t.userBorder}`, bgcolor: t.userBg, p: expanded ? 2 : 1, mt: 'auto' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, justifyContent: expanded ? 'flex-start' : 'center' }}>
            <Tooltip title={!expanded && onUserClick ? userActionLabel : ''} placement="right" arrow>
              <ButtonBase
                component={onUserClick ? 'button' : 'div'}
                onClick={onUserClick}
                disabled={!onUserClick}
                aria-label={onUserClick ? userActionLabel : undefined}
                sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0, flex: expanded ? 1 : 'none', textAlign: 'left', borderRadius: 2, p: 0.5, m: -0.5, '&:hover': onUserClick ? { bgcolor: t.hoverBg } : undefined, '&.Mui-disabled': { opacity: 1 } }}
              >
                <Avatar src={user.avatarUrl} alt={user.name} sx={{ width: 40, height: 40, border: `2px solid ${t.avatarBorder}` }}>
                  {user.name.charAt(0)}
                </Avatar>
                {expanded && (
                  <Box sx={{ overflow: 'hidden' }}>
                    <Typography variant="body2" sx={{ color: t.name, fontWeight: 700 }} noWrap>{user.name}</Typography>
                    {user.email && <Typography variant="caption" sx={{ color: t.email }} noWrap>{user.email}</Typography>}
                  </Box>
                )}
              </ButtonBase>
            </Tooltip>
            {expanded && onLogout && (
              <IconButton onClick={onLogout} aria-label="Sair" sx={{ ml: 'auto', color: t.logout, '&:hover': { color: t.logoutHover, bgcolor: t.logoutHoverBg } }}>
                <LogOut size={18} />
              </IconButton>
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
}
