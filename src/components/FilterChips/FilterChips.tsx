import { Box, Chip } from '@mui/material';
import { brandVar as brand, neutralVar as neutral, radius } from '../../theme/tokens';

export interface FilterChipOption {
  value: string;
  label: string;
  /** Quantos itens o filtro mostra (aparece ao lado do rótulo). */
  count?: number;
}

export interface FilterChipsProps {
  options: FilterChipOption[];
  /** Valor da opção ativa (seleção única). */
  value: string;
  onChange: (value: string) => void;
  /** Nome do grupo para leitor de tela (ex.: "Filtrar artefatos"). */
  ariaLabel: string;
}

/** Filtro rápido de seleção única, em chips com contagem. Para filtro com campos, use FilterBar. */
export function FilterChips({ options, value, onChange, ariaLabel }: FilterChipsProps) {
  return (
    <Box role="group" aria-label={ariaLabel} sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Chip
            key={o.value}
            component="button"
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            label={
              <>
                {o.label}
                {o.count !== undefined && (
                  <Box
                    component="span"
                    sx={{
                      ml: 1,
                      px: 0.75,
                      borderRadius: `${radius.pill}px`,
                      bgcolor: active ? neutral[0] : neutral[150],
                      color: active ? brand.navy : neutral[700],
                      fontWeight: 600,
                    }}
                  >
                    {o.count}
                  </Box>
                )}
              </>
            }
            variant={active ? 'filled' : 'outlined'}
            color={active ? 'primary' : 'default'}
            sx={{ cursor: 'pointer', font: 'inherit', fontSize: '0.8125rem' }}
          />
        );
      })}
    </Box>
  );
}
