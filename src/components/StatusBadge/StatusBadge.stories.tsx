import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '@mui/material';
import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

const meta: Meta<typeof StatusBadge> = {
  title: 'Governança/StatusBadge',
  component: StatusBadge,
  args: { label: 'Mapeado', tone: 'success' },
  argTypes: { tone: { control: 'select', options: ['success', 'warning', 'error', 'info', 'neutral'] } },
};
export default meta;
type S = StoryObj<typeof StatusBadge>;

export const Padrao: S = {};

/** RN-07: statusMapeamento e statusEntrega são independentes — sempre dois badges, nunca um só. */
export const DoisStatusIndependentes: S = {
  render: () => (
    <Stack direction="row" spacing={1}>
      <StatusBadge label="Mapeado" tone="success" icon={<CheckCircle2 size={14} />} />
      <StatusBadge label="Entrega: em andamento" tone="info" icon={<Clock size={14} />} />
    </Stack>
  ),
};

export const Tons: S = {
  render: () => (
    <Stack direction="row" spacing={1}>
      <StatusBadge label="Concluída" tone="success" icon={<CheckCircle2 size={14} />} />
      <StatusBadge label="Em andamento" tone="info" />
      <StatusBadge label="Atenção" tone="warning" />
      <StatusBadge label="Cancelada" tone="error" icon={<XCircle size={14} />} />
      <StatusBadge label="Não iniciada" tone="neutral" />
    </Stack>
  ),
};
