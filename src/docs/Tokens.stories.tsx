import type { Meta, StoryObj } from '@storybook/react-vite';
import { Box, Stack, Typography } from '@mui/material';
import { blueScale, brand, neutral, semantic, sizes, statusColors } from '../theme/tokens';

function Swatch({ name, value }: { name: string; value: string }) {
  return (
    <Box sx={{ width: 132 }}>
      <Box sx={{ height: 56, borderRadius: 2, bgcolor: value, border: `1px solid ${neutral[200]}` }} />
      <Typography variant="caption" component="div" sx={{ fontWeight: 600, mt: 0.5 }}>{name}</Typography>
      <Typography variant="caption" color="text.secondary">{value}</Typography>
    </Box>
  );
}

function Group({ title, colors }: { title: string; colors: Record<string, string> }) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ mb: 1.5 }}>{title}</Typography>
      <Stack direction="row" flexWrap="wrap" gap={2}>
        {Object.entries(colors).map(([k, v]) => <Swatch key={k} name={k} value={v} />)}
      </Stack>
    </Box>
  );
}

const flat = (o: Record<string, Record<string, string>>) =>
  Object.fromEntries(Object.entries(o).flatMap(([k, v]) => Object.entries(v).map(([k2, v2]) => [`${k}.${k2}`, v2])));

const meta: Meta = { title: 'Fundamentos/Cores', parameters: { layout: 'padded' } };
export default meta;

export const Paleta: StoryObj = {
  render: () => (
    <>
      <Group title="Marca" colors={brand} />
      <Group title="Escala de azul" colors={Object.fromEntries(Object.entries(blueScale).map(([k, v]) => [String(k), v]))} />
      <Group title="Neutros" colors={Object.fromEntries(Object.entries(neutral).map(([k, v]) => [String(k), v]))} />
      <Group title="Status" colors={flat(statusColors)} />
      <Group title="Semânticas (domínio)" colors={flat(semantic)} />
    </>
  ),
};

export const Tipografia: StoryObj = {
  render: () => (
    <Stack spacing={1.5}>
      <Typography variant="h1">h1 — Manrope 700</Typography>
      <Typography variant="h2">h2 — Manrope 600</Typography>
      <Typography variant="h5">h5 — Manrope 700</Typography>
      <Typography variant="h6">h6 — Manrope 700</Typography>
      <Typography variant="body1">body1 — Inter 400. Texto corrido, tabelas e listas.</Typography>
      <Typography variant="body2" color="text.secondary">body2 — Inter, cor secundária.</Typography>
      <Typography variant="button">button — Manrope 600, sem caixa alta</Typography>
    </Stack>
  ),
};

export const Tamanhos: StoryObj = {
  render: () => (
    <Stack spacing={2}>
      {Object.entries(sizes).map(([grupo, valores]) => (
        <Box key={grupo}>
          <Typography variant="h6" sx={{ mb: 1 }}>sizes.{grupo}</Typography>
          <Stack spacing={0.5}>
            {Object.entries(valores).map(([nome, px]) => (
              <Stack key={nome} direction="row" spacing={2} alignItems="center">
                <Typography variant="caption" sx={{ width: 120 }}>{nome} · {px}px</Typography>
                <Box sx={{ height: 8, width: Math.min(px, 720), bgcolor: 'primary.main', borderRadius: 1 }} />
              </Stack>
            ))}
          </Stack>
        </Box>
      ))}
    </Stack>
  ),
};
