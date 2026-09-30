import type { Meta, StoryObj } from '@storybook/react-vite';
import { Grid } from '@mui/material';
import { StatCard } from './StatCard';
import { ChartCard } from '../ChartCard/ChartCard';
import { BarChart } from '@mui/x-charts/BarChart';

const dias = Array.from({ length: 30 }, (_, i) => `Dia ${i + 1}`);
const subindo = [2, 3, 3, 5, 4, 6, 8, 7, 9, 10, 9, 12, 14, 13, 15, 16, 15, 18, 20, 19, 22, 21, 24, 26, 25, 28, 30, 29, 32, 34];
const caindo = [...subindo].reverse();

const meta: Meta<typeof StatCard> = {
  title: 'Estrutura/StatCard e ChartCard',
  component: StatCard,
  parameters: {
    docs: {
      description: {
        component:
          'Cartões do template de dashboard do MUI. `StatCard`: título, número grande, selo de tendência, legenda e minigráfico. `ChartCard`: moldura de um gráfico (LineChart, BarChart, PieChart) com resumo.',
      },
    },
  },
};
export default meta;
type S = StoryObj<typeof StatCard>;

export const Cartoes: S = {
  render: () => (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 4 }}>
        <StatCard title="Artefatos concluídos" value="34" caption="Últimos 30 dias" trend={{ direction: 'up', label: '+25%' }} data={subindo} labels={dias} />
      </Grid>
      <Grid size={{ xs: 12, sm: 4 }}>
        <StatCard title="Pendências" value="12" caption="Últimos 30 dias" trend={{ direction: 'down', label: '-25%' }} data={caindo} labels={dias} />
      </Grid>
      <Grid size={{ xs: 12, sm: 4 }}>
        <StatCard title="Clientes" value="3" caption="cadastrados" />
      </Grid>
    </Grid>
  ),
};

export const CartaoDeGrafico: S = {
  render: () => (
    <ChartCard title="Andamento por projeto" value="62%" trend={{ direction: 'up', label: '+8%' }} caption="Artefatos concluídos nos projetos">
      <BarChart height={250} xAxis={[{ scaleType: 'band', data: ['Alfa', 'Beta', 'Gama'] }]} series={[{ data: [4, 3, 2], label: 'Concluídos', stack: 'a' }, { data: [2, 3, 1], label: 'Em andamento', stack: 'a' }]} />
    </ChartCard>
  ),
};
