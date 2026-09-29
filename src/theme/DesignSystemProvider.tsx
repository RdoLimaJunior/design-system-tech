import type { ReactNode } from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { themes, type ThemeName } from './theme';

export interface DesignSystemProviderProps {
  /** Tema do produto. Padrão: "tearis". */
  theme?: ThemeName;
  children: ReactNode;
}

/** Envolve a aplicação com o tema do produto e o CSS base. Use uma vez, na raiz. */
export function DesignSystemProvider({ theme = 'tearis', children }: DesignSystemProviderProps) {
  return (
    <ThemeProvider theme={themes[theme]}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
