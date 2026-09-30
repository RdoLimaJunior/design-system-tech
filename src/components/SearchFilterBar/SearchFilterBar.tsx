import type { ReactNode } from 'react';
import { InputAdornment, Stack, TextField } from '@mui/material';
import { Search } from 'lucide-react';
import { sizes } from '../../theme/tokens';
import { FilterChips, type FilterChipOption } from '../FilterChips/FilterChips';

export interface SearchFilterBarProps<F extends string> {
  /** Texto da busca (controlado). */
  search: string;
  onSearchChange: (value: string) => void;
  /** Placeholder e nome acessível do campo de busca (ex.: "Buscar por código ou nome"). */
  searchLabel: string;
  /** Filtros extras ao lado da busca (ex.: um seletor de Produto). */
  children?: ReactNode;
  /** Badges de filtro rápido, com contagem. */
  chips: (FilterChipOption & { value: F })[];
  chip: F;
  onChipChange: (value: F) => void;
  /** Nome do grupo de badges para leitor de tela (ex.: "Filtrar artefatos"). */
  chipsLabel: string;
}

/**
 * Busca, filtros extras e badges de filtro, nessa ordem, logo abaixo dos indicadores de uma página de lista.
 * Para a barra com moldura e botão "Limpar", use `FilterBar`.
 */
export function SearchFilterBar<F extends string>({
  search,
  onSearchChange,
  searchLabel,
  children,
  chips,
  chip,
  onChipChange,
  chipsLabel,
}: SearchFilterBarProps<F>) {
  return (
    <Stack spacing={2}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
        <TextField
          size="small"
          placeholder={searchLabel}
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={sizes.icon.sm} />
                </InputAdornment>
              ),
            },
            htmlInput: { 'aria-label': searchLabel },
          }}
          sx={{ minWidth: sizes.field.lg }}
        />
        {children}
      </Stack>
      <FilterChips
        ariaLabel={chipsLabel}
        options={chips}
        value={chip}
        onChange={(v) => {
          const escolhido = chips.find((c) => c.value === v);
          if (escolhido) onChipChange(escolhido.value);
        }}
      />
    </Stack>
  );
}
