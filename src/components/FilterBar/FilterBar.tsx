import type { ReactNode } from 'react';
import { Box, Button, Paper, Typography } from '@mui/material';
import { Filter } from 'lucide-react';

export interface FilterBarProps {
  /** Campos de filtro (TextField, Select...). */
  children: ReactNode;
  onClear?: () => void;
  /** Mostra o botão "Limpar" quando há filtro ativo. */
  showClear?: boolean;
}

/** Barra de filtros acima de listas e tabelas. Origem: Tearis. */
export function FilterBar({ children, onClear, showClear = false }: FilterBarProps) {
  return (
    <Paper variant="outlined" sx={{ p: 2, mb: 3, display: 'flex', alignItems: 'flex-end', gap: 2, flexWrap: 'wrap' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary', mr: 1 }}>
        <Filter size={20} />
        <Typography fontWeight={500}>Filtros:</Typography>
      </Box>
      {children}
      {showClear && onClear && (
        <Button color="error" size="small" onClick={onClear} sx={{ mb: 0.5 }}>
          Limpar
        </Button>
      )}
    </Paper>
  );
}
