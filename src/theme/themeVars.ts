import { brand, neutral, semantic, statusColors, surfaces } from './tokens';

const tons = (prefix: string, o: Record<string, string>) => Object.entries(o).map(([k, v]) => `--ds-${prefix}-${k}:${v};`).join('');

const claro =
  tons('n', neutral) +
  tons('success', statusColors.success) + tons('warning', statusColors.warning) +
  tons('error', statusColors.error) + tons('info', statusColors.info) +
  tons('ai', semantic.ai) + tons('provisional', semantic.provisional) +
  `--ds-navy:${brand.navy};--ds-celeste:${brand.celeste};--ds-teal:${brand.tealDark};--ds-teal-tint:${surfaces.tealTint};--ds-field-border:#7b8798;`;

/** Escuro (superfícies azul-marinho profundo da marca; a escala neutral é invertida). */
export const darkPalette = {
  canvas: '#0b1721', paper: '#0f1c29', text: '#f1f5f9', textSecondary: '#93a1b5', divider: '#2b4157',
  primary: '#4fb3a6', primaryContrast: '#0b1721', celeste: '#6cb6ea',
  success: '#6ee7b7', warning: '#fcd34d', error: '#fb7185', info: '#93c5fd',
} as const;

const escuro =
  tons('n', { 0: '#0f1c29', 50: '#0b1721', 100: '#15263a', 150: '#1a2d42', 200: '#2b4157', 300: '#3a5069', 400: '#6b829c', 500: '#93a1b5', 700: '#cbd5e1', 950: '#f8fafc' }) +
  tons('success', { text: '#6ee7b7', soft: '#14532d', bg: '#0f2e22' }) +
  tons('warning', { text: '#fcd34d', soft: '#5c4a10', bg: '#2e2508' }) +
  tons('error', { text: '#fb7185', soft: '#6b1f2a', bg: '#341219' }) +
  tons('info', { text: '#93c5fd', soft: '#1e3a68', bg: '#10233f' }) +
  tons('ai', { text: '#c4b5fd', soft: '#4c3a8a', bg: '#241b3d' }) +
  tons('provisional', { text: '#cbd5e1', soft: '#3a5069', bg: '#15263a' }) +
  `--ds-navy:#e2e8f0;--ds-celeste:${darkPalette.celeste};--ds-teal:${darkPalette.primary};--ds-teal-tint:#12332f;--ds-field-border:#6b829c;`;

/** CSS global com as variáveis `--ds-*`. `html.dark` é a classe que o kit de acessibilidade e o MUI ligam. */
export const themeVarsCss = `:root{${claro}}html.dark{${escuro}}`;
