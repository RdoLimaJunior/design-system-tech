import { createContext, useContext } from 'react';
import type { ThemeName } from './theme';

/** Nome do tema em uso. Alguns componentes escolhem o visual padrão por ele (ex.: sidebar clara e cabeçalho em barra no "vitrine"). */
export const ThemeNameContext = createContext<ThemeName>('tearis');

export const useThemeName = () => useContext(ThemeNameContext);
