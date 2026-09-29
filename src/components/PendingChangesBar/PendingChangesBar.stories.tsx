import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button, Stack, TextField } from '@mui/material';
import { PendingChangesBar } from './PendingChangesBar';

const meta: Meta<typeof PendingChangesBar> = {
  title: 'Governança/PendingChangesBar',
  component: PendingChangesBar,
  parameters: { layout: 'fullscreen' },
};
export default meta;
type S = StoryObj<typeof PendingChangesBar>;

/** RN-10: nada vira "verdade" sem clicar em Salvar. Edite os campos para ver a barra. */
export const Interativo: S = {
  render: function Render() {
    const original = { nome: 'Compras', dono: 'Suprimentos' };
    const [form, setForm] = useState(original);
    const [saved, setSaved] = useState(original);
    const dirty = (Object.keys(form) as (keyof typeof form)[]).filter((k) => form[k] !== saved[k]).length;
    return (
      <Stack spacing={2} sx={{ p: 3, maxWidth: 360, minHeight: 320 }}>
        <TextField label="Processo" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
        <TextField label="Área dona" value={form.dono} onChange={(e) => setForm({ ...form, dono: e.target.value })} />
        <Button onClick={() => setForm({ ...form, nome: form.nome + '!' })}>Simular alteração</Button>
        <PendingChangesBar count={dirty} onSave={() => setSaved(form)} onDiscard={() => setForm(saved)} warnOnUnload={false} />
      </Stack>
    );
  },
};
