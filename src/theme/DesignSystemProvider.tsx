import type { ReactNode } from 'react';
import { CssBaseline, GlobalStyles, ThemeProvider, useColorScheme } from '@mui/material';
import { useEffect } from 'react';
import { themes, type ThemeName } from './theme';
import { ThemeNameContext } from './ThemeNameContext';
import { themeVarsCss } from './themeVars';

export interface DesignSystemProviderProps {
  /** Tema do produto. Padrão: "tearis". */
  theme?: ThemeName;
  /**
   * Modo de cor (só o tema "vitrine" tem escuro). Controlado pela aplicação (ex.: kit de acessibilidade).
   * Sem valor, segue o sistema.
   */
  colorMode?: 'light' | 'dark';
  children: ReactNode;
}

function ModeSync({ mode }: { mode?: 'light' | 'dark' }) {
  const { setMode } = useColorScheme();
  useEffect(() => { setMode?.(mode ?? 'system'); }, [mode, setMode]);
  return null;
}

/** Envolve a aplicação com o tema do produto e o CSS base. Use uma vez, na raiz. */
export function DesignSystemProvider({ theme = 'tearis', colorMode, children }: DesignSystemProviderProps) {
  return (
    <ThemeNameContext.Provider value={theme}>
      <ThemeProvider theme={themes[theme]}>
        <CssBaseline />
        <GlobalStyles styles={themeVarsCss} />
        <ModeSync mode={colorMode} />
        {children}
      </ThemeProvider>
    </ThemeNameContext.Provider>
  );
}
