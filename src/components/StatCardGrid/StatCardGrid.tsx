import { Grid } from '@mui/material';
import { StatCard, type StatCardProps } from '../StatCard/StatCard';

export interface StatCardGridProps {
  /** Um cartão por item; a faixa reparte a largura igualmente (2 por linha no celular). */
  items: Pick<StatCardProps, 'title' | 'value' | 'caption'>[];
}

/** Faixa de indicadores no alto das páginas de lista (número grande + legenda), feita de `StatCard`. */
export function StatCardGrid({ items }: StatCardGridProps) {
  return (
    <Grid container spacing={2}>
      {items.map((item) => (
        <Grid key={item.title} size={{ xs: 6, md: 'grow' }}>
          <StatCard {...item} />
        </Grid>
      ))}
    </Grid>
  );
}
