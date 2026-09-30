import { useState, type ReactNode } from 'react';
import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, TableSortLabel } from '@mui/material';

export interface SimpleTableColumn<T> {
  id: string;
  title: string;
  render: (row: T) => ReactNode;
  /** Com isso a coluna ordena ao clicar no título (texto em pt-BR ou número). Sem isso, não ordena. */
  sortValue?: (row: T) => string | number;
  align?: 'left' | 'right';
  /** Não quebra o texto da célula (códigos, botões de ação). */
  noWrap?: boolean;
  bold?: boolean;
}

export interface SimpleTableProps<T> {
  /** Nome da tabela para leitor de tela. */
  label: string;
  rows: T[];
  columns: SimpleTableColumn<T>[];
  getKey: (row: T) => string;
  /** Clicar na linha abre o item. Sem isso a linha não é clicável. */
  onRowClick?: (row: T) => void;
  /** Linhas que não podem ser abertas (padrão: todas podem). */
  isRowClickable?: (row: T) => boolean;
}

const PAGE_SIZES = [10, 25, 50];
const collator = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' });

function compare(a: string | number, b: string | number) {
  return typeof a === 'number' && typeof b === 'number' ? a - b : collator.compare(String(a), String(b));
}

/**
 * Tabela simples para páginas de lista: cabeçalho, ordenação por coluna (asc → desc → ordem original), paginação quando
 * a lista passa de 10 linhas e linha clicável. Para edição inline, filtros por coluna ou milhares de linhas, use `DataTable`.
 */
export function SimpleTable<T>({ label, rows, columns, getKey, onRowClick, isRowClickable = () => true }: SimpleTableProps<T>) {
  const [sort, setSort] = useState<{ id: string; dir: 'asc' | 'desc' } | null>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZES[0]);

  const sortValue = columns.find((c) => c.id === sort?.id)?.sortValue;
  const sorted = sortValue && sort ? [...rows].sort((a, b) => (sort.dir === 'asc' ? 1 : -1) * compare(sortValue(a), sortValue(b))) : rows;

  // A lista encolhe quando o filtro muda: a página nunca passa da última.
  const lastPage = Math.max(Math.ceil(sorted.length / rowsPerPage) - 1, 0);
  const currentPage = Math.min(page, lastPage);
  const visible = sorted.slice(currentPage * rowsPerPage, (currentPage + 1) * rowsPerPage);

  const toggleSort = (id: string) => {
    setSort((atual) => (atual?.id !== id ? { id, dir: 'asc' } : atual.dir === 'asc' ? { id, dir: 'desc' } : null));
    setPage(0);
  };

  return (
    <Paper variant="outlined">
      <TableContainer>
        <Table size="small" aria-label={label}>
          <TableHead>
            <TableRow>
              {columns.map((c) => (
                <TableCell key={c.id} align={c.align} aria-sort={sort?.id === c.id ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined}>
                  {c.sortValue ? (
                    <TableSortLabel active={sort?.id === c.id} direction={sort?.id === c.id ? sort.dir : 'asc'} onClick={() => toggleSort(c.id)}>
                      {c.title}
                    </TableSortLabel>
                  ) : (
                    c.title
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {visible.map((row) => {
              const clickable = !!onRowClick && isRowClickable(row);
              return (
                <TableRow key={getKey(row)} hover={clickable} onClick={clickable ? () => onRowClick(row) : undefined} sx={{ cursor: clickable ? 'pointer' : 'default' }}>
                  {columns.map((c) => (
                    <TableCell key={c.id} align={c.align} sx={{ whiteSpace: c.noWrap ? 'nowrap' : undefined, fontWeight: c.bold ? 700 : undefined }}>
                      {c.render(row)}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      {sorted.length > PAGE_SIZES[0] && (
        <TablePagination
          component="div"
          count={sorted.length}
          page={currentPage}
          onPageChange={(_, p) => setPage(p)}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={PAGE_SIZES}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(Number(e.target.value));
            setPage(0);
          }}
          labelRowsPerPage="Linhas por página"
          labelDisplayedRows={({ from, to, count }) => `${from}–${to} de ${count}`}
        />
      )}
    </Paper>
  );
}
