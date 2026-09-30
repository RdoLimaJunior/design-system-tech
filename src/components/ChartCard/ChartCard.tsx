import type { ReactNode } from 'react';
import { Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import type { StatTrend } from '../StatCard/StatCard';

export interface ChartCardProps {
  title: string;
  /** Número grande do resumo (opcional). */
  value?: ReactNode;
  trend?: { direction: StatTrend; label: string };
  caption?: string;
  /** O gráfico (LineChart, BarChart, PieChart…). */
  children: ReactNode;
}

/** Cartão de gráfico do template de dashboard do MUI: título, resumo com selo de tendência e o gráfico embaixo. */
export function ChartCard({ title, value, trend, caption, children }: ChartCardProps) {
  const chip = { up: 'success', down: 'error', neutral: 'default' } as const;
  return (
    <Card variant="outlined" sx={{ width: '100%', height: '100%' }} component="section" aria-label={title}>
      <CardContent>
        <Typography component="h2" variant="subtitle2" gutterBottom>
          {title}
        </Typography>
        {(value !== undefined || caption) && (
          <Stack sx={{ justifyContent: 'space-between' }}>
            {value !== undefined && (
              <Stack direction="row" sx={{ alignItems: 'center', gap: 1 }}>
                <Typography variant="h4" component="p">
                  {value}
                </Typography>
                {trend && <Chip size="small" color={chip[trend.direction]} label={trend.label} />}
              </Stack>
            )}
            {caption && (
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {caption}
              </Typography>
            )}
          </Stack>
        )}
        {children}
      </CardContent>
    </Card>
  );
}
