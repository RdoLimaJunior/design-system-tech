import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack, Typography } from '@mui/material';
import { ProvisionalMark } from './ProvisionalMark';

const meta: Meta<typeof ProvisionalMark> = { title: 'Governança/ProvisionalMark', component: ProvisionalMark };
export default meta;
type S = StoryObj<typeof ProvisionalMark>;

export const Maturidade: S = {
  render: () => (
    <Stack spacing={1}>
      <Typography>Maturidade: <ProvisionalMark>Nível 2</ProvisionalMark> (RN-09 — ainda não avaliado)</Typography>
      <Typography>Maturidade: <ProvisionalMark provisional={false}>Nível 3</ProvisionalMark> (avaliado)</Typography>
      <Typography>
        Processo: <ProvisionalMark reason="Preenchido via Formulário Bridge — aguardando Arquitetura de Processos">Compras</ProvisionalMark> (RN-03)
      </Typography>
    </Stack>
  ),
};
