import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box, Stack, Typography } from '@mui/material';
import { brand, gradients } from '../theme/tokens';
import * as icons from './gpIcons';
import type { GpIconProps } from './createGpIcon';

const meta: Meta = {
  title: 'Fundamentos/Ícones do Grupo Portfolio',
  parameters: {
    docs: {
      description: {
        component:
          'Ícones do manual de identidade do Grupo Portfolio. Importe pelo nome (`GpEmpresa`, `GpEtapas`…). A cor vem do texto em volta (`color`), então funcionam no conteúdo e na sidebar. Para controles pequenos de interface (setas, fechar), continue com lucide.',
      },
    },
  },
};
export default meta;

const lista = icons.gpIconNames.map((nome) => [nome, (icons as unknown as Record<string, (p: GpIconProps) => React.JSX.Element>)[nome]] as const);

export const Catalogo: StoryObj = {
  name: 'Catálogo',
  render: () => (
    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 2, color: brand.navy }}>
      {lista.map(([nome, Icone]) => (
        <Stack key={nome} alignItems="center" spacing={1}>
          <Icone size={32} />
          <Typography variant="caption">{nome}</Typography>
        </Stack>
      ))}
    </Box>
  ),
};

export const NaSidebar: StoryObj = {
  name: 'Na sidebar (branco)',
  render: () => (
    <Stack direction="row" spacing={2} sx={{ p: 2, background: gradients.sidebar, color: 'common.white', width: 'fit-content', borderRadius: 2 }}>
      <icons.GpGraficoPizza size={22} />
      <icons.GpArquivos size={22} />
      <icons.GpEmpresa size={22} />
      <icons.GpEtapas size={22} />
      <icons.GpProcessoFluxo size={22} />
      <icons.GpPessoa size={22} />
    </Stack>
  ),
};
