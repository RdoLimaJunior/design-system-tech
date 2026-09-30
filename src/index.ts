// Tema e tokens
export * from './theme/tokens';
export { tearisTheme, themes, type ThemeName } from './theme/theme';
export { DesignSystemProvider, type DesignSystemProviderProps } from './theme/DesignSystemProvider';

// Ícones do Grupo Portfolio (manual de identidade)
export * from './icons/gpIcons';
export type { GpIconProps } from './icons/createGpIcon';

// Primitivos (layout e texto do MUI, com o tema aplicado)
export * from './primitives';

// Gráficos (MUI X Charts) e cartões de indicador
export * from './charts';
export { StatCard, type StatCardProps, type StatTrend } from './components/StatCard/StatCard';
export { ChartCard, type ChartCardProps } from './components/ChartCard/ChartCard';

// Estrutura
export { AppShell, type AppShellProps } from './components/AppShell/AppShell';
export { Sidebar, type SidebarProps, type SidebarItem, type SidebarUser } from './components/Sidebar/Sidebar';
export { PageHeader, type PageHeaderProps, type ViewMode } from './components/PageHeader/PageHeader';
export { FilterBar, type FilterBarProps } from './components/FilterBar/FilterBar';
export { FilterChips, type FilterChipsProps, type FilterChipOption } from './components/FilterChips/FilterChips';
export { StatCardGrid, type StatCardGridProps } from './components/StatCardGrid/StatCardGrid';
export { SearchFilterBar, type SearchFilterBarProps } from './components/SearchFilterBar/SearchFilterBar';
export { SimpleTable, type SimpleTableProps, type SimpleTableColumn } from './components/SimpleTable/SimpleTable';
export { CardGrid, type CardGridProps } from './components/CardGrid/CardGrid';
export {
  DependencyMap,
  type DependencyMapProps,
  type DependencyMapLane,
  type DependencyMapNode,
  type DependencyMapEdge,
  type DependencyKind,
} from './components/DependencyMap/DependencyMap';
export { EmptyState, type EmptyStateProps } from './components/EmptyState/EmptyState';
export { ConfirmationModal, type ConfirmationModalProps } from './components/ConfirmationModal/ConfirmationModal';
export { DataTable, type DataTableProps } from './components/DataTable/DataTable';
export {
  GridActionsCellItem,
  type GridColDef,
  type GridFilterModel,
  type GridPaginationModel,
  type GridRenderCellParams,
  type GridSortModel,
} from '@mui/x-data-grid';

// Status e governança (regras de negócio da Vitrine)
export { StatusBadge, type StatusBadgeProps } from './components/StatusBadge/StatusBadge';
export { AiBadge, type AiBadgeProps } from './components/AiBadge/AiBadge';
export { ProposalBadge, type ProposalBadgeProps } from './components/ProposalBadge/ProposalBadge';
export { ProvisionalMark, type ProvisionalMarkProps } from './components/ProvisionalMark/ProvisionalMark';
export { PendingChangesBar, type PendingChangesBarProps } from './components/PendingChangesBar/PendingChangesBar';
