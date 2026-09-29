import { useEffect, useState } from 'react';
import { Box, Button, Paper, Slide, Typography } from '@mui/material';
import { brand, neutral } from '../../theme/tokens';

export interface PendingChangesBarProps {
  /** Quantidade de campos alterados e ainda não salvos. 0 esconde a barra. */
  count: number;
  onSave: () => void;
  onDiscard: () => void;
  saving?: boolean;
  /** Avisa o navegador ao fechar/recarregar a aba com alterações pendentes (US-07). Padrão: true. */
  warnOnUnload?: boolean;
}

/**
 * Barra fixa de "alterações não salvas" — padrão dirty state + commit consciente (RN-10, princípio 6).
 */
export function PendingChangesBar({ count, onSave, onDiscard, saving = false, warnOnUnload = true }: PendingChangesBarProps) {
  const visible = count > 0;
  // Enquanto a barra desliza para fora (count já é 0), continua mostrando a última contagem.
  const [shownCount, setShownCount] = useState(count);
  if (visible && shownCount !== count) setShownCount(count);

  useEffect(() => {
    if (!visible || !warnOnUnload) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, [visible, warnOnUnload]);

  return (
    <Slide direction="up" in={visible} mountOnEnter unmountOnExit>
      <Paper
        role="status"
        elevation={6}
        sx={{
          position: 'fixed',
          left: '50%',
          bottom: 24,
          transform: 'translateX(-50%)',
          zIndex: (t) => t.zIndex.snackbar,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          px: 2.5,
          py: 1.5,
          bgcolor: brand.navy,
          color: neutral[0],
          borderRadius: 3,
        }}
      >
        <Typography variant="body2" fontWeight={600}>
          {shownCount === 1 ? '1 alteração não salva' : `${shownCount} alterações não salvas`}
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button size="small" onClick={onDiscard} disabled={saving} sx={{ color: neutral[0] }}>
            Descartar
          </Button>
          <Button size="small" variant="contained" onClick={onSave} disabled={saving}>
            {saving ? 'Salvando…' : 'Salvar alterações'}
          </Button>
        </Box>
      </Paper>
    </Slide>
  );
}
