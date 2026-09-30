import type { ReactNode } from 'react';
import { Box, Chip } from '@mui/material';
import { neutralVar as neutral, statusVar as statusColors, type StatusTone } from '../../theme/tokens';

export interface StatusBadgeProps {
  /** Texto exibido. */
  label: string;
  /** Tom semântico. O domínio decide qual tom cada status usa. */
  tone?: StatusTone;
  /** Ícone opcional (ex.: lucide-react, size 14). */
  icon?: ReactNode;
}

const toneColors = {
  ...statusColors,
  neutral: { text: neutral[700], soft: neutral[200], bg: neutral[100] },
};

/** Badge de status genérico. Base para statusMapeamento/statusEntrega (RN-07), status de artefato etc. */
export function StatusBadge({ label, tone = 'neutral', icon }: StatusBadgeProps) {
  const c = toneColors[tone];
  return (
    <Chip
      // O Chip injeta className no ícone: precisa ser um elemento DOM, não Fragment.
      icon={icon ? <Box component="span" sx={{ display: 'inline-flex' }}>{icon}</Box> : undefined}
      label={label}
      size="small"
      variant="outlined"
      sx={{
        bgcolor: c.bg,
        color: c.text,
        borderColor: c.soft,
        fontSize: '0.75rem',
        height: 24,
        '& .MuiChip-icon': { color: 'inherit', marginLeft: '8px' },
      }}
    />
  );
}
