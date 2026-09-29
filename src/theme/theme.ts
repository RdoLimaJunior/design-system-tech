import { createTheme, type Theme } from '@mui/material/styles';
import { brand, blueScale, neutral, radius, statusColors, typography } from './tokens';

/** Tema MUI "tearis" — base visual da Vitrine Virtual Portfolio. */
export const tearisTheme: Theme = createTheme({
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
});

/** Temas disponíveis por produto. Novos produtos adicionam o seu aqui. */
export const themes = {
  tearis: tearisTheme,
} as const;

export type ThemeName = keyof typeof themes;
