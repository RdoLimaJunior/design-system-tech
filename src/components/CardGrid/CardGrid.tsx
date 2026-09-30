import type { ReactNode } from 'react';
import { Grid } from '@mui/material';

export interface CardGridProps<T> {
  /** Nome da lista para leitor de tela (ex.: "Clientes em cards"). */
  label: string;
  items: T[];
  getKey: (item: T) => string;
  renderCard: (item: T) => ReactNode;
}

/** Grade de cards (visão "cards" das páginas de lista): 1 coluna no celular, 2 no tablet, 3 no desktop. */
export function CardGrid<T>({ label, items, getKey, renderCard }: CardGridProps<T>) {
  return (
    <Grid container spacing={2} aria-label={label} role="list">
      {items.map((item) => (
        <Grid key={getKey(item)} size={{ xs: 12, sm: 6, lg: 4 }} role="listitem">
          {renderCard(item)}
        </Grid>
      ))}
    </Grid>
  );
}
