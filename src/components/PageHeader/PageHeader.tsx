import type { ReactNode } from 'react';
import { Box, Button, Stack, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { Calendar, FileSpreadsheet, FileText, LayoutGrid, LayoutList, Plus, SquareKanban } from 'lucide-react';
import { fileTypeColors, neutralVar as neutral } from '../../theme/tokens';
import { useThemeName } from '../../theme/ThemeNameContext';

export type ViewMode = 'list' | 'grid' | 'calendar' | 'kanban';

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  /** Selo ao lado do título (ex.: <ProposalBadge />, <StatusBadge />). */
  badge?: ReactNode;
  /** Alternância de visualização — omitir para não mostrar. */
  viewMode?: ViewMode;
  onViewModeChange?: (mode: ViewMode) => void;
  availableViews?: ViewMode[];
  /** Exportação (RN-16) — cada botão só aparece se o handler for passado. */
  onExportPdf?: () => void;
  onExportExcel?: () => void;
  /** Ação principal. */
  addButtonLabel?: string;
  onAdd?: () => void;
  /** Ações extras à direita. */
  actions?: ReactNode;
  /** Trilha de navegação acima do título (ex.: <Breadcrumbs>). */
  breadcrumbs?: ReactNode;
  /**
   * "plain": cabeçalho solto (Tearis). "bar": barra de comandos — faixa branca fixa no topo da área de conteúdo, com título à
   * esquerda e comandos à direita. Padrão: pelo tema em uso.
   */
  variant?: 'plain' | 'bar';
}

const viewIcons: Record<ViewMode, ReactNode> = {
  list: <LayoutList size={20} />,
  grid: <LayoutGrid size={20} />,
  calendar: <Calendar size={20} />,
  kanban: <SquareKanban size={20} />,
};

const viewLabels: Record<ViewMode, string> = { list: 'Lista', grid: 'Cards', calendar: 'Calendário', kanban: 'Kanban' };

/** Cabeçalho padrão de página: título, exportação, alternância de visualização e ação principal. Origem: Tearis. */
export function PageHeader({
  title,
  subtitle,
  badge,
  viewMode,
  onViewModeChange,
  availableViews = ['list', 'grid'],
  onExportPdf,
  onExportExcel,
  addButtonLabel,
  onAdd,
  actions,
  breadcrumbs,
  variant,
}: PageHeaderProps) {
  const nomeDoTema = useThemeName();
  const bar = (variant ?? (nomeDoTema === 'vitrine' ? 'bar' : 'plain')) === 'bar';
  const hasExport = Boolean(onExportPdf || onExportExcel);
  const hasViews = Boolean(viewMode && onViewModeChange);
  const outlinedSx = { bgcolor: neutral[0], color: 'text.primary', borderColor: neutral[200] };

  const tamanho = bar ? ('small' as const) : undefined;
  return (
    <Box
      component={bar ? 'header' : 'div'}
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', md: 'center' },
        flexDirection: { xs: 'column', md: 'row' },
        gap: 2,
        mb: 3,
        // Barra de comandos: cobre a largura da área de conteúdo (sangra o respiro do AppShell) e fica no topo ao rolar.
        ...(bar && {
          position: 'sticky',
          top: 'var(--shell-appbar-height, 0px)',
          zIndex: 10,
          mx: { xs: -2, md: -3 },
          mt: { xs: -2, md: -3 },
          px: { xs: 2, md: 3 },
          py: 1.5,
          bgcolor: 'background.paper',
          borderBottom: 1,
          borderColor: 'divider',
        }),
      }}
    >
      <Box>
        {breadcrumbs && <Box sx={{ mb: 0.5 }}>{breadcrumbs}</Box>}
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Typography variant="h5" component="h1" sx={bar ? { fontSize: '1.25rem' } : { letterSpacing: 0.5, textTransform: 'uppercase' }}>
            {title}
          </Typography>
          {badge}
        </Stack>
        {subtitle && (
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </Box>

      <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" useFlexGap>
        {actions}
        {hasExport && (
          <Stack direction="row" spacing={1}>
            {onExportPdf && (
              <Button variant="outlined" size={tamanho} startIcon={<FileText size={18} color={fileTypeColors.pdf} />} onClick={onExportPdf} sx={outlinedSx}>
                PDF
              </Button>
            )}
            {onExportExcel && (
              <Button variant="outlined" size={tamanho} startIcon={<FileSpreadsheet size={18} color={fileTypeColors.excel} />} onClick={onExportExcel} sx={outlinedSx}>
                Excel
              </Button>
            )}
          </Stack>
        )}
        {hasExport && hasViews && <Box sx={{ width: '1px', height: 24, bgcolor: neutral[300], display: { xs: 'none', sm: 'block' } }} />}
        {hasViews && (
          <ToggleButtonGroup
            value={viewMode}
            exclusive
            onChange={(_, v: ViewMode | null) => v && onViewModeChange?.(v)}
            size="small"
            sx={{
              bgcolor: neutral[100],
              p: 0.5,
              borderRadius: 2,
              gap: 0.5,
              '& .MuiToggleButtonGroup-grouped': {
                border: 0,
                borderRadius: 1.5,
                '&.Mui-selected': { bgcolor: neutral[0], color: 'primary.main', boxShadow: 1, '&:hover': { bgcolor: neutral[0] } },
                '&:not(.Mui-selected)': { color: 'text.secondary', bgcolor: 'transparent' },
              },
            }}
          >
            {availableViews.map((v) => (
              <ToggleButton key={v} value={v} aria-label={viewLabels[v]}>
                {viewIcons[v]}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        )}
        {addButtonLabel && onAdd && (
          <Button variant="contained" size={tamanho} startIcon={<Plus size={20} />} onClick={onAdd} sx={{ fontWeight: 700 }}>
            {addButtonLabel}
          </Button>
        )}
      </Stack>
    </Box>
  );
}
