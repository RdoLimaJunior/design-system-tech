import type { ReactNode } from 'react';
import { Box, Tooltip } from '@mui/material';
import { semanticVar as semantic } from '../../theme/tokens';

export interface ProvisionalMarkProps {
  /** O valor exibido (ex.: nível de maturidade). */
  children: ReactNode;
  /** Se falso, renderiza só o valor. */
  provisional?: boolean;
  /** Motivo exibido no tooltip. */
  reason?: string;
}

/**
 * Marca um valor como provisório — maturidade/criticidade sem avaliação formal (RN-09)
 * ou valor preenchido via Formulário Bridge (RN-03). Asterisco + tooltip.
 */
export function ProvisionalMark({
  children,
  provisional = true,
  reason = 'Valor provisório — ainda não avaliado formalmente',
}: ProvisionalMarkProps) {
  if (!provisional) return <>{children}</>;
  return (
    <Tooltip title={reason} arrow>
      <Box component="span" sx={{ display: 'inline-flex', alignItems: 'baseline', gap: 0.25, cursor: 'help' }}>
        {children}
        <Box component="span" aria-label="provisório" sx={{ color: semantic.provisional.text, fontWeight: 700 }}>
          *
        </Box>
      </Box>
    </Tooltip>
  );
}
