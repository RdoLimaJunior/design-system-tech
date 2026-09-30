import type { ReactNode } from 'react';
import { Box, Button, Typography } from '@mui/material';
import { Inbox } from 'lucide-react';
import { neutralVar as neutral } from '../../theme/tokens';

export interface EmptyStateProps {
  title: string;
  description?: string;
  /** Ícone grande (padrão: Inbox). */
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

/** Estado vazio com chamada para ação (componente Shared "Onboarding e Empty States"). */
export function EmptyState({ title, description, icon, actionLabel, onAction }: EmptyStateProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 1.5,
        py: 6,
        px: 3,
        border: `1px dashed ${neutral[300]}`,
        borderRadius: 3,
        bgcolor: neutral[50],
      }}
    >
      <Box sx={{ color: neutral[400], display: 'flex' }}>{icon ?? <Inbox size={40} />}</Box>
      <Typography variant="h6">{title}</Typography>
      {description && (
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 420 }}>
          {description}
        </Typography>
      )}
      {actionLabel && onAction && (
        <Button variant="contained" onClick={onAction} sx={{ mt: 1 }}>
          {actionLabel}
        </Button>
      )}
    </Box>
  );
}
