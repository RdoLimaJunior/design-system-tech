import { useId, type ReactNode } from 'react';
import { Box, Card, CardContent, Chip, Stack, Typography, useTheme } from '@mui/material';
import { SparkLineChart } from '@mui/x-charts/SparkLineChart';
import { lineClasses } from '@mui/x-charts/LineChart';

export type StatTrend = 'up' | 'down' | 'neutral';

export interface StatCardProps {
  title: string;
  /** O número grande. */
  value: ReactNode;
  /** Legenda sob o número (ex.: "Últimos 30 dias"). */
  caption?: string;
  /** Selo de tendência: direção (cor) e texto (ex.: "+25%"). */
  trend?: { direction: StatTrend; label: string };
  /** Série do minigráfico; sem ela o cartão não mostra gráfico. */
  data?: number[];
  /** Rótulo de cada ponto da série (aparece na dica do gráfico). */
  labels?: string[];
  /** Descrição do gráfico para leitor de tela. */
  chartLabel?: string;
}

/**
 * Cartão de indicador do template de dashboard do MUI: título, número grande, selo de tendência, legenda e minigráfico.
 * A cor do gráfico acompanha a tendência (verde sobe, vermelho desce, cinza neutro) e o tema claro/escuro.
 */
export function StatCard({ title, value, caption, trend, data, labels, chartLabel }: StatCardProps) {
  const theme = useTheme();
  const id = useId().replace(/:/g, '');
  const cor = {
    up: theme.palette.success.main,
    down: theme.palette.error.main,
    neutral: theme.palette.text.secondary,
  }[trend?.direction ?? 'neutral'];
  const chip = { up: 'success', down: 'error', neutral: 'default' } as const;

  return (
    <Card variant="outlined" sx={{ height: '100%', flexGrow: 1 }} component="section" aria-label={title}>
      <CardContent>
        <Typography component="h2" variant="subtitle2" gutterBottom>
          {title}
        </Typography>
        <Stack sx={{ justifyContent: 'space-between', flexGrow: 1, gap: 1 }}>
          <Stack>
            <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h4" component="p">
                {value}
              </Typography>
              {trend && <Chip size="small" color={chip[trend.direction]} label={trend.label} />}
            </Stack>
            {caption && (
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {caption}
              </Typography>
            )}
          </Stack>
          {data && data.length > 1 && (
            <Box sx={{ width: '100%', height: '3.125rem' }} role="img" aria-label={chartLabel ?? `Evolução de ${title}`}>
              <SparkLineChart
                color={cor}
                data={data}
                area
                showHighlight
                showTooltip
                xAxis={labels ? { scaleType: 'band', data: labels } : undefined}
                sx={{ [`& .${lineClasses.area}`]: { fill: `url(#area-${id})` } }}
              >
                <defs>
                  <linearGradient id={`area-${id}`} x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor={cor} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={cor} stopOpacity={0} />
                  </linearGradient>
                </defs>
              </SparkLineChart>
            </Box>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
