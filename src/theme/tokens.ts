/**
 * Tokens de design — tema "tearis".
 * Origem: theme.ts do Tearis (company-manager-pro), identidade adotada pela Vitrine na v4.0 do plano.
 * Regra: nenhum componente usa cor/tamanho literal — sempre um token daqui ou do tema MUI.
 */

/** Cores da marca (degradê do logo e da sidebar). */
export const brand = {
  tealDark: '#29847e',
  tealLight: '#3ea190',
  navy: '#00394D',
  celeste: '#3292D0',
  graphite: '#283032',
  white: '#f4f4f5',
} as const;

/** Escala do azul profundo, do mais claro ao mais escuro. */
export const blueScale = {
  50: '#B2EBFF',
  100: '#66D7FF',
  200: '#1AC3FF',
  300: '#0097CC',
  400: '#005E80',
  500: '#00394D',
  600: '#00131A',
} as const;

/** Cores funcionais de status: text (texto/ícone), soft (borda), bg (fundo). */
export const statusColors = {
  success: { text: '#2E7D32', soft: '#B9F8CF', bg: '#DCFCE7' },
  warning: { text: '#92400E', soft: '#FFEDD4', bg: '#FEF9C2' },
  error: { text: '#FB2C36', soft: '#FFD4D4', bg: '#FFE2E2' },
  info: { text: '#1447E6', soft: '#BEDBFF', bg: '#DBEAFE' },
} as const;

export const neutral = {
  0: '#FFFFFF',
  50: '#F9FAFB',
  100: '#F3F4F6',
  150: '#ECEEF2',
  200: '#E5E7EB',
  300: '#CBD5E1',
  400: '#99A1AF',
  500: '#717182',
  700: '#4A5565',
  950: '#030213',
} as const;

/**
 * Cores semânticas do domínio (plano da Vitrine).
 * - ai: badge de conteúdo gerado por IA (RN-17). Deliberadamente fora da paleta de status.
 * - proposal: Proposta ainda não validada (RN-06).
 * - provisional: valor provisório — maturidade não avaliada (RN-09) ou Bridge (RN-03).
 */
export const semantic = {
  ai: { text: '#6D28D9', soft: '#DDD6FE', bg: '#F5F3FF' },
  proposal: statusColors.warning,
  provisional: { text: neutral[700], soft: neutral[300], bg: neutral[100] },
} as const;

/** Ícones de exportação mantêm as cores reconhecíveis dos formatos. */
export const fileTypeColors = {
  pdf: '#DC2626',
  excel: '#16A34A',
} as const;

export const typography = {
  /** Primária: títulos, botões e navegação. */
  headingFont: '"Manrope", "Inter", "Helvetica", "Arial", sans-serif',
  /** Secundária: corpo de texto, tabelas, listas. */
  bodyFont: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
} as const;

export const radius = {
  sm: 6,
  md: 8,
  lg: 12,
  pill: 999,
} as const;

export const layout = {
  sidebarCollapsed: 80,
  sidebarExpanded: 256,
} as const;

/**
 * Tamanhos das telas (px), para nenhuma aplicação usar número solto (regra "sem tamanho literal").
 * `content` = largura de leitura de cards e formulários; `field` = largura mínima de campos de filtro.
 */
export const sizes = {
  icon: { sm: 16, md: 18, lg: 22, xl: 28 },
  content: { narrow: 440, medium: 560, wide: 720 },
  field: { sm: 220, md: 240, lg: 280 },
  /** Altura de placeholders de carregamento (Skeleton). */
  placeholder: { line: 48, sm: 120, md: 200, lg: 320 },
  border: { regular: 1, emphasis: 2 },
  /** Geometria mínima do DependencyMap (card, corredores, raias, rótulo); o mapa cresce para ocupar a largura disponível. */
  map: { nodeWidth: 180, nodeHeight: 100, columnGap: 56, rowGap: 56, laneHeader: 32, laneGap: 16, spread: 6, labelFont: 11 },
} as const;

/** Degradê da sidebar (navy → teal claro). */
export const gradients = {
  sidebar: `linear-gradient(180deg, ${brand.navy} 0%, ${brand.tealLight} 100%)`,
} as const;

export type StatusTone = keyof typeof statusColors | 'neutral';
