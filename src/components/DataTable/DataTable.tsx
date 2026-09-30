import {
  DataGrid,
  type GridColDef,
  type GridFilterModel,
  type GridPaginationModel,
  type GridRowIdGetter,
  type GridRowsProp,
  type GridSortModel,
  type GridValidRowModel,
} from '@mui/x-data-grid';
import { ptBR } from '@mui/x-data-grid/locales';
import { Box } from '@mui/material';
import { neutralVar as neutral, radius } from '../../theme/tokens';
import { EmptyState } from '../EmptyState/EmptyState';

export interface DataTableProps<R extends GridValidRowModel = GridValidRowModel> {
  rows: GridRowsProp<R>;
  columns: GridColDef<R>[];
  getRowId?: GridRowIdGetter<R>;
  loading?: boolean;
  /** Título mostrado quando não há linhas. */
  emptyTitle?: string;
  /** Descrição mostrada quando não há linhas. */
  emptyDescription?: string;
  onRowClick?: (row: R) => void;
  /** Altura fixa da tabela (padrão: 480). Use "auto" para altura pelo conteúdo. */
  height?: number | 'auto';
  checkboxSelection?: boolean;
  density?: 'compact' | 'standard' | 'comfortable';
  /**
   * Estado controlado (modelo do template crud-dashboard do MUI): a aplicação guarda página, ordem e filtros onde quiser
   * (ex.: na URL) e a tabela só reflete. Sem eles, a tabela guarda o próprio estado.
   */
  paginationModel?: GridPaginationModel;
  onPaginationModelChange?: (model: GridPaginationModel) => void;
  sortModel?: GridSortModel;
  onSortModelChange?: (model: GridSortModel) => void;
  filterModel?: GridFilterModel;
  onFilterModelChange?: (model: GridFilterModel) => void;
  /** Tamanhos de página oferecidos. Padrão: 10, 25 e 50. Passe `false` para não paginar. */
  pageSizeOptions?: number[] | false;
  /** Colunas escondidas de início (o usuário liga pelo botão de colunas da barra de ferramentas). */
  initialHiddenColumns?: string[];
  /** Barra de ferramentas do grid (colunas, filtros, densidade, exportar CSV). Padrão: ligada. */
  toolbar?: boolean;
}

/** jsdom não mede o layout: sem isto o grid virtualizado não desenha nenhuma linha nos testes. */
const semLayout = typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent);

/**
 * Tabela de dados sobre MUI X Data Grid (Community, MIT), no modelo do template crud-dashboard do MUI: paginação, ordenação
 * e filtros controlados de fora, barra de ferramentas e colunas de ação (`type: 'actions'` com `getActions`).
 * Agnóstica de dados: rows/columns vêm de fora, sem fetch nem estado de servidor aqui.
 * Recursos Pro (árvore M.P.S, pinagem de colunas) ficam para quando houver licença — ver backlog do DS.
 */
export function DataTable<R extends GridValidRowModel = GridValidRowModel>({
  rows,
  columns,
  getRowId,
  loading = false,
  emptyTitle = 'Nenhum registro encontrado',
  emptyDescription,
  onRowClick,
  height = 480,
  checkboxSelection = false,
  density = 'standard',
  paginationModel,
  onPaginationModelChange,
  sortModel,
  onSortModelChange,
  filterModel,
  onFilterModelChange,
  pageSizeOptions = [10, 25, 50],
  toolbar = true,
  initialHiddenColumns,
}: DataTableProps<R>) {
  const paginar = pageSizeOptions !== false;
  return (
    <Box
      sx={{
        height: height === 'auto' ? undefined : height,
        border: `1px solid ${neutral[200]}`,
        borderRadius: `${radius.md}px`,
        overflow: 'hidden',
        '& .MuiDataGrid-root': { border: 'none' },
        '& .MuiDataGrid-columnHeaders': { bgcolor: neutral[50] },
      }}
    >
      <DataGrid
        rows={rows}
        columns={columns}
        getRowId={getRowId}
        loading={loading}
        density={density}
        autoHeight={height === 'auto'}
        checkboxSelection={checkboxSelection}
        disableRowSelectionOnClick={!onRowClick}
        onRowClick={onRowClick ? (params) => onRowClick(params.row) : undefined}
        showToolbar={toolbar}
        hideFooterPagination={!paginar}
        pageSizeOptions={paginar ? pageSizeOptions : undefined}
        paginationModel={paginationModel}
        onPaginationModelChange={onPaginationModelChange}
        initialState={{
          ...(paginationModel || !paginar ? {} : { pagination: { paginationModel: { pageSize: 10 } } }),
          ...(initialHiddenColumns ? { columns: { columnVisibilityModel: Object.fromEntries(initialHiddenColumns.map((c) => [c, false])) } } : {}),
        }}
        sortModel={sortModel}
        onSortModelChange={onSortModelChange}
        filterModel={filterModel}
        onFilterModelChange={onFilterModelChange}
        disableVirtualization={semLayout}
        localeText={ptBR.components.MuiDataGrid.defaultProps.localeText}
        slots={{
          noRowsOverlay: () => (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              <EmptyState title={emptyTitle} description={emptyDescription} />
            </Box>
          ),
        }}
        sx={{ '--DataGrid-overlayHeight': '100%', '& .MuiDataGrid-row': { cursor: onRowClick ? 'pointer' : 'default' } }}
      />
    </Box>
  );
}
