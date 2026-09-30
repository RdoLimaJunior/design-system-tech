import { createTheme, type Theme, type ThemeOptions } from '@mui/material/styles';
import { brand, blueScale, fieldBorderVar, neutral, neutralVar, radius, statusColors, surfaces, typography } from './tokens';
import { darkPalette } from './themeVars';

const baseOptions: ThemeOptions = {
  cssVariables: true,
  palette: {
    primary: { main: brand.tealDark, light: brand.tealLight, contrastText: neutral[0] },
    secondary: { main: brand.celeste, dark: brand.navy, light: blueScale[100], contrastText: neutral[0] },
    success: { main: statusColors.success.text, light: statusColors.success.soft },
    warning: { main: statusColors.warning.text, light: statusColors.warning.soft },
    error: { main: statusColors.error.text, light: statusColors.error.soft },
    info: { main: statusColors.info.text, light: statusColors.info.soft },
    background: { default: brand.white, paper: neutral[0] },
    text: { primary: brand.graphite, secondary: neutral[500] },
    divider: neutral[200],
  },
  shape: { borderRadius: radius.md },
  typography: {
    fontFamily: typography.bodyFont,
    h1: { fontFamily: typography.headingFont, fontSize: '1.5rem', fontWeight: 700 },
    h2: { fontFamily: typography.headingFont, fontSize: '1.25rem', fontWeight: 600 },
    h3: { fontFamily: typography.headingFont, fontWeight: 700 },
    h4: { fontFamily: typography.headingFont, fontWeight: 700 },
    h5: { fontFamily: typography.headingFont, fontWeight: 700 },
    h6: { fontFamily: typography.headingFont, fontWeight: 700 },
    button: { fontFamily: typography.headingFont, textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: radius.md, boxShadow: 'none', '&:hover': { boxShadow: 'none' } },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
        outlined: { borderColor: neutral[200] },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: neutral[100],
            '& fieldset': { borderColor: neutral[200] },
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: { backgroundColor: neutral[100], '& fieldset': { borderColor: neutral[200] } },
      },
    },
    MuiChip: {
      styleOverrides: { root: { fontWeight: 600 } },
    },
  },
};

/** Tema MUI "tearis" (Tearis; origem do DS). */
export const tearisTheme: Theme = createTheme(baseOptions);

/**
 * Tema MUI "vitrine" (30/09/2026, ADR-001 decisão 24): irmão do tearis — mesma marca, cara diferente. Superfícies claras,
 * campos brancos com borda (como os apps de trabalho), a cor da marca só onde comunica. Familiaridade = padrões de uso
 * conhecidos (barra de comandos por tela, sidebar clara), não cópia do visual do Office.
 * Tem modo claro e escuro (classe `dark` no <html>, a mesma que o kit de acessibilidade liga); cores dos componentes vêm
 * das variáveis `--ds-*` (ver themeVars.ts), então nenhum componente precisa saber em que modo está.
 */
export const vitrineTheme: Theme = createTheme({
  ...baseOptions,
  palette: undefined,
  cssVariables: { colorSchemeSelector: 'class' },
  // Espaçamento em rem (8px = 0,5rem): acompanha o zoom de texto do kit de acessibilidade.
  spacing: (fator: number) => `${fator * 0.5}rem`,
  colorSchemes: {
    light: {
      palette: {
        ...baseOptions.palette,
        primary: { main: '#237a74', light: brand.tealLight, contrastText: neutral[0] },
        background: { default: surfaces.canvas, paper: neutral[0] },
      },
    },
    dark: {
      palette: {
        primary: { main: darkPalette.primary, contrastText: darkPalette.primaryContrast },
        secondary: { main: darkPalette.celeste, contrastText: darkPalette.primaryContrast },
        success: { main: darkPalette.success },
        warning: { main: darkPalette.warning },
        error: { main: darkPalette.error },
        info: { main: darkPalette.info },
        background: { default: darkPalette.canvas, paper: darkPalette.paper },
        text: { primary: darkPalette.text, secondary: darkPalette.textSecondary },
        divider: darkPalette.divider,
      },
    },
  },
  components: {
    ...baseOptions.components,
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: radius.md, boxShadow: 'none', '&:hover': { boxShadow: 'none' } },
        outlined: { borderColor: fieldBorderVar, color: 'inherit', '&:hover': { borderColor: neutralVar[500], backgroundColor: neutralVar[100] } },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' }, outlined: { borderColor: neutralVar[200] } } },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: neutralVar[0],
            '& fieldset': { borderColor: fieldBorderVar },
            '&:hover fieldset': { borderColor: neutralVar[500] },
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: { root: { backgroundColor: neutralVar[0], '& fieldset': { borderColor: fieldBorderVar } } },
    },
    MuiTableCell: {
      styleOverrides: {
        head: { backgroundColor: neutralVar[50], color: neutralVar[700], fontWeight: 600, borderBottomColor: neutralVar[200] },
      },
    },
    MuiTabs: {
      styleOverrides: { root: { borderBottom: `1px solid ${neutralVar[200]}` } },
    },
    MuiDialog: {
      styleOverrides: { paper: { borderRadius: radius.lg } },
    },
    // Itens de lista do menu lateral (modelo do template de dashboard do MUI): cantos arredondados e seleção com o verde da marca.
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: radius.md,
          '&.Mui-selected': { backgroundColor: 'var(--ds-teal-tint)', color: 'var(--mui-palette-primary-main)', fontWeight: 600 },
          '&.Mui-selected:hover': { backgroundColor: 'var(--ds-teal-tint)' },
          '&.Mui-selected .MuiListItemIcon-root': { color: 'var(--mui-palette-primary-main)' },
        },
      },
    },
    MuiListItemIcon: { styleOverrides: { root: { minWidth: '2.25rem', color: 'inherit' } } },
  },
});

/** Temas disponíveis por produto. Novos produtos adicionam o seu aqui. */
export const themes = {
  tearis: tearisTheme,
  vitrine: vitrineTheme,
} as const;

export type ThemeName = keyof typeof themes;
