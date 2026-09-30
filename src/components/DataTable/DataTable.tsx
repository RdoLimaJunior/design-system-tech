import { DataGrid, type GridColDef, type GridRowIdGetter, type GridRowsProp, type GridValidRowModel } from '@mui/x-data-grid';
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
}

/**
 * Tabela de dados sobre MUI X Data Grid (Community, MIT).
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
}: DataTableProps<R>) {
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
        checkboxSelection={checkboxSelection}
        disableRowSelectionOnClick={!onRowClick}
        onRowClick={onRowClick ? (params) => onRowClick(params.row) : undefined}
        localeText={ptBR.components.MuiDataGrid.defaultProps.localeText}
        slots={{
          noRowsOverlay: () => (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              <EmptyState title={emptyTitle} description={emptyDescription} />
            </Box>
          ),
        }}
        sx={{ '--DataGrid-overlayHeight': '100%' }}
      />
    </Box>
  );
}
