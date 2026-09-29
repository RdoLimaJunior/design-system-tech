import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '@mui/material';
import { ConfirmationModal } from './ConfirmationModal';

const meta: Meta<typeof ConfirmationModal> = { title: 'Estrutura/ConfirmationModal', component: ConfirmationModal };
export default meta;
type S = StoryObj<typeof ConfirmationModal>;

function Demo({ variant }: { variant: 'danger' | 'warning' }) {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button variant="outlined" onClick={() => setOpen(true)}>Abrir</Button>
      <ConfirmationModal
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={() => {}}
        variant={variant}
        title={variant === 'danger' ? 'Excluir artefato?' : 'Descartar alterações?'}
        description={
          variant === 'danger'
            ? 'O artefato sai das listagens, mas o histórico é preservado (exclusão lógica, RN-18).'
            : 'As alterações não salvas serão perdidas.'
        }
        confirmText={variant === 'danger' ? 'Excluir' : 'Descartar'}
      />
    </>
  );
}

export const Exclusao: S = { render: () => <Demo variant="danger" /> };
export const Aviso: S = { render: () => <Demo variant="warning" /> };
