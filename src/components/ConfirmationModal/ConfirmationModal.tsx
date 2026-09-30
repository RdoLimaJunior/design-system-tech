import { Box, Button, Dialog, DialogActions, IconButton, Typography } from '@mui/material';
import { TriangleAlert, X } from 'lucide-react';
import { neutralVar as neutral, statusVar as statusColors } from '../../theme/tokens';

export interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning';
}

/** Modal de confirmação para ações destrutivas ou sensíveis. Origem: Tearis. */
export function ConfirmationModal({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = 'Excluir',
  cancelText = 'Cancelar',
  variant = 'danger',
}: ConfirmationModalProps) {
  const tone = variant === 'danger' ? statusColors.error : statusColors.warning;
  return (
    <Dialog
      open={open}
      onClose={onClose}
      slotProps={{ paper: { sx: { borderRadius: 3, p: 1, maxWidth: 448, width: '100%' } } }}
    >
      <Box sx={{ position: 'absolute', right: 8, top: 8 }}>
        <IconButton onClick={onClose} size="small" aria-label="Fechar">
          <X size={20} />
        </IconButton>
      </Box>
      <Box sx={{ display: 'flex', p: 2, pb: 0, gap: 2 }}>
        <Box
          sx={{
            bgcolor: tone.bg,
            color: tone.text,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: 48,
            height: 48,
          }}
        >
          <TriangleAlert size={24} />
        </Box>
        <Box>
          <Typography variant="h6" sx={{ mb: 1, lineHeight: 1.2 }}>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {description}
          </Typography>
        </Box>
      </Box>
      <DialogActions
        sx={{ p: 2, pt: 3, mt: 2, bgcolor: neutral[50], borderTop: `1px solid ${neutral[100]}`, borderRadius: '0 0 12px 12px' }}
      >
        <Button onClick={onClose} variant="outlined" color="inherit" sx={{ bgcolor: neutral[0], borderColor: neutral[200] }}>
          {cancelText}
        </Button>
        <Button
          onClick={() => {
            onConfirm();
            onClose();
          }}
          variant="contained"
          color={variant === 'danger' ? 'error' : 'warning'}
        >
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
